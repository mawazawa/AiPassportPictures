// /app/layout.tsx
// Root layout for AiPassportPictures app with glass morphism design
// Sets up global styles, fonts, and metadata for the entire application
// RELEVANT FILES: app/globals.css, app/page.tsx, components/glass/GlassButton.tsx

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Passport Pictures - Get Perfect Passport Photos in 60 Seconds',
  description: 'AI-powered passport photo app. Get government-compliant passport photos instantly from your phone. No travel, no wait, just $4.99.',
  keywords: 'passport photo, visa photo, ID photo, passport picture, AI photo, online passport photo',
  authors: [{ name: 'AiPassportPictures.com' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover',
  themeColor: '#0066FF',
  manifest: '/manifest.json',
  openGraph: {
    title: 'AI Passport Pictures - Perfect Photos in 60 Seconds',
    description: 'Get government-compliant passport photos instantly from your phone.',
    url: 'https://aipassportpictures.com',
    siteName: 'AI Passport Pictures',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AI Passport Pictures',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Passport Pictures',
    description: 'Get perfect passport photos in 60 seconds',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${inter.className} h-full safe-area-padding`}>
        {children}
      </body>
    </html>
  )
}