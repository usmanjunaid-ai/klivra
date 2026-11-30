import { useEffect, useRef, useState } from 'react'

// Counts from 0 to `to` the first time it scrolls into view.
export default function CountUp({ to, duration = 1400, className = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return setVal(to)
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const k = Math.min(1, (t - t0) / duration)
        setVal(Math.round(to * (1 - Math.pow(1 - k, 4))))
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])

  return <span ref={ref} className={`tabular-nums ${className}`}>{val}</span>
}
