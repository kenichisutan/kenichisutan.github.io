const DATE_FORMAT = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export function formatDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(isoDate));
}
