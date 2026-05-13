# Nuelite — Sitio Web

Sitio web boutique para Nuelite, clínica estética en Santiago. Estética editorial inspirada en Shopify Wonder + javierazaror.com.

## Stack

- **Astro 5** (static, SEO-optimizado)
- **Tailwind CSS v4** (tokens en `src/styles/global.css`)
- **TypeScript** strict
- **Content Collections** para tratamientos y packs (MDX/Markdown)
- **React 19** solo en islas interactivas (filtro de tratamientos, mobile menu)
- **Fraunces + Inter** vía Fontsource (self-hosted)

## Estructura

```
src/
├── content/           # tratamientos + packs (markdown)
├── content.config.ts  # zod schemas
├── data/              # site, nav, benefits, zones
├── lib/               # agendapro, format, filter helpers
├── styles/            # global.css (tokens + tailwind)
├── layouts/
├── components/
│   ├── ui/            # Button, Badge, Container, Section, Logo, Icon
│   ├── nav/           # Header, MobileMenu (island)
│   ├── shared/        # Footer, SEO, WhatsAppFloat, AgendarButton, FaqAccordion
│   ├── home/          # Hero, MetodoNU, Tratamientos, ResultsStrip, Why, Testimonios, IG, FAQ
│   └── treatments/    # Card, Filter (island), HowItWorks, PriceCard, BenefitInfographic
└── pages/             # rutas
```

## Comandos

```bash
npm install    # instalar dependencias
npm run dev    # http://localhost:4321
npm run build  # build estático en dist/
npm run preview
```

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Home con Hero, Método NU, Tratamientos, Why, Testimonios, IG, FAQ |
| `/tratamientos` | Catálogo con filtro SSG-first (URL params) |
| `/tratamientos/[slug]` | Detalle con cómo funciona, beneficios, precio, FAQ |
| `/packs` | 3 packs combinados con descuento |
| `/packs/[slug]` | Detalle de pack con tratamientos incluidos |
| `/metodo-nu` | Storytelling del Natural Upgrade |
| `/faq` | FAQ global agrupada por temas |
| `/agenda` | Iframe AgendaPro + info logística |
| `/contacto` | WhatsApp, IG, email, dirección |
| `/productos` | Placeholder "Próximamente" |
| `/404` | Página de error |

## Paleta

```
--color-cream: #FBF7EF   /* fondo */
--color-sand:  #F0E7D7   /* superficies */
--color-clay:  #BAA799   /* acentos cálidos */
--color-ink:   #323232   /* texto/CTAs primarios */
--color-wine:  #6B2C2C   /* hover, badges premium */
--color-line:  #E7DECD   /* divisores */
```

## Próximos pasos (v2)

- Recomendador interactivo de tratamiento (estilo Scentbird)
- Catálogo de productos físicos cuando lance la línea
- Feed real de Instagram (oEmbed o Meta Graph API)
- Blog educativo en `/blog`
- Integración con Meta Pixel (placeholder ya configurado en SEO)

## Sustituir antes de producción

- Imágenes: actualmente stock de Unsplash. Reemplazar con fotos reales del centro y casos antes/después (referencia: campos `heroImageUrl` en los frontmatter de `src/content/treatments`).
- Número de WhatsApp en `src/data/site.ts` (`contact.whatsapp` y `contact.whatsappRaw`).
- Dirección exacta en `src/data/site.ts` (`contact.address`).
- Email real en `src/data/site.ts` (`contact.email`).
- OG image default en `public/og-default.jpg` (1200×630px).
- Verificar parámetro de AgendaPro para `?servicio=` en `src/lib/agendapro.ts` (actualmente con TODO).
- Insertar Meta Pixel ID cuando la cuenta de ads esté lista.

## Deploy

Configurado para Vercel/Netlify (sin adapter, salida estática). Para Vercel:

```bash
npm i -g vercel
vercel
```

El sitemap se genera en `/sitemap-index.xml`.

## Performance esperada

- Bundle JS inicial: ~190KB gzip (React + filter island + mobile menu)
- HTML inicial: ~5–30KB por página
- Imágenes: stock externo lazy-loaded; al sustituir por imágenes locales, Astro las optimizará a AVIF/WebP automáticamente
- Fonts: variable Fraunces + Inter self-hosted (~50KB woff2 cada uno)
