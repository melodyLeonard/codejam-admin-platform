import { describe, expect, it } from 'vitest'
import { getRecordingEditor } from './recordingEditor'

describe('getRecordingEditor', () => {
  it('returns editor config when the id exists', () => {
    const editor = getRecordingEditor('react-hooks-deep-dive')
    expect(editor?.title).toBe('React Hooks deep-dive')
  })

  it('returns undefined for unknown ids', () => {
    expect(getRecordingEditor('missing')).toBeUndefined()
  })
})