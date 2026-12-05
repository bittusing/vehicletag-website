'use client'

import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import { api, inr, PublicOrder } from '@/lib/api'
import { Alert, Field } from '@/components/Field'

const steps = ['awaiting-payment', 'processing', 'shipped', 'delivered']

export default function TrackPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [phone, setPhone] = useState('')
  const [order, setOrder] = useState<PublicOrder | null>(null)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function go(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setOrder(null)
    if (!orderNumber.trim()) return setErr('Enter your order number')
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr('Enter the valid 10-digit mobile number used for the order')
    setBusy(true)
    try { setOrder(await api<PublicOrder>(`/shop/orders/track?orderNumber=${encodeURIComponent(orderNumber.trim())}&phone=${encodeURIComponent(phone)}`)) }
    catch (e: any) { setErr(e.message) } finally { setBusy(false) }
  }

  return (
    <PageLayout title="Track your order" description="Enter your order number and the mobile number used while ordering.">
      <div className="mx-auto max-w-lg px-4">
        <form onSubmit={go} noValidate className="space-y-4 rounded-2xl border border-slate-200 p-6">
          <Field label="Order number" required value={orderNumber} onChange={(e) => setOrderNumber(e.target.value.toUpperCase())} placeholder="VT2612…" />
          <Field label="Mobile number" required value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" />
          <button className="btn-accent w-full" disabled={busy}>{busy ? 'Checking…' : 'Track'}</button>
        </form>
        {err && <div className="mt-4"><Alert>{err}</Alert></div>}
        {order && (
          <div className="mt-6 rounded-2xl bg-primary-50 p-6">
            <p className="text-sm text-slate-600">Order <b>{order.orderNumber}</b> · {inr(order.amount)} · {order.vehicleNumber}</p>
            <p className="mt-2 text-lg font-bold text-primary-900">Payment: {order.paymentStatus} · Status: {order.fulfilmentStatus}</p>
            {order.productType === 'physical' && (
              <div className="mt-4 flex items-center gap-2 text-xs">
                {steps.map((s, i) => (
                  <div key={s} className={`flex-1 rounded-full py-1 text-center ${steps.indexOf(order.fulfilmentStatus) >= i ? 'bg-accent-500 font-bold text-primary-900' : 'bg-white text-slate-400'}`}>{s.replace('awaiting-payment', 'ordered')}</div>
                ))}
              </div>
            )}
            {order.trackingNumber && <p className="mt-3 text-sm">Courier: <b>{order.courier || '—'}</b> · Tracking: <b>{order.trackingNumber}</b></p>}
            {order.tag && <a href={order.tag.stickerUrl || order.tag.qrUrl} target="_blank" rel="noreferrer" className="btn-accent mt-4">Download your E-Tag</a>}
          </div>
        )}
      </div>
    </PageLayout>
  )
}
