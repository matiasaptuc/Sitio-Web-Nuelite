import type { BenefitId } from '@/data/benefits';
import type { ZoneId, Category } from '@/data/zones';

export type TreatmentLike = {
  slug: string;
  benefits: readonly BenefitId[];
  zones: readonly ZoneId[];
  category: Category;
  tier: 'flagship' | 'complementary';
};

export type Filters = {
  beneficio?: BenefitId | null;
  zona?: ZoneId | null;
  categoria?: Category | null;
};

export function parseFiltersFromSearchParams(
  searchParams: URLSearchParams
): Filters {
  return {
    beneficio: (searchParams.get('beneficio') as BenefitId | null) || null,
    zona: (searchParams.get('zona') as ZoneId | null) || null,
    categoria: (searchParams.get('categoria') as Category | null) || null,
  };
}

export function applyFilters<T extends TreatmentLike>(
  treatments: T[],
  f: Filters
): T[] {
  return treatments.filter((t) => {
    if (f.beneficio && !t.benefits.includes(f.beneficio)) return false;
    if (f.zona && !t.zones.includes(f.zona)) return false;
    if (f.categoria && t.category !== f.categoria) return false;
    return true;
  });
}
