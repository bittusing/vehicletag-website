import PageLayout from '@/components/PageLayout'
import { SITE } from '@/lib/site'

export const metadata = { title: 'DPDP Act compliance — VEHICLETAG' }

export default function Dpdpa() {
  return (
    <PageLayout title="DPDP Act compliance" description="How we handle personal data under India's Digital Personal Data Protection Act, 2023.">
      <div className="prose mx-auto max-w-3xl space-y-4 px-4 text-slate-700">
        <p><b>What we collect:</b> name, mobile number, email (optional), vehicle number and delivery address — only to deliver the service and alerts.</p>
        <p><b>Your number stays private:</b> phone numbers are stored encrypted and are never shown to people who scan your tag.</p>
        <p><b>Consent & purpose:</b> data is used only for tag activation, alerts, order fulfilment and support.</p>
        <p><b>Your rights:</b> you can request access, correction or erasure of your data at any time.</p>
        <p><b>Grievance contact:</b> write to <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
    </PageLayout>
  )
}
