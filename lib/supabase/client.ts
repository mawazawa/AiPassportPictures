// /lib/supabase/client.ts
// Supabase client configuration for browser and server
// Handles database connections and authentication
// RELEVANT FILES: lib/supabase/schema.sql, app/api/supabase/route.ts

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

/**
 * Supabase client for browser usage
 * @returns Supabase client instance
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface IPhoto {
  id: string
  userId: string
  imageUrl: string
  processedUrl?: string
  documentType: string
  country: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  complianceScore?: number
  createdAt: string
  updatedAt: string
}

export interface IPayment {
  id: string
  userId: string
  photoId: string
  amount: number
  currency: string
  status: 'pending' | 'succeeded' | 'failed'
  stripePaymentId?: string
  createdAt: string
}

export interface IUser {
  id: string
  phone: string
  email?: string
  createdAt: string
  updatedAt: string
}