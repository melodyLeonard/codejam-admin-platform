import { freezeObject } from '@codejam/fp'
import liveClassesJson from '../../../../data/studio/live-classes.json'
import type { LivePastItem, LiveUpcomingItem } from '../types/studio'

type LiveClassesJson = {
  readonly upcoming: readonly LiveUpcomingItem[]
  readonly past: readonly LivePastItem[]
}

const liveClasses = freezeObject(liveClassesJson as LiveClassesJson)

export const getStudioLiveClasses = (): LiveClassesJson => liveClasses