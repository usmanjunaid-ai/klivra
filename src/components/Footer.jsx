import { Link } from 'react-router-dom'
import { Github, Linkedin, MessageCircle } from 'lucide-react'
import KMark from './KMark.jsx'
import { SITE, SOCIALS, whatsappLink } from '../lib/site.js'
import { SERVICES } from '../lib/content.js'

const EXPLORE = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Studio', to: '/studio' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

const BUILD = [...SERVICES.map((s) => ({ label: s.title, to: `/services#${s.id}` })), { label: 'Direct Order Agent', to: '/direct' }]

const ICONS = { GitHub: Github, LinkedIn: Linkedin }
const linkCls = '[overflow-wrap:anywhere] link-grow text-paper/85 transition-colors hover:text-lime'

export default function Footer() {
  const socials = SOCIALS.filter((s) => s.href && s.href !== '#')
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 md:py-20">
        <div className="lg:col-span-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Klivra Studio, home">
            <KMark size={34} />
            <span className="font-display text-xl font-semibold tracking-[-0.03em]">Klivra Studio</span>
          </Link>
          <p className="mt-6 max-w-[34ch] text-paper/70">AI assistants and automation for business. Made in Karachi, working worldwide.</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="label text-paper/55">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {EXPLORE.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="What we build" className="lg:col-span-3">
          <p className="label text-paper/55">What we build</p>
          <ul className="mt-4 space-y-2.5">
            {BUILD.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label text-paper/55">Get in touch</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-2`}>
                <MessageCircle size={16} /> WhatsApp
              </a>
            </li>
            {SITE.email && <li><a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a></li>}
            {socials.map(({ label, href }) => {
              const Icon = ICONS[label]
              return (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-2`}>
                    {Icon && <Icon size={16} />} {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/12">
        <div className="wrap flex flex-col gap-2 py-6 text-[0.8125rem] text-paper/60 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Klivra Studio. All rights reserved.</p>
          <p>{SITE.city}, Pakistan</p>
        </div>
      </div>
    </footer>
  )
}
