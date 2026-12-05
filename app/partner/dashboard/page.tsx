'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import { Alert, Field } from '@/components/Field'
import { api, inr } from '@/lib/api'
import { clearSession, getSession, Session, usePartnerApi } from '@/lib/partnerAuth'
import { waLink } from '@/lib/site'

const TABS = ['Overview', 'Orders', 'Tags & QR', 'Wallet'] as const
type Tab = (typeof TABS)[number]

export default function PartnerDashboard() {
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [tab, setTab] = useState<Tab>('Overview')

  useEffect(() => {
    const s = getSession()
    if (!s) router.replace('/partner/login')
    else setSession(s)
  }, [router])

  if (!session) return <div className="p-16 text-center text-slate-500">Loading…</div>

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-primary-900">Partner panel</h1>
            <p className="text-sm text-slate-600">Welcome, {session.user.name || session.user.email}</p>
          </div>
          <button onClick={() => { clearSession(); router.push('/partner/login') }} className="btn-outline !py-2 text-sm">Log out</button>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto border-b border-slate-200">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap border-b-2 px-4 py-2 text-sm font-semibold ${tab === t ? 'border-accent-500 text-primary-900' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>{t}</button>
          ))}
        </div>
        <div className="mt-6">
          {tab === 'Overview' && <Overview />}
          {tab === 'Orders' && <Orders />}
          {tab === 'Tags & QR' && <Tags />}
          {tab === 'Wallet' && <Wallet />}
        </div>
      </div>
    </div>
  )
}

const Stat = ({ label, value, sub }: { label: string; value: string | number; sub?: string }) => (
  <div className="rounded-2xl bg-white p-5 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
    <p className="mt-1 text-2xl font-extrabold text-primary-900">{value}</p>
    {sub && <p className="text-xs text-slate-500">{sub}</p>}
  </div>
)

const Loading = ({ loading, error }: { loading: boolean; error: string }) =>
  loading ? <p className="text-slate-500">Loading…</p> : error ? <Alert>{error}</Alert> : null

function Overview() {
  const { data, loading, error } = usePartnerApi<any>('/partner/me')
  const [copied, setCopied] = useState('')
  if (!data) return <Loading loading={loading} error={error} />
  const copy = (v: string, k: string) => { navigator.clipboard?.writeText(v); setCopied(k); setTimeout(() => setCopied(''), 1500) }
  const share = waLink(`Protect your vehicle with VEHICLETAG — anyone can reach you, your number stays hidden. Order here: ${data.referralLink}`)
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Online orders" value={data.onlineOrders.count} />
        <Stat label="Sales value" value={inr(data.onlineOrders.revenue)} />
        <Stat label="Commission earned" value={inr(data.onlineOrders.commission)} sub={`${data.profile.commissionPercentage}% rate`} />
        <Stat label="Tags in stock" value={data.tagInventory.total} sub={Object.entries(data.tagInventory.byStatus).map(([k, v]) => `${v} ${k}`).join(' · ') || 'None assigned yet'} />
      </div>
      <div className="rounded-2xl bg-primary-900 p-6 text-white">
        <h3 className="font-bold">Your referral link</h3>
        <p className="mt-1 text-sm text-primary-200">Anyone who buys through this link or code is credited to you automatically.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <code className="flex-1 break-all rounded-lg bg-white/10 px-3 py-2 text-sm">{data.referralLink}</code>
          <button onClick={() => copy(data.referralLink, 'l')} className="btn-accent !py-2 text-sm">{copied === 'l' ? 'Copied ✓' : 'Copy link'}</button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span>Code: <b className="rounded bg-white/10 px-2 py-1 tracking-widest">{data.referralCode}</b></span>
          <button onClick={() => copy(data.referralCode, 'c')} className="underline">{copied === 'c' ? 'Copied ✓' : 'Copy code'}</button>
          <a href={share} target="_blank" rel="noreferrer" className="rounded-full bg-green-500 px-4 py-1.5 font-bold">Share on WhatsApp</a>
        </div>
      </div>
      <div className="rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-sm">
        <b className="text-primary-900">Profile</b>
        <p className="mt-1">{data.profile.companyName || data.profile.name} · {data.profile.email} · {data.profile.phone}{data.profile.city ? ` · ${data.profile.city}` : ''}</p>
      </div>
    </div>
  )
}

function Orders() {
  const { data, loading, error } = usePartnerApi<any>('/partner/orders?limit=50')
  if (!data) return <Loading loading={loading} error={error} />
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase text-slate-500"><tr>{['Order', 'Date', 'Customer', 'Vehicle', 'Type', 'Amount', 'Commission', 'Status'].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
        <tbody>
          {data.items.length === 0 && <tr><td colSpan={8} className="px-4 py-10 text-center text-slate-500">No orders yet. Share your referral link to get started.</td></tr>}
          {data.items.map((o: any) => (
            <tr key={o.orderNumber} className="border-t">
              <td className="px-4 py-3 font-mono text-xs">{o.orderNumber}</td>
              <td className="px-4 py-3">{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
              <td className="px-4 py-3">{o.customer?.name}</td>
              <td className="px-4 py-3">{o.vehicle?.number}</td>
              <td className="px-4 py-3 capitalize">{o.productType}</td>
              <td className="px-4 py-3">{inr(o.amount)}</td>
              <td className="px-4 py-3 font-bold text-green-700">{inr(o.commissionAmount)}</td>
              <td className="px-4 py-3 capitalize">{o.fulfilmentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Tags() {
  const { data, loading, error } = usePartnerApi<any>('/affiliate/tags?limit=100')
  if (!data) return <Loading loading={loading} error={error} />
  if (data.items.length === 0) return <div className="rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm">No tags assigned to you yet. Contact VEHICLETAG to get a batch.</div>
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {data.items.map((t: any) => (
        <div key={t._id} className="rounded-2xl bg-white p-4 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.qrUrl} alt={t.shortCode} className="mx-auto h-32 w-32" />
          <p className="mt-2 text-center font-mono text-sm font-bold">{t.shortCode}</p>
          <p className="text-center text-xs capitalize text-slate-500">{t.status}{t.ownerAssignedTo?.vehicle?.number ? ` · ${t.ownerAssignedTo.vehicle.number}` : ''}</p>
          <div className="mt-3 flex justify-center gap-3 text-xs font-semibold text-primary-600">
            <a href={t.stickerUrl || t.qrUrl} target="_blank" rel="noreferrer" className="underline">Sticker</a>
            <a href={t.qrUrl} target="_blank" rel="noreferrer" className="underline">QR</a>
          </div>
        </div>
      ))}
    </div>
  )
}

function Wallet() {
  const { data, loading, error, reload } = usePartnerApi<any>('/wallet/me?limit=50')
  const [amount, setAmount] = useState('')
  const [msg, setMsg] = useState<{ k: 'error' | 'success'; t: string } | null>(null)
  const [busy, setBusy] = useState(false)
  if (!data) return <Loading loading={loading} error={error} />
  const s = data.summary

  async function withdraw(e: React.FormEvent) {
    e.preventDefault(); setMsg(null); setBusy(true)
    try {
      await api('/wallet/withdraw', { method: 'POST', token: getSession()?.token, body: { amount: Number(amount) } })
      setMsg({ k: 'success', t: 'Withdrawal requested. It will be reviewed and paid out by the team.' }); setAmount(''); reload()
    } catch (e: any) { setMsg({ k: 'error', t: e.message }) } finally { setBusy(false) }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Available balance" value={inr(s.availableBalance - (s.pendingWithdrawals || 0))} />
        <Stat label="Total commission" value={inr(s.completedSales.totalCommission)} />
        <Stat label="Withdrawn" value={inr(s.totalWithdrawn)} sub={s.pendingWithdrawals ? `${inr(s.pendingWithdrawals)} pending` : undefined} />
        <Stat label="Pending commission" value={inr(s.pendingSales.pendingCommission)} sub={`${s.pendingSales.pendingCards} sales awaiting verification`} />
      </div>
      <form onSubmit={withdraw} className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-5 shadow-sm">
        <div className="w-48"><Field label="Withdraw amount (₹)" type="number" min={1} required value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
        <button className="btn-accent !py-2.5" disabled={busy}>{busy ? 'Requesting…' : 'Request withdrawal'}</button>
        {msg && <div className="w-full"><Alert kind={msg.k}>{msg.t}</Alert></div>}
      </form>
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500"><tr>{['Date', 'Type', 'Description', 'Amount', 'Status'].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {data.transactions.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">No wallet transactions yet.</td></tr>}
            {data.transactions.map((t: any) => (
              <tr key={t._id} className="border-t">
                <td className="px-4 py-3">{new Date(t.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="px-4 py-3 capitalize">{t.type}</td>
                <td className="px-4 py-3">{t.description}</td>
                <td className={`px-4 py-3 font-bold ${t.type === 'credit' ? 'text-green-700' : 'text-red-600'}`}>{t.type === 'credit' ? '+' : '−'}{inr(t.amount)}</td>
                <td className="px-4 py-3 capitalize">{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">Commission is credited to your balance once the sale is payment- and verification-complete. <Link href="/contact" className="underline">Need help?</Link></p>
    </div>
  )
}
