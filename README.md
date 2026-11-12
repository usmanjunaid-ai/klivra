# Klivra Studio website (v2.4, animated, updated copy and visual upgrade)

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

- **Services, approach steps, trust points, audiences, pricing blocks, tools:** `src/lib/content.js`
- **Projects:** `src/lib/projects.js`. Add `liveUrl: 'https://...'` to a project to show an "Open live demo" button on its page. Keep concept projects and independent builds clearly labelled in `kind`, and only describe features that are actually built. A new project needs a `preview` key from `src/components/previews/index.jsx`.
- **Page titles and descriptions:** `PAGES` in `src/lib/site.js` (the homepage defaults are also in `index.html`)
- **Colours and fonts:** the `@theme` block at the top of `src/index.css`. Fonts are bundled with the site (no Google Fonts requests).

## Deploying

`npm run build` produces a fully static `dist/` folder, with real files for every page (`dist/services/index.html`, `dist/work/<slug>/index.html`, ...) and a `404.html`. It works on Netlify, Vercel, Cloudflare Pages, GitHub Pages or any plain static host with no rewrite rules.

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
