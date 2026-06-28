import { gql } from '@apollo/client'

export const STUDIO_CONTENT_QUERY = gql`
  query StudioContent {
    studioContent {
      tabs
      items {
        title
        icon
        tint
        ink
        lessons
        students
        rating
        revenue
        status
        statusBg
        statusFg
      }
    }
  }
`