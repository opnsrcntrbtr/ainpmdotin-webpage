---
trigger: always_on
---

# Project Canon — ainpm.in

Source of truth: [AGENTS.md](../../AGENTS.md).

## Verify Before Done
```bash
npm run build && npm run check
```
For GEO or portfolio edits, also run `node scripts/geo-score.mjs` and `node --experimental-strip-types --no-warnings scripts/portfolio-score.mjs`.

## Non-Negotiables
- **Public repo:** Never commit secrets, unapproved day-job work, or `ops/ralph-portfolio/drafts/` content into `src/`.
- **Evidence integrity:** Every metric in `src/data/` requires an `asOf`/`checkedOn` date and public source URL. Label `USER-UPLOADED` Accredible records as `"self-uploaded record"`. Never list unmerged PRs.
- **Cookieless analytics:** Keep PostHog in `persistence: 'memory'` and GoatCounter path-only; never add cookies.
- **Off-limits:** Do not index, track, or break `public/kite/redirect/`. Do not modify `ops/ralph*/traces.jsonl` or `score-before.json` outside loop scripts.
- **Multi-agent:** Ralph loops commit to this repo (`scripts/ralph-commit.sh`, `scripts/ralph-portfolio.sh`). Check `git status` and `git log -3 --oneline` before editing.
