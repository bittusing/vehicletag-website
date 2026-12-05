import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import PartnerApplyForm from '@/components/PartnerApplyForm'

export const metadata = { title: 'Referral Partner Program', description: 'Earn commission on every VEHICLETAG sold through your referral link or code. Get your own partner panel.' }

const perks = [
  ['💰', 'Commission on every sale', 'Earn a commission on each tag sold through your link or code. Your rate is set when you are approved.'],
  ['🧾', 'Your own partner panel', 'See orders, tags assigned to you, commission and wallet in one place.'],
  ['🚫', 'No inventory', 'Customers pay on our checkout. You do not need to hold stock.'],
  ['🚚', 'We handle fulfilment', 'Payments, shipping and customer support are taken care of.'],
  ['🎯', 'Referral link + code', 'Share a link or a code — the sale is credited to you automatically.'],
  ['🏧', 'Withdraw earnings', 'Request a withdrawal from your wallet whenever you have a balance.'],
]

export default function PartnerPage() {
  return (
    <PageLayout title="Referral Partner Program" description="For shops, dealers, garages and creators. You refer — we handle the rest.">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map(([i, t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6"><div className="text-3xl">{i}</div><h3 className="mt-2 font-bold text-primary-900">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>
          ))}
        </div>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">How it works</h2>
            <ol className="mt-6 space-y-5">
              {['Apply — takes 2 minutes.', 'We review and approve. You receive your partner login and referral code.', 'Share your link or code. Customers pay on our secure checkout.', 'Your commission is credited to your wallet. Request a withdrawal anytime.'].map((s, i) => (
                <li key={s} className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500 font-extrabold text-primary-900">{i + 1}</span><span className="pt-1 text-slate-700">{s}</span></li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-slate-600">Already a partner? <Link href="/partner/login" className="font-bold text-primary-600 underline">Log in to your panel →</Link></p>
            <p className="mt-2 text-sm text-slate-600">Buying in bulk? See the <Link href="/distributor" className="font-bold text-primary-600 underline">Wholesale Program</Link>.</p>
          </div>
          <PartnerApplyForm program="referral" />
        </div>
      </div>
    </PageLayout>
  )
}
