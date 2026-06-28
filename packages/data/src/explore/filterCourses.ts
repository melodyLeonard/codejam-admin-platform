import type { CourseItem } from '../types/explore'

export const filterCoursesByCategory = (
  courses: readonly CourseItem[],
  filter: string,
): readonly CourseItem[] =>
  filter === 'All'
    ? courses
    : courses.filter((course) => course.category === filter)

export const filterCoursesByQuery = (
  courses: readonly CourseItem[],
  query: string,
): readonly CourseItem[] => {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return courses
  return courses.filter((course) =>
    `${course.title} ${course.category} ${course.mentor}`
      .toLowerCase()
      .includes(normalized),
  )
}