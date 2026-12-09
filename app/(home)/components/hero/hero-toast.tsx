import { enterOrder } from '@/lib/enter'

import { LAYER_DEPTH } from './hero.constants'

/** Camada mais à frente: o aviso de agendamento novo, que chega por último na entrada. */
export const HeroToast = ({ text }: { text: string }) => (
  <div data-depth={LAYER_DEPTH.toast} className="absolute right-0 bottom-[16%]">
    <p
      data-enter
      style={enterOrder(14)}
      className="flex items-center gap-2.5 rounded-full border border-border py-2 pr-4 pl-3 text-[0.78rem] font-medium shadow-[0_20px_50px_-24px] shadow-black/30 surface-glass"
    >
      <span className="size-2 shrink-0 animate-pulse-dot rounded-full bg-primary [animation-iteration-count:4]" />
      {text}
    </p>
  </div>
)
