import { useEffect, useMemo, useState } from 'react';
import { BENEFITS, type BenefitId } from '@/data/benefits';
import { ZONES, type ZoneId, type Category } from '@/data/zones';

type Treatment = {
  slug: string;
  name: string;
  tagline: string;
  tech: string;
  category: Category;
  tier: 'flagship' | 'complementary';
  zones: ZoneId[];
  benefits: BenefitId[];
  duration: number;
  sessions: number;
  pricePerSession: number;
  imageUrl?: string;
};

type Props = {
  treatments: Treatment[];
  initialBeneficio: BenefitId | null;
  initialZona: ZoneId | null;
  initialCategoria: Category | null;
};

export default function TreatmentFilter({
  treatments,
  initialBeneficio,
  initialZona,
  initialCategoria,
}: Props) {
  const [beneficio, setBeneficio] = useState<BenefitId | null>(initialBeneficio);
  const [zona, setZona] = useState<ZoneId | null>(initialZona);
  const [categoria, setCategoria] = useState<Category | null>(initialCategoria);

  // Sync URL with state
  useEffect(() => {
    const url = new URL(window.location.href);
    if (beneficio) url.searchParams.set('beneficio', beneficio);
    else url.searchParams.delete('beneficio');
    if (zona) url.searchParams.set('zona', zona);
    else url.searchParams.delete('zona');
    if (categoria) url.searchParams.set('categoria', categoria);
    else url.searchParams.delete('categoria');
    window.history.replaceState({}, '', url.toString());
  }, [beneficio, zona, categoria]);

  const filtered = useMemo(() => {
    return treatments.filter((t) => {
      if (beneficio && !t.benefits.includes(beneficio)) return false;
      if (zona && !t.zones.includes(zona)) return false;
      if (categoria && t.category !== categoria) return false;
      return true;
    });
  }, [treatments, beneficio, zona, categoria]);

  // Show zones that are relevant based on active category
  const availableZones = useMemo(() => {
    if (!categoria) return ZONES;
    return ZONES.filter((z) => z.category === categoria);
  }, [categoria]);

  const hasFilters = !!(beneficio || zona || categoria);

  const formatPrice = (n: number) =>
    `$${n.toLocaleString('es-CL')}`;

  return (
    <div>
      {/* Filter chips */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow text-ink-soft mr-2">Categoría</span>
          <Chip
            active={categoria === null}
            onClick={() => {
              setCategoria(null);
              setZona(null);
            }}
          >
            Todos
          </Chip>
          <Chip
            active={categoria === 'rostro'}
            onClick={() => {
              setCategoria('rostro');
              setZona(null);
            }}
          >
            Rostro
          </Chip>
          <Chip
            active={categoria === 'cuerpo'}
            onClick={() => {
              setCategoria('cuerpo');
              setZona(null);
            }}
          >
            Cuerpo
          </Chip>
        </div>

        <div className="flex flex-wrap items-start gap-2">
          <span className="eyebrow text-ink-soft mr-2 mt-1.5">Beneficio</span>
          {BENEFITS.map((b) => (
            <Chip
              key={b.id}
              active={beneficio === b.id}
              onClick={() =>
                setBeneficio(beneficio === b.id ? null : (b.id as BenefitId))
              }
            >
              {b.label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-start gap-2">
          <span className="eyebrow text-ink-soft mr-2 mt-1.5">Zona</span>
          {availableZones.map((z) => (
            <Chip
              key={z.id}
              active={zona === z.id}
              onClick={() => setZona(zona === z.id ? null : (z.id as ZoneId))}
            >
              {z.label}
            </Chip>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-line">
          <p className="text-sm text-ink-soft">
            <span className="text-ink font-medium">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'tratamiento' : 'tratamientos'}
            {hasFilters && ' encontrados'}
          </p>
          {hasFilters && (
            <button
              onClick={() => {
                setBeneficio(null);
                setZona(null);
                setCategoria(null);
              }}
              className="text-sm text-ink-soft underline underline-offset-4 hover:text-ink transition"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-20">
            <p className="font-display text-3xl mb-2" style={{ fontVariationSettings: "'opsz' 40" }}>
              Sin resultados
            </p>
            <p className="text-ink-soft">
              Prueba quitando algún filtro o conversemos por WhatsApp.
            </p>
          </div>
        ) : (
          filtered.map((t, i) => (
            <a
              key={t.slug}
              href={`/tratamientos/${t.slug}`}
              className="group relative flex flex-col bg-cream rounded-lg overflow-hidden border border-line/60 hover:border-ink/40 transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                {t.imageUrl ? (
                  <img
                    src={t.imageUrl}
                    alt={`${t.name} — ${t.tech}`}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="w-full h-full grid place-items-center text-clay text-xs uppercase tracking-widest">
                    Foto {t.name}
                  </div>
                )}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 text-[11px] tracking-[0.14em] uppercase font-medium rounded-full border bg-sand text-ink border-clay/30">
                    {t.tech}
                  </span>
                  {t.tier === 'flagship' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 text-[11px] tracking-[0.14em] uppercase font-medium rounded-full border bg-ink text-cream border-ink">
                      Flagship
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6 flex flex-col gap-4 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3
                    className="font-display text-2xl tracking-tight leading-tight"
                    style={{ fontVariationSettings: "'opsz' 40", fontFamily: 'var(--font-display)' }}
                  >
                    {t.name}
                  </h3>
                  <span className="eyebrow text-clay shrink-0 mt-2">
                    {t.category === 'rostro' ? 'Rostro' : 'Cuerpo'}
                  </span>
                </div>
                <p className="text-[15px] text-ink-soft leading-snug line-clamp-2">{t.tagline}</p>

                <div className="mt-auto pt-4 border-t border-line/60 flex items-end justify-between gap-3">
                  <div>
                    <p className="eyebrow text-ink-soft text-[10px]">Desde</p>
                    <p
                      className="text-xl tracking-tight mt-1"
                      style={{ fontFamily: 'var(--font-display)', fontVariationSettings: "'opsz' 24" }}
                    >
                      {formatPrice(t.pricePerSession)}
                      <span className="text-xs text-ink-soft tracking-tight ml-1" style={{ fontFamily: 'var(--font-body)' }}>/ sesión</span>
                    </p>
                  </div>
                  <div className="text-right text-[12px] text-ink-soft tracking-tight space-y-0.5">
                    <p>{t.duration} min</p>
                    <p>{t.sessions} sesiones</p>
                  </div>
                </div>
              </div>
            </a>
          ))
        )}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center h-9 px-4 rounded-full text-sm tracking-tight border transition-all duration-300 ${
        active
          ? 'bg-ink text-cream border-ink'
          : 'bg-transparent text-ink border-ink/15 hover:border-ink hover:bg-sand/50'
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}
