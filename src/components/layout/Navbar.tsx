import { Download, Laptop, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "../../data/config";
import type { Theme, ThemePreference, ViewMode } from "../../types";
import ButtonLink from "../ui/ButtonLink";

interface NavbarProps {
  theme: Theme;
  preference: ThemePreference;
  setThemePreference: (preference: ThemePreference) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export default function Navbar({ theme, preference, setThemePreference, viewMode, setViewMode }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const isDark = theme === "dark";

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b shadow-[0_10px_35px_rgba(2,6,23,0.12)] backdrop-blur-xl transition-colors ${
        isDark ? "border-white/10 bg-slate-950/92 text-white" : "border-slate-200/80 bg-white/92 text-slate-950"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-[1760px] items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <a href="#home" className="group inline-flex shrink-0 items-center gap-3 font-display font-semibold">
          <span className={`grid h-10 w-10 place-items-center rounded-lg text-sm shadow-glow ${isDark ? "bg-white text-ink" : "bg-slate-950 text-white"}`}>GSK</span>
          <span className="hidden whitespace-nowrap sm:block xl:hidden">Sai Krishna</span>
          <span className="hidden whitespace-nowrap xl:block 2xl:hidden">Sai Krishna</span>
          <span className="hidden whitespace-nowrap 2xl:block">Govada Sai Krishna</span>
        </a>
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-lg px-1.5 py-2 text-[12px] font-semibold transition lg:px-2 xl:text-[13px] 2xl:px-2.5 2xl:text-sm ${
                active === item.href
                  ? isDark
                    ? "bg-accent-500/15 text-accent-300"
                    : "bg-accent-500/12 text-accent-600"
                  : isDark
                    ? "text-slate-300 hover:bg-white/8 hover:text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="hidden shrink-0 items-center gap-2 2xl:flex">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
            className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition ${
              isDark ? "border-white/15 bg-white/8 text-slate-200 hover:text-white" : "border-slate-200 bg-white text-slate-700 shadow-sm hover:text-slate-950"
            }`}
          >
            <Search size={16} />
            <span className="hidden 2xl:inline">Ctrl K</span>
          </button>
          <div className={`inline-flex rounded-lg border p-1 ${isDark ? "border-white/15 bg-white/8" : "border-slate-200 bg-white shadow-sm"}`} aria-label="Viewing mode">
            {(["recruiter", "client"] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={`rounded-md px-2.5 py-2 text-xs font-semibold capitalize transition ${
                  viewMode === mode ? "bg-accent-500 text-white" : isDark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <select
            aria-label="Theme preference"
            value={preference}
            onChange={(event) => setThemePreference(event.target.value as ThemePreference)}
            className={`h-10 w-24 rounded-lg border px-2 text-sm font-semibold outline-none transition focus:border-accent-400 ${
              isDark ? "border-white/15 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-800 shadow-sm"
            }`}
          >
            <option value="system">System</option>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
          <button
            aria-label="Toggle theme"
            onClick={() => setThemePreference(theme === "dark" ? "light" : "dark")}
            className={`grid h-10 w-10 place-items-center rounded-lg border transition hover:border-accent-400 ${
              isDark ? "border-white/15 bg-white/8 text-white hover:text-accent-300" : "border-slate-200 bg-white text-slate-800 shadow-sm hover:text-accent-600"
            }`}
          >
            {preference === "system" ? <Laptop size={18} /> : theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition hover:border-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
              isDark ? "border-accent-400/35 bg-accent-400/10 text-accent-200 hover:text-white" : "border-accent-500/30 bg-accent-500/10 text-accent-700 shadow-sm hover:text-accent-600"
            }`}
          >
            <Download size={16} /> Resume
          </a>
          <ButtonLink href="#contact">Hire Me</ButtonLink>
        </div>
        <div className="hidden shrink-0 items-center gap-1 xl:flex 2xl:hidden">
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2.5 text-xs font-semibold transition hover:border-accent-400 ${
              isDark ? "border-accent-400/35 bg-accent-400/10 text-accent-200 hover:text-white" : "border-accent-500/30 bg-accent-500/10 text-accent-700 shadow-sm hover:text-accent-600"
            }`}
          >
            <Download size={15} /> Resume
          </a>
          <ButtonLink href="#contact" className="min-h-10 px-3 py-2.5 text-xs">Hire Me</ButtonLink>
        </div>
        <button
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border ${isDark ? "border-white/15 text-white" : "border-slate-200 text-slate-900"}`}
        >
          <Menu size={21} />
        </button>
      </nav>
      <div className={`fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm transition lg:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className={`ml-auto h-full w-full max-w-sm border-l border-white/10 bg-ink p-5 shadow-card transition ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <span className="font-display font-semibold text-white">Navigation</span>
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white">
              <X size={20} />
            </button>
          </div>
          <div className="mt-8 grid gap-2">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/8">
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-8 grid gap-3">
            <div className="grid grid-cols-3 gap-2">
              {(["system", "dark", "light"] as ThemePreference[]).map((item) => (
                <button key={item} type="button" onClick={() => setThemePreference(item)} className={`min-h-11 rounded-lg border border-white/15 text-sm capitalize text-white ${preference === item ? "bg-accent-500" : ""}`}>
                  {item}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(["recruiter", "client"] as ViewMode[]).map((mode) => (
                <button key={mode} type="button" onClick={() => setViewMode(mode)} className={`min-h-11 rounded-lg border border-white/15 text-sm capitalize text-white ${viewMode === mode ? "bg-accent-500" : ""}`}>
                  {mode}
                </button>
              ))}
            </div>
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-accent-400/35 bg-accent-400/10 px-4 py-3 text-sm font-semibold text-accent-200"
            >
              <Download size={16} /> Resume
            </a>
            <ButtonLink href="#contact" onClick={() => setMenuOpen(false)}>Hire Me</ButtonLink>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-xl dark:border-white/10 dark:bg-ink/92 sm:hidden">
        <div className="grid grid-cols-4 gap-1 text-center text-xs font-semibold">
          {[
            ["Home", "#home"],
            ["Projects", "#projects"],
            [viewMode === "client" ? "Services" : "Skills", viewMode === "client" ? "#services" : "#skills"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} className={`rounded-lg px-2 py-2 ${active === href ? "bg-accent-500 text-white" : "text-slate-600 dark:text-slate-300"}`}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
