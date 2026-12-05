const steps = [
  { n: 1, t: 'Stick it on', d: 'Place your VEHICLETAG on the windshield or rear glass where it is easy to scan. Takes about 30 seconds.', icon: '🏷️' },
  { n: 2, t: 'They scan', d: 'Anyone can scan with their normal phone camera. They pick a reason — lights on, no-parking, being towed, window open, something wrong.', icon: '📷' },
  { n: 3, t: "You're contacted", d: 'They send you a message or call you. You get an SMS alert about the scan. Your number is never shown on the page.', icon: '🔔' },
]

export default function HowItWorks() {
  return (
    <section className="bg-primary-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="eyebrow">Simple. 3 steps.</p>
        <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">From scan to contact in seconds.</h2>
        <p className="mt-3 text-primary-200">One sticker for parking problems, lights left on and urgent situations.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl bg-white p-8 text-left text-slate-700 shadow-xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-500 font-extrabold text-primary-900">{s.n}</div>
              <div className="mt-4 text-4xl">{s.icon}</div>
              <h3 className="mt-3 text-xl font-bold text-primary-900">{s.t}</h3>
              <p className="mt-2 text-sm">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
