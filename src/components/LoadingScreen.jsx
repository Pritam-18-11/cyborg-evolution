import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * LoadingScreen
 * Displays a short boot-sequence animation with an animated cyborg eye
 * and a progress bar, then fades out into the main page.
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 12) + 6
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setHidden(true), 400)
          setTimeout(() => onComplete?.(), 1100)
          return 100
        }
        return next
      })
    }, 140)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void-deep"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          {/* ambient grid */}
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute inset-0 bg-radial-glow" />

          {/* Cyborg Eye */}
          <div className="relative flex items-center justify-center">
            <motion.svg
              width="140"
              height="140"
              viewBox="0 0 140 140"
              fill="none"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {/* outer ring rotating */}
              <motion.circle
                cx="70"
                cy="70"
                r="62"
                stroke="url(#ringGradient)"
                strokeWidth="1.5"
                strokeDasharray="6 10"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '70px 70px' }}
              />
              {/* mid ring, opposite rotation */}
              <motion.circle
                cx="70"
                cy="70"
                r="48"
                stroke="#33F6FF"
                strokeOpacity="0.4"
                strokeWidth="1"
                animate={{ rotate: -360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '70px 70px' }}
              />
              {/* eyelid shape */}
              <motion.path
                d="M15 70 Q70 30 125 70 Q70 110 15 70 Z"
                stroke="#7C3AED"
                strokeWidth="1.5"
                fill="rgba(51,246,255,0.03)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
              {/* iris core, pulsing */}
              <motion.circle
                cx="70"
                cy="70"
                r="16"
                fill="url(#irisGradient)"
                animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* pupil */}
              <circle cx="70" cy="70" r="5" fill="#050816" />

              <defs>
                <linearGradient id="ringGradient" x1="0" y1="0" x2="140" y2="140">
                  <stop offset="0%" stopColor="#33F6FF" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
                <radialGradient id="irisGradient">
                  <stop offset="0%" stopColor="#33F6FF" />
                  <stop offset="100%" stopColor="#2E6BFF" />
                </radialGradient>
              </defs>
            </motion.svg>
          </div>

          {/* Wordmark */}
          <motion.p
            className="font-display mt-8 text-xs tracking-[0.4em] text-neon-cyan/80"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            INITIALIZING CYBORG EVOLUTION
          </motion.p>

          {/* Progress bar */}
          <div className="relative mt-6 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <p className="mt-3 font-body text-sm text-white/50">{Math.min(progress, 100)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
