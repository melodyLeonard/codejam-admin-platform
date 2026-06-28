import type { TablerIcon } from '@tabler/icons-react'
import type { ICON_SIZES } from './constants'
import type { IconName } from './registry'

export type IconComponent = TablerIcon

export type IconSize = (typeof ICON_SIZES)[keyof typeof ICON_SIZES]

export type CodeJamIconProps = {
  readonly name: IconName
  readonly size?: IconSize
  readonly className?: string
  readonly stroke?: number
  readonly color?: string
}

export type IconTileProps = {
  readonly name: IconName
  readonly tint: string
  readonly ink: string
  readonly size?: IconSize
  readonly iconSize?: IconSize
}