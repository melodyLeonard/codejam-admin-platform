import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { KpiCard } from './KpiCard'

describe('KpiCard', () => {
  it('renders label, value, and delta', () => {
    render(
      <KpiCard
        label="Revenue"
        value="₦120,000"
        delta="+12%"
        deltaColor="#00aa00"
      />,
    )
    expect(screen.getByText('Revenue')).toBeInTheDocument()
    expect(screen.getByText('₦120,000')).toBeInTheDocument()
    expect(screen.getByText('+12%')).toHaveStyle({ color: '#00aa00' })
  })
})