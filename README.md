<<<<<<< HEAD
# Klivra Studio website (v2.4, animated, updated copy and visual upgrade)
=======
# Klivra Studio website (v4, editorial redesign)
>>>>>>> 4901a0e (Initial commit)

Multi-page site built with React, Vite, Tailwind CSS and React Router.

## Run it

```bash
npm install
npm run dev        # local development
npm run build      # production build into dist/ (also creates one HTML file per page)
npm run preview    # serve the production build locally
```

## Before you launch: edit `src/lib/site.js`

| Setting | What to do |
| --- | --- |
| `whatsapp` | Replace `920000000000` with your real number: country code first, digits only (e.g. `923001234567`). Every WhatsApp button and the contact form use it. |
| `url` | After you pick a domain, set it here (e.g. `https://klivra.studio`, no trailing slash). The build then adds canonical tags, absolute social-image URLs, `sitemap.xml` and a sitemap line in `robots.txt`. |
| `email` | Optional. When set, it appears on the Contact page and in the footer. |
| `eyebrow` | The small chip above the hero headline. Set to `''` to hide it. |
| `SOCIALS` | Replace the `'#'` links. Entries still set to `'#'` are hidden from the footer. |

## Pages

| Route | File |
| --- | --- |
| `/` | `src/pages/Home.jsx` |
| `/services` | `src/pages/Services.jsx` |
| `/work` and `/work/<slug>` | `src/pages/Work.jsx`, `src/pages/ProjectPage.jsx` |
| `/studio` | `src/pages/Studio.jsx` |
| `/pricing` | `src/pages/Pricing.jsx` |
| `/contact` | `src/pages/Contact.jsx` |

## Editing content

<<<<<<< HEAD
- **Services, approach steps, trust points, audiences, pricing blocks, tools:** `src/lib/content.js`
- **Projects:** `src/lib/projects.js`. Add `liveUrl: 'https://...'` to a project to show an "Open live demo" button on its page. Keep concept projects and independent builds clearly labelled in `kind`, and only describe features that are actually built. A new project needs a `preview` key from `src/components/previews/index.jsx`.
=======
- **Direct Order Agent card:** the 04 project on Home and Work. It has `href: '/direct'` in `src/lib/projects.js`, so it opens the Klivra Direct page and gets no `/work/` page of its own. Its card artwork is `src/components/previews/DirectPreview.jsx`.
- **Live demo (`/direct/demo`):** the "Live demo dekhein" buttons on `/direct` open it. A working order chat on a sample menu, with a kitchen panel (accept, send out, deliver), a bot on/off switch, and an owner handover for complaints, discounts and orders over 20 of one item. It runs fully in the browser from fixed rules, with no AI model or server. Edit the menu and the bot's replies in `src/lib/directBot.js`, and the page text in `DIRECT.liveDemo` in `src/lib/directContent.js`.
- **Klivra Direct hero demo (`/direct`):** the chat is a real order conversation, replayed message by message (typing, replies, then the kitchen ticket). Edit the messages, times and ticket in `DIRECT.demo` inside `src/lib/directContent.js`; the player is `src/components/OrderDemo.jsx`. A message with `quote` shows a WhatsApp reply-quote, `tap: true` plays a button press, and `pause` is the wait (ms) after a bot message. Visitors can replay it, and with reduced motion the whole chat is shown at once.

- **Services, approach steps, trust points, audiences, pricing blocks, tools:** `src/lib/content.js`
- **Projects:** `src/lib/projects.js`. Add `liveUrl: 'https://...'` to a project to show an "Open live demo" button on its page. Keep concept projects and independent builds clearly labelled in `kind`, and only describe features that are actually built. A new project needs a `preview` key from `src/components/previews/index.jsx`. Projects with a `caseStudy` object (the Enterprise RAG Agent, AI Customer Support Agent and AI Outbound System) get the long-form page with architecture, screenshots, demo video, decisions and stack; their media files are listed in `ASSETS-TO-COPY.md`.
>>>>>>> 4901a0e (Initial commit)
- **Page titles and descriptions:** `PAGES` in `src/lib/site.js` (the homepage defaults are also in `index.html`)
- **Colours and fonts:** the `@theme` block at the top of `src/index.css`. Fonts are bundled with the site (no Google Fonts requests).

## Deploying

`npm run build` produces a fully static `dist/` folder, with real files for every page (`dist/services/index.html`, `dist/work/<slug>/index.html`, ...) and a `404.html`. It works on Netlify, Vercel, Cloudflare Pages, GitHub Pages or any plain static host with no rewrite rules.

<<<<<<< HEAD
## Motion and effects (v2.1)

All animation is plain CSS plus small React components, with no extra dependencies. Everything switches off for visitors who prefer reduced motion.

| Effect | Where |
| --- | --- |
| Headline words slide up, highlighter draws itself | `Words.jsx`, `.hl` in `index.css` |
| Scroll reveals (up, left, right, scale, fade) | `Reveal.jsx` (`variant` prop) |
| Scroll progress bar and frosted header | `ScrollProgress.jsx`, `Header.jsx` |
| Tool and service ticker | `Marquee.jsx` |
| 3D tilt with light sheen on hero and project cards | `Tilt.jsx` |
| Floating hero cards, drifting glow, status chips | `HeroVisual.jsx` |
| Page-to-page fade, button light sweep, drawn rules | `Layout.jsx`, `.btn`, `.draw-top` |
| Giant footer wordmark, WhatsApp button pulse | `Footer.jsx`, `WhatsAppFab.jsx` |
=======
## Design system (v4 redesign)

| Item | Where |
| --- | --- |
| Colour tokens (ivory, forest, ink, lime, borders) and font stacks | `@theme` block at the top of `src/index.css` |
| Type: Geist (headings), Inter (body), Geist Mono (labels). Bundled, no Google Fonts requests | `src/index.css` |
| Buttons `.btn-primary / .btn-ink / .btn-ghost`, `.frame`, `.chrome`, `.tag`, `.field`, `.hl` | `src/index.css` |
| Hero artwork (real screenshots) | `src/components/HeroVisual.jsx` |
| Project teasers and lead-project layout | `src/components/ProjectCard.jsx` |
| Process steps (Discover, Design, Build, Deploy, Optimize) | `PROCESS` in `src/lib/content.js` |

Motion is limited to a short reveal on scroll, hover transitions and a status dot. All of it switches off with `prefers-reduced-motion`.
The Klivra Direct pages keep their own saffron system, scoped under `.direct` at the bottom of `src/index.css`.
>>>>>>> 4901a0e (Initial commit)
