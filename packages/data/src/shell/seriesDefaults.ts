import type { SeriesDetail, SeriesPerk } from '../types/series'
import {
  sharedSeriesLessons,
  sharedSeriesMaterials,
  sharedSeriesNotes,
  sharedSeriesReviews,
  sharedSeriesTranscript,
  sharedVideoUrl,
} from './seriesShared'

const moduleLabels = (category: string) => ({
  moduleOneLabel: `MODULE 1 · ${category.toUpperCase()} BASICS`,
  moduleTwoLabel: 'MODULE 2 · GOING DEEPER',
  moduleTwoNote: 'unlocks after Module 1',
})

const sharedPerks = (lessonCount: number): readonly SeriesPerk[] => [
  { icon: 'player-play', text: `${String(lessonCount)} video lessons` },
  { icon: 'download', text: 'Downloadable materials' },
  { icon: 'certificate', text: 'Certificate on finish' },
  { icon: 'message-2', text: 'Q&A with mentor' },
]

type BuildSeriesDetailInput = {
  readonly category: string
  readonly lessonCount: number
  readonly mentorKey: string
}

export const buildSeriesDetail = ({
  category,
  lessonCount,
  mentorKey,
}: BuildSeriesDetailInput): SeriesDetail => ({
  previewLabel: 'Preview · 2:14',
  ...moduleLabels(category),
  priceNote: 'one-time · lifetime access',
  mentorKey,
  videoUrl: sharedVideoUrl,
  lessons: sharedSeriesLessons,
  materials: sharedSeriesMaterials,
  reviews: sharedSeriesReviews,
  perks: sharedPerks(lessonCount),
  notes: sharedSeriesNotes,
  transcript: sharedSeriesTranscript,
})