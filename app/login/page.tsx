import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import { SITE } from '@/lib/site'

export const metadata = { title: 'Login — VEHICLETAG' }

export default function LoginPage() {
  return (
    <PageLayout title="Login" description="Choose how you use VEHICLETAG.">
      <div className="mx-auto grid max-w-3xl gap-5 px-4 md:grid-cols-2">
        <a href={SITE.appUrl} className="rounded-2xl border-2 border-slate-200 p-8 transition hover:border-accent-500">
          <div className="text-4xl">🚗</div>
          <h3 className="mt-3 text-xl font-bold text-primary-900">Vehicle owner</h3>
          <p className="mt-1 text-sm text-slate-600">Activate your tag, manage contacts and see alerts.</p>
          <span className="btn-accent mt-5">Open VEHICLETAG app →</span>
        </a>
        <Link href="/partner/login" className="rounded-2xl border-2 border-slate-200 p-8 transition hover:border-accent-500">
          <div className="text-4xl">🤝</div>
          <h3 className="mt-3 text-xl font-bold text-primary-900">Partner</h3>
          <p className="mt-1 text-sm text-slate-600">Referral link, orders, tag inventory and wallet.</p>
          <span className="btn-accent mt-5">Partner login →</span>
        </Link>
      </div>
    </PageLayout>
  )
}
