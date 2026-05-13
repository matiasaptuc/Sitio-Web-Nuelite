export const site = {
  name: 'Nuelite',
  legalName: 'Nuelite — Clínica estética boutique',
  tagline: 'Tu belleza, elevada. Naturalmente.',
  url: 'https://nuelite.cl',
  description:
    'Clínica estética boutique en Santiago. Tratamientos faciales y corporales no invasivos con tecnología de vanguardia (Emsculpt NEO y Exilis Ultra 360). Método NU — Natural Upgrade.',

  contact: {
    whatsapp: '+56 9 3172 9107',
    whatsappRaw: '56931729107',
    email: 'hola@nuelite.cl',
    instagram: 'https://www.instagram.com/nuelite.cl/',
    instagramHandle: '@nuelite.cl',
    address: 'Av. San Josemaría Escrivá de Balaguer 13105, Vitacura, Santiago',
    addressFull: 'Av. San Josemaría Escrivá de Balaguer 13105, 7690334 Vitacura, Lo Barnechea, Región Metropolitana, Chile',
    addressLocality: 'Vitacura',
    addressRegion: 'Región Metropolitana',
    postalCode: '7690334',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+San+Josemar%C3%ADa+Escriv%C3%A1+de+Balaguer+13105,+Vitacura',
    hours: 'Lun–Vie 10:00–20:00 · Sáb 10:00–14:00',
  },

  agenda: {
    url: 'https://nuelite.site.agendapro.com/cl/sucursal/428043',
  },

  credentials: [
    'FDA approved',
    'Tecnología BTL',
    'Atención personalizada',
  ],

  social: {
    instagram: 'https://www.instagram.com/nuelite.cl/',
  },
} as const;

export type SiteConfig = typeof site;
