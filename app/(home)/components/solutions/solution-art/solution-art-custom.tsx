import { cn } from '@/lib/utils'

/** Caixas da estante, prateleira por prateleira (a base de cada uma encosta na prateleira). */
const BOXES = [
  { x: 54, y: 54, width: 56, height: 42 },
  { x: 116, y: 66, width: 40, height: 30 },
  { x: 164, y: 44, width: 62, height: 52 },
  { x: 232, y: 70, width: 32, height: 26 },
  { x: 52, y: 118, width: 70, height: 48 },
  { x: 128, y: 130, width: 44, height: 36 },
  { x: 178, y: 122, width: 52, height: 44 },
  { x: 52, y: 196, width: 52, height: 40 },
  { x: 110, y: 206, width: 60, height: 30 },
  { x: 176, y: 200, width: 44, height: 36 },
]

/** Linhas da lista no tablet; a do meio está selecionada. */
const ROWS = [132, 160, 188]

/**
 * Cena do card de sistemas sob medida: o estoque de um negócio, com a estante de caixas ao fundo, o tablet com a lista
 * de itens e o botão lima à frente, e os módulos se encaixando no canto. Decorativa.
 */
export const SolutionArtCustom = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 480 300"
    aria-hidden
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
    className={cn('block h-auto w-full', className)}
  >
    {/* Chão */}
    <path d="M0 270H480" strokeWidth="1.5" className="stroke-border-strong" />

    {/* Estante com as caixas */}
    <g>
      {BOXES.map((box) => (
        <g key={`${box.x}-${box.y}`}>
          <rect
            x={box.x}
            y={box.y}
            width={box.width}
            height={box.height}
            rx="4"
            strokeWidth="1.5"
            className="fill-surface-2 stroke-border-strong"
          />
          <rect
            x={box.x + box.width / 2 - 5}
            y={box.y}
            width="10"
            height={box.height * 0.4}
            className="fill-foreground/10"
          />
          <rect x={box.x + 6} y={box.y + box.height - 13} width="18" height="7" rx="2" className="fill-surface" />
        </g>
      ))}
      <rect x="36" y="26" width="8" height="244" rx="3" className="fill-foreground/15" />
      <rect x="272" y="26" width="8" height="244" rx="3" className="fill-foreground/15" />
      {[96, 166, 236].map((y) => (
        <rect key={y} x="36" y={y} width="244" height="7" rx="3" className="fill-foreground/15" />
      ))}
    </g>

    {/* Módulos se encaixando */}
    <g>
      <rect
        x="352"
        y="22"
        width="24"
        height="24"
        rx="6"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <rect
        x="380"
        y="22"
        width="24"
        height="24"
        rx="6"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <rect
        x="352"
        y="50"
        width="24"
        height="24"
        rx="6"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <rect
        x="380.75"
        y="50.75"
        width="22.5"
        height="22.5"
        rx="5.5"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        className="fill-none stroke-foreground/30"
      />
      <rect x="398" y="60" width="24" height="24" rx="6" transform="rotate(12 410 72)" className="fill-primary" />
      <path d="M430 84l7 6M434 74l8 2" strokeWidth="1.5" strokeLinecap="round" className="stroke-foreground/25" />
    </g>

    {/* Tablet com a lista de itens */}
    <g>
      <rect x="234" y="102" width="220" height="158" rx="16" className="fill-foreground/6" />
      <rect x="226" y="92" width="220" height="158" rx="16" className="fill-surface" />
      <rect
        x="226"
        y="92"
        width="220"
        height="158"
        rx="16"
        strokeWidth="1.5"
        className="fill-foreground/12 stroke-border-strong"
      />
      <rect x="234" y="100" width="204" height="142" rx="9" className="fill-surface" />

      {/* Título e busca */}
      <rect x="246" y="113" width="56" height="7" rx="3.5" className="fill-foreground/60" />
      <rect x="364" y="110" width="62" height="13" rx="6.5" className="fill-foreground/6" />
      <circle cx="373" cy="116" r="2.75" strokeWidth="1.25" className="fill-none stroke-foreground/40" />

      {/* Itens */}
      <rect x="240" y="157" width="192" height="28" rx="6" className="fill-foreground/5" />
      {ROWS.map((y) => (
        <g key={y}>
          <rect x="246" y={y + 1} width="18" height="18" rx="4" className="fill-foreground/10" />
          <path
            d={`M255 ${y + 4.5}l5.5 3v5.5l-5.5 3-5.5-3v-5.5ZM249.5 ${y + 7.5}l5.5 3 5.5-3M255 ${y + 10.5}v5.5`}
            strokeWidth="1.25"
            strokeLinejoin="round"
            className="fill-none stroke-foreground/40"
          />
          <rect x="272" y={y + 4} width="70" height="5" rx="2.5" className="fill-foreground/50" />
          <rect x="272" y={y + 13} width="44" height="4" rx="2" className="fill-foreground/20" />
          <rect x="394" y={y + 4} width="32" height="12" rx="6" className="fill-foreground/8" />
          <rect x="402" y={y + 8.5} width="16" height="3" rx="1.5" className="fill-foreground/35" />
        </g>
      ))}

      {/* Botão de adicionar */}
      <rect x="362" y="216" width="64" height="18" rx="9" className="fill-primary" />
      <path d="M372 225h8M376 221v8" strokeWidth="1.75" strokeLinecap="round" className="stroke-primary-foreground" />
      <rect x="386" y="223" width="30" height="4" rx="2" className="fill-primary-foreground/60" />
    </g>
  </svg>
)
