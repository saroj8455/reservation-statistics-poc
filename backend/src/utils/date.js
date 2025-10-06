export const toISODate = (d) => new Date(d).toISOString();

export function normalizeRange(from, to) {
  const fromDate = new Date(from + 'T00:00:00');
  const toDate = new Date(to + 'T23:59:59');
  return { fromISO: fromDate.toISOString(), toISO: toDate.toISOString() };
}
