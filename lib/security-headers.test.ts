import { describe, expect, it } from 'vitest'

import { SECURITY_HEADERS } from './security-headers'

const header = (key: string) => SECURITY_HEADERS.find((item) => item.key === key)?.value

describe('SECURITY_HEADERS', () => {
  it('não repete cabeçalho', () => {
    const keys = SECURITY_HEADERS.map((item) => item.key.toLowerCase())
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('exige HTTPS por pelo menos um ano, com subdomínios', () => {
    const hsts = header('Strict-Transport-Security') ?? ''
    const maxAge = Number(/max-age=(\d+)/.exec(hsts)?.[1] ?? 0)
    expect(maxAge).toBeGreaterThanOrEqual(31_536_000)
    expect(hsts).toContain('includeSubDomains')
  })

  it('não deixa o site ser emoldurado por ninguém', () => {
    expect(header('Content-Security-Policy')).toContain("frame-ancestors 'none'")
    expect(header('X-Frame-Options')).toBe('DENY')
  })

  it('bloqueia sniffing e limita o referrer', () => {
    expect(header('X-Content-Type-Options')).toBe('nosniff')
    expect(header('Referrer-Policy')).toBe('strict-origin-when-cross-origin')
  })

  it('desliga câmera, microfone e localização', () => {
    const policy = header('Permissions-Policy') ?? ''
    for (const feature of ['camera=()', 'microphone=()', 'geolocation=()']) expect(policy).toContain(feature)
  })
})
