import { gql } from '@apollo/client'

export const EXPLORE_COURSES_QUERY = gql`
  query ExploreCourses {
    exploreCourses {
      filters
      items {
        id
        title
        mentor
        lessons
        duration
        rating
        reviews
        price
        category
        icon
        tint
        ink
      }
    }
  }
`