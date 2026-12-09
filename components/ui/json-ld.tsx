/** Dados estruturados da página (schema.org), lidos pelo Google. Os objetos saem de `lib/json-ld.ts`. */
export const JsonLd = ({ data }: { data: object | object[] }) => (
  <script
    type="application/ld+json"
    // O JSON vem do nosso conteúdo; o `<` vira escape para nenhum texto fechar a tag.
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
)
