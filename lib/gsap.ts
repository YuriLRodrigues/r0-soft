'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

/**
 * Registro único dos plugins do GSAP. Todo componente importa o `gsap` daqui, nunca direto do pacote (o lint barra).
 * Ver docs/patterns/movimento.md.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText, useGSAP }
