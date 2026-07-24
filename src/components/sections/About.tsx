import { Download, Server, Shield, Workflow } from "lucide-react";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";
import { siteConfig } from "../../data/config";

const summary = [
  "Java and Spring Boot backend development",
  "React frontend development",
  "PostgreSQL, SQLite, and database design",
  "REST APIs, JWT authentication, and role-based authorization",
  "IoT device integration with MQTT messaging",
  "Docker deployment on AWS EC2 and DigitalOcean",
  "Nginx, SSL, Linux, and production debugging",
  "Multi-tenant application workflows",
];

export default function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="Professional Summary"
        title="Production-minded backend and full-stack development"
        description="Focused on building reliable application flows from database model to secure API, responsive interface, cloud deployment, and production support."
      />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="glass-soft p-6">
          <div className="grid gap-4">
            {[Server, Shield, Workflow].map((Icon, index) => (
              <div key={index} className="flex gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.05]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-950 dark:text-white">{["Backend systems", "Secure access", "Deployment support"][index]}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {[
                      "Spring Boot services with JPA, DTOs, migrations, and PostgreSQL workflows.",
                      "JWT authentication, role-based access, tenant filters, and API protection.",
                      "Docker, Nginx, SSL, cloud servers, troubleshooting, and live support.",
                    ][index]}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <ButtonLink href={siteConfig.resume} target="_blank" rel="noreferrer" className="mt-6 w-full"><Download size={16} /> Open Resume</ButtonLink>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {summary.map((item) => (
            <div key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
