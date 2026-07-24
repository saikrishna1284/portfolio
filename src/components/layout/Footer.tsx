import { Download, Github, Linkedin, Mail } from "lucide-react";
import { navItems, siteConfig } from "../../data/config";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-slate-950 dark:text-white">{siteConfig.name}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">{siteConfig.headline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {navItems.slice(1, 5).map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-600 hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400">
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex gap-2">
          <a aria-label="Resume" href={siteConfig.resume} target="_blank" rel="noreferrer" className="icon-link"><Download size={18} /></a>
          <a aria-label="GitHub" href={siteConfig.github} className="icon-link"><Github size={18} /></a>
          <a aria-label="LinkedIn" href={siteConfig.linkedin} className="icon-link"><Linkedin size={18} /></a>
          <a aria-label="Email" href={`mailto:${siteConfig.email}`} className="icon-link"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
