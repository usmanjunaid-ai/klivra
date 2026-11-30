// Plain data (no JSX) so the build-time prerender script can read it too.
// `preview` picks the interactive demo in src/components/previews/index.jsx.
// Add `liveUrl: 'https://...'` to any project to show an "Open live demo" button on its page.
<<<<<<< HEAD
=======
// A project with a `caseStudy` object gets the long-form project page (architecture, how it works,
// screenshots, decisions, stack, result). `cover`, `demoVideo` and every `caseStudy.media` file live in /public and
// are hidden automatically when missing. `liveUrl` shows an "Open live demo" button, `repoUrl` a "View source" button.
>>>>>>> 4901a0e (Initial commit)
// Only describe integrations and functionality that are actually implemented, and keep
// concept projects, prototypes and independent builds clearly labelled in `kind`.
export const PROJECTS = [
  {
<<<<<<< HEAD
    slug: 'splendid-beauty-salon',
    preview: 'splendid',
    n: '01',
    kind: 'Live demo website',
    title: 'Splendid Beauty Salon & Spa',
    headline: 'A salon website built to make booking on WhatsApp effortless.',
    description:
      'A professional website for a beauty salon and spa in North Nazimabad, Karachi, presenting hair, skin, bridal makeup, nails, mehndi and perfumes, with appointment booking through WhatsApp.',
    listLabel: 'The experience includes',
    includes: [
      'Service-focused presentation of hair, skin, bridal, nails, mehndi and perfumes',
      'Appointment booking through WhatsApp',
      'Local presence for North Nazimabad, Karachi',
    ],
    stack: ['React', 'Tailwind CSS', 'Vite'],
    cta: 'Visit the live demo',
    liveUrl: 'https://splendid-salon-demo.vercel.app/',
    tint: '#E3D6C6',
    note: 'Demo website built by Klivra Studio. Open the live site to explore it.',
  },
  {
    slug: 'aurelle',
    preview: 'salon',
    n: '02',
    kind: 'Concept website',
    title: 'Aurelle',
    headline: 'A better online experience for beauty businesses.',
    description:
      'A premium website concept for a modern beauty studio, designed to make services easier to explore and appointments easier to request.',
    listLabel: 'The experience includes',
    includes: [
      'Elegant, service-focused design',
      'Dedicated bridal and beauty sections',
      'Visual portfolio and gallery',
      'WhatsApp appointment enquiries',
      'Location and contact integration',
    ],
    stack: ['React', 'Tailwind CSS', 'Vite'],
    cta: 'Explore the experience',
    tint: '#EBCDBE',
    note: 'Concept website preview. Sample business and pricing.',
  },
  {
    slug: 'karachi-grill-house',
    preview: 'chat',
    n: '03',
    kind: 'AI concierge concept',
    title: 'Karachi Grill House',
    headline: "A restaurant assistant that knows what's on the menu.",
    description:
      'An AI restaurant concierge concept that handles menu enquiries, builds customer orders, calculates totals and guides guests through reservation requests.',
    listLabel: 'The experience includes',
    includes: [
      'Conversational menu discovery',
      'Context-aware customer interactions',
      'Dynamic order building',
      'Automatic order calculations',
      'Table reservation request workflow',
    ],
    stack: ['LangGraph', 'FastAPI', 'AI integrations'],
    cta: 'Explore the assistant',
    tint: '#D5F25C',
    note: 'Illustrative conversation. Live ordering and reservation confirmation depend on connected business systems. Press the replay icon to watch it again.',
  },
  {
    slug: 'knowledge-assistant',
    preview: 'rag',
    n: '04',
    kind: 'Independent build',
    title: 'Knowledge Assistant',
    headline: 'Find the answer. Know where it came from.',
    description:
      'An AI-powered knowledge system that turns scattered business documents into a searchable source of information, helping users find relevant answers without manually searching through files.',
    listLabel: 'The system includes',
    includes: [
      'Multi-document retrieval',
      'Context-aware answer generation',
      'Source-level citations',
      'Retrieval and verification workflows',
      'Structured document management',
    ],
    stack: ['FastAPI', 'LangGraph', 'ChromaDB', 'MySQL', 'React'],
    cta: 'Explore the system',
    tint: '#C9D9D0',
    note: 'Sample query on demo documents.',
  },
  {
    slug: 'customer-support-automation',
    preview: 'agents',
    n: '05',
    kind: 'Independent build',
    title: 'Customer Support Automation',
    headline: 'From incoming questions to organised resolutions.',
    description:
      'An intelligent customer support system designed to understand customer requests, retrieve relevant information, manage support tickets and escalate issues when human assistance is needed.',
    listLabel: 'The system includes',
    includes: [
      'Customer intent classification',
      'Automated response generation',
      'Order and ticket management',
      'Human escalation workflows',
      'Database-connected operations',
    ],
    stack: ['LangGraph', 'FastAPI', 'MySQL', 'Groq'],
    cta: 'Explore the system',
    tint: '#F0C987',
    note: 'Illustrative workflow.',
=======
    slug: 'ai-customer-support-agent',
    preview: 'support',
    n: '01',
    kind: 'Independent build',
    title: 'AI Customer Support Agent',
    headline: 'Thirteen specialist agents. One that checks the answer before it ships.',
    description:
      'A multi-agent support system that routes every query to the right specialist among 13 collaborating agents, gated by a dedicated Decision Agent that blocks any reply the underlying data does not support. It handles order tracking, FAQs, cancellations, refunds, inventory, product information and more.',
    listLabel: 'The system includes',
    includes: [
      'Intent classification across ten routing paths',
      'Thirteen narrow, single-purpose domain agents',
      'A Decision Agent that blocks unsupported replies',
      'Deterministic refund and policy rules',
      'FAQ answers retrieved from real policy documents',
      'Human handoff by email when a person is needed',
    ],
    stack: ['LangGraph', 'LangChain', 'FastAPI', 'React'],
    cta: 'Explore the system',
    tint: '#F0C987',
    note: 'Live demo runs on seeded sample orders and inventory. No real customer data.',
    // Same paths as the personal portfolio, so the same public/images and public/demo folders work here.
    cover: '/images/projects/ai-customer-support-agent/routing-trace-chat.png',
    liveUrl: '/demo/ai-support-dashboard/index.html',
    liveNote: 'A mocked frontend with the same UI as the real chat agent, seeded with sample orders and inventory.',
    repoUrl: '',
    demoVideo: '/images/ai-customer-support-demo-video.mp4',
    caseStudy: {
      problem:
        "A single general-purpose support agent either over-generalises its responses or needs a huge, unmaintainable prompt to cover every case. Checking a database, applying a business rule, deciding whether a case needs a human and replying in a consistent tone are four different jobs, not one.",
      stages: [
        {
          title: 'Request flow',
          nodes: ['Classify Intent', 'Route', 'Domain Agent', 'Decision Gate', 'Respond / Escalate', 'Email to Human'],
        },
      ],
      howItWorks: [
        'A classifier agent reads the incoming query and routes it to one of ten paths (order, FAQ, inventory, product, refund and policy, complaint, cancellation, general conversation, clarification, or direct human handoff) before any domain logic runs.',
        'Order, FAQ and inventory results all pass through a dedicated Decision Agent before anything reaches the customer. If the data is incomplete or confidence is low, it routes to clarification or human handoff instead of sending a guess.',
        'Refund requests never go straight to the Refund Agent. They always pass through a Policy Agent first, which computes eligibility (for example a 30-day return window) as deterministic date maths in code rather than asking the model to reason about it, with tests on the exact boundary. The Refund Agent also guards against double refunds.',
        "The FAQ Agent answers from a RAG index over the company's actual policy documents rather than the model's own knowledge.",
        'A Response Agent standardises the final output whichever domain agent produced it, so tone stays consistent across all 13 agents, and every conversation is logged before the reply goes out.',
      ],
      media: [
        {
          type: 'image',
          src: '/images/projects/ai-customer-support-agent/full-architecture.png',
          caption:
            'Full architecture: the classifier routes across 10 paths into 13 agents, gated by a dedicated Decision Agent before anything reaches the customer.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-customer-support-agent/empty-state-chat.png',
          caption: "The real product's chat UI, before a conversation starts.",
        },
        {
          type: 'image',
          src: '/images/projects/ai-customer-support-agent/refund-policy-chat.png',
          caption: 'FAQ Agent (RAG) answering a refund-policy question from the real indexed policy documents.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-customer-support-agent/order-tracking-chat.png',
          caption: 'A return-policy follow-up from the FAQ Agent, then an Order Agent lookup for live tracking status.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-customer-support-agent/routing-trace-chat.png',
          caption:
            "Routing trace on each reply: the Cancellation Agent approves while an order is still Processing, and the Order Agent returns live tracking status.",
        },
      ],
      decisions: [
        'Each domain agent stays narrow and single-purpose, with its own prompt, schema and tests, rather than one large agent with many tools. Routing logic, not prompt engineering, carries most of the complexity.',
        'A Decision Agent gates the reply rather than trusting the last agent in the chain to have got it right. Incomplete data or low confidence routes to clarification or human handoff instead of a guess.',
        'Deterministic logic stays out of the model entirely. Refund-window eligibility is a date subtraction in code, tested at the exact day-30 and day-31 boundary, not something asked of the model.',
        'The public API schema and the internal LangGraph state objects are kept separate, so internal fields can carry data that was never meant to leave the server.',
      ],
      stackGroups: [
        { group: 'Orchestration', items: ['LangGraph', 'LangChain'] },
        { group: 'Model', items: ['Groq (Llama)'] },
        { group: 'Data', items: ['MySQL', 'SQLAlchemy', 'ChromaDB', 'Pydantic'] },
        { group: 'Interface', items: ['FastAPI', 'React'] },
        { group: 'Infrastructure', items: ['Docker', 'Pytest'] },
      ],
      result:
        'Classifies and routes support queries across 13 collaborating agents, with a decision layer that blocks unsupported replies and a policy layer that keeps refund eligibility deterministic rather than model-guessed.',
    },
  },
  {
    slug: 'ai-outbound-system',
    preview: 'outbound',
    n: '02',
    kind: 'Independent build',
    title: 'AI Outbound System',
    headline: 'From a cold list to a booked call, with a human on the gate.',
    description:
      'An outbound sales system that sources and scores leads, enriches each one, drafts personalised, grounded outreach, and handles replies and follow-ups on its own. Three independent LangGraph pipelines, validated end to end on a real niche: dental clinics in Karachi (or any other city).',
    listLabel: 'The system includes',
    includes: [
      'Lead sourcing from Google Maps, deduplicated',
      'Enrichment with website, email, LinkedIn and review signals',
      'Deterministic 0 to 100 lead scoring',
      'Grounded A/B outreach drafts',
      'Human approval gate on the highest-value leads',
      'Automatic reply handling and day 3, 7 and 12 follow-ups',
    ],
    stack: ['LangGraph', 'LangChain', 'FastAPI', 'React'],
    cta: 'Explore the system',
    tint: '#C8D5E0',
    note: 'Live demo runs on seeded sample leads. No real prospect data.',
    cover: '/images/projects/ai-outbound-system/overview.png',
    liveUrl: '/demo/outbound-dashboard/index.html',
    liveNote: "A mocked frontend with the same UI as the real dashboard, seeded with sample data. Any username and password signs in.",
    repoUrl: '',
    demoVideo: '/images/ai-outbound-demo-video.mp4',
    caseStudy: {
      problem:
        "Manual outbound does not scale. Enrichment, scoring and personalisation take too long per lead, follow-up consistently drops off after the first email, and most 'AI outreach' either sends unreviewed model copy or needs a human to babysit every step.",
      stages: [
        {
          title: '1. Per-lead pipeline (run via main.py)',
          nodes: ['Enrich Site', 'Find Email', 'LinkedIn', 'Reviews', 'Extract', 'Score', 'Draft A/B', 'Gate'],
          note: 'One lead per invocation. HOT leads stop for human review; WARM and COLD leads above the send threshold flow straight through.',
        },
        {
          title: '2. Inbox graph (cron, about every 15 minutes)',
          nodes: ['Fetch Replies', 'Classify Intent', 'Book / Answer / Opt-out'],
          note: 'IMAP polling happens outside the graph. Each reply is classified as interested, a question, or not interested.',
        },
        {
          title: '3. Follow-up graph (cron, daily)',
          nodes: ['Check Due', 'Day 3 Nudge', 'Day 7 Urgency', 'Day 12 Breakup'],
          note: 'Pure date maths, no model call. A reply or opt-out at any point cancels the remaining chain.',
        },
      ],
      stagesNote:
        'Each stage is its own independent LangGraph state machine on its own cadence. They coordinate only by reading and writing rows in a shared MySQL store, so any one of them can be down or slow without corrupting the others.',
      howItWorks: [
        "Leads are sourced from Google Maps for a given industry and location, deduplicated by name and address and by website domain, then enriched with website signals, a found-or-guessed and SMTP-verified email, and optional LinkedIn and review data. Enrichment sources degrade gracefully to empty data when their API keys are not configured, rather than failing the lead.",
        "A single model call turns raw enrichment into structured intelligence: pain points, growth signals and a personalisation hook, constrained to state only what is actually observed in the scraped source text, not predicted.",
        'A deterministic 0 to 100 weighted score (pain points, review activity, growth signals, active website, hiring status and more) maps each lead to HOT, WARM or COLD. HOT is a fixed, intentionally stricter bar than the configurable WARM and send-eligibility threshold.',
        'Two opener variants, a pain-or-gap angle and a compliment-or-curiosity angle, are drafted per lead with a recommendation, validated against content rules (no pricing mentions, no banned phrases) and grounded only in the supplied intelligence.',
        'HOT leads hold for human approval in a login-gated React dashboard (JWT auth) before anything sends; WARM and COLD leads above the threshold send automatically. Every send attempt is logged regardless of outcome.',
        'A separate inbox graph classifies replies as interested, a question, or not interested, then books a call, answers in context, or marks the lead opted out, fully autonomously.',
        'A third, independent follow-up graph resolves day 3, day 7 and day 12 touches by pure date arithmetic, skipping any lead that has already replied or opted out.',
      ],
      media: [
        {
          type: 'image',
          src: '/images/projects/ai-outbound-system/full-architecture.png',
          caption: 'Full architecture: independent graphs coordinating through a shared MySQL store.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-outbound-system/overview.png',
          caption: 'Overview: live counts pulled from the pipeline database.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-outbound-system/all-leads.png',
          caption: 'All leads: every lead the pipeline has touched, filterable by tier and status.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-outbound-system/review-queue.png',
          caption: 'Review queue: HOT leads held for a human go or no-go before sending.',
        },
        {
          type: 'image',
          src: '/images/projects/ai-outbound-system/run-pipeline.png',
          caption: 'Run Pipeline: trigger any stage directly, with logs streaming live as it runs.',
        },
      ],
      decisions: [
        'Split into three independent graphs rather than one monolithic pipeline, since lead processing, reply handling and follow-up timing run on entirely different triggers and cadences. Each can be down or slow without corrupting the others.',
        "Batch I/O (IMAP polling, 'which leads are due' queries) happens once per runner invocation, outside the graph. Each graph only ever processes one item per .invoke(), which keeps node functions simple and testable in isolation.",
        'Follow-up timing is pure date maths rather than model-driven, so there is no risk of a model hallucinating whether a touch is or is not due.',
        'The HOT threshold (70) is hardcoded and deliberately not configurable via .env, kept separate from the WARM and send-eligibility threshold so tiering logic cannot silently drift out of sync with what actually gates a send.',
        'Output quality is audited, not assumed. A standalone script runs rule checks plus an LLM-as-judge groundedness pass that checks every generated claim against the actual scraped source text, built specifically to catch confident-sounding fabrication.',
      ],
      stackGroups: [
        { group: 'Orchestration', items: ['LangGraph', 'LangChain'] },
        { group: 'Model', items: ['Groq (Llama)'] },
        { group: 'Data', items: ['MySQL', 'SQLAlchemy', 'ChromaDB', 'Pydantic'] },
        { group: 'Interface', items: ['FastAPI', 'React', 'JWT Auth'] },
        { group: 'Infrastructure', items: ['Docker', 'Playwright'] },
      ],
      result:
        'Handles the full cycle from lead sourcing to categorised, personalised outreach and automated reply and follow-up handling, with a human approval gate on the highest-value leads. Validated end to end against a real dental-clinic lead set in Karachi.',
    },
  },
  {
    slug: 'enterprise-rag-agent',
    preview: 'rag',
    n: '03',
    kind: 'Independent build',
    title: 'Enterprise RAG Agent',
    headline: 'Find the answer. Know where it came from.',
    description:
      'An enterprise RAG agent that turns scattered business documents into a searchable source of information. It retrieves across documents with hybrid search, checks the evidence before it writes, verifies the answer before it ships, and returns source-level citations, so teams stop losing hours searching PDFs and SOPs.',
    listLabel: 'The system includes',
    includes: [
      'Hybrid retrieval (vector and keyword) with cross-encoder re-ranking',
      'Retrieval grading that drops weak evidence before answering',
      'A Verifier that checks every claim, with one bounded retry',
      'Source-level citations attached by the system, not the model',
      'Tenant-isolated, role-based access with audit logging',
      'A built-in evaluation harness for retrieval and answer quality',
    ],
    stack: ['FastAPI', 'LangGraph', 'ChromaDB', 'MySQL', 'Groq'],
    cta: 'Explore the agent',
    tint: '#C9D9D0',
    note: 'Sample query on demo documents.',
    repoUrl: '',
    caseStudy: {
      problem:
        'Teams lose hours searching PDFs and SOPs, and generic chatbots invent answers. A useful document assistant has to find the right passage, say where it came from, and admit when the documents do not cover the question.',
      stages: [
        {
          title: '1. Ingestion pipeline',
          nodes: ['Upload', 'Dedupe', 'Load', 'Clean', 'Chunk', 'Embed', 'Index'],
          note: 'PDF, DOCX and Markdown. A content hash is checked before any work starts, so a re-upload costs one database query. Chunks are indexed in ChromaDB, with MySQL as the source of truth.',
        },
        {
          title: '2. Query graph (LangGraph)',
          nodes: ['Router', 'Retriever', 'Retrieval Grader', 'Synthesis', 'Verifier', 'Finalize'],
          note: 'Side exits: the Router answers greetings and meta questions directly, the grader routes to a no-evidence reply when nothing relevant survives, and a failed verification retries retrieval once.',
        },
        {
          title: '3. Inside the retriever',
          nodes: ['Vector search', 'BM25 keyword search', 'Rank fusion (RRF)', 'Cross-encoder re-rank'],
          note: 'A cheap wide net first (15 candidates), then the accurate model narrows it to the 5 chunks that are actually used.',
        },
      ],
      howItWorks: [
        'Documents are uploaded as PDF, DOCX or Markdown. A SHA-256 content hash is checked first to skip duplicates within an organisation. New files are loaded, cleaned, split into 350 to 600 token chunks with a 100 token overlap, embedded (BGE-small locally by default, OpenAI optional) and indexed in ChromaDB, with every chunk also stored in MySQL.',
        'A Router runs first and decides whether the message needs the knowledge base at all. Greetings, thanks and questions about the assistant are answered directly; everything else retrieves, and the Router defaults to retrieving when unsure.',
        "The Retriever runs vector search and BM25 keyword search over the caller's organisation, fuses the two ranked lists with Reciprocal Rank Fusion, and re-ranks the top 15 candidates with a cross-encoder down to the best 5.",
        'A Retrieval Grader reads every chunk against the question and drops the ones that are only topically nearby. If nothing relevant survives, the system says the documents do not cover the question instead of guessing.',
        'The Synthesis agent writes the answer using only the surviving chunks and reports which chunk IDs it relied on. The system then attaches the document title, page and section from stored metadata as citations.',
        'A Verifier checks every claim in the draft against the chunks. If the answer is not grounded, the query is refined with the unsupported claims and retrieval runs once more. If it is still not grounded, the answer is clearly labelled unverified rather than presented as fact.',
        'Every turn is saved to conversation history and an audit log, the chat endpoint is rate limited, and every prompt treats document text as untrusted data, so instructions hidden inside a document are analysed, never obeyed.',
      ],
      media: [],
      decisions: [
        'Hybrid search fused with Reciprocal Rank Fusion rather than a weighted score blend. Vector and keyword scores live on different scales, so RRF uses rank position only, which keeps exact matches such as error codes and SKUs without any weights to tune.',
        'Two-stage retrieval. A cheap hybrid search casts a wide net across the knowledge base, and the slower, more accurate cross-encoder only scores the handful of candidates that survived.',
        'Evidence is graded before anything is written. Weak chunks are removed up front, and with no usable evidence the system returns an honest no-evidence reply without calling the answer model at all.',
        'The Verifier is a guardrail with a hard limit: one retry, never a loop. A reply that still fails verification is labelled unverified instead of being silently shipped.',
        'The larger model only writes answers. A smaller, faster model handles routing, grading and verification, where a structured yes or no is enough.',
        'The model never writes citations. It only reports which chunk IDs it used, and the system attaches title, page and section from stored metadata, so a citation cannot be invented.',
        'Tenant isolation is enforced in both search paths. The organisation filter applies to ChromaDB and to the BM25 index, and MySQL stays the single source of truth for every chunk.',
      ],
      stackGroups: [
        { group: 'Orchestration', items: ['LangGraph', 'LangChain'] },
        { group: 'Models', items: ['Groq (gpt-oss-120b)', 'Groq (gpt-oss-20b)', 'BGE-small embeddings', 'MiniLM cross-encoder'] },
        { group: 'Retrieval', items: ['ChromaDB', 'BM25', 'Reciprocal Rank Fusion'] },
        { group: 'Data', items: ['MySQL', 'SQLAlchemy', 'Pydantic'] },
        { group: 'Interface', items: ['FastAPI', 'JWT Auth', 'Rate limiting'] },
        { group: 'Quality', items: ['Evaluation harness', 'Pytest'] },
      ],
      result:
        "Answers questions over private company documents with source-level citations, says so when the documents do not cover a question, and flags any answer it could not fully verify instead of presenting it as fact.",
    },
  },
  {
    slug: 'direct-order-agent',
    href: '/direct', // opens the Klivra Direct page instead of a /work/ project page
    preview: 'direct',
    n: '04',
    kind: 'WhatsApp ordering product',
    title: 'Direct Order Agent',
    headline: 'Restaurant orders on WhatsApp, with no delivery-app commission.',
    description:
      'A WhatsApp ordering agent for restaurants. It answers menu and price questions, builds the order, collects the address and payment method, shows the full total for Confirm, then sends a ticket to the kitchen.',
    includes: [],
    stack: ['WhatsApp', 'Telegram', 'AI agent'],
    cta: 'See how it works',
    tint: '#FFB81C',
>>>>>>> 4901a0e (Initial commit)
  },
]
