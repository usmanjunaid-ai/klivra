import PageHeader from '../components/PageHeader.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
<<<<<<< HEAD
import { PROJECTS } from '../lib/projects.js'

export default function Work() {
  return (
    <>
      <PageHeader
        label="Selected work"
        title={<>Ideas are good. <span className="hl">Working solutions are better.</span></>}
        intro="A look at websites, intelligent assistants and business systems designed to solve practical problems."
      />
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-x-10 gap-y-16 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} delay={(i % 2) * 100} className={i % 2 ? 'md:mt-24' : ''} />
          ))}
=======
import Reveal from '../components/Reveal.jsx'
import { PROJECTS } from '../lib/projects.js'

export default function Work() {
  const [lead, ...rest] = PROJECTS
  return (
    <>
      <PageHeader
        label="Work"
        title={<>Ideas are good. <span className="hl">Working solutions are better.</span></>}
        intro="AI assistants, automations and business systems, each with a full write-up and a demo you can open."
      />
      <section className="py-16 md:py-24">
        <div className="wrap">
          <ProjectCard project={lead} variant="feature" />
          <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-line pt-16 md:grid-cols-3">
            {rest.map((p, i) => (
              <ProjectCard key={p.slug} project={p} delay={i * 80} />
            ))}
          </div>
          <Reveal className="mt-20 max-w-[62ch] text-[0.95rem] text-mute">
            Projects marked "Independent build" were designed and built by Klivra to prove the approach, and run on seeded sample data rather than a client's records.
          </Reveal>
>>>>>>> 4901a0e (Initial commit)
        </div>
      </section>
    </>
  )
}
