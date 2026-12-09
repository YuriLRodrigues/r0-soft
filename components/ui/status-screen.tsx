import type { ReactNode } from 'react'

import { Container } from './container'
import { Eyebrow } from './eyebrow'

type StatusScreenProps = {
  eyebrow: string
  title: string
  description: string
  /** Os botões de saída (voltar ao início, tentar de novo). */
  actions: ReactNode
  /** Linha pequena abaixo dos botões (o código do erro). */
  footnote?: ReactNode
}

/** Tela de estado (404 e erro): o mesmo desenho do hero, sem as telas de exemplo, sobre a grade fina. */
export const StatusScreen = ({ eyebrow, title, description, actions, footnote }: StatusScreenProps) => (
  <section
    aria-labelledby="status-title"
    className="relative isolate flex min-h-[80dvh] items-center overflow-clip pt-[calc(var(--header-height)+3rem)] pb-20"
  >
    <div aria-hidden className="absolute inset-0 -z-10 grid-lines opacity-60" />
    <Container>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 id="status-title" className="mt-6 max-w-3xl display-2xl">
        {title}
      </h1>
      <p className="mt-6 max-w-xl lead text-muted-foreground">{description}</p>
      <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
      {footnote && <p className="mt-8 font-mono text-xs text-muted-foreground">{footnote}</p>}
    </Container>
  </section>
)
