'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function BackgroundEffects() {
  return (
    <div>
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Mesh Gradient Background */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% -20%, rgba(14, 165, 233, 0.15), transparent),
              radial-gradient(ellipse 60% 40% at 100% 100%, rgba(217, 70, 239, 0.15), transparent),
              radial-gradient(ellipse 50% 30% at 0% 0%, rgba(14, 165, 233, 0.1), transparent),
              radial-gradient(ellipse 40% 60% at 100% 0%, rgba(217, 70, 239, 0.08), transparent)
            `,
          }}
        />

        {/* Grid Pattern */}
        <div
          className="fixed inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14, 165, 233, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14, 165, 233, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)',
          }}
        />

        {/* Floating Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/12 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 70%)' }}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -30, 50, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 20, ease: 'easeInOut', repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/12 w-[350px] h-[350px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(217,70,239,0.15) 0%, transparent 70%)' }}
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 40, -20, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{ duration: 25, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }}
        />

        <motion.div
          className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 15, ease: 'easeInOut', repeat: Infinity }}
        />

        {/* Floating Code Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="fixed pointer-events-none text-xs font-mono opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              color: Math.random() > 0.5 ? '#0ea5e9' : '#d946ef',
            }}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: [0, 1, 0], y: [0, -100, -200] }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
          >
            {['const', 'function', 'async', 'await', 'return', 'import', 'export', 'interface', 'type', 'const'][Math.floor(Math.random() * 10)]}
          </motion.div>
        ))}

        {/* Grid Lines */}
        <svg className="fixed inset-0 pointer-events-none opacity-5" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Floating Code Blocks */}
        <motion.div
          className="fixed top-20 left-10 pointer-events-none"
          style={{ zIndex: 1 }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 1, -1, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 font-mono text-xs text-zinc-300 shadow-2xl min-w-[280px]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="text-zinc-300 leading-relaxed">
{`const deploy = async () => {
  const result = await k8s.apply({
    manifest: loadYaml('./k8s/'),
    namespace: 'production'
  });
  return result;
};`}
            </pre>
          </div>
        </motion.div>

        <motion.div
          className="fixed bottom-20 right-10 pointer-events-none"
          style={{ zIndex: 1 }}
          animate={{
            y: [0, 15, 0],
            rotate: [0, -1, 1, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        >
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 font-mono text-xs text-zinc-300 shadow-2xl min-w-[280px]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="text-zinc-300 leading-relaxed">
{`apiVersion: v1
kind: Service
metadata:
  name: mcp-server
spec:
  ports:
    - port: 8080
      targetPort: 8080
  selector:
    app: mcp-server`}
            </pre>
          </div>
        </motion.div>

        {/* Animated Border Lines */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-0.5 h-full bg-gradient-to-b from-transparent via-accent-500 to-transparent"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          <motion.div
            className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-transparent via-primary-400 to-transparent"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-accent-500 to-transparent"
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          />
        </div>
      </div>
    </div>
  )
}