# Content sources

Where every fact on the site comes from, and what still needs your confirmation.
Last audited 28 November 2026.

## Sources

| Content                               | Source                                                                                                                                                                |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title, headline, About text           | The redesign brief (title, headline and About direction were supplied)                                                                                                |
| Principles ("An agent should ask…")   | Your GitHub profile README, `MohitKB22/MohitKB22`                                                                                                                     |
| Location                              | Pune, Maharashtra, India, as specified in the brief                                                                                                                   |
| Experience and education              | The résumé previously in this repository; QSpiders and Labmentix locations from your own application details                                                          |
| Project case studies and metrics      | Each repository's README on GitHub, read on 28 Nov 2026. Metrics that depend on synthetic data say so in their `note`                                                 |
| Live demo links                       | Each one opened in a browser on 28 Nov 2026 and seen working: Controlplane, AI Inference Observatory, ThreatFlow, AutoMail Agent, StockVision Pro and the PRIVIA site |
| Archived repository descriptions      | The repositories' GitHub descriptions and READMEs                                                                                                                     |
| Skills and levels                     | Derived from where each technology appears in the case studies and internships; every skill lists its evidence                                                        |
| Thesis facts (25 chapters, 30, 42, 5) | The thesis abstract and "Epistemic conventions" page                                                                                                                  |
| Thesis article                        | The thesis text (chapters 1, 13, 14, 15, 19.2 and 22 in particular)                                                                                                   |
| Certifications                        | Coursera certificates: the résumé. DataCamp and Anthropic Academy: your GitHub profile README                                                                         |
| Paper                                 | Your GitHub profile README and application details                                                                                                                    |
| GitHub stats                          | Fetched live from the GitHub API, refreshed hourly                                                                                                                    |

## Removed in the audit

| Item                                    | Why                                                                                          |
| --------------------------------------- | -------------------------------------------------------------------------------------------- |
| "3+ years building" counter             | Counted from the start of the degree, not from work experience                               |
| "23 public projects", "22 projects"     | Out of date: GitHub now shows 29 public repositories, and two old repos are no longer public |
| "57+ GitHub followers"                  | Out of date (78 on 28 Nov 2026); the live GitHub panel shows the current figure              |
| "23 AI systems shipped" hero chip       | No defensible source                                                                         |
| Animated counters                       | They server-rendered as "0", so crawlers and no-JS readers saw zeros                         |
| "Longest tenure" on the Experience page | Computed from the earliest start date to today, which is not a tenure                        |
| Skill percentages                       | Self-assessed numbers presented as measurements; replaced by levels with evidence            |
| Third bullet on each internship         | Not on the résumé                                                                            |
| "Agentic Cybersecurity SOC" case study  | The repository is now ThreatFlow, a deterministic rule-based pipeline, not LLM agents        |
| Phone number on the contact page        | The brief lists email, GitHub, LinkedIn and location                                         |
| Résumé PDF and `/resume`, `/cv` links   | Removed as requested                                                                         |

## Needs your confirmation

1. **Contact delivery.** Set `RESEND_API_KEY` (or the `EMAILJS_*` variables) on
   Vercel, then send yourself a test message. Until then the form says it is not
   connected and offers the email link. Neither Vercel project has these set yet.
2. **Paper link.** The IJARSCT paper (submission ID IJARSCT-2026-26448,
   accepted 19 April 2026) is listed without a link. The DOI `10.48175/568`
   is not specific to this paper: the same DOI is printed on unrelated IJARSCT
   articles, so it should not be cited as the paper's identifier. Add the
   published article URL to its `href` in `portfolio.json` when you have it.
3. **Certification links and years.** DataCamp and the five Anthropic Academy
   courses have no verification URL or year yet.
4. **Your voice.** Read the thesis article and the About text before merging;
   they are written in the first person.
5. **Older articles.** Four earlier articles were drafted in your voice before
   this redesign and include claims about your experience. Check them.
   _Multi-Agent Systems That Actually Ship_ is set to `draft: true` because it
   describes the SOC project as LangGraph and CrewAI agents.
6. **LeetCode figure.** "300+ problems" comes from the résumé; the live count
   could not be checked.
7. **Degree classification.** "First Class" is shown for the B.Tech; remove it
   from `education` if you prefer not to.
