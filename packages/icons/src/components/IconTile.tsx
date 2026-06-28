import type { CSSProperties } from 'react'
import { ICON_SIZES } from '../constants'
import type { IconTileProps } from '../types'
import { CodeJamIcon } from './CodeJamIcon'

type IconTileVariant = 'sm' | 'md' | 'lg'

type IconTileFullProps = IconTileProps & {
  readonly variant?: IconTileVariant
}

const tileSizes: Readonly<Record<IconTileVariant, CSSProperties>> = {
  sm: { width: 44, height: 44, borderRadius: 12 },
  md: { width: 72, height: 72, borderRadius: 999 },
  lg: { width: 120, height: 78, borderRadius: 11 },
}

const baseTileStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 'none',
}

export const IconTile = ({
  name,
  tint,
  ink,
  variant = 'sm',
  iconSize = ICON_SIZES.hero,
}: IconTileFullProps) => (
  <span
    style={{
      ...baseTileStyle,
      ...tileSizes[variant],
      background: tint,
      color: ink,
    }}
  >
    <CodeJamIcon name={name} size={iconSize} color={ink} />
  </span>
)