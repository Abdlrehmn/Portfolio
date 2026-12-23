export interface Profile {
  name: string;
  title: string;
  location: string;
  role: string;
  company: string;
  education: string;
  siteUrl: string;
  cvUrl?: string;
  heroDescription: string;
  aboutLead: string;
  aboutCurrent: string;
}

export type SkillCategory =
  | "Programming Languages"
  | "Frontend Development"
  | "Backend Development"
  | "AI & Artificial Intelligence"
  | "Developer Tools";

export type SkillLearningStatus = "exploring" | "learning" | "practicing";

export interface SkillTechnology {
  name: string;
  description: string;
  learningStatus: SkillLearningStatus;
}

export interface SkillGroup {
  category: SkillCategory;
  items: SkillTechnology[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: "discover" | "plan" | "design" | "build" | "test" | "launch";
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Project {
  title: string;
  screenshot?: {
    src: string;
    alt: string;
  };
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  status: "in-progress" | "completed" | "archived";
}

export interface ExperienceEntry {
  position: string;
  organization: string;
  dates?: string;
  /** Set to true only while this is a current position. */
  active?: boolean;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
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
