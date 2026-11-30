import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import Faq from '../components/Faq.jsx'
import { EVERY_PROJECT, FAQ_PRICING, QUOTE_ITEMS, TIERS } from '../lib/content.js'

export default function Pricing() {
  return (
    <>
      <PageHeader
        label="Pricing"
        title={<>Fixed quotes, <span className="hl">agreed before we build.</span></>}
        intro="Price depends on scope, so we quote each project instead of selling fixed packages."
      >
        <div className="rise-in mt-8 max-w-[62ch] space-y-4 text-[1.1rem] text-soft" style={{ animationDelay: '220ms' }}>
          <p>Whether it is an assistant, an automation or a custom AI system, we write down the scope and deliverables and agree the price before development starts.</p>
          <p>Within that agreed scope, the price does not change.</p>
        </div>
      </PageHeader>

      <section className="py-8 md:py-16" aria-label="What we build and what it can include">
        <div className="wrap">
          {TIERS.map((t) => (
            <Reveal key={t.n} as="article" className="grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16">
              <div className="md:col-span-4">
                <p className="label text-mute">{t.n} / {t.name}</p>
                <h2 className="display mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.8rem)]">{t.headline}</h2>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-[58ch] text-[1.15rem] text-soft">{t.intro}</p>
                <p className="label mt-8 text-mute">Your project can include</p>
                <ul className="mt-4 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-[1rem] sm:grid-cols-2">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="tick" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link to={`/contact?service=${encodeURIComponent(t.contactService)}`} className="btn btn-primary mt-9">
                  {t.cta} <ArrowUpRight size={18} strokeWidth={2} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="on-dark pine-glow bg-pine py-16 text-paper md:py-24" aria-labelledby="every-title">
        <div className="wrap">
          <Reveal>
            <p className="label text-paper/60">What every project gets</p>
            <h2 id="every-title" className="display h-section mt-5 max-w-3xl">Every project gets <span className="text-lime">the same five things.</span></h2>
            <p className="mt-6 max-w-[52ch] text-[1.1rem] text-paper/75">A single assistant or a multi-agent system, the basics do not change.</p>
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {EVERY_PROJECT.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 90} className="draw-top pt-5 [--rule:rgba(242,238,229,0.4)]">
                <span className="display block text-[2.6rem] leading-none text-lime" aria-hidden="true">{p.n}</span>
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-tight">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] text-paper/75">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="transparency-title">
        <Reveal className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label text-mute">Pricing transparency</p>
            <h2 id="transparency-title" className="display h-section mt-5">How a quote works.</h2>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] text-soft">
              Because every project is different, the quote follows what you actually need rather than a package.
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="frame bg-paper-light p-7 md:p-9">
              <p className="label text-mute">Your proposal clearly outlines</p>
              <ul className="mt-5 space-y-3 border-t border-line pt-6">
                {QUOTE_ITEMS.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <span className="tick" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.95rem] text-mute">Third-party services and ongoing operational costs are discussed separately before approval.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <Faq items={FAQ_PRICING} label="Pricing questions" title="How pricing works, in plain terms." id="pricing-faq-title" />

      <section className="border-t border-line py-16 md:py-24" aria-labelledby="start-title">
        <Reveal className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="label text-mute">Not sure what your business needs?</p>
            <h2 id="start-title" className="display h-section mt-5">Not sure what you need? Start with the problem.</h2>
            <div className="mt-6 max-w-[56ch] space-y-3 text-[1.1rem] text-soft">
              <p>You don't need a technical specification or a fully formed idea to get started.</p>
              <p>Tell us what's slowing your business down, what you'd like to improve or what you're hoping to build. We'll help identify a practical direction.</p>
            </div>
          </div>
          <div className="md:col-span-4 md:flex md:items-end md:justify-end">
            <Link to="/contact?service=Not%20sure%20yet" className="btn btn-primary">
              Describe the problem <ArrowUpRight size={18} strokeWidth={2} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
