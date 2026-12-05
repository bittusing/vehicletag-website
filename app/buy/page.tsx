import { Suspense } from 'react'
import PageLayout from '@/components/PageLayout'
import BuyForm from './BuyForm'

export const metadata = { title: 'Buy VEHICLETAG — QR vehicle contact sticker', description: 'Order your VEHICLETAG physical sticker or instant digital E-Tag. Pay once, use lifetime.' }

export default function BuyPage() {
  return (
    <PageLayout title="Get your VEHICLETAG" description="One tag per vehicle. Pay once · Use lifetime · No subscription.">
      <Suspense fallback={<div className="p-10 text-center text-slate-500">Loading…</div>}>
        <BuyForm />
      </Suspense>
    </PageLayout>
  )
}
