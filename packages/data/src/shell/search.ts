import { freezeObject } from '@codejam/fp'
import searchJson from '../../../../data/shell/search.json'

export type SearchFiltersData = {
  readonly types: readonly string[]
  readonly levels: readonly string[]
  readonly prices: readonly string[]
}

export type SearchPageData = {
  readonly defaultQuery: string
  readonly sortLabel: string
  readonly filters: SearchFiltersData
}

const search = freezeObject(searchJson as SearchPageData)

export const getSearchPage = (): SearchPageData => search