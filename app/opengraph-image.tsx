import { ImageResponse } from 'next/og'

import { getStats } from '@/content/stats'
import { fill, getDictionary } from '@/lib/i18n'

const copy = getDictionary()

/**
 * Prévia do link (WhatsApp, LinkedIn, Slack), gerada no build com as cores do tema escuro. O texto sai do dicionário;
 * a fonte é a padrão do `next/og`, para não depender de download no build.
 */
export const alt = copy.meta.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const COLORS = { background: '#0e0f11', foreground: '#f2f2ee', muted: '#9a9e96', primary: '#c8f135', ink: '#121412' }

const OpengraphImage = () => {
  const facts = copy.hero.facts.map((fact) => fill(fact, { years: getStats(new Date()).years }))

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: COLORS.background,
        backgroundImage: 'radial-gradient(circle at 1px 1px, #2b2f34 1.5px, transparent 0)',
        backgroundSize: '28px 28px',
        color: COLORS.foreground,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <svg width="64" height="64" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="9" fill={COLORS.primary} />
          <ellipse cx="16" cy="16" rx="6.2" ry="8.6" fill="none" stroke={COLORS.ink} strokeWidth="3" />
          <path d="M12.2 21.6 19.8 10.4" stroke={COLORS.ink} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em' }}>
          R0<span style={{ color: COLORS.muted, marginLeft: 12 }}>Soft</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.04em' }}>
          {copy.hero.titleLead}
        </div>
        <div
          style={{
            display: 'flex',
            alignSelf: 'flex-start',
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
            color: COLORS.primary,
          }}
        >
          {copy.hero.titleAccent}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 32, fontSize: 23, color: COLORS.muted }}>
        {facts.map((fact) => (
          <div key={fact} style={{ display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap' }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: COLORS.primary }} />
            {fact}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  )
}

export default OpengraphImage
