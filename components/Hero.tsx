import Link from 'next/link'
import Image from 'next/image'
import { SITE } from '@/lib/site'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-accent-50 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <span className="inline-block rounded-full bg-primary-900 px-4 py-1 text-xs font-bold tracking-widest text-white">
            QR VEHICLE CONTACT STICKER
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-primary-900 md:text-6xl">
            Anyone can reach you.{' '}
            <span className="mt-2 inline-block bg-accent-500 px-3">Your number stays private.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600">
            Stick a {SITE.name} QR on your vehicle. If someone needs you — wrong parking, lights left on, an emergency — they scan it and
            message or call you. Your phone number is never printed on the sticker.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-primary-900">
            <span className="rounded-full bg-white px-3 py-1 shadow">📲 No app needed to scan</span>
            <span className="rounded-full bg-white px-3 py-1 shadow">🔔 SMS alert to you</span>
            <span className="rounded-full bg-white px-3 py-1 shadow">🚨 One-tap emergency call</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/buy" className="btn-accent">Buy {SITE.name} — ₹{SITE.prices.physical} →</Link>
            <Link href="/buy?productType=digital" className="btn-outline">Get Digital E-Tag — ₹{SITE.prices.digital} →</Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">Pay once · Use lifetime · No subscription</p>
        </div>
        <div className="relative">
          <Image src="/images/sticker-sample.png" alt={`${SITE.name} QR sticker`} width={1200} height={500}
                 className="w-full rounded-2xl shadow-2xl ring-4 ring-white" priority />
          <div className="mt-6 grid grid-cols-2 gap-2 text-center text-xs font-semibold text-primary-900 sm:grid-cols-4">
            {[['Unique QR', 'for every vehicle'], ['Any phone camera', 'to scan'], ['Number hidden', 'not on the sticker'], ['Pay once', 'lifetime use']].map(([a, b]) => (
              <div key={a} className="rounded-xl bg-white p-3 shadow"><div>{a}</div><div className="font-normal text-slate-500">{b}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="hazard h-3" />
    </section>
  )
}
