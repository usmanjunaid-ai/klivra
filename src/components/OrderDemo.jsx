import { useEffect, useRef, useState } from 'react'
import { CheckCheck, Mic, RotateCcw, Send } from 'lucide-react'
import { DIRECT } from '../lib/directContent.js'

// Hero artwork for /direct: a real order conversation, played message by message.
// The customer types into the composer, the bot shows "typing", and the kitchen ticket prints after Confirm.
// All text lives in lib/directContent.js (DIRECT.demo). With reduced motion the whole chat is simply shown.

const D = DIRECT.demo
const ABORT = Symbol('abort')
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Meta({ time, read = false }) {
  return (
    <span className="mt-0.5 flex items-center justify-end gap-1 text-[0.68rem] leading-none text-[#667781]">
      {time}
      {read && <CheckCheck size={15} className="text-[#53bdeb]" strokeWidth={2.2} aria-hidden="true" />}
    </span>
  )
}

function Quote({ text }) {
  return (
    <p className="mb-1.5 line-clamp-3 whitespace-pre-line rounded-[6px] border-l-4 border-wa-bright bg-black/[0.06] px-2 py-1 text-[0.78rem] leading-snug text-[#3b4a54]">
      {text}
    </p>
  )
}

export default function OrderDemo() {
  const instant = useRef(reduced()).current
  const [started, setStarted] = useState(false)
  const [runId, setRunId] = useState(0)
  const [shown, setShown] = useState(instant ? D.chat.length : 0)
  const [typing, setTyping] = useState(false)
  const [composer, setComposer] = useState('')
  const [pressing, setPressing] = useState(false)
  const [ticket, setTicket] = useState(instant)
  const [done, setDone] = useState(instant)
  const root = useRef(null)
  const box = useRef(null)

  // Begin once the demo is on screen.
  useEffect(() => {
    if (instant || !root.current || !('IntersectionObserver' in window)) { setStarted(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [instant])

  // The playback. Aborting (replay or leaving the page) cancels every pending wait.
  useEffect(() => {
    if (instant || !started) return
    const ac = new AbortController()
    const wait = (ms) => new Promise((res, rej) => {
      const t = setTimeout(res, ms)
      ac.signal.addEventListener('abort', () => { clearTimeout(t); rej(ABORT) }, { once: true })
    })
    ;(async () => {
      try {
        setShown(0); setTyping(false); setComposer(''); setPressing(false); setTicket(false); setDone(false)
        await wait(900)
        for (let i = 0; i < D.chat.length; i++) {
          const m = D.chat[i]
          if (m.from === 'user') {
            if (m.tap) {
              await wait(900)
              setPressing(true); await wait(380); setPressing(false)
            } else {
              const chars = Array.from(m.text)
              const step = Math.min(45, 1100 / chars.length)
              for (let k = 1; k <= chars.length; k++) { setComposer(chars.slice(0, k).join('')); await wait(step) }
              await wait(250); setComposer('')
            }
            setShown(i + 1)
            await wait(450)
          } else {
            setTyping(true)
            await wait(Math.min(1400, 600 + m.text.length * 9))
            setTyping(false); setShown(i + 1)
            await wait(m.pause ?? 450)
          }
        }
        await wait(500)
        setTicket(true); setDone(true)
      } catch (e) {
        if (e !== ABORT) throw e
      }
    })()
    return () => ac.abort()
  }, [started, runId, instant])

  // Keep the newest message in view, inside the chat only (the page itself never moves).
  useEffect(() => {
    const el = box.current
    if (el && !instant) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [shown, typing, instant])

  const T = D.ticket
  const line = 'my-2.5 border-0 border-t border-dashed border-ink/40'

  return (
    <figure ref={root} className="relative mx-auto w-full max-w-[34rem] lg:max-w-none" aria-label={D.label}>
      {/* WhatsApp chat */}
      <div className="relative z-10 w-full max-w-[22.5rem] overflow-hidden rounded-[14px] border border-ink/15 bg-chat-bg shadow-[0_24px_48px_-24px_rgba(14,43,34,0.45)] md:ml-2">
        <div className="flex items-center gap-3 bg-[#0b3d2e] px-4 py-3 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-[0.8rem] font-semibold" aria-hidden="true">R</span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-semibold">{D.contact}</span>
            <span className="block text-[0.72rem] text-white/70">{typing ? D.typing : D.status}</span>
          </span>
        </div>

        <div
          ref={box}
          data-lenis-prevent
          role="log"
          aria-live="polite"
          className="flex h-[26rem] flex-col gap-2 overflow-y-auto overscroll-contain px-3 py-4 text-[0.88rem] leading-snug text-[#111b21] [scrollbar-width:none] md:h-[30rem] [&::-webkit-scrollbar]:hidden"
        >
          {D.chat.slice(0, shown).map((m, i) =>
            m.from === 'user' ? (
              <div key={i} className="dmsg flex max-w-[86%] flex-col self-end rounded-[10px] rounded-tr-[2px] bg-chat-out px-2 py-1.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                {m.quote && <Quote text={m.quote} />}
                <p className="whitespace-pre-line px-0.5">{m.text}</p>
                <Meta time={m.time} read />
              </div>
            ) : (
              <div key={i} className="dmsg max-w-[90%] self-start">
                <div className="rounded-[10px] rounded-tl-[2px] bg-white px-2 py-1.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                  <p className="whitespace-pre-line px-0.5">{m.text}</p>
                  <Meta time={m.time} />
                </div>
                {m.button && (
                  <span
                    aria-hidden="true"
                    className={`mt-1 block rounded-[10px] py-1.5 text-center text-[0.84rem] font-semibold text-[#027eb5] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] transition-[background-color,transform] duration-150 ${pressing ? 'scale-[0.98] bg-[#e4eef4]' : 'bg-white'}`}
                  >
                    {m.button}
                  </span>
                )}
              </div>
            ),
          )}
          {typing && (
            <div className="dmsg typing flex items-center gap-1 self-start rounded-[10px] rounded-tl-[2px] bg-white px-3 py-3 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]" aria-hidden="true">
              <i className="block h-1.5 w-1.5 rounded-full bg-[#667781]" />
              <i className="block h-1.5 w-1.5 rounded-full bg-[#667781]" />
              <i className="block h-1.5 w-1.5 rounded-full bg-[#667781]" />
            </div>
          )}
        </div>

        {/* Composer: the customer's message is typed here before it is sent */}
        <div className="flex items-center gap-2 border-t border-ink/10 bg-chat-bg px-2.5 py-2.5" aria-hidden="true">
          <div className="min-h-9 min-w-0 flex-1 truncate rounded-full bg-white px-4 py-2 text-[0.88rem] text-[#111b21]">
            {composer ? (
              <>
                {composer}
                <span className="ml-px inline-block h-[1.05em] w-px translate-y-[2px] bg-[#111b21]" />
              </>
            ) : (
              <span className="text-[#667781]">{D.placeholder}</span>
            )}
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0b3d2e] text-white">
            {composer ? <Send size={16} className="-translate-x-px" /> : <Mic size={17} />}
          </span>
        </div>
      </div>

      {/* Kitchen ticket: space is kept so nothing jumps when it prints */}
      <div
        className="relative z-20 -mt-3 ml-auto mr-3 w-[13.5rem] md:mr-[12%] xl:absolute xl:left-[21.9rem] xl:top-[11rem] xl:ml-0 xl:mr-0 xl:mt-0"
        aria-hidden={!ticket}
        aria-label="Kitchen ticket, Telegram par"
      >
        <div className={ticket ? 'ticket-print' : 'opacity-0'}>
          <div className="slip rotate-[1.4deg]">
            <div className="slip-inner mono px-4 pb-5 pt-4 text-[0.76rem] leading-[1.55] text-ink">
              <p className="flex justify-between"><b>{T.id}</b><span>{T.time}</span></p>
              <p className="text-mute">{T.via}</p>
              <hr className={line} />
              {T.items.map((x) => <p key={x}>{x}</p>)}
              <hr className={line} />
              <p>{T.address}</p>
              <p className="mt-1 flex justify-between"><b>{T.pay}</b><b>{T.total}</b></p>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-6 flex max-w-[22.5rem] flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[0.88rem] font-semibold text-ink/80 md:ml-2">
        <span>{D.caption}</span>
        {done && !instant && (
          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            className="inline-flex items-center gap-1.5 font-bold underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
          >
            <RotateCcw size={14} strokeWidth={2.2} aria-hidden="true" />
            {D.replay}
          </button>
        )}
      </figcaption>
    </figure>
  )
}
