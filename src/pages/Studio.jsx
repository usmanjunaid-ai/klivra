import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { SITE } from '../lib/site.js'
import { PROCESS, PROCESS_NOTE, TOOLBOX, TRUST } from '../lib/content.js'

export default function Studio() {
  return (
    <>
      <PageHeader
        label="Studio"
        title={<>An independent digital studio, <span className="hl">based in {SITE.city}.</span></>}
      />

      <section className="border-b border-ink/20 py-16 md:py-24">
        <Reveal className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
          <p className="label text-mute md:col-span-3">Who we are</p>
          <div className="md:col-span-8">
            <p className="text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.3] tracking-[-0.015em]">
              We design websites that turn visitors into customers and build intelligent AI systems that take repetitive work off your hands. From your first online presence to custom business automation, we make technology work harder for your business. Based in {SITE.city}, we work with ambitious businesses beyond borders.
            </p>
          </div>
        </Reveal>
      </section>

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
                Good work starts with <span className="text-lime">understanding the problem.</span>
              </h2>
              <p className="mt-6 max-w-[38ch] text-paper/75">We don't start by throwing technology at your business. We start by understanding what needs to change.</p>
            </div>
          </Reveal>
          <ol className="md:col-span-7">
            {PROCESS.map((s) => (
              <Reveal as="li" key={s.n} className="grid gap-5 border-t border-paper/30 py-10 first:border-t-0 first:pt-0 sm:grid-cols-[150px_1fr]">
                <span className="display text-[5.5rem] leading-[0.85] text-lime" aria-hidden="true">{s.n}</span>
                <div>
                  <h3 className="text-2xl font-extrabold md:text-[1.75rem]">{s.title}</h3>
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
          <dl className="mt-12 border-b border-ink/30">
            {TOOLBOX.map((g) => (
              <Reveal key={g.group} className="grid gap-4 border-t border-ink/30 py-6 md:grid-cols-12 md:gap-10">
                <dt className="label pt-1 text-mute md:col-span-3">{g.group}</dt>
                <dd className="flex flex-wrap gap-x-6 gap-y-1 text-[1.35rem] font-semibold tracking-[-0.01em] md:col-span-9">
                  {g.items.map((t) => <span key={t}>{t}</span>)}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
