import { architectureCards } from "../../data/skills";
import ArchitectureDiagram from "./ArchitectureDiagram";
import SectionHeading from "../ui/SectionHeading";
import { ShieldCheck } from "lucide-react";

const workflow = [
  "Understand the business problem",
  "Identify actors and workflows",
  "Design the data model",
  "Define APIs",
  "Implement authentication and authorization",
  "Build backend services",
  "Integrate frontend and external devices",
  "Add tests and validation",
  "Containerize and deploy",
  "Monitor, debug, and improve",
];

export default function Architecture() {
  return (
    <section id="architecture" className="section-shell bg-slate-100/70 dark:bg-slate-950/30">
      <SectionHeading
        eyebrow="Architecture"
        title="Systems I Contributed To"
        description="High-level, sanitized architecture views showing the types of backend, full-stack, IoT, integration, and deployment workflows I worked with."
      />
      <div className="mx-auto mb-6 flex max-w-7xl gap-3 rounded-lg border border-slate-200 bg-white/75 p-4 text-sm leading-6 text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
        <ShieldCheck className="mt-0.5 shrink-0 text-accent-600 dark:text-accent-300" size={18} aria-hidden="true" />
        <p>
          Simplified architecture overview based on systems I contributed to. Confidential implementation details, internal endpoints, credentials, customer-specific logic, infrastructure identifiers, and proprietary business rules have been omitted.
        </p>
      </div>
      <ArchitectureDiagram />
      <div className="mx-auto mt-8 grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-panel/70">
          <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">Engineering workflow</h3>
          <ol className="mt-5 space-y-3">
            {workflow.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700 dark:bg-white/[0.04] dark:text-slate-300">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent-500 text-xs font-bold text-white">{index + 1}</span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {architectureCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="group rounded-lg border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-panel/70">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300"><Icon size={20} /></span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-950 dark:text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{card.description}</p>
                <div className="mt-4 h-px w-0 bg-gradient-to-r from-accent-400 to-violet-500 transition-all duration-500 group-hover:w-full" />
                <div className="mt-4 flex flex-wrap gap-2">
                  {card.points.map((point) => <span key={point} className="tag-light">{point}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
