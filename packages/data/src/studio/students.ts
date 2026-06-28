import { freezeObject } from '@codejam/fp'
import studentsJson from '../../../../data/studio/students.json'
import type { StudentItem } from '../types/studio'

type StudentsJson = {
  readonly total: string
  readonly tabs: readonly string[]
  readonly items: readonly StudentItem[]
}

const students = freezeObject(studentsJson as StudentsJson)

export const getStudioStudents = (): StudentsJson => students