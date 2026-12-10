# Architecture

## Principles

1. **Content is data, not markup.** Every string a visitor reads comes from
   `src/data/*.json` or `content/blog/*.mdx`. Components render content; they
   never contain it. Updating the résumé is a JSON edit, not a code change.
2. **Validate at the boundary.** Zod schemas parse both JSON files at module
   load. A malformed edit throws during `next build` with a readable error
   instead of silently rendering an empty section in production.
3. **Server by default.** Only components that need state, effects or browser
   APIs are client components. The home page ships a small client bundle despite
   heavy visuals.
4. **Motion is progressive enhancement.** Reduced motion and mobile are
   first-class paths, not fallbacks.
5. **Every number has a source.** Project metrics come from each repository's
   README and carry a `note` where context matters (synthetic data, a date).
   Skills list the projects that evidence them. Live GitHub figures are fetched,
   never typed in.

## Directory layout

```
├── content/blog/            MDX articles (frontmatter + body)
├── public/                  Résumé PDF, icons, manifest
├── scripts/
│   └── validate-content.ts  Standalone Zod validation for CI
├── src/
│   ├── app/                 App Router: pages, route handlers, SEO files
│   │   ├── api/contact/     Zod-validated fallback contact endpoint
│   │   ├── api/og/          Dynamic OpenGraph images via next/og
│   │   ├── rss.xml/         RSS 2.0 feed
│   │   ├── robots.ts        MetadataRoute.Robots
│   │   └── sitemap.ts       MetadataRoute.Sitemap (static + dynamic routes)
│   ├── components/
│   │   ├── blog/            Post cards, MDX renderer, ToC, share links
│   │   ├── layout/          Navbar, footer, page header
│   │   ├── motion/          Reveal, ScrollProgress
│   │   ├── projects/        Project card and filter
│   │   ├── providers/       Lenis, TanStack Query, Sonner
│   │   ├── sections/        Composed page sections
│   │   └── ui/              shadcn-style primitives
│   ├── data/
│   │   ├── portfolio.json   Profile, experience, education, skills, thesis…
│   │   ├── projects.json    14 case studies, archived repos, link-check date
│   │   ├── schema.ts        Zod schemas + inferred TypeScript types
│   │   └── index.ts         Parsed, typed exports and derived selectors
│   ├── hooks/               useMounted, useMediaQuery, useScrollState, useActiveHeading
│   └── lib/                 utils, site config, SEO, JSON-LD, blog, MDX, GitHub
└── tests/
    ├── unit/                Vitest — content, utils, blog
    └── e2e/                 Playwright — navigation, filtering, forms, SEO routes
```

## Rendering strategy

| Route                                               | Strategy                         | Notes                                         |
| --------------------------------------------------- | -------------------------------- | --------------------------------------------- |
| `/`                                                 | Static, with a 1-hour ISR island | `GitHubStats` fetches with `revalidate: 3600` |
| `/about`, `/experience`, `/skills`, `/achievements` | Static                           | Pure content                                  |
| `/projects`                                         | Static                           | Filtering and search happen client-side       |
| `/projects/[slug]`                                  | Static, `generateStaticParams`   | 14 pages prerendered                          |
| `/blog`                                             | Static                           | Search and filter are client-side             |
| `/blog/[slug]`                                      | Static, `generateStaticParams`   | MDX compiled at build time                    |
| `/contact`                                          | Static shell                     | Form is a client component                    |
| `/api/contact`                                      | Dynamic                          | Server-side email delivery, no persistence    |
| `/api/og`                                           | Edge runtime                     | Dynamic OG image from query params            |

## Content pipeline

```
portfolio.json ─┐
                ├─→ Zod parse (build time) ─→ typed exports ─→ server components
projects.json ──┘

content/blog/*.mdx ─→ gray-matter ─→ frontmatter + body
                                      ├─→ reading-time  ─→ metadata
                                      ├─→ extractHeadings ─→ table of contents
                                      └─→ MDXRemote (RSC)
                                            ├─ remark-gfm
                                            ├─ rehype-slug
                                            ├─ rehype-pretty-code (Shiki)
                                            └─ rehype-autolink-headings
```

## Theming

The site is dark only. There is no theme toggle, no stored preference and no
`prefers-color-scheme` switch: `@theme` in `globals.css` holds the single
palette, `color-scheme: dark` is set on the root, and the viewport `themeColor`
is the page background.

The look is a "flight deck": the site reads like the console of a system that
runs AI agents. The home page hero is an illustrative agent run that stops at a
human approval gate (`src/components/sections/agent-run.tsx`), labelled as an
illustration of AutoMail Agent's pipeline.

| Token             | Value     | Role                                                   |
| ----------------- | --------- | ------------------------------------------------------ |
| `--color-night`   | `#0B1018` | Page background (blue-graphite, never neutral black)   |
| `--color-surface` | `#0F1722` | Secondary background: inputs, side panels, focus areas |
| `--color-card`    | `#111A27` | Cards and panels                                       |
| `--color-brand`   | `#BFE0FF` | Ice: identity, primary buttons (night text 13.9:1)     |
| `--color-ice`     | `#BFE0FF` | Ice text: titles, links, running steps                 |
| `--color-amber`   | `#FFB547` | Waiting on a person: approval gates, held actions only |
| `--color-teal`    | `#6EE7B7` | Live and deployed                                      |
| `--color-ink`     | `#EEF3FA` | Main text                                              |
| `--color-muted`   | `#8D9CB2` | Secondary text (6.3:1 on cards)                        |
| `--color-subtle`  | `#8392AA` | Small labels (5.5:1 on cards)                          |
| `--color-line`    | `#1F2D44` | Borders                                                |

Colours carry meaning and the meanings never swap: ice is "do this", amber is
"a person needs to decide", teal is "live".

Type is Mona Sans (variable weight and width, 75% to 125%) for everything:
headings are set expanded (`--stretch-display`, `--stretch-hero`), reading text
at normal width. Geist Mono is reserved for measured values and code. Both are
self-hosted from `src/fonts` (OFL-1.1), so builds make no request to a font CDN.

The only orchestrated motion is the agent run: on load its finished steps tick
over one by one and the gate keeps a slow amber pulse. It is CSS only, so the
server-rendered HTML is complete, and reduced-motion users get the end state.

### One naming rule, learned the hard way

**Never name a colour token after a word in Tailwind's built-in scales**
(`xs`, `sm`, `base`, `md`, `lg`, `xl`, …).

The page background was originally `--color-base`. That made Tailwind treat
`text-base` as a _colour_ utility shadowing the built-in `text-base` font size,
so every element with `sm:text-base` was painted in `#050A14` — the page
background. Four paragraphs (the hero summary, every `SectionHeading`
description, the About body copy and the CTA) rendered as black text on a black
page, at a 1.00:1 contrast ratio. The token is now `--color-night`.

Contrast is verified rather than assumed: body text is ≥16:1 on every surface,
secondary text ≥6.7:1 and the smallest label colour ≥5.4:1.

## Styling

Tailwind CSS v4, configured CSS-first. `src/app/globals.css` holds:

- `@theme` — colour, font, radius, shadow and animation tokens. Everything
  referenced in components resolves from here, so a palette change is one block.
- `@layer base` — resets, focus rings, scrollbar, Lenis integration, and a
  global `prefers-reduced-motion` kill switch.
- `@layer components` — composite classes (`.card-surface`, `.glass`,
  `.mesh-gradient`, `.marquee-track`, `.prose-portfolio`).
- `@utility` — custom utilities such as `bg-grid-fade`.

`tailwind.config.ts` is loaded via `@config` and exists for editor IntelliSense
and Prettier class sorting.

## Accessibility decisions

- One `h1` per page; sections are `<section>` with `aria-labelledby` where the
  heading is visually hidden.
- Skip link as the first focusable element.
- `:focus-visible` rings on every interactive element, never removed.
- Result counts in the project and blog filters are `aria-live="polite"`.
- Form fields use `aria-invalid` and `aria-describedby`; errors are `role="alert"`.
- Decorative layers are `aria-hidden` with `pointer-events: none`.
- The global reduced-motion rule collapses every animation and transition to
  ~0ms rather than relying on per-component opt-outs.
- **Reveal animations never touch `opacity`.** Framer Motion serialises its
  `initial` styles into the server-rendered HTML, so a fade-in from
  `opacity: 0` ships markup that is invisible until hydration finishes — on a
  slow device that reads as missing or black text. Every scroll reveal animates
  `transform` only, so copy is legible in the raw HTML and the animation stays
  on the compositor.

## Performance decisions

- No WebGL, no animated background and no per-card tilt. The backdrop is
  static gradients and a masked grid.
- **No animated blur.** Large blurred elements are static. Animating a 34-42rem
  element carrying a 130px blur repaints most of the viewport every frame and
  was the single biggest cost in an earlier revision.
- No cursor-following glow and no per-card specular highlight: both rebuilt
  large radial gradients on every `mousemove`.
- No route-level `loading.tsx`. Every page is statically prerendered, so a
  page-level Suspense fallback only adds a spinner flash between navigations.
  The one async component (live GitHub stats) has its own boundary and skeleton.
- The UI makes zero remote image requests.
- `optimizePackageImports` for `lucide-react`, `react-icons` and `framer-motion`.
- Icons resolve through static maps — no dynamic imports, fully tree-shakeable.
- The hero portrait uses `next/image` with `priority` and explicit `sizes`.
- Fonts are self-hosted with `next/font/local`, `display: swap` and CSS variables.
- Scroll listeners are passive and coalesced into a single `requestAnimationFrame`.
- Marquee and aurora animations are pure CSS transforms — compositor only.
