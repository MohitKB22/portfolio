# Editing content

Nothing in this site is hardcoded. Three files cover almost every change.

## `src/data/portfolio.json`

| Key              | Controls                                                                                                   |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `profile`        | Name, title, headline, intro, About paragraphs, principles, the three focus areas, location, email         |
| `social`         | Header, footer and contact links (icon names: `github`, `linkedin`, `leetcode`, `twitter`, `mail`)         |
| `navigation`     | Top navigation and footer links                                                                            |
| `experience`     | Experience timeline. `end: null` renders "Present" and marks the role current                              |
| `education`      | Education list                                                                                             |
| `skillLevels`    | The wording of the three proficiency levels: `core`, `proficient`, `working`                               |
| `skillGroups`    | Skills page. Each skill has a `level` and `evidence`: project slugs (linked) or plain text (an internship) |
| `achievements`   | Achievement cards. `href` may be internal (`/blog/…`) or external                                          |
| `certifications` | Grouped by `platform`. `url` may be `null` until you have a verification link                              |
| `thesis`         | The thesis card on the homepage and blog: title, date, Drive link, article slug and the four facts         |
| `contact`        | Contact heading, subheading and topics                                                                     |
| `seo`            | Site name, title template, description, keywords, locale, X handle                                         |

## `src/data/projects.json`

```jsonc
{
  "linksVerified": "2026-11-28", // the date every demo URL was last opened and checked
  "projects": [
    {
      "slug": "unique-url-segment",
      "title": "Project Title",
      "tagline": "One sentence for cards and social previews.",
      "category": "Agentic AI", // becomes a filter chip automatically
      "featured": true, // exactly three projects should be featured
      "year": "2026",
      "status": "active", // active | archived | wip
      "repo": "MohitKB22/repo-name",
      "github": "https://github.com/MohitKB22/repo-name",
      "demo": null, // only a URL you have opened and seen working
      "demoLabel": "Live demo", // optional; e.g. "Website and downloads"
      "demoNote": "Free tier, first load can take a minute.", // optional
      "problem": "…",
      "solution": "…",
      "architecture": [{ "layer": "API", "detail": "…" }],
      "features": ["…"],
      "highlights": ["…"], // the technical implementation section
      "stack": ["Python", "FastAPI"],
      "metrics": [{ "label": "Tests", "value": "132", "note": "optional source or caveat" }],
      "results": "…",
      "limitations": ["…"],
    },
  ],
  "archive": [
    // repositories listed under "More on GitHub" without a case study
    { "name": "…", "repo": "MohitKB22/…", "github": "…", "description": "…", "language": "Python" },
  ],
}
```

Adding a project is enough: the case-study route, sitemap entry, JSON-LD,
filter chip and related-project links are all derived. If you rename a slug,
add a redirect in `next.config.ts` so old links keep working.

## `content/blog/*.mdx`

```mdx
---
title: 'Post title'
description: 'Shown in cards, search results and social previews.'
date: '2026-08-01'
category: 'RAG'
tags: ['RAG', 'LangGraph']
featured: false
draft: false
sourceUrl: 'https://…' # optional: shows a "Read the source" link at the top and bottom
sourceLabel: 'Read the thesis (PDF)'
---

Markdown body. `##` and `###` headings populate the table of contents.
```

Reading time, word count, routing, RSS, sitemap and related posts are computed.
`draft: true` hides a post from production builds but keeps it in `npm run dev`.

## Colours

The site is dark only. Every colour is a variable in the `@theme` block at the
top of `src/app/globals.css`; see the table in `docs/ARCHITECTURE.md` for each
token's role and contrast.

## Replacing the photograph

Two images are used, both in `public/images/`:

| File                  | Used by            | Shape             |
| --------------------- | ------------------ | ----------------- |
| `avatar.jpg`          | Hero identity line | square, 1000×1000 |
| `avatar-portrait.jpg` | About page card    | 4:5, 880×1100     |

`profile.avatar` and `profile.avatarLocal` in `portfolio.json` point at them.
Replace the files, keep the aspect ratios, and keep each under ~150 KB — both
are served through `next/image`, which converts to AVIF/WebP on the fly.

## After any content edit

```bash
npm run validate:content
```

This runs the Zod schemas standalone and prints exactly which field is wrong.
The same validation runs during `npm run build`, so a bad edit can never reach
production.
