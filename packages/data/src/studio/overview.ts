import { freezeObject } from '@codejam/fp'
import overviewJson from '../../../../data/studio/overview.json'
import type {
  ActivityItem,
  AttentionItem,
  ChartBar,
  FunnelStep,
  StudioKpi,
  TopCourse,
  TrafficSource,
} from '../types/studio'

type OverviewJson = {
  readonly kpis: readonly StudioKpi[]
  readonly chartBars: readonly ChartBar[]
  readonly attentionItems: readonly AttentionItem[]
  readonly topCourses: readonly TopCourse[]
  readonly funnel: readonly FunnelStep[]
  readonly traffic: readonly TrafficSource[]
  readonly activity: readonly ActivityItem[]
}

const overview = freezeObject(overviewJson as OverviewJson)

export const getStudioOverview = (): OverviewJson => overview