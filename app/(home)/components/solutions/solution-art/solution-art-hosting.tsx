import { cn } from '@/lib/utils'

/** Topo de cada gaveta do servidor. */
const UNITS = [100, 138, 176, 214, 252]

/** A linha de disponibilidade, subindo da esquerda para a direita. */
const UPTIME = [
  [326, 194],
  [340, 190],
  [354, 192],
  [368, 182],
  [382, 184],
  [396, 172],
  [410, 170],
  [436, 156],
]
const UPTIME_LINE = UPTIME.map(([x, y]) => `${x},${y}`).join(' ')
const [UPTIME_END_X, UPTIME_END_Y] = UPTIME[UPTIME.length - 1]

/**
 * Cena do card de hospedagem: o servidor em rack com as luzes acesas diante de uma nuvem, a pílula de status no ar, a
 * linha de disponibilidade subindo e o escudo de segurança. Decorativa.
 */
export const SolutionArtHosting = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 480 300"
    aria-hidden
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
    className={cn('block h-auto w-full', className)}
  >
    {/* Nuvem ao fundo */}
    <path
      d="M112 150a34 34 0 0 1 18-58 54 54 0 0 1 84-52 56 56 0 0 1 102 18 56 56 0 0 1 56 92Z"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className="fill-foreground/5 stroke-border"
    />

    {/* Seta de envio, subindo para a nuvem */}
    <path
      d="M230 72V38M218 50l12-12 12 12"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fill-none stroke-foreground/25"
    />

    {/* Escudo de segurança */}
    <g>
      <path d="M104 110l32 12v28c0 22-14 38-32 46-18-8-32-24-32-46v-28Z" className="fill-foreground/6" />
      <path
        d="M100 104l32 12v28c0 22-14 38-32 46-18-8-32-24-32-46v-28Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="fill-surface stroke-border-strong"
      />
      <path d="M100 114l23 9v21c0 16-10 28-23 34-13-6-23-18-23-34v-21Z" className="fill-foreground/8" />
      <path
        d="m88 146 8 8 16-16"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-foreground/70"
      />
    </g>

    {/* Servidor em rack, com uma luz acesa em cada gaveta */}
    <g>
      <rect x="178" y="92" width="116" height="220" rx="12" className="fill-foreground/6" />
      <rect
        x="172"
        y="84"
        width="116"
        height="220"
        rx="12"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      {UNITS.map((y) => (
        <g key={y}>
          <rect x="184" y={y} width="92" height="30" rx="6" strokeWidth="1" className="fill-background stroke-border" />
          <rect x="194" y={y + 9} width="30" height="3" rx="1.5" className="fill-foreground/15" />
          <rect x="194" y={y + 17} width="22" height="3" rx="1.5" className="fill-foreground/15" />
          <circle cx="252" cy={y + 15} r="3" className="fill-foreground/20" />
          <circle cx="264" cy={y + 15} r="3" className="fill-primary" />
        </g>
      ))}
    </g>

    {/* Pílula de status no ar */}
    <g>
      <rect x="268" y="74" width="104" height="28" rx="14" className="fill-foreground/6" />
      <rect
        x="262"
        y="66"
        width="104"
        height="28"
        rx="14"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      <circle cx="278" cy="80" r="8.5" className="fill-primary/25" />
      <circle cx="278" cy="80" r="4.5" className="fill-primary" />
      <rect x="292" y="77" width="40" height="6" rx="3" className="fill-foreground/60" />
      <rect x="337" y="77" width="17" height="6" rx="3" className="fill-foreground/20" />
    </g>

    {/* Disponibilidade subindo */}
    <g>
      <rect x="318" y="128" width="138" height="90" rx="14" className="fill-foreground/6" />
      <rect
        x="312"
        y="120"
        width="138"
        height="90"
        rx="14"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      <rect x="326" y="133" width="40" height="5" rx="2.5" className="fill-foreground/30" />
      <rect x="326" y="143" width="54" height="9" rx="4.5" className="fill-foreground/70" />
      <path d="M326 198.5h110" strokeWidth="1" className="stroke-border" />
      <polygon points={`${UPTIME_LINE} 436,198 326,198`} className="fill-primary/15" />
      <polyline
        points={UPTIME_LINE}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary-ink"
      />
      <circle cx={UPTIME_END_X} cy={UPTIME_END_Y} r="4" strokeWidth="2" className="fill-primary stroke-surface" />
    </g>
  </svg>
)
