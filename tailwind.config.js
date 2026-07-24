/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#07111f",
        panel: "#0d1b2a",
        elevated: "#132337",
        line: "rgba(148, 163, 184, 0.16)",
        accent: {
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0284c7",
          600: "#0369a1",
          700: "#075985",
        },
        violet: {
          500: "#8b5cf6",
          600: "#7c3aed",
        },
      },
      boxShadow: {
        glow: "0 0 55px rgba(14, 165, 233, 0.22)",
        card: "0 24px 80px rgba(2, 6, 23, 0.36)",
      },
    },
  },
  plugins: [],
};
