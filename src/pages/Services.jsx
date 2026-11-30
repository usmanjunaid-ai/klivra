import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import ServiceVisual from '../components/ServiceVisual.jsx'
import { SERVICES } from '../lib/content.js'
import { PROJECTS } from '../lib/projects.js'

export default function Services() {
  return (
    <>
      <PageHeader
        label="Services"
        title={<>Software for the work your team <span className="hl">repeats.</span></>}
        intro="Assistants that answer, search that cites its sources and workflows that follow up."
      >
        <p className="rise-in mt-8 max-w-[62ch] text-[1.1rem] text-soft" style={{ animationDelay: '220ms' }}>
          We start with the problem, then build the assistant, search system or automation that solves it.
        </p>
      </PageHeader>

      {SERVICES.map((s) => {
        const project = PROJECTS.find((p) => p.slug === s.project)
        return (
          <section key={s.id} id={s.id} className="border-b border-line py-16 md:py-24">
            <div className="wrap grid gap-10 md:grid-cols-12 md:gap-10">
              <Reveal className="md:col-span-5">
                <div className="md:sticky md:top-28">
                  <p className="display text-[4.5rem] leading-[0.85] text-ink/20">{s.n}</p>
                  <h2 className="display mt-6 text-[clamp(2rem,3.8vw,3.1rem)]">{s.title}</h2>
                </div>
              </Reveal>

              <Reveal className="md:col-span-7" delay={80}>
                <p className="max-w-[26ch] text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.12] tracking-[-0.02em]">{s.headline}</p>
                <div className="mt-6 max-w-[56ch] space-y-3 text-[1.05rem] text-soft">
                  {s.intro.map((t) => <p key={t}>{t}</p>)}
                </div>

                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                  <div>
                    <p className="label text-mute">What we build</p>
                    <ul className="mt-4 space-y-3">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-[0.98rem]">
                          <span className="tick" aria-hidden="true" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label text-mute">Example</p>
                    <div className="mt-4"><ServiceVisual kind={s.visual} /></div>
                    <p className="label mt-6 text-mute">Built with</p>
                    <p className="mt-3 flex flex-wrap gap-2">
                      {s.stack.map((t) => (
                        <span key={t} className="label rounded-full border border-line px-2.5 py-1">{t}</span>
                      ))}
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                  <Link to={`/contact?service=${encodeURIComponent(s.contactService)}`} className="btn btn-primary">
                    {s.cta} <ArrowUpRight size={18} strokeWidth={2} />
                  </Link>
                  {project && (
                    <Link to={`/work/${project.slug}`} className="link-u inline-flex items-center gap-2 font-semibold">
                      See it in action: {project.title} <ArrowRight size={18} strokeWidth={2} />
                    </Link>
                  )}
                </div>
              </Reveal>
            </div>
          </section>
        )
      })}
    </>
  )
}
