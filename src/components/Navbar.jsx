import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'abilities', label: 'Abilities' },
  { id: 'timeline', label: 'Timeline' },
]

/**
 * Navbar
 * Transparent glass navbar that hides on scroll-down and reveals on scroll-up,
 * with an animated indicator that tracks the currently visible section.
 */
export default function Navbar() {
  const [visible, setVisible] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 20)

      if (currentY > lastY && currentY > 120) {
        setVisible(false)
      } else {
        setVisible(true)
      }
      lastY = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track active section using IntersectionObserver
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50"
      animate={{ y: visible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      <nav
        className={`mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl px-6 py-3 transition-all duration-500 ${
          scrolled ? 'glass shadow-neon-sm' : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="font-display flex items-center gap-2 text-lg font-bold tracking-wider text-white"
        >
          <span className="text-neon-cyan">CYBORG</span>
          <span className="text-neon-purple">EVOLUTION</span>
        </button>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="relative">
              <button
                onClick={() => scrollToSection(item.id)}
                className={`font-body text-sm font-medium tracking-wide transition-colors ${
                  active === item.id ? 'text-neon-cyan' : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="text-2xl text-white md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="glass mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-4 md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left font-body text-sm ${
                    active === item.id ? 'bg-white/5 text-neon-cyan' : 'text-white/70'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
