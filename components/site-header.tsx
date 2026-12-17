import { Zap } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { BUSINESS_NAME, WHATSAPP_URL } from '@/lib/contact'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Ubicación', href: '#ubicacion' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <a href="#inicio" className="flex items-center gap-2 font-semibold text-foreground">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap className="size-4" aria-hidden="true" />
          </span>
          {BUSINESS_NAME}
        </a>

        <nav
          aria-label="Secciones de la página"
          className="order-3 flex w-full justify-center gap-6 text-sm font-medium text-muted-foreground md:order-none md:w-auto"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-10 bg-[#25D366] px-4 text-sm font-semibold text-[#0B0F17] hover:bg-[#22C55E]',
          )}
        >
          <WhatsAppIcon aria-hidden="true" />
          Escribir por WhatsApp
        </a>
      </div>
    </header>
  )
}
