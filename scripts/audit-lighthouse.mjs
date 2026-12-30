import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { startServer } from './serve.mjs';

await mkdir('reports/lighthouse', { recursive: true });
const server = await startServer();
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: [
    '--headless',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
  ],
});
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const summary = {
  timestamp: new Date().toISOString(),
  node: process.version,
  results: [],
};
let failed = false;
try {
  for (const locale of ['pt-br', 'en']) {
    for (const device of ['mobile', 'desktop']) {
      const samples = [];
      for (let run = 1; run <= 3; run++) {
        const result = await lighthouse(`${server.origin}/${locale}/`, {
          port: chrome.port,
          logLevel: 'error',
          output: ['json', 'html'],
          onlyCategories: categories,
          ...(device === 'desktop' ? { preset: 'desktop' } : {}),
        });
        if (!result?.lhr) throw new Error('Lighthouse produced no result');
        const prefix = `reports/lighthouse/${locale}-${device}-${run}`;
        await writeFile(`${prefix}.json`, result.report[0]);
        await writeFile(`${prefix}.html`, result.report[1]);
        const scores = Object.fromEntries(
          categories.map((key) => [
            key,
            Math.round(result.lhr.categories[key].score * 100),
          ]),
        );
        samples.push(scores);
        console.log(`${locale} ${device} #${run}: ${JSON.stringify(scores)}`);
        summary.lighthouseVersion = result.lhr.lighthouseVersion;
        summary.browserUserAgent = result.lhr.environment.hostUserAgent;
      }
      const medians = Object.fromEntries(
        categories.map((key) => [
          key,
          samples.map((sample) => sample[key]).sort((a, b) => a - b)[1],
        ]),
      );
      summary.results.push({ locale, device, samples, medians });
      if (Object.values(medians).some((score) => score < 96)) failed = true;
    }
  }
} finally {
  await chrome.kill();
  await server.close();
  await writeFile(
    'reports/lighthouse/summary.json',
    JSON.stringify(summary, null, 2),
  );
}
console.log(
  `Lighthouse median gate (≥96 in every category/locale/device): ${failed ? 'FAILED' : 'PASSED'}`,
);
if (failed) process.exitCode = 1;
