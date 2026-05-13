import { site } from '@/data/site';

export const AGENDA_BASE = site.agenda.url;

/**
 * Builds the AgendaPro booking URL. The optional service param hook
 * is wired up but the actual AgendaPro query param name is TBD —
 * confirm with the AgendaPro account before relying on it.
 */
export function buildAgendaUrl(opts?: {
  serviceId?: string;
  slug?: string;
  source?: string;
}): string {
  const url = new URL(AGENDA_BASE);
  if (opts?.serviceId) url.searchParams.set('servicio', opts.serviceId);
  url.searchParams.set('utm_source', opts?.source ?? 'site');
  if (opts?.slug) url.searchParams.set('utm_content', opts.slug);
  return url.toString();
}

export function buildWhatsAppUrl(
  number: string,
  message?: string
): string {
  const cleaned = number.replace(/\D/g, '');
  const url = new URL(`https://wa.me/${cleaned}`);
  if (message) url.searchParams.set('text', message);
  return url.toString();
}
