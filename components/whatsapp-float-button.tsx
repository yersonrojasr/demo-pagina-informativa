import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { WHATSAPP_URL } from '@/lib/contact'

export function WhatsAppFloatButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-[#0B0F17] shadow-lg shadow-black/40 transition-transform hover:scale-105 hover:bg-[#22C55E] focus-visible:ring-3 focus-visible:ring-[#38BDF8]/60 focus-visible:outline-none sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" aria-hidden="true" />
    </a>
  )
}
