// Client-side validators (the backend enforces the same rules).
export const cleanPhone = (v: string) => v.replace(/\D/g, '').slice(-10)
export const isPhone = (v: string) => /^[6-9]\d{9}$/.test(v)
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
export const isPincode = (v: string) => /^[1-9]\d{5}$/.test(v)
export const normVehicle = (v: string) => v.replace(/[\s-]/g, '').toUpperCase()
export const isVehicleNo = (v: string) => {
  const n = normVehicle(v)
  return /^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}$/.test(n) || /^\d{2}BH\d{4}[A-Z]{1,2}$/.test(n)
}

export type Errors = Record<string, string>
export const firstError = (e: Errors) => Object.values(e)[0] || ''
