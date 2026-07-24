import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
}

export default function ButtonLink({ variant = "primary", className = "", children, ...props }: ButtonLinkProps) {
  const variants = {
    primary: "bg-accent-500 text-white shadow-glow hover:bg-accent-400",
    secondary: "border border-slate-300 bg-white/70 text-slate-900 hover:border-accent-400 hover:text-accent-600 dark:border-white/15 dark:bg-white/8 dark:text-white",
    ghost: "text-slate-600 hover:text-accent-600 dark:text-slate-300 dark:hover:text-accent-400",
  };

  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
