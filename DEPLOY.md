# Deploying the Twinflow site on Vercel

The site is a static Astro build, so Vercel needs no adapter, no server and no environment variables. Pushing to GitHub publishes a new version automatically.

**Staying anonymous:** create the GitHub and Vercel accounts as the studio (for example a GitHub organisation and a Vercel team named `twinflow`), not under your personal names. Vercel preview links include the account or team name, and a public repository shows its owner.

---

## 1. Before the first deploy

Open `src/data/site.ts` and fill in the `TODO` values you have now. Anything left empty is hidden, so the site still works without them:

| Setting | What it does |
| --- | --- |
| `email` | Shown in Contact and the footer (needs the mailbox from step 5) |
| `whatsapp` | Digits with country code, e.g. `919876543210`. Adds WhatsApp buttons in the Contact section and the footer |
| `phone` | e.g. `+91 98765 43210`. Adds "Call" buttons |
| `formAccessKey` | Web3Forms key (step 6). Makes the form deliver enquiries to your inbox |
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

**Commit email:** Vercel's free plan only deploys commits whose email belongs to the GitHub account that owns the project, and blocks the rest ("Deployment Blocked … could not be matched to a GitHub account"). This repo commits as `Twinflow Solutions` with that account's private noreply address (GitHub → Settings → Emails), set in this folder only, so no personal email appears in the history:

```powershell
git config user.email "ID+USERNAME@users.noreply.github.com"
```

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
2. In the Vercel project: **Settings → Domains → Add**, type `twinflowsolutions.com`. Also add `www.twinflowsolutions.com` and set it to **redirect** to `twinflowsolutions.com`.
3. Vercel then shows the DNS records to create. At your registrar's DNS page, add exactly those values:

   | Type | Name | Value |
   | --- | --- | --- |
   | `A` | `@` | the IP shown in Vercel (it differs per project, e.g. `76.76.21.21` or `216.198.79.1`, so copy yours) |
   | `CNAME` | `www` | the target shown in Vercel (e.g. `xxxxxxxx.vercel-dns-017.com`) |

   Delete any other `A` / `AAAA` records on `@` (registrar "parking" pages). Don't touch `MX` or `TXT` records you use for email.
4. Wait until Vercel shows **Valid Configuration** (usually minutes, sometimes a few hours). HTTPS is set up automatically.
5. For `twinflow.in`: add it to the same project, set it to redirect to `twinflowsolutions.com`, and add its DNS records the same way.

The site's address for search engines and link previews follows Vercel's production domain on its own (`astro.config.mjs`): it uses the vercel.app address until you add the domain, and the domain from the next deploy after. After adding the domain, click **Redeploy** once (or push any change) so the pages pick it up.

## 5. Studio email (hello@twinflowsolutions.com)

Vercel hosts the website, not email. Pick one:

- **Zoho Mail** (has a free plan for small teams) or **Google Workspace** for a real inbox, or
- **Email forwarding** from your registrar (or ImprovMX) to forward `hello@` to an inbox you already use.

The provider gives you `MX` and `TXT` records. Add them at the same DNS page as step 4; they don't conflict with the Vercel records.

## 6. Make the contact form deliver to your inbox

1. Go to [web3forms.com](https://web3forms.com), enter the studio email, and copy the access key they send.
2. Paste it into `formAccessKey` in `src/data/site.ts`, then commit and push (step 7).
3. Send yourself a test enquiry from the live site, on your phone.

Without a key the form still works: it opens the visitor's email app with the message filled in.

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
- **Google:** add the domain in [Google Search Console](https://search.google.com/search-console), verify it with the DNS `TXT` record it gives you, and request indexing for the home page.
- **Speed check:** run [PageSpeed Insights](https://pagespeed.web.dev) on the live URL (it tests mobile first).
