import { gql } from '@apollo/client'

export const CREATE_SERIES_MUTATION = gql`
  mutation CreateSeries($input: CreateSeriesInput!) {
    createSeries(input: $input) {
      id
      title
      category
      level
      description
      pricingModel
      priceCents
      certificateEnabled
      status
    }
  }
`

export const PUBLISH_SERIES_MUTATION = gql`
  mutation PublishSeries($id: ID!) {
    publishSeries(id: $id) {
      id
      title
      status
    }
  }
`