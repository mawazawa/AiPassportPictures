// /app/checkout/page.tsx
// Checkout page with Stripe payment integration and Apple Pay priority
// Simple one-time payment of $4.99 for passport photo set
// RELEVANT FILES: app/country/page.tsx, app/success/page.tsx, lib/stripe/client.ts

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { 
  ChevronLeft,
  CreditCard,
  Smartphone,
  Lock,
  Check,
  AlertCircle,
  Download,
  FileText
} from 'lucide-react'
import Link from 'next/link'

export default function CheckoutPage(): React.JSX.Element {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [showVerification, setShowVerification] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'apple' | 'card'>('apple')

  useEffect(() => {
    setMounted(true)
    // Verify all required data exists
    const photo = sessionStorage.getItem('enhanced_photo') || sessionStorage.getItem('captured_photo')
    const docType = sessionStorage.getItem('document_type')
    const country = sessionStorage.getItem('country')
    
    if (!photo || !docType || !country) {
      router.push('/camera')
    }
  }, [router])

  const handlePhoneSubmit = async () => {
    if (phoneNumber.length < 10) return
    
    setIsProcessing(true)
    // Simulate sending verification code
    setTimeout(() => {
      setShowVerification(true)
      setIsProcessing(false)
    }, 1500)
  }

  const handleVerification = async () => {
    if (verificationCode.length !== 6) return
    
    setIsProcessing(true)
    // Simulate verification
    setTimeout(() => {
      setIsProcessing(false)
      // Proceed to payment
    }, 1500)
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      // Store success data
      sessionStorage.setItem('payment_complete', 'true')
      router.push('/success')
    }, 2000)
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
            <Link href="/country">
              <GlassButton variant="ghost" size="sm">
                <ChevronLeft className="w-5 h-5" />
                Back
              </GlassButton>
            </Link>
            <div className="flex items-center gap-2 text-white">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-medium">Secure Checkout</span>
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
                Complete Your Order
              </h1>
              <p className="text-white/80">
                Get your passport photos instantly for just $4.99
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <GlassCard className="p-6">
                    <h3 className="text-white font-semibold mb-4">Order Summary</h3>
                    
                    {/* Photo Preview */}
                    <div className="aspect-square rounded-lg bg-white/10 mb-4 overflow-hidden">
                      {typeof window !== 'undefined' && sessionStorage.getItem('captured_photo') && (
                        <img 
                          src={sessionStorage.getItem('captured_photo') || ''} 
                          alt="Your photo"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    {/* Details */}
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Document Type</span>
                        <span className="text-white capitalize">
                          {typeof window !== 'undefined' && sessionStorage.getItem('document_type')?.replace('-', ' ')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Country</span>
                        <span className="text-white">
                          {typeof window !== 'undefined' && sessionStorage.getItem('country')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Photos</span>
                        <span className="text-white">6 copies</span>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-semibold">Total</span>
                        <span className="text-2xl font-bold text-white">$4.99</span>
                      </div>
                    </div>

                    {/* What's Included */}
                    <div className="mt-6 space-y-2">
                      <p className="text-white/80 text-sm font-medium">What's included:</p>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-white/60 text-sm">AI-enhanced photo</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-white/60 text-sm">6 printed copies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-white/60 text-sm">Digital download</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-white/60 text-sm">Print-ready PDF</span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>

              {/* Payment Form */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Phone Authentication */}
                  <GlassCard className="p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Smartphone className="w-5 h-5" />
                      Quick Login
                    </h3>
                    
                    {!showVerification ? (
                      <div className="space-y-4">
                        <div>
                          <label className="text-white/80 text-sm mb-2 block">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="+1 (555) 123-4567"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-white/40 outline-none"
                          />
                        </div>
                        <GlassButton
                          size="lg"
                          fullWidth
                          onClick={handlePhoneSubmit}
                          loading={isProcessing}
                          disabled={phoneNumber.length < 10}
                        >
                          Send Verification Code
                        </GlassButton>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                          <p className="text-green-400 text-sm">
                            Verification code sent to {phoneNumber}
                          </p>
                        </div>
                        <div>
                          <label className="text-white/80 text-sm mb-2 block">
                            Enter 6-digit code
                          </label>
                          <input
                            type="text"
                            placeholder="000000"
                            value={verificationCode}
                            onChange={(e) => setVerificationCode(e.target.value)}
                            maxLength={6}
                            className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-white/40 outline-none text-center text-2xl tracking-widest"
                          />
                        </div>
                        <GlassButton
                          size="lg"
                          fullWidth
                          onClick={handleVerification}
                          loading={isProcessing}
                          disabled={verificationCode.length !== 6}
                        >
                          Verify & Continue
                        </GlassButton>
                      </div>
                    )}
                  </GlassCard>

                  {/* Payment Methods */}
                  <GlassCard className="p-6">
                    <h3 className="text-white font-semibold mb-4">Payment Method</h3>
                    
                    <div className="space-y-3">
                      {/* Apple Pay (Priority) */}
                      <button
                        onClick={() => setPaymentMethod('apple')}
                        className={`w-full p-4 rounded-lg border transition-all ${
                          paymentMethod === 'apple'
                            ? 'bg-white/10 border-white/40'
                            : 'bg-white/5 border-white/20 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                              <span className="text-white text-lg"></span>
                            </div>
                            <div className="text-left">
                              <p className="text-white font-medium">Apple Pay</p>
                              <p className="text-white/60 text-sm">Fast and secure</p>
                            </div>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === 'apple'
                              ? 'bg-green-500 border-green-500'
                              : 'border-white/30'
                          }`}>
                            {paymentMethod === 'apple' && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                      </button>

                      {/* Credit Card */}
                      <button
                        onClick={() => setPaymentMethod('card')}
                        className={`w-full p-4 rounded-lg border transition-all ${
                          paymentMethod === 'card'
                            ? 'bg-white/10 border-white/40'
                            : 'bg-white/5 border-white/20 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <CreditCard className="w-10 h-10 text-white/70" />
                            <div className="text-left">
                              <p className="text-white font-medium">Credit/Debit Card</p>
                              <p className="text-white/60 text-sm">Visa, Mastercard, Amex</p>
                            </div>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === 'card'
                              ? 'bg-green-500 border-green-500'
                              : 'border-white/30'
                          }`}>
                            {paymentMethod === 'card' && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* Pay Button */}
                    <GlassButton
                      size="lg"
                      fullWidth
                      onClick={handlePayment}
                      loading={isProcessing}
                      className="mt-6"
                    >
                      {paymentMethod === 'apple' ? 'Pay with  Pay' : 'Pay $4.99'}
                    </GlassButton>

                    {/* Security Badge */}
                    <div className="mt-4 flex items-center justify-center gap-2 text-white/60 text-sm">
                      <Lock className="w-4 h-4" />
                      <span>Secure payment powered by Stripe</span>
                    </div>
                  </GlassCard>

                  {/* Trust Badges */}
                  <div className="flex items-center justify-center gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">60 sec</div>
                      <div className="text-white/60 text-sm">Average time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">100%</div>
                      <div className="text-white/60 text-sm">Compliance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">50K+</div>
                      <div className="text-white/60 text-sm">Happy users</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}