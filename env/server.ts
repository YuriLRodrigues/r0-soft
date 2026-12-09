import 'server-only'

import { loadEnv } from './schema'

/** Variáveis validadas na subida. Lidas só no servidor; o que o client precisa desce por prop. */
export const env = loadEnv(process.env)
