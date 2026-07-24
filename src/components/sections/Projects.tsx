import { useMemo, useState } from "react";
import ProjectCard from "../common/ProjectCard";
import ProjectModal from "../common/ProjectModal";
import SectionHeading from "../ui/SectionHeading";
import { projectCategories, projects } from "../../data/projects";
import type { Project } from "../../types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const searchable = [project.title, project.description, project.category, project.technologies.join(" "), project.role].join(" ").toLowerCase();
      return matchesCategory && searchable.includes(query.toLowerCase());
    });
  }, [category, query]);

  return (
    <section id="projects" className="section-shell">
      <SectionHeading eyebrow="Featured Projects" title="Case-study driven project proof" description="Detailed examples focused on business problems, architecture decisions, security, deployment, and lessons from production-style work." />
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-panel/70 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${category === item ? "bg-accent-500 text-white" : "bg-slate-50 text-slate-600 hover:text-accent-600 dark:bg-white/[0.05] dark:text-slate-300"}`}>
              {item}
            </button>
          ))}
        </div>
        <label className="min-w-0 lg:w-80">
          <span className="sr-only">Search projects</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, tags, roles..." className="field" />
        </label>
      </div>
      <div className="mx-auto mt-8 grid max-w-7xl gap-5 md:grid-cols-2">
        {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />)}
      </div>
      {!filteredProjects.length ? <p className="mx-auto mt-8 max-w-2xl text-center text-slate-600 dark:text-slate-300">No projects matched that filter. Try another category or search term.</p> : null}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
