export const BUSINESS_NAME = 'Taller El Voltio'

export const BUSINESS_PHONE = '50600000000'
export const BUSINESS_PHONE_DISPLAY = '+506 0000 0000'

const WHATSAPP_MESSAGE = 'Hola, quisiera consultar por un servicio en Taller El Voltio'
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
export const PHONE_URL = `tel:${BUSINESS_PHONE}`

export const ADDRESS = 'Calle 5 y Avenida 2, San José, Costa Rica'
export const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`

export const SCHEDULE = [
  { days: 'Lunes a viernes', hours: '8:00 a. m. – 6:00 p. m.' },
  { days: 'Sábados', hours: '8:00 a. m. – 1:00 p. m.' },
  { days: 'Domingos', hours: 'Cerrado' },
] as const

// Placeholder profiles: replace with the business's real pages.
export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com/' },
  { label: 'Instagram', href: 'https://instagram.com/' },
] as const
