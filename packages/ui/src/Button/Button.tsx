import { cn } from '@codejam/fp'
import type { ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'accent' | 'ghost'

type ButtonProps = {
  readonly children: ReactNode
  readonly variant?: ButtonVariant
  readonly onClick?: () => void
  readonly type?: 'button' | 'submit'
  readonly disabled?: boolean
}

const variantClass: Readonly<Record<ButtonVariant, string | undefined>> = {
  primary: styles.primary,
  accent: styles.accent,
  ghost: styles.ghost,
}

export const Button = ({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) => (
  <button
    type={type}
    className={cn(styles.button, variantClass[variant])}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
)