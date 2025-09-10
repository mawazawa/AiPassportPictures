// /app/success/page.tsx
// Success page after payment completion with PDF download
// Shows order confirmation and provides download links
// RELEVANT FILES: app/checkout/page.tsx, lib/pdf/generator.ts, components/glass/GlassButton.tsx

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { 
  CheckCircle,
  Download,
  FileText,
  Mail,
  Printer,
  Home,
  Share2,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'
import confetti from 'canvas-confetti'

export default function SuccessPage(): React.JSX.Element {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Verify payment was completed
    const paymentComplete = sessionStorage.getItem('payment_complete')
    if (!paymentComplete) {
      router.push('/checkout')
      return
    }

    // Trigger confetti animation
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min
    }

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      })
    }, 250)

    return () => clearInterval(interval)
  }, [router])

  const handleDownloadPDF = () => {
    setDownloading(true)
    // Simulate PDF generation
    setTimeout(() => {
      setDownloading(false)
      // In production, this would trigger actual PDF download
      const link = document.createElement('a')
      link.download = 'passport-photos.pdf'
      link.href = '#'
      link.click()
    }, 2000)
  }

  const handleDownloadDigital = () => {
    // Download individual digital photo
    const photo = sessionStorage.getItem('enhanced_photo') || sessionStorage.getItem('captured_photo')
    if (photo) {
      const link = document.createElement('a')
      link.download = 'passport-photo.jpg'
      link.href = photo
      link.click()
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AI Passport Pictures',
          text: 'I just got my passport photos in 60 seconds!',
          url: 'https://aipassportpictures.com'
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    }
  }

  const handleNewPhoto = () => {
    // Clear session data
    sessionStorage.clear()
    router.push('/')
  }

  if (!mounted) return <div />

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-400/20 to-purple-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Success Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Success! 🎉
            </h1>
            <p className="text-xl text-white/80">
              Your passport photos are ready
            </p>
          </motion.div>

          {/* Order Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/60 text-sm mb-1">Order Number</p>
                  <p className="text-white font-mono text-lg">#APP-{Date.now().toString().slice(-6)}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-sm mb-1">Total Paid</p>
                  <p className="text-white font-bold text-2xl">$4.99</p>
                </div>
              </div>

              {/* Photo Preview */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square rounded-lg bg-white/10 overflow-hidden">
                    {typeof window !== 'undefined' && sessionStorage.getItem('captured_photo') && (
                      <img 
                        src={sessionStorage.getItem('captured_photo') || ''} 
                        alt={`Photo ${i}`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Download Actions */}
              <div className="space-y-3">
                <GlassButton
                  size="lg"
                  fullWidth
                  onClick={handleDownloadPDF}
                  loading={downloading}
                  icon={FileText}
                >
                  Download Print-Ready PDF
                </GlassButton>
                
                <div className="grid grid-cols-2 gap-3">
                  <GlassButton
                    variant="secondary"
                    size="lg"
                    onClick={handleDownloadDigital}
                    icon={Download}
                  >
                    Digital Copy
                  </GlassButton>
                  <GlassButton
                    variant="secondary"
                    size="lg"
                    onClick={handleShare}
                    icon={Share2}
                  >
                    Share
                  </GlassButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6 mb-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Printer className="w-5 h-5" />
                Printing Instructions
              </h3>
              <ul className="space-y-2 text-white/70 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Print on matte or glossy photo paper for best results</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Use "Actual Size" or "100%" print setting (do not scale)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Cut along the guidelines provided in the PDF</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Most pharmacies and print shops can print from the PDF</span>
                </li>
              </ul>
            </GlassCard>
          </motion.div>

          {/* Email Confirmation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-8">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="text-white/80 text-sm">
                    A copy has been sent to your phone number via SMS
                  </p>
                  <p className="text-white/60 text-xs mt-1">
                    You can download your photos anytime from the link
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <GlassButton
              variant="ghost"
              size="lg"
              onClick={handleNewPhoto}
              icon={Sparkles}
              className="flex-1"
            >
              Take Another Photo
            </GlassButton>
            <Link href="/" className="flex-1">
              <GlassButton
                variant="ghost"
                size="lg"
                icon={Home}
                fullWidth
              >
                Back to Home
              </GlassButton>
            </Link>
          </motion.div>

          {/* Rating Request */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-8"
          >
            <p className="text-white/60 text-sm">
              Happy with your photos? 
              <button className="text-white underline ml-1 hover:text-white/80">
                Leave us a review
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  )
}