import { useCallback, useEffect, useRef, useState } from "react";
import { INTRO_STORAGE_KEY, INTRO_TIMING, introTransform, shouldPlayIntro } from "@/lib/intro";

export type IntroPhase = "hidden" | "empty" | "star" | "name" | "travel" | "done";

function eligible() {
  let seen = false;
  try { seen = sessionStorage.getItem(INTRO_STORAGE_KEY) === "1"; } catch { /* private browsing */ }
  return shouldPlayIntro({ seen, reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches, pathname: window.location.pathname, hash: window.location.hash });
}

export function useIntroSequence(heroNameRef: React.RefObject<HTMLHeadingElement | null>) {
  const [phase, setPhase] = useState<IntroPhase>(() => eligible() ? "empty" : "hidden");
  const play = useRef(phase === "empty");
  const timers = useRef<number[]>([]);
  const animations = useRef<Animation[]>([]);
  const originalOverflow = useRef("");
  const finished = useRef(false);

  const finish = useCallback(() => {
    finished.current = true;
    timers.current.forEach(window.clearTimeout);
    animations.current.forEach(animation => animation.cancel());
    timers.current = [];
    animations.current = [];
    const name = heroNameRef.current;
    if (name) { name.style.transform = ""; name.style.opacity = ""; }
    document.body.style.overflow = originalOverflow.current;
    setPhase("done");
  }, [heroNameRef]);

  useEffect(() => {
    if (!play.current) return;
    let cancelled = false;
    originalOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    try { sessionStorage.setItem(INTRO_STORAGE_KEY, "1"); } catch { /* still play without storage */ }
    const schedule = (callback: () => void, delay: number) => {
      timers.current.push(window.setTimeout(() => { if (!cancelled && !finished.current) callback(); }, delay));
    };
    document.fonts.ready.then(() => {
      if (cancelled || finished.current) return;
      const name = heroNameRef.current;
      if (!name) { finish(); return; }
      const transform = introTransform(name.getBoundingClientRect(), window.innerWidth, window.innerHeight);
      name.style.transform = transform;
      schedule(() => setPhase("star"), INTRO_TIMING.star);
      schedule(() => {
        setPhase("name");
        animations.current.push(name.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }));
      }, INTRO_TIMING.name);
      schedule(() => {
        setPhase("travel");
        animations.current.push(name.animate([{ transform }, { transform: "translate(0px, 0px) scale(1)" }], { duration: INTRO_TIMING.complete - INTRO_TIMING.travel, fill: "forwards", easing: "cubic-bezier(0.65, 0, 0.35, 1)" }));
      }, INTRO_TIMING.travel);
      schedule(finish, INTRO_TIMING.complete);
    });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => { if (motion.matches) finish(); };
    window.addEventListener("resize", finish);
    motion.addEventListener("change", reduce);
    return () => {
      cancelled = true;
      timers.current.forEach(window.clearTimeout);
      animations.current.forEach(animation => animation.cancel());
      document.body.style.overflow = originalOverflow.current;
      window.removeEventListener("resize", finish);
      motion.removeEventListener("change", reduce);
    };
  }, [finish, heroNameRef]);

  return { phase, skip: finish };
}
