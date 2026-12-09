/** Alvo do "Pular para o conteúdo": o `<main>` de toda página tem este id. */
export const MAIN_CONTENT_ID = 'main-content'

/** Primeiro Tab da página: pula o menu e leva ao conteúdo. Fica escondido até receber foco. */
export const SkipLink = ({ label }: { label: string }) => (
  <a
    href={`#${MAIN_CONTENT_ID}`}
    className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform duration-(--duration-fast) ease-smooth-out focus-visible:translate-y-0"
  >
    {label}
  </a>
)
