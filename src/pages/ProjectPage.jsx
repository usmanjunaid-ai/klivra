<<<<<<< HEAD
=======
import { useEffect, useState } from 'react'
>>>>>>> 4901a0e (Initial commit)
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import NotFound from './NotFound.jsx'
import Reveal from '../components/Reveal.jsx'
<<<<<<< HEAD
import { PREVIEWS } from '../components/previews/index.jsx'
import { PROJECTS } from '../lib/projects.js'

=======
import CoverImage from '../components/CoverImage.jsx'
import FlowStages from '../components/FlowStages.jsx'
import ProofMedia from '../components/ProofMedia.jsx'
import { PREVIEWS } from '../components/previews/index.jsx'
import { PROJECTS } from '../lib/projects.js'

// Only shows the demo button when the demo is actually deployed, so a visitor never lands on a 404.
function LiveButton({ href, className, children }) {
  const [ok, setOk] = useState(!href.startsWith('/'))
  useEffect(() => {
    if (!href.startsWith('/')) return
    let live = true
    fetch(href, { method: 'HEAD' }).then((r) => live && setOk(r.ok)).catch(() => {})
    return () => { live = false }
  }, [href])
  if (!ok) return null
  return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
}

// One numbered block of the long-form case study: mono label on the left, content on the right.
function CaseSection({ n, label, className = '', children }) {
  return (
    <section className={`border-b border-line py-14 md:py-20 ${className}`}>
      <div className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-3">
          <p className="label text-mute md:sticky md:top-28">{n} / {label}</p>
        </Reveal>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  )
}

>>>>>>> 4901a0e (Initial commit)
export default function ProjectPage() {
  const { slug } = useParams()
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const project = PROJECTS[i]
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const { full: Full, height } = PREVIEWS[project.preview]
<<<<<<< HEAD

  return (
    <>
      <header className="border-b border-ink/20">
=======
  const cs = project.caseStudy

  // Case-study sections that have content, numbered in order.
  const sections = []
  if (cs) {
    if (cs.problem) sections.push('problem')
    if (cs.stages?.length) sections.push('architecture')
    if (cs.howItWorks?.length) sections.push('how')
    if (project.demoVideo || cs.media?.length) sections.push('action')
    if (cs.decisions?.length) sections.push('decisions')
    if (cs.stackGroups?.length) sections.push('stack')
  }
  const num = (key) => String(sections.indexOf(key) + 1).padStart(2, '0')

  return (
    <>
      <header className="border-b border-line">
>>>>>>> 4901a0e (Initial commit)
        <div className="wrap pb-12 pt-10 md:pb-16 md:pt-14">
          <Link to="/work" className="label inline-flex items-center gap-2 text-mute hover:text-ink">
            <ArrowLeft size={14} strokeWidth={2} /> All work
          </Link>
          <p className="label rise-in mt-10 text-mute">Project {project.n} / {project.kind}</p>
          <h1 className="display rise-in mt-5 max-w-5xl text-[clamp(2.4rem,6vw,5rem)]" style={{ animationDelay: '60ms' }}>
            {project.title}
          </h1>
          <p className="rise-in mt-6 max-w-[36ch] text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-[1.2]" style={{ animationDelay: '120ms' }}>{project.headline}</p>
<<<<<<< HEAD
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
=======

          {cs && (project.liveUrl || project.repoUrl) && (
            <div className="rise-in mt-9" style={{ animationDelay: '180ms' }}>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {project.liveUrl && (
                  <LiveButton href={project.liveUrl} className="btn btn-primary">
                    Open live demo <ArrowUpRight size={18} strokeWidth={2} />
                  </LiveButton>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    View source on GitHub <ArrowUpRight size={18} strokeWidth={2} />
                  </a>
                )}
              </div>
              
            </div>
          )}
        </div>
      </header>

      <section className="border-b border-line bg-paper-deep py-14 md:py-20">
        <div className="wrap">
          <div className="frame mx-auto w-full max-w-[1040px]">
            <div className="chrome" aria-hidden="true"><i /><i /><i /><span>{project.title}</span></div>
            <div className="bg-white" style={project.cover ? { minHeight: 240 } : { height }}>
              <CoverImage src={project.cover} alt={`${project.title} screenshot`} fallback={<div style={{ height }}><Full /></div>} className="!h-auto !object-contain" />
            </div>
          </div>
          <p className="label mx-auto mt-8 max-w-[70ch] text-center text-mute">{project.note}</p>
        </div>
      </section>

      <section className={cs ? 'border-b border-line py-16 md:py-24' : 'py-16 md:py-24'}>
>>>>>>> 4901a0e (Initial commit)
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
<<<<<<< HEAD
                  <Check size={18} strokeWidth={2.5} className="mt-[3px] shrink-0" />
=======
                  <span className="tick" aria-hidden="true" />
>>>>>>> 4901a0e (Initial commit)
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
<<<<<<< HEAD
                    <li key={s} className="label rounded-full border border-ink/40 px-2.5 py-1">{s}</li>
=======
                    <li key={s} className="label rounded-full border border-line px-2.5 py-1">{s}</li>
>>>>>>> 4901a0e (Initial commit)
                  ))}
                </ul>
              </>
            )}
            <Link to="/contact" className="btn btn-ghost">
              Start a project like this <ArrowUpRight size={18} strokeWidth={2} />
            </Link>
<<<<<<< HEAD
            {project.liveUrl && (
=======
            {!cs && project.liveUrl && (
>>>>>>> 4901a0e (Initial commit)
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary mt-4">
                Open live demo <ArrowUpRight size={18} strokeWidth={2} />
              </a>
            )}
          </div>
        </Reveal>
      </section>

<<<<<<< HEAD
      <section className="border-t border-ink/20">
        <Link to={`/work/${next.slug}`} className="group block">
=======
      {cs && (
        <>
          {cs.problem && (
            <CaseSection n={num('problem')} label="The problem">
              <Reveal>
                <p className="max-w-[34ch] text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em]">{cs.problem}</p>
              </Reveal>
            </CaseSection>
          )}

          {cs.stages?.length > 0 && (
            <CaseSection n={num('architecture')} label="Architecture">
              <FlowStages stages={cs.stages} note={cs.stagesNote} />
            </CaseSection>
          )}

          {cs.howItWorks?.length > 0 && (
            <CaseSection n={num('how')} label="How it works">
              <ol className="border-b border-line">
                {cs.howItWorks.map((step, k) => (
                  <Reveal as="li" key={k} delay={(k % 3) * 60} className="grid grid-cols-12 gap-x-4 border-t border-line py-5 first:border-t-0 first:pt-0">
                    <span className="label col-span-2 pt-1 text-mute md:col-span-1">{String(k + 1).padStart(2, '0')}</span>
                    <p className="col-span-10 max-w-[68ch] text-[1.02rem] text-soft md:col-span-11">{step}</p>
                  </Reveal>
                ))}
              </ol>
            </CaseSection>
          )}

          {(project.demoVideo || cs.media?.length > 0) && (
            <ProofMedia
              video={project.demoVideo}
              media={cs.media}
              section={(c) => <CaseSection n={num('action')} label="In action">{c}</CaseSection>}
            />
          )}

          {cs.decisions?.length > 0 && (
            <CaseSection n={num('decisions')} label="Key decisions">
              <ul className="space-y-6">
                {cs.decisions.map((d, k) => (
                  <Reveal as="li" key={k} delay={(k % 3) * 60} variant="right" className="border-l-2 border-pine pl-5 text-[1.05rem]">
                    {d}
                  </Reveal>
                ))}
              </ul>
            </CaseSection>
          )}

          {cs.stackGroups?.length > 0 && (
            <CaseSection n={num('stack')} label="Stack">
              <dl className="border-b border-line">
                {cs.stackGroups.map(({ group, items }, k) => (
                  <Reveal key={group} delay={k * 50} className="grid gap-3 border-t border-line py-4 first:border-t-0 first:pt-0 md:grid-cols-[10rem_1fr] md:gap-6">
                    <dt className="label pt-1.5 text-mute">{group}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {items.map((t) => (
                          <li key={t} className="label rounded-full border border-line px-2.5 py-1">{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </CaseSection>
          )}

          {cs.result && (
            <section className="on-dark bg-pine py-16 text-paper md:py-24">
              <div className="wrap grid gap-8 md:grid-cols-12 md:gap-10">
                <Reveal className="md:col-span-3">
                  <p className="label text-paper/60">Result</p>
                </Reveal>
                <Reveal className="md:col-span-9" delay={80}>
                  <p className="max-w-[36ch] text-[clamp(1.4rem,2.8vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.02em]">{cs.result}</p>
                </Reveal>
              </div>
            </section>
          )}
        </>
      )}

      <section className="border-t border-line">
        <Link to={next.href || `/work/${next.slug}`} className="group block">
>>>>>>> 4901a0e (Initial commit)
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
