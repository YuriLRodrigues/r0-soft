import { defineConfig } from 'vitest/config'

/** Testes de lógica pura (`*.test.ts`): env, conteúdo, dados estruturados e cabeçalhos. Nada de componente React. */
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['node_modules/**', '.next/**', '.claude/**'],
  },
})
