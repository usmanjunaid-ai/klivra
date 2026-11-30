import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCheck, MessageCircle, Mic, RotateCcw, Send } from 'lucide-react'
import { DIRECT, DEMO_MESSAGE } from '../lib/directContent.js'
import { whatsappLink } from '../lib/site.js'
import { DELIVERY, MENU, initialState, reply, rs } from '../lib/directBot.js'

// Live demo for restaurant owners. A working order chat on a sample menu, with the kitchen side next to it.
// Everything runs in the browser from lib/directBot.js (fixed rules, mock data): no AI model, no server, no network.
// All copy is in lib/directContent.js (DIRECT.liveDemo).

const C = DIRECT.liveDemo
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const wide = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
const clock = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(/\s/g, ' ')
const orderId = (n) => '#' + String(n).padStart(4, '0')
const NEXT = { new: 'accepted', accepted: 'out', out: 'delivered' }
const BUBBLE_SHADOW = 'shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]'

function Ticks({ time, read }) {
  return (
    <span className="mt-0.5 flex items-center justify-end gap-1 text-[0.68rem] leading-none text-[#667781]">
      {time}
      {read && <CheckCheck size={15} className="text-[#53bdeb]" strokeWidth={2.2} aria-hidden="true" />}
    </span>
  )
}

export default function DirectDemo() {
  const [msgs, setMsgs] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [stage, setStage] = useState('browse')
  const [botOn, setBotOn] = useState(true)
  const [alert, setAlert] = useState('')
  const [orders, setOrders] = useState([])
  const [name, setName] = useState('')
  const [ownerText, setOwnerText] = useState('')

  const eng = useRef(initialState())
  const ids = useRef(0)
  const busy = useRef(false)
  const epoch = useRef(0)
  const botRef = useRef(true)
  const paused = useRef(false)
  const timers = useRef(new Set())
  const box = useRef(null)
  const kitchen = useRef(null)

  const sleep = (ms) => new Promise((res) => {
    const t = setTimeout(() => { timers.current.delete(t); res() }, ms)
    timers.current.add(t)
  })
  useEffect(() => () => { timers.current.forEach(clearTimeout); epoch.current += 1 }, [])

  const push = (m) => setMsgs((a) => [...a, { id: ++ids.current, time: clock(), ...m }])
  const setBot = (v) => { botRef.current = v; setBotOn(v) }

  useEffect(() => {
    const el = box.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' })
  }, [msgs, typing])

  async function send(text, quote) {
    const v = text.trim()
    if (!v || busy.current) return
    const ep = epoch.current
    busy.current = true
    push({ from: 'user', text: v, quote })
    setInput('')
    try {
      if (!botRef.current) {
        if (!paused.current) {
          paused.current = true
          await sleep(500)
          if (ep !== epoch.current) return
          push({ from: 'sys', text: C.control.paused })
        }
        return
      }
      paused.current = false
      const r = reply(eng.current, v)
      eng.current = r.state
      setStage(r.state.stage)
      for (const m of r.messages) {
        setTyping(true)
        await sleep(Math.min(1400, 600 + m.text.length * 8))
        if (ep !== epoch.current) return
        setTyping(false)
        push({ from: 'bot', ...m })
        await sleep(180)
        if (ep !== epoch.current) return
      }
      if (r.order) {
        setOrders((a) => [{ ...r.order, id: orderId(r.order.no), time: clock(), status: 'new' }, ...a])
        if (!wide()) push({ from: 'sys', text: C.kitchen.seeTicket, jump: true })
      }
      if (r.handoff) { setBot(false); setAlert(r.handoff) }
    } finally {
      if (ep === epoch.current) { busy.current = false; setTyping(false) }
    }
  }

  function advance(o) {
    const next = NEXT[o.status]
    if (!next) return
    setOrders((a) => a.map((x) => (x.id === o.id ? { ...x, status: next } : x)))
    push({ from: 'bot', text: C.kitchen.update[next](o.id) })
  }

  function jumpToKitchen() {
    const el = kitchen.current
    if (!el) return
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  }

  function voice() {
    if (msgs[msgs.length - 1]?.text === C.chat.voiceNote) return
    push({ from: 'sys', text: C.chat.voiceNote })
  }

  function ownerReply(e) {
    e.preventDefault()
    const v = ownerText.trim()
    if (!v) return
    push({ from: 'bot', owner: true, text: v })
    setOwnerText('')
  }

  function reset() {
    epoch.current += 1
    timers.current.forEach(clearTimeout)
    timers.current.clear()
    busy.current = false
    paused.current = false
    eng.current = initialState()
    setMsgs([]); setOrders([]); setInput(''); setOwnerText(''); setTyping(false); setStage('browse'); setAlert(''); setBot(true)
  }

  const resume = () => { setBot(true); setAlert(''); paused.current = false }
  const shownName = name.trim() || C.name.placeholder
  const suggestions = (stage === 'browse' && orders.length ? C.suggestions.again : C.suggestions[stage]) || []

  return (
    <div className="direct">
      <header className="border-b border-ink/15">
        <div className="wrap pb-8 pt-8 md:pb-10 md:pt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link to="/direct" className="small inline-flex items-center gap-1.5 font-bold text-soft underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" /> {C.back}
            </Link>
            <p className="mono-tag">{C.tag}</p>
          </div>
          <h1 className="head h1 mt-5 max-w-none !text-[clamp(2.2rem,5vw,3.75rem)]">
            <span className="serif-em">{C.heading.em}</span>{C.heading.rest}
          </h1>
          <p className="lead mt-4 max-w-[60ch] text-soft">{C.intro}</p>
          <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <label htmlFor="rname" className="small text-soft">{C.name.label}</label>
              <input
                id="rname"
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 32))}
                placeholder={C.name.placeholder}
                className="mt-1 block w-64 max-w-full border-0 border-b-2 border-ink bg-transparent py-1 text-[1.05rem] font-semibold outline-none focus:bg-saffron-soft"
              />
            </div>
            <button type="button" onClick={reset} className="dbtn dbtn-line">
              <RotateCcw size={16} strokeWidth={2.2} aria-hidden="true" /> {C.reset}
            </button>
            <p className="small max-w-[40ch] text-mute">{C.note}</p>
          </div>
        </div>
      </header>

      <section className="bg-paper-deep/70 py-10 md:py-14">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Customer side: WhatsApp */}
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[26rem] overflow-hidden rounded-[14px] border border-ink/15 bg-chat-bg shadow-[0_24px_48px_-24px_rgba(14,43,34,0.45)] lg:mx-0">
              <div className="flex items-center gap-3 bg-[#0b3d2e] px-4 py-3 text-white">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-[0.8rem] font-semibold" aria-hidden="true">
                  {shownName.charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[0.95rem] font-semibold">{shownName}</span>
                  <span className="block text-[0.72rem] text-white/70">{typing ? C.chat.typing : C.chat.status}</span>
                </span>
              </div>

              <div
                ref={box}
                data-lenis-prevent
                role="log"
                aria-live="polite"
                aria-label={shownName}
                className="flex h-[28rem] flex-col gap-2 overflow-y-auto overscroll-contain px-3 py-4 text-[0.9rem] leading-snug text-[#111b21] md:h-[30rem]"
              >
                {msgs.length === 0 && <p className="m-auto max-w-[22ch] text-center text-[0.85rem] text-[#667781]">{C.chat.empty}</p>}
                {msgs.map((m, i) => {
                  if (m.from === 'sys') {
                    return (
                      <p key={m.id} className="dmsg self-center rounded-full bg-[#fff5c4] px-3 py-1 text-center text-[0.74rem] text-[#54480f]">
                        {m.text}
                        {m.jump && (
                          <button type="button" onClick={jumpToKitchen} className="ml-1.5 font-bold underline underline-offset-2">{C.kitchen.jump} ↓</button>
                        )}
                      </p>
                    )
                  }
                  if (m.from === 'user') {
                    return (
                      <div key={m.id} className={`dmsg flex max-w-[86%] flex-col self-end rounded-[10px] rounded-tr-[2px] bg-chat-out px-2 py-1.5 ${BUBBLE_SHADOW}`}>
                        {m.quote && (
                          <p className="mb-1.5 line-clamp-3 whitespace-pre-line rounded-[6px] border-l-4 border-wa-bright bg-black/[0.06] px-2 py-1 text-[0.78rem] leading-snug text-[#3b4a54]">{m.quote}</p>
                        )}
                        <p className="whitespace-pre-line break-words px-0.5">{m.text}</p>
                        <Ticks time={m.time} read />
                      </div>
                    )
                  }
                  return (
                    <div key={m.id} className="dmsg max-w-[90%] self-start">
                      <div className={`rounded-[10px] rounded-tl-[2px] bg-white px-2 py-1.5 ${BUBBLE_SHADOW}`}>
                        {m.owner && <p className="mb-0.5 px-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-wa-deep">{C.owner.tag}</p>}
                        <p className="whitespace-pre-line break-words px-0.5">{m.text}</p>
                        <Ticks time={m.time} />
                      </div>
                      {m.buttons && i === msgs.length - 1 && !typing && (
                        <div className="mt-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.min(m.buttons.length, 3)}, minmax(0, 1fr))` }}>
                          {m.buttons.map((b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => send(b, m.text)}
                              className={`rounded-[10px] bg-white px-1 py-1.5 text-center text-[0.84rem] font-semibold text-[#027eb5] transition-transform active:scale-[0.97] ${BUBBLE_SHADOW}`}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
                {typing && (
                  <div className={`dmsg typing flex items-center gap-1 self-start rounded-[10px] rounded-tl-[2px] bg-white px-3 py-3 ${BUBBLE_SHADOW}`} aria-hidden="true">
                    <i className="block h-1.5 w-1.5 rounded-full bg-[#667781]" />
                    <i className="block h-1.5 w-1.5 rounded-full bg-[#667781]" />
                    <i className="block h-1.5 w-1.5 rounded-full bg-[#667781]" />
                  </div>
                )}
              </div>

              {suggestions.length > 0 && (
                <div className="border-t border-ink/10 px-2.5 pb-1 pt-2">
                  <p className="small mb-1.5 text-[#667781]">{C.chat.try}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestions.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => send(t)}
                        className="rounded-full border border-ink/15 bg-white px-3 py-1 text-left text-[0.8rem] transition-colors hover:bg-saffron-soft"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <form
                className="flex items-center gap-2 border-t border-ink/10 bg-chat-bg px-2.5 py-2.5"
                onSubmit={(e) => { e.preventDefault(); send(input) }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={C.chat.placeholder}
                  aria-label={C.chat.placeholder}
                  autoComplete="off"
                  maxLength={240}
                  className="min-h-10 min-w-0 flex-1 rounded-full border-0 bg-white px-4 py-2 text-[0.92rem] text-[#111b21] outline-none placeholder:text-[#667781] focus-visible:ring-2 focus-visible:ring-[#0b3d2e]"
                />
                {input.trim() ? (
                  <button type="submit" aria-label={C.chat.send} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0b3d2e] text-white transition-transform active:scale-95">
                    <Send size={17} className="-translate-x-px" />
                  </button>
                ) : (
                  <button type="button" onClick={voice} aria-label={C.chat.voice} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0b3d2e] text-white transition-transform active:scale-95">
                    <Mic size={18} />
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Restaurant side: kitchen, switch, menu */}
          <div className="grid gap-8 lg:col-span-7">
            <div ref={kitchen} className="scroll-mt-24">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="head h3">{C.kitchen.heading}</h2>
                <button
                  type="button"
                  role="switch"
                  aria-checked={botOn}
                  onClick={() => (botOn ? setBot(false) : resume())}
                  className="inline-flex items-center gap-3 rounded-full border-[1.5px] border-ink py-1.5 pl-2 pr-4 text-[0.9rem] font-bold"
                >
                  <span className={`relative h-6 w-11 rounded-full transition-colors ${botOn ? 'bg-wa' : 'bg-ink/30'}`} aria-hidden="true">
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-[left] ${botOn ? 'left-[1.375rem]' : 'left-0.5'}`} />
                  </span>
                  {botOn ? C.control.on : C.control.off}
                </button>
              </div>
              <p className="small mt-2 max-w-[60ch] text-mute">{C.control.hint}</p>

              {alert && (
                <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border-[1.5px] border-chilli bg-white px-4 py-3">
                  <p className="text-[0.95rem]"><b className="text-chilli">{C.control.handoff}</b> {alert}</p>
                  <button type="button" onClick={resume} className="dbtn dbtn-line !min-h-10 !py-1.5">{C.control.resume}</button>
                </div>
              )}

              {!botOn && (
                <form onSubmit={ownerReply} className="mt-4">
                  <label htmlFor="owner-reply" className="small font-bold">{C.owner.heading}</label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      id="owner-reply"
                      value={ownerText}
                      onChange={(e) => setOwnerText(e.target.value)}
                      placeholder={C.owner.placeholder}
                      autoComplete="off"
                      maxLength={240}
                      className="min-h-10 min-w-0 flex-1 rounded-[10px] border-[1.5px] border-ink bg-white px-3 py-2 text-[0.95rem] outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    />
                    <button type="submit" className="dbtn dbtn-wa !min-h-10 !py-2">{C.owner.send}</button>
                  </div>
                </form>
              )}

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {orders.length === 0 && (
                  <p className="rounded-[10px] border border-dashed border-ink/35 px-5 py-8 text-soft sm:col-span-2">{C.kitchen.empty}</p>
                )}
                {orders.map((o) => (
                  <div key={o.id} className="slip">
                    <div className="slip-inner mono px-4 pb-5 pt-4 text-[0.78rem] leading-[1.55] text-ink">
                      <p className="flex justify-between"><b>ORDER {o.id}</b><span>{o.time}</span></p>
                      <p className="flex justify-between text-mute">
                        <span>{C.kitchen.heading}</span>
                        <b className={o.status === 'delivered' ? 'text-wa-deep' : 'text-chilli'}>{C.kitchen.status[o.status]}</b>
                      </p>
                      <hr className="my-2.5 border-0 border-t border-dashed border-ink/40" />
                      {o.items.map((it) => <p key={it.name} className="flex justify-between gap-3"><span>{it.qty} x {it.name}</span><span>{rs(it.amount)}</span></p>)}
                      <p className="flex justify-between gap-3 text-mute"><span>Delivery</span><span>{rs(o.delivery)}</span></p>
                      <hr className="my-2.5 border-0 border-t border-dashed border-ink/40" />
                      <p>{o.address}</p>
                      <p className="mt-1 flex justify-between"><b>{o.payment}</b><b>{rs(o.total)}</b></p>
                      {NEXT[o.status] && (
                        <button type="button" onClick={() => advance(o)} className="dbtn dbtn-wa mt-4 w-full !min-h-10 !py-2 !font-sans">
                          {C.kitchen.action[o.status]}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="head h3">{C.menu.heading}</h2>
              <div className="mt-4 grid gap-x-10 gap-y-1 sm:grid-cols-2">
                {MENU.map((m) => (
                  <p key={m.id} className="flex items-baseline gap-2 border-t border-ink/20 py-2 text-[0.95rem]">
                    <span>{m.name}</span>
                    <i aria-hidden="true" className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-current opacity-30" />
                    <b className="mono whitespace-nowrap tabular-nums">{rs(m.price)}</b>
                  </p>
                ))}
                <p className="flex items-baseline gap-2 border-t border-ink/20 py-2 text-[0.95rem] text-mute">
                  <span>{C.menu.delivery}</span>
                  <i aria-hidden="true" className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-current opacity-30" />
                  <b className="mono whitespace-nowrap tabular-nums">{rs(DELIVERY)}</b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="on-saffron bg-saffron py-16 md:py-24" aria-labelledby="demo-cta">
        <div className="wrap grid items-end gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <h2 id="demo-cta" className="head h2 max-w-[20ch]">{C.cta.heading}</h2>
            <p className="lead mt-5 max-w-[56ch] text-ink/80">{C.cta.body}</p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <a href={whatsappLink(DEMO_MESSAGE)} target="_blank" rel="noreferrer" className="dbtn dbtn-wa">
              <MessageCircle size={18} strokeWidth={2} aria-hidden="true" /> {C.cta.button}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
