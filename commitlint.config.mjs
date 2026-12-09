/**
 * Conventional Commits (feat, fix, chore, docs, refactor, test, perf, build, ci, style, revert), validado no hook
 * `commit-msg` (husky). Escopo em kebab-case: a área do site (`home`, `ui`, `seo`, `content`, `motion`, `deps`).
 * Ex.: `feat(home): seção de soluções com cards em destaque`. Mensagem em português.
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-case': [2, 'always', 'kebab-case'],
    'subject-case': [0],
    'header-max-length': [2, 'always', 200],
    'body-max-line-length': [2, 'always', 200],
    'footer-max-line-length': [2, 'always', 200],
  },
}
