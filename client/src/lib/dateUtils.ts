export function formatDateFr(isoDate?: string | null): string {
  if (!isoDate) return '—';
  return new Date(isoDate).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
}
