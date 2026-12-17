'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Hero() {
  const roles = [
    'Senior Software Engineer',
    'Kubernetes Architect',
    'Cloud Native Specialist',
    'AI/LLM Engineer',
    'DevOps Automation Expert',
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden pb-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 backdrop-blur-xl border border-white/10 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-primary-400"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-sm font-medium text-zinc-300">
              Open to Freelance &amp; Contract Work
            </span>
            <span className="text-xs text-zinc-500">|</span>
            <span className="text-sm font-medium text-primary-400">5+ Years Experience</span>
          </motion.div>

          {/* Name &amp; Title */}
          <motion.h1
            className="mb-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span className="text-white">Mohit Gupta</span>
            <br />
            <span className="bg-gradient-to-r from-primary-400 via-accent-500 to-primary-400 bg-clip-text text-transparent">
              Senior Software Engineer
            </span>
          </motion.h1>

          {/* Rotating Roles */}
          <motion.div
            className="mb-8 min-h-[60px] flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="text-lg sm:text-xl text-zinc-300 mr-2">I build</span>
            <RoleRotator roles={roles} />
          </motion.div>

          {/* Description */}
          <motion.p
            className="mb-10 max-w-3xl mx-auto text-lg sm:text-xl text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Crafting scalable cloud-native systems, automating infrastructure, and engineering AI-powered solutions.
            From Kubernetes clusters to LLM pipelines — I turn complex problems into production-ready systems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.a
              href="#contact"
              className={cn(
                'group relative inline-flex items-center justify-center gap-2 px-8 py-4',
                'text-base font-semibold text-zinc-950',
                'bg-gradient-to-r from-primary-400 via-accent-500 to-primary-400',
                'rounded-xl shadow-xl shadow-primary-400/30',
                'hover:shadow-2xl hover:shadow-primary-400/50',
                'transition-all duration-300',
                'bg-[length:200%_100%] hover:bg-[right]'
              )}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Start a Project
              <motion.svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </motion.a>

            <motion.a
              href="#projects"
              className={cn(
                'inline-flex items-center justify-center gap-2 px-8 py-4',
                'text-base font-semibold text-zinc-300',
                'bg-zinc-900/50 backdrop-blur-xl',
                'border border-white/10 hover:border-primary-500/50',
                'rounded-xl transition-all duration-300',
                'hover:bg-white/5 hover:text-white'
              )}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View Work
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <StatCard value="5+" label="Years Experience" icon="🚀" />
            <StatCard value="50+" label="Projects Delivered" icon="📦" />
            <StatCard value="15+" label="Technologies" icon="⚙️" />
            <StatCard value="100%" label="Client Satisfaction" icon="⭐" />
          </motion.div>
        </div>

        {/* Scroll Indicator - Fixed position, responsive */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 hidden sm:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>

        {/* Mobile Scroll Indicator - simpler */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-zinc-500 sm:hidden"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}

function RoleRotator({ roles }: { roles: string[] }) {
  return (
    <span className="relative h-8 overflow-hidden">
      {roles.map((role, index) => (
        <motion.span
          key={role}
          className="absolute left-0 right-0 text-lg font-medium bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4, delay: index * 2 }}
        >
          {role}
        </motion.span>
      ))}
    </span>
  )
}

function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <motion.div
      className="relative p-6 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-primary-500/30 hover:bg-white/5 transition-all duration-300"
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-3xl sm:text-4xl font-bold text-white">{value}</div>
      <div className="text-sm text-zinc-400 mt-1">{label}</div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}