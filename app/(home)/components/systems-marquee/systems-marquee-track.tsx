'use client'

import type { SystemId } from '@/content/locales/types'

import { SYSTEM_ICONS, SYSTEM_ORDER } from './systems-marquee.constants'
import { useSystemsMarquee } from './use-systems-marquee'

type SystemsMarqueeTrackProps = {
  label: string
  items: Record<SystemId, string>
}

/** Um sistema da faixa: o ícone num selo de metal (`metal-glass`) e o nome. */
const SystemItem = ({ id, name }: { id: SystemId; name: string }) => {
  const Icon = SYSTEM_ICONS[id]
  return (
    <span className="flex items-center gap-3.5 md:gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-full metal-glass md:size-12">
        <Icon aria-hidden className="size-4.5 md:size-5.5" strokeWidth={1.75} />
      </span>
      <span className="font-display text-xl font-medium tracking-tight whitespace-nowrap md:text-[1.7rem]">{name}</span>
    </span>
  )
}

const SystemItems = ({ items, hidden }: { items: Record<SystemId, string>; hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16">
    {SYSTEM_ORDER.map((id) => (
      <li key={id}>
        <SystemItem id={id} name={items[id]} />
      </li>
    ))}
  </ul>
)

/** A faixa em si: duas cópias da lista lado a lado (a segunda escondida do leitor de tela). Para com o ponteiro em cima. */
export const SystemsMarqueeTrack = ({ label, items }: SystemsMarqueeTrackProps) => {
  const { trackRef, hold, release, animated } = useSystemsMarquee()

  if (!animated) {
    return (
      <ul aria-label={label} className="flex flex-wrap justify-center gap-x-8 gap-y-4">
        {SYSTEM_ORDER.map((id) => (
          <li key={id}>
            <SystemItem id={id} name={items[id]} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div
      role="group"
      aria-label={label}
      onPointerEnter={hold}
      onPointerLeave={release}
      onFocus={hold}
      onBlur={release}
      className="min-w-0 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div ref={trackRef} className="flex w-max">
        <SystemItems items={items} />
        <SystemItems items={items} hidden />
      </div>
    </div>
  )
}
