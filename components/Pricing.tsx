import Link from 'next/link'
import { SITE } from '@/lib/site'

const P = SITE.prices
const plans = [
  { badge: 'PHYSICAL TAG', price: P.physical, sub: 'Delivered to your address', cta: 'Buy Physical Tag →', href: '/buy',
    items: ['QR sticker for your vehicle', 'Linked to your vehicle number', 'Scanner can message or call you', 'SMS alert when someone scans', 'Delivery included', 'Lifetime use — no subscription'] },
  { badge: 'INSTANT DIGITAL E-TAG', price: P.digital, sub: 'Download right after payment', cta: 'Get Digital E-Tag →', href: '/buy?productType=digital',
    items: ['Printable sticker — download instantly', 'Works for cars, bikes and other vehicles', 'Linked to your vehicle number', 'Scanner can message or call you', 'SMS alert when someone scans', 'Lifetime use — no subscription'] },
]

export default function Pricing() {
  return (
    <section className="bg-primary-900 py-20 text-white" id="pricing">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <p className="eyebrow">Simple pricing</p>
        <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Two options. One-time payment.</h2>
        <p className="mx-auto mt-3 max-w-xl text-primary-200">Pay once and use it for as long as you own the vehicle. No subscription, no renewal.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {plans.map((p) => (
            <div key={p.badge} className="rounded-2xl border-2 border-accent-500 bg-primary-800 p-8 text-left">
              <span className="rounded bg-accent-500 px-3 py-1 text-xs font-bold text-primary-900">{p.badge}</span>
              <div className="mt-4 text-5xl font-extrabold">₹{p.price}</div>
              <p className="mt-1 text-sm text-primary-200">{p.sub}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {p.items.map((i) => (<li key={i} className="flex gap-2"><span className="text-accent-400">✔</span>{i}</li>))}
              </ul>
              <Link href={p.href} className="btn-accent mt-8 w-full">{p.cta}</Link>
              <p className="mt-3 text-center text-xs text-primary-300">Secure payment · UPI, cards, netbanking</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
