import { describe, expect, it } from 'vitest'

import { monthsSince, yearsSince } from './experience'

const START = { year: 2024, month: 1 }

describe('monthsSince', () => {
  it('conta o próprio mês de início como zero', () => {
    expect(monthsSince(START, new Date(2024, 0, 20))).toBe(0)
  })

  it('atravessa a virada do ano', () => {
    expect(monthsSince(START, new Date(2026, 11, 9))).toBe(35)
  })
})

describe('yearsSince', () => {
  it('arredonda para o ano mais próximo', () => {
    expect(yearsSince(START, new Date(2026, 11, 9))).toBe(3)
    expect(yearsSince(START, new Date(2025, 5, 1))).toBe(1)
    expect(yearsSince(START, new Date(2025, 6, 1))).toBe(2)
  })

  it('nunca mostra zero ano', () => {
    expect(yearsSince(START, new Date(2024, 1, 1))).toBe(1)
  })
})
