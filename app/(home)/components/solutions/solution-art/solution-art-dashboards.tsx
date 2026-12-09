import { cn } from '@/lib/utils'

/** Altura de cada barra do gráfico no notebook; a mais alta é a que fica em lima. */
const BARS = [28, 40, 34, 50, 44, 64, 52, 46]
const PEAK = BARS.indexOf(Math.max(...BARS))

/**
 * Cena do card de dashboards: a mesa do dono do negócio, com o notebook aberto no painel (números e barras), a caneca,
 * a planta e os lembretes na parede. Decorativa.
 */
export const SolutionArtDashboards = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 480 300"
    aria-hidden
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
    className={cn('block h-auto w-full', className)}
  >
    {/* Tampo da mesa */}
    <rect x="0" y="198" width="480" height="102" className="fill-foreground/4" />
    <path d="M0 198H480" strokeWidth="1.5" className="stroke-border-strong" />

    {/* Luminária pendurada */}
    <g>
      <path d="M78 0v30" strokeWidth="1.5" className="stroke-border-strong" />
      <path
        d="M78 30c-12 0-20 9-21 20h42c-1-11-9-20-21-20Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="fill-surface-2 stroke-border-strong"
      />
      <path d="M72 50a6 6 0 0 0 12 0Z" className="fill-foreground/25" />
    </g>

    {/* Lembretes na parede */}
    <g>
      <rect
        x="394"
        y="46"
        width="34"
        height="34"
        rx="4"
        transform="rotate(-6 411 63)"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <path
        d="M402 58h18M402 65h12"
        strokeWidth="2"
        strokeLinecap="round"
        transform="rotate(-6 411 63)"
        className="stroke-foreground/25"
      />
      <rect
        x="420"
        y="70"
        width="34"
        height="34"
        rx="4"
        transform="rotate(5 437 87)"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <path
        d="M428 82h18M428 89h12"
        strokeWidth="2"
        strokeLinecap="round"
        transform="rotate(5 437 87)"
        className="stroke-foreground/25"
      />
    </g>

    {/* Planta no vaso */}
    <g>
      <path d="M78 168C60 154 52 132 58 112c15 9 22 30 20 56Z" className="fill-foreground/15" />
      <path d="M78 168c18-15 27-37 21-58-14 11-22 32-21 58Z" className="fill-foreground/20" />
      <path d="M78 168c-8-24-6-52 4-72 9 19 8 48-4 72Z" className="fill-foreground/25" />
      <rect
        x="55"
        y="164"
        width="46"
        height="8"
        rx="3"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <path
        d="M59 172h38l-5 34H64Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="fill-surface-2 stroke-border-strong"
      />
      <ellipse cx="78" cy="207" rx="26" ry="4" className="fill-foreground/8" />
    </g>

    {/* Caneca com vapor */}
    <g>
      <path
        d="M402 152c-5-6 5-10 0-16M416 152c-5-6 5-10 0-16"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="fill-none stroke-foreground/20"
      />
      <ellipse cx="412" cy="211" rx="28" ry="4" className="fill-foreground/8" />
      <path d="M432 170h5a11 11 0 0 1 0 22h-5" strokeWidth="5" className="fill-none stroke-surface-2" />
      <path d="M432 166h5a15 15 0 0 1 0 30h-5" strokeWidth="1.5" className="fill-none stroke-border-strong" />
      <rect
        x="392"
        y="160"
        width="40"
        height="50"
        rx="7"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <rect x="392" y="176" width="40" height="8" className="fill-foreground/10" />
    </g>

    {/* Papéis na mesa */}
    <g>
      <rect
        x="92"
        y="222"
        width="70"
        height="50"
        rx="4"
        transform="rotate(-7 127 247)"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      <path
        d="M102 236h40M102 245h48M102 254h30"
        strokeWidth="2"
        strokeLinecap="round"
        transform="rotate(-7 127 247)"
        className="stroke-foreground/15"
      />
    </g>

    {/* Notebook aberto no painel */}
    <g>
      <rect x="136" y="44" width="224" height="152" rx="10" className="fill-foreground/6" />
      <rect x="128" y="36" width="224" height="154" rx="10" className="fill-surface" />
      <rect
        x="128"
        y="36"
        width="224"
        height="154"
        rx="10"
        strokeWidth="1.5"
        className="fill-foreground/12 stroke-border-strong"
      />
      <rect x="136" y="44" width="208" height="138" rx="5" className="fill-background" />
      {/* Base com o teclado */}
      <path
        d="M112 190h256l8 10a4 4 0 0 1-4 4H108a4 4 0 0 1-4-4Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="fill-surface-2 stroke-border-strong"
      />
      <rect x="218" y="190" width="44" height="4" rx="2" className="fill-foreground/15" />

      {/* Barra da janela */}
      <circle cx="146" cy="54" r="2.5" className="fill-foreground/20" />
      <circle cx="154" cy="54" r="2.5" className="fill-foreground/20" />
      <circle cx="162" cy="54" r="2.5" className="fill-foreground/20" />
      <rect x="176" y="51.5" width="50" height="5" rx="2.5" className="fill-foreground/20" />

      {/* Cartões de número */}
      {[146, 212, 278].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="64"
            width="58"
            height="28"
            rx="5"
            strokeWidth="1"
            className="fill-foreground/6 stroke-border"
          />
          <rect x={x + 7} y="71" width="24" height="4" rx="2" className="fill-foreground/25" />
          <rect x={x + 7} y="80" width="34" height="6" rx="3" className="fill-foreground/60" />
        </g>
      ))}
      <path
        d="m188 84 4-4 4 4M192 80v7"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary-ink"
      />

      {/* Gráfico de barras */}
      <path d="M150 124h182M150 148h182" strokeWidth="1" strokeDasharray="3 4" className="stroke-border" />
      <path d="M150 172.5h182" strokeWidth="1" className="stroke-border-strong" />
      {BARS.map((height, index) => (
        <rect
          key={index}
          x={152 + index * 23}
          y={172 - height}
          width="14"
          height={height}
          rx="3"
          className={index === PEAK ? 'fill-primary' : 'fill-foreground/15'}
        />
      ))}
    </g>

    {/* Lembrete lima colado no canto do notebook */}
    <g transform="rotate(8 344 38)">
      <rect x="330" y="24" width="28" height="28" rx="3" className="fill-primary" />
      <path d="M336 33h15M336 40h10" strokeWidth="2" strokeLinecap="round" className="stroke-primary-foreground/45" />
    </g>
  </svg>
)
