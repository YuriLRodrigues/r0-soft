'use client'

import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { Button } from '@/components/ui/button'

import { useCopyEmail } from './use-copy-email'

type CopyEmailButtonProps = {
  email: string
  label: string
  copiedLabel: string
}

/** Copia o e-mail. O texto e o ícone trocam com um fade curto (o Motion respeita o movimento reduzido sozinho). */
export const CopyEmailButton = ({ email, label, copiedLabel }: CopyEmailButtonProps) => {
  const { copied, copy } = useCopyEmail(email)

  return (
    <>
      <Button variant="inverseOutline" size="lg" onClick={() => void copy()} className="min-w-48">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={copied ? 'copied' : 'copy'}
            initial={{ opacity: 0, y: 6, filter: 'blur(2px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, filter: 'blur(2px)', transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2"
          >
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            {copied ? copiedLabel : label}
          </motion.span>
        </AnimatePresence>
      </Button>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </>
  )
}
