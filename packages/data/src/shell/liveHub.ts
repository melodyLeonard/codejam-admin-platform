import { freezeObject } from '@codejam/fp'
import liveHubJson from '../../../../data/shell/live-hub.json'

export type LiveHubUpNextItem = {
  readonly day: string
  readonly date: string
  readonly title: string
  readonly mentor: string
  readonly time: string
  readonly registered: number
  readonly tint: string
}

export type LiveHubPastItem = {
  readonly title: string
  readonly mentor: string
  readonly meta: string
  readonly tint: string
  readonly ink: string
  readonly roomPath: string
}

export type LiveHubData = {
  readonly hero: {
    readonly title: string
    readonly mentor: string
    readonly viewers: number
    readonly roomPath: string
  }
  readonly upNext: readonly LiveHubUpNextItem[]
  readonly past: readonly LiveHubPastItem[]
}

const liveHub = freezeObject(liveHubJson as LiveHubData)

export const getLiveHub = (): LiveHubData => liveHub