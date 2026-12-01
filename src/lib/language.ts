import { spanish } from "@/data/translations";
import { portfolioSpanish } from "@/data/portfolioCopy";

export type Language = "en" | "es";
export const LANGUAGE_STORAGE_KEY = "portfolio-language";

export function resolveLanguage(value: string | null): Language {
  return value === "en" ? "en" : "es";
}

export function translate(text: string, language: Language): string {
  if (language === "en") return text;
  const key = text.replace(/\s+/g, " ").trim();
  return portfolioSpanish[key] ?? spanish[key] ?? text;
}