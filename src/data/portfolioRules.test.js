import { expect, test } from "bun:test";
import { projects } from "./projects";
import { caseStudies } from "./caseStudies";
import { EMAIL, filters, matchesFilter, filterProjectCollection, navigation, nextSlug, selectedProjectSlugs, additionalProjectSlugs, canonicalProjectSlug } from "./portfolioRules";
import { moreWork } from "./additionalWork";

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
 expect(filters).toEqual(["All", "Branding", "Packaging", "Digital", "Campaigns"]);
 expect(filterProjectCollection(projects, "Packaging").map(project => project.slug)).toEqual(["arya-cosmetics", "consumer-product"]);
 expect(filterProjectCollection(projects, "All")).toHaveLength(7);
 expect(matchesFilter(projects.find(project => project.slug === "sturio"), "Branding")).toBe(false);
});
test("Selected Projects count reflects only its four unique cases for every category", () => {
 const selected = projects.filter(project => selectedProjectSlugs.includes(project.slug));
 for (const [filter, count] of [["All", 4], ["Branding", 3], ["Packaging", 1], ["Digital", 4], ["Campaigns", 2]]) {
  const visible = filterProjectCollection(selected, filter);
  expect(visible.length).toBe(count);
  expect(new Set(visible.map(project => project.slug)).size).toBe(count);
 }
});
const assignments = [
 ["AR·YA Cosmetics", ["Branding", "Packaging", "Digital"]],
 ["Sturio", ["Digital", "Campaigns"]],
 ["Ex Hacienda de Cedros", ["Branding", "Digital"]],
 ["Girasolía", ["Branding", "Digital", "Campaigns"]],
 ["Consumer Product", ["Packaging"]],
 ["Amigurumi", ["Branding", "Digital"]],
 ["Selected Marks", ["Branding"]],
 ["Packaging & Label Design", ["Packaging"]],
 ["Brand Identity", ["Branding"]],
 ["Social Media Design", ["Digital", "Campaigns"]],
 ["Marketing & Advertising", ["Digital", "Campaigns"]],
 ["Visual Campaigns", ["Campaigns", "Digital"]],
];
const allProjects = [...projects, ...moreWork];
for (const [title, categories] of assignments) test(`${title} has exactly the requested category assignments`, () => {
 const project = allProjects.find(project => project.title === title);
 expect(project?.categories).toEqual(categories);
 for (const filter of filters) expect(filterProjectCollection(allProjects, filter).includes(project)).toBe(filter === "All" || categories.includes(filter));
});
test("All restores every unique project without changing order, links or source data", () => {
 const original = JSON.stringify(allProjects);
 for (const filter of filters) filterProjectCollection(allProjects, filter);
 const restored = filterProjectCollection(allProjects, "All");
 expect(restored).toEqual(allProjects);
 expect(restored).toHaveLength(12);
 expect(new Set(restored.map(project => project.slug)).size).toBe(12);
 expect(JSON.stringify(allProjects)).toBe(original);
});
test("the same reusable filter handles curated and temporary collections", () => {
 for (const [filter, count] of [["Branding", 6], ["Packaging", 3], ["Digital", 8], ["Campaigns", 5]]) {
  expect(filterProjectCollection(allProjects, filter)).toHaveLength(count);
  expect(filterProjectCollection(allProjects, filter)).toEqual([...filterProjectCollection(projects, filter), ...filterProjectCollection(moreWork, filter)]);
 }
 expect(filterProjectCollection([{ slug: "new", categories: ["Packaging", "Digital"] }], "Digital")).toHaveLength(1);
});
test("navigation remains unchanged and next-project loops through all seven cases", () => {
 expect(navigation.map(item => item.id)).toEqual(["top", "projects", "more-work", "what-i-do", "about", "contact"]);
 const slugs = [...selectedProjectSlugs, ...additionalProjectSlugs];
 expect(nextSlug(slugs, "arya-cosmetics")).toBe("sturio");
 expect(nextSlug(slugs, "craft-studio")).toBe("arya-cosmetics");
});
test("contact uses the user's email", () => { expect(EMAIL).toBe("boboteme@gmail.com"); });
