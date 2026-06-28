import { freezeObject } from '@codejam/fp'
import profileJson from '../../../../data/shell/profile.json'

export type LearnerShortcut = {
  readonly labelKey: string
  readonly path: string
}

export type LearnerProfileStat = {
  readonly value: string
  readonly labelKey: string
}

export type LearnerProfile = {
  readonly initials: string
  readonly name: string
  readonly email: string
  readonly path: string
  readonly headlineKey: string
  readonly memberSince: string
  readonly goal: string
  readonly stats: readonly LearnerProfileStat[]
  readonly shortcuts: readonly LearnerShortcut[]
}

const profile = freezeObject(profileJson as LearnerProfile)

export const getLearnerProfile = (): LearnerProfile => profile