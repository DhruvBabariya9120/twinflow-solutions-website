// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// The site's one public address. Canonical links, the link-preview image, structured data,
// the sitemap and robots.txt all use it, so every other address (the bare domain, the vercel.app ones,
// preview deployments) is reported to Google as a copy of this one.
// In Vercel, www.twinflowsolutions.com is the primary domain and twinflowsolutions.com redirects to it.
export default defineConfig({
  site: 'https://www.twinflowsolutions.com',
  integrations: [sitemap()],
  // The CSS (about 13 KB compressed) goes inside each page instead of separate files, so the browser can
  // paint the page as soon as the HTML arrives, without waiting for more downloads first.
  build: { inlineStylesheets: 'always' },
  // Pages stay static; only routes that opt out of prerendering (the enquiry API) run as Vercel functions.
  adapter: vercel(),
  env: {
    // Server-only secrets for the contact form (src/pages/api/enquiry.ts). Set them in .env locally
    // and in Vercel → Project → Settings → Environment Variables. Never exposed to the browser.
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      FROM_MAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      TO_MAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
