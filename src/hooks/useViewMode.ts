import { useEffect, useState } from "react";
import type { ViewMode } from "../types";

const storageKey = "gsk-view-mode";

export function useViewMode() {
  const [mode, setMode] = useState<ViewMode>(() => {
    const stored = localStorage.getItem(storageKey);
    return stored === "client" ? "client" : "recruiter";
  });

  useEffect(() => {
    localStorage.setItem(storageKey, mode);
  }, [mode]);

  return {
    mode,
    setMode,
    toggleMode: () => setMode((current) => (current === "recruiter" ? "client" : "recruiter")),
  };
}
