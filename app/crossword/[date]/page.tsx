import { notFound } from 'next/navigation'
import { fetchCrossword } from '@/lib/r2'
import { CrosswordGrid } from '@/components/CrosswordGrid'
import { MotionSection } from '@/components/ui/motion-section'

type Props = { params: Promise<{ date: string }> }

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default async function CrosswordPage({ params }: Props) {
  const { date } = await params
  const crossword = await fetchCrossword(date)
  if (!crossword) notFound()

  return (
    <main className="max-w-[640px] mx-auto px-6 py-8">
      <MotionSection delay={0}>
        <div className="mb-8 pb-6 border-b border-black/10">
          <h1 className="text-[22px] font-semibold mb-1">{crossword.title}</h1>
          <p className="text-[13px] text-black/40">{formatDate(date)}</p>
        </div>
      </MotionSection>
      <CrosswordGrid crossword={crossword} />
    </main>
  )
}
