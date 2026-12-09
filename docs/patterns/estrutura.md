# Estrutura

## Pastas

- `app/(home)/components/<seção>/`: cada seção da home na sua pasta. O grupo `(home)` não entra na URL.
- `components/ui/`: peças sem estado, usadas em mais de um lugar (`Button`, `Container`, `SectionHeading`…).
- `components/interface/`: peças com comportamento (cabeçalho, rodapé, tema, fundo de pontos, parallax).
- `config/`: o que não é texto de tela e não muda de idioma (contato, links, seções).
- `content/`: o conteúdo. Texto em `locales/`; números e dados em `stats.ts` e `projects.ts`.
- `lib/`: lógica pura (testada) e os registros únicos (`gsap.ts`, `reduced-motion.ts`).
- `env/`: o contrato das variáveis (`schema.ts`) e a leitura no servidor (`server.ts`).

## Pasta por funcionalidade

Componente com mais de uma parte ganha pasta com nomes fixos:

```
systems-marquee/
  index.ts                     export { SystemsMarquee } from './systems-marquee'
  systems-marquee.tsx            a view (Server Component), monta as partes
  systems-marquee-track.tsx      a parte cliente ('use client')
  use-systems-marquee.ts         o estado e a animação
  systems-marquee.constants.ts   números com nome (velocidade, teto da aceleração)
```

Um componente por arquivo, `export const` com arrow function, nada de `export default` fora das convenções do Next.
Quem usa importa da pasta (`@/components/interface/site-footer`), nunca do arquivo de dentro.

## Server e Client

Tudo é Server Component até precisar de navegador. A ilha cliente fica o mais baixo possível e recebe o resto pronto:

- `ExperienceBento` (cliente) recebe os cards (servidor) como `children` e só liga a entrada.
- `ParallaxGroup` faz o mesmo para a foto do "Sobre".
- `ProcessSteps` é cliente porque a linha lima segue o scroll; o título da seção continua no servidor.

Peças que valem para a página toda ficam no `layout.tsx`: o `PageBackdrop` (o 0 do fundo) e o `ContactDock` (o botão
de contato do canto). Estado do navegador usado em mais de um lugar vira hook em `hooks/` (`useIntroDone`,
`useActiveSection`).

O dicionário é lido no servidor (`getDictionary()`) e desce por prop só a parte que a ilha usa.

## Hooks

- Hook de animação devolve o ref e o estado, e quem usa desestrutura: `const { listRef } = useProcessProgress()`.
- Animação GSAP sempre dentro de `useGSAP`, com `scope` e `dependencies: [reduced]`: a limpeza é automática.
- Estado que vem do navegador (scroll, mídia) por `useSyncExternalStore`, com o valor do servidor igual ao primeiro
  quadro estático.
