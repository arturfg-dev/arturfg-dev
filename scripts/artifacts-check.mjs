import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { parse } from 'parse5';
import sharp from 'sharp';
import matter from 'gray-matter';

const root = resolve('dist');
const errors = [];
const files = (await readdir(root, { recursive: true })).filter(
  (file) => !file.endsWith('/'),
);
const documents = new Map();
const publicEmails = new Set(
  await Promise.all(
    ['pt-br', 'en'].map(
      async (locale) =>
        matter(await readFile(`src/content/profile/${locale}/artur.md`, 'utf8'))
          .data.contactEmail,
    ),
  ),
);
function nodes(node) {
  return [node, ...(node.childNodes ?? []).flatMap(nodes)];
}
const attr = (node, key) =>
  node.attrs?.find((entry) => entry.name === key)?.value;
for (const file of files) {
  const path = join(root, file);
  if (!(await stat(path)).isFile()) continue;
  if (
    /(^|\/)(\.ignore|\.git|src|node_modules|\.env)|\.mdx?$|\.map$|profile_photo\.png/.test(
      file,
    )
  )
    errors.push(`Private source in artifact: ${file}`);
  if (/\.(html|xml|txt|js|css)$/.test(file)) {
    const body = await readFile(path, 'utf8');
    if (/\+\d[\d ()-]{8,}|\.ignore\//.test(body))
      errors.push(`Private content in artifact: ${file}`);
    if (
      file.endsWith('.html') &&
      [...body.matchAll(/[a-zA-Z0-9.+_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)].some(
        ([email]) => !publicEmails.has(email),
      )
    )
      errors.push(`Email not approved in public profile: ${file}`);
    if (file.endsWith('.html')) documents.set(file, nodes(parse(body)));
  }
  if (/artur.*\.(webp|avif)$/.test(file)) {
    const metadata = await sharp(path).metadata();
    if (metadata.exif || metadata.xmp)
      errors.push(`Metadata in photo: ${file}`);
  }
}
async function destination(url) {
  let path = join(root, decodeURIComponent(url.pathname));
  let info = await stat(path).catch(() => null);
  if (info?.isDirectory()) {
    path = join(path, 'index.html');
    info = await stat(path).catch(() => null);
  }
  return info?.isFile() ? path : null;
}
for (const [file, tree] of documents) {
  const path = file.replace(/index\.html$/, '');
  for (const node of tree) {
    for (const key of ['href', 'src', 'srcset']) {
      const value = attr(node, key);
      if (
        !value ||
        (/^(mailto:|tel:|data:|https?:\/\/)/.test(value) &&
          !value.startsWith('https://arturfg.dev/'))
      )
        continue;
      for (const candidate of key === 'srcset'
        ? value.split(',').map((entry) => entry.trim().split(/\s+/)[0])
        : [value]) {
        const url = new URL(candidate, `https://arturfg.dev/${path}`);
        const target = await destination(url);
        if (!target) {
          errors.push(`${file}: broken ${key} ${candidate}`);
          continue;
        }
        if (url.hash && target.endsWith('.html')) {
          const targetTree = documents.get(target.slice(root.length + 1));
          if (
            !targetTree?.some(
              (entry) =>
                attr(entry, 'id') === decodeURIComponent(url.hash.slice(1)),
            )
          )
            errors.push(`${file}: missing fragment ${candidate}`);
        }
      }
    }
    if (
      node.tagName === 'img' &&
      ((!attr(node, 'alt') && attr(node, 'alt') !== '') ||
        !attr(node, 'width') ||
        !attr(node, 'height'))
    )
      errors.push(`${file}: image requires alt and dimensions`);
  }
}
for (const locale of ['pt-br', 'en']) {
  for (const file of [
    `${locale}/index.html`,
    `downloads/artur-guimaraes-${locale}.pdf`,
    `og-${locale}.png`,
  ])
    if (!files.includes(file)) errors.push(`Missing required file: ${file}`);
  const tree = documents.get(`${locale}/index.html`) ?? [];
  const canonicals = tree.filter(
    (node) => node.tagName === 'link' && attr(node, 'rel') === 'canonical',
  );
  if (
    canonicals.length !== 1 ||
    attr(canonicals[0], 'href') !== `https://arturfg.dev/${locale}/`
  )
    errors.push(`${locale}: incorrect canonical`);
  if (tree.filter((node) => node.tagName === 'h1').length !== 1)
    errors.push(`${locale}: expected one h1`);
  if (
    tree.some((node) => attr(node, 'id') === 'projects') &&
    !tree.some((node) =>
      attr(node, 'class')?.split(' ').includes('project-card'),
    )
  )
    errors.push(`${locale}: empty project section`);
  const scriptSize = (
    await Promise.all(
      tree
        .filter(
          (node) =>
            node.tagName === 'script' &&
            attr(node, 'type') !== 'application/ld+json',
        )
        .map(
          async (node) =>
            gzipSync(
              attr(node, 'src')
                ? await readFile(join(root, attr(node, 'src')))
                : Buffer.from(
                    (node.childNodes ?? [])
                      .map((child) => child.value ?? '')
                      .join(''),
                  ),
            ).length,
        ),
    )
  ).reduce((a, b) => a + b, 0);
  const cssSize = (
    await Promise.all(
      tree
        .filter(
          (node) =>
            node.tagName === 'link' && attr(node, 'rel') === 'stylesheet',
        )
        .map(
          async (node) =>
            gzipSync(await readFile(join(root, attr(node, 'href')))).length,
        ),
    )
  ).reduce((a, b) => a + b, 0);
  if (scriptSize > 15 * 1024 || cssSize > 35 * 1024)
    errors.push(`${locale}: asset budget exceeded`);
  console.log(
    `${locale}: JS ${(scriptSize / 1024).toFixed(1)} KiB gzip; CSS ${(cssSize / 1024).toFixed(1)} KiB gzip.`,
  );
}
for (const file of [
  'robots.txt',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'favicon.svg',
])
  if (!files.includes(file)) errors.push(`Missing ${file}`);
if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else
  console.log(
    'Artifacts valid: routes, fragments, downloads, metadata, images and asset budgets.',
  );
