import Link from 'next/link'
import Logo from './Logo'
import { SITE } from '@/lib/site'

const cols = [
  { title: 'Shop', links: [
    ['Buy VEHICLETAG', '/buy'], ['Car Tag', '/products/car-tag'], ['Bike Tag', '/products/bike-tag'],
    ['Digital E-Tag', '/buy?productType=digital'], ['Track Order', '/order/track'],
  ]},
  { title: 'Partners', links: [
    ['Referral Partner', '/partner'], ['Wholesale Program', '/distributor'], ['Partner Login', '/partner/login'],
  ]},
  { title: 'Resources', links: [
    ['How it works', '/demo'], ['User Guide', '/instruction-how-to'], ['Benefits', '/benefits'], ['About', '/about'], ['Contact', '/contact'],
  ]},
  { title: 'Legal', links: [
    ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Business Terms', '/business-terms'],
    ['Refund Policy', '/refund'], ['Shipping Policy', '/shipping'], ['DPDP Act Compliance', '/dpdpa'],
  ]},
]

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-slate-300">
      <div className="hazard h-2" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-5">
          <div>
            <Logo variant="light" height={36} />
            <p className="mt-4 text-sm">QR vehicle contact sticker for India.</p>
            <p className="mt-3 text-sm">{SITE.phoneDisplay}<br />{SITE.email}</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">{c.title}</h4>
              <ul className="space-y-2 text-sm">
                {c.links.map(([l, h]) => (
                  <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved. {SITE.name} is India&apos;s trusted QR vehicle contact sticker brand.
        </div>
      </div>
    </footer>
  )
}
