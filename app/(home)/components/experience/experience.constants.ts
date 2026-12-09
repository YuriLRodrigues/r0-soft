import type { StatId } from '@/content/locales/types'

/**
 * O lugar de cada número no bento: os anos ocupam a metade esquerda inteira (com o caminho embaixo), os sistemas a
 * faixa de cima à direita, e usuários e prazo dividem a de baixo.
 */
export const BENTO_SPAN: Record<StatId, string> = {
  years: 'sm:col-span-2 lg:col-span-6 lg:row-span-2',
  systems: 'sm:col-span-2 lg:col-span-6',
  users: 'lg:col-span-3',
  launch: 'lg:col-span-3',
}

/** As barras do ranking no card dos usuários (largura em %), do primeiro ao último. */
export const RANK_BARS = [92, 74, 58, 41]

/** Quantos dias o card do prazo mostra e quantos ficam preenchidos (menos de 10). */
export const LAUNCH_DAYS = { total: 10, filled: 8 } as const

/** A entrada dos desenhos do bento, uma vez, quando ele chega na tela. */
export const BENTO_MOTION = { start: 'top 72%', seconds: 0.8, stagger: 0.07 } as const
