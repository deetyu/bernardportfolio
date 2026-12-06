import * as Dialog from "@radix-ui/react-dialog";
import { Expand, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/portfolio/LanguageProvider";

export function ProjectImage({ src, alt, className = "", imageClassName = "", loading = "lazy", caption }: {
  src: string; alt: string; className?: string; imageClassName?: string; loading?: "lazy" | "eager"; caption?: string;
}) {
  const { t } = useLanguage();
  return <Dialog.Root>
    <Dialog.Trigger asChild>
      <Button variant="ghost" className={`group relative block h-auto w-full overflow-hidden rounded-none p-0 hover:bg-transparent ${className}`} aria-label={`${t("Expand image")} — ${alt}`} title={t("Expand image")}>
        <img src={src} alt={alt} loading={loading} className={`w-full ${imageClassName}`} />
        <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-background/90 text-ink transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"><Expand size={16} /></span>
      </Button>
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/80" />
      <Dialog.Content className="fixed inset-3 z-[60] flex flex-col bg-background p-3 focus:outline-none md:inset-6 md:p-6" {...(!caption ? { "aria-describedby": undefined } : {})}>
        <div className="mb-3 flex shrink-0 items-center justify-between gap-4">
          <Dialog.Title className="font-sans text-sm leading-snug text-ink">{alt}</Dialog.Title>
          <Dialog.Close asChild><Button variant="ghost" size="icon" className="shrink-0 rounded-none" aria-label={t("Close image")} title={t("Close image")}><X /></Button></Dialog.Close>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto"><img src={src} alt={alt} className="h-full w-full object-contain" /></div>
        {caption && <Dialog.Description className="mt-3 shrink-0 text-sm text-ink-muted">{caption}</Dialog.Description>}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}