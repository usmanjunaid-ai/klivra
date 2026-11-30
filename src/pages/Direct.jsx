import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Play, Plus } from 'lucide-react'
import OrderDemo from '../components/OrderDemo.jsx'
import { whatsappLink } from '../lib/site.js'
import { DIRECT as D, DEFAULTS, PRESETS, DEMO_MESSAGE, calcSaving, money } from '../lib/directContent.js'

// All copy lives in lib/directContent.js. Every WhatsApp button opens the same demo message.
const wa = () => whatsappLink(DEMO_MESSAGE)

function WaButton({ children, className = '' }) {
  return (
    <a href={wa()} target="_blank" rel="noreferrer" className={`dbtn dbtn-wa ${className}`}>
      <MessageCircle size={18} strokeWidth={2} aria-hidden="true" /> {children}
    </a>
  )
}

// Opens the live demo page (sample menu, runs in the browser).
function DemoButton({ children, className = '' }) {
  return (
    <Link to="/direct/demo" className={`dbtn dbtn-wa ${className}`}>
      <Play size={18} strokeWidth={2} fill="currentColor" aria-hidden="true" /> {children}
    </Link>
  )
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Tweens a number to its new value, so figures glide instead of jumping. Shows the final value at once with reduced motion.
function CountUp({ value, format = money, duration = 700, onView = false }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  const ref = useRef(null)
  const started = useRef(!onView)
  useEffect(() => {
    if (reduced()) { setShown(value); from.current = value; return }
    let raf
    const run = () => {
      const a = from.current, t0 = performance.now()
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / duration)
        const v = a + (value - a) * (1 - Math.pow(1 - k, 3))
        setShown(v); from.current = v
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    if (onView && !started.current) {
      setShown(0); from.current = 0
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { started.current = true; io.disconnect(); run() } }, { threshold: 0.6 })
      io.observe(ref.current)
      return () => { io.disconnect(); cancelAnimationFrame(raf) }
    }
    run()
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <span ref={ref}>{format(shown)}</span>
}

// Fades sections in as they scroll into view. Content is fully visible until this runs (prerender, no-JS, reduced motion).
function useReveal() {
  useEffect(() => {
    const root = document.querySelector('.direct')
    if (!root || reduced() || !('IntersectionObserver' in window)) return
    const els = [...root.querySelectorAll('[data-rv]')]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    root.classList.add('rv-on')
    els.forEach((el) => io.observe(el))
    return () => { io.disconnect(); root.classList.remove('rv-on'); els.forEach((el) => el.classList.remove('in')) }
  }, [])
}

// One dotted-leader line, like a bill.
function Row({ label, value, tone = '' }) {
  return (
    <div className={`flex items-baseline gap-2 ${tone}`}>
      <span>{label}</span>
      <i aria-hidden="true" className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-current opacity-40" />
      <b className="whitespace-nowrap tabular-nums">{value}</b>
    </div>
  )
}

function Field({ id, label, unit, value, onChange, prefix = false, children }) {
  return (
    <div>
      <label htmlFor={id} className="small text-soft">{label}</label>
      <div className="relative mt-1">
        {prefix && <span aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 pt-0.5 head text-[2rem] text-mute">{unit}</span>}
        <input id={id} type="number" min="0" inputMode="numeric" value={value} onChange={(e) => onChange(e.target.value)} className="num" style={prefix ? { paddingLeft: '3rem' } : undefined} />
        {!prefix && unit && <span aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 pt-0.5 head text-[1.5rem] text-mute">{unit}</span>}
      </div>
      {children}
    </div>
  )
}

function Calculator() {
  const C = D.calc
  const [orders, setOrders] = useState(String(DEFAULTS.orders))
  const [bill, setBill] = useState(String(DEFAULTS.bill))
  const [pct, setPct] = useState(String(DEFAULTS.pct))
  const n = (v) => Math.max(0, Number(v) || 0)
  const r = calcSaving({ orders: n(orders), bill: n(bill), pct: n(pct) })
  const gain = r.saving > 0

  return (
    <form className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16" aria-labelledby="calc-title" onSubmit={(e) => e.preventDefault()}>
      <div className="lg:col-span-5">
        <h2 id="calc-title" className="head h2">{C.heading}</h2>
        <p className="mt-5 max-w-[46ch] text-soft">{C.intro}</p>
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Orders ka andaza">
          {PRESETS.map((p) => (
            <button key={p} type="button" className="chip" aria-pressed={Number(orders) === p} onClick={() => setOrders(String(p))}>
              {C.presetLabel(p)}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
          <Field id="orders" label={C.fields.orders} value={orders} onChange={setOrders} unit="" />
          <Field id="bill" label={C.fields.bill} value={bill} onChange={setBill} unit="Rs" prefix />
          <Field id="pct" label={C.fields.pct} value={pct} onChange={setPct} unit="%">
            <p className="small mt-2 text-mute">{C.helper}</p>
          </Field>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="slip">
          <div className="slip-inner mono px-6 pb-8 pt-7 text-[0.9rem] text-ink md:px-9 md:pt-9">
            <div className="grid gap-2.5">
              <Row label={C.results.sales} value={<CountUp value={r.sales} />} />
              <Row label={C.results.commission} value={<CountUp value={r.commission} />} tone="text-chilli" />
              <Row label={C.results.fees} value={<CountUp value={r.ourFees} />} />
            </div>
            {r.commission > 0 && (
              <div className="mt-6 grid gap-2" aria-hidden="true">
                <span className="block h-3 w-full rounded-sm bg-chilli" />
                <span className="block h-3 rounded-sm bg-wa transition-[width] duration-500" style={{ width: `${Math.max(1.5, Math.min(100, (r.ourFees / r.commission) * 100))}%` }} />
              </div>
            )}
            <hr className="my-5 border-0 border-t border-dashed border-ink/45" />
            <div aria-live="polite">
              {gain ? (
                <>
                  <div className="flex items-baseline justify-between gap-4 text-wa-deep">
                    <span className="font-medium">{C.results.saving}</span>
                    <b className="whitespace-nowrap head text-[2.3rem] leading-none tabular-nums md:text-[3.4rem]"><CountUp value={r.saving} /></b>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="text-mute">{C.results.yearly}</span>
                    <b className="whitespace-nowrap tabular-nums"><CountUp value={r.yearly} /></b>
                  </div>
                </>
              ) : (
                <p className="font-medium text-chilli">{C.noGain}</p>
              )}
            </div>
            <p className="small mt-6 text-mute">{C.footnote}</p>
          </div>
        </div>
      </div>
    </form>
  )
}

function goTo(e) {
  const el = document.getElementById('hisaab')
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

function Compare() {
  const C = D.compare
  return (
    <table className="cmp">
      <caption className="sr-only">{C.heading}</caption>
      <thead>
        <tr>
          <th scope="col"><span className="sr-only">Pehlu</span></th>
          <th scope="col">{C.cols[0]}</th>
          <th scope="col" className="us">{C.cols[1]}</th>
        </tr>
      </thead>
      <tbody>
        {C.rows.map(([k, a, b]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td data-label={C.cols[0]}>{a}</td>
            <td data-label={C.cols[1]} className="us">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Direct() {
  const H = D.hero
  useReveal()
  return (
    <div className="direct">
      {/* Hero */}
      <header className="overflow-x-clip border-b border-ink/15">
        <div className="wrap grid items-center gap-14 pb-20 pt-12 md:pb-28 md:pt-20 lg:grid-cols-12 lg:gap-10">
          <div className="hero-in lg:col-span-6">
            <p className="mono-tag inline-block">{H.tag}</p>
            <h1 className="head h1 mt-5 max-w-[15ch]">
              {H.h1.before}<span className="serif-em">{H.h1.em}</span>{H.h1.after}
            </h1>
            <p className="lead mt-6 max-w-[60ch] text-soft">{H.subhead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <DemoButton>{H.primary}</DemoButton>
              <a href="#hisaab" onClick={goTo} className="dbtn dbtn-line">{H.secondary}</a>
            </div>
            <p className="small mt-5 max-w-[60ch] text-mute">{H.note}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="hero-art relative">
              <div className="panel-dots rounded-[26px] bg-saffron px-5 py-9 sm:px-9 md:py-14">
                <OrderDemo />
              </div>
              <div className="absolute -bottom-7 left-4 z-30 hidden rotate-[-2deg] rounded-xl bg-ink px-5 py-3.5 text-paper shadow-[0_18px_30px_-14px_rgba(27,21,17,0.6)] sm:block lg:-left-8">
                <p className="mono text-[1.6rem] font-medium leading-none tabular-nums text-saffron">{H.proof[2].n}</p>
                <p className="small mt-1.5 text-paper/75">{H.proof[2].t}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-ink text-paper">
          <dl className="wrap grid divide-y divide-paper/15 py-1 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-0">
            {H.proof.map((f, i) => (
              <div key={f.n} className={`py-6 sm:py-8 ${i > 0 ? 'sm:pl-8' : ''}`}>
                <dt className={`mono text-[1.75rem] font-medium tabular-nums md:text-[2.1rem] ${f.key ? 'text-saffron' : ''}`}><CountUp value={Number(f.n.replace(/\D/g, ''))} onView duration={1100} /></dt>
                <dd className="small mt-1 text-paper/65">{f.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Calculator */}
      <section id="hisaab" className="bg-paper-deep/70 py-16 md:py-24" aria-labelledby="calc-title">
        <div className="wrap" data-rv><Calculator /></div>
      </section>

      {/* Comparison */}
      <section className="rule py-16 md:py-24" aria-labelledby="cmp-title">
        <div className="wrap">
          <h2 id="cmp-title" className="head h2 max-w-[22ch]" data-rv>{D.compare.heading}</h2>
          <div className="mt-10" data-rv><Compare /></div>
          <p className="small mt-6 max-w-[64ch] text-mute">{D.compare.footnote}</p>
        </div>
      </section>

      {/* Steps */}
      <section className="rule py-16 md:py-24" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title" className="head h2 max-w-[22ch]" data-rv>{D.steps.heading}</h2>
          <ol className="steps relative mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
            <span aria-hidden="true" className="absolute left-[0.95rem] top-3 h-[calc(100%-1.5rem)] w-px bg-ink/30 md:left-0 md:top-[0.95rem] md:h-px md:w-full" />
            {D.steps.items.map((s, i) => (
              <li key={s.title} data-rv style={{ '--d': `${i * 110}ms` }} className="relative pl-12 md:pl-0 md:pt-12">
                <span className="absolute left-0 top-0 grid h-[1.9rem] w-[1.9rem] place-items-center rounded-full bg-saffron text-[0.9rem] font-extrabold tabular-nums">{i + 1}</span>
                <h3 className="text-[1.2rem] font-extrabold leading-snug">{s.title}</h3>
                <p className="mt-2 max-w-[34ch] text-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Control */}
      <section className="rule py-16 md:py-24" aria-labelledby="ctl-title">
        <div className="wrap">
          <h2 id="ctl-title" className="head h2 max-w-[22ch]" data-rv>{D.control.heading}</h2>
          <p className="lead mt-4 max-w-[52ch] text-soft">{D.control.subhead}</p>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {D.control.items.map((f, i) => (
              <div key={f.title} data-rv style={{ '--d': `${(i % 3) * 90}ms` }} className="border-t-2 border-ink py-6 pb-8">
                <dt className="text-[1.1rem] font-extrabold">{f.title}</dt>
                <dd className="mt-1.5 max-w-[38ch] text-soft">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Pricing */}
      <section id="qeemat" className="rule py-16 md:py-24" aria-labelledby="price-title">
        <div className="wrap">
          <h2 id="price-title" className="head h2 max-w-[22ch]" data-rv>{D.pricing.heading}</h2>
          <div className="mt-12 overflow-hidden rounded-[10px] border border-ink/25 bg-slip">
            {D.pricing.plans.map((p, pi) => {
              const L = D.pricing.labels
              const dim = p.main ? 'text-ink/75' : 'text-mute'
              return (
                <article key={p.name} data-rv style={{ '--d': `${pi * 100}ms` }} className={`plan grid gap-7 px-6 py-8 md:px-9 lg:grid-cols-12 lg:gap-8 ${p.main ? 'on-saffron bg-saffron text-ink' : 'border-b border-ink/15 last:border-b-0'}`}>
                  <div className="lg:col-span-3">
                    <h3 className="head h3">{p.name}</h3>
                    <p className={`mt-2 ${dim}`}>{p.tagline}</p>
                    <a href={wa()} target="_blank" rel="noreferrer" className={`dbtn mt-6 w-full sm:w-auto ${p.main ? 'dbtn-wa' : 'dbtn-line'}`}>{p.button}</a>
                  </div>
                  <dl className="small grid content-start gap-3 lg:col-span-3 lg:pt-1">
                    <div><dt className={dim}>{L.setup}</dt><dd className="head text-[2rem]">{p.setup}</dd></div>
                    <div><dt className={dim}>{L.order}</dt><dd className="text-[0.9375rem] font-extrabold">{p.order}</dd></div>
                    {p.marketing && <div><dt className={dim}>{L.marketing}</dt><dd className="text-[0.9375rem] font-extrabold">{p.marketing}</dd></div>}
                  </dl>
                  <div className="lg:col-span-6">
                    {p.line && <p className={`mb-3 ${dim}`}>{p.line}</p>}
                    {p.features && (
                      <ul className="grid content-start gap-2.5">
                        {p.features.map((t) => (
                          <li key={t} className="flex items-baseline gap-3">
                            <span aria-hidden="true" className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-ink/60" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {p.soonFeatures && (
                      <ul className="grid gap-2.5 border-t border-dashed border-ink/40 pt-4">
                        {p.soonFeatures.map((t) => (
                          <li key={t} className="flex items-baseline gap-3">
                            <span aria-hidden="true" className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-ink/60" />
                            <span>
                              {t} <span className="mono-tag ml-1.5 !py-[0.2rem] align-middle">{D.pricing.soon}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
          <p className="mt-8 max-w-[64ch] text-soft">{D.pricing.note}</p>
        </div>
      </section>

      {/* Who does what */}
      <section className="rule py-16 md:py-24" aria-labelledby="split-title">
        <div className="wrap">
          <h2 id="split-title" className="head h2 max-w-[22ch]" data-rv>{D.split.heading}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            {[[D.split.youTitle, D.split.you], [D.split.weTitle, D.split.we]].map(([t, list]) => (
              <div key={t} data-rv>
                <h3 className="text-[1.2rem] font-extrabold">{t}</h3>
                <ul className="mt-3">
                  {list.map((x) => (
                    <li key={x} className="border-t border-ink/20 py-3 last:border-b">{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot */}
      <section className="on-pine bg-pine py-16 text-paper md:py-24" aria-labelledby="pilot-title">
        <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-16" data-rv>
          <div className="lg:col-span-6">
            <p className="mono-tag inline-block !border-paper/40 !text-paper/80">{D.pilot.tag}</p>
            <h2 id="pilot-title" className="head h2 mt-5">{D.pilot.heading}</h2>
            <p className="lead mt-6 max-w-[56ch] text-paper/75">{D.pilot.body}</p>
            <WaButton className="mt-9">{D.pilot.button}</WaButton>
          </div>
          <dl className="rounded-[10px] border border-paper/20 lg:col-span-6">
            {D.pilot.facts.map((t) => (
              <div key={t.l} className="grid gap-1 border-b border-paper/15 px-6 py-5 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="small text-paper/60">{t.l}</dt>
                <dd className="mono font-medium">{t.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24" aria-labelledby="faq-title">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16" data-rv>
          <h2 id="faq-title" className="head h2 lg:col-span-4">{D.faq.heading}</h2>
          <div className="lg:col-span-8">
            {D.faq.items.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-t border-ink/20 last:border-b">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[1.08rem] font-semibold">
                  {f.q}
                  <Plus size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-mute transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="-mt-1 max-w-[60ch] pb-6 text-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Try it */}
      <section className="on-saffron bg-saffron py-20 md:py-28" aria-labelledby="direct-cta">
        <div className="wrap grid items-end gap-10 lg:grid-cols-12 lg:gap-16" data-rv>
          <div className="lg:col-span-8">
            <h2 id="direct-cta" className="head h1 max-w-[16ch]">
              <span className="serif-em">{D.tryIt.heading.em}</span>{D.tryIt.heading.rest}
            </h2>
            <p className="lead mt-6 max-w-[56ch] text-ink/80">{D.tryIt.body}</p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <DemoButton>{D.tryIt.button}</DemoButton>
          </div>
        </div>
      </section>
    </div>
  )
}
