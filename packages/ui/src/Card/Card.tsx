import { cn } from '@codejam/fp'
import type { ReactNode } from 'react'
import styles from './Card.module.css'

type CardProps = {
  readonly children: ReactNode
  readonly className?: string
}

export const Card = ({ children, className }: CardProps) => (
  <div className={cn(styles.card, className)}>{children}</div>
)