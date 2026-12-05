'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SITE, waLink } from '@/lib/site'

type Step = [string, string]
const Steps = ({ items }: { items: Step[] }) => (
  <ol className="space-y-5">
    {items.map(([t, d], i) => (
      <li key={t} className="flex gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500 font-extrabold text-primary-900">{i + 1}</span>
        <div><h4 className="font-bold text-primary-900">{t}</h4><p className="mt-0.5 text-sm text-slate-600">{d}</p></div>
      </li>
    ))}
  </ol>
)
const Tip = ({ icon = '💡', children }: { icon?: string; children: React.ReactNode }) => (
  <div className="mt-6 rounded-xl bg-accent-50 p-4 text-sm text-slate-700"><span className="mr-1">{icon}</span>{children}</div>
)
const H = ({ children }: { children: React.ReactNode }) => <h3 className="mb-5 text-2xl font-extrabold text-primary-900">{children}</h3>

const TABS = ['1. Buy', '2. Activation', '3. Install & Care', '4. If you scan a tag', '5. Troubleshooting', 'Partners'] as const
type Tab = (typeof TABS)[number]

export default function Guide() {
  const [tab, setTab] = useState<Tab>('1. Buy')
  return (
    <div className="mx-auto max-w-4xl px-4">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === t ? 'bg-accent-500 text-primary-900' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{t}</button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        {tab === '1. Buy' && (
          <>
            <H>How to buy {SITE.name}</H>
            <Steps items={[
              ['Open the Buy page', 'Go to Buy on this website from your phone or computer.'],
              ['Choose your tag', `Physical Tag (₹${SITE.prices.physical}) is delivered to you. Digital E-Tag (₹${SITE.prices.digital}) is a printable sticker you download right after payment.`],
              ['Enter your details', 'Your name, mobile number, email (optional) and vehicle registration number, for example MH12 AB 1234. For a physical tag, add your delivery address.'],
              ['Add a referral code (optional)', 'If a partner or dealer recommended us, enter their code or open their link so the sale is credited to them.'],
              ['Pay securely', 'Pay with UPI, card or netbanking on the secure payment window.'],
              ['Get your tag', 'Digital E-Tag: download it from the confirmation page. Physical tag: we dispatch it to your address — follow it on the Track Order page.'],
            ]} />
            <Tip>Use the mobile number you want to be alerted on — SMS alerts about scans are sent to it. Keep your order number to track the order.</Tip>
            <div className="mt-6 flex flex-wrap gap-3"><Link href="/buy" className="btn-accent">Buy {SITE.name} →</Link><Link href="/order/track" className="btn-outline">Track an order</Link></div>
          </>
        )}

        {tab === '2. Activation' && (
          <>
            <H>How activation works</H>
            <p className="mb-5 text-sm text-slate-600">Your tag must be linked to your vehicle number and phone before scans can reach you.</p>
            <h4 className="mb-3 font-bold text-primary-900">Bought on this website</h4>
            <Steps items={[
              ['Nothing to do', 'Your tag is linked to the vehicle number and mobile number you entered, and goes live as soon as your payment is confirmed.'],
              ['Check it works', 'Scan your own tag with another phone. You should see your vehicle’s contact page with a masked vehicle number.'],
            ]} />
            <h4 className="mb-3 mt-8 font-bold text-primary-900">Bought from a partner or dealer</h4>
            <Steps items={[
              ['Your partner activates it', 'The partner verifies your mobile number with a one-time code (OTP) and links the tag to your vehicle number.'],
              ['Give your correct details', 'Share your name, mobile number and vehicle registration number accurately — alerts go to that number.'],
            ]} />
            <Tip icon="🛡️">Your phone number is never printed on the sticker or shown on the scan page. Scanners only see a masked vehicle number.</Tip>
            <p className="mt-4 text-sm text-slate-600">Need to change your number or vehicle details? <Link href="/contact" className="font-bold text-primary-600 underline">Contact support</Link>.</p>
          </>
        )}

        {tab === '3. Install & Care' && (
          <>
            <H>How to install and look after your tag</H>
            <Steps items={[
              ['Clean the surface', 'Wipe the glass with a dry cloth so it is free of dust, oil and moisture.'],
              ['Peel the backing', 'Carefully peel the backing paper. Avoid touching the adhesive side.'],
              ['Stick it on the glass', 'Place it on the inside of the glass, facing outward so it can be scanned from outside. Press firmly from the centre outward to remove air bubbles.'],
              ['Press and hold', 'Hold for 10–15 seconds for good adhesion.'],
            ]} />
            <h4 className="mb-2 mt-8 font-bold text-primary-900">Digital E-Tag</h4>
            <p className="text-sm text-slate-600">Print the downloaded sticker on adhesive sticker paper (laminate it if you can) at a print shop, and stick it as above. Print it large enough that the QR scans easily.</p>
            <h4 className="mb-2 mt-8 font-bold text-primary-900">Where to stick</h4>
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/install-front.jpg" alt="VEHICLETAG sticker on the front windshield, passenger side bottom corner" className="w-full" loading="lazy" />
                <figcaption className="p-3 text-sm text-slate-700"><b>✅ Front windshield:</b> passenger side, bottom-left corner. Visible from outside, does not block the driver.</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/install-rear.jpg" alt="VEHICLETAG sticker on a corner of the rear windshield" className="w-full" loading="lazy" />
                <figcaption className="p-3 text-sm text-slate-700"><b>✅ Rear windshield:</b> any corner that does not block the view. Great for parking situations.</figcaption>
              </figure>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>✅ <b>Front windshield:</b> passenger side, bottom corner — visible from outside without blocking the driver.</li>
              <li>✅ <b>Rear windshield:</b> any corner that does not block the view — great for parking situations.</li>
              <li>✅ <b>Bikes:</b> a flat, visible surface such as the tail section or fuel-tank side panel.</li>
              <li>⚠️ <b>Avoid:</b> the centre of the windshield, the driver’s side, and heavily tinted glass where the QR may not scan.</li>
            </ul>
            <h4 className="mb-2 mt-8 font-bold text-primary-900">Care</h4>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
              <li>Do not use abrasive cleaners or scrapers on or near the sticker.</li>
              <li>If air bubbles appear, gently press them to the edges with a soft cloth.</li>
              <li>Apply on a cool, dry day, out of direct sunlight and rain.</li>
              <li>Keep the QR clean and unscratched — a damaged QR may not scan.</li>
            </ul>
          </>
        )}

        {tab === '4. If you scan a tag' && (
          <>
            <H>Found a {SITE.name} on a vehicle?</H>
            <Steps items={[
              ['Scan the QR', 'Open your phone camera (or any QR scanner) and point it at the sticker. Tap the link that appears.'],
              ['Pick the reason', 'Choose what is wrong: lights are on, no-parking zone, vehicle is being towed, window or vehicle appears open, or something else seems wrong.'],
              ['Message or call', 'Tap Message to send a note (optionally add details), or Call Owner to ring them. You never see the owner’s number on the page.'],
              ['In an emergency', 'Tap the red Emergency button to dial the emergency number (112) right away.'],
            ]} />
            <Tip icon="⚠️">Please use it only when there is a real reason. Repeated spam or misuse is rate-limited and can get your number and IP blocked.</Tip>
          </>
        )}

        {tab === '5. Troubleshooting' && (
          <>
            <H>Troubleshooting</H>
            <div className="space-y-4">
              {[
                ['The QR does not scan', 'Clean the sticker and make sure it is not scratched, folded or behind heavy tint. Try scanning from about 20–30 cm away in good light.'],
                ['The page says the tag is not active yet', 'The tag has not been linked to a vehicle. If you bought online, contact support with your order number. If you bought from a partner, ask them to activate it.'],
                ['I did not get an SMS alert', 'Check that the mobile number linked to the tag is correct and can receive SMS. Contact support to update it.'],
                ['My Digital E-Tag will not download', 'Open Track Order, enter your order number and mobile number, and use the download button. If it still fails, contact support.'],
                ['I lost or damaged my sticker', 'Contact support with your order number — we will help you with a replacement as per our Refund Policy.'],
              ].map(([q, a]) => (
                <div key={q} className="rounded-xl border border-slate-200 p-4"><h4 className="font-bold text-primary-900">{q}</h4><p className="mt-1 text-sm text-slate-600">{a}</p></div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3"><Link href="/contact" className="btn-outline">Contact support</Link><a href={waLink('I need help with my VEHICLETAG')} target="_blank" rel="noreferrer" className="btn-accent">WhatsApp us</a></div>
          </>
        )}

        {tab === 'Partners' && (
          <>
            <H>Using the partner panel</H>
            <Steps items={[
              ['Apply', 'Fill in the Referral Partner or Wholesale form. We review your application.'],
              ['Receive your login', 'After approval you get a partner login and your own referral code.'],
              ['Share your link or code', 'Customers who buy through your link or enter your code are credited to you automatically.'],
              ['Track in your panel', 'See orders, commission, tags assigned to you and your wallet balance.'],
              ['Withdraw', 'Request a withdrawal from the Wallet tab when you have a balance. The team reviews and pays it out.'],
            ]} />
            <div className="mt-6 flex flex-wrap gap-3"><Link href="/partner" className="btn-accent">Become a partner</Link><Link href="/partner/login" className="btn-outline">Partner login</Link></div>
          </>
        )}
      </div>
    </div>
  )
}
