'use client'

import { useState } from 'react'
import { SITE } from '@/lib/site'

const tabs: Record<string, [string, string][]> = {
  'How It Works': [
    [`What is ${SITE.name}?`, `${SITE.name} is a QR sticker for your vehicle. Anyone who needs to reach you — for wrong parking, lights left on, or an emergency — scans it with a phone camera and can message or call you, without your phone number being printed or shown.`],
    ['What can the person scanning do?', 'They choose a reason (lights on, no-parking, being towed, window open, something wrong), then send you a message, call you, or call the emergency number.'],
    ['How will I know someone scanned my tag?', 'You receive an SMS alert with the reason, and the message is saved against your tag.'],
    [`Do I need an app to use ${SITE.name}?`, 'No. The person scanning needs only their phone camera, and you do not need an app to receive alerts.'],
  ],
  'Pricing & Orders': [
    ['How much does it cost?', `Physical tag is ₹${SITE.prices.physical} and the instant Digital E-Tag is ₹${SITE.prices.digital}. One-time payment, no subscription.`],
    ['Physical tag or Digital E-Tag?', 'The physical tag is delivered to your address. The Digital E-Tag is a printable sticker you can download right after payment.'],
    ['How do I track my order?', 'Use Track Order with your order number and the mobile number you ordered with.'],
    ['Can I get a refund?', 'Please read our Refund Policy — it explains when refunds and replacements apply.'],
  ],
  'Privacy & Safety': [
    ['Is my phone number shown on the sticker?', 'No. The sticker only carries a QR code. Your number is not printed on it.'],
    ['What does the scanner see about my vehicle?', 'Only a masked vehicle number, for example MH 12 AB ####.'],
    ['What about spam or misuse?', 'Requests are rate-limited and abusive use can be blocked.'],
  ],
  'Partners': [
    ['How do I become a partner?', 'Apply on the Referral Partner or Wholesale page. After approval you get a partner login, a referral link and code.'],
    ['How are partner commissions paid?', 'Commission is credited to your wallet in the partner panel and you can request a withdrawal there.'],
  ],
}

export default function FAQ() {
  const keys = Object.keys(tabs)
  const [tab, setTab] = useState(keys[0])
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <p className="eyebrow">Got questions?</p>
          <h2 className="section-title">Everything About {SITE.name}</h2>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {keys.map((k) => (
            <button key={k} onClick={() => { setTab(k); setOpen(0) }}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === k ? 'bg-accent-500 text-primary-900' : 'bg-slate-100 text-slate-600'}`}>{k}</button>
          ))}
        </div>
        <div className="mt-6 space-y-3">
          {tabs[tab].map(([q, a], i) => (
            <div key={q} className="rounded-xl border border-slate-200">
              <button className="flex w-full items-center justify-between p-4 text-left font-semibold text-primary-900" onClick={() => setOpen(open === i ? null : i)}>
                {q}<span>{open === i ? '▴' : '▾'}</span>
              </button>
              {open === i && <p className="px-4 pb-4 text-sm text-slate-600">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
