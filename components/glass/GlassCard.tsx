// /components/glass/GlassCard.tsx
// Glass morphism card component for content containers
// Used for document type selection, country picker, and other UI sections
// RELEVANT FILES: lib/utils.ts, app/page.tsx, components/glass/GlassButton.tsx

'use client'

import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  icon?: LucideIcon
  title?: string
  description?: string
  selected?: boolean
  hoverable?: boolean
  clickable?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'xl'
}

export function GlassCard({
  children,
  icon: Icon,
  title,
  description,
  selected = false,
  hoverable = true,
  clickable = false,
  padding = 'md',
  className,
  ...props
}: GlassCardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  }

  return (
    <motion.div
      className={cn(
        // Base glass styles
        'relative overflow-hidden rounded-2xl',
        'bg-glass-white backdrop-blur-xl',
        'border border-glass-border',
        'shadow-[0_8px_32px_rgba(31,38,135,0.15)]',
        
        // Inner shadows for depth
        'shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]',
        
        // Padding
        paddingClasses[padding],
        
        // Conditional styles
        hoverable && 'transition-all duration-300',
        hoverable && 'hover:shadow-[0_8px_32px_rgba(31,38,135,0.25)]',
        hoverable && 'hover:border-glass-hover hover:bg-glass-hover',
        hoverable && 'hover:-translate-y-1',
        
        clickable && 'cursor-pointer active:translate-y-0',
        
        selected && 'ring-2 ring-brand-primary ring-offset-2 ring-offset-transparent',
        selected && 'bg-glass-hover border-brand-primary/50',
        
        className
      )}
      whileHover={hoverable ? { scale: 1.02 } : undefined}
      whileTap={clickable ? { scale: 0.98 } : undefined}
      {...props}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 pointer-events-none" />
      
      {/* Top highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      
      {/* Content */}
      <div className="relative">
        {(Icon || title || description) && (
          <div className="mb-4">
            {Icon && (
              <div className="mb-3">
                <Icon className={cn(
                  "w-8 h-8",
                  selected ? "text-brand-primary" : "text-white/80"
                )} />
              </div>
            )}
            {title && (
              <h3 className="text-lg font-semibold text-white mb-1">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-sm text-white/70">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
      
      {/* Selected indicator */}
      {selected && (
        <motion.div
          className="absolute top-3 right-3"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <div className="w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}