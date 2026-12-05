'use client'

import { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'

const nav = [
  { label: 'How it works', href: '/demo' },
  { label: 'Products', children: [
    { label: 'Car Tag', href: '/products/car-tag' },
    { label: 'Bike Tag', href: '/products/bike-tag' },
  ]},
  { label: 'Partners', children: [
    { label: 'Referral Partner', href: '/partner' },
    { label: 'Wholesale', href: '/distributor' },
  ]},
  { label: 'User Guide', href: '/instruction-how-to' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <div key={item.label} className="relative" onMouseEnter={() => item.children && setDd(item.label)} onMouseLeave={() => setDd(null)}>
              {item.href ? (
                <Link href={item.href} className="text-sm font-semibold text-slate-700 hover:text-primary-600">{item.label}</Link>
              ) : (
                <button className="text-sm font-semibold text-slate-700 hover:text-primary-600">{item.label} ▾</button>
              )}
              {item.children && dd === item.label && (
                <div className="absolute left-0 top-full w-52 rounded-xl border border-slate-100 bg-white py-2 shadow-xl">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} className="block px-4 py-2 text-sm text-slate-700 hover:bg-primary-50 hover:text-primary-600">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-primary-600">Login →</Link>
          <Link href="/buy" className="btn-accent !px-5 !py-2 text-sm">Buy Now</Link>
        </div>

        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t bg-white px-4 py-3 md:hidden">
          {nav.map((item) => (
            <div key={item.label} className="py-1">
              {item.href ? (
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-slate-800">{item.label}</Link>
              ) : (
                <>
                  <div className="py-2 text-xs font-bold uppercase tracking-wider text-slate-400">{item.label}</div>
                  {item.children!.map((c) => (
                    <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block py-2 pl-3 text-slate-700">{c.label}</Link>
                  ))}
                </>
              )}
            </div>
          ))}
          <div className="mt-3 flex gap-3">
            <Link href="/login" className="btn-outline flex-1 !py-2">Login</Link>
            <Link href="/buy" className="btn-accent flex-1 !py-2">Buy Now</Link>
          </div>
        </div>
      )}
    </header>
  )
}
