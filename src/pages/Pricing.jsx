import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
<<<<<<< HEAD
import { EVERY_PROJECT, QUOTE_ITEMS, TIERS } from '../lib/content.js'
=======
import Faq from '../components/Faq.jsx'
import { EVERY_PROJECT, FAQ_PRICING, QUOTE_ITEMS, TIERS } from '../lib/content.js'
>>>>>>> 4901a0e (Initial commit)

export default function Pricing() {
  return (
    <>
      <PageHeader
<<<<<<< HEAD
        label="Invest in what moves your business forward"
        title={<>The right solution. A clear investment. <span className="hl">No guesswork.</span></>}
        intro="Every business has different goals, challenges and requirements. Your solution should reflect that."
      >
        <div className="rise-in mt-8 max-w-[62ch] space-y-4 text-[1.1rem] text-soft" style={{ animationDelay: '220ms' }}>
          <p>Whether you need a website, an intelligent AI assistant or a custom business system, we define the scope, outline the deliverables and agree on the investment before development begins.</p>
          <p>No unnecessary extras. No unexpected development charges within the agreed scope. Just a clear plan built around what your business actually needs.</p>
=======
        label="Pricing"
        title={<>Fixed quotes, <span className="hl">agreed before we build.</span></>}
        intro="Price depends on scope, so we quote each project instead of selling fixed packages."
      >
        <div className="rise-in mt-8 max-w-[62ch] space-y-4 text-[1.1rem] text-soft" style={{ animationDelay: '220ms' }}>
          <p>Whether it is an assistant, an automation or a custom AI system, we write down the scope and deliverables and agree the price before development starts.</p>
          <p>Within that agreed scope, the price does not change.</p>
>>>>>>> 4901a0e (Initial commit)
        </div>
      </PageHeader>

      <section className="py-8 md:py-16" aria-label="What we build and what it can include">
        <div className="wrap">
          {TIERS.map((t) => (
<<<<<<< HEAD
            <Reveal key={t.n} as="article" className="grid gap-8 border-t-[1.5px] border-ink py-12 md:grid-cols-12 md:gap-10 md:py-16">
=======
            <Reveal key={t.n} as="article" className="grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16">
>>>>>>> 4901a0e (Initial commit)
              <div className="md:col-span-4">
                <p className="label text-mute">{t.n} / {t.name}</p>
                <h2 className="display mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.8rem)]">{t.headline}</h2>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-[58ch] text-[1.15rem] text-soft">{t.intro}</p>
                <p className="label mt-8 text-mute">Your project can include</p>
<<<<<<< HEAD
                <ul className="mt-4 grid gap-x-8 gap-y-3 border-t border-ink/40 pt-6 text-[1rem] sm:grid-cols-2">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.5} className="mt-[3px] shrink-0" />
=======
                <ul className="mt-4 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-[1rem] sm:grid-cols-2">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="tick" aria-hidden="true" />
>>>>>>> 4901a0e (Initial commit)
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
<<<<<<< HEAD
            <h2 id="every-title" className="display h-section mt-5 max-w-3xl">Clarity at every stage. <span className="text-lime">Confidence in every decision.</span></h2>
            <p className="mt-6 max-w-[52ch] text-[1.1rem] text-paper/75">Regardless of project size, our approach stays consistent.</p>
=======
            <h2 id="every-title" className="display h-section mt-5 max-w-3xl">Every project gets <span className="text-lime">the same five things.</span></h2>
            <p className="mt-6 max-w-[52ch] text-[1.1rem] text-paper/75">A single assistant or a multi-agent system, the basics do not change.</p>
>>>>>>> 4901a0e (Initial commit)
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {EVERY_PROJECT.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 90} className="draw-top pt-5 [--rule:rgba(242,238,229,0.4)]">
                <span className="display block text-[2.6rem] leading-none text-lime" aria-hidden="true">{p.n}</span>
<<<<<<< HEAD
                <h3 className="mt-5 text-[1.2rem] font-extrabold leading-tight">{p.title}</h3>
=======
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-tight">{p.title}</h3>
>>>>>>> 4901a0e (Initial commit)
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
<<<<<<< HEAD
            <h2 id="transparency-title" className="display h-section mt-5">No hidden development costs. No unclear commitments.</h2>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] text-soft">
              Every project is different, so we provide custom quotes based on its actual requirements rather than forcing your business into a one-size-fits-all package.
=======
            <h2 id="transparency-title" className="display h-section mt-5">How a quote works.</h2>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] text-soft">
              Because every project is different, the quote follows what you actually need rather than a package.
>>>>>>> 4901a0e (Initial commit)
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="frame bg-paper-light p-7 md:p-9">
              <p className="label text-mute">Your proposal clearly outlines</p>
<<<<<<< HEAD
              <ul className="mt-5 space-y-3 border-t border-ink/40 pt-6">
                {QUOTE_ITEMS.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <Check size={18} strokeWidth={2.5} className="mt-[3px] shrink-0" />
=======
              <ul className="mt-5 space-y-3 border-t border-line pt-6">
                {QUOTE_ITEMS.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <span className="tick" aria-hidden="true" />
>>>>>>> 4901a0e (Initial commit)
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.95rem] text-mute">Third-party services and ongoing operational costs are discussed separately before approval.</p>
            </div>
          </div>
        </Reveal>
      </section>

<<<<<<< HEAD
      <section className="border-t border-ink/20 py-16 md:py-24" aria-labelledby="start-title">
        <Reveal className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="label text-mute">Not sure what your business needs?</p>
            <h2 id="start-title" className="display h-section mt-5">Start with the challenge. We'll help with the solution.</h2>
=======
      <Faq items={FAQ_PRICING} label="Pricing questions" title="How pricing works, in plain terms." id="pricing-faq-title" />

      <section className="border-t border-line py-16 md:py-24" aria-labelledby="start-title">
        <Reveal className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="label text-mute">Not sure what your business needs?</p>
            <h2 id="start-title" className="display h-section mt-5">Not sure what you need? Start with the problem.</h2>
>>>>>>> 4901a0e (Initial commit)
            <div className="mt-6 max-w-[56ch] space-y-3 text-[1.1rem] text-soft">
              <p>You don't need a technical specification or a fully formed idea to get started.</p>
              <p>Tell us what's slowing your business down, what you'd like to improve or what you're hoping to build. We'll help identify a practical direction.</p>
            </div>
          </div>
          <div className="md:col-span-4 md:flex md:items-end md:justify-end">
            <Link to="/contact?service=Not%20sure%20yet" className="btn btn-primary">
<<<<<<< HEAD
              Let's figure it out together <ArrowUpRight size={18} strokeWidth={2} />
=======
              Describe the problem <ArrowUpRight size={18} strokeWidth={2} />
>>>>>>> 4901a0e (Initial commit)
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
