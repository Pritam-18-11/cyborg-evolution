import { useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineUserCircle, HiOutlineCpuChip, HiOutlineSparkles } from 'react-icons/hi2'

const STAGES = [
  {
    key: 'human',
    tag: 'HUMAN',
    icon: HiOutlineUserCircle,
    label: 'Stage One',
    title: 'Human Evolution',
    description:
      'For millennia, human progress moved at the pace of biology. Now that ceiling is gone — cognition, memory and perception are ready to be rebuilt on new foundations.',
    color: '#33F6FF',
  },
  {
    key: 'ai',
    tag: 'AI',
    icon: HiOutlineCpuChip,
    label: 'Stage Two',
    title: 'Artificial Intelligence',
    description:
      'A synthetic mind learns, adapts and reasons alongside its human counterpart — not as a tool to operate, but as a layer of intelligence woven into thought itself.',
    color: '#2E6BFF',
  },
  {
    key: 'cyborg',
    tag: 'CYBORG',
    icon: HiOutlineSparkles,
    label: 'Stage Three',
    title: 'Cybernetic Future',
    description:
      'Flesh and circuitry converge into a single being. What emerges is neither fully human nor fully machine — it is the first true cyborg civilization.',
    color: '#A855F7',
  },
]

/**
 * About
 * An interactive "evolution dial" — instead of static cards, the user
 * drags a knob across a track to move between the three stages of
 * Cyborg Evolution. Content cross-fades to match the dial position.
 * Fully pointer + keyboard operable.
 */
export default function About() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [percent, setPercent] = useState(0) // 0-100, knob position

  const stage = STAGES[activeIndex]

  const updateFromClientX = useCallback((clientX) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const raw = ((clientX - rect.left) / rect.width) * 100
    const clamped = Math.min(100, Math.max(0, raw))
    setPercent(clamped)
    const idx = Math.round((clamped / 100) * (STAGES.length - 1))
    setActiveIndex(idx)
  }, [])

  const handlePointerDown = (e) => {
    setDragging(true)
    e.target.setPointerCapture?.(e.pointerId)
    updateFromClientX(e.clientX)
  }
  const handlePointerMove = (e) => {
    if (!dragging) return
    updateFromClientX(e.clientX)
  }
  const handlePointerUp = () => {
    setDragging(false)
    // snap knob visually to the settled stage
    setPercent((activeIndex / (STAGES.length - 1)) * 100)
  }

  const jumpTo = (i) => {
    setActiveIndex(i)
    setPercent((i / (STAGES.length - 1)) * 100)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') jumpTo(Math.min(STAGES.length - 1, activeIndex + 1))
    if (e.key === 'ArrowLeft') jumpTo(Math.max(0, activeIndex - 1))
  }

  const knobPosition = dragging ? percent : (activeIndex / (STAGES.length - 1)) * 100

  return (
    <section id="about" className="relative w-full overflow-hidden bg-void-deep py-28 px-6">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="font-body text-xs tracking-[0.35em] text-neon-purple/90">
            ABOUT CYBORG EVOLUTION
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Drag Through <span className="text-gradient">The Evolution</span>
          </h2>
          <p className="mt-5 font-body text-white/60">
            Slide the dial to move through the three stages — from a single
            biological mind to a fully merged cybernetic being.
          </p>
        </motion.div>

        {/* Dial track */}
        <div
          className="relative mx-auto mb-4 h-2 max-w-lg select-none rounded-full bg-white/10"
          ref={trackRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple"
            style={{ width: `${knobPosition}%` }}
          />

          {/* tick stops */}
          {STAGES.map((s, i) => (
            <button
              key={s.key}
              onClick={() => jumpTo(i)}
              aria-label={`Jump to ${s.title}`}
              className="absolute top-1/2 h-4 w-4 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-white/20 bg-void-deep transition-colors"
              style={{ left: `${(i / (STAGES.length - 1)) * 100}%` }}
            />
          ))}

          {/* draggable knob */}
          <div
            role="slider"
            tabIndex={0}
            aria-valuemin={0}
            aria-valuemax={STAGES.length - 1}
            aria-valuenow={activeIndex}
            aria-label="Evolution stage dial"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            className="absolute top-1/2 flex h-8 w-8 -translate-y-1/2 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-neon-cyan to-neon-purple shadow-neon active:cursor-grabbing"
            style={{ left: `${knobPosition}%` }}
          >
            <div className="h-2 w-2 rounded-full bg-white" />
          </div>
        </div>

        {/* stage labels under track */}
        <div className="mx-auto mb-14 flex max-w-lg justify-between font-body text-xs tracking-[0.25em]">
          {STAGES.map((s, i) => (
            <span
              key={s.key}
              className={`transition-colors duration-300 ${
                activeIndex === i ? 'text-neon-cyan' : 'text-white/30'
              }`}
            >
              {s.tag}
            </span>
          ))}
        </div>

        {/* content panel — cross-fades with the active stage */}
        <div className="relative min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="glass relative overflow-hidden rounded-2xl p-8 md:p-10"
            >
              <div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-40"
                style={{
                  background: `radial-gradient(500px circle at 0% 0%, ${stage.color}22, transparent 60%)`,
                }}
              />
              <span className="font-body text-xs tracking-[0.3em] text-neon-cyan/70">
                {stage.label}
              </span>

              <div className="mt-5 flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-xl text-3xl"
                  style={{ background: `${stage.color}1A`, color: stage.color }}
                >
                  <stage.icon />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">{stage.title}</h3>
              </div>

              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-white/60">
                {stage.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}