import { gql } from '@apollo/client'

export const STUDIO_OVERVIEW_QUERY = gql`
  query StudioOverview {
    studioOverview {
      kpis {
        label
        value
        delta
        deltaColor
      }
      chartBars {
        height
        color
      }
      attentionItems {
        label
        tone
        href
      }
      topCourses {
        title
        revenue
        width
        color
        meta
      }
      funnel {
        label
        value
        width
      }
      traffic {
        label
        pct
        width
      }
      activity {
        icon
        color
        text
        time
      }
    }
  }
`