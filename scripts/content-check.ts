import { readdir, readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import matter from 'gray-matter';
import { schemas } from '../src/utils/schemas.ts';
import { editorialErrors } from '../src/utils/validation.ts';

const content: Record<string, { key: string; [field: string]: unknown }[]> = {};
const errors: string[] = [];
for (const [name, schema] of Object.entries(schemas)) {
  content[name] = [];
  const paths = await readdir(`src/content/${name}`, { recursive: true });
  for (const file of paths.filter((path) => /\.mdx?$/.test(path))) {
    const path = join('src/content', name, file);
    const raw = await readFile(path, 'utf8');
    const result = schema.safeParse(matter(raw).data);
    if (!result.success) {
      errors.push(`${path}: ${result.error.message}`);
      continue;
    }
    content[name]!.push(result.data);
    if (/\.ignore\/|\+55\s?\d|javascript:/i.test(raw))
      errors.push(`${path}: private source or unsafe content`);
    for (const field of ['photo', 'logo', 'badge', 'image']) {
      const value = (result.data as Record<string, unknown>)[field];
      if (typeof value === 'string') {
        try {
          await access(`.${value}`);
        } catch {
          errors.push(`${path}: missing ${field}`);
        }
        const inventory = await readFile('docs/ASSETS.md', 'utf8');
        if (!inventory.includes(value.slice(1)))
          errors.push(`${path}: ${field} missing from asset inventory`);
      }
    }
  }
}
errors.push(...editorialErrors(content));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else
  console.log(
    `Content valid: ${Object.values(content).flat().length} entries, 2 locales; no private source dependency.`,
  );
