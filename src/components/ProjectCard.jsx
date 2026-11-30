import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
<<<<<<< HEAD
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
=======
import CoverImage from './CoverImage.jsx'
import { PREVIEWS } from './previews/index.jsx'

// A project teaser: framed product image, then title, one-line promise and stack.
// variant="feature" lays the image beside the text for the lead project.
export default function ProjectCard({ project, delay = 0, className = '', variant = 'card' }) {
  const Thumb = PREVIEWS[project.preview].thumb
  const to = project.href || `/work/${project.slug}`
  const feature = variant === 'feature'
  const tags = project.stack.length ? project.stack : [project.kind]

  const image = (
    <div className={`frame bg-white ${feature ? 'aspect-[1918/922]' : 'aspect-[16/10]'} transition-shadow duration-300 group-hover:shadow-[0_24px_50px_-22px_rgba(16,22,19,0.5)]`}>
      <CoverImage src={project.cover} alt={`${project.title} screenshot`} fallback={<Thumb />} className="!object-left-top" />
    </div>
  )

  return (
    <Reveal as="article" delay={delay} className={`min-w-0 ${className}`}>
      <Link to={to} className={`group grid gap-6 ${feature ? 'lg:grid-cols-12 lg:items-center lg:gap-10' : ''}`} aria-label={`${project.title}: view project`}>
        <div className={feature ? 'lg:col-span-7 lg:order-2' : ''}>{image}</div>
        <div className={feature ? 'lg:col-span-5 lg:order-1' : ''}>
          <p className="label text-mute group-[.on-dark]:text-paper/60">{project.n} / {project.kind}</p>
          <h3 className={`mt-3 font-semibold tracking-[-0.03em] ${feature ? 'text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05]' : 'text-[1.5rem] leading-[1.1]'}`}>{project.title}</h3>
          <p className={`mt-3 text-soft ${feature ? 'max-w-[44ch] text-[1.05rem]' : 'max-w-[40ch] text-[0.97rem]'}`}>{project.headline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {tags.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
          <span className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-medium underline decoration-line decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-lime-deep">
            {project.cta} <ArrowUpRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
>>>>>>> 4901a0e (Initial commit)
      </Link>
    </Reveal>
  )
}
