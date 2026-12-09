'use client'

import { useRef } from 'react'

import { useNarrowScreen } from '@/hooks/use-narrow-screen'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

import {
  BACKDROP_DIVE,
  BACKDROP_STOPS,
  BACKDROP_TRIGGER,
  type BackdropStop,
  COUNTER_GLOW,
  HERO_EXIT,
  NARROW_BACKDROP,
} from './page-backdrop.constants'

/** O estado de uma parada em variáveis do GSAP, calculadas de novo a cada `refresh` (tela redimensionada). */
const toVars = (stop: BackdropStop) => ({
  x: () => stop.x * window.innerWidth,
  y: () => stop.y * window.innerHeight,
  rotate: stop.rotate,
  scale: stop.scale,
  autoAlpha: 1,
  '--zero-glow': stop.glow,
})

const toCounterVars = (stop: BackdropStop | null) => ({
  x: () => (stop ? -stop.x * COUNTER_GLOW.follow * window.innerWidth : 0),
  y: () => (stop ? -stop.y * window.innerHeight : 0),
  autoAlpha: stop ? 1 : 0,
})

const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress
const easeAcross = gsap.parseEase('power3.inOut')
const easeDown = gsap.parseEase('sine.inOut')

/**
 * O 0 de metal, um só, do hero ao rodapé.
 *
 * - **No hero**, ele mora no lugar marcado com `data-zero-home` (a logo do hero): a cada quadro, copia a posição e o
 *   tamanho dele, inclusive durante a abertura, que move esse lugar do meio da tela para o hero.
 * - **Saindo do hero**, mistura esse lugar com o estado das soluções, no ritmo do scroll, até soltar dele.
 * - **A cada seção** (`BACKDROP_STOPS`), desliza para o outro lado, com o brilho do lado oposto espelhado.
 * - **No contato**, passa para a frente do conteúdo e atravessa até o lima, girando meia volta.
 * - **No rodapé**, pousa na caixa `data-backdrop-landing` e sobe junto com ela.
 *
 * Em tela estreita (abaixo de 1024px, onde as seções empilham e o texto ocupa a largura toda), ele não viaja: sai do
 * hero e fica de fundo, parado na borda (`NARROW_BACKDROP`). Com movimento reduzido, fica no lugar dele no hero,
 * rolando com a página. Nos dois casos, o rodapé desenha o seu (`FooterMark`).
 */
export const usePageBackdrop = () => {
  const reduced = useReducedMotion()
  const narrow = useNarrowScreen()
  const mode = reduced ? 'still' : narrow ? 'fixed' : 'travel'
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      const zero = root?.querySelector<HTMLElement>('[data-backdrop-zero]')
      const home = document.querySelector<HTMLElement>('[data-zero-home]')
      if (!root || !zero || !home) return
      const sections = BACKDROP_STOPS.map(({ section }) => document.getElementById(section))
      const ready = sections.every((section) => section !== null)

      // A saída do hero e o começo da seção seguinte: só as posições na página (o desenho é feito no `follow`).
      const exit =
        mode === 'travel' && ready
          ? ScrollTrigger.create({ trigger: sections[0], start: HERO_EXIT.start, end: HERO_EXIT.end })
          : null
      const next = exit ? ScrollTrigger.create({ trigger: sections[1], start: BACKDROP_TRIGGER.start }) : null

      const homeVars = () => {
        const box = home.getBoundingClientRect()
        return {
          x: box.left + box.width / 2 - window.innerWidth / 2,
          y: box.top + box.height / 2 - window.innerHeight / 2,
          scale: box.width / zero.offsetWidth,
        }
      }

      if (mode === 'fixed' && ready) {
        const counter = root.querySelector('[data-backdrop-counter]')
        const contact = sections[sections.length - 1]
        const { x, y, rotate, scale, glow, opacity, enter, leave } = NARROW_BACKDROP
        // As duas trocas saem da posição na tela a cada quadro, sem gatilho guardado: nada fica velho se a página muda
        // de altura (fontes, imagens, a abertura).
        const between = (edge: number, from: number, to: number) =>
          Math.min(1, Math.max(0, (from - edge) / (from - to)))
        const place = () => {
          const height = window.innerHeight
          const swap = between(home.getBoundingClientRect().bottom, enter.from * height, enter.to * height)
          const gone = contact
            ? between(contact.getBoundingClientRect().bottom, leave.from * height, leave.to * height)
            : 0
          if (swap < 0.5) {
            gsap.set(zero, { ...homeVars(), rotate: 0, autoAlpha: 1 - swap * 2, '--zero-glow': 0 })
            gsap.set(counter, { autoAlpha: 0 })
            return
          }
          const shown = (swap - 0.5) * 2 * (1 - gone)
          gsap.set(zero, {
            x: x * window.innerWidth,
            y: y * window.innerHeight,
            rotate,
            scale,
            autoAlpha: shown * opacity,
            '--zero-glow': glow,
          })
          gsap.set(counter, {
            x: -x * COUNTER_GLOW.follow * window.innerWidth,
            y: -y * window.innerHeight,
            autoAlpha: shown,
          })
        }
        place()
        gsap.ticker.add(place)
        return () => gsap.ticker.remove(place)
      }

      let smooth = exit?.progress ?? 0
      let handedOff = smooth >= 1
      const follow = () => {
        if (exit && next && window.scrollY >= next.start) {
          // Já passou para as trocas entre seções (um salto pelo menu, por exemplo): quem desenha agora são elas.
          smooth = 1
          handedOff = true
          return
        }
        const target = exit ? exit.progress : 0
        smooth += (target - smooth) * Math.min(1, HERO_EXIT.smoothing * gsap.ticker.deltaRatio())
        if (Math.abs(target - smooth) < 0.001) smooth = target
        if (smooth >= 1 && handedOff) return
        handedOff = smooth >= 1

        const { x: homeX, y: homeY, scale: homeScale } = homeVars()
        const across = easeAcross(smooth)
        const down = easeDown(smooth)
        const arc = Math.sin(Math.PI * smooth)
        const goal = BACKDROP_STOPS[0]
        gsap.set(zero, {
          x: lerp(homeX, goal.x * window.innerWidth, across),
          y: lerp(homeY, goal.y * window.innerHeight, down) - arc * HERO_EXIT.lift * window.innerHeight,
          scale: lerp(homeScale, goal.scale, across) * (1 + arc * HERO_EXIT.grow),
          rotate: lerp(0, goal.rotate, across),
          rotationY: arc * HERO_EXIT.swingY,
          rotationX: arc * HERO_EXIT.swingX,
          transformPerspective: HERO_EXIT.perspective,
          autoAlpha: 1,
          '--zero-glow': lerp(0, goal.glow, across),
        })
      }
      follow()
      gsap.ticker.add(follow)
      const cleanup = () => gsap.ticker.remove(follow)
      if (!exit) return cleanup

      gsap.set('[data-backdrop-counter]', toCounterVars(null))
      const last = BACKDROP_STOPS.length - 1
      // As seções andam com atraso (`scrub` em segundos) e o pouso, colado na caixa (`scrub: true`). Num pulo de rolagem
      // até o rodapé, o atraso das seções termina depois e escreveria por cima do pouso: quando ele acaba, o pouso é
      // escrito de novo onde está.
      const landed: gsap.core.Tween[] = []
      const reland = () => {
        for (const tween of landed) {
          const progress = tween.scrollTrigger?.progress ?? 0
          if (progress > 0) tween.progress(0).progress(progress)
        }
      }
      BACKDROP_STOPS.forEach((stop, index) => {
        const scrollTrigger = {
          trigger: sections[index],
          start: BACKDROP_TRIGGER.start,
          end: BACKDROP_TRIGGER.end,
          scrub: BACKDROP_TRIGGER.scrub,
          invalidateOnRefresh: true,
          onScrubComplete: reland,
        }
        const previous = index === 0 ? null : BACKDROP_STOPS[index - 1]
        gsap.fromTo('[data-backdrop-counter]', toCounterVars(previous), {
          ...toCounterVars(stop),
          ease: 'power1.inOut',
          immediateRender: false,
          scrollTrigger,
        })
        if (!previous) return
        if (index < last) {
          gsap.fromTo(zero, toVars(previous), {
            ...toVars(stop),
            ease: 'power1.inOut',
            immediateRender: false,
            scrollTrigger,
          })
          return
        }
        // O contato: espera, passa para a frente e atravessa até o lima (`BACKDROP_DIVE`).
        const { front } = BACKDROP_DIVE
        const span = 1 - front
        const from = toVars(previous)
        const to = toVars(stop)
        const tl = gsap.timeline({ scrollTrigger }).set(root, { zIndex: BACKDROP_DIVE.zIndex }, front)
        const leg = (vars: object, toValues: object, ease: string, at: number = front, duration: number = span) =>
          void tl.fromTo(zero, vars, { ...toValues, ease, duration, immediateRender: false }, at)
        leg({ x: from.x }, { x: to.x }, 'power3.inOut')
        leg({ y: from.y }, { y: to.y }, 'sine.inOut')
        leg({ rotate: from.rotate }, { rotate: to.rotate }, 'expo.inOut')
        leg({ scale: from.scale }, { scale: to.scale }, 'back.out(1.5)', front + span * 0.2, span * 0.8)
        leg({ '--zero-glow': from['--zero-glow'] }, { '--zero-glow': to['--zero-glow'] }, 'none')
        tl.set({}, {}, 1)
      })

      const landing = document.querySelector('[data-backdrop-landing]')
      if (!landing) return cleanup
      const arrive = gsap.fromTo(zero, toVars(BACKDROP_STOPS[last]), {
        x: () => {
          const box = landing.getBoundingClientRect()
          return box.left + box.width / 2 - window.innerWidth / 2
        },
        y: 0,
        rotate: 180,
        scale: () => landing.getBoundingClientRect().width / zero.offsetWidth,
        autoAlpha: 1,
        '--zero-glow': 1,
        ease: 'power2.inOut',
        immediateRender: false,
        scrollTrigger: {
          trigger: landing,
          start: 'center bottom',
          end: 'center center',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      gsap.to('[data-backdrop-counter]', {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: landing, start: 'top bottom', end: 'center center', scrub: true },
      })
      const rise = gsap.fromTo(
        zero,
        { y: 0 },
        {
          y: () => -(window.innerHeight / 2 + landing.getBoundingClientRect().height / 2),
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: landing,
            start: 'center center',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
      landed.push(arrive, rise)
      return cleanup
    },
    { scope: rootRef, dependencies: [mode] },
  )

  return { rootRef }
}
