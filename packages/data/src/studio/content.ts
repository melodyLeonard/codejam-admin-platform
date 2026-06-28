import { freezeObject } from '@codejam/fp'
import contentJson from '../../../../data/studio/content.json'
import type { ContentItem } from '../types/studio'

type ContentJson = {
  readonly tabs: readonly string[]
  readonly items: readonly ContentItem[]
}

const content = freezeObject(contentJson as ContentJson)

export const getStudioContent = (): ContentJson => content