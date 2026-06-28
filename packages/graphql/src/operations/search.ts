import { gql } from '@apollo/client'

export const SEARCH_QUERY = gql`
  query Search($query: String!) {
    search(query: $query) {
      query
      courses {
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
      mentors {
        id
        name
        role
        rating
        reviews
        tint
        ink
        courseIds
      }
    }
  }
`