import type { Locale } from './schemas.ts';

export function formatMonth(value: string | undefined, locale: Locale): string {
  if (!value)
    return locale === 'pt-br' ? 'Data a confirmar' : 'Date to be confirmed';
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'pt-br' ? 'pt-BR' : 'en', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year!, month! - 1, 1)));
}

export function formatCredentialDate(value: string, locale: Locale): string {
  if (value.length === 7) return formatMonth(value, locale);
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'pt-br' ? 'pt-BR' : 'en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year!, month! - 1, day!)));
}

export function period(
  entry: { start?: string; end?: string; status?: string },
  locale: Locale,
): string {
  const end =
    entry.status === 'current'
      ? locale === 'pt-br'
        ? 'atual'
        : 'present'
      : formatMonth(entry.end, locale);
  return `${formatMonth(entry.start, locale)} — ${end}`;
}
