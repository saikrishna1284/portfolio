import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, ExternalLink, Github, Lock, ShieldCheck, UserRound, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "../../types";
import ButtonLink from "../ui/ButtonLink";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const groups: Array<{ key: keyof Project; label: string }> = [
  { key: "features", label: "Key features" },
  { key: "architecture", label: "Architecture" },
  { key: "security", label: "Authentication and security" },
  { key: "database", label: "Database approach" },
  { key: "deployment", label: "Deployment model" },
  { key: "challenges", label: "Challenges" },
  { key: "implemented", label: "Solutions implemented" },
  { key: "outcomes", label: "Outcomes" },
  { key: "learned", label: "What I learned" },
];

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const isCompanyProject = project?.ownership === "company";

  return (
    <AnimatePresence>
      {project ? (
        <motion.div className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="mx-auto flex min-h-full max-w-5xl items-center justify-center">
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${project.id}-title`}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 18 }}
              className="relative w-full rounded-lg border border-white/10 bg-ink p-5 text-white shadow-card sm:p-7"
            >
              <button aria-label="Close project details" onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white">
                <X size={19} />
              </button>

              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-300">Case Study</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 pr-12">
                <h3 id={`${project.id}-title`} className="max-w-3xl font-display text-3xl font-semibold">{project.title}</h3>
                <span className="rounded-full bg-accent-500/15 px-3 py-1.5 font-mono text-xs text-accent-300">{project.category}</span>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1.5 font-mono text-xs text-emerald-300">{project.status}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {isCompanyProject ? (
                  <>
                    <ModalBadge icon={BriefcaseBusiness} label="Professional Experience" />
                    <ModalBadge icon={ShieldCheck} label="Company Project" />
                    <ModalBadge icon={Lock} label="Source Code Confidential" />
                  </>
                ) : (
                  <ModalBadge icon={UserRound} label="Personal Project" />
                )}
              </div>

              {project.subtitle ? <p className="mt-4 text-sm font-semibold text-accent-300">{project.subtitle}</p> : null}
              {project.contributionLabel ? <p className="mt-2 text-sm leading-6 text-slate-400">{project.contributionLabel}</p> : null}
              <p className="mt-4 max-w-4xl leading-7 text-slate-300">{project.description}</p>

              {project.confidentialityNotice ? (
                <div className="mt-5 flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-300">
                  <ShieldCheck className="mt-0.5 shrink-0 text-accent-300" size={18} aria-hidden="true" />
                  <p>{project.confidentialityNotice}</p>
                </div>
              ) : null}

              <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <h4 className="font-semibold">Project screenshots and gallery</h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {isCompanyProject ? "Only sanitized mockups or generic placeholders are shown for company-owned projects. Real customer data, internal URLs, credentials, and production records are not displayed." : "Screenshots can be added here when available."}
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {["Dashboard", "Workflow", "Reports"].map((item) => (
                    <div key={item} className="aspect-video rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-4">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-300">{item}</p>
                      <p className="mt-8 text-sm text-slate-400">Sanitized placeholder</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Info title="Problem" text={project.problem} />
                <Info title="Solution" text={project.solution} />
                <Info title="My role" text={project.role} />
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <h4 className="font-semibold">Technologies</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => <span key={tech} className="tag-dark">{tech}</span>)}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {groups.map(({ key, label }) => {
                  const values = project[key];
                  const resolvedLabel = key === "implemented" && isCompanyProject ? "My Contribution" : label;
                  return Array.isArray(values) && values.length ? <List key={key} title={resolvedLabel} values={values} note={key === "implemented" ? project.contributionBoundary : undefined} /> : null;
                })}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {isCompanyProject ? (
                  <>
                    <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-200">
                      <BriefcaseBusiness size={16} aria-hidden="true" /> Professional Experience
                    </span>
                    <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-200">
                      <Lock size={16} aria-hidden="true" /> Source Code: Private — Company-Owned Project
                    </span>
                  </>
                ) : (
                  <>
                    {project.repository ? <ButtonLink href={project.repository} target="_blank" rel="noreferrer" variant="secondary"><Github size={16} /> GitHub</ButtonLink> : null}
                    {project.liveDemo ? <ButtonLink href={project.liveDemo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live Demo</ButtonLink> : null}
                  </>
                )}
              </div>
            </motion.article>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Info({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
    </div>
  );
}

function List({ title, values, note }: { title: string; values: string[]; note?: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
        {values.map((value) => <li key={value} className="pl-4 before:-ml-4 before:mr-2 before:text-accent-300 before:content-['•']">{value}</li>)}
      </ul>
      {note ? <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3 text-xs leading-5 text-slate-400">{note}</p> : null}
    </div>
  );
}

function ModalBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-300">
      <Icon size={13} aria-hidden="true" />
      {label}
    </span>
  );
}
