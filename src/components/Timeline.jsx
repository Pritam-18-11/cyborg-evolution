import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  HiOutlineUser,
  HiOutlineCpuChip,
  HiOutlineBolt,
  HiOutlineGlobeAlt,
} from 'react-icons/hi2'

gsap.registerPlugin(ScrollTrigger)

const STAGES = [
  { icon: HiOutlineUser, year: '2026', title: 'Human', description: 'Biology alone. Intelligence bound by a single brain, a single body, a single lifetime.' },
  { icon: HiOutlineCpuChip, year: '2041', title: 'AI Integration', description: 'Synthetic cognition enters the loop — augmenting memory, perception and decision-making in real time.' },
  { icon: HiOutlineBolt, year: '2067', title: 'Cybernetic Enhancement', description: 'Neural interfaces and nanotechnology fuse with the nervous system. The line between body and machine disappears.' },
  { icon: HiOutlineGlobeAlt, year: '2099', title: 'Future Civilization', description: 'A species reborn — networked, adaptive, and no longer limited by the fragility of the old world.' },
]

/**
 * Timeline
 * A vertical evolution timeline with two layers of interactivity:
 * 1) Clickable era pills that jump-scroll to any stage.
 * 2) A live "current era" readout that updates in real time as the
 *    user scrolls, driven by the GSAP ScrollTrigger progress value —
 *    not just a one-shot reveal animation.
 */
export default function Timeline() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const itemsRef = useRef([])
  itemsRef.current = []
  const [activeEra, setActiveEra] = useState(0)

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el)
    }
  }

  const jumpToEra = (i) => {
    itemsRef.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
            onUpdate: (self) => {
              const idx = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length))
              setActiveEra(idx)
            },
          },
        }
      )

      itemsRef.current.forEach((item, i) => {
        const fromLeft = i % 2 === 0
        gsap.fromTo(
          item,
          { opacity: 0, x: fromLeft ? -60 : 60 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="timeline" ref={sectionRef} className="relative w-full overflow-hidden bg-void-deep py-28 px-6">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-neon-purple/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="font-body text-xs tracking-[0.35em] text-neon-purple/90">
            EVOLUTION TIMELINE
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            The Path to <span className="text-gradient">Convergence</span>
          </h2>
          <p className="mt-5 font-body text-white/60">
            Four stages. One trajectory. Jump to any era, or scroll to watch
            it unfold.
          </p>
        </div>

        {/* Era jump pills + live readout */}
        <div className="mb-16 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {STAGES.map((s, i) => (
              <button
                key={s.year}
                onClick={() => jumpToEra(i)}
                className={`rounded-full border px-4 py-1.5 font-body text-xs tracking-wide transition-all duration-300 ${
                  activeEra === i
                    ? 'border-neon-cyan/60 bg-neon-cyan/10 text-neon-cyan shadow-neon-sm'
                    : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white/80'
                }`}
              >
                {s.year}
              </button>
            ))}
          </div>
          <span className="font-body text-[11px] tracking-[0.3em] text-white/40">
            CURRENT ERA — <span className="text-neon-cyan">{STAGES[activeEra].title.toUpperCase()}</span>
          </span>
        </div>

        {/* Timeline track */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/10 md:block" />
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 md:hidden" />

          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-neon-cyan via-neon-blue to-neon-purple shadow-neon-sm md:block"
          />
          <div
            className="absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-neon-cyan via-neon-blue to-neon-purple shadow-neon-sm md:hidden"
            style={{ transformOrigin: 'top center' }}
          />

          <div className="flex flex-col gap-14 md:gap-24">
            {STAGES.map((stage, i) => {
              const Icon = stage.icon
              const fromLeft = i % 2 === 0
              const isActive = activeEra === i
              return (
                <div
                  key={stage.title}
                  ref={addToRefs}
                  className={`relative flex flex-col gap-6 pl-16 md:pl-0 ${
                    fromLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } md:items-center`}
                >
                  <div
                    className={`absolute left-6 top-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-300 md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
                      isActive
                        ? 'border-neon-cyan bg-neon-cyan/10 text-neon-cyan shadow-neon-sm scale-110'
                        : 'border-neon-cyan/40 bg-void text-neon-cyan/70'
                    }`}
                  >
                    <Icon className="text-base" />
                  </div>

                  <div
                    className={`glass w-full rounded-2xl p-6 transition-all duration-300 md:w-[calc(50%-2.5rem)] ${
                      fromLeft ? 'md:text-right' : 'md:text-left'
                    } ${isActive ? 'border border-neon-cyan/30 shadow-neon-sm' : ''}`}
                  >
                    <span className="font-body text-xs tracking-[0.3em] text-neon-cyan/80">
                      {stage.year}
                    </span>
                    <h3 className="font-display mt-2 text-xl font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-white/60">
                      {stage.description}
                    </p>
                  </div>

                  <div className="hidden md:block md:w-[calc(50%-2.5rem)]" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}