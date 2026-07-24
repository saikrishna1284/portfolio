import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Architecture from "./components/sections/Architecture";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Skills from "./components/sections/Skills";
import ScrollToTop from "./components/ui/ScrollToTop";
import CommandPalette from "./components/common/CommandPalette";
import ScrollProgress from "./components/ui/ScrollProgress";
import { useTheme } from "./hooks/useTheme";
import { useViewMode } from "./hooks/useViewMode";

export default function App() {
  const theme = useTheme();
  const viewMode = useViewMode();

  const mainSections =
    viewMode.mode === "client"
      ? [<About key="about" />, <Services key="services" />, <Projects key="projects" />, <Architecture key="architecture" />, <Skills key="skills" />, <Experience key="experience" />, <Education key="education" />]
      : [<About key="about" />, <Experience key="experience" />, <Projects key="projects" />, <Architecture key="architecture" />, <Skills key="skills" />, <Services key="services" />, <Education key="education" />];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-ink dark:text-slate-100">
      <ScrollProgress />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent-500 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">
        Skip to content
      </a>
      <Navbar theme={theme.theme} preference={theme.preference} setThemePreference={theme.setPreference} viewMode={viewMode.mode} setViewMode={viewMode.setMode} />
      <CommandPalette theme={theme.theme} setThemePreference={theme.setPreference} viewMode={viewMode.mode} toggleViewMode={viewMode.toggleMode} />
      <main id="main-content">
        <Hero />
        <CredibilityStrip />
        {mainSections}
        <Contact viewMode={viewMode.mode} />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

function CredibilityStrip() {
  const items = ["Java and Spring Boot", "React and TypeScript", "PostgreSQL and SQLite", "IoT and MQTT", "Docker and Cloud", "Production Deployment"];

  return (
    <section aria-label="Credibility highlights" className="border-y border-slate-200 bg-white/70 px-4 py-4 dark:border-white/10 dark:bg-panel/55 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3">
        {items.map((item) => (
          <span key={item} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
