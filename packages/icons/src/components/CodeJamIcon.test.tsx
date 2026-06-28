import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CodeJamIcon } from './CodeJamIcon'

describe('CodeJamIcon', () => {
  it('renders a resolved icon with defaults', () => {
    const { container } = render(<CodeJamIcon name="search" />)
    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('applies custom size, stroke, className, and color', () => {
    const { container } = render(
      <CodeJamIcon
        name="bell"
        size={24}
        stroke={2}
        className="custom-icon"
        color="#ff0000"
      />,
    )
    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('custom-icon')
    expect(svg).toHaveAttribute('stroke', '#ff0000')
    expect(svg).toHaveAttribute('height', '24')
  })

  it('renders with a custom stroke value', () => {
    const { container } = render(<CodeJamIcon name="code" stroke={3} />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })
})