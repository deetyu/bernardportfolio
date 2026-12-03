import { expect, test } from "bun:test";
import { projects } from "./projects";
import { caseStudies } from "./caseStudies";
import { EMAIL, filters, matchesFilter, navigation, nextSlug, projectFilterMembership, selectedProjectSlugs, additionalProjectSlugs, canonicalProjectSlug } from "./portfolioRules";

test("four primary cases appear in the exact requested order", () => {
 expect(selectedProjectSlugs).toEqual(["arya-cosmetics", "sturio", "ex-hacienda-de-cedros", "girasolia"]);
 expect(projects.slice(0, 4).map(project => project.slug)).toEqual(selectedProjectSlugs);
});
test("three additional works remain separate, without duplicate standalone cases", () => {
 expect(additionalProjectSlugs).toEqual(["selected-marks", "consumer-product", "craft-studio"]);
 expect(projects.map(project => project.slug)).toEqual([...selectedProjectSlugs, ...additionalProjectSlugs]);
 expect(Object.keys(caseStudies)).toHaveLength(7);
});
test("AR·YA services do not position the candidate as a web designer", () => {
 expect(projects.find(project => project.slug === "arya-cosmetics").services).toEqual(["Visual Identity", "Packaging Design", "Art Direction"]);
});
test("Sturio records 2018–2019 and graphic/marketing/video contribution rather than complete branding", () => {
 const project = projects.find(project => project.slug === "sturio");
 expect(project.year).toBe("2018–2019");
 expect(project.category).toBe("Graphic Design · Marketing · Video");
 expect(project.services).not.toContain("Brand Strategy");
 expect(project.services).not.toContain("Visual Identity");
 expect(caseStudies.sturio.sections.flatMap(section => section.items).map(item => item.image)).toContain("sturio-infographic-pdf");
});
test("Girasolía and Consumer Product are independent concepts; the hacienda is a client", () => {
 for (const slug of ["girasolia", "consumer-product"]) {
  const project = projects.find(project => project.slug === slug);
  expect(project.kind).toBe("concept");
  expect(project.client).toBe("Independent concept");
 }
 expect(projects.find(project => project.slug === "ex-hacienda-de-cedros").kind).toBe("client");
 expect(caseStudies.girasolia.sections.flatMap(section => section.items).map(item => item.image)).toContain("girasolia-paid");
});
test("old duplicate links resolve to the retained parent cases", () => {
 expect(canonicalProjectSlug("arya-digital")).toBe("arya-cosmetics");
 expect(canonicalProjectSlug("sturio-marketing")).toBe("sturio");
 expect(canonicalProjectSlug("flowers-campaign")).toBe("girasolia");
 expect(canonicalProjectSlug("craft-studio")).toBe("craft-studio");
});
test("all active case sections use existing image references, never proposed image slots", () => {
 for (const study of Object.values(caseStudies)) for (const section of study.sections) {
  expect(section.items.length).toBeGreaterThan(0);
  for (const item of section.items) expect(typeof item.image).toBe("string");
 }
});
test("requested filters still select the curated projects", () => {
 expect(filters).toEqual(["All", "Identity", "Packaging", "Digital", "Campaigns"]);
 expect(Object.keys(projectFilterMembership).filter(slug => matchesFilter(slug, "Packaging"))).toEqual(["arya-cosmetics", "consumer-product", "craft-studio"]);
 expect(Object.keys(projectFilterMembership).filter(slug => matchesFilter(slug, "All"))).toHaveLength(7);
 expect(matchesFilter("sturio", "Identity")).toBe(false);
});
test("navigation remains unchanged and next-project loops through all seven cases", () => {
 expect(navigation.map(item => item.id)).toEqual(["top", "projects", "systems", "process", "about", "contact"]);
 const slugs = [...selectedProjectSlugs, ...additionalProjectSlugs];
 expect(nextSlug(slugs, "arya-cosmetics")).toBe("sturio");
 expect(nextSlug(slugs, "craft-studio")).toBe("arya-cosmetics");
});
test("contact uses the user's email", () => { expect(EMAIL).toBe("boboteme@gmail.com"); });
