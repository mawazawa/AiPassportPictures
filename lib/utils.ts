// /lib/utils.ts
// Utility functions for the AiPassportPictures app
// Provides class name merging and other common utilities
// RELEVANT FILES: components/glass/GlassButton.tsx, components/glass/GlassCard.tsx

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}