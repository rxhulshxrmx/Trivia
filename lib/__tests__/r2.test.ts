import { describe, it, expect, vi, beforeEach } from 'vitest'

const MOCK_BASE = 'https://r2.example.com'

beforeEach(() => {
  process.env.NEXT_PUBLIC_R2_BASE_URL = MOCK_BASE
  vi.resetAllMocks()
})

describe('fetchIndex', () => {
  it('returns parsed entries on 200', async () => {
    const data = [
      { date: '2026-04-16', quizTitle: 'Quiz #1', crosswordTitle: 'Crossword #1' },
    ]
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => data,
    } as Response)
    const { fetchIndex } = await import('../r2')
    const result = await fetchIndex()
    expect(result).toEqual(data)
    expect(fetch).toHaveBeenCalledWith(
      `${MOCK_BASE}/index.json`,
      expect.objectContaining({ next: { revalidate: 3600 } })
    )
  })

  it('returns empty array on non-200', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false } as Response)
    const { fetchIndex } = await import('../r2')
    expect(await fetchIndex()).toEqual([])
  })
})

describe('fetchQuiz', () => {
  it('returns quiz on 200', async () => {
    const quiz = { date: '2026-04-16', title: 'Quiz #1', questions: [] }
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => quiz,
    } as Response)
    const { fetchQuiz } = await import('../r2')
    const result = await fetchQuiz('2026-04-16')
    expect(result).toEqual(quiz)
    expect(fetch).toHaveBeenCalledWith(
      `${MOCK_BASE}/quizzes/2026-04-16.json`,
      expect.any(Object)
    )
  })

  it('returns null on 404', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false } as Response)
    const { fetchQuiz } = await import('../r2')
    expect(await fetchQuiz('2026-04-16')).toBeNull()
  })
})

describe('fetchCrossword', () => {
  it('returns crossword on 200', async () => {
    const crossword = {
      date: '2026-04-16', title: 'Crossword #1',
      size: { rows: 5, cols: 5 }, grid: [], clues: { across: [], down: [] },
    }
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => crossword,
    } as Response)
    const { fetchCrossword } = await import('../r2')
    expect(await fetchCrossword('2026-04-16')).toEqual(crossword)
    expect(fetch).toHaveBeenCalledWith(
      `${MOCK_BASE}/crosswords/2026-04-16.json`,
      expect.any(Object)
    )
  })

  it('returns null on 404', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false } as Response)
    const { fetchCrossword } = await import('../r2')
    expect(await fetchCrossword('2026-04-16')).toBeNull()
  })
})
