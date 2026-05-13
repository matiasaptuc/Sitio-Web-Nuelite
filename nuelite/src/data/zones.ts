export const ZONES = [
  { id: 'rostro', label: 'Rostro', category: 'rostro' },
  { id: 'cuello-escote', label: 'Cuello y escote', category: 'rostro' },
  { id: 'abdomen', label: 'Abdomen', category: 'cuerpo' },
  { id: 'gluteos', label: 'Glúteos', category: 'cuerpo' },
  { id: 'muslos', label: 'Muslos', category: 'cuerpo' },
  { id: 'brazos', label: 'Brazos', category: 'cuerpo' },
  { id: 'papada', label: 'Papada', category: 'rostro' },
  { id: 'pantorrillas', label: 'Pantorrillas', category: 'cuerpo' },
  { id: 'espalda', label: 'Espalda', category: 'cuerpo' },
  { id: 'piernas', label: 'Piernas', category: 'cuerpo' },
  { id: 'rodillas', label: 'Rodillas', category: 'cuerpo' },
] as const;

export type ZoneId = (typeof ZONES)[number]['id'];
export type Category = 'rostro' | 'cuerpo';

export const ZONE_IDS = ZONES.map((z) => z.id) as readonly ZoneId[];

export const labelOfZone = (id: ZoneId): string =>
  ZONES.find((z) => z.id === id)?.label ?? id;
