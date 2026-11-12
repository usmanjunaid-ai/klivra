import { PROJECTS } from './projects.js'

// Plain JS (no JSX) so scripts/prerender.mjs can import it at build time.
export const SITE = {
  name: 'Klivra Studio',
  // TODO: after you deploy, set your real domain with no trailing slash, e.g. 'https://klivra.studio'.
  // `npm run build` then writes canonical tags, absolute social-image URLs and sitemap.xml for you.
  url: '',
  // TODO: replace with your real WhatsApp number, country code first, digits only (e.g. 923001234567).
  whatsapp: '923353800214',
  // Optional: add an email address and it shows up on the Contact page and in the footer.
  email: 'usman.junaid.dev@gmail.com',
  city: 'Karachi',
  // Small eyebrow chip in the hero. Set to '' to hide it.
  eyebrow: 'Independent digital studio · Karachi, Pakistan',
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
    title: 'Klivra Studio | Web Design, AI Agents & Business Automation',
    description:
      'Klivra Studio designs modern business websites and builds custom AI agents, customer support systems and workflow automations. Based in Karachi, working worldwide.',
  },
  '/services': {
    title: 'Services | Klivra Studio',
    description:
      'Websites and digital experiences, AI customer support, AI knowledge systems and business automation, built around your goals by Klivra Studio in Karachi.',
  },
  '/work': {
    title: 'Selected work | Klivra Studio',
    description:
      'A look at what we create: the Splendid Beauty Salon demo, the Aurelle website concept, the Karachi Grill House AI concierge, a knowledge assistant and customer support automation.',
  },
  '/studio': {
    title: 'Studio | Klivra Studio',
    description:
      'An independent digital studio in Karachi. Good work starts with understanding the problem: we understand, create and deliver, for ambitious businesses worldwide.',
  },
  '/pricing': {
    title: 'Pricing | Klivra Studio',
    description:
      'The right solution, a clear investment, no guesswork. We define the scope, outline the deliverables and agree the investment before development begins.',
  },
  '/contact': {
    title: 'Contact | Klivra Studio',
    description:
      "Tell us about your project. We'll recommend the right approach, define what's included and provide a fixed quote before development begins.",
  },
}

export const ALL_PATHS = [...Object.keys(PAGES), ...PROJECTS.map((p) => `/work/${p.slug}`)]

export function metaFor(path) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
  if (PAGES[clean]) return PAGES[clean]
  const m = clean.match(/^\/work\/([^/]+)$/)
  const project = m && PROJECTS.find((p) => p.slug === m[1])
  if (project) return { title: `${project.title} | Klivra Studio`, description: `${project.headline} ${project.description}` }
  return { title: 'Page not found | Klivra Studio', description: PAGES['/'].description }
}
