import { useId } from 'react'

import { R0_BRAND } from './r0-brand.paths'

/**
 * A barra de "r0/soft", na cor do projeto: a mesma da Geist Mono, refeita como linha para poder ser desenhada
 * (`pathLength` 1 e `data-brand-slash`, em `use-r0-logo.ts`). A faixa do recorte devolve as pontas retas da fonte.
 */
export const R0BrandSlash = () => {
  const clipId = useId()
  const { x1, y1, x2, y2, width, clip } = R0_BRAND.slash

  return (
    <g className="stroke-primary-ink">
      <clipPath id={clipId}>
        <rect x={clip.x} y={clip.y} width={clip.width} height={clip.height} />
      </clipPath>
      <line
        data-brand-slash
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        strokeWidth={width}
        pathLength={1}
        clipPath={`url(#${clipId})`}
      />
    </g>
  )
}
