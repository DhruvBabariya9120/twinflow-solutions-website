// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site's one public address. Canonical links, the link-preview image, structured data,
// the sitemap and robots.txt all use it, so every other address (the bare domain, the vercel.app ones,
// preview deployments) is reported to Google as a copy of this one.
// In Vercel, www.twinflowsolutions.com is the primary domain and twinflowsolutions.com redirects to it.
export default defineConfig({
  site: 'https://www.twinflowsolutions.com',
  integrations: [sitemap()],
});
