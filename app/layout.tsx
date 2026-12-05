import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VahanTag - Contact Vehicle Owner with Privacy',
  description: 'Allow people to contact you in case of any issue with your parked vehicle. Privacy and Security at its Best.',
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

