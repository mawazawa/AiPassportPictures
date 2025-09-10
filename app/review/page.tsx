// /app/review/page.tsx
// Photo review and enhancement page with AI adjustments
// Allows users to enhance, crop, and perfect their passport photo
// RELEVANT FILES: app/camera/page.tsx, lib/ai/gemini.ts, components/glass/GlassButton.tsx

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { 
  ChevronLeft, 
  ChevronRight,
  Sparkles, 
  Crop, 
  Sun, 
  Contrast,
  RotateCw,
  Check,
  X
} from 'lucide-react'
import Link from 'next/link'

interface Enhancement {
  id: string
  label: string
  icon: React.ElementType
  applied: boolean
}

export default function ReviewPage(): React.JSX.Element {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [photoData, setPhotoData] = useState<string | null>(null)
  const [isEnhancing, setIsEnhancing] = useState(false)
  const [enhancements, setEnhancements] = useState<Enhancement[]>([
    { id: 'auto', label: 'Auto Enhance', icon: Sparkles, applied: false },
    { id: 'brightness', label: 'Brightness', icon: Sun, applied: false },
    { id: 'contrast', label: 'Contrast', icon: Contrast, applied: false },
    { id: 'crop', label: 'Auto Crop', icon: Crop, applied: false },
  ])

  useEffect(() => {
    setMounted(true)
    // Retrieve photo from session storage
    const photo = sessionStorage.getItem('captured_photo')
    if (photo) {
      setPhotoData(photo)
    } else {
      // Redirect back to camera if no photo
      router.push('/camera')
    }
  }, [router])

  const handleAutoEnhance = async () => {
    setIsEnhancing(true)
    
    // Simulate AI enhancement
    setTimeout(() => {
      setEnhancements(prev => prev.map(e => 
        e.id === 'auto' ? { ...e, applied: true } : e
      ))
      setIsEnhancing(false)
    }, 2000)
  }

  const toggleEnhancement = (id: string) => {
    setEnhancements(prev => prev.map(e => 
      e.id === id ? { ...e, applied: !e.applied } : e
    ))
  }

  const handleContinue = () => {
    // Store enhanced photo data
    sessionStorage.setItem('enhanced_photo', photoData || '')
    router.push('/document-type')
  }

  const handleRetake = () => {
    sessionStorage.removeItem('captured_photo')
    router.push('/camera')
  }

  if (!mounted) return <div />

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/camera">
              <GlassButton variant="ghost" size="sm">
                <ChevronLeft className="w-5 h-5" />
                Back
              </GlassButton>
            </Link>
            <div className="text-white font-semibold">
              Step 2 of 4
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Perfect Your Photo
              </h1>
              <p className="text-white/80">
                Our AI will automatically enhance your photo for passport compliance
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Photo Preview */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <GlassCard className="relative aspect-square overflow-hidden">
                  {photoData ? (
                    <>
                      <img 
                        src={photoData} 
                        alt="Your photo" 
                        className="w-full h-full object-cover"
                      />
                      {isEnhancing && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <div className="text-center">
                            <Sparkles className="w-12 h-12 text-white animate-pulse mx-auto mb-3" />
                            <p className="text-white font-medium">Enhancing photo...</p>
                            <p className="text-white/60 text-sm">Applying AI magic</p>
                          </div>
                        </div>
                      )}
                      
                      {/* Compliance Indicators */}
                      <div className="absolute top-4 left-4 space-y-2">
                        <ComplianceCheck label="Face Position" status="good" />
                        <ComplianceCheck label="Background" status="good" />
                        <ComplianceCheck label="Lighting" status="warning" />
                        <ComplianceCheck label="Resolution" status="good" />
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-white/60">Loading photo...</p>
                    </div>
                  )}
                </GlassCard>

                {/* Quick Actions */}
                <div className="mt-4 flex gap-2">
                  <GlassButton
                    variant="ghost"
                    size="sm"
                    onClick={handleRetake}
                    className="flex-1"
                  >
                    <RotateCw className="w-4 h-4 mr-2" />
                    Retake
                  </GlassButton>
                </div>
              </motion.div>

              {/* Enhancement Options */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                {/* Auto Enhance */}
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">AI Auto-Enhance</h3>
                        <p className="text-white/60 text-sm">One-click passport perfection</p>
                      </div>
                    </div>
                  </div>
                  <GlassButton
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleAutoEnhance}
                    disabled={isEnhancing || enhancements.find(e => e.id === 'auto')?.applied}
                  >
                    {enhancements.find(e => e.id === 'auto')?.applied ? (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        Enhanced
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Enhance Now
                      </>
                    )}
                  </GlassButton>
                </GlassCard>

                {/* Manual Adjustments */}
                <GlassCard className="p-6">
                  <h3 className="text-white font-semibold mb-4">Manual Adjustments</h3>
                  <div className="space-y-3">
                    {enhancements.filter(e => e.id !== 'auto').map((enhancement) => {
                      const Icon = enhancement.icon
                      return (
                        <button
                          key={enhancement.id}
                          onClick={() => toggleEnhancement(enhancement.id)}
                          className="w-full flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-5 h-5 text-white/70" />
                            <span className="text-white/80">{enhancement.label}</span>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            enhancement.applied 
                              ? 'bg-green-500 border-green-500' 
                              : 'border-white/30'
                          }`}>
                            {enhancement.applied && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </GlassCard>

                {/* Compliance Status */}
                <GlassCard className="p-6">
                  <h3 className="text-white font-semibold mb-4">Compliance Check</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Overall Status</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-green-400 font-medium">Passport Ready</span>
                    </div>
                  </div>
                </GlassCard>

                {/* Continue Button */}
                <GlassButton
                  size="lg"
                  fullWidth
                  onClick={handleContinue}
                  icon={ChevronRight}
                  className="mt-6"
                >
                  Continue to Document Type
                </GlassButton>
              </motion.div>
            </div>

            {/* Progress Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex items-center justify-center gap-2"
            >
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ComplianceCheck({ 
  label, 
  status 
}: { 
  label: string
  status: 'good' | 'warning' | 'error' 
}): React.JSX.Element {
  const statusConfig = {
    good: { icon: Check, color: 'text-green-400', bg: 'bg-green-500/20' },
    warning: { icon: X, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    error: { icon: X, color: 'text-red-400', bg: 'bg-red-500/20' }
  }
  
  const config = statusConfig[status]
  const Icon = config.icon
  
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bg} backdrop-blur`}>
      <Icon className={`w-3 h-3 ${config.color}`} />
      <span className="text-xs text-white/80">{label}</span>
    </div>
  )
}