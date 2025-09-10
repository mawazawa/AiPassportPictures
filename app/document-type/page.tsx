// /app/document-type/page.tsx
// Document type selection page for passport, visa, ID card photos
// Each type has specific size and formatting requirements
// RELEVANT FILES: app/review/page.tsx, app/country/page.tsx, lib/data/photo-requirements.ts

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { 
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Globe,
  FileText,
  Baby,
  GraduationCap,
  Briefcase,
  Check
} from 'lucide-react'
import Link from 'next/link'

interface DocumentType {
  id: string
  name: string
  description: string
  icon: React.ElementType
  popular?: boolean
  requirements: string[]
}

const documentTypes: DocumentType[] = [
  {
    id: 'passport',
    name: 'Passport',
    description: 'Standard passport photo for travel documents',
    icon: Globe,
    popular: true,
    requirements: ['2x2 inches (US)', '35x45mm (EU)', 'White background', 'Neutral expression']
  },
  {
    id: 'visa',
    name: 'Visa',
    description: 'Visa application photos for various countries',
    icon: FileText,
    popular: true,
    requirements: ['Country-specific sizes', 'Recent photo (< 6 months)', 'Professional quality']
  },
  {
    id: 'id-card',
    name: 'ID Card',
    description: 'National ID card or driver\'s license',
    icon: CreditCard,
    requirements: ['1x1.25 inches', 'Plain background', 'No glasses']
  },
  {
    id: 'infant-passport',
    name: 'Infant Passport',
    description: 'Special requirements for babies and toddlers',
    icon: Baby,
    requirements: ['Eyes open', 'Mouth closed', 'No toys visible', 'Parent not visible']
  },
  {
    id: 'student-id',
    name: 'Student ID',
    description: 'School and university identification',
    icon: GraduationCap,
    requirements: ['School-specific size', 'Recent photo', 'School dress code']
  },
  {
    id: 'work-permit',
    name: 'Work Permit',
    description: 'Employment authorization documents',
    icon: Briefcase,
    requirements: ['Professional attire', 'Neutral background', 'High resolution']
  }
]

export default function DocumentTypePage(): React.JSX.Element {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [selectedType, setSelectedType] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
    // Check if photo data exists
    const photo = sessionStorage.getItem('enhanced_photo') || sessionStorage.getItem('captured_photo')
    if (!photo) {
      router.push('/camera')
    }
  }, [router])

  const handleContinue = () => {
    if (selectedType) {
      sessionStorage.setItem('document_type', selectedType)
      router.push('/country')
    }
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
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/review">
              <GlassButton variant="ghost" size="sm">
                <ChevronLeft className="w-5 h-5" />
                Back
              </GlassButton>
            </Link>
            <div className="text-white font-semibold">
              Step 3 of 4
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-6xl">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Select Document Type
              </h1>
              <p className="text-white/80">
                Choose the type of document you need the photo for
              </p>
            </motion.div>

            {/* Document Type Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {documentTypes.map((type, index) => {
                const Icon = type.icon
                const isSelected = selectedType === type.id
                
                return (
                  <motion.div
                    key={type.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => setSelectedType(type.id)}
                      className="w-full text-left"
                    >
                      <GlassCard 
                        className={`p-6 hover:scale-105 transition-all duration-200 ${
                          isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent' : ''
                        }`}
                      >
                        {/* Popular Badge */}
                        {type.popular && (
                          <div className="absolute top-3 right-3">
                            <span className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full">
                              Popular
                            </span>
                          </div>
                        )}

                        {/* Icon and Selection */}
                        <div className="flex items-start justify-between mb-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            isSelected 
                              ? 'bg-gradient-to-br from-blue-400 to-purple-400' 
                              : 'bg-white/10'
                          }`}>
                            <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-white/70'}`} />
                          </div>
                          {isSelected && (
                            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <h3 className="text-white font-semibold text-lg mb-2">
                          {type.name}
                        </h3>
                        <p className="text-white/60 text-sm mb-4">
                          {type.description}
                        </p>

                        {/* Requirements Preview */}
                        <div className="space-y-1">
                          {type.requirements.slice(0, 2).map((req, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-white/40" />
                              <span className="text-xs text-white/50">{req}</span>
                            </div>
                          ))}
                          {type.requirements.length > 2 && (
                            <span className="text-xs text-white/40 pl-3">
                              +{type.requirements.length - 2} more
                            </span>
                          )}
                        </div>
                      </GlassCard>
                    </button>
                  </motion.div>
                )
              })}
            </div>

            {/* Selected Type Details */}
            {selectedType && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <GlassCard className="p-6">
                  <h3 className="text-white font-semibold mb-3">
                    Requirements for {documentTypes.find(t => t.id === selectedType)?.name}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {documentTypes.find(t => t.id === selectedType)?.requirements.map((req, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-white/80 text-sm">{req}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Continue Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center"
            >
              <GlassButton
                size="lg"
                onClick={handleContinue}
                disabled={!selectedType}
                icon={ChevronRight}
                className="min-w-[200px]"
              >
                Continue to Country Selection
              </GlassButton>
            </motion.div>

            {/* Progress Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex items-center justify-center gap-2"
            >
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}