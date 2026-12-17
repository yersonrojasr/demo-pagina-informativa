import Image from 'next/image'
import { Cable, Lightbulb, Wrench, Zap, type LucideIcon } from 'lucide-react'

import { BUSINESS_NAME } from '@/lib/contact'

type Service = {
  icon: LucideIcon
  title: string
  description: string
}

const SERVICES: Service[] = [
  {
    icon: Zap,
    title: 'Diagnóstico y fallas eléctricas',
    description:
      'Localizamos cortes, cortocircuitos y fugas con mediciones precisas, sin cambiar piezas al azar.',
  },
  {
    icon: Cable,
    title: 'Tableros y cableado',
    description:
      'Revisión, reparación y ampliación de tableros y circuitos con materiales de buena calidad.',
  },
  {
    icon: Lightbulb,
    title: 'Iluminación y tomacorrientes',
    description:
      'Instalación y reparación de luminarias, interruptores y tomacorrientes en hogares y locales.',
  },
  {
    icon: Wrench,
    title: 'Atención a domicilio o en taller',
    description:
      'Vamos hasta su casa o negocio, o recibimos el equipo en nuestro taller, según el trabajo.',
  },
]

const SAMPLE_PHOTOS = [
  {
    src: '/images/taller-tableros.png',
    alt: 'Tablero eléctrico residencial con circuitos ordenados (foto de muestra)',
  },
  {
    src: '/images/taller-iluminacion.png',
    alt: 'Electricista instalando una luminaria y un tomacorriente (foto de muestra)',
  },
]

export function AboutServicesSection() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-title"
      className="scroll-mt-20 bg-background py-16 md:py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <h2
              id="nosotros-title"
              className="text-3xl font-bold tracking-tight text-balance text-foreground"
            >
              Quiénes somos
            </h2>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              En {BUSINESS_NAME} encontramos la falla, se la explicamos con claridad y la resolvemos
              con materiales y mano de obra de calidad. Trabajamos en casas, locales y pequeños
              comercios.
            </p>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              Cada trabajo empieza con un diagnóstico y un presupuesto previo, y termina con una
              revisión junto al cliente.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="grid gap-4 sm:grid-cols-2">
              {SAMPLE_PHOTOS.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1200}
                    height={900}
                    sizes="(min-width: 640px) 280px, 100vw"
                    className="aspect-4/3 h-auto w-full object-cover"
                  />
                </figure>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Fotos de muestra ilustrativas, no corresponden a trabajos reales del taller.
            </p>
          </div>
        </div>

        <div id="servicios" className="scroll-mt-20 flex flex-col gap-8">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">Qué ofrecemos</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-[#121826] p-6 transition-colors hover:border-[#38BDF8]/40"
              >
                <span className="flex size-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0B0F17] text-[#F59E0B]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h4 className="font-semibold text-card-foreground">{title}</h4>
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
