export type QuizQuestion = {
  id: string
  question: string
  options: string[]   // 4 choices
  answer: number      // 0-indexed position of correct option
  explanation: string
}

export type Quiz = {
  date: string        // YYYY-MM-DD
  title: string
  questions: QuizQuestion[]
}

export type CrosswordClue = {
  number: number
  row: number         // 0-indexed row of first cell
  col: number         // 0-indexed col of first cell
  length: number
  clue: string
}

export type Crossword = {
  date: string
  title: string
  size: { rows: number; cols: number }
  grid: string[][]   // '#' = black cell, uppercase letter = solution
  clues: {
    across: CrosswordClue[]
    down: CrosswordClue[]
  }
}

export type IndexEntry = {
  date: string        // YYYY-MM-DD
  quizTitle: string
  crosswordTitle: string
}
