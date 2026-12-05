import Link from 'next/link'
import Image from 'next/image'
import PageLayout from '@/components/PageLayout'
import { SITE } from '@/lib/site'

export const metadata = { title: 'Shop' }

const products = [
  { name: 'Physical Tag', desc: 'QR sticker delivered to your address, linked to your vehicle number. Delivery included.', price: SITE.prices.physical, href: '/buy', cta: 'Buy now' },
  { name: 'Digital E-Tag', desc: 'Printable sticker you can download right after payment. Works for any vehicle.', price: SITE.prices.digital, href: '/buy?productType=digital', cta: 'Get instantly' },
]

export default function ShopPage() {
  return (
    <PageLayout title="Shop" description="One-time payment. No subscription.">
      <div className="mx-auto grid max-w-4xl gap-6 px-4 md:grid-cols-2">
        {products.map((p) => (
          <div key={p.name} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <Image src="/images/sticker-sample.png" alt={p.name} width={1200} height={500} className="h-44 w-full bg-slate-50 object-cover" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold text-primary-900">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{p.desc}</p>
              <div className="mt-4 flex items-end justify-between">
                <span className="text-3xl font-extrabold text-primary-900">₹{p.price}</span>
                <Link href={p.href} className="btn-accent !px-5 !py-2 text-sm">{p.cta}</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
