import { z } from 'zod'

/**
 * Contrato das variáveis do site. Todas são públicas, por isso têm valor padrão: o build funciona sem `.env`, e cada
 * ambiente troca só o que mudar. Segredo nunca entra aqui. Ver `.env.example`.
 */
export const envSchema = z.object({
  /** Endereço público do site, sem barra no fim: canonical, sitemap, robots e Open Graph. */
  PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
})

export type Env = z.infer<typeof envSchema>

export const loadEnv = (source: Record<string, string | undefined>): Env => {
  const parsed = envSchema.safeParse(source)
  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('\n')
    throw new Error(`Variáveis de ambiente inválidas:\n${issues}`)
  }
  return { ...parsed.data, PUBLIC_SITE_URL: parsed.data.PUBLIC_SITE_URL.replace(/\/$/, '') }
}
