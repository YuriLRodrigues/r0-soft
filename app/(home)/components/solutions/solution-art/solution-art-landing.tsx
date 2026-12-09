import { cn } from '@/lib/utils'

/** Faixas do toldo da loja: em cima ficam mais juntas que embaixo, como um toldo visto de frente. */
const AWNING_STRIPES = Array.from({ length: 8 }, (_, index) => ({
  topStart: 40 + index * 28,
  topEnd: 40 + (index + 1) * 28,
  bottomStart: 28 + index * 31,
  bottomEnd: 28 + (index + 1) * 31,
  dark: index % 2 === 0,
}))

/** Uma faixa do toldo: o trapézio e a onda embaixo. */
const stripeShape = ({ topStart, topEnd, bottomStart, bottomEnd }: (typeof AWNING_STRIPES)[number]) =>
  `M${topStart} 92H${topEnd}L${bottomEnd} 120A15.5 15.5 0 0 1 ${bottomStart} 120Z`

/**
 * Cena do card de landing pages: a fachada de uma loja ao fundo, o celular com a página dela à frente e um cartão de
 * resultado de busca com estrelas. Decorativa.
 */
export const SolutionArtLanding = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 480 300"
    aria-hidden
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
    className={cn('block h-auto w-full', className)}
  >
    {/* Calçada */}
    <path d="M0 262H480" strokeWidth="1.5" className="stroke-border-strong" />

    {/* Fachada da loja */}
    <g>
      <rect
        x="28"
        y="46"
        width="240"
        height="216"
        rx="8"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      {/* Letreiro */}
      <rect
        x="76"
        y="58"
        width="144"
        height="24"
        rx="6"
        strokeWidth="1.5"
        className="fill-background stroke-border-strong"
      />
      <rect x="108" y="66" width="80" height="8" rx="4" className="fill-foreground/35" />
    </g>

    {/* Toldo listrado, com a barra recortada em ondas */}
    <g>
      {AWNING_STRIPES.map((stripe) => (
        <g key={stripe.topStart}>
          <path d={stripeShape(stripe)} className="fill-surface" />
          {stripe.dark && <path d={stripeShape(stripe)} className="fill-foreground/30" />}
        </g>
      ))}
      <path d="M40 92H264" strokeWidth="1.5" strokeLinecap="round" className="stroke-border-strong" />
    </g>

    {/* Vitrine com bolo, xícaras e pães */}
    <g>
      <rect
        x="44"
        y="140"
        width="128"
        height="88"
        rx="6"
        strokeWidth="1.5"
        className="fill-background stroke-border-strong"
      />
      <path d="M50 196H166" strokeWidth="1.5" className="stroke-border-strong" />
      {/* Bolo */}
      <rect x="60" y="174" width="36" height="22" rx="4" className="fill-foreground/15" />
      <rect x="60" y="174" width="36" height="7" rx="3.5" className="fill-foreground/30" />
      {/* Xícaras */}
      <rect x="110" y="182" width="16" height="14" rx="3" className="fill-foreground/20" />
      <rect x="134" y="182" width="16" height="14" rx="3" className="fill-foreground/20" />
      {/* Pães */}
      <rect x="58" y="208" width="30" height="12" rx="6" className="fill-foreground/15" />
      <rect x="94" y="208" width="30" height="12" rx="6" className="fill-foreground/15" />
      <rect x="130" y="208" width="30" height="12" rx="6" className="fill-foreground/15" />
      {/* Reflexo no vidro */}
      <path
        d="M146 146 128 190M160 146 142 190"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-foreground/5"
      />
      {/* Peitoril */}
      <rect x="40" y="226" width="136" height="6" rx="3" className="fill-foreground/15" />
    </g>

    {/* Porta com a plaquinha pendurada */}
    <g>
      <path
        d="M188 262V146a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6V262Z"
        strokeWidth="1.5"
        className="fill-foreground/10 stroke-border-strong"
      />
      <rect x="198" y="150" width="40" height="58" rx="4" className="fill-background" />
      <path d="M210 150 218 160 226 150" strokeWidth="1.5" className="fill-none stroke-foreground/30" />
      <rect x="206" y="160" width="24" height="13" rx="3" className="fill-surface" />
      <circle cx="238" cy="222" r="3" className="fill-foreground/40" />
    </g>

    {/* Celular com a página da loja */}
    <g>
      <rect x="264" y="36" width="120" height="260" rx="22" className="fill-foreground/8" />
      <rect x="256" y="26" width="120" height="260" rx="22" className="fill-surface" />
      <rect
        x="256"
        y="26"
        width="120"
        height="260"
        rx="22"
        strokeWidth="1.5"
        className="fill-foreground/12 stroke-border-strong"
      />
      <rect x="261" y="31" width="110" height="250" rx="18" className="fill-surface" />
      <rect x="298" y="37" width="36" height="8" rx="4" className="fill-foreground/15" />

      {/* Topo da página: marca e menu */}
      <circle cx="275" cy="58" r="5" className="fill-foreground/30" />
      <rect x="284" y="55" width="30" height="6" rx="3" className="fill-foreground/25" />
      <path
        d="M346 54h12M346 58h12M346 62h12"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="stroke-foreground/30"
      />

      {/* Foto da loja na página */}
      <rect x="269" y="70" width="94" height="60" rx="8" className="fill-surface-2" />
      <rect x="293" y="94" width="46" height="36" className="fill-foreground/10" />
      <path
        d="M289 86h54v6a6.75 6.75 0 0 1-13.5 0 6.75 6.75 0 0 1-13.5 0 6.75 6.75 0 0 1-13.5 0 6.75 6.75 0 0 1-13.5 0Z"
        className="fill-foreground/35"
      />
      <rect x="320" y="108" width="12" height="22" rx="2" className="fill-foreground/20" />
      <rect x="299" y="108" width="16" height="12" rx="2" className="fill-surface-2" />

      {/* Título, texto e botão */}
      <rect x="269" y="140" width="80" height="8" rx="4" className="fill-foreground/70" />
      <rect x="269" y="152" width="56" height="8" rx="4" className="fill-foreground/70" />
      <rect x="269" y="168" width="90" height="5" rx="2.5" className="fill-foreground/20" />
      <rect x="269" y="177" width="70" height="5" rx="2.5" className="fill-foreground/20" />
      <rect x="269" y="190" width="60" height="18" rx="9" className="fill-primary" />
      <rect x="281" y="197" width="36" height="4" rx="2" className="fill-primary-foreground/70" />

      {/* Produtos */}
      <rect x="269" y="218" width="44" height="44" rx="6" className="fill-surface-2" />
      <rect x="319" y="218" width="44" height="44" rx="6" className="fill-surface-2" />
    </g>

    {/* Resultado de busca com estrelas */}
    <g>
      <rect x="338" y="140" width="120" height="68" rx="12" className="fill-foreground/8" />
      <rect
        x="332"
        y="132"
        width="120"
        height="68"
        rx="12"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      <rect x="342" y="142" width="100" height="14" rx="7" className="fill-surface-2" />
      <circle cx="351" cy="148.5" r="3" strokeWidth="1.5" className="fill-none stroke-foreground/45" />
      <path d="m353.5 151 2 2" strokeWidth="1.5" strokeLinecap="round" className="stroke-foreground/45" />
      <rect x="360" y="147" width="44" height="3.5" rx="1.75" className="fill-foreground/25" />
      <rect x="342" y="164" width="72" height="6" rx="3" className="fill-foreground/55" />
      <g className="fill-primary stroke-primary-ink" strokeWidth="0.75" strokeLinejoin="round">
        {[346, 357, 368, 379, 390].map((cx) => (
          <path key={cx} d={`M${cx} 177.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5Z`} />
        ))}
      </g>
      <rect x="400" y="181" width="26" height="4" rx="2" className="fill-foreground/25" />
    </g>
  </svg>
)
