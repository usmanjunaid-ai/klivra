// Copy that is shared by several pages. Plain data, edit freely.

export const TRUST = [
  { title: 'Built around your goals', body: 'No unnecessary features. Just what your business needs.' },
  { title: 'A clear process', body: 'Defined scope, transparent pricing and regular updates.' },
  { title: 'Based in Karachi. Built worldwide.', body: 'Working with ambitious businesses beyond borders.' },
]

export const SERVICES = [
  {
    id: 'web',
    n: '01',
    title: 'Websites & digital experiences',
    headline: 'Make a first impression that brings people closer to buying.',
    intro: [
      'A potential customer discovers your business. They visit your website. Within seconds, they decide whether to trust you.',
      'We design and develop websites that communicate your value, showcase what you offer and make taking the next step effortless.',
    ],
    points: [
      'Custom website design and development',
      'Mobile-first responsive experiences',
      'Service and product showcases',
      'WhatsApp enquiries and booking integrations',
      'Contact forms and lead capture',
      'Google Maps and social integrations',
      'On-page SEO foundations and performance optimisation',
    ],
    cta: 'Build my website',
    contactService: 'Website',
    stack: ['React', 'Tailwind CSS', 'Vite'],
    visual: 'web',
    project: 'splendid-beauty-salon',
  },
  {
    id: 'agents',
    n: '02',
    title: 'AI customer support & conversational agents',
    headline: 'Your customers deserve answers. Even when your team is busy.',
    intro: [
      'Stop making customers wait for answers to questions your business already knows how to answer.',
      'We build intelligent assistants that understand your business information, respond to common enquiries and guide customers through useful actions.',
    ],
    points: [
      'WhatsApp AI assistants',
      'Website chat assistants',
      'Product and service enquiry automation',
      'Order and appointment workflows',
      'Customer support and FAQ automation',
      'Human handoff and escalation',
      'CRM and business-tool integrations',
    ],
    cta: 'Build my AI assistant',
    contactService: 'AI assistant',
    stack: ['LangGraph', 'FastAPI'],
    visual: 'chat',
    project: 'karachi-grill-house',
  },
  {
    id: 'knowledge',
    n: '03',
    title: 'AI knowledge systems',
    headline: 'All your business knowledge. Easier to access.',
    intro: [
      "Your important information shouldn't be buried across hundreds of documents, spreadsheets and internal files.",
      'We build knowledge assistants that help your team search business information, retrieve relevant answers and trace responses back to their original sources.',
    ],
    points: [
      'AI-powered document search',
      'Multi-document knowledge assistants',
      'Retrieval-augmented generation (RAG)',
      'Database-connected AI systems',
      'Source-referenced responses',
      'Retrieval and answer evaluation',
      'Internal knowledge management tools',
    ],
    cta: 'Explore knowledge systems',
    contactService: 'Knowledge system',
    stack: ['FastAPI', 'LangGraph', 'ChromaDB', 'MySQL'],
    visual: 'rag',
    project: 'knowledge-assistant',
  },
  {
    id: 'automation',
    n: '04',
    title: 'Business automation & AI workflows',
    headline: 'Give repetitive work to systems. Give people time back.',
    intro: [
      'Manual data entry, repetitive follow-ups and disconnected business tools slow teams down.',
      'We connect your workflows and build intelligent automations that handle routine tasks, move information between systems and keep operations moving.',
    ],
    points: [
      'Automated lead capture and qualification',
      'Follow-up and notification workflows',
      'CRM and database synchronisation',
      'Multi-step AI agents',
      'Business process automation',
      'API integrations',
      'Custom operational workflows',
    ],
    cta: 'Automate my business',
    contactService: 'Business automation',
    stack: ['LangGraph', 'FastAPI', 'MySQL'],
    visual: 'flow',
    project: 'customer-support-automation',
  },
]

export const AUDIENCES = [
  {
    who: 'Beauty, salons & wellness',
    what: 'Give your business an online presence that reflects the quality of your work. Showcase your services, highlight your portfolio and make booking enquiries easier.',
    start: 'Business website + WhatsApp enquiries.',
    to: '/services#web',
  },
  {
    who: 'Restaurants & hospitality',
    what: 'Make it easier for guests to discover your menu, ask questions and place orders. Give your team support with conversational AI and connected workflows.',
    start: 'Restaurant website + AI concierge.',
    to: '/services#agents',
  },
  {
    who: 'Clinics & appointment-based businesses',
    what: 'Help potential customers understand your services, find essential information and submit appointment requests without unnecessary friction.',
    start: 'Professional website + enquiry automation.',
    to: '/services#web',
  },
  {
    who: 'E-commerce & retail',
    what: 'Help customers find product information, get quick answers and navigate common order-related questions.',
    start: 'AI customer support + order workflows.',
    to: '/services#agents',
  },
  {
    who: 'Growing businesses & teams',
    what: 'Bring your business information and repetitive operations into more organised, connected systems.',
    start: 'Knowledge assistants + workflow automation.',
    to: '/services#knowledge',
  },
]

export const PROCESS = [
  {
    n: '01',
    title: 'Understand',
    lead: 'First, we get to know your business.',
    body: "We discuss your goals, current challenges, customers and existing processes. Then we identify what needs to be built and what doesn't.",
  },
  {
    n: '02',
    title: 'Create',
    lead: 'Turn the right idea into a working solution.',
    body: "We plan the experience, design the interface and develop the underlying system. You'll have visibility into progress and opportunities to review the work.",
  },
  {
    n: '03',
    title: 'Deliver',
    lead: 'Ready to become part of your business.',
    body: 'We test, deploy and hand over your solution, explain how everything works and provide the support agreed for your project.',
  },
]

export const PROCESS_NOTE =
  'Small websites can move quickly. More complex AI systems receive a realistic timeline based on their scope, integrations and testing requirements.'

export const TIERS = [
  {
    n: '01',
    name: 'Website development',
    headline: 'Make your online presence work harder.',
    intro:
      'From your first business website to a complete digital experience, we create custom websites that communicate your value, showcase your services and turn visitors into enquiries.',
    items: [
      'Custom UI/UX design and development',
      'Responsive layouts across devices',
      'Custom pages and functionality',
      'WhatsApp and contact integrations',
      'Forms, maps and social integrations',
      'Performance optimisation',
      'Testing and deployment',
    ],
    cta: 'Discuss your website',
    contactService: 'Website',
  },
  {
    n: '02',
    name: 'AI & business automation',
    headline: 'Let technology handle the repetitive.',
    intro:
      'Make customer interactions faster and everyday operations more efficient with AI assistants and automated workflows designed around your business.',
    items: [
      'AI assistant development',
      'WhatsApp and website chat integrations',
      'Business-specific knowledge integration',
      'Customer enquiry automation',
      'Lead capture and qualification',
      'Multi-step workflow automation',
      'Human handoff and escalation',
    ],
    cta: 'Explore AI solutions',
    contactService: 'AI assistant',
  },
  {
    n: '03',
    name: 'Custom business systems',
    headline: 'Complex requirements. Purpose-built solutions.',
    intro:
      "When off-the-shelf tools aren't enough, we design and develop custom systems that connect your data, applications and business processes into one cohesive solution.",
    items: [
      'Technical architecture and planning',
      'Custom backend development',
      'Database design and integration',
      'API and third-party integrations',
      'AI-powered knowledge systems',
      'Testing and system evaluation',
      'Deployment and documentation',
    ],
    cta: 'Discuss a custom project',
    contactService: 'Custom system',
  },
]

export const EVERY_PROJECT = [
  { n: '01', title: 'Defined scope', body: "Know exactly what's being built and what's included." },
  { n: '02', title: 'Transparent pricing', body: 'Receive an agreed project quote before development starts.' },
  { n: '03', title: 'Clear timelines', body: 'Understand the expected delivery schedule before we begin.' },
  { n: '04', title: 'Quality-focused delivery', body: 'Your solution is tested, reviewed and prepared for deployment.' },
  { n: '05', title: 'Proper handover', body: 'Get the information and guidance needed to use your new solution.' },
]

export const QUOTE_ITEMS = [
  'Project deliverables and scope',
  'Total development cost',
  'Expected timeline',
  'Required third-party services',
  'Hosting, API and subscription costs, where applicable',
  'Support and maintenance arrangements',
]

// Only tools that appear in the projects on this site.
export const TOOLBOX = [
  { group: 'Websites', items: ['React', 'Tailwind CSS', 'Vite'] },
  { group: 'AI & agents', items: ['LangGraph', 'RAG', 'Groq'] },
  { group: 'Data & backend', items: ['FastAPI', 'ChromaDB', 'MySQL'] },
]
