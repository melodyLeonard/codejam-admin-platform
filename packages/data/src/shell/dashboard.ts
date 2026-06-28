import { freezeObject } from '@codejam/fp'
import type { IconName } from '@codejam/icons'
import dashboardJson from '../../../../data/shell/dashboard.json'

export type ContinueCard = {
  readonly id: string
  readonly title: string
  readonly icon: IconName
  readonly tint: string
  readonly ink: string
  readonly progress: string
  readonly subtitle: string
  readonly path: string
}

export type UpcomingSession = {
  readonly id: string
  readonly day: string
  readonly date: string
  readonly tint: string
  readonly title: string
  readonly time: string
  readonly cta: string
  readonly path: string
}

export type LearnerStat = {
  readonly value: string
  readonly label: string
  readonly color: string
}

export type DashboardData = {
  readonly greeting: string
  readonly streak: string
  readonly continueCards: readonly ContinueCard[]
  readonly upcoming: readonly UpcomingSession[]
  readonly stats: readonly LearnerStat[]
}

const dashboard = freezeObject(dashboardJson as DashboardData)

export const getDashboard = (): DashboardData => dashboard