import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { schemas } from './utils/schemas';

export const collections = {
  profile: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/profile' }),
    schema: schemas.profile,
  }),
  organizations: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/organizations' }),
    schema: schemas.organizations,
  }),
  experience: defineCollection({
    loader: glob({
      pattern: '**/*.{md,mdx}',
      base: './src/content/experience',
    }),
    schema: schemas.experience,
  }),
  education: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/education' }),
    schema: schemas.education,
  }),
  certifications: defineCollection({
    loader: glob({
      pattern: '**/*.{md,mdx}',
      base: './src/content/certifications',
    }),
    schema: schemas.certifications,
  }),
  skills: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/skills' }),
    schema: schemas.skills,
  }),
  projects: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
    schema: schemas.projects,
  }),
};
