// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site's one public address. Canonical links, the link-preview image, structured data,
// the sitemap and robots.txt all use it, so every other address (www, the vercel.app one,
// preview deployments) is reported to Google as a copy of this one.
// In Vercel, make twinflowsolutions.com the primary domain and redirect www to it.
export default defineConfig({
  site: 'https://twinflowsolutions.com',
  integrations: [sitemap()],
});
