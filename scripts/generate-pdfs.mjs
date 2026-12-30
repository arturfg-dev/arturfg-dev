import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { startServer } from './serve.mjs';

await mkdir('dist/downloads', { recursive: true });
const server = await startServer();
let browser;
try {
  browser = await chromium.launch();
  for (const [locale, path] of [
    ['pt-br', '/pt-br/curriculo/'],
    ['en', '/en/resume/'],
  ]) {
    const page = await browser.newPage();
    const response = await page.goto(`${server.origin}${path}`);
    if (response?.status() !== 200)
      throw new Error(`Resume route unavailable: ${path}`);
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });
    await page.evaluate(() => document.fonts.ready);
    const output = `dist/downloads/artur-guimaraes-${locale}.pdf`;
    await page.pdf({
      path: output,
      format: 'A4',
      printBackground: false,
      preferCSSPageSize: true,
      tagged: true,
      outline: true,
    });
    const text = execFileSync('pdftotext', ['-layout', output, '-'], {
      encoding: 'utf8',
    });
    const expectedText = await page
      .locator('.resume-document h1, .resume-document h2, .resume-document h3')
      .allTextContents();
    const normalize = (value) =>
      value
        .normalize('NFC')
        .toLocaleLowerCase(locale === 'pt-br' ? 'pt-BR' : 'en')
        .replace(/\s+/g, ' ')
        .trim();
    for (const expected of expectedText) {
      if (!normalize(text).includes(normalize(expected)))
        throw new Error(`PDF text missing: ${expected}`);
    }
    if (/\+\d[\d ()-]{8,}|\.ignore\//.test(text))
      throw new Error('Private data found in PDF');
    const info = execFileSync('pdfinfo', [output], { encoding: 'utf8' });
    const pages = Number(info.match(/^Pages:\s+(\d+)/m)?.[1]);
    if (!pages || pages > 2)
      throw new Error(`Resume must fit in two legible A4 pages: ${pages}`);
    console.log(
      `PDF ${locale}: ${pages} page(s); selectable text and expected content verified.`,
    );
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
