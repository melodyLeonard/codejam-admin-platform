import { describe, expect, it } from 'vitest'
import {
  BRAND_ICON,
  STUDIO_BRAND_ICON,
  studioNavIcons,
} from './navIcons'

describe('studio nav icons', () => {
  it('maps studio navigation keys to icons', () => {
    expect(studioNavIcons.overview).toBe('layout-dashboard')
    expect(studioNavIcons.content).toBe('folder')
    expect(studioNavIcons.live).toBe('broadcast')
    expect(studioNavIcons.recordings).toBe('player-play')
    expect(studioNavIcons.students).toBe('users')
    expect(studioNavIcons.earnings).toBe('cash')
  })

  it('exports brand icons', () => {
    expect(BRAND_ICON).toBe('code')
    expect(STUDIO_BRAND_ICON).toBe('code')
  })
})