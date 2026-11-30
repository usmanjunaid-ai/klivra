// Copy that is shared by several pages. Plain data, edit freely.

export const TRUST = [
  { title: 'Only what you need', body: 'Features that do not earn their place get left out.' },
  { title: 'A quote before we start', body: 'Scope, price and timeline are written down and agreed first.' },
  { title: 'Karachi-based, remote by default', body: 'We work with clients in other countries and time zones.' },
]

export const SERVICES = [
  {
    id: 'agents',
    n: '01',
    title: 'AI customer support & conversational agents',
    headline: 'Answer the same question once, then let the assistant handle the next hundred.',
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
    stack: ['LangGraph', 'LangChain', 'FastAPI'],
    visual: 'chat',
    project: 'ai-customer-support-agent',
  },
  {
    id: 'knowledge',
    n: '02',
    title: 'AI knowledge systems',
    headline: 'Ask a question, get the answer and the page it came from.',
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
    project: 'enterprise-rag-agent',
  },
  {
    id: 'automation',
    n: '03',
    title: 'Business automation & AI workflows',
    headline: 'Let software do the copying, chasing and reminding.',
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
    project: 'ai-outbound-system',
  },
]

export const AUDIENCES = [
  {
    who: 'Beauty, salons & wellness',
    what: 'Take booking enquiries, answer service and price questions and send appointment reminders on WhatsApp, without tying up your front desk.',
    start: 'WhatsApp AI booking assistant.',
    to: '/services#agents',
  },
  {
    who: 'Restaurants & hospitality',
    what: 'Make it easier for guests to discover your menu, ask questions and place orders. Give your team support with conversational AI and connected workflows.',
    start: 'AI concierge for menu, orders and reservations.',
    to: '/services#agents',
  },
  {
    who: 'Clinics & appointment-based businesses',
    what: 'Help patients and customers find essential information and submit appointment requests, with follow-ups and reminders handled automatically.',
    start: 'AI enquiry assistant + appointment workflow.',
    to: '/services#automation',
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
    title: 'Discover',
    lead: 'How the business really runs.',
    body: 'What does your team repeat? Where do customers wait? Where does information live? We work out what is worth building, and what is not.',
  },
  {
    n: '02',
    title: 'Design',
    lead: 'The system, on paper first.',
    body: 'Architecture, data sources, checks and human handoff points are written down and agreed with the quote, before anything is built.',
  },
  {
    n: '03',
    title: 'Build',
    lead: 'You see it running, not described.',
    body: 'We build and integrate in stages. You review working versions and can change direction before it gets expensive.',
  },
  {
    n: '04',
    title: 'Deploy',
    lead: 'Tested, live, explained.',
    body: 'We test against real questions, put it live and walk you through how it works and what to do when it needs attention.',
  },
  {
    n: '05',
    title: 'Optimize',
    lead: 'Checked against real use.',
    body: 'Conversations and actions are logged, quality is measured on real questions, and support continues as agreed in the quote.',
  },
]

export const PROCESS_NOTE =
  'A simple assistant or automation can go live quickly. More complex AI systems receive a realistic timeline based on their scope, integrations and testing requirements.'

export const TIERS = [
  {
    n: '01',
    name: 'AI assistants & automation',
    headline: 'Assistants and workflows.',
    intro:
      'Make customer interactions faster and everyday operations more efficient with AI assistants and automated workflows designed around your business.',
    items: [
      'AI assistant development',
      'WhatsApp and website chat integrations',
      'Business-specific knowledge integration',
      'Customer enquiry automation',
      'Lead capture, scoring and follow-up',
      'Multi-step workflow automation',
      'Human handoff and escalation',
    ],
    cta: 'Explore AI solutions',
    contactService: 'AI assistant',
  },
  {
    n: '02',
    name: 'Custom AI & business systems',
    headline: 'When off-the-shelf tools do not fit.',
    intro:
      "When off-the-shelf tools aren't enough, we design and develop custom systems that connect your data, applications and business processes into one cohesive solution.",
    items: [
      'Technical architecture and planning',
      'AI knowledge systems with source citations',
      'Multi-agent workflows',
      'Custom backend development',
      'Database design and integration',
      'API and third-party integrations',
      'Testing, evaluation and deployment',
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
  { group: 'AI & agents', items: ['LangGraph', 'LangChain', 'RAG', 'Groq'] },
  { group: 'Data & backend', items: ['FastAPI', 'ChromaDB', 'MySQL', 'Docker'] },
  { group: 'Interfaces', items: ['React', 'WhatsApp', 'Telegram'] },
]

// How the builds on this site are engineered. Each line is taken from a real project write-up.
export const PRINCIPLES = [
  {
    n: '01',
    title: 'Narrow agents, not one giant prompt',
    body: 'Every agent has one job, its own prompt and its own tests. A router decides who handles what, so the complexity lives in the routing, not in a prompt nobody can maintain.',
    proof: 'Support system: 13 agents, 10 routing paths',
  },
  {
    n: '02',
    title: 'Rules live in code, not in the model',
    body: 'Refund windows, lead scores and follow-up timing are plain code with tests. The model handles language. It is never asked to do date maths or guess a policy.',
    proof: 'Refund eligibility tested at the day-30 / day-31 boundary',
  },
  {
    n: '03',
    title: 'Nothing ships unchecked',
    body: 'A decision gate or verifier reads the answer against the data before it reaches a customer. Weak evidence means a clarifying question, a human handoff or an honest "not covered", never a confident guess.',
    proof: 'Verifier with one bounded retry, then labelled unverified',
  },
  {
    n: '04',
    title: 'A person on the important gates',
    body: 'The highest-value leads wait for human approval. Unusual support cases go to a real inbox. Automation handles the routine, and people keep the decisions that matter.',
    proof: 'HOT leads held for review before anything is sent',
  },
]

export const AFTER_LAUNCH = [
  { title: 'Logged', body: 'Our builds record every conversation and every send attempt, so you can see exactly what the system did and why.' },
  { title: 'Evaluated', body: 'Retrieval and answer quality are measured against real questions, so improvements are checked rather than assumed.' },
  { title: 'Supported', body: 'Hosting, monitoring and support arrangements are written into the quote before development starts.' },
]

export const FAQ_STUDIO = [
  {
    q: 'Do we need clean data or documents before we start?',
    a: 'No. Part of the first conversation is working out what you already have, where it lives and what is worth using. We tell you honestly if something is not ready to build on yet.',
  },
  {
    q: 'Which AI models do you use?',
    a: 'We choose the model for each job. Our builds so far run on Groq-hosted models, with smaller, faster models for routing and checking and a larger one for writing. We can use a different provider when your project calls for it.',
  },
  {
    q: 'Will the assistant make things up?',
    a: 'We design against it. Answers are checked against your data before they are sent, citations are attached by the system rather than written by the model, and when the data does not cover a question the assistant says so or hands over to a person.',
  },
  {
    q: 'How is our business data kept separate and safe?',
    a: 'We build with least access in mind. Our knowledge systems enforce organisation-level isolation in every search path and keep an audit log of activity. Third-party services and their costs are agreed with you before approval.',
  },
  {
    q: 'Who owns what we build, and who runs it afterwards?',
    a: 'Ownership, hosting and ongoing support are written into the quote before development begins, so there are no surprises at handover.',
  },
  {
    q: 'Do you work with businesses outside Pakistan?',
    a: 'Yes. We are Karachi-based and remote by default, and we work with clients in other countries and time zones.',
  },
]

export const FAQ_PRICING = [
  {
    q: 'Why do you quote per project instead of selling packages?',
    a: 'Two businesses asking for "an AI assistant" can need very different things: different channels, data, integrations and checks. A quote that follows your actual scope is fairer than a package that is too big or too small.',
  },
  {
    q: 'Can the price change once we start?',
    a: 'Within the agreed scope, no. If you want to add something, we write it down and agree it before any extra work begins.',
  },
  {
    q: 'What costs are not included in the quote?',
    a: 'Third-party services such as hosting, model API usage and subscriptions are listed separately, with estimates, so you know the ongoing running cost before you approve.',
  },
  {
    q: 'How long does a project take?',
    a: 'A simple assistant or automation can go live quickly. Larger systems get a realistic timeline based on their scope, integrations and testing needs, and it is written into the proposal.',
  },
]
