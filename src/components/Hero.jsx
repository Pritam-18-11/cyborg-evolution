import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import { HiArrowDown } from 'react-icons/hi'

/**
 * Hero
 * The centerpiece section. Renders a lightweight Three.js "AI core" —
 * a wireframe icosahedron with an orbiting particle field — that reacts
 * to mouse movement, alongside the primary headline, CTA, a live HUD
 * "neural sync" readout, and scroll cue.
 */
export default function Hero() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const ctaRef = useRef(null)
  const [sync, setSync] = useState(0)

  // Live HUD counter — ticks up to give the Hero a "booting system" feel
  useEffect(() => {
    const interval = setInterval(() => {
      setSync((prev) => {
        if (prev >= 98) {
          clearInterval(interval)
          return 98
        }
        return prev + Math.floor(Math.random() * 4) + 1
      })
    }, 180)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas.parentElement

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)

    // ---- AI Core: wireframe icosahedron ----
    const coreGeometry = new THREE.IcosahedronGeometry(1.6, 1)
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x33f6ff,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    })
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    scene.add(core)

    // inner glowing core
    const innerGeometry = new THREE.IcosahedronGeometry(0.85, 0)
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    })
    const innerCore = new THREE.Mesh(innerGeometry, innerMaterial)
    scene.add(innerCore)

    // ---- Particle field ----
    const particleCount = 420
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const radius = 3 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x33f6ff,
      size: 0.02,
      transparent: true,
      opacity: 0.6,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // ---- Mouse tracking ----
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)

    // ---- Resize ----
    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    // ---- Animation loop ----
    let frameId
    const clock = new THREE.Clock()
    const animate = () => {
      const elapsed = clock.getElapsedTime()

      core.rotation.y = elapsed * 0.15
      core.rotation.x = elapsed * 0.08
      innerCore.rotation.y = -elapsed * 0.25
      innerCore.rotation.x = elapsed * 0.12
      particles.rotation.y = elapsed * 0.02

      camera.position.x += (mouse.current.x * 0.6 - camera.position.x) * 0.03
      camera.position.y += (mouse.current.y * 0.4 - camera.position.y) * 0.03
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      coreGeometry.dispose()
      coreMaterial.dispose()
      innerGeometry.dispose()
      innerMaterial.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  const handleMagneticMove = (e) => {
    const btn = ctaRef.current
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`
  }
  const handleMagneticLeave = () => {
    if (ctaRef.current) ctaRef.current.style.transform = 'translate(0px, 0px)'
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-void"
    >
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-void-deep via-void to-black" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-neon-purple/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-neon-blue/20 blur-[100px]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <canvas ref={canvasRef} className="h-full w-full animate-float" />
      </div>

      {/* Live HUD readout — top-right, gives the Hero a "booted system" feel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="glass absolute right-4 top-24 z-10 hidden w-44 rounded-xl p-3 sm:right-8 sm:block"
      >
        <div className="flex items-center justify-between font-body text-[10px] tracking-[0.2em] text-white/50">
          <span>NEURAL SYNC</span>
          <span className="text-neon-cyan">{sync}%</span>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
            animate={{ width: `${sync}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-5 rounded-full border border-neon-cyan/30 bg-white/5 px-4 py-1.5 font-body text-xs tracking-[0.3em] text-neon-cyan/90 backdrop-blur"
        >
          THE MERGE HAS BEGUN
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          BEYOND <span className="text-gradient">HUMAN</span>
          <br />
          BEYOND <span className="text-gradient">MACHINE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-6 max-w-xl font-body text-base text-white/60 sm:text-lg"
        >
          One neural mesh. Two minds. Zero boundary between thought and machine.
        </motion.p>

        <motion.button
          ref={ctaRef}
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="group relative mt-10 overflow-hidden rounded-full bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple px-8 py-3.5 font-display text-sm font-bold tracking-wider text-void transition-shadow duration-300 hover:shadow-neon"
        >
          <span className="relative z-10">ENTER THE EVOLUTION</span>
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="font-body text-[10px] tracking-[0.3em]">SCROLL</span>
          <HiArrowDown className="text-neon-cyan" />
        </motion.div>
      </motion.div>
    </section>
  )
}