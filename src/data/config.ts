import type { LinkSet } from "../types";

const assetBase = import.meta.env.BASE_URL;

export const siteConfig: LinkSet & {
  name: string;
  role: string;
  headline: string;
  location: string;
} = {
  name: "Govada Sai Krishna",
  role: "Java Backend & Full-Stack Developer",
  headline: "Building secure, scalable applications, IoT-integrated systems, and production-ready backend services.",
  location: "India",
  github: "https://github.com/saikrishna1284",
  linkedin: "https://www.linkedin.com/in/sai-krishna-govada-698032245",
  email: "saikrishnagovada15@gmail.com",
  phone: "9704301361",
  resume: `${assetBase}Govada-Sai-Krishna-Resume.pdf`,
  domain: "https://saikrishna1284.github.io/portfolio/",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
