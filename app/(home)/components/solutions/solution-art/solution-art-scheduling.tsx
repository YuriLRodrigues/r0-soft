import { cn } from '@/lib/utils'

/** Dias do calendário (7 colunas por 4 semanas): `booked` em lima, `busy` com um horário marcado, `out` do mês passado. */
type DayState = 'free' | 'busy' | 'booked' | 'out'

const WEEKS: DayState[][] = [
  ['out', 'out', 'free', 'busy', 'free', 'busy', 'free'],
  ['busy', 'booked', 'free', 'busy', 'booked', 'free', 'free'],
  ['free', 'busy', 'booked', 'free', 'busy', 'busy', 'free'],
  ['busy', 'free', 'busy', 'free', 'free', 'busy', 'free'],
]

const dayX = (column: number) => 141 + column * 25
const dayY = (week: number) => 88 + week * 28

/**
 * Cena do card de agendamentos: a recepção de uma clínica ou salão, com o relógio, o calendário de parede com os
 * horários marcados e o celular com a mensagem de confirmação (✓✓). Decorativa.
 */
export const SolutionArtScheduling = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 480 300"
    aria-hidden
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
    className={cn('block h-auto w-full', className)}
  >
    {/* Rodapé da parede */}
    <path d="M0 250H480" strokeWidth="1.5" className="stroke-border-strong" />

    {/* Relógio de parede */}
    <g>
      <circle cx="74" cy="76" r="28" className="fill-foreground/6" />
      <circle cx="70" cy="70" r="28" strokeWidth="1.5" className="fill-surface stroke-border-strong" />
      <path
        d="M70 47v4M93 70h-4M70 93v-4M47 70h4"
        strokeWidth="2"
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <path d="M70 70 61 63M70 70l13-7" strokeWidth="2.5" strokeLinecap="round" className="stroke-foreground/60" />
      <circle cx="70" cy="70" r="2.5" className="fill-foreground/60" />
    </g>

    {/* Planta no canto */}
    <g>
      <path d="M60 210c-7-20-7-44 0-64 5 20 6 44 0 64Z" className="fill-foreground/15" />
      <path d="M68 210c-3-26-1-52 6-72 4 24 2 50-6 72Z" className="fill-foreground/25" />
      <path d="M76 210c2-18 8-36 16-48 0 18-6 36-16 48Z" className="fill-foreground/20" />
      <rect
        x="47"
        y="208"
        width="42"
        height="7"
        rx="3"
        strokeWidth="1.5"
        className="fill-surface-2 stroke-border-strong"
      />
      <path
        d="M51 215h34l-4 34H55Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="fill-surface-2 stroke-border-strong"
      />
    </g>

    {/* Calendário de parede */}
    <g>
      <rect x="134" y="42" width="196" height="172" rx="12" className="fill-foreground/6" />
      <rect
        x="128"
        y="34"
        width="196"
        height="172"
        rx="12"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      <path d="M128 68V46a12 12 0 0 1 12-12h172a12 12 0 0 1 12 12v22Z" className="fill-foreground/10" />
      <rect x="144" y="47" width="64" height="8" rx="4" className="fill-foreground/45" />
      <path
        d="m290 47-4 4 4 4M302 47l4 4-4 4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-foreground/35"
      />
      {/* Argolas */}
      <rect
        x="164"
        y="26"
        width="8"
        height="16"
        rx="4"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      <rect
        x="280"
        y="26"
        width="8"
        height="16"
        rx="4"
        strokeWidth="1.5"
        className="fill-surface stroke-border-strong"
      />
      {/* Dias da semana */}
      {WEEKS[0].map((_, column) => (
        <rect key={column} x={dayX(column) + 5} y="75" width="10" height="4" rx="2" className="fill-foreground/20" />
      ))}
      {/* Dias do mês */}
      {WEEKS.map((week, row) =>
        week.map((day, column) => (
          <g key={`${row}-${column}`}>
            <rect
              x={dayX(column)}
              y={dayY(row)}
              width="20"
              height="22"
              rx="5"
              className={cn(
                day === 'booked' ? 'fill-primary' : 'fill-foreground/6',
                day === 'out' && 'fill-foreground/2',
              )}
            />
            {(day === 'busy' || day === 'booked') && (
              <rect
                x={dayX(column) + 4}
                y={dayY(row) + 14}
                width="12"
                height="3"
                rx="1.5"
                className={day === 'booked' ? 'fill-primary-foreground/55' : 'fill-foreground/30'}
              />
            )}
          </g>
        )),
      )}
    </g>

    {/* Celular com a conversa */}
    <g>
      <rect x="306" y="78" width="96" height="200" rx="18" className="fill-foreground/6" />
      <rect x="300" y="70" width="96" height="200" rx="18" className="fill-surface" />
      <rect
        x="300"
        y="70"
        width="96"
        height="200"
        rx="18"
        strokeWidth="1.5"
        className="fill-foreground/12 stroke-border-strong"
      />
      <rect x="305" y="75" width="86" height="190" rx="14" className="fill-surface" />
      <rect x="334" y="80" width="28" height="6" rx="3" className="fill-foreground/15" />
      <circle cx="318" cy="101" r="6" className="fill-foreground/20" />
      <rect x="328" y="98" width="34" height="5" rx="2.5" className="fill-foreground/40" />
      <path d="M305 114h86" strokeWidth="1" className="stroke-border" />
      <rect x="312" y="122" width="50" height="20" rx="8" className="fill-foreground/8" />
      <rect x="318" y="130" width="36" height="4" rx="2" className="fill-foreground/30" />
      <rect x="312" y="220" width="58" height="20" rx="8" className="fill-foreground/8" />
      <rect x="318" y="228" width="40" height="4" rx="2" className="fill-foreground/30" />
    </g>

    {/* Balão da confirmação, saindo do celular */}
    <g>
      <rect x="336" y="158" width="116" height="54" rx="14" className="fill-foreground/6" />
      <path
        d="M344 150h88a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-80l-12 10v-10.5a14 14 0 0 1-10-13.5v-26a14 14 0 0 1 14-14Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="fill-surface stroke-border-strong"
      />
      <rect x="342" y="162" width="26" height="26" rx="7" className="fill-primary" />
      <path d="M347 170h16" strokeWidth="1.5" strokeLinecap="round" className="stroke-primary-foreground/50" />
      <path
        d="m350 179 3.5 3.5 6.5-6.5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary-foreground"
      />
      <rect x="376" y="164" width="56" height="6" rx="3" className="fill-foreground/60" />
      <rect x="376" y="176" width="40" height="5" rx="2.5" className="fill-foreground/25" />
      <rect x="390" y="191" width="16" height="4" rx="2" className="fill-foreground/20" />
      <path
        d="m411 192 3 3 6-6M417 192l3 3 6-6"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary-ink"
      />
    </g>
  </svg>
)
