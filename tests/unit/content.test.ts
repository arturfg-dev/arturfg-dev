import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  schemas,
  published,
  sortExperiences,
  type Experience,
} from '../../src/utils/schemas.ts';
import { editorialErrors } from '../../src/utils/validation.ts';
import { formatMonth, period } from '../../src/utils/dates.ts';

test('current employment sorts first even without date; unknown dates last; no input mutation', () => {
  const entries: Pick<Experience, 'key' | 'status' | 'start'>[] = [
    { key: 'unknown', status: 'past', start: undefined },
    { key: 'tcs', status: 'past', start: '2026-01' },
    { key: 'current', status: 'current', start: undefined },
  ];
  assert.deepEqual(
    sortExperiences(entries).map((entry) => entry.key),
    ['current', 'tcs', 'unknown'],
  );
  assert.equal(entries[0]!.key, 'unknown');
});
test('drafts and other languages are excluded', () => {
  assert.deepEqual(
    published(
      [
        { locale: 'en', draft: false },
        { locale: 'pt-br', draft: false },
        { locale: 'en', draft: true },
      ],
      'en',
    ),
    [{ locale: 'en', draft: false }],
  );
});
const role = {
  key: 'test',
  locale: 'en',
  organization: 'itau',
  role: 'Data Engineer',
  summary: 'Working on data engineering solutions.',
  highlights: ['Developing pipelines'],
  technologies: ['Python'],
  status: 'past',
  start: '2026-01',
  end: '2026-10',
};
test('date/status invariants reject impossible employment chronology', () => {
  assert.equal(schemas.experience.safeParse(role).success, true);
  for (const change of [
    { end: '2025-12' },
    { status: 'current' },
    { end: undefined },
    { start: '2026-13' },
  ])
    assert.equal(
      schemas.experience.safeParse({ ...role, ...change }).success,
      false,
    );
});
test('published projects require a real public resource and image alt', () => {
  const project = {
    key: 'test',
    locale: 'en',
    name: 'Test',
    summary: 'Summary',
    problem: 'Problem',
    approach: 'Approach',
    stack: ['Python'],
  };
  assert.equal(schemas.projects.safeParse(project).success, false);
  assert.equal(
    schemas.projects.safeParse({
      ...project,
      repository: 'https://github.com/example/example',
    }).success,
    true,
  );
  assert.equal(
    schemas.projects.safeParse({
      ...project,
      repository: 'javascript:alert(1)',
    }).success,
    false,
  );
  assert.equal(
    schemas.projects.safeParse({
      ...project,
      draft: true,
      image: '/src/assets/example.webp',
    }).success,
    false,
  );
});
test('editorial validation catches missing language, foreign institution and mismatched factual dates', () => {
  const profiles = [
    { key: 'artur', locale: 'en' },
    { key: 'artur', locale: 'pt-br' },
  ];
  const valid = {
    organizations: [{ key: 'itau' }],
    profile: profiles,
    experience: [{ ...role }, { ...role, locale: 'pt-br' }],
  };
  assert.deepEqual(editorialErrors(valid), []);
  assert.ok(
    editorialErrors({
      ...valid,
      experience: [{ ...role, organization: 'absent' }],
    }).some((error) => error.includes('unknown organization')),
  );
  assert.ok(
    editorialErrors({ ...valid, experience: [role] }).some((error) =>
      error.includes('missing translation'),
    ),
  );
  assert.ok(
    editorialErrors({
      ...valid,
      experience: [role, { ...role, locale: 'pt-br', end: '2026-09' }],
    }).some((error) => error.includes('translated end differs')),
  );
});
test('month-only dates format without local timezone drift or invented completion dates', () => {
  assert.match(formatMonth('2026-11', 'en'), /Nov.*2026/);
  assert.match(
    period({ start: '2026-11', status: 'current' }, 'pt-br'),
    /2026 — atual/,
  );
  assert.equal(formatMonth(undefined, 'en'), 'Date to be confirmed');
});

test('unknown frontmatter fields and impossible credential calendar dates are rejected', () => {
  assert.equal(
    schemas.experience.safeParse({ ...role, strt: '2026-01' }).success,
    false,
  );
  const credential = {
    key: 'test',
    locale: 'en',
    name: 'Credential',
    issuer: 'aws',
    kind: 'certification',
    credentialUrl: 'https://example.com/credential',
    verificationStatus: 'declared',
  };
  assert.equal(
    schemas.certifications.safeParse({ ...credential, issued: '2026-02-30' })
      .success,
    false,
  );
  assert.equal(
    schemas.certifications.safeParse({ ...credential, issued: '2026-02-28' })
      .success,
    true,
  );
  assert.equal(
    schemas.certifications.safeParse({
      ...credential,
      issued: '2026-02-28',
      expires: '2026-02',
    }).success,
    true,
  );
  assert.equal(
    schemas.certifications.safeParse({
      ...credential,
      issued: '2026-02-28',
      expires: '2026-02-27',
    }).success,
    false,
  );
});
