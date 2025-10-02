"use client"

import { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
  Animated,
} from "react-native"
import { CameraView, type CameraType, useCameraPermissions } from "expo-camera"
import { useRouter } from "expo-router"
import * as ImagePicker from "expo-image-picker"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../../src/context/GameContext"
import { recognizeCar } from "../../src/utils/apiService"

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>("back")
  const [permission, requestPermission] = useCameraPermissions()
  const [captureMode, setCaptureMode] = useState(true)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [flashMode, setFlashMode] = useState(false)

  const cameraRef = useRef<CameraView>(null)
  const scanLineAnim = useRef(new Animated.Value(0)).current
  const { addCar, setIsCapturing, setCapturedCar } = useGame()
  const router = useRouter()

  // Scan line animation
  useEffect(() => {
    if (captureMode) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanLineAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(scanLineAnim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    }
  }, [captureMode])

  const handleCapture = async () => {
    if (!cameraRef.current) return

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      })

      if (photo?.uri) {
        setPreviewImage(photo.uri)
        setCaptureMode(false)
      }
    } catch (err) {
      console.error("Error taking picture:", err)
      Alert.alert("Error", "Failed to capture image")
    }
  }

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    })

    if (!result.canceled && result.assets[0]) {
      setPreviewImage(result.assets[0].uri)
      setCaptureMode(false)
    }
  }

  const handleRetake = () => {
    setPreviewImage(null)
    setCaptureMode(true)
    setError(null)
  }

  const handleIdentify = async () => {
    if (!previewImage) return

    setIsProcessing(true)
    setError(null)

    try {
      // Convert URI to File object for the API
      const response = await fetch(previewImage)
      const blob = await response.blob()
      const file = new File([blob], "capture.jpg", { type: "image/jpeg" })

      // Call the car recognition service
      const result = await recognizeCar(file)

      if (!result.success || !result.data) {
        throw new Error(result.error || "Failed to identify car")
      }

      // Store the captured image with the car data
      const carData = {
        ...result.data,
        capturedImage: previewImage,
      }

      // Add to collection
      addCar(carData)

      // Set as captured car for animation
      setCapturedCar(carData)

      // Set capturing mode for animation
      setIsCapturing(true)

      // Navigate to home to show capture animation
      router.replace("/(tabs)/home")
    } catch (error) {
      console.error("Error identifying car:", error)
      setError(error instanceof Error ? error.message : "Failed to identify car")
    } finally {
      setIsProcessing(false)
    }
  }

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    )
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color="#3B82F6" />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionText}>
            To capture cars, we need access to your camera. Please grant permission when prompted.
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={requestPermission}>
            <Text style={styles.buttonText}>Allow Camera Access</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Car Scanner</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {captureMode ? (
          <View style={styles.cameraContainer}>
            <View style={styles.cameraWrapper}>
              <CameraView ref={cameraRef} style={styles.camera} facing={facing} enableTorch={flashMode}>
                {/* AR-style scan overlay */}
                <View style={styles.scanOverlay}>
                  <Animated.View
                    style={[
                      styles.scanLine,
                      {
                        transform: [
                          {
                            translateY: scanLineAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [0, 400],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                  <View style={styles.cornerTopLeft} />
                  <View style={styles.cornerTopRight} />
                  <View style={styles.cornerBottomLeft} />
                  <View style={styles.cornerBottomRight} />
                </View>

                {/* Flash toggle */}
                <TouchableOpacity
                  style={[styles.flashButton, flashMode && styles.flashButtonActive]}
                  onPress={() => setFlashMode(!flashMode)}
                >
                  <Ionicons
                    name={flashMode ? "flash" : "flash-outline"}
                    size={20}
                    color={flashMode ? "#1F2937" : "#FFFFFF"}
                  />
                </TouchableOpacity>
              </CameraView>
            </View>

            {/* Capture button */}
            <View style={styles.captureContainer}>
              <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
                <View style={styles.captureButtonInner} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.galleryButton} onPress={handlePickImage}>
                <Ionicons name="images-outline" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {/* Tips */}
            <View style={styles.tipsContainer}>
              <Text style={styles.tipsTitle}>Car Spotting Tips</Text>
              <View style={styles.tipItem}>
                <Text style={styles.tipBullet}>•</Text>
                <Text style={styles.tipText}>Rare cars are more likely to appear at hotspots</Text>
              </View>
              <View style={styles.tipItem}>
                <Text style={styles.tipBullet}>•</Text>
                <Text style={styles.tipText}>Make sure the car is clearly visible in the frame</Text>
              </View>
              <View style={styles.tipItem}>
                <Text style={styles.tipBullet}>•</Text>
                <Text style={styles.tipText}>Legendary cars have a special glow effect</Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.previewContainer}>
            <View style={styles.previewWrapper}>
              {previewImage && (
                <Image source={{ uri: previewImage }} style={styles.previewImage} resizeMode="contain" />
              )}
              {isProcessing && (
                <View style={styles.processingOverlay}>
                  <ActivityIndicator size="large" color="#3B82F6" />
                  <Text style={styles.processingTitle}>Identifying car...</Text>
                  <Text style={styles.processingText}>Analyzing make, model, and rarity</Text>
                </View>
              )}
            </View>

            {error && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton]}
                onPress={handleRetake}
                disabled={isProcessing}
              >
                <Text style={styles.secondaryButtonText}>Retake</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.primaryButton]}
                onPress={handleIdentify}
                disabled={isProcessing}
              >
                {isProcessing ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Identify</Text>}
              </TouchableOpacity>
            </View>

            <View style={styles.infoContainer}>
              <Text style={styles.infoTitle}>What happens next?</Text>
              <Text style={styles.infoText}>
                Our AI will identify the car and determine its rarity. Rarer cars are worth more points and can be
                traded for other rare cars.
              </Text>
              <View style={styles.infoBox}>
                <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                <Text style={styles.infoBoxText}>Image saved with car data</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#1F2937",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  content: {
    padding: 16,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 8,
  },
  permissionText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 24,
  },
  cameraContainer: {
    gap: 24,
  },
  cameraWrapper: {
    aspectRatio: 3 / 4,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#1F2937",
  },
  camera: {
    flex: 1,
  },
  scanOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 2,
    borderColor: "#3B82F6",
    opacity: 0.5,
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#3B82F6",
  },
  cornerTopLeft: {
    position: "absolute",
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: "#3B82F6",
  },
  cornerTopRight: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: "#3B82F6",
  },
  cornerBottomLeft: {
    position: "absolute",
    bottom: 8,
    left: 8,
    width: 24,
    height: 24,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: "#3B82F6",
  },
  cornerBottomRight: {
    position: "absolute",
    bottom: 8,
    right: 8,
    width: 24,
    height: 24,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: "#3B82F6",
  },
  flashButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(31, 41, 55, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  flashButtonActive: {
    backgroundColor: "#FCD34D",
  },
  captureContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#D1D5DB",
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#3B82F6",
  },
  galleryButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },
  tipsContainer: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  tipBullet: {
    color: "#3B82F6",
    marginRight: 8,
    fontSize: 16,
  },
  tipText: {
    flex: 1,
    color: "#D1D5DB",
    fontSize: 14,
  },
  previewContainer: {
    gap: 16,
  },
  previewWrapper: {
    aspectRatio: 3 / 4,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#1F2937",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  processingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  processingText: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  errorContainer: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderWidth: 1,
    borderColor: "#EF4444",
    borderRadius: 8,
    padding: 12,
  },
  errorText: {
    color: "#FCA5A5",
    textAlign: "center",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 16,
  },
  button: {
    flex: 1,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    backgroundColor: "#3B82F6",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#4B5563",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  infoContainer: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#D1D5DB",
    marginBottom: 12,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#374151",
    padding: 8,
    borderRadius: 8,
    gap: 8,
  },
  infoBoxText: {
    flex: 1,
    fontSize: 14,
    color: "#FFFFFF",
  },
})
