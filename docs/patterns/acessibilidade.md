# Acessibilidade

O `jsx-a11y` roda como erro no lint. Além dele:

## Navegação

- `SkipLink` é o primeiro Tab da página e leva ao `<main id="main-content" tabIndex={-1}>`.
- O menu do celular é o `<dialog>` nativo com `showModal`: prende o foco, fecha no Esc e deixa o resto inerte. O botão
  que abre tem `aria-haspopup="dialog"` e `aria-expanded`.
- Seção do menu ativa com `aria-current="location"`.
- Toda seção tem `aria-labelledby` apontando para o próprio título.

## Leitor de tela

- Decorativo leva `aria-hidden`: as telas de exemplo do hero (o que elas dizem já está no texto), o fundo de pontos, a
  palavra gigante do rodapé, ícones ao lado de texto.
- Número animado: o que se vê (número e rótulo) fica `aria-hidden`, e uma frase inteira em `sr-only` diz o fato
  ("Mais de 10 sistemas em produção"). Nunca pedaço solto como "+" ou "mil".
- Link que abre em nova aba avisa em `sr-only` (`common.newTab`).
- Card inteiro clicável: um link só, no nome do projeto, esticado pelo `after:`. O "Ver no GitHub" ao lado é visual.
- A faixa de tecnologias tem a segunda cópia `aria-hidden`; o leitor ouve a lista uma vez.
- "E-mail copiado" vai para uma região `role="status"`.

## Foco e toque

- Anel de foco visível em tudo (`:focus-visible` com `--ring`). No painel lima, o anel vira grafite.
- Alvo de toque de 44px no mínimo (botões `min-h-11`, links do rodapé `min-h-11`).
- Nome do botão de tema e o ícone trocam só por CSS (`dark:`), sem diferença entre servidor e cliente.

## Movimento

Ver [movimento.md](movimento.md): movimento reduzido respeitado em todo o site e pausa no que se move sozinho.

## Contraste

O texto secundário (`muted-foreground`) passa de 4,5:1 nos dois temas. Lima só como fundo, com texto grafite por cima;
texto na cor do projeto usa `primary-ink`.
