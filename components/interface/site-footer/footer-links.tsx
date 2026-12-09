import Link from 'next/link'

import { ArrowUpRight } from 'lucide-react'

export type FooterLink = {
  label: string
  href: string
  /** Rota do próprio site (vai pelo `Link` do Next). */
  route?: boolean
  /** Abre em outra aba, com a seta e o aviso para leitor de tela. */
  external?: boolean
}

type FooterLinksProps = {
  title: string
  links: FooterLink[]
  newTabLabel: string
  /** Vira um `<nav>` com o título como nome (a coluna das seções). */
  nav?: boolean
}

const linkClass =
  'group/link inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground'

/** Uma coluna do diretório do rodapé: o título em versalete e os links um embaixo do outro. */
export const FooterLinks = ({ title, links, newTabLabel, nav = false }: FooterLinksProps) => {
  const Wrapper = nav ? 'nav' : 'div'

  return (
    <Wrapper data-reveal="up" {...(nav && { 'aria-label': title })}>
      <h2 className="eyebrow text-muted-foreground">{title}</h2>
      <ul className="mt-3 grid">
        {links.map((link) => (
          <li key={link.href}>
            {link.route ? (
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ) : (
              <a
                href={link.href}
                className={linkClass}
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {link.label}
                {link.external && (
                  <>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-(--duration-fast) group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                    <span className="sr-only"> {newTabLabel}</span>
                  </>
                )}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Wrapper>
  )
}
