import { Link } from 'react-router-dom'
import { Github, Linkedin, MessageCircle } from 'lucide-react'
import KMark from './KMark.jsx'
<<<<<<< HEAD
import Reveal from './Reveal.jsx'
=======
>>>>>>> 4901a0e (Initial commit)
import { SITE, SOCIALS, whatsappLink } from '../lib/site.js'
import { SERVICES } from '../lib/content.js'

const EXPLORE = [
  { label: 'Services', to: '/services' },
<<<<<<< HEAD
  { label: 'Selected Work', to: '/work' },
  { label: 'Our Approach', to: '/studio' },
=======
  { label: 'Work', to: '/work' },
  { label: 'Studio', to: '/studio' },
>>>>>>> 4901a0e (Initial commit)
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

<<<<<<< HEAD
const BUILD = SERVICES.map((s) => ({ label: s.title, to: `/services#${s.id}` }))

const ICONS = { GitHub: Github, LinkedIn: Linkedin }
=======
const BUILD = [...SERVICES.map((s) => ({ label: s.title, to: `/services#${s.id}` })), { label: 'Direct Order Agent', to: '/direct' }]

const ICONS = { GitHub: Github, LinkedIn: Linkedin }
const linkCls = '[overflow-wrap:anywhere] link-grow text-paper/85 transition-colors hover:text-lime'
>>>>>>> 4901a0e (Initial commit)

export default function Footer() {
  const socials = SOCIALS.filter((s) => s.href && s.href !== '#')
  return (
<<<<<<< HEAD
    <footer className="on-dark pine-glow bg-pine text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Klivra Studio, home">
            <KMark size={34} />
            <span className="font-display text-2xl font-extrabold tracking-[-0.03em]">Klivra Studio</span>
          </Link>
          <p className="mt-6 max-w-[36ch] text-paper/70">
            Digital experiences and intelligent systems, thoughtfully built for business.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="label text-paper/55">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {EXPLORE.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-grow text-paper/90 transition-colors hover:text-lime">{l.label}</Link>
              </li>
=======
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
>>>>>>> 4901a0e (Initial commit)
            ))}
          </ul>
        </nav>

<<<<<<< HEAD
        <nav aria-label="What we build" className="md:col-span-3">
          <p className="label text-paper/55">What we build</p>
          <ul className="mt-4 space-y-2.5">
            {BUILD.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-grow text-paper/90 transition-colors hover:text-lime">{l.label}</Link>
              </li>
=======
        <nav aria-label="What we build" className="lg:col-span-3">
          <p className="label text-paper/55">What we build</p>
          <ul className="mt-4 space-y-2.5">
            {BUILD.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
>>>>>>> 4901a0e (Initial commit)
            ))}
          </ul>
        </nav>

<<<<<<< HEAD
        <div className="md:col-span-3">
          <p className="label text-paper/55">Get in touch</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/contact" className="link-grow text-paper/90 transition-colors hover:text-lime">Start a Project</Link>
            </li>
            <li>
              <a href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")} target="_blank" rel="noreferrer" className="link-grow inline-flex items-center gap-2 text-paper/90 transition-colors hover:text-lime">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </li>
            {SITE.email && (
              <li><a href={`mailto:${SITE.email}`} className="link-grow text-paper/90 transition-colors hover:text-lime">{SITE.email}</a></li>
            )}
=======
        <div className="lg:col-span-3">
          <p className="label text-paper/55">Get in touch</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-2`}>
                <MessageCircle size={16} /> WhatsApp
              </a>
            </li>
            {SITE.email && <li><a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a></li>}
>>>>>>> 4901a0e (Initial commit)
            {socials.map(({ label, href }) => {
              const Icon = ICONS[label]
              return (
                <li key={label}>
<<<<<<< HEAD
                  <a href={href} target="_blank" rel="noreferrer" className="link-grow inline-flex items-center gap-2 text-paper/90 transition-colors hover:text-lime">
=======
                  <a href={href} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-2`}>
>>>>>>> 4901a0e (Initial commit)
                    {Icon && <Icon size={16} />} {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

<<<<<<< HEAD
      <Reveal variant="fade" className="wrap overflow-hidden pb-4" aria-hidden="true">
        <p className="wordmark text-center">Klivra</p>
      </Reveal>

      <div className="border-t border-paper/15">
        <div className="wrap flex flex-col gap-2 py-6 text-[0.8125rem] text-paper/60 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Klivra Studio. All rights reserved.</p>
          <p>{SITE.city}, Pakistan · Building worldwide.</p>
=======
      <div className="border-t border-paper/12">
        <div className="wrap flex flex-col gap-2 py-6 text-[0.8125rem] text-paper/60 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Klivra Studio. All rights reserved.</p>
          <p>{SITE.city}, Pakistan</p>
>>>>>>> 4901a0e (Initial commit)
        </div>
      </div>
    </footer>
  )
}
