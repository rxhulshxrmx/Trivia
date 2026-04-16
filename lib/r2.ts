import { cache } from 'react'
import type { Quiz, Crossword, IndexEntry } from '@/types'

function baseUrl(): string {
  const url = process.env.NEXT_PUBLIC_R2_BASE_URL
  if (!url) throw new Error('NEXT_PUBLIC_R2_BASE_URL is not set')
  return url
}

export const fetchIndex = cache(async (): Promise<IndexEntry[]> => {
  const res = await fetch(`${baseUrl()}/index.json`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) return []
  return res.json() as Promise<IndexEntry[]>
})

export const fetchQuiz = cache(async (date: string): Promise<Quiz | null> => {
  const res = await fetch(`${baseUrl()}/quizzes/${date}.json`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) return null
  return res.json() as Promise<Quiz>
})

export const fetchCrossword = cache(async (date: string): Promise<Crossword | null> => {
  const res = await fetch(`${baseUrl()}/crosswords/${date}.json`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) return null
  return res.json() as Promise<Crossword>
})
