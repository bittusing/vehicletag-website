// Central place for brand + contact details. Update here (or via env) and the whole site follows.
export const SITE = {
  name: 'VEHICLETAG',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vehicletag.in',
  tagline: 'Anyone can reach you. Your number stays private.',
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@vehicletag.in',
  phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || '919034664487', // digits only, with country code
  phoneDisplay: process.env.NEXT_PUBLIC_SUPPORT_PHONE_DISPLAY || '+91 90346 64487',
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://app.vehicletag.in',
  prices: { physical: 499, digital: 299 },
}

export const waLink = (text = 'I want to know more about VEHICLETAG') =>
  `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`
