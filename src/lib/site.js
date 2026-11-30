import { PROJECTS } from './projects.js'
import { DIRECT } from './directContent.js'

// Plain JS (no JSX) so scripts/prerender.mjs can import it at build time.
export const SITE = {
  name: 'Klivra Studio',
  // TODO: after you deploy, set your real domain with no trailing slash, e.g. 'https://klivra.studio'.
  // `npm run build` then writes canonical tags, absolute social-image URLs and sitemap.xml for you.
  url: 'https://klivra.co',
  // TODO: replace with your real WhatsApp number, country code first, digits only (e.g. 923001234567).
  whatsapp: '923353800214',
  // Optional: add an email address and it shows up on the Contact page and in the footer.
  email: 'usman.junaid.dev@gmail.com',
  city: 'Karachi',
  // Small eyebrow chip in the hero. Set to '' to hide it.
  eyebrow: 'AI automation studio · Karachi, Pakistan',
  // Fill these in to show a "Who builds it" section on the Studio page. Nothing shows while name is empty.
  // photo: a file in /public, e.g. '/images/me.jpg'.
  founder: { name: '', role: '', photo: '', bio: '' },
}

export const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Studio', to: '/studio' },
  { label: 'Pricing', to: '/pricing' },
]

// TODO: replace '#' with your real profile URLs. Entries with '#' are hidden until you do.
export const SOCIALS = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export const whatsappLink = (text = '') =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

const PAGES = {
  '/': {
    title: 'Klivra Studio | AI Automation Agency in Karachi',
    description:
      'Klivra Studio builds custom AI assistants, knowledge systems and workflow automations for business. An AI automation agency based in Karachi, working worldwide.',
  },
  '/services': {
    title: 'Services | Klivra Studio',
    description:
      'AI customer support, AI knowledge systems and business automation, built around your goals by Klivra Studio in Karachi.',
  },
  '/work': {
    title: 'Selected work | Klivra Studio',
    description:
      'A look at what we create: a 13-agent customer support system, an AI outbound sales system, an enterprise RAG agent and the Direct Order Agent for restaurants.',
  },
  '/studio': {
    title: 'Studio | Klivra Studio',
    description:
      'Klivra is an AI automation agency in Karachi. We build assistants, knowledge systems and workflows with guardrails, verification and a human on the gate, for businesses worldwide.',
  },
  '/pricing': {
    title: 'Pricing | Klivra Studio',
    description:
      'The right solution, a clear investment, no guesswork. We define the scope, outline the deliverables and agree the investment before development begins.',
  },
  '/direct': { title: DIRECT.meta.title, description: DIRECT.meta.description },
  '/direct/demo': { title: DIRECT.liveDemo.meta.title, description: DIRECT.liveDemo.meta.description },
  '/contact': {
    title: 'Contact | Klivra Studio',
    description:
      "Tell us about your project. We'll recommend the right approach, define what's included and provide a fixed quote before development begins.",
  },
}

export const ALL_PATHS = [...Object.keys(PAGES), ...PROJECTS.filter((p) => !p.href).map((p) => `/work/${p.slug}`)]

export function metaFor(path) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
  if (PAGES[clean]) return PAGES[clean]
  const m = clean.match(/^\/work\/([^/]+)$/)
  const project = m && PROJECTS.find((p) => p.slug === m[1])
  if (project) return { title: `${project.title} | Klivra Studio`, description: `${project.headline} ${project.description}` }
  return { title: 'Page not found | Klivra Studio', description: PAGES['/'].description }
}
