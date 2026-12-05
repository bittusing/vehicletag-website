'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

/** Searchable dropdown with a fixed max height; the list scrolls when it is longer. */
export default function Dropdown({ label, value, options, onChange, placeholder = 'Select…', disabled, required, error, hint }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void
  placeholder?: string; disabled?: boolean; required?: boolean; error?: string; hint?: string
}) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [hi, setHi] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const shown = useMemo(() => options.filter((o) => o.toLowerCase().includes(q.trim().toLowerCase())), [options, q])

  useEffect(() => {
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])
  useEffect(() => { setHi(0) }, [q, open])
  useEffect(() => { (list.current?.children[hi] as HTMLElement | undefined)?.scrollIntoView({ block: 'nearest' }) }, [hi])

  const pick = (o: string) => { onChange(o); setOpen(false); setQ('') }
  const onKey = (e: React.KeyboardEvent) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) { e.preventDefault(); setOpen(true); return }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(h + 1, shown.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); if (shown[hi]) pick(shown[hi]) }
    else if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div className="block" ref={root}>
      <span className="mb-1 block text-sm font-semibold text-slate-700">{label}{required && <span className="text-red-500"> *</span>}</span>
      <div className="relative">
        {open ? (
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder={`Search ${label.toLowerCase()}…`}
            className="w-full rounded-lg border border-primary-500 bg-white px-3 py-2.5 text-sm ring-2 ring-primary-200 focus:outline-none" />
        ) : (
          <button type="button" disabled={disabled} onClick={() => setOpen(true)} onKeyDown={onKey} aria-haspopup="listbox"
            className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2.5 text-left text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:cursor-not-allowed disabled:bg-slate-100 ${error ? 'border-red-400' : 'border-slate-300'}`}>
            <span className={value ? 'text-slate-900' : 'text-slate-400'}>{value || placeholder}</span>
            <svg className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.5 7.5 10 12l4.5-4.5z" /></svg>
          </button>
        )}
        {open && (
          <ul ref={list} role="listbox" className="absolute z-30 mt-1 max-h-60 w-full overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white py-1 text-sm shadow-xl">
            {shown.length === 0 && <li className="px-3 py-2 text-slate-500">No match</li>}
            {shown.map((o, i) => (
              <li key={o} role="option" aria-selected={o === value} onMouseDown={(e) => { e.preventDefault(); pick(o) }} onMouseEnter={() => setHi(i)}
                className={`cursor-pointer px-3 py-2 ${i === hi ? 'bg-primary-50' : ''} ${o === value ? 'font-semibold text-primary-700' : 'text-slate-800'}`}>{o}</li>
            ))}
          </ul>
        )}
      </div>
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </div>
  )
}
