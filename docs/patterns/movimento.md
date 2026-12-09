# Movimento

Animação explica ou dá profundidade; não enfeita. O site tem uma entrada só (a do hero) e alguns momentos presos ao
scroll. Seção não ganha fade-in só por aparecer.

## Quem faz o quê

| Ferramenta    | Onde                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------- |
| CSS           | Entrada do hero (`data-enter` + `enterOrder(n)`), marca-texto do título, barras do painel, menu   |
| GSAP          | Parallax das telas do hero e das imagens, linha do processo, faixa de tecnologias, números, rodapé |
| Lenis         | Rolagem suave, no relógio do GSAP (`gsap.ticker`), com `ScrollTrigger.update` a cada rolagem      |
| Motion        | Troca de texto e ícone do botão "Copiar e-mail" (`AnimatePresence`)                              |
| View Transitions | Troca de tema: o tema novo abre num círculo a partir do botão                                  |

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

O que se move sozinho por mais de 5 segundos tem botão de pausa: hoje, a faixa de tecnologias. O botão troca o nome
("Pausar animação" e "Retomar animação"), e a faixa também para fora da tela (ScrollTrigger `onToggle`). O ponto do
aviso no hero pulsa só quatro vezes.

## Parallax

- Nas telas do hero, cada camada tem `data-depth` (`LAYER_DEPTH`): quanto maior, mais sobe no scroll e mais segue o
  mouse. O texto do hero nunca se move.
- Nas imagens, `ParallaxGroup` + `data-parallax="6"` (deslocamento em %). A camada sobra na moldura
  (`-inset-y-[8%]` ou `[10%]`) e o deslocamento fica abaixo da sobra, para a borda nunca aparecer.

## Animação que termina no fim da página

O "R0 Soft" do rodapé usa `end: 'max'`: a palavra fica no pé da página e nunca chega à altura de um `end` comum.
Animação presa ao scroll perto do fim da página confere se o fim é alcançável.
