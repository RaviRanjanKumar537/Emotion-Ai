import React, { useRef, useEffect, useState } from 'react'
import * as faceapi from 'face-api.js'
import { Camera, RefreshCcw } from 'lucide-react'

const EmotionDetector = ({ onEmotionDetected }) => {
  const videoRef = useRef(); const canvasRef = useRef(); const [modelsLoaded, setModelsLoaded] = useState(false); const [error, setError] = useState(null)
  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([faceapi.nets.tinyFaceDetector.loadFromUri('/models'), faceapi.nets.faceExpressionNet.loadFromUri('/models')])
        setModelsLoaded(true)
      } catch (err) { setError("Models not found in /public/models.") }
    }; loadModels()
  }, [])
  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: {} }).then(stream => { videoRef.current.srcObject = stream }).catch(() => setError("Webcam access denied."))
  }
  const handleVideoPlay = () => {
    setInterval(async () => {
      if (canvasRef.current && videoRef.current && modelsLoaded) {
        const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions()
        if (detections?.[0]) onEmotionDetected(Object.keys(detections[0].expressions).reduce((a, b) => detections[0].expressions[a] > detections[0].expressions[b] ? a : b))
      }
    }, 500)
  }
  return (
    <div className="relative aspect-video rounded-3xl overflow-hidden glass border-white/10">
      {!videoRef.current?.srcObject && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 flex-col gap-4">
          <Camera size={48} />
          <button onClick={startVideo} className="px-6 py-2 rounded-full bg-primary text-white font-bold glow-primary">Start Webcam</button>
        </div>
      )}
      <video ref={videoRef} autoPlay muted onPlay={handleVideoPlay} className="object-cover w-full h-full" />
    </div>
  )
}
export default EmotionDetector
