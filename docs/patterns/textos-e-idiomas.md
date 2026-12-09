# Textos e idiomas

## Dicionário

Todo texto da tela mora em `content/locales/pt-br.ts`, no formato do tipo `Dictionary` (`content/locales/types.ts`).
Componente não tem frase solta: recebe a parte do dicionário por prop (`copy`). O que não é texto (links, e-mail,
números, capas) fica em `config/` e `content/`.

`getDictionary()` (em `lib/i18n.ts`) devolve o dicionário do idioma. Lacunas como `{years}` ou `{year}` são
preenchidas pelo `fill(texto, { years })`; lacuna sem valor fica à vista, para aparecer na revisão.

## Tom

- Frase com só a primeira letra maiúscula (fora nomes próprios). Título sem ponto, a não ser o do hero.
- Direto e concreto: o que o cliente ganha, com fato e número que se prova. Sem "soluções inovadoras" nem
  superlativo.
- Primeira pessoa do Yuri quando é ele falando ("Entendo o negócio…"), terceira quando é a empresa.
- Número só com fonte (currículo, LinkedIn). Cliente da agência não é citado pelo nome sem autorização.

## Abrir outro idioma

1. Crie `content/locales/en.ts` com `export const en: Dictionary = { … }`. O TypeScript acusa a chave que faltar.
2. Some o idioma em `LOCALES`, `DICTIONARIES` e `OG_LOCALES` (`lib/i18n.ts`).
3. Leve as rotas para `app/[locale]/` (com `generateStaticParams` a partir de `LOCALES`) e o `lang` do `<html>` para o
   idioma da rota.
4. Ponha `alternates.languages` no metadata e as versões no sitemap.
5. Rode `npm run test`: o teste do dicionário vale para todos os idiomas da lista.
