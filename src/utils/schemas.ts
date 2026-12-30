import { z } from 'zod';

export const locales = ['pt-br', 'en'] as const;
export type Locale = (typeof locales)[number];
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const credentialDate = z.union([month, z.iso.date()]);
const url = z
  .url()
  .refine((value) => value.startsWith('https://'), 'Use HTTPS URLs');
const asset = z
  .string()
  .regex(/^\/src\/assets\/[a-zA-Z0-9/_-]+\.(webp|avif|svg|png)$/);
const base = z.strictObject({
  key: z.string().regex(/^[a-z0-9-]+$/),
  locale: z.enum(locales),
  draft: z.boolean().default(false),
});
const experience = base
  .extend({
    organization: z.string(),
    role: z.string(),
    start: month.optional(),
    end: month.optional(),
    status: z.enum(['current', 'past', 'unconfirmed']),
    location: z.string().optional(),
    workModel: z.enum(['remote', 'hybrid', 'onsite']).optional(),
    employmentType: z.enum(['full-time', 'internship']).optional(),
    summary: z.string().min(20).max(500),
    highlights: z.array(z.string()).min(1),
    resumeHighlights: z.array(z.string()).min(1).optional(),
    technologies: z.array(z.string()).min(1),
  })
  .superRefine((entry, ctx) => {
    if (entry.start && entry.end && entry.end < entry.start)
      ctx.addIssue({ code: 'custom', message: 'End date precedes start date' });
    if (entry.status === 'current' && entry.end)
      ctx.addIssue({
        code: 'custom',
        message: 'Current employment cannot have an end date',
      });
    if (entry.status === 'past' && !entry.end)
      ctx.addIssue({
        code: 'custom',
        message: 'Past employment requires an end date',
      });
  });

export const schemas = {
  profile: base.extend({
    name: z.string(),
    headline: z.string(),
    specialty: z.string(),
    summary: z.string().max(500),
    about: z.array(z.string()).min(1),
    locationLabel: z.string(),
    github: url,
    linkedin: url,
    contactEmail: z.email().optional(),
    photo: asset,
    photoAlt: z.string().min(1),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
    seoTitle: z.string().max(65),
    seoDescription: z.string().min(70).max(170),
  }),
  organizations: z.strictObject({
    key: z.string(),
    name: z.string(),
    shortName: z.string(),
    kind: z.enum(['company', 'education', 'issuer']),
    website: url.optional(),
    logo: asset.optional(),
    assetRecord: z.string().optional(),
  }),
  experience,
  education: base
    .extend({
      organization: z.string(),
      degree: z.string(),
      start: month.optional(),
      end: month.optional(),
      completionStatus: z.string().optional(),
    })
    .superRefine((entry, ctx) => {
      if (entry.start && entry.end && entry.end < entry.start)
        ctx.addIssue({
          code: 'custom',
          message: 'Education end date precedes start date',
        });
    }),
  certifications: base
    .extend({
      name: z.string(),
      issuer: z.string(),
      kind: z.enum(['certification', 'course-credential']),
      credentialUrl: url,
      issued: credentialDate.optional(),
      expires: credentialDate.optional(),
      verificationStatus: z.enum(['declared', 'verified']),
      badge: asset.optional(),
      assetRecord: z.string().optional(),
    })
    .superRefine((entry, ctx) => {
      if (
        entry.issued &&
        entry.expires &&
        (entry.expires.slice(0, 7) < entry.issued.slice(0, 7) ||
          (entry.expires.length === 10 &&
            entry.issued.length === 10 &&
            entry.expires < entry.issued))
      )
        ctx.addIssue({
          code: 'custom',
          message: 'Credential expires before issuance',
        });
    }),
  skills: base.extend({
    title: z.string(),
    order: z.number().int(),
    items: z.array(z.string()).min(1),
    code: z.enum(['data', 'cloud', 'code', 'platform', 'delivery', 'ai']),
  }),
  projects: base
    .extend({
      name: z.string(),
      summary: z.string(),
      problem: z.string(),
      approach: z.string(),
      stack: z.array(z.string()).min(1),
      date: month.optional(),
      repository: url.optional(),
      demo: url.optional(),
      image: asset.optional(),
      imageAlt: z.string().optional(),
      order: z.number().optional(),
    })
    .superRefine((entry, ctx) => {
      if (!entry.draft && !entry.repository && !entry.demo)
        ctx.addIssue({
          code: 'custom',
          message: 'Published project needs a public resource',
        });
      if (entry.image && !entry.imageAlt)
        ctx.addIssue({
          code: 'custom',
          message: 'Project image requires alternative text',
        });
    }),
};
export type Experience = z.infer<typeof experience>;

export function sortExperiences<
  T extends Pick<Experience, 'status' | 'start' | 'key'>,
>(entries: T[]): T[] {
  return [...entries].sort(
    (a, b) =>
      Number(b.status === 'current') - Number(a.status === 'current') ||
      (b.start ?? '').localeCompare(a.start ?? '') ||
      a.key.localeCompare(b.key),
  );
}
export function published<T extends { locale: Locale; draft: boolean }>(
  entries: T[],
  locale: Locale,
): T[] {
  return entries.filter((entry) => entry.locale === locale && !entry.draft);
}
