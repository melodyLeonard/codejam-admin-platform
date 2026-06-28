import { gql } from '@apollo/client'

export const STUDIO_EARNINGS_QUERY = gql`
  query StudioEarnings {
    studioEarnings {
      summary {
        balance
        thisMonth
        monthDelta
        lifetime
        lifetimeMeta
      }
      monthBars {
        height
        color
      }
      transactions {
        label
        sub
        amount
        tone
      }
      payout {
        bank
        bankCode
        name
        accountNumber
        autoWithdraw
      }
    }
  }
`