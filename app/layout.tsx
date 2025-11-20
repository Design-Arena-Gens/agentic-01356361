import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GTA VI - Vice City Returns',
  description: 'Experience the next generation of Grand Theft Auto',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
