// @ts-check
import { defineConfig } from 'astro/config';

// The site's public address, used for the canonical link and the link-preview image.
// On Vercel this follows the project's production domain automatically:
// twinflow-website.vercel.app today, and twinflowsolutions.com as soon as that domain is added.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// https://astro.build/config
export default defineConfig({
  site: vercelDomain ? `https://${vercelDomain}` : 'https://twinflowsolutions.com',
});
