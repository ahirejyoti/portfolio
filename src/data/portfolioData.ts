import { CaseStudy, ExperienceEntry, SkillGroup } from '../types/portfolio';

export const PROFILE = {
  name: 'Jyoti Ahire',
  initials: 'JA',
  role: 'Lead UX Designer, UX Strategist & Senior UX Researcher',
  targetPositioning: 'Executive UX Leadership · VP UX · Head of UX · Lead UX Researcher',
  location: 'Navi Mumbai, Maharashtra, India',
  phone: '+91-9167698788',
  email: 'ahirejyots1@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/jyoti-ahire-8605b0456/',
  cvPdfUrl: '/Jyoti_Ahire_Lead_UX_CV.pdf',
  cvPdfFilename: 'Jyoti_Ahire_Lead_UX_CV.pdf',
  cvDownloadUrl: '/Jyoti_Ahire_Lead_UX_CV.docx',
  cvFilename: 'Jyoti_Ahire_Lead_UX_CV.docx',
  availability: 'Open to VP UX, Head of UX & Lead UX Research roles globally',
  heroHeadline:
    'Designing high-trust enterprise systems where research rigor drives executive outcomes.',
  heroSubtitle:
    '10+ years shaping complex Banking, FinTech, Data Analytics, and AI-enabled products. Combining multi-market design leadership (12-member team) with quantitative analytics in Power BI, Tableau, SQL, and Python.',
  executiveSummary:
    'Strategic UX Design & Research Leader with 10+ years of experience—including leading a 12-member regional design team—shaping enterprise products, research programs, and scalable design systems across B2B SaaS, FinTech, media analytics, and internal operations platforms. Proven ability to partner with VP and cross-functional product/engineering leadership to convert ambiguous business priorities into high-impact, user-validated workflows.',
};

export const HERO_METRICS = [
  {
    value: '10+ Yrs',
    label: 'Enterprise UX Strategy, Product Design & Research Leadership',
  },
  {
    value: '12 Designers',
    label: 'Regional Design Pods Led & Mentored Across Global Markets',
  },
  {
    value: '6 Weeks',
    label: 'Discovery-to-Launch Multi-Market Platform Consolidation',
  },
  {
    value: '75–95 hrs/wk',
    label: 'Team Capacity Unlocked via GenAI-Enabled DesignOps Workflows',
  },
];

export const LEADERSHIP_PHILOSOPHY = [
  {
    number: '01',
    title: 'Evidence Over Aesthetic Opinion',
    description:
      'Every architectural recommendation is anchored in mixed-methods proof—triangulating contextual desk shadowing and moderated usability benchmarks with Power BI, Tableau, SQL, and behavioral log telemetry.',
  },
  {
    number: '02',
    title: 'Calibrated Human-in-the-Loop AI',
    description:
      'In regulated financial and enterprise operations, black-box automation erodes trust. I design Co-Pilot + Guardrail systems where AI surfaces provenance, precedent counts, and explicit field diffs while humans retain accountable control.',
  },
  {
    number: '03',
    title: 'Zero-Swivel-Chair Enterprise Ergonomics',
    description:
      'Enterprise workers lose massive velocity acting as human middleware across disconnected legacy screens. Flattening multi-window cognitive switching unlocks measurable operational capacity without adding headcount.',
  },
  {
    number: '04',
    title: 'Design Systems as Risk Governance',
    description:
      'At scale, consistency is risk mitigation. Reusable design tokens, WCAG AA contrast contracts, keyboard-first ergonomics, and structured 30-minute design critiques ensure regional pods ship one cohesive standard.',
  },
];

export const RESEARCH_CAPABILITIES = [
  {
    phase: '01 · Discovery',
    title: 'Contextual Inquiry & Telemetry Triangulation',
    methods: ['Live Cut-Off Desk Shadowing', 'Critical-Incident Interviews', '90-Day Aging & Rework Logs', 'Stakeholder VP Alignment'],
    detail:
      'Non-intrusive 30-minute observation bursts paired with SQL/Power BI behavioral funnel diagnostics to locate real workflow leaks before wireframing begins.',
  },
  {
    phase: '02 · Architecture',
    title: 'Service Blueprints & Decision-Sequence IA',
    methods: ['Closed & Open Card Sorting', 'Service Blueprint Mapping', 'Exception Taxonomy', 'Role-State Flow Modeling'],
    detail:
      'Structuring multi-role journeys (Maker, Checker, Team Lead, Executive) around exact decision order rather than legacy database schemas.',
  },
  {
    phase: '03 · Validation',
    title: 'Moderated Usability Labs & Adversarial Testing',
    methods: ['Synthetic High-Stakes Tasks', 'Adversarial AI Trust Probes', 'SEQ (1–7) Benchmarking', 'Heuristic & WCAG Audits'],
    detail:
      'Stress-testing prototypes under simulated cut-off pressure—including intentionally low-confidence AI prompts—to verify calibrated trust and zero compliance defects.',
  },
  {
    phase: '04 · Impact',
    title: 'Quantitative Analytics & Longitudinal Ops',
    methods: ['Power BI & Tableau Dashboards', 'SQL & Python Analysis', 'AI Override & Rework Tracking', '30/60/90-Day Diary Studies'],
    detail:
      'Pairing speed KPIs with quality guardrails so handling-time gains never trigger downstream checker rework or rubber-stamping.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'clear-queue',
    slug: 'clear-queue',
    title: 'Clear Queue — Payments Exceptions Workbench',
    subtitle: 'AI-Assisted Institutional Clearing Triage & Four-Eyes Governance',
    category: 'Banking & FinTech',
    flagship: true,
    featuredWide: true,
    role: 'Lead UX Strategist & Lead UX Researcher',
    organization: 'Enterprise Wholesale Banking Concept · Mumbai Ops Target',
    timeline: '6-Week End-to-End Execution',
    tags: ['Wholesale Banking', 'Explainable AI', 'Maker-Checker', 'Design System', 'Usability Lab'],
    methods: ['Contextual Inquiry (N=18)', 'Log Telemetry', 'Card Sorting', 'Moderated Lab (N=16)'],
    executiveHeadline:
      'Eliminating swivel-chair cognition across 5+ clearing terminals to target -42% handling time and -65% SLA breaches.',
    researchHeadline:
      'Grounding explainable AI & high-density UX in 34 live clearing-floor research sessions under cut-off pressure.',
    summary:
      'Operations analysts handle high-volume held RTGS, Fedwire, and TARGET2 payments under unforgiving cut-offs where one wrong click moves millions irreversibly. Clear Queue unifies triage, AI evidence dossiers, and four-eyes verification into a keyboard-driven single-pane workbench.',
    problem:
      'Analysts averaged 14 tab switches per SSI mismatch exception across legacy queues, GLEIF, SWIFT Ref, and email escalations. 38% of handling time was spent hunting archived precedents, while 11.4% of repairs bounced back from Checkers due to missing field diffs and vague free-text rationales.',
    research: {
      approach:
        'Combined 18 live cut-off desk-shadowing and critical-incident interviews (15:00–17:00 IST/CET/EST peak) with 90-day rework log analysis, followed by an N=16 moderated usability benchmark (12 Makers, 4 Checkers).',
      sample: 'N = 34 Operations Practitioners (Makers, Senior Checkers, Team Leads)',
      keyInsights: [
        '38% time waste: Analysts spent longer locating prior settled wires in external archives than deciding the actual repair.',
        'AI Trust Threshold: Percentage confidence alone felt gimmicky; displaying exact precedent count + matching LEI/IMO/SSI IDs drove 2.4x trust adoption.',
        '68% of Checker rework occurred because approval screens lacked side-by-side Original vs. Proposed field diffs.',
        'Power-user divergence: Veterans rejected mouse-heavy modal wizards in favor of split-pane inspection and Vim-style J/K/E shortcuts.',
      ],
    },
    strategy: {
      vpFraming:
        'Positioned Clear Queue as a "Co-Pilot + Guardrail" architecture—unlocking ~56 analyst-hours/day per 60-analyst hub without adding headcount while protecting four-eyes regulatory compliance.',
      pillars: [
        'Triage by Imminent Value-at-Risk: Dynamic SLA countdown sorting and Team Lead corridor cut-off rebalancing instead of FIFO queues.',
        'Explainable AI Repair Dossier: Every AI suggestion shows confidence tier, source citation, precedent count, and requires explicit Maker review.',
        'Hard-Enforced Four-Eyes Separation: Self-approval locks, risk-bounded bulk actions (Sanctions & >$1M excluded), and immutable field-level audit logs.',
      ],
    },
    process: [
      {
        phase: 'Week 1 · Business Discovery',
        title: 'Corridor SLA Mapping & KPI Tree',
        detail: 'Mapped RTGS, Fedwire, TARGET2, and CHAPS exception taxonomies and aligned Ops, Compliance, and Tech on AHT, SLA, and Rework baselines.',
      },
      {
        phase: 'Week 2 · UX Research',
        title: 'Live Desk Shadowing & Affinity Wall',
        detail: 'Synthesized 312 behavioral observations into 6 systemic themes, 3 role personas (Maker, Checker, Team Lead), and a 6-stage lifecycle journey.',
      },
      {
        phase: 'Week 3 · UX Strategy & IA',
        title: 'Zero-Depth Split-Inspector Architecture',
        detail: 'Collapsed 6 legacy screens into a persistent Queue + Split-Inspector workspace plus a dedicated Team Lead Cut-Off Control Tower.',
      },
      {
        phase: 'Week 4 · UI & Design System',
        title: 'ClearQueue DS v1.0 Tokenization',
        detail: 'Built WCAG AA daylight slate surfaces, tabular monospace figures, and reusable <SLACountdown />, <AIExplainCard />, and <FourEyesDiff />.',
      },
      {
        phase: 'Week 5 · Prototype & Testing',
        title: 'Moderated Benchmark & Adversarial AI Test',
        detail: 'Validated 5 realistic tasks including an intentionally flawed 72%-confidence AI suggestion; analysts caught the bad fix 11/12 times.',
      },
      {
        phase: 'Week 6 · Executive Case Study',
        title: 'ROI Model & Guardrail Telemetry Plan',
        detail: 'Delivered interactive React/TS workbench prototype, verbatim Usability Test Script, and post-launch rubber-stamping guardrails.',
      },
    ],
    wireframeNotes: [
      'Pivot 1: Replaced 1-Click "Accept & Submit" with "Apply AI Fix to Draft" + deliberate "Submit for 4-Eyes Check" after 3/12 Makers skipped reading risk notes.',
      'Pivot 2: Left-Right Split Inspector outperformed Top-Bottom layout 9/10 for dual-24" widescreen ops monitors.',
      'Pivot 3: Added structured Rejection Reason Chips for Checkers so Makers immediately see missing postcodes or insufficient citations.',
    ],
    prototypeHighlights: [
      'Live Interactive React/TypeScript Workbench simulating ticking SLA cutoffs and Maker-Checker role switching.',
      'Keyboard-first power triage (J/K row stepping, E inspect/edit, ? shortcut overlay).',
      'Side-by-side Before -> After field diff viewer with inline immutable audit timeline.',
    ],
    outcomes: [
      { label: 'Target Handling Time', value: '-42%', context: '4m 15s -> 2m 25s per exception' },
      { label: 'Target SLA Breaches', value: '-65%', context: '2.3% -> < 0.8% of daily queue' },
      { label: 'Target Checker Rework', value: '-65%', context: '11.4% -> < 4.0% via field diffs' },
      { label: 'Usability Ease (SEQ)', value: '6.3 / 7', context: '+2.9 pts over legacy benchmark (N=16)' },
    ],
    accessibilityAndSystem: [
      'Color + Shape + Timer redundancy on critical SLAs (<15m) so urgency never relies on color alone.',
      'Daylight neutral palette (#F4F6F9) engineered for 9-hour fluorescent ops shifts with JetBrains Mono tabular numerals.',
      'Soft violet AI surface (#F5F3FF) visually separates AI inference from authoritative ledger fields.',
    ],
    previewVariant: 'clear-queue',
  },
  {
    id: 'onedoor',
    slug: 'onedoor',
    title: '"OneDoor" — Unified Front Door for Employee Requests',
    subtitle: 'VP-Level Business & UX Strategy · Enterprise Service Consolidation',
    category: 'Enterprise AI & Ops',
    flagship: true,
    featuredWide: false,
    role: 'Lead UX Strategist & Enterprise Product Designer',
    organization: 'Enterprise Operations Transformation',
    timeline: 'Strategic Discovery -> Unified Intake Architecture',
    tags: ['Service Consolidation', 'Service Blueprint', 'Taxonomy', 'VP Strategy', 'Guided Triage'],
    methods: ['Stakeholder Alignment', 'Service-Blueprint Mapping', 'Intake Taxonomy Audit', 'Intent Triage Testing'],
    executiveHeadline:
      'Consolidating fragmented IT, HR, and Operations intake portals into one governed front door aligned with leadership goals.',
    researchHeadline:
      'Untangling multi-department request routing through service-blueprint mapping and intent-based taxonomy restructuring.',
    summary:
      'Employees faced a maze of disconnected internal portals across IT, HR, and Operations—causing misrouted tickets, duplicate escalations, and zero leadership visibility into request demand. OneDoor unified intake under one strategic front door.',
    problem:
      'Fragmented internal portals forced employees to guess which department owned a problem before submitting a request. Siloed intake forms created inconsistent metadata, heavy manual ticket reassignments across service desks, and fragmented governance for leadership.',
    research: {
      approach:
        'Facilitated multi-department stakeholder alignment workshops across IT, HR, and Operations while mapping end-to-end service blueprints and auditing historical misrouted ticket taxonomies.',
      sample: 'Cross-functional Service Owners, Fulfillment Leads & Internal Employees',
      keyInsights: [
        'Employees think in terms of life/work intent ("Onboard a contractor", "Access analytics tool"), not internal org-chart silos.',
        'Legacy forms mirrored backend team structures, forcing requesters to choose technical routing codes upfront.',
        'Standardizing top-level intake taxonomy unlocked clean SLA accountability across fulfillment teams.',
      ],
    },
    strategy: {
      vpFraming:
        'Transformed a collection of competing departmental portals into one strategic intake platform with unified governance, predictable routing, and executive visibility.',
      pillars: [
        'Intent-Based Guided Triage: Replace org-chart navigation with plain-language intent routing that dynamically selects the right backend workflow.',
        'Unified Intake Taxonomy: Standardized request attributes, urgency tiers, and ownership rules across IT, HR, and Operations.',
        'End-to-End Status Transparency: Single request tracker eliminating "black hole" follow-up pings.',
      ],
    },
    process: [
      {
        phase: '01 · Executive Alignment',
        title: 'Cross-Department Governance Charter',
        detail: 'Aligned IT, HR, and Operations leadership around shared intake standards and ownership boundaries.',
      },
      {
        phase: '02 · Service Blueprinting',
        title: 'Frontstage vs. Backstage Routing Map',
        detail: 'Mapped every handoff from employee intent to fulfillment queue, exposing duplicate approval gates.',
      },
      {
        phase: '03 · Taxonomy & Flows',
        title: 'Intent-Driven Triage Architecture',
        detail: 'Restructured dozens of siloed forms into a clean progressive-disclosure intake engine.',
      },
      {
        phase: '04 · Validation',
        title: 'Findability & Routing Accuracy Checks',
        detail: 'Validated taxonomy labels with employees to eliminate guesswork on common cross-functional requests.',
      },
    ],
    wireframeNotes: [
      'Replaced department-first dropdowns with intent search + curated "Most Requested" starter tiles.',
      'Progressive form reveal only surfaces compliance or manager-approval fields when triggered by the selected intent.',
    ],
    prototypeHighlights: [
      'Unified search-first portal with smart intent suggestions and live ticket tracking.',
      'Dynamic routing preview showing expected fulfillment owner and SLA window before submission.',
    ],
    outcomes: [
      { label: 'Portal Consolidation', value: '3 -> 1', context: 'Unified IT, HR & Ops into a single front door' },
      { label: 'Routing Clarity', value: 'Zero Guesswork', context: 'Intent-based guided triage replaced org-chart lookup' },
      { label: 'Governance Model', value: 'Standardized', context: 'Cross-team ticket routing & executive oversight' },
    ],
    accessibilityAndSystem: [
      'WCAG AA accessible form controls with clear inline validation and keyboard-navigable intent search.',
      'Shared intake card, status badge, and timeline components built for multi-department scale.',
    ],
    previewVariant: 'onedoor',
  },
  {
    id: 'audience-measurement',
    slug: 'audience-measurement',
    title: 'Audience Measurement — Decision-Ready Analytics UX',
    subtitle: 'Enterprise Data Visualization & Executive BI Reporting',
    category: 'Data & Analytics',
    flagship: false,
    featuredWide: false,
    role: 'Lead UI/UX Designer & Analytics UX Specialist',
    organization: 'Nielsen India Pvt Ltd',
    timeline: 'Multi-Release Enterprise Analytics Program',
    tags: ['Data Visualization', 'Executive Dashboards', 'Power BI / Tableau', 'Drill-Down IA', 'Media Analytics'],
    methods: ['Analytical Workflow Audits', 'Stakeholder Interviews', 'Information Hierarchy Testing', 'Data Viz Prototyping'],
    executiveHeadline:
      'Turning dense, multi-dimensional audience datasets into scannable executive insights that accelerate commercial decisions.',
    researchHeadline:
      'Evaluating analytical decision workflows to bridge raw statistical reporting and high-velocity stakeholder comprehension.',
    summary:
      'Business and media stakeholders struggled to extract clear strategic signals from dense, multi-dimensional audience measurement spreadsheets and legacy reporting views. Redesigned the analytical experience around executive summaries, comparative benchmarks, and progressive drill-downs.',
    problem:
      'Raw audience measurement outputs buried critical reach, share, and engagement shifts inside sprawling tables and disconnected chart exports, creating insight bottlenecks before client and leadership reviews.',
    research: {
      approach:
        'Evaluated how analysts, commercial leads, and media executives actually read and act on audience datasets—pairing qualitative workflow discovery with quantitative usage patterns.',
      sample: 'Media Planners, Commercial Account Leads & Executive Stakeholders',
      keyInsights: [
        'Executives first ask "What changed vs. benchmark and why?" before wanting granular demographic splits.',
        'Forcing users to configure 6+ filters upfront stalled exploration; smart comparative defaults accelerated time-to-insight.',
        'Consistent visual encoding across markets prevented misreading cross-platform reach metrics.',
      ],
    },
    strategy: {
      vpFraming:
        'Shifted the product from a passive data-dump utility to a decision-ready executive intelligence workspace.',
      pillars: [
        'Executive Summary First: Top-level KPI deltas and anomaly callouts above dense dimensional breakdowns.',
        'Comparative Views by Default: Side-by-side period, segment, and competitor benchmarking.',
        'Progressive Drill-Downs: Clean hierarchy from headline trend -> cohort driver -> exportable evidence.',
      ],
    },
    process: [
      {
        phase: '01 · Workflow Audit',
        title: 'Decision Bottleneck Mapping',
        detail: 'Identified where commercial teams exported data to Excel/slides just to answer basic comparison questions.',
      },
      {
        phase: '02 · Visual Architecture',
        title: 'Summary-to-Detail Information Hierarchy',
        detail: 'Designed a 3-tier dashboard pattern: Headline KPI Strip -> Comparative Trend Canvas -> Filtered Segment Grid.',
      },
      {
        phase: '03 · BI Alignment',
        title: 'Power BI & Tableau Pattern Parity',
        detail: 'Applied data science and BI best practices (SQL/Power BI/Tableau) so chart semantics matched analyst mental models.',
      },
    ],
    wireframeNotes: [
      'Introduced pinned benchmark comparison strips so users never lose baseline context while scrolling cohorts.',
      'Replaced cluttered multi-axis charts with synchronized small multiples for cleaner cross-segment scanning.',
    ],
    prototypeHighlights: [
      'Interactive cohort drill-down with instant benchmark toggles and tabular monospace precision.',
      'Executive-ready summary cards formatted for rapid leadership decision reviews.',
    ],
    outcomes: [
      { label: 'Comprehension Speed', value: 'Accelerated', context: 'Faster interpretation of reach & engagement trends' },
      { label: 'Decision Utility', value: 'Actionable', context: 'Converted raw reporting tables into executive narratives' },
      { label: 'BI Integration', value: 'Unified', context: 'Bridged UX design with Power BI & Tableau analytics' },
    ],
    accessibilityAndSystem: [
      'Color-blind-safe sequential and diverging chart palettes paired with direct data labels.',
      'Tabular numeric alignment across all comparative tables for rapid vertical scanning.',
    ],
    previewVariant: 'audience',
  },
  {
    id: 'data-classification',
    slug: 'data-classification',
    title: 'Add Data Classification — Embedded Compliance UX',
    subtitle: 'Enterprise Data Governance & Risk-Reduction Workflow',
    category: 'Banking & FinTech',
    flagship: false,
    featuredWide: false,
    role: 'Lead UX Designer & UX Researcher',
    organization: 'Enterprise Governance & Compliance Workflow',
    timeline: 'Focused Workflow Redesign',
    tags: ['Data Governance', 'Compliance UX', 'Risk Reduction', 'Progressive Disclosure', 'Upload Journeys'],
    methods: ['Decision-Point Mapping', 'Cognitive Load Assessment', 'Policy Cue Testing', 'Default Architecture'],
    executiveHeadline:
      'Eliminating compliance friction and upload drop-off by embedding sensitivity classification directly into daily document workflows.',
    researchHeadline:
      'Mapping user decision points and cognitive load to replace disruptive compliance popups with low-friction contextual defaults.',
    summary:
      'Enterprise teams often abandon or misclassify sensitive documents when governance steps feel punitive, ambiguous, or bolted onto the end of a workflow. Embedded data classification seamlessly into creation and upload moments.',
    problem:
      'Disconnected compliance prompts caused high cognitive load, inconsistent sensitivity tagging across teams, and upload drop-offs—exposing the enterprise to audit and data-leakage risk.',
    research: {
      approach:
        'Mapped exact user decision points across document creation and upload journeys to pinpoint where policy ambiguity triggered guesswork or abandonment.',
      sample: 'Enterprise Knowledge Workers, Compliance Stakeholders & Document Owners',
      keyInsights: [
        'Users did not understand abstract legal tier names without concrete real-world document examples.',
        'Bolt-on post-upload modals felt like interruptions, encouraging users to click the fastest default regardless of accuracy.',
        'Inline policy cues + smart low-friction defaults improved confidence without slowing daily output.',
      ],
    },
    strategy: {
      vpFraming:
        'Aligned Security/Compliance risk reduction with employee productivity—making the compliant choice the fastest, clearest path.',
      pillars: [
        'Inline Workflow Embedding: Classify at the moment of upload or creation rather than via disruptive post-hoc gates.',
        'Progressive Disclosure: Plain-language tier summaries upfront, expandable policy examples on hover/demand.',
        'Low-Friction Smart Defaults: Pre-suggest context-appropriate tiers with clear visual confirmation.',
      ],
    },
    process: [
      {
        phase: '01 · Journey Mapping',
        title: 'Creation & Upload Friction Audit',
        detail: 'Pinpointed drop-off and mislabeling triggers across legacy multi-step classification dialogs.',
      },
      {
        phase: '02 · Content & Microcopy',
        title: 'Plain-Language Policy Cues',
        detail: 'Rewrote dense governance labels into scannable examples (Public, Internal, Confidential, Restricted).',
      },
      {
        phase: '03 · Interaction Design',
        title: 'Inline Selector & Guardrail States',
        detail: 'Designed compact pill selectors with instant downstream sharing/retention impact previews.',
      },
    ],
    wireframeNotes: [
      'Moved classification from a blocking final modal into an inline upload strip with a 1-click tier pill.',
      'Added subtle contextual warnings only when external sharing conflicted with Confidential/Restricted tags.',
    ],
    prototypeHighlights: [
      'Inline sensitivity badge strip inside document upload and share dialogs.',
      'Expandable "Which tier fits?" progressive disclosure helper.',
    ],
    outcomes: [
      { label: 'Audit Readiness', value: 'Strengthened', context: 'Consistent sensitivity tagging across enterprise teams' },
      { label: 'Workflow Velocity', value: 'Zero Slowdown', context: 'Embedded defaults avoided interrupting daily work' },
      { label: 'Drop-Off Risk', value: 'Reduced', context: 'Clear policy cues eliminated classification guesswork' },
    ],
    accessibilityAndSystem: [
      'Accessible radio-group semantics, clear focus indicators, and icon+label tier differentiation.',
      'Reusable classification badge tokens ready for document management and FinTech portals.',
    ],
    previewVariant: 'classification',
  },
  {
    id: 'nielsen-design-ops',
    slug: 'nielsen-design-ops',
    title: 'Multi-Market Consolidation & GenAI DesignOps',
    subtitle: 'Scaling a 12-Designer Regional Org & Unified Design System',
    category: 'Design Systems',
    flagship: true,
    featuredWide: true,
    role: 'Lead UI/UX Designer & Regional Design Team Lead',
    organization: 'Nielsen India Pvt Ltd — Mumbai (Sep 2018 – Nov 2026)',
    timeline: '6-Week Consolidation Launch · Ongoing Org Scale',
    tags: ['12-Member Team Lead', 'Design System', 'GenAI DesignOps', 'Multi-Market', 'VP Partnership'],
    methods: ['Pod Governance', 'Design Critique Rituals', 'Power BI / Tableau Analytics', 'GenAI Workflow Automation'],
    executiveHeadline:
      'Leading 12 designers across regional pods to ship a multi-market consolidation in 6 weeks while unlocking 75–95 hrs/week via GenAI.',
    researchHeadline:
      'Combining qualitative discovery with Power BI & Tableau behavioral analytics to govern multi-market UX quality at scale.',
    summary:
      'At Nielsen India, I scaled and led a 12-member design team organized into regional pods—partnering directly with VP, product, and engineering leaders to unify fragmented market tools into one enterprise standard and modernize delivery with Generative AI.',
    problem:
      'Multiple regional markets operated with divergent tools, inconsistent UI patterns, and heavy manual iteration overhead—making cross-market consolidation slow and creating tension between local stakeholder requests and global design standards.',
    research: {
      approach:
        'Paired qualitative regional user discovery with quantitative engagement and campaign analytics in Power BI and Tableau to pinpoint adoption friction and validate unified patterns.',
      sample: 'Multi-Market Enterprise Users, Regional Product Pods & Executive Leadership',
      keyInsights: [
        'Regional differences were largely workflow configuration needs—not reasons to fork core UI components.',
        'Structured design critiques and growth plans eliminated bottleneck escalations to senior leadership.',
        'Integrating GenAI into exploration, copy variations, and asset prep freed designers for high-value strategy and research.',
      ],
    },
    strategy: {
      vpFraming:
        'Operated as primary design partner to senior leadership—translating ambiguous multi-market priorities into a unified system with real-time executive visibility.',
      pillars: [
        'Parallel Regional Pod Model: Coordinated pods working from one shared component library and governance cadence.',
        'AI-Accelerated DesignOps: Embedded Generative AI tools into multi-market workflows without adding headcount.',
        'Evidence-Backed Executive Reviews: Defended UX trade-offs with Power BI/Tableau metrics and qualitative validation.',
      ],
    },
    process: [
      {
        phase: '01 · Org Structuring',
        title: '12-Designer Pod Delegation & Coaching',
        detail: 'Managed workload delegation, performance reviews, career growth plans, and cross-functional conflict resolution.',
      },
      {
        phase: '02 · Rapid Consolidation',
        title: '6-Week Discovery-to-Launch Sprint',
        detail: 'Aligned parallel pods with product and engineering leads to consolidate fragmented market tools into one platform.',
      },
      {
        phase: '03 · System Governance',
        title: 'Reusable UI Patterns & Brand Standards',
        detail: 'Enforced enterprise brand guidelines and shared component usage across markets.',
      },
      {
        phase: '04 · AI Transformation',
        title: 'GenAI Workflow Integration',
        detail: 'Operationalized Generative AI tooling to compress iteration cycles across the 12-person design org.',
      },
    ],
    wireframeNotes: [
      'Standardized regional configuration slots inside global page templates so local behaviors never broke core IA.',
      'Instituted structured critique gates ensuring alignment before engineering handoff.',
    ],
    prototypeHighlights: [
      'Real-time leadership visibility dashboards tracking multi-market rollout readiness.',
      'Unified Figma pattern library shared across regional pods.',
    ],
    outcomes: [
      { label: 'Team Scale Led', value: '12 Designers', context: 'Regional pods with coaching & performance reviews' },
      { label: 'Consolidation Speed', value: '~6 Weeks', context: 'Discovery to multi-market platform launch' },
      { label: 'GenAI Capacity Gain', value: '75–95 hrs/wk', context: 'Unlocked across team without added headcount' },
      { label: 'Decision Rigor', value: 'BI + UX', context: 'Power BI & Tableau analytics paired with discovery' },
    ],
    accessibilityAndSystem: [
      'Enforced brand guidelines, WCAG legibility, and reusable UI component contracts across markets.',
      'Built structured mentoring & conflict-mediation rituals under high-pressure release timelines.',
    ],
    previewVariant: 'design-ops',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Lead UI/UX Designer',
    company: 'Nielsen India Pvt Ltd',
    location: 'Mumbai, India',
    period: 'Sep 2018 – Nov 2026',
    summary:
      'Lead a 12-member regional design team while serving as primary UX partner to VP, product, and engineering leadership across multi-market enterprise platforms.',
    highlights: [
      {
        title: 'Regional Design Team Leadership',
        detail: 'Led and managed a 12-member design team structured into regional pods across markets, balancing local user behaviors with a unified enterprise design standard.',
        metric: '12 Designers',
      },
      {
        title: '6-Week Multi-Market Consolidation Launch',
        detail: 'Coordinated parallel regional design pods alongside product and engineering leads to take a flagship multi-market platform from discovery to launch, consolidating fragmented tools with real-time leadership visibility.',
        metric: '~6 Weeks',
      },
      {
        title: 'AI-Accelerated DesignOps',
        detail: 'Integrated Generative AI tools into multi-market design workflows to compress iteration cycles without adding headcount.',
        metric: '75–95 Hrs/Wk Saved',
      },
      {
        title: 'Executive & VP Stakeholder Partnership',
        detail: 'Translated complex multi-market requirements into strategic UX recommendations and defended design decisions in senior leadership reviews.',
      },
      {
        title: 'UX Research & Data-Informed Optimization',
        detail: 'Paired qualitative user discovery with quantitative engagement and campaign analytics in Power BI and Tableau to pinpoint friction and validate hypotheses.',
      },
      {
        title: 'Design Systems, Governance & Coaching',
        detail: 'Enforced brand guidelines and reusable UI patterns at scale; conducted performance reviews, built growth plans for junior designers, and mediated creative conflicts.',
      },
    ],
  },
  {
    role: 'Photographer & Graphic Designer',
    company: 'Waman Hari Pethe Jewelers',
    location: 'Mumbai, India',
    period: 'Sep 2015 – Aug 2018',
    summary:
      'Directed end-to-end visual production, brand storytelling, and omnichannel campaign execution in coordination with commercial marketing teams.',
    highlights: [
      {
        title: 'Omnichannel Campaign Direction',
        detail: 'Directed photography, visual production, and post-production for high-volume product launches across digital and print.',
      },
      {
        title: 'Brand Consistency & Quality Standards',
        detail: 'Enforced strict visual quality standards aligned with commercial campaign objectives under tight seasonal release schedules.',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Business & UX Strategy',
    kicker: 'VP & Executive Scope',
    skills: [
      'Enterprise Product Strategy',
      'Executive & VP Stakeholder Alignment',
      'Service Consolidation',
      'Value-Driven Roadmapping',
      'Design Governance',
      'ROI & KPI Modeling',
    ],
  },
  {
    category: 'UX Research & Quantitative Insights',
    kicker: 'Mixed-Methods Rigor',
    skills: [
      'Contextual Inquiry & Desk Shadowing',
      'Moderated Usability Testing',
      'Workflow Discovery & Task Analysis',
      'Heuristic & Accessibility Audits',
      'Power BI & Tableau',
      'SQL & Python (Analytics)',
    ],
  },
  {
    category: 'Enterprise Product & Design Systems',
    kicker: 'Figma-Quality Craft',
    skills: [
      'Complex Banking / FinTech Workflows',
      'Information Architecture',
      'Data Visualization & Dashboards',
      'Tokenized Design Systems',
      'Figma Prototyping',
      'WCAG AA Accessibility',
    ],
  },
  {
    category: 'Leadership & AI DesignOps',
    kicker: 'Org Scale & Velocity',
    skills: [
      '12-Member Team Management & Pod Delegation',
      'Mentoring & Performance Reviews',
      'Cross-Functional Conflict Resolution',
      'Structured Design Critiques',
      'GenAI Design Workflow Automation',
      'After Effects / Photoshop / 3D Storyboarding',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Diploma in Data Science',
    institution: 'IT Vedant',
    year: '2021',
    note: 'Python, SQL, Machine Learning (Foundational), Power BI, Tableau & Jupyter Analytics',
  },
  {
    degree: 'B.Sc. in Information Technology',
    institution: 'Glocal University, Saharanpur',
    year: 'Graduate',
    note: 'Core software systems, databases, and human-computer foundations',
  },
];
