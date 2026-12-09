'use client'

import type { ComponentType } from 'react'

import { ArrowUpRight, Mail, MessageCircle, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { LinkedinIcon, WhatsappIcon } from '@/components/ui/brand-icons'
import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'
import { cn } from '@/lib/utils'

import { useContactDock } from './use-contact-dock'

type ContactDockProps = {
  copy: Dictionary['contactDock']
  newTabLabel: string
  emailSubject: string
}

type DockAction = {
  id: string
  label: string
  hint: string
  href: string
  icon: ComponentType<{ className?: string }>
  external: boolean
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * O contato sempre à mão, no canto de baixo: um botão lima que abre WhatsApp (com a mensagem pronta), e-mail e
 * LinkedIn em pílulas de vidro, uma depois da outra. O botão e os selos são do metal do 0 (`metal-glass`): no hover, o
 * reflexo corre, o botão solta dois anéis e o balão inclina. Aparece depois da abertura do hero. O Motion respeita o movimento reduzido sozinho.
 */
export const ContactDock = ({ copy, newTabLabel, emailSubject }: ContactDockProps) => {
  const { open, ready, toggle, dockRef, buttonRef } = useContactDock()
  const { email, whatsapp } = siteConfig.contact

  const actions: DockAction[] = [
    {
      id: 'whatsapp',
      label: copy.whatsapp,
      hint: copy.whatsappHint,
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(copy.whatsappMessage)}`,
      icon: WhatsappIcon,
      external: true,
    },
    {
      id: 'email',
      label: copy.email,
      hint: email,
      href: `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`,
      icon: Mail,
      external: false,
    },
    {
      id: 'linkedin',
      label: copy.linkedin,
      hint: siteConfig.founder.name,
      href: siteConfig.links.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
  ]

  return (
    <AnimatePresence>
      {ready && (
        <motion.div
          ref={dockRef}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6"
        >
          <AnimatePresence>
            {open && (
              <motion.ul
                id="contact-dock-menu"
                aria-label={copy.title}
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
                  closed: { transition: { staggerChildren: 0.04 } },
                }}
                className="flex flex-col items-end gap-2"
              >
                {actions.map(({ id, label, hint, href, icon: Icon, external }) => (
                  <motion.li
                    key={id}
                    variants={{
                      open: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
                      closed: { opacity: 0, y: 14, scale: 0.92, filter: 'blur(4px)' },
                    }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <a
                      href={href}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="group/action flex min-h-14 items-center gap-3 rounded-full border border-border py-2 pr-5 pl-2 shadow-[0_20px_50px_-24px] shadow-black/50 surface-glass transition-[translate,border-color] duration-(--duration-fast) ease-smooth-out hover:-translate-x-1 hover:border-primary-ink/50"
                    >
                      <span className="grid size-10 place-items-center rounded-full metal-glass">
                        <Icon className="size-4.5 transition-transform duration-(--duration-medium) ease-smooth-out group-hover/action:-rotate-12" />
                      </span>
                      <span className="grid text-left leading-tight">
                        <span className="text-sm font-semibold">{label}</span>
                        <span className="text-xs text-muted-foreground">{hint}</span>
                      </span>
                      {external && (
                        <>
                          <ArrowUpRight
                            aria-hidden
                            className="size-3.5 text-muted-foreground transition-transform duration-(--duration-fast) group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5"
                          />
                          <span className="sr-only"> {newTabLabel}</span>
                        </>
                      )}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          <button
            ref={buttonRef}
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="contact-dock-menu"
            aria-label={open ? copy.close : copy.open}
            className={cn(
              'group/dock relative grid size-15 place-items-center rounded-full metal-glass transition-[scale,rotate,--metal-x] duration-(--duration-medium) ease-smooth-out hover:scale-105 active:scale-95',
              open && 'rotate-90',
            )}
          >
            <span aria-hidden className="dock-ring" />
            <span aria-hidden className="dock-ring [animation-delay:180ms]" />
            {open ? (
              <X aria-hidden className="size-6 -rotate-90" />
            ) : (
              <MessageCircle
                aria-hidden
                className="size-6 transition-transform duration-(--duration-medium) ease-smooth-out group-hover/dock:-rotate-12"
              />
            )}
            {!open && (
              <span
                aria-hidden
                className="absolute top-0.5 right-0.5 size-3.5 rounded-full border-2 border-background bg-primary"
              />
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
