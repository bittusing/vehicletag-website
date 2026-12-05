// Thin fetch wrapper around the VEHICLETAG backend.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/$/, '')

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

type Opts = { method?: string; body?: unknown; token?: string | null }

export async function api<T = any>(path: string, { method = 'GET', body, token }: Opts = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        // backend expects the raw JWT in the Authorization header
        ...(token ? { Authorization: token } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the server. Please check your connection and try again.', 0)
  }
  const json = await res.json().catch(() => null)
  if (!res.ok || json?.error) {
    throw new ApiError(json?.message || `Request failed (${res.status})`, res.status)
  }
  return (json?.data ?? json) as T
}

// ---- Types ----
export interface Product { type: 'physical' | 'digital'; name: string; price: number; shipping: number }
export interface ProductsResponse { currency: string; products: Product[]; paymentEnabled: boolean }
export interface CreateOrderResponse {
  orderNumber: string
  amount: number
  currency: string
  referralApplied: boolean
  gateway: { provider: 'razorpay' | 'mock'; keyId: string; gatewayOrderId: string; amount: number; currency: string }
}
export interface PublicOrder {
  orderNumber: string
  productType: 'physical' | 'digital'
  amount: number
  vehicleNumber: string
  paymentStatus: 'created' | 'paid' | 'failed'
  fulfilmentStatus: string
  courier?: string | null
  trackingNumber?: string | null
  createdAt: string
  tag: { shortCode: string; shortUrl: string; qrUrl: string; stickerUrl?: string } | null
}

export const inr = (n: number) => `₹${Number(n || 0).toLocaleString('en-IN')}`
