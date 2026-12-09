'use client'

import { MetallicPaint } from '@/components/interface/metallic-paint'
import { siteConfig } from '@/config/site'
import { useNarrowScreen } from '@/hooks/use-narrow-screen'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

import { useFooterMark } from './use-footer-mark'

/**
 * O lugar da logo em metal no fecho do rodapé. Na tela larga e com movimento, é só o pouso: o 0 que acompanha a
 * página (`PageBackdrop`) chega aqui e sobe junto. Em tela estreita e com movimento reduzido, aquele 0 não pousa (fica
 * de fundo ou no hero), e o metal é desenhado aqui mesmo quando chega perto da tela. Decorativo.
 */
export const FooterMark = () => {
  const reduced = useReducedMotion()
  const narrow = useNarrowScreen()
  const { markRef, near } = useFooterMark()

  return (
    <div
      ref={markRef}
      aria-hidden
      data-backdrop-landing
      className="relative mx-auto aspect-square w-full max-w-xs sm:max-w-md"
    >
      <div className="absolute inset-[18%] rounded-full bg-glow opacity-45 blur-[80px] dark:opacity-30" />
      {(reduced || narrow) && near && <MetallicPaint src={siteConfig.markSrc} scale={0.7} rotation={-8} />}
    </div>
  )
}
