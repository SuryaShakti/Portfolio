export interface Project {
  num: string;
  section: string;
  tags: string;
  pp: string;
  company: string;
  headlineParts: string[];
  headlineEm: number[];
  dek: string;
  specs: Array<{ dt: string; dd: string; emPart?: string }>;
  metrics: Array<{ value: string; label: string }>;
  theme: 'paper' | 'ink';
  heroImg: string;
  heroAlt: string;
  shotImg: string;
  shotAlt: string;
  heroCap: string;
  shotCap: string;
}

export interface Article {
  section: string;
  readTime: string;
  headlineParts: string[];
  headlineEmParts: number[];
  dek: string;
  photoUrl: string;
  photoAlt: string;
  photoCap: string;
  bodyHtml: string;
  pullQuote: string;
  signature: string;
  dropLetter: string;
  nums: Array<{ dt: string; dd: string; emPart?: string }>;
}

export interface SkillEntry {
  name: string;
  style: string;
  small?: string;
}

export interface SkillCategory {
  num: string;
  title: string;
  subtitle: string;
  skills: SkillEntry[];
}

export interface SpreadMeta {
  label: string;
  folio: string;
  theme: 'paper' | 'ink' | 'split';
}
