import Link from 'next/link'
import { fetchIndex } from '@/lib/r2'
import { MotionSection } from '@/components/ui/motion-section'
import type { IndexEntry } from '@/types'

function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

function formatDate(iso: string): string {
  const [, m, d] = iso.split('-')
  const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec']
  return `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}`
}

function TodayCard({ type, title, meta, href }: {
  type: string; title: string; meta: string; href: string
}) {
  return (
    <Link
      href={href}
      className="block border border-black/10 rounded-lg p-5 hover:border-black/30 transition-colors group"
    >
      <p className="text-[10px] tracking-[0.1em] text-black/40 uppercase mb-2">{type}</p>
      <p className="text-[16px] font-medium mb-2 group-hover:underline underline-offset-2">{title}</p>
      <p className="text-[12px] text-black/40">{meta}</p>
    </Link>
  )
}

function ArchiveRow({ entry }: { entry: IndexEntry }) {
  return (
    <div className="flex items-baseline gap-4 py-2 border-b border-black/5 last:border-0 flex-wrap">
      <span className="text-[12px] text-black/40 w-14 shrink-0">{formatDate(entry.date)}</span>
      <Link href={`/quiz/${entry.date}`} className="text-[12px] hover:underline underline-offset-2">
        {entry.quizTitle} →
      </Link>
      <Link href={`/crossword/${entry.date}`} className="text-[12px] hover:underline underline-offset-2">
        {entry.crosswordTitle} →
      </Link>
    </div>
  )
}

export default async function HomePage() {
  let entries: IndexEntry[] = []
  try {
    entries = await fetchIndex()
  } catch {
    // R2 not configured yet — show empty state
  }

  const today = todayIso()
  const todayEntry = entries.find(e => e.date === today) ?? null
  const archive = entries.filter(e => e.date !== today)

  return (
    <main className="max-w-[640px] mx-auto px-6 py-8">
      <MotionSection delay={0}>
        <p className="text-[11px] tracking-[0.08em] text-black/40 uppercase mb-5">
          today — {formatDate(today)}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {todayEntry ? (
            <>
              <TodayCard type="QUIZ" title={todayEntry.quizTitle} meta="5 questions · ~3 min" href={`/quiz/${today}`} />
              <TodayCard type="CROSSWORD" title={todayEntry.crosswordTitle} meta="~8 min" href={`/crossword/${today}`} />
            </>
          ) : (
            <p className="text-[13px] text-black/40 col-span-2">No quiz today yet — check back later.</p>
          )}
        </div>
      </MotionSection>

      {archive.length > 0 && (
        <MotionSection delay={0.15}>
          <div id="archive" className="border-t border-black/10 pt-8">
            <p className="text-[11px] tracking-[0.08em] text-black/40 uppercase mb-4">archive</p>
            {archive.map(entry => (
              <ArchiveRow key={entry.date} entry={entry} />
            ))}
          </div>
        </MotionSection>
      )}
    </main>
  )
}
