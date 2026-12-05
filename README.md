# VEHICLETAG — Website

Next.js 14 (static export) + Tailwind. Storefront, order tracking, partner application and **partner panel**.

## Pages
`/` home · `/buy` checkout · `/order/track` · `/order/success` · `/demo` · `/instruction-how-to` · `/products/*` · `/partner` · `/distributor` ·
`/partner/login` · `/partner/dashboard` · `/contact` · legal pages.

## Configure
Copy `.env.example` to `.env.local`:
- `NEXT_PUBLIC_API_URL` — backend base, ending `/api/v1`
- `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPPORT_EMAIL`, `NEXT_PUBLIC_SUPPORT_PHONE` (digits with country code)

Brand/contact defaults live in `lib/site.ts`.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Contact details
Phone/WhatsApp, email and site URL live in `lib/site.ts` (override with `NEXT_PUBLIC_SUPPORT_PHONE`, `NEXT_PUBLIC_SUPPORT_PHONE_DISPLAY`, `NEXT_PUBLIC_SUPPORT_EMAIL`, `NEXT_PUBLIC_SITE_URL`). The legal pages (`app/privacy`, `terms`, `refund`, `shipping`, `business-terms`) show the same email and a registered-address placeholder.
