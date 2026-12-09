'use client'

import { useImageGuard } from './use-image-guard'

/** Liga a proteção das imagens na página inteira (`use-image-guard.ts`). Não desenha nada. */
export const ImageGuard = () => {
  useImageGuard()
  return null
}
