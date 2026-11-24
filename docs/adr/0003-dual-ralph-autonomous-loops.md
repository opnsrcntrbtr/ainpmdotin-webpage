# ADR-0003: Dual autonomous Ralph loops for GEO visibility and portfolio proof

**Status:** Accepted
**Date:** 2026-11-24
**Deciders:** Ian Pinto (owner, sole maintainer)

## Context

ainpm.in serves two distinct audiences with different verification needs:

1. **Search and AI answer engines** (ChatGPT, Claude, Gemini, Google AI Mode / Overviews), where a 3 Nov 2026 Ripplix baseline showed AI visibility at 31/100, share of voice at 22.2%, and 0% visibility on AI Product Strategy, AI Regulation Compliance, and Course Pricing.
2. **Hiring managers and consulting clients**, where Accredible's State of Credentialing research (2025, 2026) shows 84% of HR leaders have suspected or found exaggerated qualifications, 53% verify claims frequently, and employers value applied skills (58%), test results (51%), and recent skill use (47%).

A single monolithic optimisation loop would mix editorial GEO changes with structured portfolio proof changes and obscure which lever moved which metric.

## Decision

Run two independent, file-backed autonomous Ralph loops over the same Astro codebase, sharing build/SEO gates but maintaining separate backlogs, rubrics, and append-only trace logs:

1. **GEO track (`ops/ralph/`):**
   - Guided by `ops/ralph/PROMPT.md` and `ops/ralph/backlog.json`.
   - Measured by `scripts/geo-score.mjs` (local proxy covering topic coverage, answer structure, evidence density, schema, freshness, and crawlability).
   - Enforces house style (plain English, short sentences, question-style `##` headings, bold direct answer up top, dated sources, `updatedDate` / `lastmod` updates) and Ian's 4 Nov 2026 practitioner-brand positioning.
2. **Portfolio proof track (`ops/ralph-portfolio/`):**
   - Guided by `ops/ralph-portfolio/PROMPT.md` and `ops/ralph-portfolio/backlog.json`.
   - Measured by `scripts/portfolio-score.mjs` (Rubric v2, 8 Nov 2026: raw 130 points scaled to 0–100 across 10 categories: `verifiedCredentials` 20, `skillsEvidence` 20, `appliedProjects` 20, `testResults` 15, `recency` 10, `contributions` 10, `skillClarity` 5, `pmArtifacts` 15, `frameworkMapping` 10, `builderNotes` 5).
   - Wrapper script `scripts/ralph-portfolio.sh` sets `RALPH_DIR=ops/ralph-portfolio`, `RALPH_TRACK=portfolio`, and `RALPH_SCORE`.
3. **Shared back-pressure and commit tracing:**
   - Every iteration executes one highest-priority open item, verifies `npm run build` and `npm run check` (`scripts/check.mjs`), checks that the track's primary score does not drop (and GEO stays within 0.3 on portfolio iterations), and checks 390px mobile overflow (`scripts/overflow-check.py`).
   - `scripts/ralph-commit.sh` and `scripts/ralph-trace.mjs` commit the code change, mark the backlog item `done`, append a structured JSON line to `<track>/traces.jsonl`, update `score-before.json`, and emit a `ralph_iteration` event to PostHog.
4. **Non-negotiable evidence & privacy rules (`AGENTS.md`):**
   - Never invent credentials, dates, metrics, star/download counts, or outcomes; every metric carries an `asOf`/`checkedOn` date and public source URL.
   - Accredible `USER-UPLOADED` records must be labelled `"self-uploaded record"`, never `"verified"`; unmerged PRs are never listed in `src/data/contributions.ts`.
   - Private drafts (`ops/ralph-portfolio/drafts/`) and unapproved day-job details are never built or published; `public/kite/redirect/` is off-limits for indexing, tracking, and SEO checks.

## Options Considered

| Option | Verdict |
|---|---|
| **Dual tracks (`ops/ralph/` + `ops/ralph-portfolio/`)** (chosen) | Clean separation of GEO editorial levers vs. Rubric v2 structured data; independent `traces.jsonl` histories; shared `npm run build && npm run check` gate. |
| Single combined backlog & score | Couples unrelated metrics; a new case study page shifts GEO averages while improving portfolio proof, making regressions harder to attribute. |
| Manual ad-hoc edits without trace logs | Faster for one-off fixes, but loses before/after score attribution, backlog state, and automated regression gates. |

## Consequences

- **Auditable history:** Every accepted iteration has two commits (implementation + trace) linked by SHA in `traces.jsonl` and `backlog.json`.
- **Cross-track guardrails:** Portfolio iterations still check `scripts/geo-score.mjs` (tolerance `-0.3`) so adding project/artifact pages does not degrade site-wide GEO averages.
- **Coordination discipline:** Agents must check `git status` and `git log -3 --oneline` before editing so automated loop commits do not collide.
- **Revisit:** Retire or merge tracks once both Ripplix AI visibility and Rubric v2 portfolio proof reach maintenance cadence (quarterly refresh).
