'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { api, inr, PublicOrder } from '@/lib/api'
import { Alert } from '@/components/Field'
import { SITE } from '@/lib/site'

export default function SuccessView() {
  const sp = useSearchParams()
  const orderNumber = sp.get('o') || ''
  const [order, setOrder] = useState<PublicOrder | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    let phone = ''
    try { phone = JSON.parse(sessionStorage.getItem('vt_last_order') || '{}').phone || '' } catch {}
    if (!orderNumber || !phone) { setErr('Open this page right after payment, or use Track Order with your order number and phone.'); return }
    api<PublicOrder>(`/shop/orders/track?orderNumber=${encodeURIComponent(orderNumber)}&phone=${encodeURIComponent(phone)}`).then(setOrder).catch((e) => setErr(e.message))
  }, [orderNumber])

  if (err) return <div className="mx-auto max-w-xl px-4 py-10"><Alert>{err}</Alert><Link href="/order/track" className="btn-outline mt-4">Track an order</Link></div>
  if (!order) return <div className="p-16 text-center text-slate-500">Confirming your payment…</div>
  const paid = order.paymentStatus === 'paid'

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 text-center">
      <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl ${paid ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>{paid ? '✓' : '…'}</div>
      <h1 className="mt-4 text-3xl font-extrabold text-primary-900">{paid ? 'Payment successful!' : 'Payment pending'}</h1>
      <p className="mt-2 text-slate-600">Order <b>{order.orderNumber}</b> · {inr(order.amount)} · Vehicle {order.vehicleNumber}</p>

      {paid && order.productType === 'digital' && order.tag && (
        <div className="mt-8 rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-primary-900">Your Digital E-Tag</h2>
          <p className="mt-1 text-sm text-slate-600">Download, print on waterproof paper, and stick it on your vehicle.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={order.tag.stickerUrl || order.tag.qrUrl} alt="Your VEHICLETAG sticker" className="mx-auto mt-4 max-h-80 rounded-lg border" />
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href={order.tag.stickerUrl || order.tag.qrUrl} download target="_blank" rel="noreferrer" className="btn-accent">Download sticker</a>
            <a href={order.tag.qrUrl} target="_blank" rel="noreferrer" className="btn-outline">QR only</a>
          </div>
          <p className="mt-3 text-xs text-slate-500">Tag link: {order.tag.shortUrl}</p>
        </div>
      )}

      {paid && order.productType === 'physical' && (
        <div className="mt-8 rounded-2xl bg-accent-50 p-6 text-left">
          <h2 className="font-bold text-primary-900">What happens next</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700">
            <li>We prepare and dispatch your stickers (status: <b>{order.fulfilmentStatus}</b>).</li>
            <li>Use Track Order with your order number and mobile number to follow it.</li>
            <li>Stick it on your vehicle — it is already linked to your vehicle number and ready to use.</li>
          </ol>
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/order/track" className="btn-outline">Track order</Link>
        <Link href="/" className="btn-accent">Back to home</Link>
      </div>
      <p className="mt-6 text-xs text-slate-500">Need help? <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    </div>
  )
}
