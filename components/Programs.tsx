import Link from 'next/link'
import { SITE, waLink } from '@/lib/site'

const progs = [
  { tag: 'FOR SHOPS, DEALERS & GARAGES', title: 'Referral Partner Program', href: '/partner', cta: 'Become a Referral Partner →', foot: 'Apply in 2 minutes',
    d: 'Recommend VEHICLETAG to your customers. They buy on our secure checkout with your referral link or code — we handle payment, shipping and support.',
    items: ['Commission on every tag sold through your link or code', 'No inventory to hold', 'Partner panel: orders, tags and wallet', 'Withdraw your earnings from the wallet'] },
  { tag: 'FOR WHOLESALERS & BULK SELLERS', title: 'Wholesale Program', href: '/distributor', cta: 'Join Wholesale Program →', foot: 'Terms shared on approval',
    d: 'Buy tags in bulk and sell through your own channel — retail, online or corporate. Get your own partner panel to track tags and sales.',
    items: ['Bulk pricing for resellers', 'Tags assigned to your partner account', 'Sell through any channel', 'Track sales and earnings in your panel'] },
]

export default function Programs() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="eyebrow">Grow with {SITE.name}</p>
        <h2 className="section-title">Sell {SITE.name} and earn.</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">Join as a referral partner or wholesaler. Get a partner login, a referral link and a wallet for your commissions.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {progs.map((p) => (
            <div key={p.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 text-left shadow-sm">
              <p className="text-[11px] font-bold tracking-widest text-slate-400">{p.tag}</p>
              <h3 className="mt-2 text-2xl font-extrabold text-primary-900">{p.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{p.d}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                {p.items.map((i) => <li key={i} className="flex gap-2"><span className="font-bold text-green-600">✓</span>{i}</li>)}
              </ul>
              <Link href={p.href} className="btn-accent mt-6">{p.cta}</Link>
              <p className="mt-2 text-center text-xs text-slate-500">{p.foot}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-accent-50 p-6 text-left md:flex-row">
          <div><b className="text-primary-900">Not sure which program fits you?</b><p className="text-sm text-slate-600">Talk to us and we&apos;ll help you pick the right one.</p></div>
          <a href={waLink('I want to know about partner programs')} target="_blank" rel="noreferrer" className="btn-outline">Talk to us →</a>
        </div>
      </div>
    </section>
  )
}
