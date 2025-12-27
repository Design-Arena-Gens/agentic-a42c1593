import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Email Automation System',
  description: 'Find and send automated emails by industry sector and country',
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
