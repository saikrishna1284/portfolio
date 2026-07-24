import { ArrowLeft } from "lucide-react";
import ButtonLink from "../components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-4 text-center text-white">
      <div>
        <p className="font-mono text-sm uppercase tracking-[0.22em] text-accent-300">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 max-w-md text-slate-300">This route is not part of the portfolio yet.</p>
        <ButtonLink href="/" className="mt-8"><ArrowLeft size={16} /> Back home</ButtonLink>
      </div>
    </main>
  );
}
