'use client'

import Link from 'next/link'

import { ArrowUpRight, Menu, X } from 'lucide-react'

import { R0Logo } from '@/components/interface/r0-logo'
import { ThemeToggle } from '@/components/interface/theme-toggle'
import { Button } from '@/components/ui/button'
import { ButtonLink } from '@/components/ui/button-link'
import { SECTION_IDS, sectionHref, type SectionId } from '@/config/navigation'
import { unlockScroll } from '@/lib/scroll-lock'

import { useMobileMenu } from './use-mobile-menu'

type SiteHeaderMobileMenuProps = {
  labels: Record<SectionId, string>
  ariaLabel: string
  cta: string
  openLabel: string
  closeLabel: string
  themeLabels: { toDark: string; toLight: string }
}

/** Menu de tela cheia abaixo de 1024px: as seções em letra grande, o tema e o botão de contato. */
export const SiteHeaderMobileMenu = ({
  labels,
  ariaLabel,
  cta,
  openLabel,
  closeLabel,
  themeLabels,
}: SiteHeaderMobileMenuProps) => {
  const { dialogRef, isOpen, open, close, handleClose } = useMobileMenu()

  /** O link fecha o menu e libera a rolagem antes, para o Lenis rolar até a seção. */
  const followLink = () => {
    unlockScroll()
    close()
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="lg:hidden"
      >
        <Menu aria-hidden />
        <span className="sr-only">{openLabel}</span>
      </Button>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        aria-label={ariaLabel}
        className="m-0 h-dvh max-h-none w-full max-w-none sheet bg-background text-foreground"
      >
        <div className="flex h-full flex-col px-(--container-pad) pb-8">
          <div className="flex h-(--header-height) shrink-0 items-center justify-between">
            <R0Logo />
            <div className="flex items-center gap-1">
              <ThemeToggle labels={themeLabels} />
              <Button variant="ghost" size="icon" onClick={close}>
                <X aria-hidden />
                <span className="sr-only">{closeLabel}</span>
              </Button>
            </div>
          </div>

          <nav aria-label={ariaLabel} className="mt-6 flex-1" data-lenis-prevent>
            <ol className="grid gap-1">
              {SECTION_IDS.map((id, index) => (
                <li key={id}>
                  <Link
                    href={sectionHref(id)}
                    onClick={followLink}
                    className="group flex min-h-14 items-baseline gap-4 border-b border-border py-3"
                  >
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="display-md transition-colors duration-(--duration-fast) group-hover:text-primary-ink">
                      {labels[id]}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <ButtonLink href={sectionHref('contact')} onClick={followLink} size="lg" className="w-full">
            {cta}
            <ArrowUpRight aria-hidden />
          </ButtonLink>
        </div>
      </dialog>
    </>
  )
}
