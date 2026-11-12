import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import Tilt from './Tilt.jsx'
import { PREVIEWS } from './previews/index.jsx'

export default function ProjectCard({ project, delay = 0, className = '' }) {
  const Thumb = PREVIEWS[project.preview].thumb
  return (
    <Reveal as="article" variant="scale" delay={delay} className={className}>
      <Link to={`/work/${project.slug}`} className="group block" aria-label={`${project.title}: view project`}>
        <div
          className="overflow-hidden rounded-[16px] border-[1.5px] border-ink p-6 transition-transform duration-300 group-hover:-translate-y-1 md:p-8"
          style={{ background: project.tint }}
        >
          <Tilt max={4} glare aria-hidden="true">
            <div className="frame pointer-events-none h-[320px] bg-white transition-shadow duration-300 group-hover:shadow-[9px_9px_0_var(--color-ink)]">
              <Thumb />
            </div>
          </Tilt>
        </div>
        <div className="mt-5 flex items-start justify-between gap-5">
          <div>
            <p className="label text-mute">{project.n} / {project.kind}</p>
            <h3 className="mt-2 text-[1.65rem] font-extrabold leading-[1.05] md:text-[1.9rem]">{project.title}</h3>
            <p className="mt-3 max-w-[46ch] text-[0.95rem] text-soft">{project.headline}</p>
            <p className="link-u mt-4 inline-block text-[0.95rem] font-semibold">{project.cta}</p>
          </div>
          <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-lime">
            <ArrowUpRight size={18} strokeWidth={2} />
          </span>
        </div>
        <p className="label mt-4 text-mute">{project.stack.length ? project.stack.join(' / ') : project.kind}</p>
      </Link>
    </Reveal>
  )
}
