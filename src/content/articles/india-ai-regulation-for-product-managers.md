---
title: "India AI Regulation for Product Managers (2026 Guide)"
description: "AI regulation in India for product managers, 2026: DPDP deadlines, SEBI rule on AI tools, RBI FREE-AI recommendations, AI-content labels and a checklist."
tldr: "India has no single AI Act. Binding duties come from existing law: the DPDP Act and Rules (most apply from 13 May 2027), IT Rules for intermediaries on synthetic content, and SEBI's rule holding regulated firms responsible for their AI tools. MeitY's guidelines and RBI's FREE-AI report are guidance."
pubDate: 2026-10-02
updatedDate: 2026-11-29
tags: ["Regulation", "India", "BFSI"]
readingMinutes: 8
faq:
  - q: "Does India have an AI law?"
    a: "No. As of October 2026 India has no standalone AI Act. It relies on MeitY's principles-based India AI Governance Guidelines, existing laws such as the IT Act and the Digital Personal Data Protection Act, and sector regulators including RBI and SEBI."
  - q: "When do the DPDP Rules apply?"
    a: "The DPDP Rules were notified in a Gazette notification dated 13 November 2025 and apply in phases. The Data Protection Board provisions took effect first, the consent manager framework came into force on 13 November 2026, and the remaining obligations, including consent, notices, security safeguards and breach reporting, apply from 13 May 2027."
  - q: "What is RBI's FREE-AI framework?"
    a: "FREE-AI is the Framework for Responsible and Ethical Enablement of AI, a report by a committee that the Reserve Bank of India set up, published in August 2025. It proposes seven guiding principles, or sutras, and 26 recommendations. It is a committee report, not an RBI direction."
  - q: "Has SEBI issued AI/ML guidelines?"
    a: "Detailed guidelines had not been issued as of 23 November 2026, but one binding rule already applies: regulation 16C of the SEBI (Intermediaries) Regulations, in force since 10 February 2025, makes a SEBI-regulated person that uses AI solely responsible for investor data, for output it relies on and for legal compliance. SEBI published a consultation paper in June 2025. In August 2026 its chairman said final guidelines would require human-in-the-loop controls, kill-switches and data governance, and on 14 November 2026 he said they would come soon and cover disclosures and accountability of regulated entities. No timeline has been given."
  - q: "What should an AI compliance checklist cover in India?"
    a: "Map where personal data enters prompts, logs, vector stores and training sets; check each use against the consented purpose; make consent flows work with registered consent managers; add human approval where money or rights move; build and test a kill-switch; label AI-generated media and document takedown; keep an evaluation set with refusal cases; and name one owner for AI governance."
  - q: "Do AI-generated images and audio need labels in India?"
    a: "For intermediaries, yes. The IT Rules, as amended in February 2026, require intermediaries whose services can create or share synthetically generated information to label it prominently, with a prefixed audio disclosure for audio. Some takedown windows are now three hours, and two hours for certain complaints about intimate or impersonating content."
sources:
  - href: "https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf"
    label: "MeitY: DPDP Act commencement notification (13 November 2025)"
  - href: "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf"
    label: "MeitY: Digital Personal Data Protection Rules, 2025 (Gazette)"
  - href: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf"
    label: "Digital Personal Data Protection Act, 2023 (penalty Schedule)"
  - href: "https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792753250139.pdf"
    label: "SEBI (Intermediaries) Regulations, 2008, consolidated: regulation 16C"
  - href: "https://www.sebi.gov.in/reports-and-statistics/reports/jun-2025/consultation-paper-on-guidelines-for-responsible-usage-of-ai-ml-in-indian-securities-markets_94687.html"
    label: "SEBI consultation paper on responsible usage of AI/ML (June 2025)"
  - href: "https://rbi.org.in/scripts/PublicationReportDetails.aspx?ID=1306"
    label: "RBI: FREE-AI Committee Report (August 2025)"
  - href: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc2025115685601.pdf"
    label: "India AI Governance Guidelines (November 2025)"
  - href: "https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf"
    label: "MeitY: IT Rules, 2021, updated as on 10 February 2026"
  - href: "https://www.indiasnews.net/news/279251495/sebi-to-soon-issue-aiml-guidelines-for-capital-markets-mandate-human-oversight-kill-switch-controls-chairman-pandey"
    label: "SEBI chairman on forthcoming AI/ML guidelines (August 2026)"
  - href: "https://www.medianama.com/2026/11/223-sebi-ai-disclosure-human-oversight-rules/"
    label: "MediaNama: SEBI to set AI disclosure and human-oversight rules (16 November 2026)"
  - href: "https://cyberaube.com/blog/dpdp-consent-manager-deadline-november-2026-data-fiduciary-playbook"
    label: "DPDP Rule 4 in force from 13 November 2026: registration status (updated 19 November 2026)"
---

> This guide is for orientation. It is not legal advice. On 29 November 2026 the DPDP dates, penalty schedule and consent manager net-worth rule, SEBI regulation 16C, the status of the RBI, SEBI and MeitY documents, and the IT Rules labelling and takedown text were checked against official sources. The SEBI chairman's statements, consent manager registrations and the IT amendment's 20 February start date were not re-checked (last review 23 November 2026). Check the primary sources and your counsel before relying on any date or duty.

## Does India have an AI law in 2026?

**No. India relies on existing laws, sector regulators and principles-based guidance rather than a single AI Act.** For a product manager, that means your duties depend on your domain and the data you touch.

The Ministry of Electronics and IT (MeitY) published the India AI Governance Guidelines in November 2025. They rely on existing law and voluntary measures, supported by "techno-legal" tools, and do not propose a separate AI law at this stage. A product team should separate what binds from what guides. **Binding, where they apply:** the Digital Personal Data Protection (DPDP) Act and Rules (in phases), the IT Rules for intermediaries, and sector rules such as SEBI's regulation 16C on AI tools. **Guidance or not yet final:** MeitY's guidelines, RBI's FREE-AI committee report and SEBI's June 2025 AI/ML consultation paper. A fintech product can touch several at once.

## What are the key dates?

**The consent manager rules came into force on 13 November 2026. The next date that matters is 13 May 2027, when full DPDP compliance applies.**

| Date | What happens | Who is affected |
|---|---|---|
| 10 Feb 2025 | SEBI regulation 16C on use of AI by regulated persons in force | SEBI-regulated persons |
| Aug 2025 | FREE-AI committee report published by RBI (recommendations) | Banks, NBFCs, regulated fintech |
| Nov 2025 | MeitY India AI Governance Guidelines | All AI products |
| 13 Nov 2025 | DPDP Rules notified; Data Protection Board provisions active | Anyone processing personal data |
| 20 Feb 2026 | IT Rules amendment on synthetic content in force | Intermediaries, including many generative AI services |
| Aug 2026 | SEBI says final AI/ML guidelines are coming shortly | Brokers, AMCs, market intermediaries |
| 13 Nov 2026 | DPDP consent manager framework (Rule 4) in force | Consumer products using consent |
| 14 Nov 2026 | SEBI chairman restates guidelines are coming, no timeline | Brokers, AMCs, market intermediaries |
| 13 May 2027 | Remaining DPDP obligations apply | Anyone processing personal data |

## What does the DPDP Act require from an AI product?

**It requires valid consent for a stated purpose (or another lawful ground), clear notices, security safeguards, breach reporting and respect for user rights. Most of these duties apply from 13 May 2027. The highest penalty in the Act's Schedule, for failing to take reasonable security safeguards against a breach, may extend to ₹250 crore; other breaches have lower caps.**

For AI products the practical questions are specific. What personal data goes into prompts, logs, embeddings and fine-tuning sets? Can you delete it on request, including from a vector index? Is the purpose you collected it for the purpose you are using it for? Since 13 November 2026, the consent manager rules are in force. A consent manager must be a company incorporated in India with net worth of at least ₹2 crore, and must register with the Data Protection Board. As of 19 November 2026 no registrations had been announced. Using one is optional for your users, so build consent flows that can accept one without depending on it. Significant Data Fiduciaries face extra duties. The safest design is to keep personal data out of model inputs unless the feature needs it, and to log what was sent.

## What do RBI and SEBI expect in financial services?

**SEBI already has a binding rule on responsibility for AI. Most of the detail from both regulators is still recommendation or consultation.**

Since 10 February 2025, regulation 16C of the SEBI (Intermediaries) Regulations makes any SEBI-regulated person that uses AI or machine-learning tools, built in-house or bought in, solely responsible for the privacy and security of investor data, for the output it relies on or deals with, and for compliance with applicable law. For a product manager, a vendor model does not move that responsibility.

SEBI also consulted on responsible AI/ML use in June 2025. In August 2026 its chairman said final guidelines would follow shortly and would require human-in-the-loop controls, kill-switches and data governance. On 14 November 2026, at the India International Trade Fair, he said they would come soon and cover disclosures, accountability of regulated entities and a human-in-the-loop approach. As of 23 November 2026 they had not been issued.

RBI's FREE-AI report of August 2025 is a committee's work. It proposes seven principles (trust, people first, innovation over restraint, fairness and equity, accountability, understandable by design, and safety, resilience and sustainability) and 26 recommendations. It is not a direction. A sensible product reading is to name an owner for each model, keep an inventory, explain decisions that affect customers and test for bias. Other RBI directions, such as those on digital lending, still bind where they apply. My [SEBI Circular RAG case study](/sebi-rag/) shows one way to design for this, and [Compliance Detective](/work/compliance-detective/) turns some of these duties into investigation cases.

## What are the rules for AI-generated content?

**The duties fall on intermediaries: synthetically generated content must be prominently labelled, and some takedown windows are measured in hours.** Under the IT Rules as amended (the amendment is reported in force from 20 February 2026), an intermediary whose service can create or share such content must label it prominently, use a prefixed audio disclosure for audio, and embed provenance metadata where technically feasible. Content it may not allow at all is handled separately.

The window to act after actual knowledge through a court order or government notice fell from 36 hours to three. For certain complaints from an affected individual, covering nudity, sexual content or impersonation including morphed images, it is two hours. Significant social media intermediaries must ask users to declare synthetic content and take technical measures to verify it. If your product generates or hosts media and acts as an intermediary, treat labelling and a fast takedown path as launch requirements.

## What is on an AI compliance checklist for DPDP, RBI and SEBI?

**Eight checks: map your data, match purpose, prepare for consent managers, add human approval, build a kill-switch, label synthetic media, keep evals and name one owner.** Run them before launch and again on every model change.

1. List every place personal data enters prompts, logs, vector stores and training sets.
2. Check each use against the purpose users consented to.
3. Design consent flows that can accept a registered consent manager (rules in force since 13 November 2026).
4. Add human approval wherever money or legal rights move.
5. Build a kill-switch and test it.
6. Label AI-generated media and document your takedown process.
7. Keep an evaluation set with refusal cases, as described in [Evals are the new PRD](/articles/evals-are-the-new-prd/).
8. Assign one owner for AI governance across DPDP, RBI and SEBI duties and the MeitY guidance.
