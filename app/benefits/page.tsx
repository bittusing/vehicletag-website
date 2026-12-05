import Link from 'next/link'
import PageLayout from '@/components/PageLayout'

export const metadata = { title: 'Benefits' }

const b = [
  ['🔒', 'Your number stays private', 'The sticker carries only a QR code. Your phone number is never printed on it or shown on the page.'],
  ['🅿️', 'Wrong parking, solved calmly', 'Blocked in or someone needs you to move? They scan and message you — no honking, no notes under the wiper.'],
  ['💡', 'Lights left on', 'A guard or neighbour can let you know before the battery drains.'],
  ['🚨', 'One-tap emergency', 'The scan page has an Emergency button that dials 112 straight away.'],
  ['📲', 'No app for the scanner', 'Any phone camera opens the page. No download, no sign-up.'],
  ['♾️', 'Pay once, use for life', 'One-time payment. No subscription and no renewal.'],
]

export default function Benefits() {
  return (
    <PageLayout title="Why VEHICLETAG" description="One sticker. Privacy and convenience for your vehicle.">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{b.map(([i, t, d]) => <div key={t} className="rounded-2xl border border-slate-200 p-6"><div className="text-3xl">{i}</div><h3 className="mt-2 font-bold text-primary-900">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}</div>
        <div className="mt-10 text-center"><Link href="/buy" className="btn-accent">Get your VEHICLETAG →</Link></div>
      </div>
    </PageLayout>
  )
}
