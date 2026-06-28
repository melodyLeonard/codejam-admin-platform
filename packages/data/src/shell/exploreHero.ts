import { freezeObject } from '@codejam/fp'
import exploreHeroJson from '../../../../data/shell/explore-hero.json'

export type ExploreHeroData = {
  readonly featured: {
    readonly eyebrow: string
    readonly title: string
    readonly description: string
    readonly primaryCta: string
    readonly secondaryCta: string
    readonly enrollPath: string
    readonly path: string
  }
  readonly liveNow: {
    readonly title: string
    readonly mentor: string
    readonly cta: string
    readonly path: string
  }
}

const exploreHero = freezeObject(exploreHeroJson as ExploreHeroData)

export const getExploreHero = (): ExploreHeroData => exploreHero