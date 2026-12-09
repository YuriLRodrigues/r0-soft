import type { NextConfig } from 'next'

import { SECURITY_HEADERS } from './lib/security-headers.ts'

const nextConfig: NextConfig = {
  // Sem `X-Powered-By`, e os cabeçalhos de segurança em toda resposta (lib/security-headers.ts).
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: SECURITY_HEADERS }],
  images: { qualities: [75, 90], formats: ['image/avif', 'image/webp'] },
  // Testar no celular pela rede local (http://192.168.x.x:3000). Só vale em desenvolvimento.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*'],
  turbopack: {
    root: __dirname,
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
