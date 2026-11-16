/** Dated, sourced market statistics reused on the home, about and work pages.
 *  Each figure is quoted from the linked source; `checked` is the date it was last verified. */
export type Stat = { id: string; text: string; source: string; href: string; date: string; checked: string };

export const STATS: Stat[] = [
  {
    id: 'naukri-jd',
    text: 'AI skills appear in 15.4% of Indian technology job descriptions, up from 0.9% in 2020, across more than 3 lakh job descriptions.',
    source: 'Naukri World AI Day Report 2026, via PTI',
    href: 'https://telanganatoday.com/ai-skills-feature-in-15-4-per-cent-of-tech-job-descriptions-naukri-report',
    date: '17 July 2026',
    checked: '2026-11-16',
  },
  {
    id: 'naukri-use',
    text: '77% of Indian professionals say they use AI at work, in a survey of about 27,000 people across 80+ sectors.',
    source: 'Naukri World AI Day Report 2026, via Analytics Insight',
    href: 'https://www.analyticsinsight.net/news/77-of-indian-professionals-now-use-ai-at-work-naukri-report',
    date: '19 July 2026',
    checked: '2026-11-16',
  },
  {
    id: 'linkedin-hiring',
    text: 'AI engineering hiring in India grew 59.5% year on year, the fastest growth LinkedIn measured among the countries it compared.',
    source: 'LinkedIn AI Labor Market Report 2026, via YourStory',
    href: 'https://yourstory.com/ai-story/hiring-ai-professionals-india-rises-59-percent-linkedin-report',
    date: 'April 2026',
    checked: '2026-11-16',
  },
  {
    id: 'mckinsey-ebit',
    text: 'Only about 6% of companies attribute 5% or more of EBIT to AI; 37% report at least some EBIT impact.',
    source: 'McKinsey, The State of AI in 2026, via FM Magazine',
    href: 'https://www.fm-magazine.com/news/2026/sep/companies-financial-value-from-ai-holds-firm-in-2026/',
    date: '1 September 2026',
    checked: '2026-11-16',
  },
  {
    id: 'mit-nanda',
    text: '95% of organisations saw no measurable return from generative AI; the gap was linked mainly to systems that do not learn from feedback or fit real workflows.',
    source: 'MIT NANDA, The GenAI Divide, via Virtualization Review',
    href: 'https://virtualizationreview.com/articles/2025/08/19/mit-report-finds-most-ai-business-investments-fail-reveals-genai-divide',
    date: '19 August 2025',
    checked: '2026-11-16',
  },
  {
    id: 'accredible-hr',
    text: '75% of HR and talent leaders say digital credentials make skills easier to verify.',
    source: 'Accredible, 2025 State of Credentialing',
    href: 'https://www.accredible.com/reports/2025-state-of-credentialing/hiring-needs-verifiable-proof',
    date: '2025',
    checked: '2026-11-16',
  },
];

export const pick = (ids: string[]) => ids.map((id) => {
  const s = STATS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown stat ${id}`);
  return s;
});
