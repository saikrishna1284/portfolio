import { motion } from "framer-motion";
import { skills } from "../../data/skills";
import SectionHeading from "../ui/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section-shell bg-slate-100/70 dark:bg-slate-950/30">
      <SectionHeading eyebrow="Skills" title="Technology groups without inflated percentages" description="Practical tools and engineering topics organized for backend, full-stack, IoT, database, and deployment roles." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group) => {
          const Icon = group.icon;
          return (
            <motion.article key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-panel/70">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300"><Icon size={20} /></span>
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">{group.title}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => <span className="tag-light" key={skill}>{skill}</span>)}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
