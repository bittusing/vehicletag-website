'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => { setShow(!localStorage.getItem('vt_cookie_consent')) }, [])
  if (!show) return null
  const choose = (v: string) => { localStorage.setItem('vt_cookie_consent', v); setShow(false) }
  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-xs rounded-xl bg-primary-900 p-4 text-sm text-white shadow-2xl">
      <p>We use cookies to improve your experience. <Link href="/privacy" className="underline">Privacy Policy</Link></p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => choose('declined')} className="flex-1 rounded-lg border border-white/30 py-1.5">Decline</button>
        <button onClick={() => choose('accepted')} className="flex-1 rounded-lg bg-accent-500 py-1.5 font-bold text-primary-900">Accept</button>
      </div>
    </div>
  )
}
