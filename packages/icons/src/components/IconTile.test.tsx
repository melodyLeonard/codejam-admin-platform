import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ICON_SIZES } from '../constants'
import { IconTile } from './IconTile'

describe('IconTile', () => {
  it('renders with default sm variant', () => {
    const { container } = render(
      <IconTile name="search" tint="#eee" ink="#111" />,
    )
    const tile = container.firstElementChild as HTMLElement
    expect(tile).toHaveStyle({ width: '44px', height: '44px' })
    expect(tile.querySelector('svg')).toBeInTheDocument()
  })

  it('renders md variant', () => {
    const { container } = render(
      <IconTile name="bell" tint="#eee" ink="#111" variant="md" />,
    )
    const tile = container.firstElementChild as HTMLElement
    expect(tile).toHaveStyle({ width: '72px', borderRadius: '999px' })
  })

  it('renders lg variant with custom icon size', () => {
    const { container } = render(
      <IconTile
        name="code"
        tint="#eee"
        ink="#111"
        variant="lg"
        iconSize={ICON_SIZES.xl}
      />,
    )
    const tile = container.firstElementChild as HTMLElement
    expect(tile).toHaveStyle({ width: '120px', height: '78px' })
    expect(tile.querySelector('svg')).toHaveAttribute('height', '24')
  })

  it('applies tint and ink styles', () => {
    render(<IconTile name="users" tint="#abc" ink="#def" />)
    const tile = screen.getByText((_, element) => element?.tagName === 'SPAN')
    expect(tile).toHaveStyle({ background: '#abc', color: '#def' })
  })
})