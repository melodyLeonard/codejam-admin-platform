import { getExploreMentors } from '@codejam/data'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { MentorCard } from './MentorCard'

const mentor = getExploreMentors().items[0]!

describe('MentorCard', () => {
  it('renders mentor details', () => {
    render(<MentorCard mentor={mentor} />)
    expect(screen.getByText(mentor.name)).toBeInTheDocument()
    expect(screen.getByText(mentor.role)).toBeInTheDocument()
    expect(screen.getByText(mentor.initials)).toBeInTheDocument()
    expect(screen.getByText(new RegExp(mentor.rating))).toBeInTheDocument()
  })

  it('calls onOpen when clicked', async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<MentorCard mentor={mentor} onOpen={onOpen} />)
    await user.click(screen.getByRole('button'))
    expect(onOpen).toHaveBeenCalledOnce()
  })
})