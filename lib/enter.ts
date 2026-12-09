import type { CSSProperties } from 'react'

/**
 * Ordem da entrada do hero (`data-enter` no `globals.css`): cada bloco entra 90 ms depois do anterior. Use junto com
 * o atributo: `<p data-enter style={enterOrder(2)}>`.
 */
export const enterOrder = (index: number) => ({ '--enter-index': index }) as CSSProperties
