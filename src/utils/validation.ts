import { locales } from './schemas.ts';

type RecordData = {
  key: string;
  locale?: string;
  draft?: boolean;
  [field: string]: unknown;
};
export function editorialErrors(
  collections: Record<string, RecordData[]>,
): string[] {
  const errors: string[] = [];
  const organizations = new Set(
    (collections.organizations ?? []).map((entry) => entry.key),
  );
  for (const [name, entries] of Object.entries(collections)) {
    const ids = new Set<string>();
    for (const entry of entries) {
      const id = `${entry.key}:${entry.locale ?? ''}`;
      if (ids.has(id)) errors.push(`${name}: duplicate ${id}`);
      ids.add(id);
      for (const field of ['organization', 'issuer']) {
        if (
          typeof entry[field] === 'string' &&
          !organizations.has(entry[field])
        )
          errors.push(`${name}/${entry.key}: unknown ${field}`);
      }
    }
    if (name === 'organizations') continue;
    for (const key of new Set(
      entries.filter((entry) => !entry.draft).map((entry) => entry.key),
    )) {
      const pair = entries.filter((entry) => entry.key === key && !entry.draft);
      if (
        !locales.every((locale) =>
          pair.some((entry) => entry.locale === locale),
        )
      )
        errors.push(`${name}/${key}: missing translation`);
      for (const field of [
        'start',
        'end',
        'status',
        'organization',
        'issuer',
        'issued',
        'expires',
        'credentialUrl',
        'technologies',
        'stack',
        'repository',
        'demo',
        'image',
        'badge',
        'photo',
        'verificationStatus',
      ]) {
        if (new Set(pair.map((entry) => JSON.stringify(entry[field]))).size > 1)
          errors.push(`${name}/${key}: translated ${field} differs`);
      }
    }
  }
  for (const locale of locales) {
    if (
      (collections.profile ?? []).filter(
        (entry) => entry.locale === locale && !entry.draft,
      ).length !== 1
    )
      errors.push(`${locale}: exactly one public profile required`);
    if (
      (collections.experience ?? []).filter(
        (entry) =>
          entry.locale === locale && !entry.draft && entry.status === 'current',
      ).length > 1
    )
      errors.push(`${locale}: multiple current positions`);
  }
  return [...new Set(errors)];
}
