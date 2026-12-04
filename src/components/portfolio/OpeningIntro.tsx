import { Button } from "@/components/ui/button";
import { introStarPoints } from "@/lib/intro";
import type { IntroPhase } from "@/hooks/useIntroSequence";
import { useLanguage } from "./LanguageProvider";

export function OpeningIntro({ phase, onSkip }: { phase: IntroPhase; onSkip: () => void }) {
  const { t } = useLanguage();
  if (phase === "done" || phase === "hidden") return null;
  return <div className="opening-intro" data-phase={phase} data-opening-intro>
    <svg className="opening-star" viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <polygon points={introStarPoints} stroke="currentColor" strokeWidth="0.7" strokeLinejoin="miter" />
    </svg>
    {phase !== "empty" && <Button variant="ghost" size="sm" onClick={onSkip} className="opening-skip rounded-none text-[10px] uppercase tracking-normal text-muted-foreground hover:text-foreground">{t("Skip intro")}</Button>}
  </div>;
}