// /components/glass/GlassButton.tsx
// Glass morphism button component with beautiful visual effects
// Primary CTA button for the app with mobile-first design
// RELEVANT FILES: lib/utils.ts, app/page.tsx, app/globals.css

'use client'

import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface GlassButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode
  icon?: LucideIcon
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  fullWidth?: boolean
  loading?: boolean
}

export function GlassButton({
  children,
  icon: Icon,
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  loading = false,
  className,
  disabled,
  ...props
}: GlassButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-base min-h-[48px]',
    lg: 'px-8 py-4 text-lg min-h-[56px]',
    xl: 'px-10 py-5 text-xl min-h-[64px]'
  }

  const variantClasses = {
    primary: 'bg-glass-white text-white border-glass-border',
    secondary: 'bg-transparent text-white border-white/30',
    ghost: 'bg-transparent text-white border-transparent hover:bg-glass-white'
  }

  return (
    <motion.button
      className={cn(
        // Base glass styles
        'relative overflow-hidden rounded-2xl font-semibold',
        'backdrop-blur-xl transition-all duration-300',
        'border shadow-[0_8px_32px_rgba(31,38,135,0.15)]',
        'touch-target no-tap-highlight gpu-accelerated',
        'flex items-center justify-center gap-3',
        
        // Hover effects
        'hover:shadow-[0_8px_32px_rgba(31,38,135,0.25)]',
        'hover:border-glass-hover hover:bg-glass-hover',
        'hover:-translate-y-0.5',
        
        // Active effects
        'active:translate-y-0 active:shadow-[0_4px_16px_rgba(31,38,135,0.2)]',
        
        // Size classes
        sizeClasses[size],
        
        // Variant classes
        variantClasses[variant],
        
        // Conditional classes
        fullWidth && 'w-full',
        (disabled || loading) && 'opacity-50 cursor-not-allowed pointer-events-none',
        
        className
      )}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      {...props}
    >
      {/* Glass reflection effect */}
      <span className="absolute inset-0 rounded-2xl">
        <span className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50" />
        <span className="absolute inset-x-0 top-0 h-px bg-white/30" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-black/20" />
      </span>

      {/* Shimmer effect on hover */}
      <motion.span
        className="absolute inset-0 -translate-x-full"
        animate={{
          translateX: ['-100%', '200%'],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 3,
        }}
      >
        <span className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
      </motion.span>

      {/* Button content */}
      <span className="relative flex items-center gap-2">
        {loading ? (
          <motion.span
            className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        ) : Icon ? (
          <Icon className="w-5 h-5" />
        ) : null}
        {children}
      </span>
    </motion.button>
  )
}