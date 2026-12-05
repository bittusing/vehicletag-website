import Link from 'next/link'
import PageLayout from '@/components/PageLayout'

export const metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <PageLayout title="About VEHICLETAG" description="A simple way for people to reach you — without your number on your windshield.">
      <div className="mx-auto max-w-3xl space-y-6 px-4 text-slate-700">
        <p>
          Cars and bikes get blocked in, lights get left on, windows get left open. Until now the options were a phone number taped to the
          dashboard, or nothing at all. VEHICLETAG gives every vehicle a unique QR sticker instead.
        </p>
        <p>
          Anyone who needs you scans the sticker with a normal phone camera, picks a reason, and messages or calls you. Your phone number is
          never printed on the sticker, and you get an SMS alert when someone reaches out.
        </p>
        <h2 className="pt-4 text-2xl font-extrabold text-primary-900">What we offer</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>Physical QR stickers for cars and bikes, delivered to your door</li>
          <li>Instant Digital E-Tags you can download and print</li>
          <li>A referral and wholesale program for shops, dealers and resellers</li>
        </ul>
        <div className="pt-4"><Link href="/buy" className="btn-accent">Get your VEHICLETAG →</Link></div>
      </div>
    </PageLayout>
  )
}
