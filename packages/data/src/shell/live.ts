import { freezeObject } from '@codejam/fp'
import liveJson from '../../../../data/shell/live.json'

export type LiveChatMessage = {
  readonly id: string
  readonly who: string
  readonly color: string
  readonly text: string
}

export type LivePerson = {
  readonly id: string
  readonly name: string
  readonly role: string
  readonly initials: string
  readonly tint: string
  readonly ink: string
}

export type LiveSessionData = {
  readonly title: string
  readonly mentor: string
  readonly viewers: number
  readonly pinnedMessage: string
  readonly chat: readonly LiveChatMessage[]
  readonly qa: readonly LiveChatMessage[]
  readonly people: readonly LivePerson[]
}

const live = freezeObject(liveJson as LiveSessionData)

export const getLiveSession = (): LiveSessionData => live