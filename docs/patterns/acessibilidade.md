# Acessibilidade

O `jsx-a11y` roda como erro no lint. Além dele:

## Navegação

- `SkipLink` é o primeiro Tab da página e leva ao `<main id="main-content" tabIndex={-1}>`.
- O menu do celular é o `<dialog>` nativo com `showModal`: prende o foco, fecha no Esc e deixa o resto inerte. O botão
  que abre tem `aria-haspopup="dialog"` e `aria-expanded`.
- Seção do menu ativa com `aria-current="location"`. O fundo e a bolinha que andam entre os links são `aria-hidden`.
- O botão de contato do canto abre uma lista de links (`aria-expanded`, `aria-controls`, o nome troca entre abrir e
  fechar). Fecha no Esc, devolvendo o foco ao botão, e com um clique fora.
- Toda seção tem `aria-labelledby` apontando para o próprio título.

## Leitor de tela

- Decorativo leva `aria-hidden`: o 0 do fundo, os desenhos dos cards (o que eles dizem já está no texto), o fundo de
  pontos, o número grande dos passos, a palavra gigante do rodapé, ícones ao lado de texto.
- Número animado: o que se vê (número e rótulo) fica `aria-hidden`, e uma frase inteira em `sr-only` diz o fato
  ("Mais de 10 sistemas em produção"). Nunca pedaço solto como "+" ou "mil".
- Link que abre em nova aba avisa em `sr-only` (`common.newTab`).
- A faixa de sistemas tem a segunda cópia `aria-hidden`; o leitor ouve a lista uma vez.
- "E-mail copiado" vai para uma região `role="status"`.

## Foco e toque

- Anel de foco visível em tudo (`:focus-visible` com `--ring`). No painel lima, o anel vira grafite.
- Alvo de toque de 44px no mínimo (botões `min-h-11`, links do rodapé `min-h-11`).
- Nome do botão de tema e o ícone trocam só por CSS (`dark:`), sem diferença entre servidor e cliente.

## Movimento

Ver [movimento.md](movimento.md): movimento reduzido respeitado em todo o site, e a faixa para com o ponteiro e o
foco.

## Contraste

O texto secundário (`muted-foreground`) passa de 4,5:1 nos dois temas. Lima só como fundo, com texto grafite por cima;
texto na cor do projeto usa `primary-ink`.
