import { gql } from '@apollo/client'

export const CREATE_PAYMENT_INTENT_MUTATION = gql`
  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
    createPaymentIntent(input: $input) {
      id
      reference
      amountCents
      currency
      authorizationUrl
      accessCode
    }
  }
`

export const CONFIRM_PAYMENT_MUTATION = gql`
  mutation ConfirmPayment($input: ConfirmPaymentInput!) {
    confirmPayment(input: $input) {
      id
      productType
      productId
      amountCents
      status
      createdAt
    }
  }
`

export const MY_PURCHASES_QUERY = gql`
  query MyPurchases {
    myPurchases {
      id
      productType
      productId
      amountCents
      status
      createdAt
    }
  }
`

export const MY_ENROLLMENTS_QUERY = gql`
  query MyEnrollments {
    myEnrollments {
      id
      productType
      productId
      status
      createdAt
    }
  }
`