import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { QuizPlayer } from '../QuizPlayer'
import type { Quiz } from '@/types'

const mockQuiz: Quiz = {
  date: '2026-04-16',
  title: 'Test Quiz',
  questions: [
    {
      id: 'q1',
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      answer: 1,
      explanation: '2 + 2 = 4.',
    },
    {
      id: 'q2',
      question: 'What color is the sky?',
      options: ['Red', 'Blue', 'Green', 'Yellow'],
      answer: 1,
      explanation: 'The sky appears blue due to Rayleigh scattering.',
    },
  ],
}

describe('QuizPlayer', () => {
  it('renders the first question', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    expect(screen.getByText('What is 2 + 2?')).toBeInTheDocument()
  })

  it('shows progress counter', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    expect(screen.getByText('1 / 2')).toBeInTheDocument()
  })

  it('applies selected style when option is clicked', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    const buttons = screen.getAllByRole('button').filter(b =>
      ['3','4','5','6'].some(opt => b.textContent?.includes(opt))
    )
    fireEvent.click(buttons[1]) // click "4" (index 1)
    expect(buttons[1]).toHaveClass('bg-black')
  })

  it('advances to next question on Next click', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    fireEvent.click(screen.getByText('Next →'))
    expect(screen.getByText('What color is the sky?')).toBeInTheDocument()
  })

  it('shows "See Results" on the last question', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    fireEvent.click(screen.getByText('Next →'))
    expect(screen.getByText('See Results')).toBeInTheDocument()
  })

  it('shows score on the results screen', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    // answer q1 correctly (B. 4 = index 1)
    const q1Buttons = screen.getAllByRole('button').filter(b => b.textContent?.includes('4'))
    fireEvent.click(q1Buttons[0])
    fireEvent.click(screen.getByText('Next →'))
    // answer q2 correctly (B. Blue = index 1)
    const q2Buttons = screen.getAllByRole('button').filter(b => b.textContent?.includes('Blue'))
    fireEvent.click(q2Buttons[0])
    fireEvent.click(screen.getByText('See Results'))
    expect(screen.getByText('2 / 2')).toBeInTheDocument()
  })

  it('shows explanation for wrong answers on results screen', () => {
    render(<QuizPlayer quiz={mockQuiz} />)
    // q1: pick wrong answer (A. 3 = index 0)
    const q1Buttons = screen.getAllByRole('button').filter(b => b.textContent?.includes('3'))
    fireEvent.click(q1Buttons[0])
    fireEvent.click(screen.getByText('Next →'))
    fireEvent.click(screen.getByText('See Results'))
    expect(screen.getByText(/2 \+ 2 = 4/)).toBeInTheDocument()
  })
})
