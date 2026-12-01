export interface Project {
  slug: string;
  href: string;
  name: string;
  tagline: string;
  summary: string;
  kind: string;
  status: string;
  tags: string[];
  links: { label: string; href: string }[];
  /** Skill ids from src/data/skills.ts that this project proves. */
  skills?: string[];
  /** Last public activity (repo update or release), ISO date, checked on activityCheckedOn. */
  lastActivity?: string;
}

export const activityCheckedOn = '2026-12-01';

export const PROJECTS: Project[] = [
  {
    slug: 'agent-memory-bridge',
    href: '/work/agent-memory-bridge/',
    name: 'AgentMemoryBridge',
    tagline: 'Extract, normalize, and safely migrate Claude memories, rules, skills, and MCP configs into Google Antigravity and OpenAI Codex.',
    summary: 'Open-source macOS desktop app (Tauri v2 + Ollie in-app tutor), CLI (amb), and TypeScript IR v1.0.0 library that migrates Claude Code, Desktop/Cowork, and Web ZIP exports into Google Antigravity, Codex, Cursor, and Windsurf with 2-layer secret scrubbing and LIFO rollback.',
    kind: 'Local AI · macOS',
    status: 'v0.1 open source',
    tags: ['TypeScript', 'Tauri v2', 'MCP', 'IR'],
    skills: ['local-ai', 'privacy-security', 'product-strategy', 'program-delivery'],
    lastActivity: '2026-12-01',
    links: [
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/agent-memory-bridge' },
    ],
  },
  {
    slug: 'sebi-rag',
    href: '/sebi-rag/',
    name: 'SEBI Circular RAG',
    tagline: 'Cited answers over 1,490 SEBI circulars, or an honest abstention.',
    summary: 'Open-source retrieval-augmented assistant for Indian securities regulation with supersession-aware citations, as-of-date answers and a 260-query evaluation gate.',
    kind: 'AI · RegTech',
    status: 'Live demo',
    tags: ['RAG', 'Evals', 'SEBI'],
    skills: ['ai-evaluation', 'rag-product', 'trust-compliance', 'communicating-quality'],
    lastActivity: '2026-09-16',
    links: [
      { label: 'Live demo', href: 'https://huggingface.co/spaces/opnsrcntrbtrian/sebi-circular-rag-demo' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/sebi-circular-rag' },
    ],
  },
  {
    slug: 'trustvault',
    href: '/work/trustvault/',
    name: 'TrustVault PWA',
    tagline: 'A zero-knowledge, offline-first password manager with passkey unlock and on-device AI.',
    summary: 'React 19 progressive web app that encrypts every credential on the device, unlocks with WebAuthn PRF biometrics, and explains password risk with local AI models.',
    kind: 'Security · PWA',
    status: 'Staging',
    tags: ['Zero-knowledge', 'WebAuthn PRF', 'On-device AI'],
    skills: ['privacy-security', 'local-ai', 'program-delivery'],
    lastActivity: '2026-08-02',
    links: [
      { label: 'Staging app', href: 'https://trust-vault-pwa.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/TrustVault-PWA' },
    ],
  },
  {
    slug: 'webauthn-prf-zktv',
    href: '/work/webauthn-prf-zktv/',
    name: 'webauthn-prf-zktv + preprint',
    tagline: 'Passkey-derived vault key wrapping as an npm library and a research preprint.',
    summary: 'MIT-licensed TypeScript library that wraps a vault key under a WebAuthn PRF output or a scrypt password, with a threat model, interop vectors and a CC BY 4.0 preprint.',
    kind: 'Security · Research',
    status: 'npm v0.2.0',
    tags: ['Library', 'Cryptography', 'Preprint'],
    skills: ['privacy-security', 'communicating-quality'],
    lastActivity: '2026-07-07',
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/webauthn-prf-zktv' },
      { label: 'Preprint (DOI)', href: 'https://doi.org/10.6084/m9.figshare.32915411.v1' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/webauthn-prf-zktv' },
    ],
  },
  {
    slug: 'lecture-lens',
    href: '/work/lecture-lens/',
    name: 'Lecture Lens',
    tagline: 'Online lectures into transcripts, slide-linked notes and flashcards, entirely on your Mac.',
    summary: 'Native macOS app, local-model toolkit and an in-browser Studio for working professionals in online courses, with a local evaluation harness and nothing uploaded.',
    kind: 'Local AI · macOS',
    status: 'Early, open source',
    tags: ['Local AI', 'SwiftUI', 'Evals'],
    skills: ['local-ai', 'ai-evaluation', 'product-strategy'],
    lastActivity: '2026-11-26',
    links: [
      { label: 'Docs', href: 'https://opnsrcntrbtr.github.io/lecture-lens/' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/lecture-lens' },
    ],
  },
  {
    slug: 'codesearchnet',
    href: '/work/codesearchnet/',
    name: 'CodeSearchNet Find & Explain',
    tagline: 'Search Python code in plain English, then get a one-line explanation of each function.',
    summary: 'Fine-tuned MiniLM retrieval (MRR 0.815 vs BM25 0.527) and a fine-tuned flan-t5 summariser, evaluated on the official CodeSearchNet test split with significance tests.',
    kind: 'AI · Retrieval',
    status: 'Live demo',
    tags: ['Fine-tuning', 'Retrieval', 'Evals'],
    skills: ['ai-evaluation', 'rag-product', 'communicating-quality'],
    lastActivity: '2026-08-13',
    links: [
      { label: 'Live demo', href: 'https://huggingface.co/spaces/opnsrcntrbtrian/csne-find-and-explain' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/codesearchnet-find-and-explain' },
      { label: 'Model', href: 'https://huggingface.co/opnsrcntrbtrian/csne-minilm-retrieval-full-1ep' },
    ],
  },
  {
    slug: 'openfocairouter',
    href: '/work/openfocairouter/',
    name: 'OpenFOC AI Router',
    tagline: 'One local endpoint that spreads AI requests across free provider tiers, then your own Mac.',
    summary: 'macOS menu-bar app and TypeScript router: an OpenAI-compatible endpoint on 127.0.0.1 that falls back across Groq, Gemini, OpenRouter, Mistral and NVIDIA NIM free tiers, with local models as the last resort. 55 router tests pass.',
    kind: 'AI · Developer tool',
    status: 'v0.1 released · v0.2 in review',
    tags: ['TypeScript', 'Bun', 'Tauri', 'MIT'],
    skills: ['local-ai', 'product-strategy', 'privacy-security', 'program-delivery'],
    lastActivity: '2026-11-25',
    links: [
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/openfocairouter' },
      { label: 'v0.2 pull request', href: 'https://github.com/opnsrcntrbtr/openfocairouter/pull/1' },
    ],
  },
  {
    slug: 'compliance-jasoos',
    href: '/work/compliance-jasoos/',
    name: 'Compliance Jasoos',
    tagline: 'A noir investigation game: AI features breaking real Indian rules, witnesses voiced by on-device Gemini Nano.',
    summary: 'Installable PWA for aspiring AI PMs. Seven cases cite SEBI, RBI, CERT-In and DPDP rules, each linked to an official source (one citation marked as under re-check); Chrome\u2019s built-in Gemini Nano voices the witnesses, while hand-written case files decide every outcome. Since v0.2: an illustrated case map, witness portraits, a server-verified leaderboard, a spoiler-free LinkedIn share kit, optional Sign in with LinkedIn with private leagues, and Indian-inspired coined names. v0.7 corrected out-of-date rule text, added choice-specific feedback, a staged debrief and an on-device learning record, and fixed accessibility issues. v0.8 adds optional read aloud, with opt-in Google voices that receive only the game\u2019s own text. 84 of 86 witness-eval turns passed in an earlier run on a Mac.',
    kind: 'AI · Learning game',
    status: 'v0.10 live',
    tags: ['Gemini Nano', 'Prompt API', 'PWA', 'Vercel', 'MIT'],
    skills: ['local-ai', 'ai-evaluation', 'trust-compliance', 'product-strategy'],
    lastActivity: '2026-11-29',
    links: [
      { label: 'Play', href: 'https://play.ainpm.in/' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/compliance-jasoos' },
    ],
  },
  {
    slug: 'ainpm-in',
    href: '/work/ainpm-in/',
    name: 'AINPM.in',
    tagline: 'Evidence-backed AI product management hub and dual-loop portfolio system.',
    summary: 'Static Astro site built with automated GEO and Portfolio Rubric v2 verification gates, cookieless analytics (GoatCounter + PostHog), and structured JSON/llms.txt endpoints.',
    kind: 'AI · Product & GEO',
    status: 'Live',
    tags: ['Astro', 'GEO', 'Cookieless BI'],
    skills: ['product-strategy', 'ai-evaluation', 'trust-compliance', 'communicating-quality'],
    lastActivity: '2026-11-23',
    links: [
      { label: 'Live site', href: 'https://ainpm.in/' },
      { label: 'GitHub', href: 'https://github.com/opnsrcntrbtr/ainpmdotin-webpage' },
    ],
  },
];

/** Experiments: public, early, and labelled honestly. No results are claimed unless published. */
export interface Lab { name: string; href: string; started: string; lastActivity: string; what: string; status: string; skills: string[]; }
export const LABS: Lab[] = [
  { name: 'MLX AutoResearch agent', href: 'https://github.com/opnsrcntrbtr/mlx-autoresearch-agent', started: '2026-08-04', lastActivity: '2026-08-05', what: 'A local agent (Qwen on MLX) edits one training script, trains for 5 minutes on an Apple silicon Mac, and keeps the change only if validation loss improves.', status: 'Prototype. 13 runs are listed in experiments/results.tsv, but only 2 match commits in the public history and no run logs are published, so no results are claimed yet. Runs used a synthetic pattern dataset.', skills: ['local-ai', 'ai-evaluation'] },
  { name: 'SEBI regulatory knowledge-base agent', href: 'https://github.com/opnsrcntrbtr/sebi-regulatory-knowledge-base-ai-agent', started: '2025-11-27', lastActivity: '2025-11-28', what: 'An agentic RAG toolkit over SEBI regulations in LangChain.js and LangGraph; an early step before SEBI Circular RAG.', status: 'Prototype, superseded', skills: ['rag-product', 'trust-compliance'] },
  { name: 'UPI offline payment PWA (NFC)', href: 'https://github.com/opnsrcntrbtr/UPI-Offline-Payment-PWA-NFC-Based', started: '2025-11-15', lastActivity: '2025-11-28', what: 'Design for offline UPI payments by NFC tap with QR fallback, enforcing UPI Lite limits (Rs 1,000 per payment, Rs 5,000 balance).', status: 'Scaffolding only; payment flows not built', skills: ['trust-compliance', 'privacy-security'] },
  { name: 'GenAI Tasker Lite (Android)', href: 'https://github.com/opnsrcntrbtr/genAI-edge-tasker-lite', started: '2025-09-13', lastActivity: '2026-05-31', what: 'An offline-first Android 14 task manager with on-device semantic search, plus a phased roadmap to real embeddings.', status: 'Educational scaffold', skills: ['local-ai'] },
];
