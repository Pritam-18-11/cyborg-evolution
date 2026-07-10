import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  HiOutlineCpuChip,
  HiOutlineBolt,
  HiOutlineEye,
  HiOutlineBeaker,
  HiOutlineCircleStack,
  HiOutlineShieldCheck,
  HiOutlineCheck,
} from 'react-icons/hi2'

const ABILITIES = [
  {
    id: 'neural',
    icon: HiOutlineCpuChip,
    title: 'Neural Intelligence',
    description:
      'Thought-speed decisions powered by a synthetic neural mesh, fused directly with human cognition for instant reasoning. Every impulse is processed, filtered and understood before the body even reacts, turning raw instinct into calculated intelligence.',
  },
  {
    id: 'quantum',
    icon: HiOutlineBolt,
    title: 'Quantum Processing',
    description:
      'Parallel computation across infinite probability states, solving problems no classical mind could untangle alone. Entire futures are simulated and compared in the time it takes to blink, letting the cyborg act on the single best outcome.',
  },
  {
    id: 'vision',
    icon: HiOutlineEye,
    title: 'Smart Vision',
    description:
      'Augmented perception that reads the world in real time, layering data, depth and context over every glance. Faces, objects, distances and threats are identified instantly, turning ordinary sight into a constant stream of insight.',
  },
  {
    id: 'nano',
    icon: HiOutlineBeaker,
    title: 'Nano Technology',
    description:
      'Self-repairing microscopic systems living in every cell, healing damage before it is even consciously felt. Wounds close, tissue regenerates and fatigue resets, keeping the body running at peak condition around the clock.',
  },
  {
    id: 'memory',
    icon: HiOutlineCircleStack,
    title: 'AI Memory',
    description:
      'Infinite recall, indexed instantly and cross-linked forever, so nothing important is ever truly forgotten again. Every memory stays sharp and searchable for a lifetime, free from the fading and distortion of a purely biological mind.',
  },
  {
    id: 'defense',
    icon: HiOutlineShieldCheck,
    title: 'Cyber Defense',
    description:
      'Adaptive firewalls that think and evolve faster than any incoming threat, guarding both mind and machine. Every intrusion attempt is studied, countered and learned from, making the system stronger with each attack it survives.',
  },
]

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// explicit bento placement classes for each ability tile (desktop only)
const PLACEMENT = [
  'lg:col-start-3 lg:row-start-1',
  'lg:col-start-4 lg:row-start-1',
  'lg:col-start-3 lg:row-start-2',
  'lg:col-start-4 lg:row-start-2',
  'lg:col-start-1 lg:col-span-2 lg:row-start-3',
  'lg:col-start-3 lg:col-span-2 lg:row-start-3',
]

/**
 * Abilities
 * A bento-style "Activate Core Systems" panel. Instead of six identical
 * cards, there's one large core tile with a live progress ring, and six
 * clickable modules the user activates one by one — a real playable
 * moment instead of a static grid.
 */
export default function Abilities() {
  const [activated, setActivated] = useState(new Set())
  const [pulsing, setPulsing] = useState(false)

  const toggle = (id) => {
    setActivated((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const activateAll = () => {
    setPulsing(true)
    ABILITIES.forEach((a, i) => {
      setTimeout(() => {
        setActivated((prev) => new Set(prev).add(a.id))
        if (i === ABILITIES.length - 1) setTimeout(() => setPulsing(false), 400)
      }, i * 180)
    })
  }

  const resetAll = () => setActivated(new Set())

  const progress = activated.size / ABILITIES.length
  const dashOffset = useMemo(() => CIRCUMFERENCE * (1 - progress), [progress])

  return (
    <section id="abilities" className="relative w-full overflow-hidden bg-void py-28 px-6">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-neon-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[450px] w-[450px] rounded-full bg-neon-purple/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-body text-xs tracking-[0.35em] text-neon-cyan/90">
            CYBER ABILITIES
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Activate <span className="text-gradient">Core Systems</span>
          </h2>
          <p className="mt-5 font-body text-white/60">
            Tap each module to bring it online. Every cybernetic being is
            built on six core systems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
          {/* Core tile */}
          <div className="glass relative flex flex-col items-center justify-center overflow-hidden rounded-2xl p-8 text-center lg:col-start-1 lg:col-span-2 lg:row-start-1 lg:row-span-2">
            <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
            <div className="relative flex h-36 w-36 items-center justify-center">
              <svg width="136" height="136" viewBox="0 0 136 136" className="absolute -rotate-90">
                <circle cx="68" cy="68" r={RADIUS} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
                <motion.circle
                  cx="68"
                  cy="68"
                  r={RADIUS}
                  stroke="url(#coreGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={CIRCUMFERENCE}
                  animate={{ strokeDashoffset: dashOffset }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="coreGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#33F6FF" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.div
                animate={{ scale: pulsing ? [1, 1.15, 1] : 1 }}
                transition={{ duration: 0.6, repeat: pulsing ? Infinity : 0 }}
                className="font-display text-3xl font-black text-white"
              >
                {activated.size}
                <span className="text-white/30">/{ABILITIES.length}</span>
              </motion.div>
            </div>

            <h3 className="font-display relative mt-6 text-lg font-bold text-white">
              SYSTEM CORE
            </h3>
            <p className="relative mt-2 font-body text-sm text-white/50">
              {activated.size === ABILITIES.length
                ? 'All systems online. Evolution complete.'
                : 'Systems online — tap modules to activate'}
            </p>

            <div className="relative mt-6 flex gap-3">
              <button
                onClick={activateAll}
                className="rounded-full bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple px-5 py-2 font-body text-xs font-bold tracking-wide text-void transition-transform hover:scale-105"
              >
                ACTIVATE ALL
              </button>
              <button
                onClick={resetAll}
                className="rounded-full border border-white/15 px-5 py-2 font-body text-xs font-bold tracking-wide text-white/60 transition-colors hover:text-white"
              >
                RESET
              </button>
            </div>
          </div>

          {/* Ability tiles */}
          {ABILITIES.map((ability, i) => {
            const Icon = ability.icon
            const isOn = activated.has(ability.id)
            return (
              <motion.button
                key={ability.id}
                onClick={() => toggle(ability.id)}
                whileTap={{ scale: 0.97 }}
                className={`group relative overflow-hidden rounded-2xl border p-6 text-left backdrop-blur-xl transition-all duration-500 ${PLACEMENT[i]} ${
                  isOn
                    ? 'border-neon-cyan/50 bg-white/[0.06] shadow-neon'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl transition-all duration-500 ${
                      isOn
                        ? 'bg-gradient-to-br from-neon-cyan/30 to-neon-purple/30 text-neon-cyan'
                        : 'bg-white/5 text-white/40 group-hover:text-white/70'
                    }`}
                  >
                    <Icon />
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ scale: isOn ? 1 : 0, opacity: isOn ? 1 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-neon-cyan text-void"
                  >
                    <HiOutlineCheck className="text-sm" />
                  </motion.div>
                </div>

                <h3 className="font-display mt-4 text-base font-bold text-white">
                  {ability.title}
                </h3>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-white/50">
                  {ability.description}
                </p>

                <span
                  className={`mt-3 inline-block font-body text-[10px] tracking-[0.25em] transition-colors duration-300 ${
                    isOn ? 'text-neon-cyan' : 'text-white/25'
                  }`}
                >
                  {isOn ? 'ONLINE' : 'OFFLINE'}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}