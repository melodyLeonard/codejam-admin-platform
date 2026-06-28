import { freezeObject } from '@codejam/fp'
import type { IconName } from '@codejam/icons'
import notificationsJson from '../../../../data/shell/notifications.json'

export type NotificationItem = {
  readonly id: string
  readonly title: string
  readonly meta: string
  readonly icon: IconName
  readonly tone: 'accent' | 'success' | 'learning'
  readonly unread: boolean
  readonly action?: string
  readonly actionPath?: string
}

type NotificationsJson = {
  readonly items: readonly NotificationItem[]
}

const notifications = freezeObject(notificationsJson as NotificationsJson)

export const getNotifications = (): NotificationsJson => notifications