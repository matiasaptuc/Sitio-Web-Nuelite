export const navLinks = [
  { label: 'Tratamientos', href: '/tratamientos' },
  { label: 'Método NU', href: '/metodo-nu' },
  { label: 'Packs', href: '/packs' },
  { label: 'Productos', href: '/productos' },
  { label: 'Contacto', href: '/contacto' },
] as const;

export const footerLinks = {
  servicios: [
    { label: 'Tratamientos faciales', href: '/tratamientos?categoria=rostro' },
    { label: 'Tratamientos corporales', href: '/tratamientos?categoria=cuerpo' },
    { label: 'Packs combinados', href: '/packs' },
    { label: 'Productos', href: '/productos' },
  ],
  nuelite: [
    { label: 'Método NU', href: '/metodo-nu' },
    { label: 'Agenda', href: '/agenda' },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Preguntas frecuentes', href: '/faq' },
  ],
} as const;
