import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CameraIcon, XIcon, ZapIcon, ImageIcon, RefreshCwIcon, CheckCircleIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { recognizeCar } from '../utils/apiService';
import Button from '../components/ui/Button';
const CameraPage: React.FC = () => {
  const [captureMode, setCaptureMode] = useState(true);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanLines, setScanLines] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [flashMode, setFlashMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    addCar,
    setIsCapturing,
    setCapturedCar
  } = useGame();
  const navigate = useNavigate();
  // Toggle scan lines animation when in capture mode
  useEffect(() => {
    if (captureMode) {
      setScanLines(true);
      return () => setScanLines(false);
    }
  }, [captureMode]);
  // Initialize camera if permission is granted
  useEffect(() => {
    if (cameraPermission) {
      const initCamera = async () => {
        try {
          if (!videoRef.current) return;
          const constraints = {
            video: {
              facingMode: 'environment',
              width: {
                ideal: 1280
              },
              height: {
                ideal: 720
              }
            }
          };
          const stream = await navigator.mediaDevices.getUserMedia(constraints);
          videoRef.current.srcObject = stream;
          setCameraActive(true);
        } catch (err) {
          console.error('Error accessing camera:', err);
          setCameraPermission(false);
        }
      };
      initCamera();
      // Cleanup function to stop camera when component unmounts
      return () => {
        if (videoRef.current && videoRef.current.srcObject) {
          const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
          tracks.forEach(track => track.stop());
          setCameraActive(false);
        }
      };
    }
  }, [cameraPermission]);
  // Request camera permission
  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true
      });
      stream.getTracks().forEach(track => track.stop()); // Stop the stream immediately
      setCameraPermission(true);
    } catch (err) {
      console.error('Error requesting camera permission:', err);
      setCameraPermission(false);
    }
  };
  const handleCapture = () => {
    if (cameraActive && videoRef.current && canvasRef.current) {
      // Capture from video stream
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageDataUrl = canvas.toDataURL('image/jpeg');
        setPreviewImage(imageDataUrl);
        setCaptureMode(false);
      }
    } else if (fileInputRef.current) {
      // Fall back to file input
      fileInputRef.current.click();
    }
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewImage(reader.result as string);
        setCaptureMode(false);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleRetake = () => {
    setPreviewImage(null);
    setCaptureMode(true);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  const handleIdentify = async () => {
    if (!previewImage) return;
    setIsProcessing(true);
    setError(null);
    try {
      // Get the file from the input or create one from canvas
      let file: File | null = null;
      if (fileInputRef.current?.files?.length) {
        file = fileInputRef.current.files[0];
      } else if (canvasRef.current) {
        // Convert canvas to blob
        const blob = await new Promise<Blob>(resolve => {
          canvasRef.current?.toBlob(blob => {
            if (blob) resolve(blob);
          }, 'image/jpeg');
        });
        file = new File([blob], 'capture.jpg', {
          type: 'image/jpeg'
        });
      }
      if (!file) {
        throw new Error('No image file found');
      }
      // Call the car recognition service
      const result = await recognizeCar(file);
      if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to identify car');
      }
      // Store the captured image with the car data
      const carData = {
        ...result.data,
        capturedImage: previewImage // Store the original captured image
      };
      // Add to collection
      addCar(carData);
      // Set as captured car for animation
      setCapturedCar(carData);
      // Set capturing mode for animation
      setIsCapturing(true);
      // Navigate to home to show capture animation
      navigate('/');
    } catch (error) {
      console.error('Error identifying car:', error);
      setError(error instanceof Error ? error.message : 'Failed to identify car');
    } finally {
      setIsProcessing(false);
    }
  };
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4 flex items-center justify-between">
        <h1 className="text-white text-xl font-bold font-heading">
          Car Scanner
        </h1>
        <button onClick={() => navigate('/')} className="text-gray-400 hover:text-white">
          <XIcon size={24} />
        </button>
      </div>
      <div className="p-4">
        <AnimatePresence mode="wait">
          {/* Camera Permission Request */}
          {captureMode && cameraPermission === null && <motion.div key="permission" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="flex flex-col items-center justify-center">
              <div className="w-full aspect-[3/4] bg-gray-800 rounded-xl flex flex-col items-center justify-center mb-6">
                <CameraIcon size={64} className="mx-auto mb-4 text-primary" />
                <h2 className="text-white font-bold text-lg mb-2">
                  Camera Access Required
                </h2>
                <p className="text-gray-400 text-center px-6 mb-4">
                  To capture cars, we need access to your camera. Please grant
                  permission when prompted.
                </p>
                <Button variant="primary" onClick={requestCameraPermission}>
                  Allow Camera Access
                </Button>
              </div>
            </motion.div>}
          {/* Camera View */}
          {captureMode && cameraPermission !== null && <motion.div key="camera" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="flex flex-col items-center justify-center">
              <div className="w-full aspect-[3/4] bg-gray-800 rounded-xl flex flex-col items-center justify-center mb-6 overflow-hidden relative">
                {cameraPermission ? <>
                    <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover" />
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="absolute top-4 right-4 z-10">
                      <button onClick={() => setFlashMode(!flashMode)} className={`w-10 h-10 rounded-full flex items-center justify-center ${flashMode ? 'bg-yellow-500 text-yellow-900' : 'bg-gray-800 bg-opacity-70 text-white'}`}>
                        <ZapIcon size={18} />
                      </button>
                    </div>
                  </> : <div className="text-gray-400 text-center p-6 z-10">
                    <CameraIcon size={64} className="mx-auto mb-4 text-primary" />
                    <p className="text-white font-medium">
                      Camera permission denied
                    </p>
                    <p className="text-gray-400 mt-2">
                      You can still use the app by uploading images
                    </p>
                  </div>}
                {/* AR-style scan lines */}
                {scanLines && <>
                    <div className="scan-line"></div>
                    <div className="absolute inset-0 border-2 border-primary opacity-50 rounded-lg"></div>
                    <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-lg"></div>
                    <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-lg"></div>
                    <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl-lg"></div>
                    <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-lg"></div>
                  </>}
                <input type="file" accept="image/*" capture="environment" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
              </div>
              <div className="flex items-center mb-6">
                <motion.button whileTap={{
              scale: 0.9
            }} onClick={handleCapture} className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-gray-300 shadow-lg">
                  <div className="w-16 h-16 bg-primary rounded-full"></div>
                </motion.button>
                {!cameraPermission && <button onClick={() => fileInputRef.current?.click()} className="ml-4 w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
                    <ImageIcon size={20} className="text-white" />
                  </button>}
              </div>
              <div className="bg-gray-800 rounded-xl p-4 w-full">
                <h3 className="text-white font-medium font-heading mb-2">
                  Car Spotting Tips
                </h3>
                <ul className="text-gray-300 text-sm space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Rare cars are more likely to appear at hotspots</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Make sure the car is clearly visible in the frame
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Legendary cars have a special glow effect</span>
                  </li>
                </ul>
              </div>
            </motion.div>}
          {/* Preview & Identification */}
          {!captureMode && <motion.div key="preview" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="flex flex-col items-center">
              <div className="w-full aspect-[3/4] bg-gray-800 rounded-xl overflow-hidden mb-6 relative shadow-lg">
                {previewImage && <img src={previewImage} alt="Car preview" className="w-full h-full object-contain" />}
                {isProcessing && <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center flex-col z-10">
                    <div className="relative mb-8">
                      <div className="w-16 h-16 border-4 border-gray-600 border-t-primary rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CameraIcon size={24} className="text-primary" />
                      </div>
                    </div>
                    <div className="space-y-2 text-center">
                      <div className="flex items-center justify-center">
                        <RefreshCwIcon size={16} className="text-primary mr-2 animate-spin" />
                        <p className="text-white font-medium">
                          Identifying car...
                        </p>
                      </div>
                      <p className="text-gray-400 text-sm">
                        Analyzing make, model, and rarity
                      </p>
                      <div className="w-48 h-1 bg-gray-700 rounded-full overflow-hidden mt-2">
                        <motion.div className="h-full bg-primary" initial={{
                    width: '0%'
                  }} animate={{
                    width: '100%'
                  }} transition={{
                    duration: 2,
                    repeat: Infinity
                  }} />
                      </div>
                    </div>
                  </div>}
              </div>
              {error && <div className="w-full bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-3 mb-4">
                  <p className="text-red-300">{error}</p>
                </div>}
              <div className="flex space-x-4 w-full">
                <Button variant="ghost" onClick={handleRetake} disabled={isProcessing} className="flex-1">
                  Retake
                </Button>
                <Button variant="primary" onClick={handleIdentify} disabled={isProcessing} loading={isProcessing} className="flex-1">
                  Identify
                </Button>
              </div>
              <div className="mt-6 bg-gray-800 rounded-xl p-4 w-full">
                <h3 className="text-white font-medium font-heading mb-2">
                  What happens next?
                </h3>
                <p className="text-gray-300 text-sm">
                  Our AI will identify the car and determine its rarity. Rarer
                  cars are worth more points and can be traded for other rare
                  cars.
                </p>
                <div className="mt-3 flex items-center justify-between bg-gray-700 p-2 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircleIcon size={16} className="text-green-400 mr-2" />
                    <span className="text-white text-sm">
                      Image saved with car data
                    </span>
                  </div>
                  <div className="text-xs text-gray-400">
                    Compare with AI result
                  </div>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </div>;
};
export default CameraPage;
