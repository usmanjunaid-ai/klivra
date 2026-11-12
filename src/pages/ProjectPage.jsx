import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import NotFound from './NotFound.jsx'
import Reveal from '../components/Reveal.jsx'
import { PREVIEWS } from '../components/previews/index.jsx'
import { PROJECTS } from '../lib/projects.js'

export default function ProjectPage() {
  const { slug } = useParams()
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const project = PROJECTS[i]
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const { full: Full, height } = PREVIEWS[project.preview]

  return (
    <>
      <header className="border-b border-ink/20">
        <div className="wrap pb-12 pt-10 md:pb-16 md:pt-14">
          <Link to="/work" className="label inline-flex items-center gap-2 text-mute hover:text-ink">
            <ArrowLeft size={14} strokeWidth={2} /> All work
          </Link>
          <p className="label rise-in mt-10 text-mute">Project {project.n} / {project.kind}</p>
          <h1 className="display rise-in mt-5 max-w-5xl text-[clamp(2.4rem,6vw,5rem)]" style={{ animationDelay: '60ms' }}>
            {project.title}
          </h1>
          <p className="rise-in mt-6 max-w-[36ch] text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-[1.2]" style={{ animationDelay: '120ms' }}>{project.headline}</p>
        </div>
      </header>

      <section className="border-b border-ink/20 py-14 md:py-20" style={{ background: project.tint }}>
        <div className="wrap">
          <div className="frame mx-auto w-full max-w-[760px] bg-white" style={{ height }}>
            <Full />
          </div>
          <p className="label mx-auto mt-8 max-w-[70ch] text-center text-ink/70">{project.note}</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <Reveal className="wrap grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p className="label text-mute">Overview</p>
            <p className="mt-4 text-[1.15rem]">{project.description}</p>
          </div>
          <div className="md:col-span-4">
            <p className="label text-mute">{project.listLabel}</p>
            <ul className="mt-4 space-y-3 text-[1rem]">
              {project.includes.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <Check size={18} strokeWidth={2.5} className="mt-[3px] shrink-0" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            {project.stack.length > 0 && (
              <>
                <p className="label text-mute">Built with</p>
                <ul className="mt-4 mb-8 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="label rounded-full border border-ink/40 px-2.5 py-1">{s}</li>
                  ))}
                </ul>
              </>
            )}
            <Link to="/contact" className="btn btn-ghost">
              Start a project like this <ArrowUpRight size={18} strokeWidth={2} />
            </Link>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary mt-4">
                Open live demo <ArrowUpRight size={18} strokeWidth={2} />
              </a>
            )}
          </div>
        </Reveal>
      </section>

      <section className="border-t border-ink/20">
        <Link to={`/work/${next.slug}`} className="group block">
          <div className="wrap flex items-center justify-between gap-6 py-12 md:py-16">
            <div>
              <p className="label text-mute">Next project</p>
              <p className="display mt-3 text-[clamp(1.8rem,4vw,3.2rem)] group-hover:underline group-hover:decoration-lime-deep group-hover:decoration-[6px] group-hover:underline-offset-[8px]">{next.title}</p>
            </div>
            <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-2" size={40} strokeWidth={1.5} />
          </div>
        </Link>
      </section>
    </>
  )
}
