# v4 redesign
- New design system: Geist + Inter, ivory / forest / lime, hairline borders, 14px radius, no offset shadows.
- Removed: custom cursor, smooth-scroll (lenis), 3D tilt, marquees, paper grain, floating/drifting hero effects. Dependencies removed: lenis, archivo, instrument-sans, dm-mono.
- Home rebuilt: hero with real product screenshots, evidence strip, service table (problem / what we build), forest work section with lead project, 5-step process, use cases, FAQ, closing CTA.
- Animated backdrop `src/components/FlowField.jsx` (canvas route network with travelling packets) behind the Home hero, Work section and closing CTA. Pauses off-screen, still frame for reduced motion.
- Header (tablet menu up to 1024px), footer, CTA band, FAQ, Work, project pages and shared components restyled. All routes, forms, demos and Klivra Direct preserved.

# Changes in this version

## Repositioned as an AI automation agency
- Removed the Splendid Beauty Salon & Spa and Aurelle projects (data, preview mockups and their files).
- Removed the "Websites & digital experiences" service and the "Website + AI assistant" pricing tier.
- Rewrote homepage, services, pricing, studio, work, footer, CTA band, contact form options and SEO/meta copy to be AI-automation only.
- Work page now shows four projects: Customer Support Agent, Outbound System, Enterprise RAG Agent, Direct Order Agent.
- Sitemap now has 11 pages.

## Studio page upgrade
- New headline and intro positioning Klivra as an AI automation agency.
- New "numbers" strip (from the real builds), "How we build" principles section, "After launch" section and an FAQ.
- Same principles band added to the homepage; pricing page gets its own FAQ.
- New reusable component: src/components/Faq.jsx. Copy lives in src/lib/content.js (PRINCIPLES, AFTER_LAUNCH, FAQ_STUDIO, FAQ_PRICING).
