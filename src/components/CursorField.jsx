import { useEffect, useRef } from 'react'

/**
 * CursorField
 * A single, lightweight canvas-based effect that ties the entire page
 * together thematically: a "neural synapse" trail follows the cursor,
 * drawing fading connective lines between recent points — evoking a
 * live neural network reacting to input, sitewide (not just the Hero).
 * Pairs with a soft radial spotlight glow using the same pointer data.
 * Fully skipped for prefers-reduced-motion users.
 */
export default function CursorField() {
  const canvasRef = useRef(null)
  const spotlightRef = useRef(null)
  const pointsRef = useRef([])
  const rafId = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(51,246,255,0.06), transparent 40%)`
      }

      if (!reduceMotion) {
        pointsRef.current.push({ x: e.clientX, y: e.clientY, life: 1 })
        if (pointsRef.current.length > 26) pointsRef.current.shift()
      }
    }
    window.addEventListener('mousemove', handleMove, { passive: true })

    if (reduceMotion) {
      // static, no animation loop — just the CSS spotlight remains
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('mousemove', handleMove)
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const points = pointsRef.current

      // age and cull points
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.025
        if (points[i].life <= 0) points.splice(i, 1)
      }

      // connect nearby points to form a faint synapse web
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i]
          const b = points[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 90) {
            const alpha = Math.min(a.life, b.life) * (1 - dist / 90) * 0.35
            if (alpha <= 0.01) continue
            const gradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
            gradient.addColorStop(0, `rgba(51,246,255,${alpha})`)
            gradient.addColorStop(1, `rgba(168,85,247,${alpha})`)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // draw the nodes themselves
      points.forEach((p) => {
        ctx.fillStyle = `rgba(51,246,255,${p.life * 0.6})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2)
        ctx.fill()
      })

      rafId.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-300"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40"
        aria-hidden="true"
      />
    </>
  )
}