import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Junta classes do Tailwind, e a última vence quando duas brigam (`px-4` + `px-6` → `px-6`). */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
