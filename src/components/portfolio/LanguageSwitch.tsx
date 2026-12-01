import { Button } from "@/components/ui/button";
import { useLanguage } from "./LanguageProvider";

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return <Button variant="ghost" size="sm" className="h-9 rounded-none px-2 text-xs" aria-label={t(language === "en" ? "Switch to Spanish" : "Switch to English")} onClick={() => setLanguage(language === "en" ? "es" : "en")}>
    <span className={language === "en" ? "text-foreground" : "text-muted-foreground"}>EN</span>
    <span aria-hidden="true" className="text-muted-foreground">/</span>
    <span className={language === "es" ? "text-foreground" : "text-muted-foreground"}>ES</span>
  </Button>;
}
