import { gql } from '@apollo/client'

export const RECORDING_EDITOR_QUERY = gql`
  query RecordingEditor($id: String!) {
    recordingEditor(id: $id) {
      id
      headerTitle
      title
      addTo
      videoUrl
      trimIn
      trimOut
      waveform
      chapters {
        id
        label
        position
      }
      visibilityOptions
      releaseOptions
      defaultVisibility
      defaultRelease
      autoCaptions
      status
    }
  }
`

export const SAVE_RECORDING_DRAFT_MUTATION = gql`
  mutation SaveRecordingDraft($input: SaveRecordingDraftInput!) {
    saveRecordingDraft(input: $input) {
      id
      title
      trimIn
      trimOut
      chapters {
        id
        label
        position
      }
      defaultVisibility
      defaultRelease
      autoCaptions
      status
    }
  }
`

export const RELEASE_RECORDING_MUTATION = gql`
  mutation ReleaseRecording($id: String!) {
    releaseRecording(id: $id) {
      id
      status
    }
  }
`