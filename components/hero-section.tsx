import Image from 'next/image'
import { MapPin, Phone } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { BUSINESS_NAME, PHONE_URL, WHATSAPP_URL } from '@/lib/contact'
import { cn } from '@/lib/utils'

const actionButtonClass = 'h-11 px-5 text-base'

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="scroll-mt-20 bg-muted"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Electricidad y Diagnóstico
          </p>
          <h1
            id="hero-title"
            className="text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl"
          >
            {BUSINESS_NAME}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Reparación y diagnóstico eléctrico rápido y confiable para hogar y comercio.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: 'lg' }),
                actionButtonClass,
                'bg-[#25D366] font-semibold text-[#0B0F17] hover:bg-[#22C55E]',
              )}
            >
              <WhatsAppIcon aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={PHONE_URL}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                actionButtonClass,
                'border-slate-800 bg-[#121826] text-foreground hover:border-[#38BDF8]/50 hover:bg-[#1E293B] hover:text-foreground',
              )}
            >
              <Phone aria-hidden="true" />
              Llamar
            </a>
            <a
              href="#ubicacion"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                actionButtonClass,
                'border-slate-800 bg-[#121826] text-foreground hover:border-[#38BDF8]/50 hover:bg-[#1E293B] hover:text-foreground',
              )}
            >
              <MapPin aria-hidden="true" />
              Cómo llegar
            </a>
          </div>
        </div>

        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src="/images/taller-diagnostico.png"
            alt="Electricista revisando un tablero eléctrico con un multímetro (foto de muestra)"
            width={1200}
            height={900}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-4/3 h-auto w-full object-cover"
          />
        </figure>
      </div>
    </section>
  )
}
