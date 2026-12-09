import type { ComponentType } from 'react'

import { FileText, Globe } from 'lucide-react'

import { GithubIcon, LinkedinIcon } from '@/components/ui/brand-icons'
import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'

type AboutLinkId = keyof Dictionary['about']['links']

/** Ícone do lucide ou de marca (`brand-icons.tsx`): os dois aceitam só o que a lista usa. */
type LinkIcon = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>

/** Links do "Saiba mais sobre mim", na ordem da lista. O rótulo de cada um está em `about.links`. */
export const ABOUT_LINKS: { id: AboutLinkId; href: string; icon: LinkIcon }[] = [
  { id: 'portfolio', href: siteConfig.links.portfolio, icon: Globe },
  { id: 'resume', href: siteConfig.links.resume, icon: FileText },
  { id: 'linkedin', href: siteConfig.links.linkedin, icon: LinkedinIcon },
  { id: 'github', href: siteConfig.links.github, icon: GithubIcon },
]
