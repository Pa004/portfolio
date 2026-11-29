export type LocalizedText = { en: string; es: string };

export interface ProjectEvidenceFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProjectEvidence {
  title: LocalizedText;
  facts?: ProjectEvidenceFact[];
  steps?: LocalizedText[];
}

export interface Project {
  id: string;
  name: string;
  description: LocalizedText;
  tags: string[];
  liveUrl?: string;
  liveAction?: { en: string; es: string };
  repoUrl?: string;
  featured: boolean;
  status: "live" | "deployed" | "repository";
  imageUrl?: string;
  evidence?: ProjectEvidence;
}

export interface Skill {
  category: { en: string; es: string };
  icon: string;
  items: string[];
  note: LocalizedText;
  color: "blue" | "cyan" | "gray" | "purple";
}

export type Lang = "en" | "es";

export interface EducationLink {
  label: string;
  url: string;
  color: string;
}

export interface EducationItemData {
  id: string;
  type: "degree" | "cert";
  institution: string;
  degree: { en: string; es: string };
  period: string;
  location: string;
  description: { en: string; es: string };
  tags: string[];
  links: EducationLink[];
  accent: "blue" | "cyan" | "purple";
  current: boolean;
}

export interface ExperienceItemData {
  id: string;
  role: { en: string; es: string };
  organization: string;
  period: string;
  location: string;
  description: { en: string; es: string };
  tags: string[];
  links: EducationLink[];
  accent: "blue" | "cyan" | "purple";
  current: boolean;
}
