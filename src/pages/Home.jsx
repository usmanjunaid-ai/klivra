import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import HeroVisual from '../components/HeroVisual.jsx'
import Marquee from '../components/Marquee.jsx'
import Words from '../components/Words.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { SITE } from '../lib/site.js'
import { PROJECTS } from '../lib/projects.js'
import { AUDIENCES, PROCESS, PROCESS_NOTE, SERVICES, TOOLBOX, TRUST } from '../lib/content.js'

const TICKER = TOOLBOX.flatMap((g) => g.items)

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg border-b border-ink/20">
        <div className="wrap pb-14 pt-12 md:pt-16 lg:pb-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              {SITE.eyebrow && (
                <p className="label rise-in inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink px-3.5 py-1.5">
                  <span className="ping h-2 w-2 rounded-full bg-lime ring-1 ring-ink" />
                  {SITE.eyebrow}
                </p>
              )}
              <h1 className="display mt-7 text-[clamp(2.6rem,6vw,5.4rem)]" aria-label="Your next stage of growth starts with better digital.">
                <span className="block"><Words text="Digital solutions" /></span>
                <span className="block">
                  <Words text="for" start={5} />
                  <span className="hl"><Words text="what's next." start={7} /></span>
                </span>
              </h1>
              <div className="rise-in mt-8 max-w-[54ch] space-y-4 text-[1.2rem] text-soft" style={{ animationDelay: '600ms' }}>
                <p>We design websites that turn visitors into customers and build intelligent AI systems that take repetitive work off your hands.</p>
                <p>From your first online presence to custom business automation, we make technology work harder for your business.</p>
              </div>
              <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '750ms' }}>
                <Link to="/contact" className="btn btn-primary">
                  Let's talk about your project <ArrowUpRight size={18} strokeWidth={2} />
                </Link>
                <Link to="/work" className="btn btn-ghost">
                  See what we build <ArrowRight size={18} strokeWidth={2} />
                </Link>
              </div>
              <p className="rise-in mt-6 text-[0.95rem] text-mute" style={{ animationDelay: '900ms' }}>
                Designed with purpose. Built to perform. Made to matter.
              </p>
            </div>
            <div className="rise-in lg:col-span-5" style={{ animationDelay: '300ms' }}>
              <HeroVisual />
            </div>
          </div>
        </div>

        <div className="wrap">
        <dl className="grid border-t border-ink/20 md:grid-cols-3">
          {TRUST.map(({ title: k, body: v }, i) => (
            <Reveal key={k} delay={i * 110} className={`py-6 md:px-6 md:first:pl-0 ${i > 0 ? 'border-t border-ink/20 md:border-l md:border-t-0' : ''}`}>
              <span className="badge mb-3" aria-hidden="true"><Check size={16} strokeWidth={2.75} /></span>
              <dt className="display text-[1.35rem] leading-tight">{k}</dt>
              <dd className="mt-1 text-[0.95rem] text-mute">{v}</dd>
            </Reveal>
          ))}
        </dl>
        </div>
      </section>

      {/* Toolbox ticker */}
      <Marquee
        items={TICKER}
        duration={45}
        className="border-b border-ink bg-ink py-4 text-paper"
        itemClassName="display text-[1.35rem] md:text-[1.6rem]"
        separator="✦"
      />

      {/* Services */}
      <section className="py-20 md:py-28" aria-labelledby="services-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-mute md:col-span-3">01 / What we do</p>
            <div className="md:col-span-9">
              <h2 id="services-title" className="display h-section">We build the digital tools behind better businesses.</h2>
              <div className="mt-6 max-w-[58ch] space-y-3 text-[1.1rem] text-soft">
                <p>Your website should do more than exist. Your business systems should do more than keep up.</p>
                <p>We bring design, development and AI together to help businesses attract the right customers, deliver better experiences and spend less time on repetitive work.</p>
              </div>
            </div>
          </Reveal>

          <ul className="mt-14 border-b border-ink">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 70} variant="left">
                <Link
                  to={`/services#${s.id}`}
                  className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-t border-ink py-7 transition-colors duration-150 hover:bg-ink hover:text-paper hover:shadow-[-14px_0_0_var(--color-ink),14px_0_0_var(--color-ink)]"
                >
                  <span className="label col-span-2 text-mute group-hover:text-paper/60 md:col-span-1">{s.n}</span>
                  <h3 className="col-span-10 text-[1.55rem] font-extrabold transition-transform duration-300 group-hover:translate-x-3 md:col-span-4 md:text-[1.9rem]">{s.title}</h3>
                  <p className="col-span-12 text-[0.98rem] text-soft group-hover:text-paper/75 md:col-span-5 md:col-start-6">{s.headline}</p>
                  <span className="col-span-12 flex justify-end md:col-span-2">
                    <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime" size={26} strokeWidth={1.75} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section className="border-y border-ink/20 bg-paper-deep py-20 md:py-28" aria-labelledby="work-title">
        <div className="wrap">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="label text-mute">02 / A look at what we create</p>
              <h2 id="work-title" className="display h-section mt-5 max-w-3xl">Ideas are good. Working solutions are better.</h2>
              <p className="mt-5 max-w-[52ch] text-[1.1rem] text-soft">A look at websites, intelligent assistants and business systems designed to solve practical problems.</p>
            </div>
            <Link to="/work" className="btn btn-ghost shrink-0 self-start md:self-auto">
              View all work <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
            <ProjectCard project={PROJECTS[0]} />
            <ProjectCard project={PROJECTS[1]} delay={100} className="md:mt-24" />
            <ProjectCard project={PROJECTS[2]} />
            <ProjectCard project={PROJECTS[3]} delay={100} className="md:mt-24" />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="on-dark pine-glow bg-pine py-20 text-paper md:py-28" aria-labelledby="process-title">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="label text-paper/60 md:col-span-3">03 / How we work</p>
            <h2 id="process-title" className="display h-section md:col-span-9">
              Good work starts with <span className="text-lime">understanding the problem.</span>
            </h2>
          </Reveal>

          <p className="mt-8 max-w-[58ch] text-[1.1rem] text-paper/75">We don't start by throwing technology at your business. We start by understanding what needs to change.</p>

          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 130} className="draw-top pt-6 [--rule:rgba(242,238,229,0.4)]">
                <span className="display block text-[5.5rem] leading-[0.85] text-lime transition-transform duration-500 hover:-translate-y-1 hover:scale-105" aria-hidden="true">{s.n}</span>
                <h3 className="mt-8 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-2 font-semibold text-paper">{s.lead}</p>
                <p className="mt-3 text-[0.98rem] text-paper/75">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-12 max-w-[64ch] border-t border-paper/25 pt-6 text-[0.98rem] text-paper/70">{PROCESS_NOTE}</p>
        </div>
      </section>

      {/* Who it is for */}
      <section className="py-20 md:py-28" aria-labelledby="who-title">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="label text-mute">04 / Who we build for</p>
            <h2 id="who-title" className="display h-section mt-5">Different businesses. One thing in common: room to do better.</h2>
            <p className="mt-6 max-w-[40ch] text-soft">Every business has different customers, challenges and ways of working. We create solutions around those differences.</p>
          </Reveal>
          <ul className="md:col-span-7">
            {AUDIENCES.map((a, i) => (
              <Reveal as="li" key={a.who} delay={i * 60} variant="right" className="border-t border-ink first:border-t-0">
                <Link to={a.to} className="group flex items-start justify-between gap-6 py-6 md:py-7">
                  <div className="grid gap-2 md:grid-cols-[minmax(0,13rem)_1fr] md:gap-8">
                    <h3 className="text-xl font-extrabold transition-transform duration-300 group-hover:translate-x-1.5">{a.who}</h3>
                    <div>
                      <p className="text-soft">{a.what}</p>
                      <p className="mt-3 text-[0.95rem]"><span className="label text-mute">A good starting point:</span> <span className="font-semibold">{a.start}</span></p>
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={22} strokeWidth={1.75} />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
