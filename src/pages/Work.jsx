import PageHeader from '../components/PageHeader.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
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
        </div>
      </section>
    </>
  )
}
