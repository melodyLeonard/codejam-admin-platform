import { freezeObject } from '@codejam/fp'
import mentorAdaJson from '../../../../data/shell/mentor-ada.json'
import mentorAdaezeJson from '../../../../data/shell/mentor-adaeze.json'
import mentorBisiJson from '../../../../data/shell/mentor-bisi.json'
import mentorEmekaJson from '../../../../data/shell/mentor-emeka.json'
import mentorTundeJson from '../../../../data/shell/mentor-tunde.json'
import { getCourseById } from '../explore/courses'
import type { CourseItem } from '../types/explore'

export type MentorProfile = {
  readonly id: string
  readonly name: string
  readonly firstName: string
  readonly initials: string
  readonly role: string
  readonly rating: string
  readonly reviews: string
  readonly students: string
  readonly series: string
  readonly hours: string
  readonly bio: string
  readonly tint: string
  readonly ink: string
  readonly hourlyRate: string
  readonly bookDays: readonly string[]
  readonly bookSlots: readonly string[]
  readonly courseIds: readonly string[]
}

const mentors: Readonly<Record<string, MentorProfile>> = {
  tunde: freezeObject(mentorTundeJson as MentorProfile),
  ada: freezeObject(mentorAdaJson as MentorProfile),
  bisi: freezeObject(mentorBisiJson as MentorProfile),
  emeka: freezeObject(mentorEmekaJson as MentorProfile),
  adaeze: freezeObject(mentorAdaezeJson as MentorProfile),
}

export const getMentorProfile = (id: string): MentorProfile | undefined =>
  mentors[id]

export const getMentorCourses = (
  mentor: MentorProfile,
): readonly CourseItem[] =>
  mentor.courseIds
    .map((courseId) => getCourseById(courseId))
    .filter((course): course is CourseItem => course !== undefined)