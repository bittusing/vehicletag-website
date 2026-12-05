'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import PageLayout from '@/components/PageLayout'
import { Alert, Field } from '@/components/Field'
import { getSession, partnerLogin } from '@/lib/partnerAuth'

export default function PartnerLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => { if (getSession()) router.replace('/partner/dashboard') }, [router])

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setBusy(true)
    try { await partnerLogin(email.trim(), password); router.push('/partner/dashboard') }
    catch (e: any) { setErr(e.message === 'User not found' || e.message === 'Invalid password' ? 'Incorrect email or password.' : e.message) }
    finally { setBusy(false) }
  }

  return (
    <PageLayout title="Partner login" description="Access your referral link, orders, tags and wallet.">
      <div className="mx-auto max-w-md px-4">
        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 p-6 shadow-sm">
          <Field label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
          <Field label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          {err && <Alert>{err}</Alert>}
          <button className="btn-accent w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">Not a partner yet? <Link href="/partner" className="font-bold text-primary-600 underline">Apply here</Link></p>
      </div>
    </PageLayout>
  )
}
