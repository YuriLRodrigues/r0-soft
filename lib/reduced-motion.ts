/**
 * A única leitura da preferência de movimento do aparelho (o lint barra a mídia em qualquer outro arquivo). O GSAP, o
 * Lenis e o Motion seguem esta mesma resposta: com movimento reduzido, nada se move sozinho e o conteúdo já nasce no
 * estado final. Ver docs/patterns/movimento.md.
 */
/** A mídia em texto, para o script da abertura (`lib/intro.ts`), que roda antes do React. */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const mediaQuery = () => (typeof window === 'undefined' ? null : window.matchMedia(REDUCED_MOTION_QUERY))

export const prefersReducedMotion = () => mediaQuery()?.matches ?? false

export const subscribeReducedMotion = (onChange: () => void) => {
  const media = mediaQuery()
  if (!media) return () => {}
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
