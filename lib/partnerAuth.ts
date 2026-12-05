'use client'

import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'

const KEY = 'vt_partner_session'

export interface Session { token: string; refreshToken: string; user: { _id: string; name: string; email: string; role: string } }

export const getSession = (): Session | null => {
  if (typeof window === 'undefined') return null
  try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch { return null }
}
export const clearSession = () => { if (typeof window !== 'undefined') localStorage.removeItem(KEY) }

export async function partnerLogin(email: string, password: string): Promise<Session> {
  const data = await api<any>('/auth/login', { method: 'POST', body: { email, password } })
  if (data.user?.role !== 'Affiliate') throw new ApiError('This login is for registered partners only.', 403)
  const s: Session = { token: data.token, refreshToken: data.refreshToken, user: { _id: data.user._id, name: data.user.name, email: data.user.email, role: data.user.role } }
  localStorage.setItem(KEY, JSON.stringify(s))
  return s
}

/** Loads data with the stored token; on 401 it clears the session. */
export function usePartnerApi<T>(path: string | null) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const s = getSession()
    if (!s || !path) { setLoading(false); return }
    setLoading(true)
    try {
      setData(await api<T>(path, { token: s.token }))
      setError('')
    } catch (e: any) {
      if (e.status === 401) { clearSession(); window.location.href = '/partner/login'; return }
      setError(e.message)
    } finally { setLoading(false) }
  }, [path])

  useEffect(() => { load() }, [load])
  return { data, error, loading, reload: load }
}
