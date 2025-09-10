// /components/glass/GlassModal.tsx
// Glass morphism modal component for overlays and dialogs
// Provides beautiful translucent modal with backdrop blur and animations
// RELEVANT FILES: lib/utils.ts, components/glass/GlassButton.tsx, components/glass/GlassCard.tsx

'use client'

import React, { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { GlassButton } from './GlassButton'

interface IGlassModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnBackdrop?: boolean
  closeButton?: boolean
  className?: string
}

/**
 * Glass morphism modal component
 * @param props - Modal props
 * @returns React component
 */
export function GlassModal({
  isOpen,
  onClose,
  children,
  title,
  description,
  size = 'md',
  closeOnBackdrop = true,
  closeButton = true,
  className
}: IGlassModalProps): React.JSX.Element {
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-[95vw]'
  }

  // Handle escape key
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, handleEscape])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={closeOnBackdrop ? onClose : undefined}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ 
              type: "spring",
              damping: 25,
              stiffness: 300
            }}
            className={cn(
              "fixed left-1/2 top-1/2 z-50",
              "-translate-x-1/2 -translate-y-1/2",
              "w-full",
              sizeClasses[size],
              "max-h-[90vh] overflow-hidden",
              className
            )}
          >
            <div className="relative overflow-hidden rounded-2xl bg-glass-white backdrop-blur-2xl border border-glass-border shadow-2xl">
              {/* Glass effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 pointer-events-none" />
              
              {/* Inner shadow for depth */}
              <div className="absolute inset-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] pointer-events-none rounded-2xl" />

              {/* Header */}
              {(title || closeButton) && (
                <div className="relative border-b border-glass-border px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      {title && (
                        <h2 className="text-xl font-semibold text-white">
                          {title}
                        </h2>
                      )}
                      {description && (
                        <p className="mt-1 text-sm text-white/70">
                          {description}
                        </p>
                      )}
                    </div>
                    {closeButton && (
                      <GlassButton
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        className="ml-4"
                        aria-label="Close modal"
                      >
                        <X className="w-4 h-4" />
                      </GlassButton>
                    )}
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="relative max-h-[calc(90vh-8rem)] overflow-y-auto p-6">
                {children}
              </div>

              {/* Animated shimmer */}
              <motion.div
                className="absolute inset-0 -translate-x-full pointer-events-none"
                animate={{
                  translateX: ['-100%', '200%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 5,
                  ease: "linear"
                }}
              >
                <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}