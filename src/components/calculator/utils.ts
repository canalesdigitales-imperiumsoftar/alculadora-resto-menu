export const formatCurrency = (num: number): string => {
  return '$' + Math.round(num).toLocaleString('es-AR');
};

export const formatPercent = (num: number): string => {
  return Math.round(num * 100) + '%';
};

export const getPercentColor = (percent: number): string => {
  if (percent < 0.5) return 'text-emerald-400';
  if (percent < 0.8) return 'text-yellow-400';
  return 'text-red-400';
};

export const getStatusInfo = (percent: number): { label: string; className: string } => {
  if (percent <= 0.5) return { label: 'Óptimo', className: 'bg-emerald-500/20 text-emerald-400' };
  if (percent <= 0.8) return { label: 'Atención', className: 'bg-yellow-500/20 text-yellow-400' };
  if (percent <= 1) return { label: 'Crítico', className: 'bg-red-500/20 text-red-400' };
  return { label: 'Escalar', className: 'bg-purple-500/20 text-purple-400' };
};
