import type { IconName } from '@codejam/icons'

export type StudioKpi = {
  readonly label: string
  readonly value: string
  readonly delta: string
  readonly deltaColor: string
}

export type ChartBar = {
  readonly height: string
  readonly color: string
}

export type AttentionItem = {
  readonly label: string
  readonly tone: 'accent' | 'warning' | 'success'
  readonly href?: string
}

export type TrafficSource = {
  readonly label: string
  readonly pct: string
  readonly width: string
}

export type ActivityItem = {
  readonly icon: IconName
  readonly color: string
  readonly text: string
  readonly time: string
}

export type TopCourse = {
  readonly title: string
  readonly revenue: string
  readonly width: string
  readonly color: string
  readonly meta: string
}

export type FunnelStep = {
  readonly label: string
  readonly value: string
  readonly width: string
}

export type ContentItem = {
  readonly title: string
  readonly icon: IconName
  readonly tint: string
  readonly ink: string
  readonly lessons: string
  readonly students: string
  readonly rating: string
  readonly revenue: string
  readonly status: string
  readonly statusBg: string
  readonly statusFg: string
}

export type RecordingItem = {
  readonly id: string
  readonly title: string
  readonly meta: string
  readonly tint: string
  readonly ink: string
  readonly status: string
  readonly badgeBg: string
  readonly badgeFg: string
  readonly border: string
  readonly background: string
  readonly btnLabel: string
  readonly btnBg: string
  readonly btnFg: string
  readonly btnBorder: string
}

export type LiveUpcomingItem = {
  readonly day: string
  readonly date: string
  readonly title: string
  readonly time: string
  readonly tag: string
  readonly cta: string
  readonly ctaVariant: 'accent' | 'ghost'
}

export type LivePastItem = {
  readonly title: string
  readonly meta: string
  readonly status: string
  readonly statusBg: string
  readonly statusFg: string
  readonly cta: string
  readonly editorId?: string
}

export type EditorChapter = {
  readonly id: string
  readonly label: string
  readonly position: number
}

export type RecordingEditorConfig = {
  readonly id: string
  readonly headerTitle: string
  readonly title: string
  readonly addTo: string
  readonly videoUrl: string
  readonly trimIn: number
  readonly trimOut: number
  readonly waveform: readonly number[]
  readonly chapters: readonly EditorChapter[]
  readonly visibilityOptions: readonly string[]
  readonly releaseOptions: readonly string[]
  readonly defaultVisibility: string
  readonly defaultRelease: string
  readonly autoCaptions: boolean
}

export type StudentItem = {
  readonly initials: string
  readonly tint: string
  readonly ink: string
  readonly name: string
  readonly course: string
  readonly progress: string
  readonly barColor: string
  readonly lastActive: string
  readonly lastColor: string
}

export type EarningsSummary = {
  readonly balance: string
  readonly thisMonth: string
  readonly monthDelta: string
  readonly lifetime: string
  readonly lifetimeMeta: string
}

export type PayoutAccount = {
  readonly bank: string
  readonly bankCode: string
  readonly name: string
  readonly accountNumber: string
  readonly autoWithdraw: boolean
}

export type TransactionItem = {
  readonly label: string
  readonly sub: string
  readonly amount: string
  readonly tone: 'positive' | 'negative' | 'neutral'
}