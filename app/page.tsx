// /app/page.tsx
// Landing page for AiPassportPictures with glass morphism hero section
// Mobile-first design optimized for quick conversion
// RELEVANT FILES: components/glass/GlassButton.tsx, components/glass/GlassCard.tsx, app/camera/page.tsx

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { 
  Camera, 
  Check, 
  Clock, 
  DollarSign,
  Shield,
  Smartphone,
  Zap,
  Globe,
  Award,
  Users
} from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      </div>

      {/* Floating orbs for depth */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
            >
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm text-white/90">100% Government Compliant</span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Perfect Passport Photos
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200">
                in 60 Seconds
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto"
            >
              AI-powered passport photos from your phone. 
              No travel, no wait, no hassle.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            >
              <Link href="/camera">
                <GlassButton
                  size="xl"
                  icon={Camera}
                  className="min-w-[250px]"
                >
                  Take Your Photo
                </GlassButton>
              </Link>
              <GlassButton
                variant="secondary"
                size="xl"
                className="min-w-[250px]"
                onClick={() => {
                  // Scroll to features
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Learn More
              </GlassButton>
            </motion.div>

            {/* Price tag */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white/70"
            >
              <span className="text-3xl font-bold text-white">$4.99</span>
              <span className="ml-2">• Ready instantly • Download or print</span>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center"
            >
              <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Why Choose AI Passport Pictures?
              </h2>
              <p className="text-xl text-white/70">
                The fastest, easiest, and most reliable way to get passport photos
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    hoverable
                  >
                    <div className="text-2xl font-bold text-brand-primary">
                      {feature.stat}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                How It Works
              </h2>
              <p className="text-xl text-white/70">
                Three simple steps to perfect passport photos
              </p>
            </motion.div>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard hoverable>
                    <div className="flex items-center gap-6">
                      <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-primary/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-brand-primary">
                          {index + 1}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-white/70">
                          {step.description}
                        </p>
                      </div>
                      <step.icon className="w-8 h-8 text-white/50 hidden sm:block" />
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Join thousands who've already got their perfect passport photos
            </p>
            <Link href="/camera">
              <GlassButton size="xl" icon={Camera} className="min-w-[300px]">
                Take Your Photo Now
              </GlassButton>
            </Link>
          </motion.div>
        </section>
      </div>
    </main>
  )
}

const features = [
  {
    icon: Clock,
    title: "60 Second Process",
    description: "From photo to download in under a minute",
    stat: "<60s"
  },
  {
    icon: DollarSign,
    title: "Save Money",
    description: "70% cheaper than pharmacy photos",
    stat: "$4.99"
  },
  {
    icon: Shield,
    title: "100% Compliant",
    description: "Guaranteed acceptance or your money back",
    stat: "99.9%"
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Works perfectly on any smartphone",
    stat: "iOS & Android"
  },
  {
    icon: Zap,
    title: "AI Enhanced",
    description: "Perfect lighting and background every time",
    stat: "AI Powered"
  },
  {
    icon: Globe,
    title: "200+ Countries",
    description: "Support for passport requirements worldwide",
    stat: "Global"
  }
]

const steps = [
  {
    icon: Camera,
    title: "Take or Upload Photo",
    description: "Use your phone camera or upload an existing photo. Our AI guides you to the perfect position."
  },
  {
    icon: Zap,
    title: "AI Enhancement",
    description: "Our AI removes backgrounds, fixes lighting, and ensures compliance with government requirements."
  },
  {
    icon: Check,
    title: "Download & Print",
    description: "Get your photos instantly. Download as PDF, share via WhatsApp, or email to yourself."
  }
]