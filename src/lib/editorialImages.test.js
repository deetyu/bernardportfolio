import { expect, test } from "bun:test";
import { prepareEditorialSections } from "./editorialImages";

test("only documented artwork renders, without empty image containers", () => {
  const sections = [{ title: "Pending", items: [{ label: "Pending" }, { image: "missing" }] }, { title: "Existing", items: [{ image: "real" }] }];
  const result = prepareEditorialSections(sections, name => name === "real" ? "/real.jpg" : undefined);
  expect(result.map(section => section.title)).toEqual(["Existing"]);
  expect(result[0].items).toEqual([{ image: "real" }]);
});
test("cover and repeated resolved images are excluded without altering project data", () => {
  const sections = [{ title: "First", description: "Documented narrative", layout: "two", items: [{ image: "cover" }, { image: "one" }] }, { title: "Second", layout: "grid", items: [{ image: "alias" }, { image: "two" }] }];
  const original = JSON.stringify(sections);
  const urls = { cover: "/cover.jpg", one: "/one.jpg", alias: "/one.jpg", two: "/two.jpg" };
  const result = prepareEditorialSections(sections, name => urls[name], ["/cover.jpg"]);
  expect(result.flatMap(section => section.items).map(item => item.image)).toEqual(["one", "two"]);
  expect(result[0].description).toBe("Documented narrative");
  expect(result[1].layout).toBe("grid");
  expect(JSON.stringify(sections)).toBe(original);
});