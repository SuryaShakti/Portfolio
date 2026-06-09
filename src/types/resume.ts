export interface ResumeProfile {
  network: string;
  url: string;
}

export interface ResumeLocation {
  city: string;
  country: string;
  tz: string;
}

export interface ResumeBasics {
  name: string;
  label: string;
  email: string;
  phone: string;
  location: ResumeLocation;
  profiles: ResumeProfile[];
  status: string;
  summary: string;
}

export interface HeadlineMetrics {
  runtime_improvement: string;
  scope_compression: string;
  users_reached: number;
  teams_decoupled: number;
  qa_coverage: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  from: string;
  to: string;
  highlights: string[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  location: string;
  from: string;
  to: string;
}

export interface ResumeSkills {
  languages: string[];
  frameworks: string[];
  state: string[];
  testing: string[];
  performance: string[];
  architecture: string[];
  tooling: string[];
  backend: string[];
}

export interface Resume {
  $schema: string;
  basics: ResumeBasics;
  headline_metrics: HeadlineMetrics;
  experience: ExperienceEntry[];
  skills: ResumeSkills;
  education: EducationEntry[];
}
