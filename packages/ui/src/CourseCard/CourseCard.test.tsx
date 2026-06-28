import { getCourseById } from '@codejam/data'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CourseCard } from './CourseCard'

const paidCourse = getCourseById('js')!
const freeCourse = getCourseById('py')!

describe('CourseCard', () => {
  it('renders course details', () => {
    render(<CourseCard course={paidCourse} />)
    expect(screen.getByText('JavaScript Mastery')).toBeInTheDocument()
    expect(screen.getByText(/12 lessons/)).toBeInTheDocument()
    expect(screen.getByText('₦15,000')).toBeInTheDocument()
  })

  it('shows enrolled badge when enrolled', () => {
    render(<CourseCard course={paidCourse} enrolled />)
    expect(screen.getByText('Enrolled')).toBeInTheDocument()
  })

  it('hides enrolled badge by default', () => {
    render(<CourseCard course={paidCourse} />)
    expect(screen.queryByText('Enrolled')).not.toBeInTheDocument()
  })

  it('uses green color for free courses', () => {
    render(<CourseCard course={freeCourse} />)
    expect(screen.getByText('Free')).toHaveStyle({ color: 'var(--green-600)' })
  })

  it('calls onOpen when clicked', async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<CourseCard course={paidCourse} onOpen={onOpen} />)
    await user.click(screen.getByRole('button'))
    expect(onOpen).toHaveBeenCalledOnce()
  })
})