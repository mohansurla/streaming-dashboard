import './globals.css'
import type { Metadata } from 'next'

export const metadata = {
  title: "Streaming Dashboard",
  description: "Movie streaming dashboard clone built with Next.js 14",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-900 text-white">
        <main className="pt-20">{children}</main>
      </body>
    </html>
  )
}