import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import App from "./App";
import NotFound from "./pages/NotFound";
import "./styles.css";

const redirectedFrom404 = sessionStorage.getItem("redirect");
if (redirectedFrom404) {
  sessionStorage.removeItem("redirect");
  const target = new URL(redirectedFrom404);
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const normalizedPath = target.pathname.startsWith(base) ? target.pathname.slice(base.length) || "/" : target.pathname;
  window.history.replaceState(null, "", `${normalizedPath}${target.search}${target.hash}`);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
