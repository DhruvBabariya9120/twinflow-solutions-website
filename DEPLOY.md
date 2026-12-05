# Deploying the Twinflow site on Vercel

The pages are a static Astro build. The one exception is the contact form's `/api/enquiry` endpoint, which runs as a Vercel function (through the `@astrojs/vercel` adapter) and needs the three environment variables in step 6. Pushing to GitHub publishes a new version automatically.

**Staying anonymous:** create the GitHub and Vercel accounts as the studio (for example a GitHub organisation and a Vercel team named `twinflow`), not under your personal names. Vercel preview links include the account or team name, and a public repository shows its owner.

---

## 1. Before the first deploy

Open `src/data/site.ts` and fill in the `TODO` values you have now. Anything left empty is hidden, so the site still works without them:

| Setting | What it does |
| --- | --- |
| `email` | Shown in Contact and the footer (needs the mailbox from step 5) |
| `whatsapp` | Digits with country code, e.g. `919876543210`. Adds WhatsApp buttons in the Contact section and the footer |
| `phone` | e.g. `+91 98765 43210`. Adds "Call" buttons |
| `location`, `bookingUrl`, `socials` | Optional |

Then check that it builds:

```powershell
npm run build
```

## 2. Put the code on GitHub

1. On github.com, create a **private** repository named `twinflow-website` (no README or .gitignore, since the project already has them).
2. In the project folder, run these one at a time (replace `YOUR-ORG`):

```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Twinflow website"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/YOUR-ORG/twinflow-website.git
```
```powershell
git push -u origin main
```

**Commit email:** Vercel's free plan only deploys commits whose email belongs to the GitHub account that owns the Vercel project, and blocks the rest ("Deployment Blocked … could not be matched to a GitHub account"). So:

- The owner commits with an email on their GitHub account. The private noreply address (GitHub → Settings → Emails) keeps a personal email out of the history:

  ```powershell
  git config user.email "ID+USERNAME@users.noreply.github.com"
  ```
- Changes from anyone else come in as a pull request, and the owner merges it on GitHub with **Create a merge commit**. That merge commit is the owner's, so Vercel deploys it. (Squash or rebase would keep the other person as author, and Vercel would block it.)

## 3. Import the project into Vercel

1. Go to [vercel.com](https://vercel.com), sign up with the studio's GitHub account.
2. **Add New → Project**, pick `twinflow-website`, click **Import**.
3. Vercel detects **Astro**. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
   - No environment variables are needed.
4. Click **Deploy**. After about a minute the site is live at a `*.vercel.app` address.
5. If the build complains about Node, open **Settings → Build and Deployment → Node.js Version** and pick **22.x** or **24.x**. Astro 7 needs Node 22.23.4 or newer.

## 4. Connect twinflowsolutions.com

1. Buy `twinflowsolutions.com` (and optionally `twinflow.in`) from any registrar (GoDaddy, Hostinger, Namecheap, Cloudflare…), or inside Vercel under **Domains → Buy**.
2. In the Vercel project: **Settings → Domains → Add**, type `twinflowsolutions.com`, and keep Vercel's recommended option: **www.twinflowsolutions.com is the main address, and twinflowsolutions.com redirects to it**. This is how the domain is set up now, and the site tells Google the same (`site` in `astro.config.mjs`), so if you ever swap them, change it there too.
3. Vercel then shows the DNS records to create. At your registrar's DNS page, add exactly those values:

   | Type | Name | Value |
   | --- | --- | --- |
   | `A` | `@` | the IP shown in Vercel (it differs per project, e.g. `76.76.21.21` or `216.198.79.1`, so copy yours) |
   | `CNAME` | `www` | the target shown in Vercel (e.g. `xxxxxxxx.vercel-dns-017.com`) |

   Delete any other `A` / `AAAA` records on `@` (registrar "parking" pages). Don't touch `MX` or `TXT` records you use for email.
4. Wait until Vercel shows **Valid Configuration** (usually minutes, sometimes a few hours). HTTPS is set up automatically.
5. For `twinflow.in`: add it to the same project, set it to redirect to `twinflowsolutions.com`, and add its DNS records the same way.

The site's address for search engines and link previews is fixed to `https://www.twinflowsolutions.com` in `astro.config.mjs`. `vercel.json` also sends anyone (and Google) who opens the project's own address, `twinflow-solutions-website.vercel.app`, to the same page on the domain, so Google never sees two copies of the site. Preview links for branches keep working as before.

## 5. Studio email (contact@twinflowsolutions.com)

Vercel hosts the website, not email. Pick one:

- **Zoho Mail** (has a free plan for small teams) or **Google Workspace** for a real inbox, or
- **Email forwarding** from your registrar (or ImprovMX) to forward `contact@` to an inbox you already use.

The provider gives you `MX` and `TXT` records. Add them at the same DNS page as step 4; they don't conflict with the Vercel records.

## 6. Make the contact form deliver to your inbox

The form sends enquiries through [Resend](https://resend.com).

1. Sign up at resend.com, add and verify the domain (`twinflowsolutions.com`) under **Domains** by adding the DNS records it shows, then create an API key under **API Keys**.
2. In Vercel → Project → **Settings → Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the `re_…` key |
   | `FROM_MAIL` | sender on the verified domain, e.g. `Twinflow Website <hello@twinflowsolutions.com>` |
   | `TO_MAIL` | the inbox that receives enquiries (comma-separate for several) |

3. Redeploy, then send yourself a test enquiry from the live site, on your phone. Replying to the email replies to the visitor.

For local development, copy `.env.example` to `.env` and fill in the same values. Until the domain is verified you can test with `FROM_MAIL=onboarding@resend.dev`, which only delivers to the email you signed up to Resend with.

If sending fails, the form opens the visitor's email app with the message filled in.

## 7. Updating the site later

Edit, check, then push. Vercel rebuilds and publishes on its own:

```powershell
npm run build
```
```powershell
git add .
```
```powershell
git commit -m "Describe the change"
```
```powershell
git push
```

Work pushed to another branch gets its own preview link, so you can check it before it goes to `main`.

## 8. After launch

- **Link preview:** send the site link to yourself on WhatsApp. It should show the Twinflow preview image (`public/og.png`).
- **Speed check:** run [PageSpeed Insights](https://pagespeed.web.dev) on the live URL (it tests mobile first).

## 9. Get found on Google

The code side is done: page title and description, canonical address, `sitemap-index.xml`, `robots.txt`, structured data (who the studio is, its services, logo and city), image descriptions and a 404 page that stays out of Google. What's left is telling Google the site exists:

1. **Google Search Console.** Open [search.google.com/search-console](https://search.google.com/search-console), sign in with the studio's Google account, choose **Domain**, and enter `twinflowsolutions.com`. Google gives you a `TXT` record: add it at the domain's DNS page (Hostinger), wait a few minutes, click **Verify**. This covers www and every page.
   - No access to DNS? Choose **URL prefix** instead, pick the **HTML tag** method, and paste the code from `content="…"` into `googleSiteVerification` in `src/data/site.ts`, then push.
2. **Submit the sitemap.** In Search Console → **Sitemaps**, enter `sitemap-index.xml` and click **Submit**.
3. **Ask Google to crawl the home page.** Paste `https://www.twinflowsolutions.com/` in the top search bar → **Request indexing**. A new site usually shows up for its own name within a few days to two weeks.
4. **Bing (its results also feed DuckDuckGo and Yahoo).** In [Bing Webmaster Tools](https://www.bing.com/webmasters), choose **Import from Google Search Console**. Takes a minute.
5. **Google Business Profile (the biggest win for "website developer Ahmedabad").** Create one at [business.google.com](https://business.google.com) as a **service-area business**: you can hide the street address, so no personal details are shown. Use the studio name, phone, website and the `brand/` logo, and ask happy clients for reviews there.
6. **Links from your clients.** A "Website by Twinflow" link in each client site's footer, and the studio's LinkedIn/Instagram pages (add them to `socials` in `site.ts`), help Google trust the new domain.

Check **Search Console → Pages** after a week: the home page should show as **Indexed**.
