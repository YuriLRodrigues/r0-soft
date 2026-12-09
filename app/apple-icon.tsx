import { ImageResponse } from 'next/og'

import { R0_BRAND } from '@/components/ui/r0-brand'
import { siteConfig } from '@/config/site'

/**
 * Ícone da tela inicial do iPhone e dos buscadores que pedem PNG: o mesmo desenho do `app/icon.svg` (o símbolo
 * "r0_", com o cursor em lima, num quadrado grafite), gerado no build.
 */
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

const COLORS = { background: siteConfig.themeColor.dark, foreground: '#f2f2ee', primary: '#c8f135' }

const AppleIcon = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: COLORS.background,
      }}
    >
      <svg width="124" height="63" viewBox={R0_BRAND.symbol.viewBox}>
        <path d={R0_BRAND.symbol.r0} fill={COLORS.foreground} />
        <path d={R0_BRAND.symbol.cursor} fill={COLORS.primary} />
      </svg>
    </div>,
    size,
  )

export default AppleIcon
