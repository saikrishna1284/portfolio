import { Copy, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { initialContactForm, validateContactForm, type ContactFormValues } from "../../utils/form";
import type { ViewMode } from "../../types";
import { siteConfig } from "../../data/config";

const inquiryTypes = ["Full-time opportunity", "Freelance project", "Backend development", "Full-stack development", "IoT integration", "Deployment support", "Other"];
const budgets = ["Not applicable", "Under $500", "$500 - $1,500", "$1,500 - $5,000", "$5,000+", "To be discussed"];

export default function ContactForm({ viewMode }: { viewMode: ViewMode }) {
  const [values, setValues] = useState<ContactFormValues>(initialContactForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const showBudget = viewMode === "client" || values.inquiryType === "Freelance project";

  function updateField(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setStatus("loading");
    const subject = encodeURIComponent(`${values.inquiryType} inquiry from ${values.name}`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company}\nInquiry type: ${values.inquiryType}\nBudget: ${showBudget ? values.budget : "Not applicable"}\n\n${values.message}`);
    window.setTimeout(() => {
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setValues(initialContactForm);
    }, 650);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-card dark:border-white/10 dark:bg-panel/80" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}><input value={values.name} onChange={(e) => updateField("name", e.target.value)} className="field" placeholder="Your name" /></Field>
        <Field label="Email" error={errors.email}><input value={values.email} onChange={(e) => updateField("email", e.target.value)} className="field" placeholder="you@example.com" type="email" /></Field>
        <Field label="Company"><input value={values.company} onChange={(e) => updateField("company", e.target.value)} className="field" placeholder="Company or project" /></Field>
        <Field label="Inquiry type">
          <select value={values.inquiryType} onChange={(e) => updateField("inquiryType", e.target.value)} className="field">{inquiryTypes.map((type) => <option key={type}>{type}</option>)}</select>
        </Field>
        {showBudget ? (
          <Field label="Budget range">
            <select value={values.budget} onChange={(e) => updateField("budget", e.target.value)} className="field">{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select>
          </Field>
        ) : null}
      </div>
      <label className="hidden" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => updateField("website", e.target.value)} />
      </label>
      <Field label="Message" error={errors.message} className="mt-4">
        <textarea value={values.message} onChange={(e) => updateField("message", e.target.value)} className="field min-h-36 resize-y" placeholder="Tell me about the role, project, stack, timeline, or production issue." />
      </Field>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
        <button disabled={status === "loading"} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-400 disabled:cursor-wait disabled:opacity-70">
          <Send size={16} /> {status === "loading" ? "Preparing message..." : "Send Inquiry"}
        </button>
        <button
          type="button"
          onClick={() => void navigator.clipboard.writeText(siteConfig.email)}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-accent-300"
        >
          <Copy size={16} /> Copy Email
        </button>
      </div>
      {status === "success" ? <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-300">Message prepared in your email app. You can also wire this form to EmailJS or Formspree later.</p> : null}
      {status === "error" ? <p className="mt-3 text-sm text-rose-500">Something went wrong. Please email {siteConfig.email} directly.</p> : null}
    </form>
  );
}

function Field({ label, error, className = "", children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
    </label>
  );
}
