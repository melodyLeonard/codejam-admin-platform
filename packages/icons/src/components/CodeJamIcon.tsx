import { ICON_STROKE } from '../constants'
import { resolveIcon } from '../registry'
import type { CodeJamIconProps } from '../types'

export const CodeJamIcon = ({
  name,
  size = 20,
  className,
  stroke = ICON_STROKE,
  color,
}: CodeJamIconProps) => {
  const IconComponent = resolveIcon(name)
  return (
    <IconComponent
      size={size}
      stroke={stroke}
      className={className}
      color={color}
      aria-hidden
    />
  )
}