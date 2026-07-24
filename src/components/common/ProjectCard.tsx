import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, ExternalLink, Github, Layers3, Lock, ShieldCheck, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "../../types";

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const isCompanyProject = project.ownership === "company";

  return (
    <motion.article whileHover={{ y: -6 }} className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-card dark:border-white/10 dark:bg-panel/70">
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300">
          <Layers3 size={22} />
        </span>
        <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">{project.category}</span>
        <button
          onClick={() => onOpen(project)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 transition group-hover:border-accent-400 group-hover:text-accent-600 dark:border-white/10 dark:text-slate-300"
          aria-label={`Open ${project.title} details`}
        >
          <ArrowUpRight size={18} />
        </button>
      </div>

      <h3 className="mt-5 font-display text-xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {isCompanyProject ? (
          <>
            <Badge icon={BriefcaseBusiness} label="Professional Experience" />
            <Badge icon={ShieldCheck} label="Company Project" />
            <Badge icon={Lock} label="Source Code Confidential" />
          </>
        ) : (
          <Badge icon={UserRound} label="Personal Project" />
        )}
      </div>
      {project.subtitle ? <p className="mt-3 text-sm font-semibold text-accent-700 dark:text-accent-300">{project.subtitle}</p> : null}
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>

      {project.confidentialityNotice ? (
        <div className="mt-4 flex gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
          <ShieldCheck className="mt-0.5 shrink-0 text-accent-600 dark:text-accent-300" size={15} aria-hidden="true" />
          <p>{project.confidentialityNotice}</p>
        </div>
      ) : null}

      <div className="mt-4 grid gap-3">
        <div className="rounded-lg bg-slate-50 p-3 dark:bg-white/[0.04]">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-600 dark:text-accent-300">Contribution</p>
          <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">{project.role}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3 dark:bg-white/[0.04]">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-600 dark:text-accent-300">Key challenge</p>
          <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">{project.challenges[0]}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.slice(0, 6).map((tech) => <span key={tech} className="tag-light">{tech}</span>)}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300">{project.status}</span>
        {isCompanyProject ? (
          <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
            <Lock size={14} aria-hidden="true" /> Source Code Private
          </span>
        ) : (
          <div className="flex gap-2">
            {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`${project.title} repository`} className="icon-link"><Github size={16} /></a> : null}
            {project.liveDemo ? <a href={project.liveDemo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="icon-link"><ExternalLink size={16} /></a> : null}
          </div>
        )}
      </div>

      <button onClick={() => onOpen(project)} className="mt-5 min-h-11 rounded-lg border border-slate-200 text-sm font-semibold text-slate-800 transition hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-white dark:hover:text-accent-300">
        View case study
      </button>
    </motion.article>
  );
}

function Badge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
      <Icon size={13} aria-hidden="true" />
      {label}
    </span>
  );
}
