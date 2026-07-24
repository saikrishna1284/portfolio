import { motion } from "framer-motion";
import type { Service } from "../../types";
import ButtonLink from "../ui/ButtonLink";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <motion.article whileHover={{ y: -5 }} className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-panel/70">
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300"><Icon size={22} /></span>
      <h3 className="mt-5 font-display text-xl font-semibold text-slate-950 dark:text-white">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{service.description}</p>
      <div className="mt-5">
        <p className="text-sm font-semibold text-slate-950 dark:text-white">Example deliverables</p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {service.deliverables.slice(0, 5).map((item) => <li key={item}>• {item}</li>)}
        </ul>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {service.technologies.map((tech) => <span key={tech} className="tag-light">{tech}</span>)}
      </div>
      <ButtonLink href="#contact" className="mt-6">Discuss Project</ButtonLink>
    </motion.article>
  );
}
