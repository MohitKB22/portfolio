<div align="center">

# Mohit Barse — AI Engineer & FDE Enthusiast

**Portfolio of an AI engineer who builds LLM applications, agents and the services around them, then deploys them.**
Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · MDX

[![CI](https://github.com/MohitKB22/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MohitKB22/portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-BFE0FF.svg)](LICENSE)

[Live site](https://mohit-barse-portfolio.vercel.app) · [Deployment guide](docs/DEPLOYMENT.md) · [Architecture](docs/ARCHITECTURE.md) · [Editing content](docs/CONTENT.md) · [Content sources](docs/CONTENT-SOURCES.md)

</div>

---

## What this is

A dark-only portfolio built around one message: _I build intelligent systems,
integrate technology to solve real-world problems, and take ideas from concept to
deployment._

- **Homepage:** title and headline, a panel of every deployed project (each link
  checked by hand, with the date shown), the three focus areas, exactly three
  featured case studies, a short "how I work" section with experience, the
  featured thesis article, and contact.
- **Projects:** 14 case studies written as Problem → Solution → Architecture →
  Technical implementation → Results, with known limitations, plus a list of
  older repositories. Every metric comes from the project's own README.
- **Skills:** descriptive levels (core, proficient, working knowledge) instead of
  percentages, each linked to the projects that use the skill.
- **Blog:** MDX articles, led by _Human-Compatible AI: Building Intelligent
  Systems That Work With People_, which summarises the thesis _From AGI to ASI_
  and links to it.
- **Contact:** a server-side form that reports success only when the email
  provider confirms delivery, with validation, a honeypot, a minimum fill time,
  rate limiting and duplicate suppression.

## Tech stack

| Layer     | Choice                                     | Why                                                        |
| --------- | ------------------------------------------ | ---------------------------------------------------------- |
| Framework | Next.js 15 (App Router), React 19          | Static pages, one dynamic route for contact and OG images  |
| Language  | TypeScript (strict)                        | Content is typed from Zod schemas                          |
| Styling   | Tailwind CSS v4, CSS-first `@theme`        | The whole palette is one block of variables                |
| Type      | Mona Sans and Geist Mono, self-hosted      | No font CDN at build or runtime                            |
| Content   | JSON + Zod, MDX + gray-matter + Shiki      | A bad edit fails the build with a readable error           |
| Forms     | React Hook Form + Zod, Resend or EmailJS   | One schema validates in the browser and on the server      |
| Motion    | CSS scroll timelines, Framer Motion (menu) | Transform-only reveals; reduced motion respected           |
| Testing   | Vitest, Playwright                         | Content integrity, the contact route, and end-to-end flows |

## Quick start

```bash
git clone https://github.com/MohitKB22/portfolio.git
cd portfolio
npm ci
cp .env.example .env.local   # optional: add RESEND_API_KEY to test real delivery
npm run dev                  # http://localhost:3000
```

Without a contact provider configured, the form tells visitors to email
directly; it never pretends a message was sent.

## Scripts

| Command                    | Does                                          |
| -------------------------- | --------------------------------------------- |
| `npm run dev`              | Development server                            |
| `npm run build`            | Production build (validates all content)      |
| `npm run start`            | Serve the production build                    |
| `npm run lint`             | ESLint                                        |
| `npm run typecheck`        | `tsc --noEmit`                                |
| `npm test`                 | Unit tests (content, utils, blog, contact)    |
| `npm run test:e2e`         | Playwright, desktop and mobile                |
| `npm run validate:content` | Zod validation of the JSON content on its own |

## Routes

| Route              | Content                                                      |
| ------------------ | ------------------------------------------------------------ |
| `/`                | Hero, live systems, three featured projects, about, writing  |
| `/about`           | About, principles, experience, education, certifications     |
| `/projects`        | Filterable case studies and the "More on GitHub" list        |
| `/projects/[slug]` | Case study                                                   |
| `/skills`          | Skill groups with levels and evidence                        |
| `/achievements`    | Achievements, live GitHub stats, certifications              |
| `/blog`            | Featured thesis article and other posts                      |
| `/blog/[slug]`     | Article with table of contents and source link               |
| `/contact`         | Contact form and details                                     |
| `/experience`      | Full experience and education (linked from About and footer) |
| `/api/contact`     | Contact delivery                                             |
| `/api/og`          | Dynamic OpenGraph images                                     |

## Deployment

Vercel is the target. Set `NEXT_PUBLIC_SITE_URL`, and either `RESEND_API_KEY`
or the `EMAILJS_*` variables, then redeploy. Full steps, including Docker and
other hosts, are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## License

Source code is [MIT](LICENSE). Mona Sans and Geist Mono are under the SIL Open Font License (see
`src/fonts/OFL.txt`). The personal content (biography, project write-ups,
articles, thesis and photograph) belongs to Mohit Barse; if you fork this,
replace `src/data/` and `content/` with your own material.

---

<div align="center">

**Mohit Barse** · AI Engineer & FDE Enthusiast · Pune, Maharashtra, India

[GitHub](https://github.com/MohitKB22) · [LinkedIn](https://www.linkedin.com/in/mohit-b-9a997b301/) · [mohitbarse2230@gmail.com](mailto:mohitbarse2230@gmail.com)

</div>
