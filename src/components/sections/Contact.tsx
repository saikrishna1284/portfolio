import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../common/ContactForm";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";
import { siteConfig } from "../../data/config";
import type { ViewMode } from "../../types";

export default function Contact({ viewMode }: { viewMode: ViewMode }) {
  return (
    <section id="contact" className="section-shell bg-slate-100/70 dark:bg-slate-950/30">
      <SectionHeading eyebrow="Contact" title="Let’s talk about roles, systems, or freelance work" description="Use the form for full-time opportunities, backend work, full-stack projects, IoT integrations, deployment support, or production debugging." />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-panel/70">
          <h3 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">{siteConfig.name}</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{siteConfig.role}</p>
          <div className="mt-6 grid gap-3">
            <Info icon={Mail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <Info icon={Phone} label="Phone" value={siteConfig.phone} />
            <Info icon={MapPin} label="Location" value={siteConfig.location} />
            <Info icon={Github} label="GitHub" value="github.com/saikrishna1284" href={siteConfig.github} />
            <Info icon={Linkedin} label="LinkedIn" value="linkedin.com/in/sai-krishna-govada-698032245" href={siteConfig.linkedin} />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <ButtonLink href={siteConfig.resume} target="_blank" rel="noreferrer"><Download size={16} /> View Resume</ButtonLink>
            <ButtonLink href={siteConfig.resume} download variant="secondary"><Download size={16} /> Download</ButtonLink>
          </div>
        </aside>
        <ContactForm viewMode={viewMode} />
      </div>
    </section>
  );
}

function Info({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  const content = (
    <span className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm dark:bg-white/[0.04]">
      <Icon className="text-accent-500" size={18} />
      <span>
        <span className="block text-xs text-slate-500 dark:text-slate-400">{label}</span>
        <span className="break-all font-medium text-slate-800 dark:text-slate-100">{value}</span>
      </span>
    </span>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer" className="focus-ring">{content}</a> : content;
}
