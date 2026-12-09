# Tokens e estilo

## Paleta: grafite e lima

Os valores ficam no `:root` (claro) e no `.dark` (escuro, o padrão) do `app/globals.css`; o `@theme inline` os expõe
ao Tailwind (`bg-surface`, `text-muted-foreground`…). Personalizar é trocar valor de token, nunca pôr cor na tela.

| Token                         | Uso                                                                  |
| ----------------------------- | -------------------------------------------------------------------- |
| `background`, `surface`, `surface-2` | Fundo da página, dos cards e das áreas internas dos cards     |
| `foreground`, `muted-foreground`     | Texto principal e secundário                                  |
| `border`, `border-strong`            | Bordas finas (`color-mix` sobre o texto)                      |
| `primary` / `primary-foreground`     | O lima como fundo (botão, selo, destaque) e o texto sobre ele |
| `primary-ink`                        | Texto na cor do projeto: verde-escuro no claro, lima no escuro |
| `ring`                               | Anel de foco (no painel lima, vira grafite)                   |
| `glow`                               | Brilho e sombra do botão primário                             |
| `dot-base`, `dot-active`             | Pontos do fundo do hero (o DotGrid lê as variáveis)           |
| `glass`, `glass-edge`                | Corpo e reflexo de cima dos cards de vidro                    |
| `metal-core`, `metal-deep`, `metal-shine` | O metal do Ø: miolo verde-escuro, fundo dele e reflexo claro (iguais nos dois temas) |

Lima nunca é cor de texto sobre fundo claro: para isso existe o `primary-ink`. Violeta não entra.

## Tipografia

- Bricolage Grotesque nos títulos (`--font-display`), Geist no texto, Geist Mono nos rótulos, números e tags.
- Utilitários: `display-hero` (título do hero), `display-2xl`, `display-lg` (título de seção), `display-md`,
  `display-sm`, `eyebrow` (mono, caixa alta, espaçado) e `lead` (parágrafo de abertura).
- O eixo `opsz` da Bricolage fica em 40 a 48: em 96 as letras colam.
- Título em frase, com `text-wrap: balance`; parágrafo com `text-pretty`.

## Superfícies e forma

- Os cards das seções são de vidro (`spotlight`, pelo `SpotlightCard`): fundo `glass`, desfoque e a luz lima que
  segue o ponteiro. O Ø do fundo passa atrás deles, desfocado. `surface-card` (fundo `surface`, borda fina) fica
  para a moldura das telas (`AppFrame`). Raio: `--radius-card`; painel grande: `--radius-panel`.
- `surface-glass` é só fundo e desfoque; a borda fica com quem usa (o cabeçalho tem só a de baixo).
- O metal do Ø em miniatura: `metal-glass` nos selos de ícone (soluções, faixa, botão de contato), com o reflexo que
  corre no hover (`--metal-x`), e `metal-dot`, a bolinha que marca a seção no menu e o passo ativo do processo. O
  fundo do link do menu é opaco (`surface-2`), de canto pouco arredondado.
- `numeral-outline`: número grande só com o traço (os passos do processo), que acende em `primary-ink`.

- Desfoque: escreva sempre `-webkit-backdrop-filter` antes de `backdrop-filter`. Na ordem contrária, o Lightning CSS
  deixa só o prefixado e o Chrome perde o desfoque.
- Nada de `opacity` nos ancestrais de um card de vidro: o `backdrop-filter` para de desfocar o que está atrás.
- `grid-lines` e `grain` para textura de fundo, sempre atrás (`-z-10`) e `aria-hidden`.

## A marca

- A marca escrita é "r0/soft", em minúsculas, como um caminho de código: os contornos da Geist Mono (a fonte de código
  do site) em peso 600, com o espaçamento da própria fonte. As letras ficam na cor do texto e a barra em `primary-ink`
  (lima no escuro, verde-escuro no claro). O zero é o da fonte sem a barra de dentro, um 0 limpo: nada de zero
  cortado, que lembra o sinal de proibido. Nada de "r0/soft" solto em texto: a marca não depende da fonte carregar.
- O símbolo é "r0_": o começo do nome com o cursor em lima, como num terminal à espera do resto. Vai no favicon, no
  ícone do iPhone e na legenda da abertura.
- O metal do fundo (`PageBackdrop`) é o 0 sozinho, a mesma forma de "r0/soft".
- `R0Wordmark` e `R0Symbol` (`components/ui/r0-brand`) são sem estado; a cor vem do texto (`text-foreground`). A logo
  viva do topo, do menu e do rodapé é a `R0Logo` (`components/interface/r0-logo`), que desenha a barra
  (`data-brand-slash`, uma linha recortada nas pontas retas da fonte) ao abrir, no hover e a cada seção.
- Os contornos, o `app/icon.svg` e a máscara do metal (`public/brand/r0-mark.svg`) saem do
  `scripts/brand/outlines.py` (fontTools e skia-pathops). Para mudar peso, cor ou folga, mude o script e gere de
  novo; não edite os números à mão.

## Botões

Um par só: `primary` (lima) e `outline`, mais o `ghost` dos controles do topo. Sobre o painel lima, `inverse` e
`inverseOutline` (as mesmas formas com as cores trocadas). Link com cara de botão é o `ButtonLink`; ação na própria
página é o `Button`. Alvo mínimo de 44px (`min-h-11`).

## Largura e respiro

Toda seção usa o `Container` (`--container-max` e `--container-pad`) e o respiro vertical `--section-space`. Em grade
que contém algo largo (a faixa), a coluna é `grid-cols-1` (`minmax(0, 1fr)`), senão ela cresce até a largura do
conteúdo.
