import type { APIRoute } from 'astro';

// Lets every search engine crawl the whole site (except the contact form's API) and tells it where the sitemap is.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
