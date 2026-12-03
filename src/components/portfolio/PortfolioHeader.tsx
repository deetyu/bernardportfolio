import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/portfolio";
import { LanguageSwitch } from "./LanguageSwitch";
import { useLanguage } from "./LanguageProvider";

export function PortfolioHeader({ headerHidden = false }: { headerHidden?: boolean }) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("projects");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-15% 0px -55% 0px" });
    navigation.forEach(item => { const element = document.getElementById(item.id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return <header aria-hidden={headerHidden || undefined} className={`hero-surface fixed inset-x-0 top-0 z-40 ${headerHidden ? "invisible" : ""}`}>
    <div className="portfolio-wrap flex h-20 items-center justify-between gap-4">
      <a href="#top" aria-label="Bernardo Orozco" className="font-serif text-3xl italic text-primary">BO.</a>
      <nav aria-label={t("Main navigation")} className="hidden items-center gap-5 xl:gap-7 lg:flex">
        {navigation.map((item, index) => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} className={`group relative flex items-center gap-2 text-xs transition-colors hover:text-primary ${active === item.id ? "text-primary" : "text-ink-light"}`}>
          <span className="text-[10px] text-muted-foreground">{String(index).padStart(2, "0")}</span>{t(item.label)}
          <span className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-primary transition-transform duration-300 ${active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} aria-hidden="true" />
        </a>)}
      </nav>
      <div className="flex items-center gap-2 md:gap-4">
        <LanguageSwitch />
        <Button asChild variant="ink" size="sm" className="hidden rounded-none px-4 sm:inline-flex"><a href="#contact">{t("Let's talk")}<ArrowUpRight size={14} /></a></Button>
        <Button variant="ghost" size="icon" className="lg:hidden rounded-none" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={t(menuOpen ? "Close navigation" : "Open navigation")} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {menuOpen && <nav id="mobile-navigation" aria-label={t("Main navigation")} className="portfolio-wrap bg-background pb-8 pt-4 lg:hidden">
      {navigation.map((item, index) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="flex items-center gap-5 py-3 text-ink"><span className="text-xs text-muted-foreground">{String(index).padStart(2, "0")}</span><span className="font-serif text-3xl">{t(item.label)}</span></a>)}
      <Button asChild variant="ink" className="mt-5 rounded-none"><a href="#contact" onClick={() => setMenuOpen(false)}>{t("Let's talk")}<ArrowUpRight /></a></Button>
    </nav>}
  </header>;
}
