import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BENEFIT_IDS } from '@/data/benefits';
import { ZONE_IDS } from '@/data/zones';

const TECH = [
  'Emsculpt NEO',
  'Exilis Ultra 360 Facial',
  'Exilis Ultra 360 Corporal',
  'Maderoterapia',
  'Facial Manual',
] as const;

const treatments = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/treatments' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      tech: z.enum(TECH),
      tier: z.enum(['flagship', 'complementary']),
      category: z.enum(['rostro', 'cuerpo']),
      zones: z.array(z.enum(ZONE_IDS as unknown as [string, ...string[]])).min(1),
      benefits: z.array(z.enum(BENEFIT_IDS as unknown as [string, ...string[]])).min(1),
      duration: z.number(),
      sessions: z.object({
        recommended: z.number(),
        min: z.number(),
      }),
      pricePerSession: z.number(),
      pack: z
        .object({
          sessions: z.number(),
          price: z.number(),
          discountPct: z.number(),
        })
        .optional(),
      shortDescription: z.string().max(220),
      heroImage: image().optional(),
      heroImageUrl: z
        .string()
        .optional()
        .refine(
          (val) =>
            !val ||
            val.startsWith('/') ||
            /^https?:\/\//i.test(val),
          'heroImageUrl must be a path starting with / or an http(s) URL'
        ),
      gallery: z.array(image()).default([]),
      howItWorks: z
        .array(
          z.object({
            title: z.string(),
            description: z.string(),
          })
        )
        .default([]),
      faq: z
        .array(z.object({ q: z.string(), a: z.string() }))
        .default([]),
      credentials: z.array(z.string()).default([]),
      agendaproServiceId: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      seo: z
        .object({
          title: z.string().optional(),
          description: z.string().optional(),
        })
        .optional(),
    }),
});

const packs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/packs' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      includes: z
        .array(
          z.object({
            treatment: reference('treatments'),
            sessions: z.number(),
          })
        )
        .min(1),
      price: z.number(),
      benefits: z.array(z.string()).default([]),
      heroImage: image().optional(),
      heroImageUrl: z
        .string()
        .optional()
        .refine(
          (val) =>
            !val ||
            val.startsWith('/') ||
            /^https?:\/\//i.test(val),
          'heroImageUrl must be a path starting with / or an http(s) URL'
        ),
      order: z.number().default(99),
    }),
});

export const collections = { treatments, packs };
