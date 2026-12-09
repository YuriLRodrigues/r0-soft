import type { SolutionId } from '@/content/locales/types'

import { SolutionArtCustom } from './solution-art-custom'
import { SolutionArtDashboards } from './solution-art-dashboards'
import { SolutionArtHosting } from './solution-art-hosting'
import { SolutionArtIntegrations } from './solution-art-integrations'
import { SolutionArtLanding } from './solution-art-landing'
import { SolutionArtScheduling } from './solution-art-scheduling'

/** A ilustração de cada card de solução: uma cena do negócio do cliente, desenhada em SVG com os tokens do tema. */
export const SOLUTION_ART: Record<SolutionId, (props: { className?: string }) => React.JSX.Element> = {
  landing: SolutionArtLanding,
  dashboards: SolutionArtDashboards,
  scheduling: SolutionArtScheduling,
  custom: SolutionArtCustom,
  integrations: SolutionArtIntegrations,
  hosting: SolutionArtHosting,
}
