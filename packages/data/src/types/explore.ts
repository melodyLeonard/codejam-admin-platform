import type { IconName } from '@codejam/icons'

export type CourseItem = {
  readonly id: string
  readonly title: string
  readonly mentor: string
  readonly lessons: number
  readonly duration: string
  readonly rating: string
  readonly reviews: string
  readonly price: string
  readonly category: string
  readonly icon: IconName
  readonly tint: string
  readonly ink: string
}

export type MentorItem = {
  readonly id: string
  readonly name: string
  readonly initials: string
  readonly role: string
  readonly rating: string
  readonly students: string
  readonly tint: string
  readonly ink: string
}

export type ExploreCoursesData = {
  readonly filters: readonly string[]
  readonly items: readonly CourseItem[]
}