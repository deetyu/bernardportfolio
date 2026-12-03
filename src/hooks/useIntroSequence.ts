import { useCallback, useEffect, useRef, useState } from "react";

const INTRO_STORAGE_KEY = "portfolio-intro-seen";
const HOLD_MS = 1500;
const TRAVEL_MS = 1100;

export type IntroPhase = "hidden" | "pre" | "paused" | "playing" | "done";

function consumeIntroEligibility() {
  try {
    if (sessionStorage.getItem(INTRO_STORAGE_KEY) === "1") return false;
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // storage unavailable; still allow the intro this visit
  }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * First-visit title sequence. The hero <h1> is the ONLY name element: during
 * the intro it is translated (FLIP-style, transform only) to sit centered on
 * the Paper background, then glides back to its natural hero slot. No second
 * copy of the name is ever rendered, so typeface, weight, size and spacing
 * stay identical throughout.
 */
export function useIntroSequence(
  heroNameRef: React.RefObject<HTMLHeadingElement | null>,
  roleRef: React.RefObject<HTMLParagraphElement | null>
) {
  const [phase, setPhase] = useState<IntroPhase>(() => (consumeIntroEligibility() ? "pre" : "hidden"));
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => {
    if (phase !== "pre") return;
    let cancelled = false;
    document.body.style.overflow = "hidden";

    const begin = () => {
      if (cancelled) return;
      const name = heroNameRef.current;
      if (!name) {
        document.body.style.overflow = "";
        setPhase("done");
        return;
      }
      setPhase("paused");
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (cancelled) return;
        const rect = name.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const dx = (vw - rect.width) / 2 - rect.left;
        const dy = (vh - rect.height) / 2 - rect.top;

        name.style.transition = "none";
        name.style.transform = `translate(${dx}px, ${dy}px)`;
        if (roleRef.current) {
          roleRef.current.style.top = `${(vh - rect.height) / 2 + rect.height + 28}px`;
        }

        timers.current.push(window.setTimeout(() => {
          if (cancelled) return;
          name.style.transition = `transform ${TRAVEL_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`;
          name.style.transform = "translate(0px, 0px)";
          setPhase("playing");
          timers.current.push(window.setTimeout(() => {
            name.style.transition = "";
            name.style.transform = "";
            document.body.style.overflow = "";
            setPhase("done");
          }, TRAVEL_MS + 50));
        }, HOLD_MS));
      }));
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }

    return () => {
      cancelled = true;
      clearTimers();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = useCallback(() => {
    clearTimers();
    const name = heroNameRef.current;
    if (name) {
      name.style.transition = "transform 350ms cubic-bezier(0.65, 0, 0.35, 1)";
      name.style.transform = "translate(0px, 0px)";
      window.setTimeout(() => {
        name.style.transition = "";
        name.style.transform = "";
      }, 380);
    }
    document.body.style.overflow = "";
    setPhase("done");
  }, [clearTimers, heroNameRef]);

  return { phase, skip };
}
