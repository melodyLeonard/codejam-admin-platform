import { freezeObject } from '@codejam/fp'
import editorJson from '../../../../data/studio/recording-editor.json'
import type { RecordingEditorConfig } from '../types/studio'

type EditorJson = Readonly<Record<string, RecordingEditorConfig>>

const editors = freezeObject(editorJson as EditorJson)

export const getRecordingEditor = (
  id: string,
): RecordingEditorConfig | undefined => editors[id]