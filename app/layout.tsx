import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'quiz — rahulsharma',
  description: 'Daily quizzes and crosswords by Rahul Sharma',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <div className="max-w-[640px] mx-auto px-6">
          <header className="flex items-center justify-between py-10 border-b border-black/10">
            <Link href="/" className="text-[15px] font-medium tracking-tight">
              quiz
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="text-[13px] text-black/40 hover:text-black transition-colors">
                home
              </Link>
              <Link href="/#archive" className="text-[13px] text-black/40 hover:text-black transition-colors">
                archive
              </Link>
            </nav>
          </header>
        </div>
        {children}
        <div className="max-w-[640px] mx-auto px-6">
          <footer className="py-10 border-t border-black/10 mt-20">
            <a
              href="https://rahulsharma.sh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-black/40 hover:text-black transition-colors"
            >
              rahulsharma.sh
            </a>
          </footer>
        </div>
      </body>
    </html>
  )
}
