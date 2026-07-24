import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, Copy, Github, Linkedin, Mail, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "../../data/config";
import type { Theme, ThemePreference, ViewMode } from "../../types";

interface CommandPaletteProps {
  theme: Theme;
  setThemePreference: (preference: ThemePreference) => void;
  viewMode: ViewMode;
  toggleViewMode: () => void;
}

export default function CommandPalette({ theme, setThemePreference, viewMode, toggleViewMode }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const commands = useMemo(
    () => [
      { label: "Go to projects", icon: BriefcaseBusiness, run: () => scrollToSection("projects") },
      { label: "Download resume", icon: BriefcaseBusiness, run: () => window.open(siteConfig.resume, "_blank", "noopener,noreferrer") },
      { label: "Open GitHub", icon: Github, run: () => window.open(siteConfig.github, "_blank", "noopener,noreferrer") },
      { label: "Open LinkedIn", icon: Linkedin, run: () => window.open(siteConfig.linkedin, "_blank", "noopener,noreferrer") },
      { label: "Contact me", icon: Mail, run: () => scrollToSection("contact") },
      { label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`, icon: theme === "dark" ? Sun : Moon, run: () => setThemePreference(theme === "dark" ? "light" : "dark") },
      { label: `Switch to ${viewMode === "recruiter" ? "client" : "recruiter"} mode`, icon: BriefcaseBusiness, run: toggleViewMode },
      { label: "View services", icon: BriefcaseBusiness, run: () => scrollToSection("services") },
      {
        label: "Copy email address",
        icon: Copy,
        run: async () => {
          await navigator.clipboard.writeText(siteConfig.email);
          setToast("Email copied");
        },
      },
    ],
    [setThemePreference, theme, toggleViewMode, viewMode],
  );

  const filtered = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));

  function execute(run: () => void | Promise<void>) {
    void run();
    setOpen(false);
    setQuery("");
  }

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[90] bg-slate-950/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="mx-auto mt-20 max-w-xl overflow-hidden rounded-lg border border-white/10 bg-ink shadow-card"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search className="text-accent-300" size={18} />
                <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search commands..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />
                <button type="button" aria-label="Close command palette" onClick={() => setOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white">
                  <X size={17} />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.map((command) => {
                  const Icon = command.icon;
                  return (
                    <button key={command.label} onClick={() => execute(command.run)} className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-slate-200 transition hover:bg-white/[0.07]">
                      <Icon size={17} className="text-accent-300" />
                      {command.label}
                    </button>
                  );
                })}
                {!filtered.length ? <p className="px-3 py-6 text-center text-sm text-slate-400">No command found.</p> : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      {toast ? <div className="fixed bottom-24 left-1/2 z-[95] -translate-x-1/2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-card">{toast}</div> : null}
    </>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
