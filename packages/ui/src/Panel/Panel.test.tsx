import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Panel } from './Panel'

describe('Panel', () => {
  it('renders a title and children', () => {
    render(
      <Panel title="Overview">
        <p>Panel body</p>
      </Panel>,
    )
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument()
    expect(screen.getByText('Panel body')).toBeInTheDocument()
  })
})