import { Cloud, Code2, Cpu, DatabaseZap, ServerCog } from "lucide-react";
import type { Service } from "../types";

export const services: Service[] = [
  {
    title: "Java and Spring Boot Development",
    icon: ServerCog,
    description: "Backend services for business workflows, secure APIs, data access, and production maintenance.",
    deliverables: ["REST API development", "Business-logic implementation", "Database integration", "Authentication and authorization", "Bug fixing", "Performance improvements"],
    technologies: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "JWT"],
  },
  {
    title: "Full-Stack Web Applications",
    icon: Code2,
    description: "End-to-end web apps with a Spring Boot backend, React frontend, and deployment support.",
    deliverables: ["Spring Boot backend", "React frontend", "Responsive UI", "API integration", "PostgreSQL database", "Deployment support"],
    technologies: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Docker"],
  },
  {
    title: "Existing Application Modernization",
    icon: DatabaseZap,
    description: "Modernize older systems with stronger architecture, improved security, and maintainable frontend stacks.",
    deliverables: ["PHP or legacy backend migration", "HTML frontend migration to React", "MySQL-to-PostgreSQL migration", "Security improvements", "Architecture restructuring"],
    technologies: ["Java", "React", "PostgreSQL", "Nginx", "REST APIs"],
  },
  {
    title: "IoT and Device Integration",
    icon: Cpu,
    description: "Device-event processing, edge-to-cloud synchronization, and operational dashboards.",
    deliverables: ["MQTT integration", "RFID and device-event processing", "Raspberry Pi applications", "Real-time dashboards", "Edge-to-cloud synchronization"],
    technologies: ["MQTT", "TCP", "SQLite", "Spring Boot", "React"],
  },
  {
    title: "Deployment and Production Support",
    icon: Cloud,
    description: "Production readiness support for domains, SSL, reverse proxies, containers, and cloud servers.",
    deliverables: ["Dockerization", "AWS or DigitalOcean deployment", "Nginx configuration", "Domain and SSL setup", "Production issue analysis"],
    technologies: ["Docker", "AWS EC2", "DigitalOcean", "Nginx", "Linux"],
  },
];
