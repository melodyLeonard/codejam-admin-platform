import { gql } from '@apollo/client'

export const STUDIO_STUDENTS_QUERY = gql`
  query StudioStudents {
    studioStudents {
      total
      tabs
      items {
        initials
        tint
        ink
        name
        course
        progress
        barColor
        lastActive
        lastColor
      }
    }
  }
`