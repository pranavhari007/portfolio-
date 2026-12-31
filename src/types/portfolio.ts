export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PortfolioProfile {
  name: string;
  shortName: string;
  tagline: string;
  primaryRoles: string;
  roles: readonly string[];
  location: string;
  education: string;
  college: string;
  currentYear: string;
  expectedGraduation: string;
  experience: string;
  bio: readonly string[];
  contact: {
    email: string;
    github: string;
    githubUsername: string;
    instagram: string;
    whatsapp: string;
    whatsappHref: string;
  };
}

export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'programming'
  | 'databases'
  | 'animation'
  | 'tools';

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  /** Approximate AI-assisted familiarity estimate (not an objective benchmark) */
  approxEstimate: number;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  items: readonly SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  year: string;
  status: string;
  project?: string;
  technologies?: readonly string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  institution: string;
  period: string;
}

export interface HackathonItem {
  id: string;
  event: string;
  title: string;
  problemStatementId?: string;
  category?: string;
  status: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  role?: string;
  status?: string;
  features: readonly string[];
  technologies: readonly string[];
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
}
