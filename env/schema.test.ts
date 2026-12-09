import { describe, expect, it } from 'vitest'

import { loadEnv } from './schema'

describe('loadEnv', () => {
  it('sem nenhuma variável, usa o padrão público (o build funciona sem .env)', () => {
    expect(loadEnv({})).toEqual({ PUBLIC_SITE_URL: 'http://localhost:3000' })
  })

  it('troca só o que o ambiente define e ignora o resto do process.env', () => {
    const env = loadEnv({ PUBLIC_SITE_URL: 'https://r0soft.exemplo.com.br', PATH: '/usr/bin', NODE_ENV: 'test' })
    expect(env.PUBLIC_SITE_URL).toBe('https://r0soft.exemplo.com.br')
    expect(env).not.toHaveProperty('PATH')
  })

  it('tira a barra do fim do endereço do site', () => {
    expect(loadEnv({ PUBLIC_SITE_URL: 'https://exemplo.com.br/' }).PUBLIC_SITE_URL).toBe('https://exemplo.com.br')
    expect(loadEnv({ PUBLIC_SITE_URL: 'https://exemplo.com.br' }).PUBLIC_SITE_URL).toBe('https://exemplo.com.br')
  })

  it('endereço inválido para o build, dizendo qual variável', () => {
    expect(() => loadEnv({ PUBLIC_SITE_URL: 'r0soft' })).toThrow(/PUBLIC_SITE_URL/)
    expect(() => loadEnv({ PUBLIC_SITE_URL: 'não é url' })).toThrow(/Variáveis de ambiente inválidas/)
  })
})
