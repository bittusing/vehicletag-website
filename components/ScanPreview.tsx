import Link from 'next/link'

export const REASONS = [
  ['💡', 'The lights of this vehicle are on.'],
  ['🚫', 'The vehicle is parked in a no parking zone.'],
  ['🚛', 'The vehicle is getting towed.'],
  ['🪟', 'The window or vehicle appears open.'],
  ['⚠️', 'Something seems wrong with this vehicle.'],
]

export default function ScanPreview() {
  return (
    <section className="bg-accent-50 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <div>
          <span className="rounded bg-primary-900 px-3 py-1 text-xs font-bold tracking-widest text-white">WHAT THE SCANNER SEES</span>
          <h2 className="mt-4 text-3xl font-extrabold text-primary-900 md:text-5xl">
            A clean page. <span className="text-accent-600">No app, no sign-up.</span>
          </h2>
          <p className="mt-4 text-slate-600">
            The person scanning your tag lands on a simple contact page for your vehicle. They choose why they need you, then message or call you —
            or call the emergency number if it is urgent.
          </p>
          <ul className="mt-6 space-y-2 text-slate-700">
            {['Works from any phone camera', 'Only a masked vehicle number is shown', 'Message you without seeing your number', 'One-tap emergency call (112)', 'Spam is rate-limited and blocked'].map((x) => (
              <li key={x} className="flex gap-2"><span className="font-bold text-green-600">✓</span>{x}</li>
            ))}
          </ul>
          <Link href="/demo" className="btn-accent mt-8">See how it works →</Link>
        </div>
        <div className="mx-auto w-full max-w-sm rounded-[2rem] border-4 border-primary-900 bg-white p-5 shadow-2xl">
          <p className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">Contact vehicle owner</p>
          <p className="mt-1 text-center text-2xl font-extrabold text-primary-900">MH 12 AB ####</p>
          <p className="mt-3 text-center text-sm text-slate-600">Why would you like to contact the owner?</p>
          <div className="mt-3 space-y-2">
            {REASONS.map(([i, t], idx) => (
              <div key={t} className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2 text-sm ${idx === 0 ? 'border-accent-500 bg-accent-50' : 'border-slate-200'}`}>
                <span aria-hidden>{i}</span><span>{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm font-bold">
            <span className="rounded-lg border-2 border-primary-900 py-2 text-primary-900">💬 Message</span>
            <span className="rounded-lg bg-primary-900 py-2 text-white">📞 Call Owner</span>
          </div>
          <div className="mt-2 rounded-lg bg-red-600 py-2 text-center text-sm font-bold text-white">🚨 Emergency</div>
        </div>
      </div>
    </section>
  )
}
