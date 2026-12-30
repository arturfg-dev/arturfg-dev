import { readFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import matter from 'gray-matter';

const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
await mkdir('public', { recursive: true });
for (const locale of ['pt-br', 'en']) {
  const { data } = matter(
    await readFile(`src/content/profile/${locale}/artur.md`, 'utf8'),
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#10141c"/><path d="M780 0v630m80-630v630m80-630v630m80-630v630m80-630v630M700 100h500M700 180h500M700 260h500M700 340h500M700 420h500M700 500h500" stroke="#273146"/><path d="M760 420h100V180h160v160h180" fill="none" stroke="#a3b7ff" stroke-width="2"/><g fill="#a3b7ff"><circle cx="860" cy="180" r="7"/><circle cx="1020" cy="340" r="7"/></g><text x="80" y="100" fill="#a3b7ff" font-family="sans-serif" font-size="18" letter-spacing="5">DATA ENGINEERING · AWS</text><text x="76" y="280" fill="#f1f4fa" font-family="sans-serif" font-weight="700" font-size="88">${escape(data.name.split(' ')[0])}</text><text x="76" y="380" fill="#f1f4fa" font-family="sans-serif" font-weight="700" font-size="88">${escape(data.name.split(' ').slice(1).join(' '))}<tspan fill="#a3b7ff">.</tspan></text><text x="80" y="455" fill="#b3bdd0" font-family="sans-serif" font-size="28">${escape(data.headline)}</text><path d="M80 520h1040" stroke="#354057"/><text x="80" y="568" fill="#f1f4fa" font-family="sans-serif" font-size="22">arturfg.dev</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`public/og-${locale}.png`);
}
console.log('Original social cards generated: pt-br, en.');
