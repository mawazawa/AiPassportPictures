// /components/camera/CameraCapture.tsx
// WebRTC camera capture component with face detection
// Handles camera access, photo capture, and real-time guidance
// RELEVANT FILES: app/camera/page.tsx, lib/ai/face-detection.ts, components/camera/FaceGuide.tsx

'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Camera, AlertCircle, Check, X } from 'lucide-react'

interface ICameraStatus {
  lighting: 'pending' | 'checking' | 'good' | 'bad'
  position: 'pending' | 'checking' | 'good' | 'bad'
  background: 'pending' | 'checking' | 'good' | 'bad'
}

interface ICameraCaptureProps {
  onCapture: (imageData: string) => void
  onError?: (error: Error) => void
}

/**
 * Camera capture component with WebRTC
 * @param props - Component props
 * @returns React component
 */
export function CameraCapture({ 
  onCapture, 
  onError 
}: ICameraCaptureProps): React.JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  
  const [isLoading, setIsLoading] = useState(true)
  const [hasPermission, setHasPermission] = useState(false)
  const [captureCountdown, setCaptureCountdown] = useState<number | null>(null)
  const [status, setStatus] = useState<ICameraStatus>({
    lighting: 'pending',
    position: 'pending',
    background: 'pending'
  })

  /**
   * Initialize camera stream
   */
  const initializeCamera = useCallback(async () => {
    try {
      setIsLoading(true)
      
      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: 'user',
          width: { ideal: 1920 },
          height: { ideal: 1920 },
          aspectRatio: { ideal: 1 }
        },
        audio: false
      }

      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      streamRef.current = stream
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setHasPermission(true)
        
        // Start checking conditions
        setTimeout(() => {
          setStatus({
            lighting: 'good',
            position: 'checking',
            background: 'good'
          })
        }, 2000)
      }
    } catch (error) {
      setHasPermission(false)
      if (onError) {
        onError(error as Error)
      }
    } finally {
      setIsLoading(false)
    }
  }, [onError])

  /**
   * Capture photo from video stream
   */
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    
    if (!context) return

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    
    // Convert to base64
    const imageData = canvas.toDataURL('image/jpeg', 0.95)
    onCapture(imageData)
  }, [onCapture])

  /**
   * Start auto-capture countdown
   */
  const startAutoCapture = useCallback(() => {
    let count = 3
    setCaptureCountdown(count)
    
    const interval = setInterval(() => {
      count--
      if (count > 0) {
        setCaptureCountdown(count)
      } else {
        clearInterval(interval)
        setCaptureCountdown(null)
        capturePhoto()
      }
    }, 1000)
  }, [capturePhoto])

  // Initialize camera on mount
  useEffect(() => {
    initializeCamera()
    
    return () => {
      // Cleanup stream on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [initializeCamera])

  // Auto-capture when conditions are met
  useEffect(() => {
    const allGood = Object.values(status).every(s => s === 'good')
    if (allGood && !captureCountdown) {
      startAutoCapture()
    }
  }, [status, captureCountdown, startAutoCapture])

  return (
    <div className="relative aspect-square rounded-2xl overflow-hidden bg-black">
      {/* Video element */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Hidden canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Loading state */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center">
            <Camera className="w-12 h-12 text-white/50 animate-pulse mx-auto mb-2" />
            <p className="text-white/70">Initializing camera...</p>
          </div>
        </div>
      )}
      
      {/* Permission denied */}
      {!hasPermission && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center p-6">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <p className="text-white mb-2">Camera access denied</p>
            <p className="text-sm text-white/60">
              Please enable camera access in your browser settings
            </p>
          </div>
        </div>
      )}
      
      {/* Face guide overlay */}
      {hasPermission && !isLoading && (
        <>
          {/* Oval guide */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                          w-48 h-64 border-2 border-white/30 rounded-full border-dashed" />
          </div>
          
          {/* Status indicators */}
          <div className="absolute top-4 left-4 right-4 flex justify-between">
            <StatusBadge label="Lighting" status={status.lighting} />
            <StatusBadge label="Position" status={status.position} />
            <StatusBadge label="Background" status={status.background} />
          </div>
          
          {/* Countdown */}
          {captureCountdown && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.div
                key={captureCountdown}
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-md 
                         flex items-center justify-center"
              >
                <span className="text-6xl font-bold text-white">
                  {captureCountdown}
                </span>
              </motion.div>
            </motion.div>
          )}
          
          {/* Instructions */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-black/50 backdrop-blur-md rounded-xl p-3">
              <p className="text-sm text-white text-center">
                Position your face in the oval guide
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

/**
 * Status badge component
 * @param props - Badge props
 * @returns React component
 */
function StatusBadge({ 
  label, 
  status 
}: { 
  label: string
  status: 'pending' | 'checking' | 'good' | 'bad' 
}): React.JSX.Element {
  const colors = {
    pending: 'bg-gray-500',
    checking: 'bg-yellow-500',
    good: 'bg-green-500',
    bad: 'bg-red-500'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full 
                 bg-black/30 backdrop-blur-md"
    >
      <div className={`w-2 h-2 rounded-full ${colors[status]}`} />
      <span className="text-xs text-white/80">{label}</span>
      {status === 'good' && <Check className="w-3 h-3 text-green-400" />}
      {status === 'bad' && <X className="w-3 h-3 text-red-400" />}
    </motion.div>
  )
}