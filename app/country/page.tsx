// /app/country/page.tsx  
// Country selection page with specific photo requirements
// Displays country-specific dimensions and guidelines for photos
// RELEVANT FILES: app/document-type/page.tsx, app/checkout/page.tsx, lib/data/country-requirements.ts

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassButton } from '@/components/glass/GlassButton'
import { GlassCard } from '@/components/glass/GlassCard'
import { 
  ChevronLeft,
  ChevronRight,
  Search,
  MapPin,
  Info,
  Check
} from 'lucide-react'
import Link from 'next/link'

interface Country {
  code: string
  name: string
  flag: string
  photoSize: string
  requirements: string[]
  popular?: boolean
}

const countries: Country[] = [
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    photoSize: '2x2 inches (51x51mm)',
    requirements: ['White background', 'Taken within 6 months', 'No glasses', 'Neutral expression'],
    popular: true
  },
  {
    code: 'UK',
    name: 'United Kingdom',
    flag: '🇬🇧',
    photoSize: '35x45mm',
    requirements: ['Light grey background', 'No smile', 'Eyes open and visible', 'No head covering'],
    popular: true
  },
  {
    code: 'EU',
    name: 'European Union',
    flag: '🇪🇺',
    photoSize: '35x45mm',
    requirements: ['Light background', 'Recent photo', 'Frontal view', '70-80% face coverage'],
    popular: true
  },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    photoSize: '50x70mm',
    requirements: ['White background', 'Neutral expression', 'Taken by professional', 'Guarantor required']
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    photoSize: '35x45mm',
    requirements: ['Plain background', 'No glasses', 'Natural expression', 'Good lighting']
  },
  {
    code: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    photoSize: '45x35mm',
    requirements: ['White background', 'No accessories', 'Recent photo', 'No retouching']
  },
  {
    code: 'CN',
    name: 'China',
    flag: '🇨🇳',
    photoSize: '33x48mm',
    requirements: ['White background', 'No jewelry', 'Natural expression', 'Ears visible']
  },
  {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    photoSize: '35x35mm',
    requirements: ['White background', 'No uniform', '80% face coverage', 'Matt finish']
  },
  {
    code: 'BR',
    name: 'Brazil',
    flag: '🇧🇷',
    photoSize: '50x70mm',
    requirements: ['White background', 'Recent photo', 'No accessories', 'Professional quality']
  },
  {
    code: 'MX',
    name: 'Mexico',
    flag: '🇲🇽',
    photoSize: '35x45mm',
    requirements: ['White background', 'No glasses', 'Formal attire', 'No retouching']
  }
]

export default function CountryPage(): React.JSX.Element {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
  const [filteredCountries, setFilteredCountries] = useState(countries)

  useEffect(() => {
    setMounted(true)
    // Check if previous data exists
    const photo = sessionStorage.getItem('enhanced_photo') || sessionStorage.getItem('captured_photo')
    const docType = sessionStorage.getItem('document_type')
    if (!photo || !docType) {
      router.push('/camera')
    }
  }, [router])

  useEffect(() => {
    const filtered = countries.filter(country => 
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.code.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredCountries(filtered)
  }, [searchQuery])

  const handleContinue = () => {
    if (selectedCountry) {
      sessionStorage.setItem('country', selectedCountry)
      router.push('/checkout')
    }
  }

  if (!mounted) return <div />

  const selectedCountryData = countries.find(c => c.code === selectedCountry)

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/document-type">
              <GlassButton variant="ghost" size="sm">
                <ChevronLeft className="w-5 h-5" />
                Back
              </GlassButton>
            </Link>
            <div className="text-white font-semibold">
              Step 4 of 4
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 p-4">
          <div className="max-w-6xl mx-auto">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Select Your Country
              </h1>
              <p className="text-white/80">
                Each country has specific photo requirements
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <GlassCard className="p-2">
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-white/50 ml-3" />
                  <input
                    type="text"
                    placeholder="Search country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-white placeholder-white/50 outline-none py-3"
                  />
                </div>
              </GlassCard>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Country List */}
              <div className="lg:col-span-2">
                {/* Popular Countries */}
                {!searchQuery && (
                  <div className="mb-6">
                    <h3 className="text-white/80 font-medium mb-3">Popular Countries</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {countries.filter(c => c.popular).map((country, index) => (
                        <motion.button
                          key={country.code}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => setSelectedCountry(country.code)}
                          className="w-full"
                        >
                          <GlassCard className={`p-4 hover:scale-105 transition-all ${
                            selectedCountry === country.code ? 'ring-2 ring-white' : ''
                          }`}>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{country.flag}</span>
                                <div className="text-left">
                                  <p className="text-white font-medium">{country.name}</p>
                                  <p className="text-white/60 text-sm">{country.photoSize}</p>
                                </div>
                              </div>
                              {selectedCountry === country.code && (
                                <Check className="w-5 h-5 text-green-400" />
                              )}
                            </div>
                          </GlassCard>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Countries */}
                <div>
                  <h3 className="text-white/80 font-medium mb-3">
                    {searchQuery ? 'Search Results' : 'All Countries'}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                    {filteredCountries.filter(c => !c.popular || searchQuery).map((country, index) => (
                      <motion.button
                        key={country.code}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.02 }}
                        onClick={() => setSelectedCountry(country.code)}
                        className="w-full"
                      >
                        <GlassCard className={`p-4 hover:scale-105 transition-all ${
                          selectedCountry === country.code ? 'ring-2 ring-white' : ''
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{country.flag}</span>
                              <div className="text-left">
                                <p className="text-white font-medium">{country.name}</p>
                                <p className="text-white/60 text-sm">{country.photoSize}</p>
                              </div>
                            </div>
                            {selectedCountry === country.code && (
                              <Check className="w-5 h-5 text-green-400" />
                            )}
                          </div>
                        </GlassCard>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Requirements Panel */}
              <div>
                {selectedCountryData ? (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <GlassCard className="p-6 sticky top-4">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">{selectedCountryData.flag}</span>
                        <div>
                          <h3 className="text-white font-semibold text-lg">
                            {selectedCountryData.name}
                          </h3>
                          <p className="text-white/60 text-sm">
                            Photo Size: {selectedCountryData.photoSize}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-4">
                        <h4 className="text-white/80 font-medium mb-3 flex items-center gap-2">
                          <Info className="w-4 h-4" />
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {selectedCountryData.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-green-400 mt-0.5" />
                              <span className="text-white/70 text-sm">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <GlassButton
                        size="lg"
                        fullWidth
                        onClick={handleContinue}
                        icon={ChevronRight}
                        className="mt-6"
                      >
                        Continue to Checkout
                      </GlassButton>
                    </GlassCard>
                  </motion.div>
                ) : (
                  <GlassCard className="p-6">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-white/30 mx-auto mb-3" />
                      <p className="text-white/60">
                        Select a country to see requirements
                      </p>
                    </div>
                  </GlassCard>
                )}
              </div>
            </div>

            {/* Progress Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex items-center justify-center gap-2"
            >
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white" />
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}