# AGENTS.md — ainpm.in

Project canon for **[ainpm.in](https://ainpm.in)** (AI-native product management, built from India, by Ian Pinto).
Static [Astro](https://astro.build) site (`astro@^7.3.5`, Node `>=22.12.0`) deployed to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`.

> If `graphify-out/` exists locally, query it before grepping the tree.

## Commands & Verification

```bash
npm run dev      # Local preview at http://localhost:4321
npm run build    # node scripts/og.mjs && astro build -> dist/
npm run check    # node scripts/check.mjs (post-build SEO, canonical, JSON-LD, internal link gate)
```

Track-specific gates (require `npm run build` first for `dist/`-based checks):

```bash
node scripts/geo-score.mjs [--json]                                         # GEO proxy score
node --experimental-strip-types --no-warnings scripts/portfolio-score.mjs [--json]  # Portfolio proof score (Rubric v2)
python3 scripts/overflow-check.py <paths>                                   # 390px horizontal overflow check
```

## Repository Map

| Path | Purpose |
|---|---|
| `astro.config.mjs` | Site URL (`https://ainpm.in`), `trailingSlash: 'always'`, `sitemap` with manual `lastmod` map + article `updatedDate` |
| `src/content.config.ts` | Zod schema for `articles` collection (`title` ≤70, `description` 110–170, `tldr`, `pubDate`, `updatedDate`, `tags`, `readingMinutes`, `faq`, `sources`) |
| `src/content/articles/*.md` | Published articles (answer-first format, question-style `##` headings) |
| `src/layouts/Base.astro` | Shared `<head>`, canonical, OG/Twitter, JSON-LD `@graph` (`websiteSchema`, `personSchema`), nav, footer, theme toggle |
| `src/data/` | Structured data single source of truth (`site.ts`, `skills.ts`, `projects.ts`, `metrics.ts`, `artifacts.ts`, `contributions.ts`, `graph.ts`, `glossary.ts`, `timeline.ts`, `evidence.ts`) |
| `src/components/` | Astro UI & data-viz components (`Analytics.astro`, `Scorecard.astro`, `EvidenceHeatmap.astro`, `SkillProjectMap.astro`, `ProofBox.astro`, etc.) |
| `src/pages/` | Routes + generated endpoints (`llms.txt.ts`, `llms-full.txt.ts`, `portfolio.json.ts`, `skills/passport.json.ts`, `rss.xml.js`) |
| `public/assets/site.css` | All site CSS |
| `public/kite/redirect/` | Kite Connect OAuth callback page (**off-limits** for indexing, tracking, and SEO checks) |
| `scripts/og.mjs` | Generates `public/og/*.png` and `public/apple-touch-icon.png` via `sharp` (gitignored) |
| `scripts/check.mjs` | Post-build SEO/link/JSON-LD gate run in CI |
| `analytics/apps-script/Code.gs` | Daily Google Apps Script syncing GoatCounter, PostHog, and Calendar bookings to Google Sheets (`docs/analytics.md`) |
| `docs/adr/` | Architecture Decision Records (`0001` Astro + GoatCounter, `0002` Cookieless BI stack) |
| `ops/ralph/` | GEO autonomous loop (`PROMPT.md`, `backlog.json`, `traces.jsonl`, `score-before.json`) |
| `ops/ralph-portfolio/` | Portfolio proof loop (`PROMPT.md`, `backlog.json`, `traces.jsonl`, `drafts/`) |

## Non-Negotiable Rules

1. **Public repo — no private or unverified claims.** Never invent credentials, dates, metrics, star/download counts, testimonials, or outcomes. Every metric in `src/data/` needs an `asOf` / `checkedOn` date and a public source link.
2. **Credential & contribution accuracy.** Accredible `USER-UPLOADED` records must be labelled `"self-uploaded record"`, never `"verified"`. Unmerged PRs are never listed in `src/data/contributions.ts`. SFIA levels are explicitly self-assessed with cited evidence.
3. **Drafts & day-job work stay private.** Never publish or expose `ops/ralph-portfolio/drafts/` or unapproved day-job details.
4. **Cookieless privacy (DPDP).** `src/components/Analytics.astro` uses GoatCounter + PostHog (`persistence: 'memory'`, `respect_dnt: true`, query strings stripped). Never introduce cookies or storage-backed user tracking.
5. **Secrets.** `GOATCOUNTER_TOKEN` and `POSTHOG_API_KEY` live only in Apps Script Properties, never in this repo. (`SITE.posthog.key` in `src/data/site.ts` and `scripts/ralph-config.mjs` is the public project token by design.)
6. **Sitemap freshness.** When editing non-article pages, update their path date in `lastmod` in `astro.config.mjs`.
7. **Multi-agent coordination.** `ops/ralph/` and `ops/ralph-portfolio/` run automated loop commits (`scripts/ralph-commit.sh`, `scripts/ralph-portfolio.sh`). Check `git status` and `git log -3 --oneline` before editing.
