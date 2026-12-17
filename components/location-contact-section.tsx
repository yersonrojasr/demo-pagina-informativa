import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import {
  ADDRESS,
  BUSINESS_PHONE_DISPLAY,
  MAPS_EMBED_URL,
  MAPS_SEARCH_URL,
  PHONE_URL,
  SCHEDULE,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from '@/lib/contact'
import { cn } from '@/lib/utils'

export function LocationContactSection() {
  return (
    <section
      id="ubicacion"
      aria-labelledby="ubicacion-title"
      className="scroll-mt-20 bg-muted py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col gap-8">
          <h2
            id="ubicacion-title"
            className="text-3xl font-bold tracking-tight text-balance text-foreground"
          >
            Ubicación, horarios y contacto
          </h2>

          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-foreground">Dirección</p>
              <p className="text-muted-foreground">{ADDRESS}</p>
              <p className="text-xs text-muted-foreground">Dirección de ejemplo.</p>
              <a
                href={MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'mt-3 h-10 w-fit border-slate-800 bg-[#121826] px-4 text-sm text-foreground hover:border-[#38BDF8]/50 hover:bg-[#1E293B] hover:text-foreground',
                )}
              >
                Abrir en Google Maps
                <ExternalLink aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <Clock className="mt-0.5 size-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-foreground">Horarios de atención</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm text-muted-foreground">
                {SCHEDULE.map((item) => (
                  <div key={item.days} className="contents">
                    <dt className="font-medium text-foreground">{item.days}</dt>
                    <dd>{item.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-semibold text-foreground">Contacto directo</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-11 bg-[#25D366] px-5 text-base font-semibold text-[#0B0F17] hover:bg-[#22C55E]',
                )}
              >
                <WhatsAppIcon aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={PHONE_URL}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-11 border-slate-800 bg-[#121826] px-5 text-base text-foreground hover:border-[#38BDF8]/50 hover:bg-[#1E293B] hover:text-foreground',
                )}
              >
                <Phone aria-hidden="true" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#38BDF8]">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {social.label}
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-h-72 overflow-hidden rounded-xl border border-border bg-card">
          <iframe
            src={MAPS_EMBED_URL}
            title="Mapa de ubicación de Taller El Voltio"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-72 w-full border-0"
          />
        </div>
      </div>
    </section>
  )
}
