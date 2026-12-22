// '2026-12' -> 'Dec 2026' or 'December 2026'
export const when = (date: string, month: 'short' | 'long' = 'short') => {
  const [y, m] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month, year: 'numeric', timeZone: 'UTC' });
};
