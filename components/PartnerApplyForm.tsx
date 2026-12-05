'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { Alert, Field, SelectField } from './Field'

export default function PartnerApplyForm({ program }: { program: 'referral' | 'wholesale' }) {
  const [f, setF] = useState({ name: '', businessName: '', phone: '', email: '', city: '', state: '', businessType: '', expectedMonthlyVolume: '', message: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setBusy(true)
    try {
      await api('/partner/apply', { method: 'POST', body: { program, ...f } })
      setDone(true)
    } catch (e: any) { setErr(e.message) } finally { setBusy(false) }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-green-50 p-8 text-center">
        <div className="text-4xl">🎉</div>
        <h3 className="mt-2 text-xl font-bold text-green-800">Application received</h3>
        <p className="mt-1 text-sm text-green-700">Our team will review it and contact you within 1–2 working days. Once approved you will get partner panel login details.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-primary-900">{program === 'wholesale' ? 'Apply for the Wholesale Program' : 'Become a Referral Partner'}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" required value={f.name} onChange={set('name')} />
        <Field label="Business / shop name" value={f.businessName} onChange={set('businessName')} />
        <Field label="Mobile number" required value={f.phone} onChange={set('phone')} inputMode="tel" />
        <Field label="Email" type="email" required value={f.email} onChange={set('email')} />
        <Field label="City" value={f.city} onChange={set('city')} />
        <Field label="State" value={f.state} onChange={set('state')} />
        <SelectField label="Business type" value={f.businessType} onChange={set('businessType')}>
          <option value="">Select…</option>
          {['Car accessory shop', 'Dealership', 'Garage / service centre', 'Detailing studio', 'Online seller', 'Distributor', 'Individual', 'Other'].map((t) => <option key={t}>{t}</option>)}
        </SelectField>
        <SelectField label="Expected tags per month" value={f.expectedMonthlyVolume} onChange={set('expectedMonthlyVolume')}>
          <option value="">Select…</option>
          {['1–25', '26–100', '101–500', '500+'].map((t) => <option key={t}>{t}</option>)}
        </SelectField>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-slate-700">Anything else?</span>
        <textarea value={f.message} onChange={set('message')} rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" />
      </label>
      {err && <Alert>{err}</Alert>}
      <button className="btn-accent w-full" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</button>
    </form>
  )
}
