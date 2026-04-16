'use client'
import { useState, useRef } from 'react'
import type { Crossword, CrosswordClue } from '@/types'

type Direction = 'across' | 'down'

function findClueForCell(clues: CrosswordClue[], direction: Direction, row: number, col: number): CrosswordClue | null {
  for (const clue of clues) {
    if (direction === 'across') {
      if (clue.row === row && col >= clue.col && col < clue.col + clue.length) return clue
    } else {
      if (clue.col === col && row >= clue.row && row < clue.row + clue.length) return clue
    }
  }
  return null
}

function getWordCells(clue: CrosswordClue, direction: Direction): [number, number][] {
  return Array.from({ length: clue.length }, (_, i) =>
    direction === 'across'
      ? ([clue.row, clue.col + i] as [number, number])
      : ([clue.row + i, clue.col] as [number, number])
  )
}

function getNextCell(row: number, col: number, direction: Direction, crossword: Crossword): [number, number] | null {
  const list = direction === 'across' ? crossword.clues.across : crossword.clues.down
  const clue = findClueForCell(list, direction, row, col)
  if (!clue) return null
  const cells = getWordCells(clue, direction)
  const idx = cells.findIndex(([r, c]) => r === row && c === col)
  return cells[idx + 1] ?? null
}

function getPrevCell(row: number, col: number, direction: Direction, crossword: Crossword): [number, number] | null {
  const list = direction === 'across' ? crossword.clues.across : crossword.clues.down
  const clue = findClueForCell(list, direction, row, col)
  if (!clue) return null
  const cells = getWordCells(clue, direction)
  const idx = cells.findIndex(([r, c]) => r === row && c === col)
  return cells[idx - 1] ?? null
}

export function CrosswordGrid({ crossword }: { crossword: Crossword }) {
  const { grid, size, clues } = crossword

  const [userGrid, setUserGrid] = useState<string[][]>(() =>
    grid.map(row => row.map(cell => (cell === '#' ? '#' : '')))
  )
  const [activeCell, setActiveCell] = useState<[number, number] | null>(null)
  const [direction, setDirection] = useState<Direction>('across')
  const [checkMode, setCheckMode] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const activeClue = activeCell
    ? findClueForCell(
        direction === 'across' ? clues.across : clues.down,
        direction, activeCell[0], activeCell[1]
      )
    : null

  const activeCells = activeClue ? getWordCells(activeClue, direction) : []

  const cellNumbers: Record<string, number> = {}
  for (const clue of [...clues.across, ...clues.down]) {
    const key = `${clue.row},${clue.col}`
    if (!cellNumbers[key]) cellNumbers[key] = clue.number
  }

  function handleCellClick(row: number, col: number) {
    if (grid[row][col] === '#') return
    if (activeCell && activeCell[0] === row && activeCell[1] === col) {
      setDirection(d => (d === 'across' ? 'down' : 'across'))
    } else {
      setActiveCell([row, col])
    }
    inputRef.current?.focus()
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!activeCell) return
    const [row, col] = activeCell

    if (e.key === 'Backspace') {
      e.preventDefault()
      setCheckMode(false)
      if (userGrid[row][col] !== '') {
        setUserGrid(g => { const n = g.map(r => [...r]); n[row][col] = ''; return n })
      } else {
        const prev = getPrevCell(row, col, direction, crossword)
        if (prev) {
          setActiveCell(prev)
          setUserGrid(g => { const n = g.map(r => [...r]); n[prev[0]][prev[1]] = ''; return n })
        }
      }
      return
    }

    if (/^[a-zA-Z]$/.test(e.key)) {
      e.preventDefault()
      setCheckMode(false)
      setUserGrid(g => { const n = g.map(r => [...r]); n[row][col] = e.key.toUpperCase(); return n })
      const next = getNextCell(row, col, direction, crossword)
      if (next) setActiveCell(next)
    }
  }

  function handleReveal() {
    if (!activeClue) return
    setCheckMode(false)
    const cells = getWordCells(activeClue, direction)
    setUserGrid(g => {
      const n = g.map(r => [...r])
      for (const [r, c] of cells) n[r][c] = grid[r][c]
      return n
    })
  }

  const CELL = 'w-[38px] h-[38px] md:w-[44px] md:h-[44px]'

  return (
    <div className="md:flex md:gap-10">
      <input
        ref={inputRef}
        aria-label="crossword input"
        className="sr-only"
        onKeyDown={handleKeyDown}
        readOnly
        value=""
        onChange={() => {}}
      />

      <div className="mb-8 md:mb-0 shrink-0">
        <div
          className="inline-grid gap-[2px] mb-3"
          style={{ gridTemplateColumns: `repeat(${size.cols}, 1fr)` }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              if (cell === '#') {
                return <div key={`${r}-${c}`} className={`${CELL} bg-[#0f0f0f]`} />
              }
              const isActive = activeCell?.[0] === r && activeCell?.[1] === c
              const isHighlighted = activeCells.some(([ar, ac]) => ar === r && ac === c)
              const userLetter = userGrid[r][c]
              const isWrong = checkMode && userLetter !== '' && userLetter !== cell
              const cellNum = cellNumbers[`${r},${c}`]

              return (
                <button
                  key={`${r}-${c}`}
                  data-testid={`cell-${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  className={`${CELL} relative border text-[15px] md:text-[16px] font-medium flex items-center justify-center transition-colors ${
                    isWrong
                      ? 'bg-red-100 border-red-400'
                      : isActive
                      ? 'bg-black/20 border-black'
                      : isHighlighted
                      ? 'bg-black/[0.06] border-black/20'
                      : 'bg-white border-black/20'
                  }`}
                >
                  {cellNum != null && (
                    <span className="absolute top-[2px] left-[3px] text-[7px] text-black/40 leading-none select-none">
                      {cellNum}
                    </span>
                  )}
                  <span>{userLetter !== '#' ? userLetter : ''}</span>
                </button>
              )
            })
          )}
        </div>

        {activeClue && (
          <div className="bg-black/[0.04] rounded px-3 py-2 text-[12px] font-medium mb-4">
            {activeClue.number}-{direction === 'across' ? 'Across' : 'Down'}: {activeClue.clue}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={() => setCheckMode(true)}
            className="text-[12px] border border-black/15 px-4 py-2 rounded hover:border-black/40 transition-colors"
          >
            Check
          </button>
          <button
            onClick={handleReveal}
            className="text-[12px] border border-black/15 px-4 py-2 rounded hover:border-black/40 transition-colors"
          >
            Reveal word
          </button>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="mb-6">
          <p className="text-[10px] tracking-[0.1em] text-black/40 uppercase mb-3">Across</p>
          <div className="space-y-2">
            {clues.across.map(clue => (
              <button
                key={clue.number}
                onClick={() => { setActiveCell([clue.row, clue.col]); setDirection('across'); inputRef.current?.focus() }}
                className={`block w-full text-left text-[12px] transition-colors ${
                  activeClue?.number === clue.number && direction === 'across'
                    ? 'font-medium text-black'
                    : 'text-black/50 hover:text-black'
                }`}
              >
                {clue.number}. {clue.clue}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] tracking-[0.1em] text-black/40 uppercase mb-3">Down</p>
          <div className="space-y-2">
            {clues.down.map(clue => (
              <button
                key={clue.number}
                onClick={() => { setActiveCell([clue.row, clue.col]); setDirection('down'); inputRef.current?.focus() }}
                className={`block w-full text-left text-[12px] transition-colors ${
                  activeClue?.number === clue.number && direction === 'down'
                    ? 'font-medium text-black'
                    : 'text-black/50 hover:text-black'
                }`}
              >
                {clue.number}. {clue.clue}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
