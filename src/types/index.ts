import type { LucideIcon } from "lucide-react";

export type Theme = "dark" | "light";
export type ThemePreference = Theme | "system";
export type ViewMode = "recruiter" | "client";
export type ProjectOwnership = "personal" | "company";
export type SourceCodeStatus = "public" | "private-company";

export interface LinkSet {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  resume: string;
  domain: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  category: "Backend" | "Full Stack" | "IoT" | "Cloud" | "Automation" | "Computer Vision";
  ownership: ProjectOwnership;
  company?: string;
  subtitle?: string;
  contributionLabel?: string;
  sourceCodeStatus: SourceCodeStatus;
  confidentialityNotice?: string;
  contributionBoundary?: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  technologies: string[];
  features: string[];
  architecture: string[];
  security: string[];
  database: string[];
  deployment: string[];
  challenges: string[];
  implemented: string[];
  outcomes: string[];
  learned?: string[];
  repository?: string;
  liveDemo?: string;
  status: "Live ready" | "Repository ready" | "Private production" | "Demo pending";
}

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface Service {
  title: string;
  icon: LucideIcon;
  description: string;
  deliverables: string[];
  technologies: string[];
}

export interface ArchitectureCard {
  title: string;
  icon: LucideIcon;
  description: string;
  points: string[];
}
