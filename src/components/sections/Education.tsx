import { GraduationCap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <SectionHeading eyebrow="Education" title="Academic foundation" />
      <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-panel/70">
        <div className="flex gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300">
            <GraduationCap size={23} />
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">Bachelor of Technology in Information Technology</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Lakireddy Bali Reddy College of Engineering</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Graduated: June 2025 | CGPA: 8.95/10</p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-white/[0.04]">
            <p className="text-sm text-slate-500 dark:text-slate-400">Intermediate</p>
            <p className="mt-1 font-semibold text-slate-950 dark:text-white">98%</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-white/[0.04]">
            <p className="text-sm text-slate-500 dark:text-slate-400">SSC</p>
            <p className="mt-1 font-semibold text-slate-950 dark:text-white">95%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
