import { describe, expect, it } from 'vitest'
import { getNotifications } from './notifications'

describe('getNotifications', () => {
  it('returns frozen notification data', () => {
    const notifications = getNotifications()
    expect(notifications.items.length).toBeGreaterThan(0)
    expect(Object.isFrozen(notifications)).toBe(true)
  })
})