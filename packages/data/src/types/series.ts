import type { IconName } from '@codejam/icons'

export type SeriesLesson = {
  readonly title: string
  readonly duration: string
}

export type SeriesMaterial = {
  readonly icon: IconName
  readonly name: string
  readonly meta: string
}

export type SeriesReview = {
  readonly initials: string
  readonly tint: string
  readonly ink: string
  readonly name: string
  readonly stars: string
  readonly text: string
}

export type SeriesPerk = {
  readonly icon: IconName
  readonly text: string
}

export type SeriesNote = {
  readonly time: string
  readonly text: string
}

export type SeriesDetail = {
  readonly previewLabel: string
  readonly moduleOneLabel: string
  readonly moduleTwoLabel: string
  readonly moduleTwoNote: string
  readonly priceNote: string
  readonly mentorKey: string
  readonly videoUrl: string
  readonly lessons: readonly SeriesLesson[]
  readonly materials: readonly SeriesMaterial[]
  readonly reviews: readonly SeriesReview[]
  readonly perks: readonly SeriesPerk[]
  readonly notes: readonly SeriesNote[]
  readonly transcript: string
}