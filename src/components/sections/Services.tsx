import { services } from "../../data/services";
import ServiceCard from "../common/ServiceCard";
import SectionHeading from "../ui/SectionHeading";
import ButtonLink from "../ui/ButtonLink";

const workflow = ["Requirement Discussion", "Technical Proposal", "Development", "Testing", "Deployment", "Support"];

export default function Services() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading eyebrow="Freelance Services" title="Backend, full-stack, IoT, and deployment support" description="Services are framed around concrete deliverables for clients with new builds, existing applications, or production issues." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => <ServiceCard key={service.title} service={service} />)}
      </div>
      <div className="mx-auto mt-8 max-w-5xl rounded-lg border border-accent-500/25 bg-accent-500/10 p-6 text-center">
        <p className="font-display text-2xl font-semibold text-slate-950 dark:text-white">Have a project or existing application that needs improvement?</p>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Let&apos;s discuss your requirements and turn them into a clear technical plan.</p>
        <ButtonLink href="#contact" className="mt-5">Start a Conversation</ButtonLink>
      </div>
      <div className="mx-auto mt-8 max-w-7xl rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-panel/70">
        <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">Freelance delivery workflow</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {workflow.map((step, index) => (
            <div key={step} className="relative rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <span className="font-mono text-xs text-accent-600 dark:text-accent-300">0{index + 1}</span>
              <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-white">{step}</p>
              {index < workflow.length - 1 ? <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-accent-400 lg:block" /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
