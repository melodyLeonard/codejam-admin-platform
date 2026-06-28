import { freezeObject } from '@codejam/fp'
import seriesJson from '../../../../data/shell/series.json'
import { getCourseById } from '../explore/courses'
import type { SeriesDetail } from '../types/series'
import { buildSeriesDetail } from './seriesDefaults'
import { seriesMentorKey } from './seriesMentorKeys'

type SeriesJson = Readonly<Record<string, SeriesDetail>>

const series = freezeObject(seriesJson as SeriesJson)

const resolveSeriesDetail = (courseId: string): SeriesDetail | undefined => {
  const course = getCourseById(courseId)
  const mentorKey = seriesMentorKey(courseId)

  if (!course || !mentorKey) {
    return undefined
  }

  return buildSeriesDetail({
    category: course.category,
    lessonCount: course.lessons,
    mentorKey,
  })
}

export const getSeriesDetail = (courseId: string): SeriesDetail | undefined =>
  series[courseId] ?? resolveSeriesDetail(courseId)