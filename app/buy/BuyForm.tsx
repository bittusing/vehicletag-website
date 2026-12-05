'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { api, ApiError, CreateOrderResponse, inr, ProductsResponse, PublicOrder } from '@/lib/api'
import { loadRazorpay } from '@/lib/useRazorpay'
import { Alert, Field, SelectField } from '@/components/Field'
import { SITE, waLink } from '@/lib/site'

const FALLBACK: ProductsResponse = {
  currency: 'INR', paymentEnabled: true,
  products: [
    { type: 'physical', name: 'Physical Tag', price: SITE.prices.physical, shipping: 0 },
    { type: 'digital', name: 'Digital E-Tag', price: SITE.prices.digital, shipping: 0 },
  ],
}

export default function BuyForm() {
  const router = useRouter()
  const sp = useSearchParams()
  const [catalog, setCatalog] = useState<ProductsResponse>(FALLBACK)
  const [productType, setProductType] = useState<'physical' | 'digital'>(sp.get('productType') === 'digital' ? 'digital' : 'physical')
  const [ref, setRef] = useState((sp.get('ref') || '').toUpperCase())
  const [refInfo, setRefInfo] = useState<string>('')
  const [f, setF] = useState({ name: '', phone: '', email: '', vehicleNumber: '', vehicleType: ['car', 'bike', 'scooter', 'auto', 'truck', 'other'].includes(sp.get('vehicle') || '') ? (sp.get('vehicle') as string) : 'car', address: '', city: '', state: '', pincode: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => { api<ProductsResponse>('/shop/products').then(setCatalog).catch(() => {}) }, [])

  useEffect(() => {
    if (!ref || ref.length < 4) { setRefInfo(''); return }
    const t = setTimeout(() => {
      api<{ valid: boolean; partner?: string }>(`/shop/referral/${encodeURIComponent(ref)}`)
        .then((r) => setRefInfo(r.valid ? `Referred by ${r.partner}` : 'Referral code not found'))
        .catch(() => setRefInfo(''))
    }, 400)
    return () => clearTimeout(t)
  }, [ref])

  const product = useMemo(() => catalog.products.find((p) => p.type === productType) || FALLBACK.products[0], [catalog, productType])
  const total = product.price + product.shipping
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    setBusy(true)
    try {
      const order = await api<CreateOrderResponse>('/shop/orders', {
        method: 'POST',
        body: {
          productType,
          customer: { name: f.name, phone: f.phone, email: f.email || undefined },
          vehicle: { number: f.vehicleNumber, type: f.vehicleType },
          shipping: productType === 'physical' ? { address: f.address, city: f.city, state: f.state, pincode: f.pincode } : undefined,
          referralCode: ref || undefined,
        },
      })
      sessionStorage.setItem('vt_last_order', JSON.stringify({ orderNumber: order.orderNumber, phone: f.phone }))

      const finish = async (p: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
        await api<PublicOrder>('/shop/orders/verify', { method: 'POST', body: { orderNumber: order.orderNumber, ...p } })
        router.push(`/order/success?o=${order.orderNumber}`)
      }

      if (order.gateway.provider === 'mock') {
        // local development only
        await finish({ razorpay_order_id: order.gateway.gatewayOrderId, razorpay_payment_id: `pay_mock_${Date.now()}`, razorpay_signature: 'mock' })
        return
      }

      if (!(await loadRazorpay())) throw new ApiError('Could not load the payment window. Check your connection.', 0)
      const rzp = new (window as any).Razorpay({
        key: order.gateway.keyId,
        order_id: order.gateway.gatewayOrderId,
        amount: order.gateway.amount,
        currency: order.gateway.currency,
        name: SITE.name,
        description: product.name,
        prefill: { name: f.name, email: f.email, contact: f.phone },
        theme: { color: '#1b2f6b' },
        handler: (r: any) => finish(r).catch((e) => { setErr(e.message); setBusy(false) }),
        modal: { ondismiss: () => setBusy(false) },
      })
      rzp.on('payment.failed', (r: any) => { setErr(r?.error?.description || 'Payment failed. Please try again.'); setBusy(false) })
      rzp.open()
    } catch (e: any) {
      setErr(e.message || 'Something went wrong')
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_380px]">
      <form onSubmit={submit} className="space-y-6">
        <section className="rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-primary-900">1. Choose your tag</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {catalog.products.map((p) => (
              <button type="button" key={p.type} onClick={() => setProductType(p.type)}
                className={`rounded-xl border-2 p-4 text-left transition ${productType === p.type ? 'border-accent-500 bg-accent-50' : 'border-slate-200 hover:border-slate-300'}`}>
                <div className="flex items-center justify-between"><b className="text-primary-900">{p.name}</b><b>{inr(p.price)}</b></div>
                <p className="mt-1 text-xs text-slate-600">{p.type === 'physical' ? 'QR sticker delivered to your address · Delivery included' : 'Printable sticker · Download instantly after payment'}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-primary-900">2. Your details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" required value={f.name} onChange={set('name')} autoComplete="name" />
            <Field label="Mobile number" required value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="10-digit number" hint="Alerts go here. It is never shown to anyone who scans." />
            <Field label="Email (optional)" type="email" value={f.email} onChange={set('email')} autoComplete="email" />
            <div className="grid grid-cols-[1fr_130px] gap-3">
              <Field label="Vehicle number" required value={f.vehicleNumber} onChange={(e) => setF({ ...f, vehicleNumber: e.target.value.toUpperCase() })} placeholder="MH12 AB 1234" />
              <SelectField label="Type" value={f.vehicleType} onChange={set('vehicleType')}>
                {['car', 'bike', 'scooter', 'auto', 'truck', 'other'].map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}
              </SelectField>
            </div>
          </div>
        </section>

        {productType === 'physical' && (
          <section className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-primary-900">3. Delivery address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><Field label="Address" required value={f.address} onChange={set('address')} autoComplete="street-address" /></div>
              <Field label="City" required value={f.city} onChange={set('city')} />
              <Field label="State" required value={f.state} onChange={set('state')} />
              <Field label="Pincode" required value={f.pincode} onChange={set('pincode')} inputMode="numeric" maxLength={6} pattern="\d{6}" />
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-primary-900">Referral code <span className="text-sm font-normal text-slate-500">(optional)</span></h2>
          <div className="mt-3 max-w-xs"><Field label="Partner code" value={ref} onChange={(e) => setRef(e.target.value.toUpperCase())} placeholder="e.g. VTDEMO01" /></div>
          {refInfo && <p className={`mt-2 text-sm ${refInfo.startsWith('Referred') ? 'text-green-600' : 'text-slate-500'}`}>{refInfo}</p>}
        </section>

        {err && <Alert>{err}</Alert>}
        {!catalog.paymentEnabled && <Alert kind="info">Online payment is being set up. <a className="underline" href={waLink('I want to order VEHICLETAG')} target="_blank" rel="noreferrer">Order on WhatsApp</a> meanwhile.</Alert>}
      </form>

      <aside className="h-fit rounded-2xl bg-primary-900 p-6 text-white lg:sticky lg:top-24">
        <h3 className="text-lg font-bold">Order summary</h3>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt>{product.name}</dt><dd>{inr(product.price)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{product.shipping ? inr(product.shipping) : 'Free'}</dd></div>
          <div className="mt-3 flex justify-between border-t border-white/20 pt-3 text-lg font-extrabold"><dt>Total</dt><dd>{inr(total)}</dd></div>
        </dl>
        <button onClick={(e) => (e.currentTarget.closest('aside')?.previousElementSibling as HTMLFormElement)?.requestSubmit()} disabled={busy} className="btn-accent mt-6 w-full disabled:opacity-60">
          {busy ? 'Processing…' : `Pay ${inr(total)} securely`}
        </button>
        <ul className="mt-5 space-y-1 text-xs text-primary-200">
          <li>🔒 Secure payment via Razorpay (UPI, cards, netbanking)</li>
          <li>✓ One-time payment · No subscription</li>
          <li>✓ Your number is never printed on the sticker</li>
        </ul>
      </aside>
    </div>
  )
}
