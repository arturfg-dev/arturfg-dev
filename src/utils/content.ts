import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { sortExperiences, type Locale } from './schemas';

const assets = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{webp,avif,png,svg}',
  { eager: true },
);
export function assetImage(path: string): ImageMetadata {
  const image = assets[path];
  if (!image) throw new Error(`Missing image: ${path}`);
  return image.default;
}
export async function getContent(locale: Locale) {
  const [
    profiles,
    allExperiences,
    organizations,
    education,
    certifications,
    skills,
    projects,
  ] = await Promise.all([
    getCollection(
      'profile',
      ({ data }) => data.locale === locale && !data.draft,
    ),
    getCollection(
      'experience',
      ({ data }) => data.locale === locale && !data.draft,
    ),
    getCollection('organizations'),
    getCollection(
      'education',
      ({ data }) => data.locale === locale && !data.draft,
    ),
    getCollection(
      'certifications',
      ({ data }) => data.locale === locale && !data.draft,
    ),
    getCollection(
      'skills',
      ({ data }) => data.locale === locale && !data.draft,
    ),
    getCollection(
      'projects',
      ({ data }) => data.locale === locale && !data.draft,
    ),
  ]);
  const profile = profiles[0]?.data;
  if (!profile) throw new Error(`Missing profile: ${locale}`);
  const org = (key: string) => {
    const entry = organizations.find(({ data }) => data.key === key);
    if (!entry) throw new Error(`Missing organization: ${key}`);
    return entry.data;
  };
  return {
    profile,
    org,
    experiences: sortExperiences(allExperiences.map(({ data }) => data)),
    education: education
      .map(({ data }) => data)
      .sort(
        (a, b) =>
          (b.start ?? '').localeCompare(a.start ?? '') ||
          a.key.localeCompare(b.key),
      ),
    certifications: certifications
      .map(({ data }) => data)
      .sort(
        (a, b) =>
          (b.issued ?? '').localeCompare(a.issued ?? '') ||
          a.name.localeCompare(b.name),
      ),
    skills: skills
      .map(({ data }) => data)
      .sort((a, b) => a.order - b.order || a.key.localeCompare(b.key)),
    projects: projects.sort(
      (a, b) =>
        (a.data.order ?? 99) - (b.data.order ?? 99) ||
        (b.data.date ?? '').localeCompare(a.data.date ?? '') ||
        a.data.key.localeCompare(b.data.key),
    ),
  };
}
export type SiteContent = Awaited<ReturnType<typeof getContent>>;
