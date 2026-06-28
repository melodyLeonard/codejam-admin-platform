import { freezeObject } from '@codejam/fp'
import mentorsJson from '../../../../data/explore/mentors.json'
import type { MentorItem } from '../types/explore'

type MentorsJson = {
  readonly items: readonly MentorItem[]
}

const mentors = freezeObject(mentorsJson as MentorsJson)

export const getExploreMentors = (): MentorsJson => mentors