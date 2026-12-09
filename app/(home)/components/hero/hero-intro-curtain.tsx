import { R0Symbol } from '@/components/ui/r0-brand'

/**
 * A cortina da abertura: cobre a página enquanto a logo se forma no meio da tela. Só aparece com `data-intro` no
 * `<html>` (`globals.css`, "Abertura"); sem JavaScript, nem existe para quem visita. Decorativa: a página por baixo já
 * está inteira no HTML.
 */
export const HeroIntroCurtain = ({ caption }: { caption: string }) => (
  <div
    aria-hidden
    className="intro-curtain fixed inset-0 z-10 place-items-end justify-center bg-background pb-[max(2.5rem,8vh)]"
  >
    <p className="flex items-center gap-3 eyebrow text-muted-foreground">
      <R0Symbol className="h-3" />
      {caption}
      <span className="size-1.5 animate-pulse-dot rounded-full bg-primary" />
    </p>
  </div>
)
