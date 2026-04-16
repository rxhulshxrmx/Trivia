import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="max-w-[640px] mx-auto px-6 py-16">
      <p className="text-[11px] tracking-[0.08em] text-black/40 uppercase mb-3">404</p>
      <h1 className="text-[22px] font-medium mb-4">No content for this date</h1>
      <p className="text-[13px] text-black/50 mb-6">
        This quiz or crossword hasn't been published yet.
      </p>
      <Link href="/" className="text-[13px] underline underline-offset-2">
        ← Back to home
      </Link>
    </main>
  )
}
