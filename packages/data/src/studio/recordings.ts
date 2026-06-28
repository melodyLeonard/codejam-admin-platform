import { freezeObject } from '@codejam/fp'
import recordingsJson from '../../../../data/studio/recordings.json'
import type { RecordingItem } from '../types/studio'

type RecordingsJson = {
  readonly tabs: readonly string[]
  readonly items: readonly RecordingItem[]
  readonly uploadHint: string
}

const recordings = freezeObject(recordingsJson as RecordingsJson)

export const getStudioRecordings = (): RecordingsJson => recordings