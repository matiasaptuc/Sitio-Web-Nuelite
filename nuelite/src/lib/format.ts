const clpFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

export const formatCLP = (n: number): string => clpFormatter.format(n);

export const formatPriceShort = (n: number): string =>
  `$${n.toLocaleString('es-CL')}`;
