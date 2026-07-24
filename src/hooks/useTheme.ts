import { useEffect, useState } from "react";
import type { Theme, ThemePreference } from "../types";

const storageKey = "gsk-theme";

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(() => {
    const stored = localStorage.getItem(storageKey) as ThemePreference | null;
    return stored ?? "system";
  });
  const [systemTheme, setSystemTheme] = useState<Theme>(() => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  const theme: Theme = preference === "system" ? systemTheme : preference;

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSystemTheme(media.matches ? "dark" : "light");
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem(storageKey, preference);
  }, [theme, preference]);

  return {
    theme,
    preference,
    setPreference,
    toggleTheme: () => setPreference((current) => (current === "dark" ? "light" : "dark")),
  };
}
