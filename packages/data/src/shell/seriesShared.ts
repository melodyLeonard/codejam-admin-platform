import type {
  SeriesLesson,
  SeriesMaterial,
  SeriesNote,
  SeriesReview,
} from '../types/series'

export const sharedSeriesLessons: readonly SeriesLesson[] = [
  { title: 'Variables & types', duration: '08:12' },
  { title: 'Functions & scope', duration: '14:40' },
  { title: 'Arrays & objects', duration: '12:05' },
  { title: 'The DOM, intro', duration: '18:22' },
  { title: 'Events & listeners', duration: '11:50' },
  { title: 'Async & promises', duration: '16:30' },
]

export const sharedSeriesMaterials: readonly SeriesMaterial[] = [
  { icon: 'file-type-pdf', name: 'Scope drills worksheet', meta: 'PDF · 420 KB' },
  { icon: 'file-code', name: 'Starter code repo', meta: 'ZIP · 1.2 MB' },
  { icon: 'presentation', name: 'Slides · Module 1', meta: 'PDF · 2.1 MB' },
]

export const sharedSeriesReviews: readonly SeriesReview[] = [
  {
    initials: 'NA',
    tint: '#dbe9fb',
    ink: '#054ea0',
    name: 'Ngozi A.',
    stars: '★★★★★',
    text: 'Clear explanations and practical projects from start to finish.',
  },
  {
    initials: 'EU',
    tint: '#d0e8d0',
    ink: '#27500a',
    name: 'Emeka U.',
    stars: '★★★★☆',
    text: 'Loved the projects. Wanted a little more on advanced topics.',
  },
]

export const sharedSeriesNotes: readonly SeriesNote[] = [
  { time: '04:20', text: 'let vs const — block scope' },
  { time: '09:55', text: 'closure keeps outer variable alive' },
]

export const sharedSeriesTranscript =
  'In this lesson we look at how scope works in JavaScript. Every function creates a new scope, and variables declared with let and const are block-scoped. Closures keep the outer variable alive even after the outer function returns…'

export const sharedVideoUrl =
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'