'use client'

import { Pause, Play } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { useStackMarquee } from './use-stack-marquee'

type StackMarqueeTrackProps = {
  label: string
  items: string[]
  pauseLabel: string
  resumeLabel: string
}

const StackItems = ({ items, hidden }: { items: string[]; hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
    {items.map((item) => (
      <li key={item} className="flex items-center gap-10 md:gap-14">
        <span className="font-display text-2xl font-medium tracking-tight whitespace-nowrap text-muted-foreground md:text-3xl">
          {item}
        </span>
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
      </li>
    ))}
  </ul>
)

/** A faixa em si: duas cópias da lista lado a lado (a segunda escondida do leitor de tela) e o botão de pausa. */
export const StackMarqueeTrack = ({ label, items, pauseLabel, resumeLabel }: StackMarqueeTrackProps) => {
  const { trackRef, paused, togglePaused, animated } = useStackMarquee()

  if (!animated) {
    return (
      <ul aria-label={label} className="flex flex-wrap justify-center gap-x-8 gap-y-3">
        {items.map((item) => (
          <li key={item} className="font-display text-xl font-medium tracking-tight text-muted-foreground">
            {item}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <div
        role="group"
        aria-label={label}
        className="min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div ref={trackRef} className="flex w-max">
          <StackItems items={items} />
          <StackItems items={items} hidden />
        </div>
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={togglePaused}
        aria-label={paused ? resumeLabel : pauseLabel}
        className={cn('shrink-0', paused && 'border-primary-ink text-primary-ink')}
      >
        {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
      </Button>
    </div>
  )
}
