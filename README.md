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
- `bookingUrl`: Cal.com / Calendly link, optional
- `socials`: company pages only (entries with an empty URL are hidden)

Project screenshots are in `src/assets/work/` (1440×900 PNG) and client logos in `src/assets/clients/`. Astro converts them to small WebP files at build time. To add a project, drop a screenshot there, import it at the top of `site.ts`, and add an entry to `projects`. A new client also needs its logo and the background colour its logo sits on (`brand`).

## How it's built

Mobile first: every component's base styles are for phones, and `min-width` media queries add the tablet and desktop layouts.

| Area | Where |
| --- | --- |
| Pages: `/`, `/work/`, `/services/`, `/about/`, `/process/`, `/contact/` | `src/pages/*.astro` (each page's Google title and description: `pageMeta` in `src/data/site.ts`) |
| Main menu | `nav` in `src/data/site.ts` |
| Sections | `src/components/*.astro` |
| The top of every page except home (breadcrumbs, H1, intro) | `src/components/PageHero.astro` |
| Design tokens (colours, fonts, spacing) | `src/styles/global.css` |
| Signature "two strands merge" canvas | `src/scripts/flow.ts` |
| Scroll animations, smooth scroll, pause motion | `src/scripts/motion.ts` |
| Client logo strip speed | `src/scripts/marquee.ts` |
| Work filter (Static / Dynamic / SaaS) | `src/scripts/work-filter.ts` |
| Contact form (Resend through `src/pages/api/enquiry.ts`, or the visitor's email app) | `src/scripts/contact.ts` |
| Link preview image and home-screen icon | `public/og.png`, `public/apple-touch-icon.png` |
| Search: title, description, structured data | `src/data/site.ts`, `src/layouts/Base.astro` |
| Search: sitemap, robots.txt, 404 page | `astro.config.mjs`, `src/pages/robots.txt.ts`, `src/pages/404.astro` |
| Service pages (`/services/website-development/` and the others): words, then layout | `servicePages` in `src/data/site.ts`, `src/pages/services/[slug].astro` |
| Logo files (PNG, SVG) for social profiles and documents | `brand/` |

### Motion and accessibility

- The **Pause motion** button in the header turns off smooth scrolling and every animation, and the logo strip becomes a still grid. The choice is remembered.
- Visitors whose OS is set to "reduce motion" get the still version automatically.
- All content is in the HTML from the start, including the real numbers in the stats, so search engines and screen readers never see empty or zeroed-out content.

### Speed

- The first screen of each page (the `rise` class) animates with CSS alone, so it shows at first paint instead of waiting for JavaScript.
- CSS is inlined into each page (`build.inlineStylesheets` in `astro.config.mjs`), so nothing blocks the first paint.
- `src/scripts/main.ts` loads only the small scripts up front. The animations (GSAP), the project filter and smooth scrolling load afterwards, and phones skip smooth scrolling entirely.
- Images are generated at the sizes they're shown at (`widths`/`sizes` and `densities` on each `<Image>`), so phones download small files.
- The domain runs through Cloudflare's proxy. `vercel.json` sends `Cache-Control: no-transform` on every page, which tells Cloudflare to leave the HTML exactly as built. Without it, Cloudflare rewrites the email address into a link Google can't read and adds its analytics script. Keep it if you change the headers. Built files in `/_astro/` keep their year-long cache instead.

## Deploy

See **[DEPLOY.md](DEPLOY.md)** for step-by-step Vercel instructions. `vercel.json` sets long-term caching for the built assets.
