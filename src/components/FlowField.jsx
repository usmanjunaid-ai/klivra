import { useEffect, useRef } from 'react'

// Animated backdrop: a quiet network of routes with small packets travelling along them, the same
// shape as the agent graphs in our builds (classify, route, verify, human gate). Canvas only, no files.
// Pauses when off screen or the tab is hidden, and draws a single still frame for reduced motion.
const LABELS = ['classify', 'route', 'retrieve', 'verify', 'human gate', 'send', 'log']

const TONES = {
  dark: { line: 'rgba(242,238,229,0.11)', node: 'rgba(242,238,229,0.28)', text: 'rgba(242,238,229,0.42)', packet: '213,242,92', dot: 'rgba(242,238,229,0.07)' },
  light: { line: 'rgba(14,43,34,0.10)', node: 'rgba(14,43,34,0.26)', text: 'rgba(14,43,34,0.45)', packet: '14,43,34', dot: 'rgba(16,22,19,0.08)' },
}

function rng(seed) {
  let s = seed
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296)
}

function build(w, h, seed = 7) {
  const r = rng(seed)
  const cols = Math.max(3, Math.round(w / 210))
  const rows = Math.max(2, Math.round(h / 170))
  const nodes = []
  for (let c = 0; c < cols; c++) {
    const col = []
    for (let k = 0; k < rows; k++) {
      col.push({ x: (c + 0.5 + (r() - 0.5) * 0.5) * (w / cols), y: (k + 0.5 + (r() - 0.5) * 0.6) * (h / rows), label: null })
    }
    nodes.push(col)
  }
  const edges = []
  for (let c = 0; c < cols - 1; c++) {
    for (const a of nodes[c]) {
      const picks = new Set()
      picks.add(Math.floor(r() * rows))
      if (r() > 0.55) picks.add(Math.floor(r() * rows))
      for (const j of picks) edges.push({ a, b: nodes[c + 1][j] })
    }
  }
  const all = nodes.flat()
  LABELS.forEach((l) => { const n = all[Math.floor(r() * all.length)]; if (n && !n.label) n.label = l })
  const packets = Array.from({ length: Math.min(18, Math.round(edges.length * 0.45)) }, () => ({
    e: Math.floor(r() * edges.length), t: r(), v: 0.06 + r() * 0.07,
  }))
  return { edges, all, packets }
}

const pt = (e, t) => {
  const { a, b } = e
  const mx = (a.x + b.x) / 2
  const u = 1 - t
  return {
    x: u * u * u * a.x + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t * t * t * b.y,
  }
}

export default function FlowField({ tone = 'dark', className = '', style }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const T = TONES[tone]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let world, w = 0, h = 0, raf = 0, last = 0, visible = true

    const size = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width; h = rect.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      world = build(w, h)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      ctx.strokeStyle = T.line
      for (const { a, b } of world.edges) {
        const mx = (a.x + b.x) / 2
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y); ctx.stroke()
      }
      ctx.font = '10px "Geist Mono Variable", ui-monospace, monospace'
      for (const n of world.all) {
        ctx.fillStyle = T.node
        ctx.beginPath(); ctx.arc(n.x, n.y, n.label ? 3.5 : 2.2, 0, 7); ctx.fill()
        if (n.label) { ctx.fillStyle = T.text; ctx.fillText(n.label.toUpperCase(), n.x + 9, n.y + 3.5) }
      }
      for (const p of world.packets) {
        const e = world.edges[p.e]
        for (let k = 0; k < 6; k++) {
          const q = pt(e, Math.max(0, p.t - k * 0.018))
          ctx.fillStyle = `rgba(${T.packet},${0.9 - k * 0.15})`
          ctx.beginPath(); ctx.arc(q.x, q.y, 2.6 - k * 0.3, 0, 7); ctx.fill()
        }
      }
    }

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      if (!visible || now - last < 33) return
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      for (const p of world.packets) {
        p.t += p.v * dt
        if (p.t > 1) {
          p.t = 0
          p.e = Math.floor(Math.random() * world.edges.length)
        }
      }
      draw()
    }

    size()
    draw()
    if (reduce) return
    raf = requestAnimationFrame(tick)

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(canvas)
    const onVis = () => { visible = !document.hidden && visible }
    document.addEventListener('visibilitychange', onVis)
    let timer
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(() => { size(); draw() }, 150) })
    ro.observe(canvas)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); clearTimeout(timer); document.removeEventListener('visibilitychange', onVis) }
  }, [tone])

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }} />
}
