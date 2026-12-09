/**
 * Cabeçalhos de segurança de toda resposta (o `next.config.ts` aplica em `/:path*`). Arquivo puro, sem `next/*`, para
 * o teste importar. O site não é emoldurado por ninguém: `frame-ancestors 'none'` e `X-Frame-Options: DENY`.
 */
type SecurityHeader = { key: string; value: string }

export const SECURITY_HEADERS: SecurityHeader[] = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
]
