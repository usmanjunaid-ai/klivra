import { useEffect, useState } from 'react'
import { ChevronRight, ShieldCheck } from 'lucide-react'

const TRACE = ['Classify', 'Order Agent', 'Decision Gate', 'Respond']
const MSGS = [
  { from: 'user', text: 'Where is my order #1042?' },
  { from: 'bot', text: "Your order is out for delivery and should arrive today. I'll share the tracking link if you'd like it." },
  { from: 'user', text: 'Can I still cancel it?' },
  { from: 'bot', text: 'Not once an order is out for delivery. I can start a return after it arrives, or hand you to a person.' },
]

// Illustrative sample of a routed support reply. With `animate`, the conversation plays out and the
// routing trace lights up node by node each time the agent answers, then loops.
export default function SupportPreview({ animate = false }) {
  const still = !animate || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [shown, setShown] = useState(still ? MSGS.length : 0)
  const [typing, setTyping] = useState(false)
  const [trace, setTrace] = useState(still ? TRACE.length - 1 : -1)

  useEffect(() => {
    if (still) return
    let alive = true
    const timers = []
    const at = (ms, fn) => timers.push(setTimeout(() => alive && fn(), ms))
    const run = () => {
      setShown(0); setTrace(-1); setTyping(false)
      let t = 900
      MSGS.forEach((m, i) => {
        if (m.from === 'user') {
          at(t, () => setShown(i + 1))
          t += 1000
        } else {
          at(t, () => { setTyping(true); setTrace(-1) })
          TRACE.forEach((_, k) => at(t + 250 + k * 330, () => setTrace(k)))
          t += 1700
          at(t, () => { setTyping(false); setShown(i + 1) })
          t += 1300
        }
      })
      at(t + 3600, run)
    }
    run()
    return () => { alive = false; timers.forEach(clearTimeout) }
  }, [still])

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white p-5 text-[#1B2420]">
      <div className="flex items-center justify-between">
        <p className="label text-[#6B746E]">Support agent</p>
        <span className="label rounded-full border border-[#101613] bg-[#D5F25C] px-2 py-0.5 text-[#101613]">Sample data</span>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-3">
        {MSGS.slice(0, shown).map((m, i) =>
          m.from === 'user' ? (
            <p key={i} className={`${animate ? 'bubble ' : ''}ml-auto max-w-[78%] rounded-md bg-[#101613] px-3 py-2 text-[13px] text-[#F2EEE5]`}>{m.text}</p>
          ) : (
            <div key={i} className={`${animate ? 'bubble ' : ''}max-w-[86%] rounded-md border border-[#D9DDD8] bg-[#F7F8F6] px-3 py-2.5 text-[13px] leading-[1.55]`}>{m.text}</div>
          ),
        )}
        {typing && (
          <div className="bubble flex w-14 gap-1 rounded-md border border-[#D9DDD8] bg-[#F7F8F6] px-3 py-3" aria-hidden="true">
            {[0, 1, 2].map((d) => (
              <i key={d} className="h-1.5 w-1.5 rounded-full bg-[#6B746E]" style={{ animation: `pulse-dot 1s ${d * 0.18}s infinite` }} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-[#E3E6E2] pt-3">
        <p className="label flex items-center gap-1.5 text-[10px] text-[#6B746E]">
          <ShieldCheck size={13} strokeWidth={1.75} /> Routing trace
        </p>
        <ol className="mt-2 flex flex-wrap items-center gap-y-1.5 text-[11px] font-medium">
          {TRACE.map((t, i) => (
            <li key={t} className="flex items-center">
              <span
                className="rounded border border-[#101613] px-2 py-1 transition-colors duration-300"
                style={{ background: (animate && !still ? i <= trace : t === 'Decision Gate') ? '#D5F25C' : '#fff' }}
              >
                {t}
              </span>
              {i < TRACE.length - 1 && <ChevronRight size={14} className="mx-0.5 text-[#6B746E]" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
