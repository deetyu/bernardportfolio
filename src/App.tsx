import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider, useLanguage } from "@/components/portfolio/LanguageProvider";
import Index from "./pages/Index";

const queryClient = new QueryClient();
const INTRO_STORAGE_KEY = "portfolio-intro-seen";
const EXIT_MS = 700;

function IntroExperience() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    let shouldShow = true;
    try {
      shouldShow = sessionStorage.getItem(INTRO_STORAGE_KEY) !== "1";
      if (shouldShow) sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      shouldShow = true;
    }

    if (!shouldShow) {
      setIsVisible(false);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      timers.current.push(window.setTimeout(() => setIsVisible(false), 200));
      return () => timers.current.forEach(window.clearTimeout);
    }

    timers.current.push(window.setTimeout(() => setIsExiting(true), 1650));
    timers.current.push(window.setTimeout(() => setIsVisible(false), 1650 + EXIT_MS));
    return () => timers.current.forEach(window.clearTimeout);
  }, []);

  const skip = () => {
    timers.current.forEach(window.clearTimeout);
    setIsExiting(true);
    timers.current = [window.setTimeout(() => setIsVisible(false), EXIT_MS)];
  };

  if (!isVisible) return null;

  return (
    <div className={`intro-screen${isExiting ? " is-exiting" : ""}`} role="status" aria-label={t("Portfolio")}>
      <div className="intro-content">
        <span className="intro-line" aria-hidden="true" />
        <span className="intro-name-mask">
          <span className="intro-name">Bernardo Orozco<span className="text-primary">.</span></span>
        </span>
        <span className="intro-role">{t("Senior Brand & Visual Designer")}</span>
      </div>
      <button type="button" className="intro-skip" onClick={skip}>{t("Skip intro")}</button>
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
