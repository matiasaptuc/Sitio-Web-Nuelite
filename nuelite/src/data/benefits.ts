export const BENEFITS = [
  { id: 'flacidez', label: 'Flacidez' },
  { id: 'grasa-localizada', label: 'Grasa localizada' },
  { id: 'tono-muscular', label: 'Tono muscular' },
  { id: 'glow-facial', label: 'Glow facial' },
  { id: 'lifting', label: 'Lifting' },
  { id: 'celulitis', label: 'Celulitis' },
  { id: 'contorno', label: 'Contorno' },
  { id: 'papada', label: 'Papada' },
  { id: 'definicion', label: 'Definición' },
] as const;

export type BenefitId = (typeof BENEFITS)[number]['id'];

export const BENEFIT_IDS = BENEFITS.map((b) => b.id) as readonly BenefitId[];

export const labelOf = (id: BenefitId): string =>
  BENEFITS.find((b) => b.id === id)?.label ?? id;
