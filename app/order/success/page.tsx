import { Suspense } from 'react'
import PageLayout from '@/components/PageLayout'
import SuccessView from './SuccessView'

export const metadata = { title: 'Order confirmed — VEHICLETAG' }

export default function Page() {
  return (
    <PageLayout>
      <Suspense fallback={<div className="p-10 text-center text-slate-500">Loading…</div>}><SuccessView /></Suspense>
    </PageLayout>
  )
}
