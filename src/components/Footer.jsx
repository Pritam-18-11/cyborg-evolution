import { motion } from 'framer-motion'
import { FaGithub, FaTwitter, FaLinkedin, FaDiscord } from 'react-icons/fa'

const SOCIALS = [
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/Pritam-18-11/cyborg-evolution.git' },
  { icon: FaTwitter, label: 'Twitter', href: '#' },
  { icon: FaLinkedin, label: 'LinkedIn', href: '#' },
  { icon: FaDiscord, label: 'Discord', href: '#' },
]

/**
 * Footer
 * Minimal, premium footer: logo, tagline, social links, an animated
 * divider that mirrors the site's neon gradient language, and copyright.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative w-full overflow-hidden bg-black px-6 pb-8 pt-20">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="font-display text-lg font-bold tracking-wider text-white">
            <span className="text-neon-cyan">CYBORG</span>{' '}
            <span className="text-neon-purple">EVOLUTION</span>
          </span>

          <p className="max-w-md font-body text-sm text-white/50">
            Where human consciousness and artificial intelligence merge into
            the next generation of cybernetic life.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-5">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                whileHover={{ y: -4, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors duration-300 hover:border-neon-cyan/50 hover:text-neon-cyan hover:shadow-neon-sm"
              >
                <Icon className="text-base" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Animated divider */}
        <div className="relative my-10 h-px w-full overflow-hidden bg-white/10">
          <motion.div
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
            animate={{ x: ['-100%', '400%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <p className="text-center font-body text-xs tracking-wide text-white/40">
          © {year} Cyborg Evolution. All rights reserved.
        </p>
      </div>
    </footer>
  )
}