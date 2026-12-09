import Image from 'next/image'

import { ParallaxGroup } from '@/components/interface/parallax-group'
import { siteConfig } from '@/config/site'

type AboutPhotoProps = {
  alt: string
  role: string
}

/** A foto do LinkedIn, numa moldura alta com parallax por dentro, e o nome com o cargo por cima. */
export const AboutPhoto = ({ alt, role }: AboutPhotoProps) => (
  <ParallaxGroup className="mx-auto w-full max-w-md lg:max-w-none">
    <figure className="relative aspect-[4/5] overflow-hidden rounded-(--radius-panel) border border-border bg-surface-2">
      <div data-parallax="6" className="absolute inset-x-0 -inset-y-[10%]">
        <Image
          src={siteConfig.founder.photo}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 460px, (min-width: 640px) 28rem, 92vw"
          className="object-cover object-[50%_30%]"
          draggable={false}
          quality={90}
        />
      </div>
      <figcaption className="absolute inset-x-4 bottom-4 grid gap-0.5 rounded-2xl border border-border px-5 py-4 surface-glass">
        <span className="font-display text-lg font-semibold tracking-tight">{siteConfig.founder.name}</span>
        <span className="text-sm text-muted-foreground">{role}</span>
      </figcaption>
    </figure>
  </ParallaxGroup>
)
