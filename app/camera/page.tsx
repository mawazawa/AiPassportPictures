// /app/camera/page.tsx
// Camera capture page for taking passport photos
// Implements WebRTC camera access with face detection guides
// RELEVANT FILES: components/camera/CameraCapture.tsx, lib/ai/gemini.ts, app/page.tsx

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { CameraCapture } from '@/components/camera/CameraCapture'
import { Camera, Upload, X, AlertCircle, Check, Info, ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function CameraPage(): React.JSX.Element {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleCapture = async (imageData: string) => {
    setCapturedImage(imageData)
    setIsProcessing(true)
    
    // Store in session storage for next page
    sessionStorage.setItem('captured_photo', imageData)
    
    // Navigate to review page after short delay for UX
    setTimeout(() => {
      router.push('/review')
    }, 1500)
  }

  const handleRetake = () => {
    setCapturedImage(null)
    setIsProcessing(false)
  }

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageData = e.target?.result as string
        handleCapture(imageData)
      }
      reader.readAsDataURL(file)
    }
  }

  if (!mounted) return <div />  // Return empty div instead of null

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/">
              <GlassButton variant="ghost" size="sm">
                <ChevronLeft className="w-5 h-5" />
                Back
              </GlassButton>
            </Link>
            <div className="text-white font-semibold">
              Step 1 of 4
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Take Your Photo
              </h1>
              <p className="text-white/80">
                Position your face in the center. We'll guide you to the perfect shot.
              </p>
            </motion.div>

            {/* Tips Section */}
            {!showCamera && !capturedImage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4"
              >
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div className="space-y-2">
                    <p className="text-sm text-white/80 font-medium">Quick Tips:</p>
                    <ul className="text-sm text-white/60 space-y-1">
                      <li>• Find good lighting - face a window for best results</li>
                      <li>• Keep a neutral expression with mouth closed</li>
                      <li>• Look directly at the camera</li>
                      <li>• Remove glasses if they cause glare</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Camera/Photo Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              {showCamera && !capturedImage ? (
                <CameraCapture 
                  onCapture={handleCapture}
                  onError={(error) => {
                    console.error('Camera error:', error)
                    setShowCamera(false)
                  }}
                />
              ) : capturedImage ? (
                <GlassCard className="aspect-square relative overflow-hidden">
                  <img 
                    src={capturedImage} 
                    alt="Captured photo" 
                    className="w-full h-full object-cover"
                  />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-3" />
                        <p className="text-white font-medium">Processing photo...</p>
                        <p className="text-white/60 text-sm">Analyzing face position</p>
                      </div>
                    </div>
                  )}
                </GlassCard>
              ) : (
                <GlassCard className="aspect-square relative overflow-hidden">
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Camera className="w-24 h-24 text-white/30 mb-4" />
                    <p className="text-white/60 text-center px-8">
                      Choose an option below to get started
                    </p>
                  </div>
                </GlassCard>
              )}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              {!capturedImage && !showCamera ? (
                <>
                  <GlassButton
                    size="lg"
                    icon={Camera}
                    className="flex-1"
                    onClick={() => setShowCamera(true)}
                  >
                    Use Camera
                  </GlassButton>
                  <label className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleUpload}
                    />
                    <GlassButton
                      variant="secondary"
                      size="lg"
                      icon={Upload}
                      className="w-full"
                      onClick={(e) => e.currentTarget.parentElement?.click()}
                    >
                      Upload Photo
                    </GlassButton>
                  </label>
                </>
              ) : capturedImage && !isProcessing ? (
                <>
                  <GlassButton
                    variant="secondary"
                    size="lg"
                    className="flex-1"
                    onClick={handleRetake}
                  >
                    Retake Photo
                  </GlassButton>
                  <GlassButton
                    size="lg"
                    className="flex-1"
                    onClick={() => router.push('/review')}
                  >
                    Use This Photo
                  </GlassButton>
                </>
              ) : showCamera ? (
                <GlassButton
                  variant="ghost"
                  size="lg"
                  className="flex-1"
                  onClick={() => setShowCamera(false)}
                >
                  Cancel
                </GlassButton>
              ) : null}
            </motion.div>

            {/* Progress Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex items-center justify-center gap-2"
            >
              <div className="w-3 h-3 rounded-full bg-white" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}