import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import HeroVisual from '../components/HeroVisual.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import FlowField from '../components/FlowField.jsx'
import Faq from '../components/Faq.jsx'
import { SITE } from '../lib/site.js'
import { PROJECTS } from '../lib/projects.js'
import { AUDIENCES, FAQ_STUDIO, PROCESS, PROCESS_NOTE, SERVICES, TOOLBOX, TRUST } from '../lib/content.js'

// Real numbers taken from the builds on this site, not invented claims.
const STATS = [
  { n: '13', label: 'specialist agents inside one support system' },
  { n: '10', label: 'routing paths, including straight to a person' },
  { n: String(PROJECTS.filter((p) => p.caseStudy).length), label: 'builds with a full write-up: architecture, decisions, demo' },
]

export default function Home() {
  const [lead, ...rest] = PROJECTS
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <FlowField tone="light" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 30%, #000 62%)', maskImage: 'linear-gradient(to right, transparent 30%, #000 62%)' }} />
        <div className="wrap relative pb-14 pt-12 md:pt-16 lg:pb-20 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              {SITE.eyebrow && (
                <p className="label rise-in inline-flex items-center gap-2.5 rounded-full border border-line bg-paper-light px-3.5 py-1.5 text-soft">
                  <span className="ping h-2 w-2 rounded-full bg-lime-deep" />
                  {SITE.eyebrow}
                </p>
              )}
              <h1 className="display rise-in mt-7 text-[clamp(2.5rem,4.6vw,4rem)]" style={{ animationDelay: '60ms' }}>
                Answer customers in seconds. <span className="hl">Follow up every lead.</span>
              </h1>
              <p className="rise-in lede mt-7 max-w-[44ch]" style={{ animationDelay: '140ms' }}>
                Klivra builds AI assistants, document search and workflow automations for businesses that answer the same questions every day. They reply on WhatsApp and your website, work from your own data, and hand over to a person when they should.
              </p>
              <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '220ms' }}>
                <Link to="/contact" className="btn btn-primary">
                  Start a project <ArrowUpRight size={18} strokeWidth={2} />
                </Link>
                <Link to="/work" className="btn btn-ghost">
                  See the work <ArrowRight size={18} strokeWidth={2} />
                </Link>
              </div>
              <p className="rise-in mt-6 text-[0.9rem] text-mute" style={{ animationDelay: '280ms' }}>
                {TRUST.map((t) => t.title).join(' · ')}
              </p>
            </div>
            <div className="rise-in lg:col-span-6 xl:-mr-14" style={{ animationDelay: '200ms' }}>
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Evidence */}
      <section className="border-b border-line bg-paper-light" aria-label="Evidence from our builds">
        <div className="wrap grid gap-y-8 py-10 md:grid-cols-12 md:py-12">
          <dl className="grid gap-y-8 sm:grid-cols-3 md:col-span-8 md:pr-10">
            {STATS.map(({ n, label }) => (
              <div key={label} className="sm:border-l sm:border-line sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
                <dt className="display text-[3rem] leading-none text-pine">{n}</dt>
                <dd className="mt-3 max-w-[24ch] text-[0.92rem] leading-snug text-mute">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="border-line md:col-span-4 md:border-l md:pl-8">
            <p className="label text-mute">Built with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {TOOLBOX.flatMap((g) => g.items).map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="py-20 md:py-28" aria-labelledby="services-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">Services</p>
            <div className="md:col-span-9">
              <h2 id="services-title" className="display h-section max-w-[18ch]">Repetitive work, handed to software.</h2>
              <p className="lede mt-6 max-w-[56ch]">Customers ask the same questions all day. Leads go cold without a follow-up. Answers sit buried in documents. We build the systems that take that work off your team.</p>
            </div>
          </Reveal>

          <div className="mt-14 border-b border-line">
            <div className="hidden grid-cols-12 gap-x-8 border-t border-line pb-3 pt-4 md:grid">
              <span className="label col-span-4 col-start-2 text-mute">Service</span>
              <span className="label col-span-3 text-mute">The problem</span>
              <span className="label col-span-3 text-mute">What we build</span>
            </div>
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 60}>
                <Link
                  to={`/services#${s.id}`}
                  className="group grid grid-cols-12 gap-x-8 gap-y-5 border-t border-line py-8 transition-colors hover:bg-paper-light md:py-10"
                >
                  <span className="label col-span-12 text-mute md:col-span-1 md:pt-2">{s.n}</span>
                  <div className="col-span-12 md:col-span-4">
                    <h3 className="text-[1.5rem] leading-[1.15] tracking-[-0.025em] md:text-[1.7rem]">{s.title}</h3>
                    <p className="mt-3 max-w-[34ch] text-[0.98rem] text-soft">{s.headline}</p>
                  </div>
                  <p className="col-span-12 text-[0.97rem] text-soft md:col-span-3">{s.intro[0]}</p>
                  <ul className="col-span-12 space-y-2 text-[0.95rem] md:col-span-3">
                    {s.points.slice(0, 4).map((pt) => (
                      <li key={pt} className="flex gap-3"><span className="tick" aria-hidden="true" />{pt}</li>
                    ))}
                  </ul>
                  <span className="col-span-12 flex items-start justify-end md:col-span-1">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors group-hover:border-lime group-hover:bg-lime">
                      <ArrowUpRight size={18} strokeWidth={1.75} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Work (forest) */}
      <section className="on-dark relative overflow-hidden bg-pine py-20 text-paper md:py-28" aria-labelledby="work-title">
        <FlowField tone="dark" style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent 38%)', maskImage: 'linear-gradient(to bottom, #000, transparent 38%)' }} />
        <div className="wrap relative">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="label text-paper/60">Selected work</p>
              <h2 id="work-title" className="display h-section mt-5 max-w-[16ch]">Things we have built.</h2>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] text-paper/75">Each has its own page showing how it works, what it can do and what we decided along the way.</p>
            </div>
            <Link to="/work" className="btn btn-ghost shrink-0 self-start md:self-auto">
              View all work <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </Reveal>

          <div className="mt-14 [&_.text-soft]:text-paper/75">
            <ProjectCard project={lead} variant="feature" />
            <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-paper/15 pt-16 md:grid-cols-3">
              {rest.map((p, i) => <ProjectCard key={p.slug} project={p} delay={i * 80} />)}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section className="py-20 md:py-28" aria-labelledby="process-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">How we work</p>
            <div className="md:col-span-9">
              <h2 id="process-title" className="display h-section max-w-[20ch]">We start with the problem, not the technology.</h2>
              <p className="lede mt-6 max-w-[58ch]">Sometimes the answer is an AI assistant. Sometimes it is a simple workflow, or a spreadsheet that updates itself. We would rather tell you that than sell you the wrong thing.</p>
            </div>
          </Reveal>

          <ol className="steps-line mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 70} className="relative">
                <span className="relative z-10 flex h-[1.9rem] w-[1.9rem] items-center justify-center rounded-full border border-pine bg-paper font-mono text-[0.7rem] font-medium text-pine" aria-hidden="true">{s.n}</span>
                <h3 className="mt-6 text-[1.35rem] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[0.98rem] font-medium">{s.lead}</p>
                <p className="mt-2 text-[0.93rem] text-mute">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-14 max-w-[64ch] border-t border-line pt-6 text-[0.95rem] text-mute">
            {PROCESS_NOTE} <Link to="/studio" className="link-u font-medium text-ink">How we build</Link>
          </p>
        </div>
      </section>

      {/* 6. Use cases */}
      <section className="border-y border-line bg-paper-deep py-20 md:py-28" aria-labelledby="who-title">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <p className="label text-mute">Use cases</p>
              <h2 id="who-title" className="display h-section mt-5">Where it pays off first.</h2>
              <p className="mt-6 max-w-[38ch] text-soft">Mostly businesses that take bookings, orders or enquiries and end up answering the same questions all day.</p>
            </div>
          </Reveal>
          <ul className="md:col-span-8">
            {AUDIENCES.map((a, i) => (
              <Reveal as="li" key={a.who} delay={i * 50} className="border-t border-line first:border-t-0 md:first:border-t">
                <Link to={a.to} className="group grid gap-3 py-7 md:grid-cols-[13rem_1fr_auto] md:gap-8">
                  <h3 className="text-[1.2rem] tracking-[-0.02em]">{a.who}</h3>
                  <div>
                    <p className="text-soft">{a.what}</p>
                    <p className="mt-3 text-[0.92rem]"><span className="label text-mute">Start with </span><span className="font-medium">{a.start}</span></p>
                  </div>
                  <ArrowUpRight className="hidden self-start text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink md:block" size={22} strokeWidth={1.5} />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. FAQ */}
      <Faq items={FAQ_STUDIO} label="FAQ" title="Things people ask before they start." id="home-faq-title" tone="border-t-0" />
    </>
  )
}
