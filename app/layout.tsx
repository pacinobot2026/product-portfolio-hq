import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Product Portfolio HQ — Chad Nicely',
  description: 'All products, links, and automation status in one place.',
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
