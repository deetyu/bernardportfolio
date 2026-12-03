import { test, expect } from "bun:test";
import { resolveLanguage, detectLanguage, translate } from "./language";
import { spanish } from "../data/translations";
import { portfolioSpanish } from "../data/portfolioCopy";
import { curatedSpanish } from "../data/curatedTranslations";
import { projects } from "../data/projects";
import { caseStudies } from "../data/caseStudies";

// Language selection is a preference, not a content/URL change.
test("a saved choice wins over browser detection; otherwise detection applies with English fallback", () => {
  expect(resolveLanguage("en", "es")).toBe("en");
  expect(resolveLanguage("es", "en")).toBe("es");
  expect(resolveLanguage(null, "es")).toBe("es");
  expect(resolveLanguage(null, "en")).toBe("en");
  expect(resolveLanguage("fr", "en")).toBe("en");
});
test("detection maps navigator.language to Spanish only when it starts with es", () => {
  expect(detectLanguage("es")).toBe("es");
  expect(detectLanguage("es-MX")).toBe("es");
  expect(detectLanguage("es-419")).toBe("es");
  expect(detectLanguage("en")).toBe("en");
  expect(detectLanguage("en-US")).toBe("en");
  expect(detectLanguage("fr")).toBe("en");
  expect(detectLanguage(undefined)).toBe("en");
});
test("English is returned unchanged and Spanish looks up normalized source strings", () => {
  const source = Object.keys(portfolioSpanish).find(key => portfolioSpanish[key] !== key);
  expect(Boolean(source)).toBe(true);
  expect(translate(source, "en")).toBe(source);
  expect(translate(`  ${source}  `, "es")).toBe(portfolioSpanish[source]);
});
test("all project narrative and placeholder fields have translations without changing structural identifiers", () => {
  const catalog = { ...spanish, ...portfolioSpanish, ...curatedSpanish };
  const ignored = new Set(["slug", "year", "image", "ratio", "group", "layout", "kind"]);
  const missing = [];
  function visit(value, key = "") {
    if (ignored.has(key)) return;
    if (typeof value === "string") { if (!(value in catalog)) missing.push(value); }
    else if (Array.isArray(value)) value.forEach(item => visit(item));
    else if (value && typeof value === "object") Object.entries(value).forEach(([key, child]) => visit(child, key));
  }
  projects.forEach(project => visit(project));
  Object.values(caseStudies).forEach(study => visit(study));
  expect(missing).toEqual([]);
});
