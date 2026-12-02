import { test, expect } from "bun:test";
import { resolveLanguage, translate } from "./language";
import { spanish } from "../data/translations";
import { portfolioSpanish } from "../data/portfolioCopy";
import { projects } from "../data/projects";
import { caseStudies } from "../data/caseStudies";

// Language selection is a preference, not a content/URL change.
test("the requested Spanish/English preference survives serialization", () => {
  expect(resolveLanguage("en")).toBe("en");
  expect(resolveLanguage("es")).toBe("es");
  expect(resolveLanguage(null)).toBe("es");
  expect(resolveLanguage("fr")).toBe("es");
});
test("English is returned unchanged and Spanish looks up normalized source strings", () => {
  const source = Object.keys(portfolioSpanish).find(key => portfolioSpanish[key] !== key);
  expect(Boolean(source)).toBe(true);
  expect(translate(source, "en")).toBe(source);
  expect(translate(`  ${source}  `, "es")).toBe(portfolioSpanish[source]);
});
test("all project narrative and placeholder fields have translations without changing structural identifiers", () => {
  const catalog = { ...spanish, ...portfolioSpanish };
  const ignored = new Set(["slug", "year", "image", "ratio", "group", "layout"]);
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
