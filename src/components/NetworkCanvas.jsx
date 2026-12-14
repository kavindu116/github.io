import { useEffect, useRef } from 'react'

// Drifting service nodes; nearby nodes link up and "packets" travel along the links.
export default function NetworkCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, dpr, nodes, packets = [], raf
    const mouse = { x: -9999, y: -9999 }
    const LINK = 150

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, (w * h) / 16000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 1,
        hub: Math.random() < 0.12,
      }))
    }

    const frame = () => {
      ctx.clearRect(0, 0, w, h)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
        const dx = n.x - mouse.x, dy = n.y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 120) { n.x += (dx / d) * 0.8; n.y += (dy / d) * 0.8 }
      }

      const edges = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            edges.push([a, b])
            ctx.strokeStyle = `rgba(200,245,60,${(1 - d / LINK) * 0.16})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }

      if (edges.length && Math.random() < 0.08 && packets.length < 24) {
        const [a, b] = edges[(Math.random() * edges.length) | 0]
        packets.push({ a, b, t: 0, s: 0.012 + Math.random() * 0.02, amber: Math.random() < 0.3 })
      }
      packets = packets.filter((p) => (p.t += p.s) < 1)
      for (const p of packets) {
        const x = p.a.x + (p.b.x - p.a.x) * p.t
        const y = p.a.y + (p.b.y - p.a.y) * p.t
        ctx.fillStyle = p.amber ? '#ffb547' : '#c8f53c'
        ctx.shadowColor = ctx.fillStyle
        ctx.shadowBlur = 10
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill()
        ctx.shadowBlur = 0
      }

      for (const n of nodes) {
        ctx.fillStyle = n.hub ? 'rgba(200,245,60,0.9)' : 'rgba(233,236,230,0.35)'
        ctx.beginPath(); ctx.arc(n.x, n.y, n.hub ? n.r + 1.2 : n.r, 0, Math.PI * 2); ctx.fill()
        if (n.hub) {
          ctx.strokeStyle = 'rgba(200,245,60,0.25)'
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2); ctx.stroke()
        }
      }

      if (!reduce) raf = requestAnimationFrame(frame)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => { mouse.x = mouse.y = -9999 }

    resize()
    frame()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)

    // pause when the hero is off screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting && !reduce) raf = requestAnimationFrame(frame)
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="network" aria-hidden="true" />
}
