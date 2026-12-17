import { AboutServicesSection } from '@/components/about-services-section'
import { HeroSection } from '@/components/hero-section'
import { LocationContactSection } from '@/components/location-contact-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppFloatButton } from '@/components/whatsapp-float-button'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutServicesSection />
        <LocationContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloatButton />
    </>
  )
}
