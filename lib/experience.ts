/** Mês do calendário: `month` de 1 a 12. */
export type YearMonth = { year: number; month: number }

/** Meses entre o mês de início e a data (o mês da data conta como corrido). */
export const monthsSince = (from: YearMonth, to: Date) =>
  (to.getFullYear() - from.year) * 12 + (to.getMonth() + 1 - from.month)

/**
 * Anos de mercado, arredondados para o ano mais próximo (35 meses viram 3 anos) e nunca abaixo de 1. A conta roda no
 * build: o número acompanha o deploy, sem data no client.
 */
export const yearsSince = (from: YearMonth, to: Date) => Math.max(1, Math.round(monthsSince(from, to) / 12))
