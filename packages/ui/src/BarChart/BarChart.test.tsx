import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BarChart } from './BarChart'

const bars = [
  { height: '40%', color: '#111' },
  { height: '60%', color: '#222' },
]

describe('BarChart', () => {
  it('renders default chart bars', () => {
    const { container } = render(<BarChart bars={bars} />)
    const chartBars = container.querySelectorAll('[class*="bar"]')
    expect(chartBars.length).toBe(2)
    expect(chartBars[0]).toHaveStyle({ height: '40%', background: '#111' })
  })

  it('renders compact chart bars', () => {
    const { container } = render(<BarChart bars={bars} compact />)
    const chart = container.firstElementChild
    expect(chart?.className).toContain('Compact')
  })
})