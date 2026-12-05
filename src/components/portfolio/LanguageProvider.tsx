import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { LANGUAGE_STORAGE_KEY, detectLanguage, resolveLanguage, translate, type Language } from "@/lib/language";

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void; t: (text: string) => string } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { /* Fall back to browser detection. */ }
    return resolveLanguage(stored, detectLanguage());
  });
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "es"
      ? "Bernardo Orozco — Portafolio · Diseño gráfico"
      : "Bernardo Orozco — Portfolio · Graphic Design";
    const description = translate("Brand identity, visual systems and art direction, with strategy and detail.", language) + " Bernardo Orozco. " + translate("Guadalajara, Mexico · Remote", language);
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
  }, [language]);
  const value = useMemo(() => ({
    language,
    setLanguage: (next: Language) => {
      setLanguage(next);
      try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Preference still works without storage. */ }
    },
    t: (text: string) => translate(text, language),
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires LanguageProvider");
  return context;
}
