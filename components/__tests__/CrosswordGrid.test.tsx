import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { CrosswordGrid } from '../CrosswordGrid'
import type { Crossword } from '@/types'

const mockCrossword: Crossword = {
  date: '2026-04-16',
  title: 'Test',
  size: { rows: 3, cols: 3 },
  grid: [
    ['A', 'B', 'C'],
    ['#', 'D', '#'],
    ['E', 'F', 'G'],
  ],
  clues: {
    across: [
      { number: 1, row: 0, col: 0, length: 3, clue: 'First row across' },
      { number: 3, row: 2, col: 0, length: 3, clue: 'Third row across' },
    ],
    down: [
      { number: 2, row: 0, col: 1, length: 3, clue: 'Middle column down' },
    ],
  },
}

describe('CrosswordGrid', () => {
  it('renders white cells as buttons with testids', () => {
    render(<CrosswordGrid crossword={mockCrossword} />)
    const cellButtons = screen.getAllByTestId(/^cell-/)
    expect(cellButtons).toHaveLength(7) // 9 total - 2 black cells
  })

  it('renders Check and Reveal word buttons', () => {
    render(<CrosswordGrid crossword={mockCrossword} />)
    expect(screen.getByRole('button', { name: 'Check' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reveal word' })).toBeInTheDocument()
  })

  it('shows active clue strip after clicking a cell', () => {
    render(<CrosswordGrid crossword={mockCrossword} />)
    fireEvent.click(screen.getByTestId('cell-0-0'))
    expect(screen.getByText(/1-Across: First row across/)).toBeInTheDocument()
  })

  it('renders across and down section labels', () => {
    render(<CrosswordGrid crossword={mockCrossword} />)
    expect(screen.getByText('Across')).toBeInTheDocument()
    expect(screen.getByText('Down')).toBeInTheDocument()
  })

  it('highlights active clue button as font-medium when cell is clicked', () => {
    render(<CrosswordGrid crossword={mockCrossword} />)
    fireEvent.click(screen.getByTestId('cell-0-0'))
    const clueBtn = screen.getByRole('button', { name: /1\. First row across/ })
    expect(clueBtn).toHaveClass('font-medium')
  })

  it('fills a cell on keyboard input', () => {
    render(<CrosswordGrid crossword={mockCrossword} />)
    fireEvent.click(screen.getByTestId('cell-0-0'))
    const input = screen.getByLabelText('crossword input')
    fireEvent.keyDown(input, { key: 'X' })
    expect(screen.getByTestId('cell-0-0')).toHaveTextContent('X')
  })
})
