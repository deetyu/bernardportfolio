export const INTRO_STORAGE_KEY = "portfolio-intro-seen";
export const INTRO_TIMING = { star: 300, name: 1150, travel: 1850, complete: 2850 } as const;

export function shouldPlayIntro({ seen, reducedMotion, pathname, hash }: { seen: boolean; reducedMotion: boolean; pathname: string; hash: string }) {
  return !seen && !reducedMotion && pathname === "/" && (!hash || hash === "#top");
}

export function introTransform(rect: { left: number; top: number; width: number; height: number }, width: number, height: number) {
  const scale = Math.min(0.62, (width - 48) / rect.width);
  return `translate(${width / 2 - rect.left - rect.width / 2}px, ${height / 2 - rect.top - rect.height / 2}px) scale(${scale})`;
}

export const introStarPoints = Array.from({ length: 112 }, (_, index) => {
  const angle = index * Math.PI * 2 / 112 - Math.PI / 2;
  const radius = index % 2 ? 27 : index % 4 === 0 ? 88 : 62;
  return `${100 + Math.cos(angle) * radius},${100 + Math.sin(angle) * radius}`;
}).join(" ");