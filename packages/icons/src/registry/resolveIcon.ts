import type { TablerIcon } from '@tabler/icons-react'
import { iconRegistry, type IconName } from './map'

export const resolveIcon = (name: IconName): TablerIcon => iconRegistry[name]

export const isIconName = (value: string): value is IconName =>
  value in iconRegistry