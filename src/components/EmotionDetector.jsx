import React, { useRef, useEffect, useState } from 'react'
import * as faceapi from 'face-api.js'
import { Camera, RefreshCcw } from 'lucide-react'

const EmotionDetector = ({ onEmotionDetected }) => {
  const videoRef = useRef()
  const canvasRef = useRef()
  const [modelsLoaded, setModelsLoaded] = useState(false)
  const [error, setError] = useState(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = '/models'
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ])
        setModelsLoaded(true)
      } catch (err) {
        console.error("Failed to load models", err)
        setError("Models not found in /public/models. Please follow setup instructions.")
      }
    }
    loadModels()
  }, [])

  const startVideo = async () => {
    try {
      // 1. Check if mediaDevices API is available (requires localhost or HTTPS)
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera API not available. Ensure you are on HTTPS or localhost.");
      }

      // 2. Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      
      // 3. Attach stream to video element
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsVideoPlaying(true); // Triggers re-render to hide the overlay button
      }
    } catch (err) {
      console.error("Error accessing webcam:", err);
      
      // 4. Handle specific camera errors
      let errorMsg = "Webcam access denied.";
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        errorMsg = "Camera permission denied. Please allow camera access in your browser's URL bar and reload.";
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        errorMsg = "No camera hardware found on this device.";
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        errorMsg = "Camera is already in use by another application or tab.";
      } else {
        errorMsg = err.message || "Failed to start camera.";
      }
      
      setError(errorMsg);
    }
  }

  const handleVideoPlay = () => {
    setInterval(async () => {
      if (canvasRef.current && videoRef.current && modelsLoaded) {
        const detections = await faceapi.detectAllFaces(
          videoRef.current, 
          new faceapi.TinyFaceDetectorOptions()
        ).withFaceExpressions()

        if (detections && detections.length > 0) {
          const expressions = detections[0].expressions
          const topEmotion = Object.keys(expressions).reduce((a, b) => expressions[a] > expressions[b] ? a : b)
          onEmotionDetected(topEmotion)
          
          // Draw detection on canvas if needed
          const displaySize = { 
            width: videoRef.current.videoWidth, 
            height: videoRef.current.videoHeight 
          }
          faceapi.matchDimensions(canvasRef.current, displaySize)
          const resizedDetections = faceapi.resizeResults(detections, displaySize)
          canvasRef.current.getContext('2d').clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
          faceapi.draw.drawDetections(canvasRef.current, resizedDetections)
          faceapi.draw.drawFaceExpressions(canvasRef.current, resizedDetections)
        }
      }
    }, 500)
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-red-500/10 border border-red-500/20 rounded-3xl gap-4">
        <p className="text-red-400 font-medium">{error}</p>
        <button onClick={() => window.location.reload()} className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-bold">
          <RefreshCcw size={16} /> Retry
        </button>
      </div>
    )
  }

  return (
    <div className="relative aspect-video rounded-3xl overflow-hidden glass border-white/10 group">
      {!isVideoPlaying ? (
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 flex-col gap-4 z-10 bg-background/80 backdrop-blur-sm">
          <Camera size={48} />
          <p>{modelsLoaded ? "Ready to start detection" : "Loading AI models..."}</p>
          {modelsLoaded && (
            <button 
              onClick={startVideo}
              className="px-6 py-2 rounded-full bg-primary text-white font-bold glow-primary"
            >
              Start Webcam
            </button>
          )}
        </div>
      ) : null}
      
      <video 
        ref={videoRef} 
        autoPlay 
        muted 
        onPlay={handleVideoPlay}
        width="100%"
        height="100%"
        className="object-cover w-full h-full"
      />
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" />
    </div>
  )
}

export default EmotionDetector
