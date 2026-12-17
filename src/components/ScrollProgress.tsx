'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollTop / docHeight
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      className={cn(
        'fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-primary-400 via-accent-500 to-primary-400',
        'shadow-[0_0_20px_rgba(14,165,233,0.5),0_0_40px_rgba(217,70,239,0.3)]'
      )}
      style={{ width: `${scrollProgress * 100}%` }}
      animate={{ scaleX: scrollProgress }}
      transition={{ duration: 0.1, ease: 'easeOut' }}
      role="progressbar"
      aria-valuenow={Math.round(scrollProgress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    />
  )
}