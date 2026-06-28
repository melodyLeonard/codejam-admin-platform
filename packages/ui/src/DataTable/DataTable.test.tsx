import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DataTable } from './DataTable'

type Row = {
  id: string
  name: string
  score: number
}

const rows: Row[] = [
  { id: '1', name: 'Ada', score: 95 },
  { id: '2', name: 'Tunde', score: 88 },
]

const columns = [
  { key: 'name' as const, label: 'Name' },
  { key: 'score' as const, label: 'Score' },
]

describe('DataTable', () => {
  it('renders column headers and row values', () => {
    render(<DataTable columns={columns} rows={rows} rowKey="id" />)
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Score')).toBeInTheDocument()
    expect(screen.getByText('Ada')).toBeInTheDocument()
    expect(screen.getByText('95')).toBeInTheDocument()
    expect(screen.getByText('Tunde')).toBeInTheDocument()
  })
})