import { spanish } from "@/data/translations";
import { portfolioSpanish } from "@/data/portfolioCopy";
import { curatedSpanish } from "@/data/curatedTranslations";

export type Language = "en" | "es";
export const LANGUAGE_STORAGE_KEY = "portfolio-language";

export function resolveLanguage(stored: string | null, detected: Language = "en"): Language {
  if (stored === "en" || stored === "es") return stored;
  return detected;
}

export function detectLanguage(navigatorLanguage?: string): Language {
  if (navigatorLanguage === undefined) {
    try { navigatorLanguage = navigator.language; } catch { return "en"; }
  }
  return navigatorLanguage?.startsWith("es") ? "es" : "en";
}

export function translate(text: string, language: Language): string {
  if (language === "en") return text;
  const key = text.replace(/\s+/g, " ").trim();
  return curatedSpanish[key] ?? portfolioSpanish[key] ?? spanish[key] ?? text;
}
