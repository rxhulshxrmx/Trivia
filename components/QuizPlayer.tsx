'use client'
import { useState } from 'react'
import type { Quiz } from '@/types'
import { MotionSection } from './ui/motion-section'

type Answers = Record<string, number>

export function QuizPlayer({ quiz }: { quiz: Quiz }) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [submitted, setSubmitted] = useState(false)

  const question = quiz.questions[current]
  const isLast = current === quiz.questions.length - 1
  const selected = answers[question.id] ?? null

  function selectOption(index: number) {
    setAnswers(prev => ({ ...prev, [question.id]: index }))
  }

  function advance() {
    if (isLast) {
      setSubmitted(true)
    } else {
      setCurrent(c => c + 1)
    }
  }

  if (submitted) {
    const score = quiz.questions.filter(q => answers[q.id] === q.answer).length
    return (
      <MotionSection>
        <div className="mb-8">
          <p className="text-[11px] tracking-[0.08em] text-black/40 uppercase mb-2">results</p>
          <p className="text-[36px] font-semibold mb-1">{score} / {quiz.questions.length}</p>
          <p className="text-[13px] text-black/50">
            {score === quiz.questions.length ? 'Perfect score!' : `${quiz.questions.length - score} incorrect`}
          </p>
        </div>
        <div className="space-y-6">
          {quiz.questions.map((q, i) => {
            const userAnswer = answers[q.id] ?? null
            const correct = userAnswer === q.answer
            return (
              <div key={q.id} className="border-t border-black/10 pt-5">
                <p className="text-[11px] tracking-[0.08em] text-black/40 uppercase mb-2">Q{i + 1}</p>
                <p className="text-[14px] font-medium mb-3">{q.question}</p>
                <p className={`text-[13px] mb-1 ${correct ? 'text-black' : 'text-red-500'}`}>
                  Your answer: {userAnswer !== null ? q.options[userAnswer] : 'Not answered'}
                  {correct ? ' ✓' : ' ✗'}
                </p>
                {!correct && (
                  <p className="text-[13px] text-black/60 mb-2">Correct: {q.options[q.answer]}</p>
                )}
                <p className="text-[12px] text-black/50">{q.explanation}</p>
              </div>
            )
          })}
        </div>
      </MotionSection>
    )
  }

  return (
    <MotionSection key={current}>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-[11px] tracking-[0.08em] text-black/40 uppercase">Q{current + 1}</p>
          <p className="text-[11px] text-black/40">{current + 1} / {quiz.questions.length}</p>
        </div>
        <div className="h-[2px] bg-black/10 rounded-full">
          <div
            className="h-full bg-black rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <p className="text-[17px] font-medium leading-relaxed mb-6">{question.question}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => selectOption(i)}
            className={`text-left px-4 py-3 rounded-md text-[13px] border transition-colors ${
              selected === i
                ? 'bg-black text-white border-black'
                : 'border-black/15 hover:border-black/40'
            }`}
          >
            <span className={`mr-2 ${selected === i ? 'text-white/50' : 'text-black/40'}`}>
              {String.fromCharCode(65 + i)}.
            </span>
            {option}
          </button>
        ))}
      </div>

      <button
        onClick={advance}
        className="bg-black text-white text-[13px] font-medium px-6 py-3 rounded-md hover:bg-black/80 transition-colors"
      >
        {isLast ? 'See Results' : 'Next →'}
      </button>
    </MotionSection>
  )
}
