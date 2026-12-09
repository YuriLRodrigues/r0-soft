import { CalendarCheck, ChartColumnBig, CloudUpload, MonitorSmartphone, PanelsTopLeft, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { SolutionId } from '@/content/locales/types'

/** Ordem dos cards na grade: o que mais se vende primeiro. O texto de cada um está em `solutions.items`. */
export const SOLUTION_ORDER: SolutionId[] = ['landing', 'dashboards', 'scheduling', 'custom', 'integrations', 'hosting']

export const SOLUTION_ICONS: Record<SolutionId, LucideIcon> = {
  landing: MonitorSmartphone,
  dashboards: ChartColumnBig,
  scheduling: CalendarCheck,
  custom: PanelsTopLeft,
  integrations: Workflow,
  hosting: CloudUpload,
}
