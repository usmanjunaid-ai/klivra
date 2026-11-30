import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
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
      </Link>
    </Reveal>
  )
}
