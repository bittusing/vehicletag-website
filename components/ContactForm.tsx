'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { Alert, Field } from './Field'
import { Errors, firstError, isEmail, isPhone } from '@/lib/validate'

export default function ContactForm({ source = 'contact', title = 'Send us a message' }: { source?: 'contact' | 'franchise'; title?: string }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    const v: Errors = {}
    if (f.name.trim().length < 2) v.name = 'Enter your name'
    if (f.phone && !isPhone(f.phone)) v.phone = 'Enter a valid 10-digit mobile number'
    if (f.email && !isEmail(f.email)) v.email = 'Enter a valid email address'
    if (!f.email && !f.phone) v.email = 'Add an email or a mobile number so we can reply'
    if (f.message.trim().length < 5) v.message = 'Write a short message'
    setErrors(v)
    if (Object.keys(v).length) return setErr(firstError(v))
    setBusy(true)
    try { await api('/enquiries', { method: 'POST', body: { source, ...f } }); setDone(true) }
    catch (e: any) { setErr(e.message) } finally { setBusy(false) }
  }

  if (done) return <div className="rounded-2xl bg-green-50 p-8 text-center"><div className="text-4xl">✅</div><h3 className="mt-2 text-xl font-bold text-green-800">Message sent</h3><p className="mt-1 text-sm text-green-700">Thanks! We will get back to you soon.</p></div>

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-primary-900">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" required value={f.name} onChange={set('name')} error={errors.name} />
        <Field label="Mobile number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" error={errors.phone} />
        <div className="sm:col-span-2"><Field label="Email" type="email" value={f.email} onChange={set('email')} error={errors.email} /></div>
        <div className="sm:col-span-2"><Field label="Subject" value={f.subject} onChange={set('subject')} /></div>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-slate-700">Message</span>
        <textarea value={f.message} onChange={set('message')} rows={5} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" />
        {errors.message && <span className="mt-1 block text-xs text-red-600">{errors.message}</span>}
      </label>
      {err && <Alert>{err}</Alert>}
      <button className="btn-accent w-full" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
    </form>
  )
}
