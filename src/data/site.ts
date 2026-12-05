/**
 * All of the site's words live here, so you can update content without touching layout code.
 *
 * The site deliberately names no individuals: Twinflow is presented as a studio.
 * Search for "TODO" to find what still needs your input before launch.
 */
import type { ImageMetadata } from 'astro';

// Project screenshots (1440×900)
import atriSite from '../assets/work/atri-tapovan.png';
import atriPortal from '../assets/work/atri-tapovan-portal.png';
import bhagwatiShot from '../assets/work/bhagwati-primepack.png';
import toolentShot from '../assets/work/toolent-industries.png';
import agroShot from '../assets/work/agro-grown.png';
import sankalpShot from '../assets/work/sankalp-textile.png';
import shyamShot from '../assets/work/shyam-printing.png';
import talosysShot from '../assets/work/talosys-communications.png';

// Client logos, in their own colours
import atriLogo from '../assets/clients/atri-tapovan.png';
import bhagwatiLogo from '../assets/clients/bhagwati-primepack.svg';
import bhagwatiWordmark from '../assets/clients/bhagwati-primepack-wordmark.png';
import toolentLogo from '../assets/clients/toolent-industries.png';
import agroLogo from '../assets/clients/agro-grown.png';
import sankalpLogo from '../assets/clients/sankalp-textile.svg';
import shyamLogo from '../assets/clients/shyam-printing.png';
import talosysLogo from '../assets/clients/talosys-communications.webp';
import talosysWordmark from '../assets/clients/talosys-communications-wordmark.png';

export const site = {
  name: 'Twinflow',
  legalName: 'Twinflow Solutions',
  url: 'https://www.twinflowsolutions.com',
  // What Google shows as the blue link (keep it under ~60 characters) and the grey text below it
  // (under ~155). Both name the city so the site can rank for searches like "website developer Ahmedabad":
  // keep them in step with `location`.
  title: 'Twinflow Solutions | Website & App Development, Ahmedabad',
  description:
    'Web design and development studio in Ahmedabad. We design UI/UX and build fast websites, SaaS products and mobile apps. See 8 live client projects.',
  // TODO (optional): the code from Google Search Console's "HTML tag" method, e.g. 'AbC123…'.
  // Not needed if your friend verifies the domain with a DNS TXT record instead (recommended).
  googleSiteVerification: '',
  email: 'contact@twinflowsolutions.com', // TODO: make sure this mailbox exists (or forwards to an inbox you read)
  // TODO: the studio's WhatsApp Business number, digits only with country code, e.g. '919876543210'.
  // When set, WhatsApp buttons appear in the contact section and the footer.
  whatsapp: '',
  // TODO: a studio phone number to show, e.g. '+91 98765 43210'. Empty hides the call buttons.
  phone: '',
  // TODO: free access key from https://web3forms.com (sign up with the studio email).
  // When set, the contact form sends enquiries straight to your inbox. When empty, it opens the visitor's email app.
  formAccessKey: '',
  bookingUrl: '', // TODO: optional Cal.com / Calendly link. When empty, "Book a call" opens an email instead.
  location: 'Ahmedabad, India', // TODO: confirm, or set to '' to hide
  socials: [
    // Company pages only, never personal profiles. Entries with an empty url are hidden.
    { label: 'LinkedIn', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'Behance', url: '' },
  ],
};

/** Click-to-chat link with a friendly first message, or '' when no WhatsApp number is set. */
export const whatsappLink = (text = "Hi Twinflow, I'd like to talk about a project.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : '';

/** tel: link for the phone number, or '' when none is set. */
export const phoneLink = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '';

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Studio', href: '#studio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

/* ---------------------------------------------------------------- Clients */

export interface Client {
  name: string;
  /** Compact colour logo, used in the small tile on each project card */
  logo: ImageMetadata;
  /** Full colour logo for the logo strip, when it differs from `logo` (e.g. symbol + name) */
  wordmark?: ImageMetadata;
  /** The background the client's logo sits on in their own site header */
  brand: string;
  /** Text colour for the name, when the name is shown beside a symbol-only logo */
  ink?: string;
}

export const clients = {
  atri: { name: 'Maharshi Atri Tapovan', logo: atriLogo, brand: '#ffffff', ink: '#1f2a5c' },
  bhagwati: { name: 'Bhagwati Primepack', logo: bhagwatiLogo, wordmark: bhagwatiWordmark, brand: '#fcf8f0' },
  toolent: { name: 'Toolent Industries', logo: toolentLogo, brand: '#011c3f' },
  agro: { name: 'Agro Grown', logo: agroLogo, brand: '#243d24' },
  sankalp: { name: 'Sankalp Textile', logo: sankalpLogo, brand: '#020234' },
  shyam: { name: 'Shyam Printing', logo: shyamLogo, brand: '#ffffff' },
  talosys: { name: 'Talosys Communications', logo: talosysLogo, wordmark: talosysWordmark, brand: '#ffffff' },
} satisfies Record<string, Client>;

/** Square-ish logos are drawn taller than wide wordmarks. */
export const logoShape = (img: ImageMetadata) => (img.width / img.height < 1.5 ? 'square' : 'wide');

export type ClientKey = keyof typeof clients;

/* ---------------------------------------------------------------- Projects */

export type ProjectType = 'static' | 'dynamic' | 'saas';

export const projectTypes: Record<ProjectType, { label: string; short: string }> = {
  static: { label: 'Static websites', short: 'Static' },
  dynamic: { label: 'Dynamic websites', short: 'Dynamic' },
  saas: { label: 'SaaS & web apps', short: 'SaaS' },
};

export interface Project {
  slug: string;
  client: ClientKey;
  industry: string;
  type: ProjectType;
  title: string;
  summary: string;
  /** what we delivered */
  scope: string[];
  /** technologies used */
  stack: string[];
  url: string;
  linkLabel?: string;
  image: ImageMetadata;
  secondary?: { image: ImageMetadata; url: string };
  featured?: boolean;
}

/**
 * Types and stacks were read from each live site's code. TODO: correct anything that's off
 * (for example a backend or CMS that isn't visible from the outside).
 */
export const projects: Project[] = [
  {
    slug: 'atri-tapovan-portal',
    client: 'atri',
    industry: 'Residential school · Gandhinagar',
    type: 'saas',
    featured: true,
    title: 'A portal that runs the school office.',
    summary:
      'School-office software behind the Atri Tapovan website. Admins manage student records and publish results. Students and parents sign in with an invite to see fees and marks.',
    scope: ['Admin panel', 'Student & parent portal', 'Fees & results', 'Invite-based sign-in'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'REST API', 'Role-based auth', 'Vercel'],
    url: 'https://atritapovan.com/login',
    linkLabel: 'Open portal',
    image: atriPortal,
    secondary: { image: atriSite, url: 'https://atritapovan.com/' },
  },
  {
    slug: 'atri-tapovan',
    client: 'atri',
    industry: 'Residential school · Gandhinagar',
    type: 'dynamic',
    title: 'A school that parents understand in one visit.',
    summary:
      'Website for a gurukul-inspired residential school for boys. It covers academics, campus life, hostel and admissions, and its enquiry form posts to the school’s own API.',
    scope: ['School website', 'Admissions enquiry', 'Campus & hostel pages'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'REST API', 'Vercel'],
    url: 'https://atritapovan.com/',
    image: atriSite,
  },
  {
    slug: 'bhagwati-primepack',
    client: 'bhagwati',
    industry: 'Packaging supplier',
    type: 'static',
    title: 'A packaging catalogue organised by marketplace.',
    summary:
      'Product catalogue for an e-commerce packaging supplier, organised by Amazon, Flipkart, Meesho and Myntra specs. Every product has its own page and size chart, and bulk buyers can request a quote.',
    scope: ['Product catalogue', 'Product pages', 'Size charts', 'Quote requests'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Web3Forms', 'Vercel'],
    url: 'https://www.bhagwatiprimepack.com/',
    image: bhagwatiShot,
  },
  {
    slug: 'toolent-industries',
    client: 'toolent',
    industry: 'Carbide cutting tools · Ahmedabad',
    type: 'static',
    title: 'A precise catalogue for precision tools.',
    summary:
      'Six product categories and 30+ carbide tools, alongside the industries Toolent serves, from automotive to precision components. Enquiries go through a serverless API.',
    scope: ['Product catalogue', 'Industries', 'Enquiry form'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Radix UI', 'React Router', 'Serverless API', 'Vercel'],
    url: 'https://www.toolentindustries.com/',
    image: toolentShot,
  },
  {
    slug: 'agro-grown',
    client: 'agro',
    industry: 'Herbal ingredient manufacturer',
    type: 'static',
    title: 'An ingredient library buyers can browse fast.',
    summary:
      'Catalogue for a maker of botanical extracts, cold-pressed oils and superfoods, grouped by ingredient family and showing every format a product comes in.',
    scope: ['Ingredient catalogue', 'Product families', 'Export enquiries'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Web3Forms', 'Vercel'],
    url: 'https://www.theagrogrown.com/',
    image: agroShot,
  },
  {
    slug: 'sankalp-textile',
    client: 'sankalp',
    industry: 'Leno gauze manufacturer & exporter',
    type: 'static',
    title: 'One product, pitched for export buyers.',
    summary:
      'Website for a leno gauze manufacturer that supplies healthcare. Product specs come first, then the quality process, then a quote flow for bulk orders backed by a serverless email API.',
    scope: ['Company website', 'Product specs', 'Quote requests'],
    stack: ['React', 'Vite', 'React Router', 'Serverless API', 'Vercel'],
    url: 'https://www.sankalptextile.com/',
    image: sankalpShot,
  },
  {
    slug: 'shyam-printing',
    client: 'shyam',
    industry: 'Printing & packaging · Ahmedabad',
    type: 'static',
    title: 'Print services, presented in full colour.',
    summary:
      'Website for an Ahmedabad printing house covering offset printing, product packaging and creative design, with a portfolio, testimonials and a quotation form.',
    scope: ['Services website', 'Portfolio', 'Quotation form'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'EmailJS', 'Vercel'],
    url: 'https://www.shyamprinting.com/',
    image: shyamShot,
  },
  {
    slug: 'talosys-communications',
    client: 'talosys',
    industry: 'BPO & call centre',
    type: 'static',
    title: 'Seven outsourcing services, explained in one scroll.',
    summary:
      'Website for a BPO and call-centre company. It covers seven services, from cold calling to live chat, explains why clients choose them, and captures consultation requests. Every page has its own SEO tags.',
    scope: ['Services website', 'Service pages', 'Lead capture'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'React Helmet', 'Vercel'],
    url: 'https://talosys-communications-web.vercel.app/',
    image: talosysShot,
  },
];

/** Every technology across our projects, most used first */
export const stackSummary = (() => {
  const counts = new Map<string, number>();
  for (const p of projects) for (const t of p.stack) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
})();

/* ---------------------------------------------------------------- Hero */

export const heroStats = [
  { value: projects.length, suffix: '', label: 'Live projects, from company sites to SaaS' },
  { value: 3, suffix: '', label: 'Kinds of builds: static, dynamic & SaaS' },
  { value: 2, suffix: '', label: 'Founders on every project' },
  { value: 0, suffix: '', label: 'Middlemen between you and us' },
];

/* ---------------------------------------------------------------- Services */

export type ServiceKey = ProjectType | 'design' | 'mobile' | 'motion';

export const services: { key: ServiceKey; title: string; text: string; points: string[] }[] = [
  {
    key: 'design',
    title: 'UI/UX design',
    text: 'We design the product before we build it: user flows, wireframes and polished screens for web and mobile.',
    points: ['User flows & wireframes', 'Web & app UI design', 'Clickable prototypes'],
  },
  {
    key: 'static',
    title: 'Static websites',
    text: 'Fast, secure company websites for manufacturers, exporters and service businesses.',
    points: ['Company & product sites', 'Landing pages', 'SEO-ready from day one'],
  },
  {
    key: 'dynamic',
    title: 'Dynamic websites',
    text: 'Websites with a database and admin panel behind them, so your team can update content themselves.',
    points: ['CMS & admin panels', 'Product catalogues', 'Enquiry & quote flows'],
  },
  {
    key: 'saas',
    title: 'SaaS & web apps',
    text: 'Portals, dashboards and products with logins, roles and real data behind them.',
    points: ['Admin dashboards', 'Customer & student portals', 'Auth, roles & payments'],
  },
  {
    key: 'mobile',
    title: 'Mobile apps',
    text: 'iOS and Android apps, designed and built to work with your website or platform.',
    points: ['iOS & Android', 'App UI/UX design', 'API & backend integration'],
  },
  {
    key: 'motion',
    title: 'Motion & interaction',
    text: 'Scroll animation and micro-interactions that guide attention instead of stealing it.',
    points: ['Scroll storytelling', 'Micro-interactions', 'Performance-safe animation'],
  },
];

/* ---------------------------------------------------------------- Studio */

export const studioValues = [
  {
    title: 'A direct line to the makers',
    text: 'You talk to the people drawing the screens and writing the code, so nothing gets lost in a brief.',
  },
  {
    title: 'Design and code, side by side',
    text: 'UI design and development happen together, so what you approve is exactly what gets built.',
  },
  {
    title: 'Fast, modern builds',
    text: 'React, Vite and Tailwind CSS on fast global hosting. Sites load quickly and are easy to extend later.',
  },
  {
    title: 'Here after launch',
    text: 'Updates, new pages and new features whenever your business needs them.',
  },
];

/* ---------------------------------------------------------------- Process */

export const steps = [
  {
    title: 'Discover',
    text: 'A call to understand your business, your customers and what the product has to achieve. You get a clear scope, timeline and quote.',
  },
  {
    title: 'Design',
    text: 'User flows and wireframes first, then full UI designs in your brand. You review real screens, not mood boards.',
  },
  {
    title: 'Build',
    text: 'Website, SaaS or mobile app, built fast, responsive and SEO-ready. You follow progress on a live preview link.',
  },
  {
    title: 'Launch & grow',
    text: 'Domain, hosting, analytics and handover. After launch we stay on for updates and new features.',
  },
];

export const manifesto =
  'Most projects pass through five people before anything gets built. At Twinflow, the two people on your first call are the two people who design, build and launch your product.';

export const contactTypes = ['Website', 'SaaS / web app', 'Mobile app', 'UI/UX design', 'Not sure yet'];
