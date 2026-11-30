import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import FlowField from './FlowField.jsx'
import { SITE, whatsappLink } from '../lib/site.js'

// Closing band shown above the footer on every page except Contact and the Direct pages.
export default function CtaBand() {
  return (
    <section className="on-dark relative overflow-hidden bg-pine text-paper" aria-labelledby="cta-title">
      <FlowField tone="dark" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 20%, #000 65%)', maskImage: 'linear-gradient(to right, transparent 20%, #000 65%)' }} />
      <div className="wrap relative grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-8">
          <p className="label text-paper/60">Start here</p>
          <h2 id="cta-title" className="display mt-5 text-[clamp(2.2rem,5.4vw,4.4rem)]">
            Tell us what is slowing you <span className="hl">down.</span>
          </h2>
          <p className="mt-6 max-w-[54ch] text-[1.1rem] text-paper/75">
            Describe the problem in a few lines. We will tell you whether an AI assistant, an automation or a simpler fix is the right answer, then send a fixed quote before anything is built.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-3 md:col-span-4 md:items-stretch">
          <Link to="/contact" className="btn btn-primary">
            Start a project <ArrowUpRight size={18} strokeWidth={2} />
          </Link>
          <a href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <MessageCircle size={18} strokeWidth={2} /> Chat on WhatsApp
          </a>
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="mt-2 text-center text-[0.95rem] text-paper/70 hover:text-lime md:text-left">{SITE.email}</a>
          )}
        </div>
      </div>
    </section>
  )
}
