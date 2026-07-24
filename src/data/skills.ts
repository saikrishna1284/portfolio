import { Braces, Cloud, Container, Cpu, Database, Layers, ShieldCheck } from "lucide-react";
import type { ArchitectureCard, SkillGroup } from "../types";

export const skills: SkillGroup[] = [
  { title: "Backend", icon: Braces, skills: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs", "JWT", "Maven", "Flyway", "Microservices fundamentals"] },
  { title: "Frontend", icon: Layers, skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite"] },
  { title: "Databases", icon: Database, skills: ["PostgreSQL", "SQLite", "MySQL", "Database design", "Query optimization", "Transactions", "Indexing", "Pagination", "Locking"] },
  { title: "IoT and Integration", icon: Cpu, skills: ["MQTT", "TCP sockets", "Raspberry Pi", "RFID", "ANPR", "Biometric devices", "AI-camera integration", "Edge-to-cloud synchronization"] },
  { title: "DevOps and Cloud", icon: Cloud, skills: ["Git", "GitHub", "Docker", "AWS EC2", "DigitalOcean", "Nginx", "SSL", "Linux", "Postman", "Swagger"] },
  { title: "Engineering Knowledge", icon: ShieldCheck, skills: ["Authentication", "Authorization", "Role-based access control", "Multi-tenant systems", "CORS", "Reverse proxies", "Database transactions", "Production debugging", "Networking fundamentals", "API security"] },
];

export const architectureCards: ArchitectureCard[] = [
  {
    title: "REST API architecture",
    icon: Braces,
    description: "Clear contracts between UI workflows, backend controllers, services, repositories, and persistent storage.",
    points: ["DTOs and validation", "Controller-service boundaries", "Pagination and filtering"],
  },
  {
    title: "JWT authentication flow",
    icon: ShieldCheck,
    description: "Secure sign-in, token handling, role checks, and endpoint protection for backend services.",
    points: ["Role-based access", "Tenant-aware filters", "Protected API routes"],
  },
  {
    title: "IoT edge-to-cloud communication",
    icon: Cpu,
    description: "Device events move through edge storage, MQTT synchronization, backend processing, and live dashboards.",
    points: ["TCP device input", "SQLite offline path", "MQTT event sync"],
  },
  {
    title: "React-to-Spring Boot integration",
    icon: Layers,
    description: "Responsive frontend screens consume secure APIs and expose operational workflows clearly.",
    points: ["Reusable UI states", "API error handling", "Dashboard filters"],
  },
  {
    title: "PostgreSQL data flow",
    icon: Database,
    description: "Relational models, migrations, queries, indexes, and transactions support production workflows.",
    points: ["Flyway migrations", "Entity modeling", "Query debugging"],
  },
  {
    title: "Docker deployment flow",
    icon: Container,
    description: "Containerized services move from local validation to server deployment behind Nginx and SSL.",
    points: ["Docker images", "Environment variables", "Reverse proxy"],
  },
];
