export type AudienceLens = 'vp' | 'research';

export type CaseCategory =
  | 'All'
  | 'Banking & FinTech'
  | 'Enterprise AI & Ops'
  | 'Data & Analytics'
  | 'Design Systems';

export interface CaseMetric {
  label: string;
  value: string;
  context: string;
}

export interface CaseProcessStep {
  phase: string;
  title: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<CaseCategory, 'All'>;
  flagship?: boolean;
  featuredWide?: boolean;
  role: string;
  organization: string;
  timeline: string;
  tags: string[];
  methods: string[];
  executiveHeadline: string;
  researchHeadline: string;
  summary: string;
  problem: string;
  research: {
    approach: string;
    sample: string;
    keyInsights: string[];
  };
  strategy: {
    vpFraming: string;
    pillars: string[];
  };
  process: CaseProcessStep[];
  wireframeNotes: string[];
  prototypeHighlights: string[];
  outcomes: CaseMetric[];
  accessibilityAndSystem: string[];
  previewVariant: 'clear-queue' | 'onedoor' | 'audience' | 'classification' | 'design-ops';
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: {
    title: string;
    detail: string;
    metric?: string;
  }[];
}

export interface SkillGroup {
  category: string;
  kicker: string;
  skills: string[];
}
