import { motion } from "framer-motion";
import { ArrowDown, CheckCircle2, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import ButtonLink from "../ui/ButtonLink";
import { siteConfig } from "../../data/config";

const stack = ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "AWS", "MQTT", "REST APIs"];
const terminalLines = [
  "> Building scalable backend services",
  "> Integrating edge devices with cloud systems",
  "> Securing APIs with JWT and role-based access",
  "> Deploying production-ready applications",
];
const statusCards = [
  ["Backend API", "Online"],
  ["PostgreSQL", "Connected"],
  ["MQTT Broker", "Active"],
  ["IoT Edge", "Synchronized"],
  ["Deployment", "Production Ready"],
];
const flow = ["IoT Device", "Edge Service", "MQTT", "Spring Boot", "PostgreSQL", "React Dashboard"];
const bring = [
  "Backend engineering",
  "Full-stack delivery",
  "IoT integration",
  "Cloud deployment",
  "Production debugging",
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-70" />
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-500/20 blur-3xl motion-safe:animate-float" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-500/25 bg-accent-500/10 px-4 py-2 text-sm font-medium text-accent-700 dark:text-accent-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(34,197,94,0.8)] motion-safe:animate-pulse" />
            Open to full-time software engineering roles and freelance projects
          </div>
          <p className="mt-8 font-mono text-sm uppercase text-accent-600 dark:text-accent-400">{siteConfig.role}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            Govada Sai Krishna
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{siteConfig.headline}</p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-400">
            I am a Java Backend and Full-Stack Developer with hands-on experience building Spring Boot services, React applications, PostgreSQL systems, IoT integrations, authentication flows, cloud deployments, and production-ready business applications.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300"><MapPin size={16} /> India</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">View Projects <ArrowDown size={16} /></ButtonLink>
            <ButtonLink href={siteConfig.resume} target="_blank" rel="noreferrer" variant="secondary"><Download size={16} /> Download Resume</ButtonLink>
            <ButtonLink href="#contact" variant="secondary"><Mail size={16} /> Contact Me</ButtonLink>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a className="social-link" href={siteConfig.github} target="_blank" rel="noreferrer"><Github size={18} /> View GitHub</a>
            <a className="social-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> Connect on LinkedIn</a>
          </div>
          <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {bring.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                <CheckCircle2 size={15} className="text-emerald-500" /> {item}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="relative"
        >
          <div className="glass-card overflow-hidden p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase text-accent-300">Production Console</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-white">Developer System Map</h2>
              </div>
              <span className="rounded-lg bg-emerald-400/12 px-3 py-1.5 font-mono text-xs text-emerald-300">online</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {statusCards.map(([label, status]) => (
                <motion.div key={label} whileHover={{ y: -3 }} className="rounded-lg border border-white/10 bg-white/[0.06] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs font-semibold text-slate-100">{label}</p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {status}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-300">System flow</p>
              <div className="mt-4 grid gap-2">
                {flow.map((item, index) => (
                  <div key={item}>
                    <div className="rounded-lg border border-white/10 bg-slate-950/45 px-3 py-2 text-center font-mono text-xs text-slate-200">{item}</div>
                    {index < flow.length - 1 ? <div className="mx-auto h-4 w-px bg-gradient-to-b from-accent-400 to-violet-500" /> : null}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 rounded-lg border border-white/10 bg-slate-950/80 p-4 font-mono text-xs leading-7 text-slate-300">
              {terminalLines.map((line, index) => (
                <motion.p key={line} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 + index * 0.35 }}>
                  <span className="text-accent-400">{line.slice(0, 1)}</span>{line.slice(1)}
                </motion.p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span key={item} className="rounded-md border border-white/10 bg-white/[0.06] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
