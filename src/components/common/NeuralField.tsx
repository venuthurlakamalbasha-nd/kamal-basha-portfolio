import { useEffect, useRef } from 'react'
import type { Theme } from '../../hooks/useTheme'

interface NeuralFieldProps {
  theme: Theme
  className?: string
}

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  phase: number
}

export function NeuralField({ theme, className = '' }: NeuralFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let rafId = 0
    const mouse = { x: -1000, y: -1000, active: false }
    let nodes: Node[] = []

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(Math.max(Math.floor((width * height) / 26000), 26), 62)
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.9,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active =
        mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height
    }

    const onLeave = () => {
      mouse.active = false
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    const dotRgb = theme === 'dark' ? '0, 229, 255' : '0, 126, 167'
    const lineRgb = theme === 'dark' ? '106, 185, 255' : '0, 126, 167'
    const maxDist = 148

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (!reducedMotion) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }

        // Subtle mouse link
        if (mouse.active) {
          const mdx = mouse.x - n.x
          const mdy = mouse.y - n.y
          const mDist = Math.hypot(mdx, mdy)
          if (mDist < 185) {
            const alpha = (1 - mDist / 185) * (theme === 'dark' ? 0.34 : 0.22)
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.85
            ctx.stroke()
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (theme === 'dark' ? 0.16 : 0.11)
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }

        const pulse = reducedMotion ? 1 : 0.78 + 0.22 * Math.sin(t * 0.0016 + n.phase)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${dotRgb}, ${(pulse * (theme === 'dark' ? 0.55 : 0.38)).toFixed(3)})`
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    rafId = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  )
}
