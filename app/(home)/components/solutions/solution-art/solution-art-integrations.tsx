import { cn } from '@/lib/utils'

/** Centro do nó da R0 Soft, de onde saem as ligações. */
const HUB = { x: 240, y: 150 }

const TILE_SIZE = 56

/** As peças ligadas ao nó: onde fica o centro de cada quadrado e o ícone, desenhado em 56 × 56. */
const TILES = [
  {
    id: 'email',
    x: 240,
    y: 44,
    icon: (
      <>
        <rect x="12" y="17" width="32" height="22" rx="4" className="fill-foreground/10 stroke-foreground/60" />
        <path d="m14 20 14 10 14-10" className="fill-none stroke-foreground/60" />
      </>
    ),
  },
  {
    id: 'card',
    x: 92,
    y: 82,
    icon: (
      <>
        <rect x="12" y="17" width="32" height="22" rx="4" className="fill-foreground/10 stroke-foreground/60" />
        <path d="M12 24h32" strokeWidth="4" strokeLinecap="butt" className="stroke-foreground/45" />
        <rect x="17" y="31" width="10" height="3" rx="1.5" className="fill-foreground/45" />
        <rect x="30" y="31" width="6" height="3" rx="1.5" className="fill-foreground/30" />
      </>
    ),
  },
  {
    id: 'chat',
    x: 388,
    y: 82,
    icon: (
      <>
        <path
          d="M14 16h28a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H26l-7 6v-6h-5a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5Z"
          className="fill-foreground/10 stroke-foreground/60"
        />
        <circle cx="21" cy="28" r="2" className="fill-foreground/60" />
        <circle cx="28" cy="28" r="2" className="fill-foreground/60" />
        <circle cx="35" cy="28" r="2" className="fill-foreground/60" />
      </>
    ),
  },
  {
    id: 'receipt',
    x: 104,
    y: 206,
    icon: (
      <>
        <path
          d="M17 10h22v34l-3.67-3-3.67 3-3.66-3-3.67 3-3.66-3L17 44Z"
          className="fill-foreground/10 stroke-foreground/60"
        />
        <path d="M22 18h12M22 24h8M22 30h12" className="fill-none stroke-foreground/40" />
      </>
    ),
  },
  {
    id: 'sheet',
    x: 376,
    y: 206,
    icon: (
      <>
        <rect x="12" y="14" width="32" height="28" rx="4" className="fill-foreground/10 stroke-foreground/60" />
        <path
          d="M12 22h32M12 29h32M12 35.5h32M22 22v20M33 22v20"
          strokeWidth="1.25"
          className="fill-none stroke-foreground/40"
        />
      </>
    ),
  },
]

/** Os dados indo e vindo: um ponto lima no meio da ligação do cartão e da conversa. */
const PULSES = TILES.filter((tile) => tile.id === 'card' || tile.id === 'chat').map((tile) => ({
  id: tile.id,
  x: (HUB.x + tile.x) / 2,
  y: (HUB.y + tile.y) / 2,
}))

/**
 * Cena do card de integrações: o nó da R0 Soft (o zero cortado) no centro, ligado por linhas tracejadas ao e-mail, ao
 * pagamento, à conversa, à nota fiscal e à planilha. Decorativa.
 */
export const SolutionArtIntegrations = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 480 300"
    aria-hidden
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
    className={cn('block h-auto w-full', className)}
  >
    {/* Anéis em volta do nó */}
    <circle cx={HUB.x} cy={HUB.y} r="64" strokeWidth="1.5" className="fill-none stroke-border" />
    <circle
      cx={HUB.x}
      cy={HUB.y}
      r="100"
      strokeWidth="1.5"
      strokeDasharray="2 6"
      className="fill-none stroke-border-strong"
    />

    {/* Ligações tracejadas */}
    <g strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="round" className="stroke-foreground/30">
      {TILES.map((tile) => (
        <path key={tile.id} d={`M${HUB.x} ${HUB.y}L${tile.x} ${tile.y}`} />
      ))}
    </g>

    {/* Dados indo e vindo */}
    {PULSES.map((pulse) => (
      <circle key={pulse.id} cx={pulse.x} cy={pulse.y} r="4" className="fill-primary" />
    ))}

    {/* Nó da R0 Soft: o zero cortado, com o traço passando um pouco da elipse */}
    <g>
      <circle cx={HUB.x} cy={HUB.y} r="52" className="fill-primary/12" />
      <circle cx={HUB.x} cy={HUB.y} r="38" className="fill-primary" />
      <ellipse
        cx={HUB.x}
        cy={HUB.y}
        rx="12.5"
        ry="17.5"
        strokeWidth="5"
        className="fill-none stroke-primary-foreground"
      />
      <path d="M229 167.5 251 132.5" strokeWidth="4.5" strokeLinecap="round" className="stroke-primary-foreground" />
    </g>

    {/* Peças ligadas: e-mail, cartão, conversa, nota fiscal e planilha */}
    {TILES.map((tile) => (
      <g key={tile.id} transform={`translate(${tile.x - TILE_SIZE / 2} ${tile.y - TILE_SIZE / 2})`}>
        <rect x="4" y="6" width={TILE_SIZE} height={TILE_SIZE} rx="16" className="fill-foreground/6" />
        <rect
          width={TILE_SIZE}
          height={TILE_SIZE}
          rx="16"
          strokeWidth="1.5"
          className="fill-surface stroke-border-strong"
        />
        <g strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {tile.icon}
        </g>
      </g>
    ))}
  </svg>
)
