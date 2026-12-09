import { describe, expect, it } from 'vitest'

import { backOut, smootherstep, toRgb } from './dot-grid.math'

describe('toRgb', () => {
  it('lê hex de 6 e de 3 dígitos, com ou sem #', () => {
    expect(toRgb('#c8f135')).toEqual([200 / 255, 241 / 255, 53 / 255])
    expect(toRgb('fff')).toEqual([1, 1, 1])
    expect(toRgb(' #000000 ')).toEqual([0, 0, 0])
  })

  it('cor que não é hex vira branco', () => {
    expect(toRgb('rgb(0 0 0)')).toEqual([1, 1, 1])
  })
})

describe('smootherstep', () => {
  it('vai de 0 a 1 e fica preso fora do intervalo', () => {
    expect(smootherstep(-1)).toBe(0)
    expect(smootherstep(0)).toBe(0)
    expect(smootherstep(0.5)).toBe(0.5)
    expect(smootherstep(1)).toBe(1)
    expect(smootherstep(2)).toBe(1)
  })
})

describe('backOut', () => {
  it('começa em 0, passa de 1 no meio e termina em 1', () => {
    expect(backOut(0)).toBeCloseTo(0)
    expect(Math.max(...[0.6, 0.7, 0.8].map(backOut))).toBeGreaterThan(1)
    expect(backOut(1)).toBe(1)
  })
})
