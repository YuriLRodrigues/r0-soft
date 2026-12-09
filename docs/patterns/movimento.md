# Movimento

Animação explica ou dá profundidade; não enfeita. O site tem uma entrada só (a do hero) e alguns momentos presos ao
scroll. Seção não ganha fade-in só por aparecer.

## Quem faz o quê

| Ferramenta       | Onde                                                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------- |
| CSS              | Entrada do hero (`data-enter` + `enterOrder(n)`), marca-texto do título, menu do celular, reflexo do metal nos selos (`--metal-x`), número dos passos |
| GSAP             | O 0 do fundo, abertura, parallax da foto, linha do processo, faixa de sistemas, bento da Experiência, números, logo, rodapé |
| Lenis            | Rolagem suave, no relógio do GSAP (`gsap.ticker`), com `ScrollTrigger.update` a cada rolagem        |
| Motion           | Fundo e bolinha do menu (`layoutId`), botão de contato e "Copiar e-mail" (`AnimatePresence`)        |
| View Transitions | Troca de tema: o tema novo abre num círculo a partir do botão                                       |

GSAP só por `@/lib/gsap` (o lint barra o pacote direto), sempre em `useGSAP` com `scope`.

## Tokens

A escala do transitions.dev, no `:root` do `globals.css`: `--duration-stagger` (40ms), `--duration-micro` (80),
`--duration-quick` (150), `--duration-fast` (250), `--duration-medium` (350), `--duration-slow` (400) e
`--duration-very-slow` (500). Curva padrão `--ease-smooth-out`. Fechar é mais rápido do que abrir (o menu entra em
`fast` e sai em `quick`). Hover que sobe: 1px no botão, 2px no card.

## Movimento reduzido

1. A mídia é lida só em `lib/reduced-motion.ts`; componentes usam `useReducedMotion()`.
2. O servidor renderiza o estado final: o número já é o valor, a linha do processo já está cheia, os passos acesos, a
   palavra do rodapé inteira. A animação parte do estado final e volta ao começo só no cliente, sem movimento reduzido.
3. Com movimento reduzido: sem Lenis (rolagem nativa), sem parallax, sem faixa correndo (vira lista estática), sem
   entrada do hero (a regra CSS fica dentro de `prefers-reduced-motion: no-preference`). O Motion segue o
   `MotionConfig reducedMotion="user"` do layout.

## Pausa

O que se move sozinho por mais de 5 segundos para quando a pessoa quer. A faixa de sistemas para com o ponteiro em
cima e com o foco num item (`hold`/`release`) e fora da tela (ScrollTrigger `onToggle`); com movimento reduzido, nem
corre. Não tem botão de pausa, por decisão do Yuri (09/12/2026). O metal do 0 ondula só enquanto recebe energia (a
abertura, a rolagem, o ponteiro) e para sozinho; fora da tela ou com a aba escondida, não desenha.

## O 0 do fundo

Um 0 só, o `MetallicPaint` dentro do `PageBackdrop` (fixo, em `-z-10`), atravessa a página nas telas largas. Nada de
segunda cópia enquanto ele viaja.

- **No hero**, ele copia a cada quadro (`gsap.ticker`) o lugar de `[data-zero-home]`, incluindo o FLIP da abertura.
  O hero não tem `isolate`: o fundo de pontos fica em `-z-30`, o brilho e a órbita em `-z-20`, o 0 em `-z-10` e as
  etiquetas em `z-30`. Durante a abertura (`[data-intro]`), o fundo sobe para `z-index: 61`. Quando o metal termina
  de se formar, o `MetallicPaint` avisa (`ZERO_REVEALED_EVENT`, em `lib/intro.ts`) e a abertura pousa a marca.
- **Saindo do hero** (`HERO_EXIT`), o progresso é suavizado no ticker e o 0 faz um arco: sobe, cresce e gira em 3D
  enquanto vai para o estado das soluções. Quando a seção seguinte começa, as trocas entre seções assumem.
- **Entre as seções**, cada uma tem um estado em `BACKDROP_STOPS` (posição, giro, escala e brilho). As posições são
  funções com `invalidateOnRefresh`, recalculadas em cada `refresh`.
- **No contato** (`BACKDROP_DIVE`), o 0 espera embaixo da foto do "Sobre", passa para a frente aos 27% da troca e
  atravessa até o lima com uma curva por eixo, meia volta e um crescimento que passa um pouco e volta (`back.out`).
- **No rodapé**, pousa na caixa `data-backdrop-landing` e sobe junto com ela.
- **No hover** (só mouse, só em cima do anel), inclina como um card 3D (`useZeroTilt`).
- **Abaixo de 1024px** (`useNarrowScreen`, onde as seções empilham e o texto ocupa a largura toda), o 0 não viaja:
  some do hero enquanto a órbita sai por cima e aparece parado na borda direita, metade para fora, menor e apagado, com
  o brilho lima do lado oposto (`NARROW_BACKDROP`). Fica ali, de fundo, por todas as seções, e some no fim do contato,
  antes do rodapé, que desenha o próprio metal (`FooterMark`). As duas trocas saem da posição da órbita e do fim do
  contato na tela a cada quadro, sem `ScrollTrigger`: nada fica velho quando a página muda de altura. Viajando entre
  as seções, o 0 cruzava o texto ou ficava cortado na borda.
- **Com movimento reduzido**, o 0 fica no lugar do hero, rolando com a página, e o rodapé desenha o seu.

Dois cuidados que valem para qualquer animação presa ao scroll:

- Tweens com `scrub` diferente que escrevem a mesma propriedade: num pulo de rolagem (link de âncora, recarregar no
  meio da página), vence a última escrita. O trecho que precisa vencer vai até o fim do seu intervalo (a opacidade do
  contato usa `expo.out` até o fim), ou o valor sai de uma conta sobre os dois gatilhos (o sumiço no celular usa o
  maior dos dois progressos). Quando o que precisa vencer é o `scrub: true` (o pouso no rodapé, colado na caixa), o
  `onScrubComplete` das seções escreve o pouso de novo quando o atraso delas acaba.
- Aba escondida não roda `requestAnimationFrame`, e o ScrollTrigger não atualiza. Confira essas animações num
  navegador visível ou headless.

## Parallax

- Na foto do "Sobre", `ParallaxGroup` + `data-parallax="6"` (deslocamento em %). A camada sobra na moldura
  (`-inset-y-[8%]` ou `[10%]`) e o deslocamento fica abaixo da sobra, para a borda nunca aparecer.

## Animação que termina no fim da página

O "R0 Soft" do rodapé (os contornos da marca, só no fio e depois preenchidos) usa `end: 'max'`: a palavra fica no pé
da página e nunca chega à altura de um `end` comum.
Animação presa ao scroll perto do fim da página confere se o fim é alcançável.
