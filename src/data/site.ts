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

/** The main menu. Every item is a page of its own, so Google can index and rank each one. */
export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Process', href: '/process/' },
  { label: 'Contact', href: '/contact/' },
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
    /** What you have at the end of the step (shown on the /process/ page) */
    get: ['A call about your business, customers and goals', 'A clear scope, timeline and quote', 'Our pick: static or dynamic website, web app or mobile app'],
  },
  {
    title: 'Design',
    text: 'User flows and wireframes first, then full UI designs in your brand. You review real screens, not mood boards.',
    get: ['User flows and wireframes', 'Full UI designs in your brand, for phone and desktop', 'A clickable prototype to review with your team'],
  },
  {
    title: 'Build',
    text: 'Website, SaaS or mobile app, built fast, responsive and SEO-ready. You follow progress on a live preview link.',
    get: ['A live preview link to follow progress', 'Fast, responsive, SEO-ready pages', 'Forms, admin panels and integrations your product needs'],
  },
  {
    title: 'Launch & grow',
    text: 'Domain, hosting, analytics and handover. After launch we stay on for updates and new features.',
    get: ['Domain, hosting and analytics set up', 'A handover of everything you need', 'Updates, new pages and new features after launch'],
  },
];

export const manifesto =
  'Most projects pass through five people before anything gets built. At Twinflow, the two people on your first call are the two people who design, build and launch your product.';

export const contactTypes = ['Website', 'SaaS / web app', 'Mobile app', 'UI/UX design', 'Not sure yet'];

/* ---------------------------------------------------------------- Service pages */

/** "Ahmedabad" from `site.location`, or '' when the location is hidden. Service page titles and copy use it. */
export const city = site.location.split(',')[0].trim();
const inCity = city ? ` in ${city}` : '';
const websiteCount = projects.filter((p) => p.type !== 'saas').length;
const costAnswer = (what: string) =>
  `It depends on ${what}. After a first call you get a clear scope, timeline and quote, before any work starts.`;

export interface ServicePage {
  /** The page lives at /services/<slug>/ */
  slug: string;
  /** The service cards on the home page that link here */
  keys: ServiceKey[];
  /** Short name for links and breadcrumbs */
  name: string;
  /** The phrase people search for. The page's main heading and Google title are this plus the city. */
  heading: string;
  /** Google's grey text under the link: keep it under ~155 characters */
  description: string;
  intro: string;
  /** What's included */
  deliverables: { title: string; text: string }[];
  /** The kinds of businesses and products it suits */
  goodFor: string[];
  /** Projects shown as proof, by slug. A featured project takes a full row, the others sit two per row. */
  work: string[];
  faqs: { q: string; a: string }[];
  /** The option already ticked in the contact form at the bottom of the page */
  contactType: string;
}

export const servicePages: ServicePage[] = [
  {
    slug: 'website-development',
    keys: ['static', 'dynamic'],
    name: 'Website development',
    heading: 'Website design & development',
    description: `Website design and development${inCity}. Fast, SEO-ready company websites and product catalogues, with an admin panel when you need one.`,
    intro: `We design and build company websites for manufacturers, exporters, schools and service businesses. ${websiteCount} of our ${projects.length} live projects are websites, from fast static sites to dynamic ones your team updates from an admin panel.`,
    deliverables: [
      { title: 'Design first', text: 'Wireframes and full page designs in your brand, for phone and desktop, before any code is written.' },
      { title: 'Static company websites', text: 'Company, product and landing pages that load fast, stay secure and need almost no upkeep.' },
      { title: 'Dynamic websites', text: 'A database and admin panel behind the site, so your team can add products, news or results themselves.' },
      { title: 'Catalogues & enquiries', text: 'Product catalogues, size charts and spec sheets, with enquiry and quote forms that land in your inbox.' },
      { title: 'SEO-ready from day one', text: 'Page titles and descriptions, a sitemap, structured data and fast, mobile-first pages, so Google can find and understand every page.' },
      { title: 'Launch & after', text: 'Domain, hosting and analytics set up for you, then updates and new pages whenever your business needs them.' },
    ],
    goodFor: ['Manufacturers & exporters', 'Schools & institutes', 'Service businesses', 'Product catalogues', 'Landing pages', 'Website redesigns'],
    work: ['atri-tapovan', 'toolent-industries', 'bhagwati-primepack', 'shyam-printing'],
    faqs: [
      {
        q: "What's the difference between a static and a dynamic website?",
        a: 'A static website is a set of fast, ready-made pages, ideal when the content changes a few times a year. A dynamic website has a database and an admin panel behind it, so your team can add products, news or results without calling us. We recommend one after the first call.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every site we build is SEO-ready: clear page titles and descriptions, a sitemap, structured data, image descriptions and fast, mobile-first pages. Ranking also depends on your content, reviews and links from other sites, and we tell you what will help most for your business.',
      },
      {
        q: 'Can you redesign our existing website?',
        a: "Yes. We keep what works on your current site, then redesign and rebuild it on a fast, modern stack, keeping your page addresses where we can so you don't lose your place on Google.",
      },
      { q: 'How much does a website cost, and how long does it take?', a: costAnswer('the number of pages and what the site has to do') },
      {
        q: `Do you only work with businesses${inCity || ' near you'}?`,
        a: 'No. Calls, design reviews and the live preview link all work online, so we can work with you wherever you are.',
      },
    ],
    contactType: 'Website',
  },
  {
    slug: 'ui-ux-design',
    keys: ['design', 'motion'],
    name: 'UI/UX design',
    heading: 'UI/UX design services',
    description: `UI/UX design studio${inCity}. User flows, wireframes, clickable prototypes and polished screens for websites, SaaS products and mobile apps.`,
    intro:
      'We design the product before we build it. You review real screens for phone and desktop, not mood boards, and because the same two people design and develop it, what you approve is exactly what gets built.',
    deliverables: [
      { title: 'User flows', text: 'How each kind of user moves through the product, from the first visit to the task they came to do.' },
      { title: 'Wireframes', text: 'The layout of every key screen, agreed before colour and polish, so changes are quick.' },
      { title: 'UI design in your brand', text: 'Full screens in your colours, type and tone, for phone, tablet and desktop.' },
      { title: 'Clickable prototypes', text: 'Tap through the design like the real thing, and show it to your team before a line of code is written.' },
      { title: 'Built by the designers', text: "No hand-off to a separate team: we build what we designed, so details don't get lost." },
      { title: 'Motion & interaction', text: 'Scroll animation and micro-interactions that guide attention instead of stealing it.' },
    ],
    goodFor: ['New websites', 'SaaS dashboards & portals', 'Mobile app screens', 'Admin panels', 'Landing pages', 'Redesigns'],
    work: ['atri-tapovan-portal', 'bhagwati-primepack', 'talosys-communications'],
    faqs: [
      {
        q: 'Can you design only, without development?',
        a: 'Yes. You can hire us just for UI/UX design and get the screens and a clickable prototype to build with your own team. If we build it too, nothing gets lost between design and code.',
      },
      {
        q: 'How do we review the designs?',
        a: 'You review real screens and a clickable prototype on your own phone and computer, and we revise them with you before anything is built.',
      },
      {
        q: 'What do you need from us to start?',
        a: "A first call about your business, your customers and what the product has to achieve. Your logo, brand colours and examples you like help, but they aren't required.",
      },
      { q: 'How much does UI/UX design cost?', a: costAnswer('how many screens and flows the product needs') },
    ],
    contactType: 'UI/UX design',
  },
  {
    slug: 'saas-development',
    keys: ['saas'],
    name: 'SaaS & web apps',
    heading: 'SaaS & web app development',
    description: `SaaS and web app development${inCity}. Portals, dashboards and admin panels with secure sign-in, roles and real data, designed and built in-house.`,
    intro:
      'We design and build software that runs part of your business: admin panels, customer and student portals, dashboards and full SaaS products, with secure sign-in, roles and real data behind them.',
    deliverables: [
      { title: 'Admin panels & dashboards', text: "Manage records, publish updates and see what's happening, without juggling spreadsheets." },
      { title: 'Customer & student portals', text: 'Each user signs in to see their own fees, orders, results or documents.' },
      { title: 'Sign-in, roles & permissions', text: 'Invite-only or open sign-up, with each role seeing only what it should.' },
      { title: 'Payments', text: 'Online payments and invoices, when your product needs them.' },
      { title: 'APIs & integrations', text: 'APIs that connect your product to your website, a mobile app or the tools you already use.' },
      { title: 'Fast, modern stack', text: 'React, Vite and Tailwind CSS on fast global hosting, so the product is quick to use and easy to extend.' },
    ],
    goodFor: ['School & institute software', 'Client portals', 'Internal tools', 'Dashboards & reports', 'Order & booking systems', 'MVPs for new SaaS ideas'],
    work: ['atri-tapovan-portal'],
    faqs: [
      {
        q: "What's the difference between a website and a web app?",
        a: 'A website mostly shows information. A web app lets people sign in and do things: manage records, see their own data, place orders or pay. Many products need both, and we build both.',
      },
      {
        q: 'Can you build an MVP for a new SaaS idea?',
        a: 'Yes. We start with the few features your first users need, design and build them properly, and grow the product from there.',
      },
      {
        q: 'Is our data secure?',
        a: 'Every app gets secure sign-in, and roles so each user sees only what they should. We talk through any extra requirements your business has, such as where the data is stored, before we build.',
      },
      { q: 'How much does a web app cost?', a: costAnswer('the features, the kinds of users and the data the app has to handle') },
    ],
    contactType: 'SaaS / web app',
  },
  {
    slug: 'mobile-app-development',
    keys: ['mobile'],
    name: 'Mobile apps',
    heading: 'Mobile app development',
    description: `Mobile app development${inCity}. iOS and Android apps with UI/UX design and backend integration, built to work with your website or platform.`,
    intro:
      'We design and build iOS and Android apps that work with your website or platform: the same accounts, the same data and the same brand, designed by the people who build them.',
    deliverables: [
      { title: 'App UI/UX design', text: 'User flows, screens and a clickable prototype you can try on your own phone.' },
      { title: 'iOS & Android', text: 'Apps for iPhone and Android phones, designed around how people use each.' },
      { title: 'API & backend integration', text: 'Connected to your website, SaaS product or a new backend, so your data stays in one place.' },
      { title: 'Accounts & features', text: 'Sign-in, roles and the features your users need, such as orders, bookings or notifications.' },
      { title: 'Smooth and fast', text: 'Quick screens and gentle animation on everyday phones, not just the latest ones.' },
      { title: 'Launch & after', text: 'We help you publish to the App Store and Google Play, then stay on for updates and new features.' },
    ],
    goodFor: ['Companion apps for your website', 'Customer & student apps', 'Sales & field team apps', 'Ordering & booking apps', 'Apps for SaaS products', 'App redesigns'],
    work: [],
    faqs: [
      {
        q: 'Should we start with iOS or Android?',
        a: "Usually both, but it depends on your customers. Most phones in India run Android, so for many businesses it's the place to start. We recommend one after the first call.",
      },
      {
        q: 'Can the app use our existing website or software?',
        a: 'Yes. The app can connect to your website, SaaS product or existing system through an API, so your customers use the same account everywhere.',
      },
      {
        q: 'Who publishes the app to the stores?',
        a: "We set up the App Store and Google Play listings with you and handle the release. The developer accounts are in your company's name, so the app stays yours.",
      },
      { q: 'How much does a mobile app cost?', a: costAnswer('the screens, the features and whether a backend already exists') },
    ],
    contactType: 'Mobile app',
  },
];

/** The service page a home-page service card links to, if any */
export const servicePageFor = (key: ServiceKey) => servicePages.find((p) => p.keys.includes(key));

/** "Website design & development in Ahmedabad" */
export const serviceHeading = (page: ServicePage) => `${page.heading}${inCity}`;

/* ---------------------------------------------------------------- Main pages */

const clientCount = Object.keys(clients).length;

/**
 * Google's blue link (keep it under ~60 characters) and grey text (under ~155) for each main page.
 * Each one names what people search for, so every page can rank for its own phrases.
 */
export const pageMeta = {
  work: {
    title: 'Portfolio: Websites & Apps We Built | Twinflow Solutions',
    description: `${projects.length} live websites and web apps we designed and built for manufacturers, exporters, a school and service businesses. Open any of them and try it.`,
  },
  services: {
    title: `Web Design & Development Services${inCity} | Twinflow`,
    description: `UI/UX design, website development, SaaS and mobile app development${inCity}. One two-founder studio designs and builds it, start to finish.`,
  },
  about: {
    title: `About Twinflow Solutions | Web Design Studio${city ? `, ${city}` : ''}`,
    description: `Twinflow Solutions is a two-founder design and development studio${inCity}. The people on your first call design, build and launch your product.`,
  },
  process: {
    title: 'Our Process: How We Design & Build Websites | Twinflow',
    description:
      'How we work, in four steps: discover, design, build and launch. You get a clear scope and quote, review real screens and follow progress on a live preview.',
  },
  contact: {
    title: `Contact Us | Website & App Quote${inCity} | Twinflow`,
    description:
      'Tell us about your website, web app or mobile app project. We reply within one working day with next steps and a rough timeline.',
  },
};

/** The projects shown on the home page; the /work/ page shows all of them. The featured one takes a full row. */
export const homeWork = ['atri-tapovan-portal', 'bhagwati-primepack', 'toolent-industries', 'sankalp-textile', 'shyam-printing'];

/** Work page intro, built from the project list so the numbers stay right */
export const workIntro = `${projects.length} live projects for ${clientCount} clients: company websites and product catalogues, a dynamic school website and a SaaS portal with real logins. We designed and built every one, so open any of them and try it.`;

/** The kinds of businesses we've built for, from the projects above */
export const industries = ['Manufacturers & exporters', 'Schools & institutes', 'Printing & packaging', 'BPO & service businesses'];

export const servicesFaqs = [
  {
    q: 'Which service do I need?',
    a: 'Tell us what you want the website or app to do. After the first call we recommend a static website, a dynamic website with an admin panel, a web app or a mobile app, and explain why.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'Mostly React, Vite and Tailwind CSS on fast global hosting such as Vercel, with REST APIs and serverless functions behind forms, portals and admin panels. The stack across our live projects is listed above.',
  },
  {
    q: 'Do you look after the website or app after launch?',
    a: 'Yes. We stay on for updates, new pages and new features whenever your business needs them.',
  },
  {
    q: `Do you work with clients outside ${city || 'your city'}?`,
    a: 'Yes. Calls, design reviews and the live preview link all work online, so we can work with you wherever you are.',
  },
];

export const processFaqs = [
  {
    q: 'How long does a project take?',
    a: 'It depends on the size of the project. After the first call you get a clear timeline, together with the scope and the quote, before any work starts.',
  },
  {
    q: 'How much does a website or app cost?',
    a: 'It depends on what it has to do: the number of pages, the features and the data behind it. You get a clear scope and quote before any work starts, so there are no surprises.',
  },
  {
    q: 'How do we follow progress?',
    a: 'You review real screens during design, then follow the build on a live preview link, on your own phone and computer.',
  },
  {
    q: 'What happens after launch?',
    a: 'We set up the domain, hosting and analytics, hand everything over, and stay on for updates and new features whenever your business needs them.',
  },
];

/** "What happens next" on the contact page */
export const nextSteps = [
  { title: 'We reply within one working day', text: 'With a few questions, next steps and a rough timeline.' },
  { title: 'A first call', text: 'About your business, your customers and what the website or app has to achieve.' },
  { title: 'A clear scope and quote', text: 'You know exactly what you get, by when and for how much, before any work starts.' },
];
