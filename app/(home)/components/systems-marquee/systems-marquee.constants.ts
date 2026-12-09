import {
  CalendarCheck,
  ChartColumnIncreasing,
  FileText,
  Gift,
  Globe,
  Handshake,
  KeyRound,
  LayoutDashboard,
  type LucideIcon,
  MousePointerClick,
  Package,
  Receipt,
  ShoppingBag,
  Stethoscope,
  UserRound,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react'

import type { SystemId } from '@/content/locales/types'

/** Segundos para a faixa andar uma volta inteira, parada a rolagem. */
export const MARQUEE_BASE_SECONDS = 42

/** Quanto da velocidade do scroll (px/s) vira aceleração: maior, mais calma. */
export const MARQUEE_VELOCITY_DIVISOR = 600

/** Teto da aceleração (a faixa anda no máximo 1 + isto vezes mais rápido). */
export const MARQUEE_MAX_BOOST = 5

/** A ordem dos sistemas na faixa e o ícone de cada um (o nome fica no dicionário, em `systems.items`). */
export const SYSTEM_ORDER = [
  'site',
  'landing',
  'scheduling',
  'store',
  'menu',
  'dashboard',
  'stock',
  'finance',
  'crm',
  'quotes',
  'clientPortal',
  'members',
  'clinic',
  'billing',
  'loyalty',
  'reports',
] as const satisfies readonly SystemId[]

export const SYSTEM_ICONS: Record<SystemId, LucideIcon> = {
  site: Globe,
  landing: MousePointerClick,
  scheduling: CalendarCheck,
  store: ShoppingBag,
  menu: UtensilsCrossed,
  dashboard: LayoutDashboard,
  stock: Package,
  finance: Wallet,
  crm: Handshake,
  quotes: FileText,
  clientPortal: UserRound,
  members: KeyRound,
  clinic: Stethoscope,
  billing: Receipt,
  loyalty: Gift,
  reports: ChartColumnIncreasing,
}
