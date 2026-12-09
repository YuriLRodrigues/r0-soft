'use client'

import { ArrowLeft, RotateCcw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ButtonLink } from '@/components/ui/button-link'
import { StatusScreen } from '@/components/ui/status-screen'
import { getDictionary } from '@/lib/i18n'

type ErrorPageProps = {
  /** O que foi lançado. Do servidor chega um `Error` com `digest`; do cliente, qualquer valor (Next 16.2+). */
  error: unknown
  /** Busca e monta o trecho de novo (o `reset` só limpa o erro, sem buscar). */
  retry: () => void
}

const copy = getDictionary().error

const digestOf = (error: unknown) =>
  error instanceof Error && 'digest' in error && typeof error.digest === 'string' ? error.digest : undefined

/** Erro ao montar a página: tentar de novo ou voltar ao início. O `digest` é o código que acha o erro no log. */
const ErrorPage = ({ error, retry }: ErrorPageProps) => {
  const digest = digestOf(error)

  return (
    <StatusScreen
      eyebrow={copy.eyebrow}
      title={copy.title}
      description={copy.description}
      actions={
        <>
          <Button size="lg" onClick={() => retry()}>
            <RotateCcw aria-hidden />
            {copy.retry}
          </Button>
          <ButtonLink href="/" size="lg" variant="outline">
            <ArrowLeft aria-hidden />
            {copy.home}
          </ButtonLink>
        </>
      }
      footnote={digest && `${copy.code}: ${digest}`}
    />
  )
}

export default ErrorPage
