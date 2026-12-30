import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { parse } from 'parse5';

const urls = new Set();
function visit(node) {
  const href = node.attrs?.find((entry) => entry.name === 'href')?.value;
  if (
    node.tagName === 'a' &&
    href?.startsWith('https://') &&
    !href.startsWith('https://arturfg.dev')
  )
    urls.add(href);
  for (const child of node.childNodes ?? []) visit(child);
}
visit(parse(await readFile('dist/pt-br/index.html', 'utf8')));
const results = [];
for (const url of urls) {
  try {
    let response = await fetch(url, {
      method: 'HEAD',
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 405)
      response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    results.push({
      url,
      status: response.status,
      outcome: response.ok
        ? 'reachable'
        : [404, 410].includes(response.status)
          ? 'broken'
          : 'restricted-or-unconfirmed',
    });
    await response.body?.cancel();
  } catch {
    results.push({ url, status: null, outcome: 'unconfirmed' });
  }
}
await mkdir('reports', { recursive: true });
await writeFile(
  'reports/external-links.json',
  JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2),
);
console.log(results);
if (results.some((entry) => entry.outcome === 'broken')) process.exitCode = 1;
