import { freezeObject } from '@codejam/fp'
import type { IconName } from '@codejam/icons'
import bootcampJson from '../../../../data/shell/bootcamp.json'

export type BootcampMeta = {
  readonly icon: IconName
  readonly label: string
  readonly accent?: boolean
}

export type BootcampWeek = {
  readonly week: string
  readonly title: string
  readonly meta: string
  readonly tag: string
  readonly active: boolean
}

export type BootcampCurriculumModule = {
  readonly module: string
  readonly title: string
  readonly topics: readonly string[]
}

export type BootcampMentor = {
  readonly mentorKey: string
  readonly initials: string
  readonly name: string
  readonly role: string
  readonly tint: string
  readonly ink: string
}

export type BootcampProject = {
  readonly title: string
  readonly meta: string
  readonly tag: string
}

export type BootcampPerk = {
  readonly icon: IconName
  readonly label: string
}

export type BootcampData = {
  readonly id: string
  readonly eyebrow: string
  readonly title: string
  readonly meta: readonly BootcampMeta[]
  readonly price: string
  readonly installments: string
  readonly seatsFilled: number
  readonly seatsTotal: number
  readonly weeks: readonly BootcampWeek[]
  readonly curriculum: readonly BootcampCurriculumModule[]
  readonly mentors: readonly BootcampMentor[]
  readonly projects: readonly BootcampProject[]
  readonly perks: readonly BootcampPerk[]
}

const bootcamp = freezeObject(bootcampJson as BootcampData)

export const getBootcamp = (): BootcampData => bootcamp