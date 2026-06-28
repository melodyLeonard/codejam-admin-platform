import { freezeObject } from '@codejam/fp'
import coursesJson from '../../../../data/explore/courses.json'
import type { CourseItem, ExploreCoursesData } from '../types/explore'

const courses = freezeObject(coursesJson as ExploreCoursesData)

export const getExploreCourses = (): ExploreCoursesData => courses

export const getCourseById = (id: string): CourseItem | undefined =>
  courses.items.find((course) => course.id === id)