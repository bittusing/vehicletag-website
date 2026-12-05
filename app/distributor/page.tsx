import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import PartnerApplyForm from '@/components/PartnerApplyForm'

export const metadata = { title: 'Wholesale Program', description: 'Buy VEHICLETAG tags in bulk and sell through your own channel.' }

export default function DistributorPage() {
  return (
    <PageLayout title="Wholesale Program" description="Buy in bulk, sell through any channel, keep the margin.">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Why wholesale?</h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {['Bulk pricing for resellers — terms shared when you are approved', 'Tags are assigned to your partner account', 'Sell through retail, online or corporate channels', 'Partner panel to track your tags, sales and wallet', 'Support from our team'].map((x) => (
                <li key={x} className="flex gap-2"><span className="font-bold text-green-600">✓</span>{x}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-600">Tell us your expected volume in the form and we will get back to you with pricing.</p>
            <p className="mt-6 text-sm text-slate-600">Prefer no inventory? Try the <Link href="/partner" className="font-bold text-primary-600 underline">Referral Program</Link>. Already a partner? <Link href="/partner/login" className="font-bold text-primary-600 underline">Log in</Link>.</p>
          </div>
          <PartnerApplyForm program="wholesale" />
        </div>
      </div>
    </PageLayout>
  )
}
