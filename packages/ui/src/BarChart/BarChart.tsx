import styles from './BarChart.module.css'

type BarChartItem = {
  readonly height: string
  readonly color: string
}

type BarChartProps = {
  readonly bars: readonly BarChartItem[]
  readonly compact?: boolean
}

export const BarChart = ({ bars, compact = false }: BarChartProps) => (
  <div className={compact ? styles.chartCompact : styles.chart}>
    {bars.map((bar, index) => (
      <div
        key={`bar-${String(index)}`}
        className={compact ? styles.barCompact : styles.bar}
        style={{ height: bar.height, background: bar.color }}
      />
    ))}
  </div>
)