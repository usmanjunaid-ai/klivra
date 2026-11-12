import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

const SCRIPT = [
  { from: 'user', text: 'Assalam-o-alaikum! Can I see your menu?' },
  {
    from: 'bot',
    text: 'Wa alaikum assalam! Absolutely. Here are some favourites:\n\u2022 Chicken Karahi (Half) \u2014 PKR 1,450\n\u2022 Chicken Karahi (Full) \u2014 PKR 2,700\n\u2022 Beef Seekh Kebab \u2014 PKR 950\n\u2022 Garlic Naan \u2014 PKR 150',
  },
  { from: 'user', text: "I'll have one half karahi and two garlic naans." },
  {
    from: 'bot',
    text: "Great choice! Here's your order:\n1 \u00d7 Half Chicken Karahi \u2014 PKR 1,450\n2 \u00d7 Garlic Naan \u2014 PKR 300\nTotal: PKR 1,750\n\nWould you prefer delivery or pickup?",
  },
  { from: 'user', text: 'Can I also book a table for four at 8 PM?' },
  { from: 'bot', text: "Of course! I've captured your table request for four guests at 8 PM. Let me check availability." },
]

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A scripted restaurant concierge conversation. `instant` shows every message at once (used for thumbnails).
export default function WhatsAppChat({ instant = false }) {
  const [count, setCount] = useState(() => (instant || reduced() ? SCRIPT.length : 0))
  const [typing, setTyping] = useState(false)
  const box = useRef(null)
  const done = count >= SCRIPT.length

  useEffect(() => {
    if (done) return setTyping(false)
    const isBot = SCRIPT[count].from === 'bot'
    setTyping(isBot)
    const t = setTimeout(() => {
      setTyping(false)
      setCount((c) => c + 1)
    }, isBot ? 1500 : 1000)
    return () => clearTimeout(t)
  }, [count, done])

  useEffect(() => {
    const el = box.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [count, typing])

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#EFE7DC] text-[#111B21]">
      <div className="flex items-center gap-3 bg-[#0E2B22] px-4 py-3 text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5F25C] font-display text-[15px] font-extrabold text-[#101613]">K</span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[14px] font-semibold">Karachi Grill House</p>
          <p className="text-[12px] text-white/70">Klivra AI · Interactive AI demo</p>
        </div>
        {done && !instant && (
          <button type="button" onClick={() => setCount(0)} aria-label="Replay conversation" className="rounded-md p-2 text-white/80 transition-colors hover:text-white">
            <RotateCcw size={16} />
          </button>
        )}
      </div>

      <div ref={box} className="flex flex-1 flex-col gap-2 overflow-y-auto p-4" aria-live="polite">
        {SCRIPT.slice(0, count).map((m, i) => (
          <div
            key={i}
            className={`bubble max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-[13px] leading-[1.5] shadow-[0_1px_0_rgba(0,0,0,0.12)] ${
              m.from === 'user' ? 'self-end bg-[#D9FDD3]' : 'self-start bg-white'
            }`}
          >
            {m.text}
          </div>
        ))}
        {typing && (
          <div className="bubble flex w-14 gap-1 self-start rounded-lg bg-white px-3 py-3" aria-label="Typing">
            {[0, 150, 300].map((d) => (
              <span key={d} className="h-1.5 w-1.5 rounded-full bg-[#8696A0]" style={{ animation: 'pulse-dot 1s infinite', animationDelay: `${d}ms` }} />
            ))}
          </div>
        )}
      </div>

      <div className="bg-[#F0F2F5] px-4 py-3">
        <div className="rounded-full bg-white px-4 py-2 text-[13px] text-[#667781]">Message</div>
      </div>
    </div>
  )
}
