import { ArrowRight, Cloud, Database, HardDriveUpload, Monitor, RadioTower, Server, ShieldCheck, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ArchitectureNode {
  label: string;
  icon: LucideIcon;
  tags: string[];
}

interface ArchitectureView {
  eyebrow: string;
  title: string;
  description: string;
  nodes: ArchitectureNode[];
  notes: string[];
  contributions: string[];
}

const diagrams: ArchitectureView[] = [
  {
    eyebrow: "IOT PARKING SYSTEM",
    title: "Simplified Edge-to-Cloud IoT Architecture",
    description:
      "A sanitized view of an edge-to-cloud workflow involving device events, local processing, asynchronous messaging, backend services, centralized data storage, object storage, and a monitoring dashboard.",
    nodes: [
      { label: "Access and Vision Devices", icon: RadioTower, tags: ["RFID", "ANPR", "AI Cameras"] },
      { label: "Edge Processing Service", icon: Monitor, tags: ["Java", "SQLite"] },
      { label: "Bidirectional Message Synchronization", icon: ArrowRight, tags: ["MQTT"] },
      { label: "Backend Application Services", icon: Server, tags: ["Spring Boot"] },
      { label: "Centralized Relational Database", icon: Database, tags: ["PostgreSQL"] },
      { label: "Cloud Object Storage", icon: HardDriveUpload, tags: ["Object Storage"] },
      { label: "Monitoring and Administration UI", icon: Cloud, tags: ["React"] },
    ],
    notes: [
      "Configuration and master data can be managed through the web application and synchronized with edge systems.",
      "Bidirectional messaging supports event delivery from edge to cloud and configuration updates from cloud to edge.",
      "Vehicle and number-plate images can be stored in cloud object storage and displayed in monitoring interfaces.",
    ],
    contributions: [
      "Developed and maintained Spring Boot services and database workflows.",
      "Worked on device-event processing and asynchronous messaging integration.",
      "Implemented authentication, authorization, and tenant-aware data filtering.",
      "Supported React API integration, deployment, testing, and production troubleshooting.",
      "Worked with PostgreSQL in cloud services and SQLite in edge environments.",
    ],
  },
  {
    eyebrow: "WORKFORCE MANAGEMENT SYSTEM",
    title: "Simplified Workforce and Device Integration Flow",
    description:
      "A sanitized view of a role-based workforce platform involving web interfaces, secure APIs, access control, attendance-device integration, real-time updates, centralized storage, and containerized deployment.",
    nodes: [
      { label: "Administration and Supervisor UI", icon: Users, tags: ["React"] },
      { label: "REST Application Services", icon: Server, tags: ["Spring Boot"] },
      { label: "Authentication and Role-Based Access", icon: ShieldCheck, tags: ["JWT"] },
      { label: "Attendance Device Integration", icon: RadioTower, tags: ["Biometric Integration"] },
      { label: "Real-Time Notifications", icon: ArrowRight, tags: ["WebSocket"] },
      { label: "Centralized Workforce Database", icon: Database, tags: ["PostgreSQL"] },
      { label: "Containerized Cloud Deployment", icon: Cloud, tags: ["Docker", "Nginx", "SSL"] },
    ],
    notes: [
      "Supports worker, contractor, site, activity, attendance, and supervisor-assignment workflows.",
      "Attendance-device data is processed into dashboards, reports, exports, notifications, and missing-punch workflows.",
      "The application can be deployed using containers, a reverse proxy, HTTPS, and cloud infrastructure.",
    ],
    contributions: [
      "Developed backend modules for worker, contractor, site, attendance, and reporting workflows.",
      "Implemented JWT-based security and role-based authorization.",
      "Worked on supervisor-to-site access and device-synchronization workflows.",
      "Integrated frontend APIs and real-time notification flows.",
      "Supported PostgreSQL, Docker, Nginx, SSL, deployment, and production debugging.",
    ],
  },
  {
    eyebrow: "ATTENDANCE MANAGEMENT SYSTEM",
    title: "Full-Stack Attendance Management Architecture",
    description:
      "A system architecture I built for role-based academic attendance management with secure dashboards, backend APIs, relational data modeling, reporting, and deployment-ready structure.",
    nodes: [
      { label: "Role-Based Web Dashboards", icon: Users, tags: ["React"] },
      { label: "REST Application Services", icon: Server, tags: ["Spring Boot"] },
      { label: "Authentication and Authorization", icon: ShieldCheck, tags: ["Spring Security", "JWT"] },
      { label: "Business Service Layer", icon: ArrowRight, tags: ["Java"] },
      { label: "Persistence Layer", icon: Database, tags: ["Spring Data JPA", "Flyway"] },
      { label: "Academic Relational Database", icon: Database, tags: ["PostgreSQL"] },
      { label: "Reports and Audit Outputs", icon: Cloud, tags: ["Excel", "PDF", "Audit Logs"] },
    ],
    notes: [
      "Supports admin, HOD, professor, and student workflows with role-specific dashboards.",
      "Attendance sessions, student enrollment, faculty assignments, departments, courses, and sections are modeled relationally.",
      "Reporting workflows include attendance analytics, monthly trends, audit logs, Excel exports, and PDF exports.",
    ],
    contributions: [
      "Built the full-stack attendance management application architecture and implementation.",
      "Implemented Spring Boot REST APIs, Spring Security, JWT authentication, and role-based dashboards.",
      "Designed PostgreSQL entities, relationships, repositories, services, controllers, DTOs, and Flyway migrations.",
      "Developed attendance sessions, enrollment, faculty assignment, department, course, section, analytics, and reporting workflows.",
      "Added Excel/PDF reports, audit logs, password workflows, Docker setup, and sample data.",
    ],
  },
];

export default function ArchitectureDiagram() {
  return (
    <div className="mx-auto grid max-w-7xl gap-5">
      {diagrams.map((diagram) => (
        <article key={diagram.title} className="rounded-lg border border-slate-200 bg-slate-950 p-5 shadow-card dark:border-white/10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-300">{diagram.eyebrow}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">{diagram.title}</h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">{diagram.description}</p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-7">
            {diagram.nodes.map((node, index) => {
              const Icon = node.icon;
              return (
                <div key={node.label} className="relative rounded-lg border border-white/10 bg-white/[0.05] p-4">
                  <Icon className="text-accent-300" size={22} aria-hidden="true" />
                  <p className="mt-4 min-h-12 text-sm font-semibold leading-6 text-white">{node.label}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {node.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-1 font-mono text-[10px] font-semibold text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {index < diagram.nodes.length - 1 ? <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-accent-400 md:block" aria-hidden="true" /> : null}
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {diagram.notes.map((note) => (
              <div key={note} className="rounded-lg border border-white/10 bg-white/[0.04] p-3 text-sm leading-6 text-slate-300">
                {note}
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <h4 className="font-display text-lg font-semibold text-white">My Contribution</h4>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-300 md:grid-cols-2">
              {diagram.contributions.map((item) => (
                <li key={item} className="pl-4 before:-ml-4 before:mr-2 before:text-accent-300 before:content-['•']">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
