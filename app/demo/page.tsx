import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import ScanPreview from '@/components/ScanPreview'

export const metadata = { title: 'How it works' }

const flow = [
  ['1', 'Someone needs to reach you', 'Your car is blocking a gate, the lights are on, or something looks wrong.'],
  ['2', 'They scan your VEHICLETAG', 'Any phone camera opens your vehicle’s contact page. No app, no sign-up.'],
  ['3', 'They choose a reason', 'Lights on · No-parking zone · Being towed · Window open · Something wrong.'],
  ['4', 'They message or call', 'They can send you a message, call you, or dial the emergency number.'],
  ['5', 'You get an SMS alert', 'You are alerted about the scan and the reason, so you can act quickly.'],
]

export default function DemoPage() {
  return (
    <PageLayout title="How VEHICLETAG works" description="From a scan to a conversation — in a few seconds.">
      <div className="mx-auto max-w-3xl px-4">
        <ol className="space-y-5">
          {flow.map(([n, t, d]) => (
            <li key={n} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500 font-extrabold text-primary-900">{n}</span><div><h3 className="font-bold text-primary-900">{t}</h3><p className="text-sm text-slate-600">{d}</p></div></li>
          ))}
        </ol>
      </div>
      <div className="mt-12"><ScanPreview /></div>
      <div className="mt-10 text-center"><Link href="/buy" className="btn-accent">Get your VEHICLETAG →</Link></div>
    </PageLayout>
  )
}
