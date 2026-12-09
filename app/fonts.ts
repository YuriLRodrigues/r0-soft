import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google'

/**
 * Fontes do site, baixadas no build e servidas do próprio domínio (o `next/font` não chama o Google no navegador):
 * Bricolage Grotesque nos títulos (com o eixo de tamanho óptico), Geist no texto e Geist Mono nos rótulos e números.
 */
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  axes: ['opsz'],
  display: 'swap',
})

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const fontVariables = `${bricolage.variable} ${geist.variable} ${geistMono.variable}`
