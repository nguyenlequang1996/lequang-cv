export type Language = 'en' | 'vi';

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export type SkillTone = 'teal' | 'sky' | 'cyan' | 'lime' | 'amber' | 'slate';

export interface SkillGroup {
  category: string;
  tone: SkillTone;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  highlights: string[];
  techStack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface CertificationItem {
  yearOrBadge: string;
  title: string;
  detail?: string;
}

export interface UiLabels {
  previewA4: string;
  closePreview: string;
  printNow: string;
  a4PreviewHint: string;
  sections: {
    summary: string;
    experience: string;
    skills: string;
    education: string;
    certifications: string;
  };
  currentBadge: string;
  yearsExpBadge: string;
  experienceDuration: {
    year: string;
    years: string;
    month: string;
    months: string;
  };
}

export interface ResumeContent {
  name: string;
  roleTitle: string;
  profileImage: string;
  contact: ContactInfo;
  summary: string;
  skills: SkillGroup[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  ui: UiLabels;
}
