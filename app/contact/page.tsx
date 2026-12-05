import PageLayout from '@/components/PageLayout'
import ContactForm from '@/components/ContactForm'
import { SITE, waLink } from '@/lib/site'

export const metadata = { title: 'Contact us' }

export default function ContactPage() {
  return (
    <PageLayout title="Contact us" description="Questions about an order, a tag or becoming a partner? We are here to help.">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="rounded-2xl bg-accent-50 p-6">
            <h3 className="text-lg font-bold text-primary-900">Get in touch</h3>
            <div className="mt-3 space-y-3 text-sm text-slate-700">
              <p><b>Email</b><br /><a className="text-primary-600 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p><b>Phone</b><br /><a className="text-primary-600 hover:underline" href={`tel:+${SITE.phone}`}>{SITE.phoneDisplay}</a></p>
              <p><b>WhatsApp</b><br /><a className="text-primary-600 hover:underline" href={waLink()} target="_blank" rel="noreferrer">Chat with us</a></p>
              <p><b>Address</b><br />Registered address: to be added</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-primary-900">Business hours</h3>
            <div className="mt-3 space-y-1 text-sm text-slate-600">
              <p><b className="text-slate-900">Monday – Friday:</b> 9:00 AM – 6:00 PM</p>
              <p><b className="text-slate-900">Saturday:</b> 10:00 AM – 4:00 PM</p>
              <p><b className="text-slate-900">Sunday:</b> Closed</p>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </PageLayout>
  )
}
