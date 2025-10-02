"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from "react-native"
import MapView, { Marker, PROVIDER_GOOGLE, PROVIDER_DEFAULT } from "react-native-maps"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import * as Location from "expo-location"
import { useGame } from "../../src/context/GameContext"

export default function MapScreen() {
  const { hotspots, cars, quests, events, refreshHotspots } = useGame()
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const router = useRouter()

  useEffect(() => {
    getUserLocation()
  }, [])

  const getUserLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== "granted") {
        setLoading(false)
        return
      }

      const location = await Location.getCurrentPositionAsync({})
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      })
      setLoading(false)
    } catch (error) {
      console.error("Error getting location:", error)
      setLoading(false)
    }
  }

  const handleRefreshHotspots = async () => {
    setRefreshing(true)
    try {
      await refreshHotspots()
    } catch (error) {
      console.error("Error refreshing hotspots:", error)
    } finally {
      setRefreshing(false)
    }
  }

  const getMarkerColor = (rarity: string) => {
    switch (rarity) {
      case "legendary":
        return "#F59E0B"
      case "epic":
        return "#8B5CF6"
      case "rare":
        return "#3B82F6"
      case "uncommon":
        return "#10B981"
      default:
        return "#6B7280"
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading map...</Text>
      </View>
    )
  }

  if (!userLocation) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="location-outline" size={64} color="#4B5563" />
        <Text style={styles.errorTitle}>Location Access Required</Text>
        <Text style={styles.errorText}>Please enable location services to view the map.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={getUserLocation}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Car Hotspots</Text>
        <Text style={styles.headerSubtitle}>Find rare cars at special locations around you</Text>
      </View>

      {/* Map */}
      <MapView
        provider={Platform.OS === "android" ? PROVIDER_GOOGLE : PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation
        showsMyLocationButton
      >
        {/* Hotspot markers */}
        {hotspots.map((hotspot) => (
          <Marker
            key={hotspot.id}
            coordinate={{
              latitude: hotspot.location.lat,
              longitude: hotspot.location.lng,
            }}
            pinColor={getMarkerColor(hotspot.rarity)}
            title={hotspot.name}
            description={`${hotspot.rarity.toUpperCase()} - ${hotspot.carTypes.join(", ")}`}
          />
        ))}

        {/* Car capture locations */}
        {cars.map((car) => (
          <Marker
            key={car.id}
            coordinate={{
              latitude: car.captureLocation.lat,
              longitude: car.captureLocation.lng,
            }}
            pinColor="#10B981"
          >
            <View style={styles.carMarker}>
              <Ionicons name="car-sport" size={20} color="#FFFFFF" />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Floating action buttons */}
      <View style={styles.fabContainer}>
        <TouchableOpacity
          style={[styles.fab, refreshing && styles.fabDisabled]}
          onPress={handleRefreshHotspots}
          disabled={refreshing}
        >
          <Ionicons name="refresh" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.fab} onPress={getUserLocation}>
          <Ionicons name="locate" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.fab, styles.fabPrimary]} onPress={() => router.push("/(tabs)/camera")}>
          <Ionicons name="camera" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Active quest card */}
      <View style={styles.questCard}>
        <Text style={styles.questTitle}>Daily Quest</Text>
        <Text style={styles.questDescription}>
          {quests.find((q) => !q.completed && q.type === "daily")?.description || "Complete quests to earn rewards"}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111827",
  },
  loadingText: {
    color: "#FFFFFF",
    marginTop: 16,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111827",
    paddingHorizontal: 32,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    padding: 16,
    backgroundColor: "#1F2937",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  map: {
    flex: 1,
  },
  carMarker: {
    width: 32,
    height: 32,
    backgroundColor: "#10B981",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  fabContainer: {
    position: "absolute",
    bottom: 100,
    right: 16,
    gap: 12,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  fabPrimary: {
    backgroundColor: "#3B82F6",
  },
  fabDisabled: {
    opacity: 0.5,
  },
  questCard: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  questTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  questDescription: {
    fontSize: 14,
    color: "#D1D5DB",
  },
})
