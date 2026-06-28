import { gql } from '@apollo/client'

export const PAYSTACK_BANKS_QUERY = gql`
  query PaystackBanks {
    paystackBanks {
      name
      code
      slug
    }
  }
`

export const RESOLVE_BANK_ACCOUNT_QUERY = gql`
  query ResolveBankAccount($accountNumber: String!, $bankCode: String!) {
    resolveBankAccount(accountNumber: $accountNumber, bankCode: $bankCode) {
      accountNumber
      accountName
      bankCode
    }
  }
`