import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { experience } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section-shell bg-slate-100/70 dark:bg-slate-950/30">
      <SectionHeading eyebrow="Experience" title="Real production work, clearly scoped" description="Hands-on contributions across backend, frontend, IoT, deployment, and support without overstating seniority." />
      <div className="mx-auto max-w-5xl">
        {experience.map((item) => (
          <motion.article key={item.role} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-card dark:border-white/10 dark:bg-panel/80">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">{item.role}</h3>
                <p className="mt-2 text-accent-600 dark:text-accent-300">{item.company}</p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
                <CalendarDays size={16} /> {item.period}
              </span>
            </div>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">{item.summary}</p>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {item.highlights.map((highlight) => (
                <div key={highlight} className="flex gap-3 rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-700 dark:bg-white/[0.04] dark:text-slate-300">
                  <CheckCircle2 className="mt-1 shrink-0 text-accent-500" size={16} />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
