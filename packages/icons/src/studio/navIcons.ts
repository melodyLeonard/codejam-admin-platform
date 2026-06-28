import type { IconName } from '../registry'

export type StudioNavKey =
  | 'overview'
  | 'content'
  | 'live'
  | 'recordings'
  | 'students'
  | 'earnings'

export const studioNavIcons: Readonly<Record<StudioNavKey, IconName>> = {
  overview: 'layout-dashboard',
  content: 'folder',
  live: 'broadcast',
  recordings: 'player-play',
  students: 'users',
  earnings: 'cash',
}

export const STUDIO_BRAND_ICON: IconName = 'code'
export const BRAND_ICON: IconName = 'code'