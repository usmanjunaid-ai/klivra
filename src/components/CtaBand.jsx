import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import Marquee from './Marquee.jsx'
import { whatsappLink } from '../lib/site.js'

// Closing band shown above the footer on every page except Contact.
const DEFAULT_COPY = {
  eyebrow: 'Something in mind?',
  title: "Let's make your next move a smarter one.",
  body: [
    'A better website. A more responsive customer experience. A business that spends less time on repetitive work.',
    "Whatever you're looking to improve, let's explore what we can build together.",
  ],
  primary: 'Tell us about your project',
  micro: 'No complicated sales process. Just a conversation about your business and what comes next.',
}

// The pricing page closes with its own wording.
const PRICING_COPY = {
  eyebrow: 'Ready when you are',
  title: "Let's build something worth investing in.",
  body: [
    'A website that brings in more enquiries. An AI assistant that improves customer experiences. A custom system that makes your operations run better.',
    "Whatever your next step looks like, let's give it a clear direction.",
  ],
  primary: 'Start a project',
  micro: "Tell us your idea. We'll take it from there.",
}

export default function CtaBand() {
  const { pathname } = useLocation()
  const copy = pathname.replace(/\/$/, '') === '/pricing' ? PRICING_COPY : DEFAULT_COPY
  return (
    <section className="relative overflow-hidden bg-lime" aria-labelledby="cta-title">
      <Marquee
        items={['Websites', 'AI customer support', 'Knowledge systems', 'Business automation']}
        duration={32}
        className="border-b border-ink/25 bg-ink py-3 text-paper"
        itemClassName="label"
      />
      <span aria-hidden="true" className="pointer-events-none absolute -right-28 top-1/2 h-[30rem] w-[30rem] -translate-y-[40%] rounded-full border-[1.5px] border-ink/25" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-8 top-1/2 h-[16rem] w-[16rem] -translate-y-[10%] rounded-full bg-lime-deep/50" />
      <div className="wrap relative py-20 md:py-28">
        <p className="label">{copy.eyebrow}</p>
        <h2 id="cta-title" className="display mt-5 max-w-4xl text-[clamp(2.4rem,6vw,5rem)]">
          {copy.title}
        </h2>
        <div className="mt-8 max-w-[56ch] space-y-3 text-[1.15rem]">
          {copy.body.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn btn-ink">
            {copy.primary} <ArrowUpRight size={18} strokeWidth={2} />
          </Link>
          <a
            href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <MessageCircle size={18} strokeWidth={2} /> Chat with us on WhatsApp
          </a>
        </div>
        <p className="mt-6 text-[0.95rem] italic text-ink/75">{copy.micro}</p>
      </div>
    </section>
  )
}
