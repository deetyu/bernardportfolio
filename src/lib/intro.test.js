import { expect, test } from "bun:test";
import { INTRO_TIMING, shouldPlayIntro, introTransform } from "./intro";

const firstVisit = { seen: false, reducedMotion: false, pathname: "/", hash: "" };
test("intro plays only on the first homepage visit per session", () => {
  expect(shouldPlayIntro(firstVisit)).toBe(true);
  expect(shouldPlayIntro({ ...firstVisit, seen: true })).toBe(false);
});
test("reduced motion uses the static homepage", () => {
  expect(shouldPlayIntro({ ...firstVisit, reducedMotion: true })).toBe(false);
});
test("shared project links and section links bypass the opening intro", () => {
  expect(shouldPlayIntro({ ...firstVisit, pathname: "/work/arya-cosmetics" })).toBe(false);
  expect(shouldPlayIntro({ ...firstVisit, hash: "#about" })).toBe(false);
  expect(shouldPlayIntro({ ...firstVisit, hash: "#top" })).toBe(true);
});
test("the complete sequence lasts between 2.5 and 3 seconds", () => {
  expect(INTRO_TIMING.complete).toBeGreaterThanOrEqual(2500);
  expect(INTRO_TIMING.complete).toBeLessThanOrEqual(3000);
  expect(INTRO_TIMING.star).toBeLessThan(INTRO_TIMING.name);
  expect(INTRO_TIMING.name).toBeLessThan(INTRO_TIMING.travel);
});
test("shared name transform centers its measured hero rectangle", () => {
  expect(introTransform({ left: 300, top: 200, width: 600, height: 400 }, 1200, 900)).toBe("translate(0px, 50px) scale(0.62)");
});