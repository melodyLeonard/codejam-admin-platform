import type { ReactNode } from 'react'
import styles from './Panel.module.css'

type PanelProps = {
  readonly title: string
  readonly children: ReactNode
}

export const Panel = ({ title, children }: PanelProps) => (
  <section className={styles.panel}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </section>
)