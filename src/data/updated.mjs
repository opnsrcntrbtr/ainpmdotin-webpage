// One source for each page's last significant update. The sitemap (astro.config.mjs) and each
// page's visible date and structured data (Base.astro via pageUpdated) both read from here, so they
// cannot drift. Articles are dated in their own frontmatter (updatedDate). Bump an entry when a
// page's content changes meaningfully, not for typo fixes.
export const PAGE_UPDATED = {
  '/': '2026-12-01',
  '/about/': '2026-11-16',
  '/articles/': '2026-10-02',
  '/consult/': '2026-11-30',
  '/glossary/': '2026-10-29',
  '/guide/': '2026-11-23',
  '/learn/': '2026-11-04',
  '/mentorship/': '2026-11-04',
  '/privacy/': '2026-11-02',
  '/sebi-rag/': '2026-11-30',
  '/skills/': '2026-11-30',
  '/skills/passport/': '2026-11-08',
  '/work/': '2026-12-01',
  '/work/agent-memory-bridge/': '2026-12-01',
  '/work/ainpm-in/': '2026-11-24',
  '/work/artifacts/': '2026-11-24',
  '/work/artifacts/ainpm-in/': '2026-11-24',
  '/work/artifacts/codesearchnet/': '2026-11-08',
  '/work/artifacts/lecture-lens/': '2026-11-24',
  '/work/artifacts/sebi-rag/': '2026-11-08',
  '/work/artifacts/trustvault/': '2026-11-08',
  '/work/artifacts/webauthn-prf-zktv/': '2026-11-08',
  '/work/codesearchnet/': '2026-11-05',
  '/work/compliance-jasoos/': '2026-11-30',
  '/work/lecture-lens/': '2026-11-26',
  '/work/lecture-lens/architecture/': '2026-11-12',
  '/work/lecture-lens/origin/': '2026-11-11',
  '/work/openfocairouter/': '2026-11-26',
  '/work/outcomes/': '2026-11-26',
  '/work/packages/': '2026-11-26',
  '/work/timeline/': '2026-11-30',
  '/work/trustvault/': '2026-11-05',
  '/work/webauthn-prf-zktv/': '2026-11-05',
};

/** The last significant update for a route such as '/work/', or undefined. */
export const pageUpdated = (route) => (PAGE_UPDATED[route] ? new Date(PAGE_UPDATED[route]) : undefined);
