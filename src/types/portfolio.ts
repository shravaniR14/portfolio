export interface ProjectItem {
  id: string;
  number_label: string;
  title: string;
  category: string;
  description: string;
  tech_stack: string;
  image_url: string;
  images?: string[] | null;
  project_url: string;
  metric_badge?: string | null;
  sort_order: number;
  is_featured: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "core" | "secondary" | "hero";
  proficiency: number | null;
  icon_url: string | null;
  badge_text: string | null;
  sort_order: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string | null;
  highlights: string[];
  is_current: boolean;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string | null;
  period: string;
  gpa: string | null;
  sort_order: number;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  subtitle?: string | null;
  image_url: string | null;
  credential_url: string;
  sort_order: number;
}

export interface PortfolioData {
  heroSkills: SkillItem[];
  coreSkills: SkillItem[];
  secondarySkills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  resumeUrl: string | null;
  supabaseConfigured: boolean;
}
