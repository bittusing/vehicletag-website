import Link from 'next/link'
import Image from 'next/image'
import PageLayout from './PageLayout'
import { SITE } from '@/lib/site'

export default function ProductPage({ title, tagline, vehicle, points }: { title: string; tagline: string; vehicle: 'car' | 'bike'; points: [string, string][] }) {
  return (
    <PageLayout title={title} description={tagline}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <Image src="/images/sticker-sample.png" alt={`${title} sticker`} width={1200} height={500} className="w-full rounded-2xl shadow-xl ring-4 ring-accent-100" />
        <div>
          <div className="text-4xl font-extrabold text-primary-900">₹{SITE.prices.physical} <span className="text-base font-normal text-slate-500">one-time</span></div>
          <p className="mt-1 text-sm text-slate-500">Instant Digital E-Tag: ₹{SITE.prices.digital}</p>
          <ul className="mt-6 space-y-3">
            {points.map(([t, d]) => (
              <li key={t} className="flex gap-3"><span className="font-bold text-green-600">✓</span><span><b className="text-primary-900">{t}</b><br /><span className="text-sm text-slate-600">{d}</span></span></li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/buy?vehicle=${vehicle}`} className="btn-accent">Buy Now →</Link>
            <Link href="/instruction-how-to" className="btn-outline">How to use</Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
