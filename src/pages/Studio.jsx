import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { SITE } from '../lib/site.js'
<<<<<<< HEAD
import { PROCESS, PROCESS_NOTE, TOOLBOX, TRUST } from '../lib/content.js'
=======
import Faq from '../components/Faq.jsx'
import { PROJECTS } from '../lib/projects.js'
import { AFTER_LAUNCH, FAQ_STUDIO, PRINCIPLES, PROCESS, PROCESS_NOTE, TOOLBOX, TRUST } from '../lib/content.js'

// Numbers taken from the builds on the Work page, not invented claims.
const PROOF = [
  { n: 13, label: 'specialist agents inside the support system' },
  { n: 10, label: 'routing paths, including straight to a person' },
  { n: 3, label: 'independent pipelines in the outbound system' },
  { n: PROJECTS.length, label: 'products and systems documented in full' },
]
>>>>>>> 4901a0e (Initial commit)

export default function Studio() {
  return (
    <>
      <PageHeader
        label="Studio"
<<<<<<< HEAD
        title={<>An independent digital studio, <span className="hl">based in {SITE.city}.</span></>}
      />

      <section className="border-b border-ink/20 py-16 md:py-24">
        <Reveal className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
          <p className="label text-mute md:col-span-3">Who we are</p>
          <div className="md:col-span-8">
            <p className="text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.3] tracking-[-0.015em]">
              We design websites that turn visitors into customers and build intelligent AI systems that take repetitive work off your hands. From your first online presence to custom business automation, we make technology work harder for your business. Based in {SITE.city}, we work with ambitious businesses beyond borders.
            </p>
=======
        title={<>An AI automation agency that builds <span className="hl">systems you can trust.</span></>}
        intro={`Assistants, knowledge systems and workflows for business, engineered with checks and a person on the gate. Based in ${SITE.city}, working worldwide.`}
      />

      <section className="border-b border-line py-16 md:py-24">
        <Reveal className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
          <p className="label text-mute md:col-span-3">Who we are</p>
          <div className="md:col-span-8">
            <p className="text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.3] tracking-[-0.015em]">{`Klivra is an AI automation agency in ${SITE.city}. We design, build and run AI assistants, knowledge systems and workflow automations for businesses that answer the same questions every day. Every system is built to be checked: it routes, verifies and hands over to a person when it should. We work with clients in Pakistan and abroad.`}</p>
>>>>>>> 4901a0e (Initial commit)
          </div>
        </Reveal>
      </section>

<<<<<<< HEAD
      {/* Principles */}
      <section className="border-b border-ink/20 py-16 md:py-24" aria-labelledby="principles-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">What to expect</p>
            <h2 id="principles-title" className="display h-section md:col-span-9">Thoughtful design. Practical technology. Built around your business.</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {TRUST.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80} className="border-t-[1.5px] border-ink pt-6">
                <p className="label text-mute">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-[1.5rem] font-extrabold leading-tight">{p.title}</h3>
=======
      {/* Proof strip */}
      <section className="border-b border-line" aria-label="Our builds in numbers">
        <div className="wrap">
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {PROOF.map(({ n, label }, i) => (
              <Reveal key={label} delay={i * 90} className={`py-8 md:px-6 md:first:pl-0 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i > 0 ? 'md:border-l md:border-line' : ''}`}>
                <dt className="display text-[3.5rem] leading-[0.85] md:text-[4.25rem]">{n}</dt>
                <dd className="mt-3 max-w-[22ch] text-[0.95rem] leading-snug text-mute">{label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* How we build */}
      <section className="border-b border-line bg-paper-deep py-16 md:py-24" aria-labelledby="build-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">How we build</p>
            <div className="md:col-span-9">
              <h2 id="build-title" className="display h-section">AI that is built to be <span className="text-pine">checked.</span></h2>
              <p className="mt-6 max-w-[58ch] text-[1.1rem] text-soft">A demo that works once is easy. A system your customers rely on every day needs guardrails. These are the four rules behind everything we ship.</p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={(i % 2) * 90} className="border-t border-line pt-6">
                <p className="label text-mute">{p.n}</p>
                <h3 className="mt-3 text-[1.5rem] font-semibold leading-tight">{p.title}</h3>
                <p className="mt-3 max-w-[46ch] text-soft">{p.body}</p>
                <p className="label mt-5 inline-block rounded-full border border-line px-3 py-1.5 leading-snug">{p.proof}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {SITE.founder?.name && (
        <section className="border-b border-line py-16 md:py-24" aria-labelledby="founder-title">
          <Reveal className="wrap grid items-center gap-10 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">Who builds it</p>
            <div className="grid items-center gap-8 sm:grid-cols-[220px_1fr] md:col-span-9">
              {SITE.founder.photo && (
                <img src={SITE.founder.photo} alt={SITE.founder.name} loading="lazy" className="frame aspect-[4/5] w-full max-w-[220px] bg-paper-deep object-cover" />
              )}
              <div>
                <h2 id="founder-title" className="display text-[clamp(1.8rem,3.4vw,2.8rem)]">{SITE.founder.name}</h2>
                {SITE.founder.role && <p className="label mt-3 text-mute">{SITE.founder.role}</p>}
                {SITE.founder.bio && <p className="mt-5 max-w-[52ch] text-[1.1rem] text-soft">{SITE.founder.bio}</p>}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Principles */}
      <section className="border-b border-line py-16 md:py-24" aria-labelledby="principles-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">What to expect</p>
            <h2 id="principles-title" className="display h-section md:col-span-9">What working with us looks like.</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {TRUST.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80} className="border-t border-line pt-6">
                <p className="label text-mute">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-[1.5rem] font-semibold leading-tight">{p.title}</h3>
>>>>>>> 4901a0e (Initial commit)
                <p className="mt-3 max-w-[40ch] text-soft">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="on-dark pine-glow bg-pine py-16 text-paper md:py-24" aria-labelledby="process-title">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <p className="label text-paper/60">Our approach</p>
              <h2 id="process-title" className="display h-section mt-5">
<<<<<<< HEAD
                Good work starts with <span className="text-lime">understanding the problem.</span>
              </h2>
              <p className="mt-6 max-w-[38ch] text-paper/75">We don't start by throwing technology at your business. We start by understanding what needs to change.</p>
=======
                We start with the problem, <span className="text-lime">not the technology.</span>
              </h2>
              <p className="mt-6 max-w-[38ch] text-paper/75">Sometimes the answer is an AI assistant. Sometimes it is a simple workflow, or a spreadsheet that updates itself. We would rather tell you that than sell you the wrong thing.</p>
>>>>>>> 4901a0e (Initial commit)
            </div>
          </Reveal>
          <ol className="md:col-span-7">
            {PROCESS.map((s) => (
              <Reveal as="li" key={s.n} className="grid gap-5 border-t border-paper/30 py-10 first:border-t-0 first:pt-0 sm:grid-cols-[150px_1fr]">
                <span className="display text-[5.5rem] leading-[0.85] text-lime" aria-hidden="true">{s.n}</span>
                <div>
<<<<<<< HEAD
                  <h3 className="text-2xl font-extrabold md:text-[1.75rem]">{s.title}</h3>
=======
                  <h3 className="text-2xl font-semibold md:text-[1.75rem]">{s.title}</h3>
>>>>>>> 4901a0e (Initial commit)
                  <p className="mt-2 font-semibold">{s.lead}</p>
                  <p className="mt-3 max-w-[50ch] text-paper/75">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="max-w-[64ch] border-t border-paper/25 pt-6 text-[0.98rem] text-paper/70 md:col-span-7 md:col-start-6">{PROCESS_NOTE}</p>
        </div>
      </section>

      {/* Toolbox */}
      <section className="py-16 md:py-24" aria-labelledby="tools-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">Toolbox</p>
            <h2 id="tools-title" className="display h-section md:col-span-9">What we build with.</h2>
          </Reveal>
<<<<<<< HEAD
          <dl className="mt-12 border-b border-ink/30">
            {TOOLBOX.map((g) => (
              <Reveal key={g.group} className="grid gap-4 border-t border-ink/30 py-6 md:grid-cols-12 md:gap-10">
=======
          <dl className="mt-12 border-b border-line">
            {TOOLBOX.map((g) => (
              <Reveal key={g.group} className="grid gap-4 border-t border-line py-6 md:grid-cols-12 md:gap-10">
>>>>>>> 4901a0e (Initial commit)
                <dt className="label pt-1 text-mute md:col-span-3">{g.group}</dt>
                <dd className="flex flex-wrap gap-x-6 gap-y-1 text-[1.35rem] font-semibold tracking-[-0.01em] md:col-span-9">
                  {g.items.map((t) => <span key={t}>{t}</span>)}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
<<<<<<< HEAD
=======

      {/* After launch */}
      <section className="border-t border-line bg-paper-deep py-16 md:py-24" aria-labelledby="after-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">After launch</p>
            <h2 id="after-title" className="display h-section md:col-span-9">Going live is the <span className="text-pine">start,</span> not the end.</h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {AFTER_LAUNCH.map((a, i) => (
              <Reveal key={a.title} delay={i * 90} className="border-t border-line pt-6">
                <h3 className="text-[1.5rem] font-semibold">{a.title}</h3>
                <p className="mt-3 max-w-[38ch] text-soft">{a.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq items={FAQ_STUDIO} label="Questions" title="Things people ask before they start." id="studio-faq-title" />
>>>>>>> 4901a0e (Initial commit)
    </>
  )
}
