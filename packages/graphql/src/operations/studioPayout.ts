import { gql } from '@apollo/client'

export const UPDATE_STUDIO_PAYOUT_MUTATION = gql`
  mutation UpdateStudioPayout($input: UpdateStudioPayoutInput!) {
    updateStudioPayout(input: $input) {
      bank
      bankCode
      name
      accountNumber
      autoWithdraw
    }
  }
`