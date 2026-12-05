import type { Metadata } from 'next'
import './globals.css'
import CookieBanner from '@/components/CookieBanner'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vehicletag.in'),
  title: { default: 'VEHICLETAG — QR Vehicle Contact Sticker India', template: '%s | VEHICLETAG' },
  description: 'Stick a VEHICLETAG QR on your vehicle. Anyone who needs you scans it and messages or calls you — your phone number is never printed on the sticker.',
  openGraph: { title: 'VEHICLETAG — Anyone Can Reach You. Your Number Stays Private.', siteName: 'VEHICLETAG', type: 'website', locale: 'en_IN' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN">
      <body>{children}<CookieBanner /></body>
    </html>
  )
}

