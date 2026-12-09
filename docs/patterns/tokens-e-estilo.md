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

Lima nunca é cor de texto sobre fundo claro: para isso existe o `primary-ink`. Violeta não entra.

## Tipografia

- Bricolage Grotesque nos títulos (`--font-display`), Geist no texto, Geist Mono nos rótulos, números e tags.
- Utilitários: `display-hero` (título do hero), `display-2xl`, `display-lg` (título de seção), `display-md`,
  `display-sm`, `eyebrow` (mono, caixa alta, espaçado) e `lead` (parágrafo de abertura).
- O eixo `opsz` da Bricolage fica em 40 a 48: em 96 as letras colam.
- Título em frase, com `text-wrap: balance`; parágrafo com `text-pretty`.

## Superfícies e forma

- Um card só: `surface-card` (fundo `surface`, borda fina, `--radius-card`). Painel grande: `--radius-panel`.
- `surface-glass` é só fundo e desfoque; a borda fica com quem usa (o cabeçalho tem só a de baixo).
- `spotlight`: a luz lima que segue o ponteiro nos cards de solução (o `SpotlightCard` escreve as variáveis).
- `grid-lines` e `grain` para textura de fundo, sempre atrás (`-z-10`) e `aria-hidden`.

## Botões

Um par só: `primary` (lima) e `outline`, mais o `ghost` dos controles do topo. Sobre o painel lima, `inverse` e
`inverseOutline` (as mesmas formas com as cores trocadas). Link com cara de botão é o `ButtonLink`; ação na própria
página é o `Button`. Alvo mínimo de 44px (`min-h-11`).

## Largura e respiro

Toda seção usa o `Container` (`--container-max` e `--container-pad`) e o respiro vertical `--section-space`. Em grade
que contém algo largo (a faixa), a coluna é `grid-cols-1` (`minmax(0, 1fr)`), senão ela cresce até a largura do
conteúdo.
