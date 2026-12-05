import Link from 'next/link'
import { SITE } from '@/lib/site'

export default function FinalCTA() {
  return (
    <section className="bg-white py-20 text-center">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl font-extrabold text-primary-900 md:text-5xl">Protect your vehicle in 30 seconds.</h2>
        <p className="mt-4 text-slate-600">One sticker. Instant contact. Your number stays private.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/buy" className="btn-accent">Buy Physical Tag, ₹{SITE.prices.physical} →</Link>
          <Link href="/buy?productType=digital" className="btn-outline">Get Instant E-Tag, ₹{SITE.prices.digital}</Link>
        </div>
        <p className="mt-3 text-xs text-slate-500">Pay once · Use lifetime · No subscription</p>
      </div>
    </section>
  )
}
