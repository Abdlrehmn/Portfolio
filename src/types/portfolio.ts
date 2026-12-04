export interface Profile {
  name: string;
  title: string;
  location: string;
  role: string;
  company: string;
  education: string;
  siteUrl: string;
  heroDescription: string;
  aboutLead: string;
  aboutCurrent: string;
  aboutGoal: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  category: string;
  github?: string;
  demo?: string;
  symbol?: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  active: boolean;
  description: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  github: string;
  linkedin: string;
}

export type SocialLinks = Partial<Record<"GitHub" | "LinkedIn" | "WhatsApp", string>>;
