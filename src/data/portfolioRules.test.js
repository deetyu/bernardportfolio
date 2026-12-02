import { expect, test } from "bun:test";
import { EMAIL, filters, matchesFilter, navigation, nextSlug, projectFilterMembership } from "./portfolioRules";

test("the four requested project filters and the all option select the right projects", () => {
  expect(filters).toEqual(["All", "Identity", "Packaging", "Digital", "Campaigns"]);
  expect(Object.keys(projectFilterMembership).filter(slug => matchesFilter(slug, "Packaging"))).toEqual(["arya-cosmetics", "consumer-product", "craft-studio"]);
  expect(matchesFilter("arya-digital", "Identity")).toBe(false);
  expect(matchesFilter("arya-digital", "Digital")).toBe(true);
  expect(Object.keys(projectFilterMembership).filter(slug => matchesFilter(slug, "All"))).toHaveLength(10);
});
test("the requested numbered navigation targets all six sections in order", () => {
  expect(navigation.map(item => item.id)).toEqual(["top", "projects", "systems", "process", "about", "contact"]);
});
test("next project advances and loops without changing the existing project slugs", () => {
  const slugs = Object.keys(projectFilterMembership);
  expect(nextSlug(slugs, "arya-cosmetics")).toBe("sturio");
  expect(nextSlug(slugs, "selected-marks")).toBe("arya-cosmetics");
});
test("contact copy uses the user's email", () => {
  expect(EMAIL).toBe("boboteme@gmail.com");
});
