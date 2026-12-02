import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider, useLanguage } from "@/components/portfolio/LanguageProvider";
import Index from "./pages/Index";

const queryClient = new QueryClient();
const INTRO_STORAGE_KEY = "portfolio-intro-seen";

function IntroExperience() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let shouldShow = true;
    try {
      shouldShow = localStorage.getItem(INTRO_STORAGE_KEY) !== "true";
      if (shouldShow) localStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      shouldShow = true;
    }

    if (!shouldShow) {
      setIsVisible(false);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitTimer = window.setTimeout(() => setIsExiting(true), reducedMotion ? 250 : 1500);
    const removeTimer = window.setTimeout(() => setIsVisible(false), reducedMotion ? 350 : 2200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`intro-screen${isExiting ? " is-exiting" : ""}`} role="status" aria-label={t("Portfolio")}>
      <div className="intro-content">
        <span className="intro-kicker">{t("Portfolio")}</span>
        <span className="intro-name">Bernardo Orozco<span className="text-primary">.</span></span>
        <span className="intro-role">{t("Senior Brand & Visual Designer")}</span>
        <span className="intro-rule" aria-hidden="true" />
        <span className="intro-status">{t("Selected projects")}</span>
      </div>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster /><Sonner />
        <IntroExperience />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/work" element={<Index />} />
            <Route path="/work/:slug" element={<Index />} />
            <Route path="/about" element={<Navigate to="/#process" replace />} />
            <Route path="/services" element={<Navigate to="/#systems" replace />} />
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);
export default App;
