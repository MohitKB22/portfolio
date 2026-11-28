# Deployment

Every path below produces the same site. Vercel is recommended because the
project uses Next.js server components, image optimisation and the `next/og`
runtime, all of which work there with zero configuration.

---

## 0. Push to GitHub first

```bash
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/MohitKB22/portfolio.git
git push -u origin main
```

---

## 1. Vercel (recommended)

### Dashboard

1. Go to <https://vercel.com/new> and import the repository.
2. Framework preset is detected as **Next.js** — leave the build settings alone.
3. Add environment variables (see the table below). At minimum set
   `NEXT_PUBLIC_SITE_URL` to your production URL.
4. Deploy.

### CLI

```bash
npm i -g vercel
vercel login
vercel            # preview deployment
vercel --prod     # production deployment
```

### What you get automatically

- Production deploys on every push to `main`
- Preview deployments with a unique URL for every pull request
- Vercel Analytics and Speed Insights (already wired in `src/app/layout.tsx`)
- Region `bom1` (Mumbai) — set in `vercel.json`, change if your audience is elsewhere

### Custom domain

Project → Settings → Domains → add your domain, then follow the DNS
instructions. **After adding it, update `NEXT_PUBLIC_SITE_URL` to the custom
domain and redeploy** — the sitemap, RSS feed, canonical URLs and OpenGraph tags
are all derived from that variable.

---

## 2. Netlify

`netlify.toml` is included and configures the official Next.js runtime plugin.

```bash
npm i -g netlify-cli
netlify login
netlify init      # link the repo
netlify deploy --prod
```

Set the same environment variables under Site configuration → Environment
variables.

---

## 3. Cloudflare Pages

1. Workers & Pages → Create → Pages → Connect to Git.
2. Build command: `npx @cloudflare/next-on-pages@1`
3. Build output directory: `.vercel/output/static`
4. Add a compatibility flag: `nodejs_compat` (Settings → Functions → Compatibility flags, for both Production and Preview).
5. Add the environment variables.

Local verification of the Cloudflare build:

```bash
npx @cloudflare/next-on-pages@1
npx wrangler pages dev .vercel/output/static --compatibility-flag=nodejs_compat
```

---

## 4. Docker (self-hosted)

The Dockerfile is a three-stage build producing a Next.js standalone server on
`node:22-alpine`, running as a non-root user with a healthcheck.

```bash
# Build
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.com -t mohit-portfolio .

# Run
docker run -p 3000:3000 --env-file .env.local mohit-portfolio
```

Or with Compose:

```bash
cp .env.example .env
docker compose up -d --build
docker compose logs -f
docker compose down
```

Behind a reverse proxy (nginx example):

```nginx
server {
  listen 443 ssl http2;
  server_name your-domain.com;

  location / {
    proxy_pass         http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header   Upgrade $http_upgrade;
    proxy_set_header   Connection 'upgrade';
    proxy_set_header   Host $host;
    proxy_set_header   X-Real-IP $remote_addr;
    proxy_set_header   X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
  }
}
```

---

## 5. Static export (GitHub Pages, S3, any static host)

The site uses server components and dynamic OG image generation, so a fully
static export requires two changes:

1. Add `output: 'export'` to `next.config.ts`.
2. Delete `src/app/api/` and set a static OG image in `src/lib/seo.ts`
   (`image: '/og.png'`), because route handlers cannot be exported.

```bash
npm run build     # emits ./out
```

Then publish `out/` to any static host. You lose live GitHub stats, dynamic OG
images and the contact endpoint (the form will show its "not connected" message
and the direct email link).

---

## Environment variables

| Variable               | Required | Where   | Purpose                                                        |
| ---------------------- | -------- | ------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | **Yes**  | Build   | Canonical URL for sitemap, RSS, canonical tags and OG metadata |
| `CONTACT_TO_EMAIL`     | No       | Runtime | Where contact messages go. Defaults to `profile.email`         |
| `RESEND_API_KEY`       | One of   | Runtime | Resend API key: enables real form delivery (recommended)       |
| `CONTACT_FROM_EMAIL`   | No       | Runtime | Sender for Resend; needs a verified domain                     |
| `EMAILJS_SERVICE_ID`   | One of   | Runtime | EmailJS service, used when Resend is not configured            |
| `EMAILJS_TEMPLATE_ID`  | One of   | Runtime | EmailJS template                                               |
| `EMAILJS_PUBLIC_KEY`   | One of   | Runtime | EmailJS public key                                             |
| `EMAILJS_PRIVATE_KEY`  | No       | Runtime | Needed only when EmailJS "Use Private Key" is on               |
| `GITHUB_TOKEN`         | No       | Runtime | Raises the GitHub API rate limit for the live stats panel      |
| `DOCKER_BUILD`         | No       | Build   | Set to `true` only in Docker builds; enables standalone output |

The contact variables are read only by the `/api/contact` route handler on the
server. Never add a `NEXT_PUBLIC_` prefix to them: that would ship the key to
every visitor's browser. After changing a runtime variable on Vercel, redeploy so
the functions pick it up.

### Contact form delivery

`/api/contact` validates the submission, checks a hidden honeypot field, rejects
submissions made in under three seconds, limits each connection to five messages
per ten minutes and refuses an identical message twice within ten minutes. It
answers 200 **only after the email provider confirms delivery**; the form shows
"Message sent" only for that response. Every other outcome shows a specific
error and a direct email link.

With no provider configured the endpoint answers 503 and the form tells the
visitor to email directly, so nothing is ever silently dropped or faked.

#### Option 1: Resend (recommended)

1. Create an account at <https://resend.com> **with the address that should
   receive messages** (for example `mohitbarse2230@gmail.com`). Without a
   verified domain, Resend only delivers to the account owner's address.
2. API Keys → Create API key with "Sending access". Copy it.
3. Vercel → Project → Settings → Environment Variables, for Production and
   Preview: `RESEND_API_KEY` = the key, `CONTACT_TO_EMAIL` = your address.
4. Redeploy, then send a test message from `/contact`.
5. Optional: verify your own domain in Resend and set `CONTACT_FROM_EMAIL`
   (for example `Portfolio <contact@yourdomain.com>`).

#### Option 2: EmailJS

1. Create an account at <https://dashboard.emailjs.com> and add an email
   service. Copy the **Service ID**.
2. Create a template that uses `from_name`, `from_email`, `reply_to`, `subject`
   and `message`, with "To email" set to your address (or `{{to_email}}`). Copy
   the **Template ID**.
3. Account → General: copy the **Public Key**.
4. Account → Security: turn on **Allow EmailJS API for non-browser
   applications**. If "Use Private Key" is on, also copy the **Private Key**.
5. Set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` (and
   `EMAILJS_PRIVATE_KEY` if used) in Vercel, then redeploy.

The older `NEXT_PUBLIC_EMAILJS_*` names are still read as a fallback for the
service, template and public key, so an existing EmailJS setup keeps working
until you rename them.

---

## Post-deployment verification

```bash
SITE=https://your-domain.com

curl -sI  $SITE | head -1                       # expect HTTP/2 200
curl -s   $SITE/sitemap.xml | head -5           # expect <urlset>
curl -s   $SITE/robots.txt                      # expect Sitemap: line
curl -s   $SITE/rss.xml    | head -5            # expect <rss version="2.0">
curl -sI  $SITE/api/og | grep content-type      # expect image/png
curl -sI  $SITE/projects/agentic-cybersecurity-soc | grep -i location   # expect /projects/threatflow
```

Then check manually:

- [ ] Home page shows the title, headline, Pune location, the live-systems panel and exactly three featured projects
- [ ] There is no theme toggle and no résumé download anywhere
- [ ] Project filter and search work; every case study opens; every Live demo link opens
- [ ] The thesis article renders, and both "Read the thesis" links open the PDF
- [ ] Contact form shows validation errors, then shows "Message sent" and the email arrives in your inbox
- [ ] Social preview renders: [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [ ] Structured data validates: <https://search.google.com/test/rich-results>
- [ ] Lighthouse on mobile and desktop
- [ ] Keyboard-only navigation reaches every interactive element
- [ ] `prefers-reduced-motion` disables animation (macOS: Reduce Motion; Chrome DevTools → Rendering → Emulate CSS media)

### Submit to search engines

1. [Google Search Console](https://search.google.com/search-console) → add
   property → verify by DNS or HTML tag → submit `sitemap.xml`.
2. [Bing Webmaster Tools](https://www.bing.com/webmasters) → import from Google
   Search Console.
