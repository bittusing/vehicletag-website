import { waLink } from '@/lib/site'

export default function FloatingWhatsApp() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Talk to us on WhatsApp"
       className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-bold text-white shadow-xl hover:bg-green-600">
      <span aria-hidden>💬</span> Talk to us
    </a>
  )
}
