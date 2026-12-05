# Twinflow Solutions website

Studio website for Twinflow, built with [Astro](https://astro.build), [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering).

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in ./dist
npm run preview   # serve the production build
```

## Edit content

Almost every word on the site lives in **`src/data/site.ts`**: clients, projects, services, process steps and contact details. The site names no individuals: Twinflow is presented as a studio, so never add founder names, photos or personal profiles.

Search that file for `TODO` to find what still needs your details:

- `email`: create the mailbox once the domain is registered
- `whatsapp` and `phone`: when set, WhatsApp and call buttons appear in the Contact section and the footer
- `formAccessKey`: a free key from [web3forms.com](https://web3forms.com) so the contact form sends enquiries straight to your inbox
- `bookingUrl`: Cal.com / Calendly link, optional
- `socials`: company pages only (entries with an empty URL are hidden)

Project screenshots are in `src/assets/work/` (1440×900 PNG) and client logos in `src/assets/clients/`. Astro converts them to small WebP files at build time. To add a project, drop a screenshot there, import it at the top of `site.ts`, and add an entry to `projects`. A new client also needs its logo and the background colour its logo sits on (`brand`).

## How it's built

Mobile first: every component's base styles are for phones, and `min-width` media queries add the tablet and desktop layouts.

| Area | Where |
| --- | --- |
| Page structure | `src/pages/index.astro` |
| Sections | `src/components/*.astro` |
| Design tokens (colours, fonts, spacing) | `src/styles/global.css` |
| Signature "two strands merge" canvas | `src/scripts/flow.ts` |
| Scroll animations, smooth scroll, pause motion | `src/scripts/motion.ts` |
| Client logo strip speed | `src/scripts/marquee.ts` |
| Work filter (Static / Dynamic / SaaS) | `src/scripts/work-filter.ts` |
| Contact form (Web3Forms, or the visitor's email app) | `src/scripts/contact.ts` |
| Link preview image and home-screen icon | `public/og.png`, `public/apple-touch-icon.png` |
| Search: title, description, structured data | `src/data/site.ts`, `src/layouts/Base.astro` |
| Search: sitemap, robots.txt, 404 page | `astro.config.mjs`, `src/pages/robots.txt.ts`, `src/pages/404.astro` |
| Service pages (`/services/website-development/` and the others): words, then layout | `servicePages` in `src/data/site.ts`, `src/pages/services/[slug].astro` |
| Logo files (PNG, SVG) for social profiles and documents | `brand/` |

### Motion and accessibility

- The **Pause motion** button in the header turns off smooth scrolling and every animation, and the logo strip becomes a still grid. The choice is remembered.
- Visitors whose OS is set to "reduce motion" get the still version automatically.
- All content is in the HTML from the start, including the real numbers in the stats, so search engines and screen readers never see empty or zeroed-out content.

## Deploy

See **[DEPLOY.md](DEPLOY.md)** for step-by-step Vercel instructions. `vercel.json` sets long-term caching for the built assets.
