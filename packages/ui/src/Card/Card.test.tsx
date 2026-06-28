import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies an optional className', () => {
    const { container } = render(<Card className="extra">Card content</Card>)
    expect(container.firstChild).toHaveClass('extra')
  })
})