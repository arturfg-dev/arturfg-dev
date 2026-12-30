import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const locale of ['pt-br', 'en']) {
  test(`${locale}: complete accessible page in both themes, navigation and downloads`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', (response) => {
      if (
        response.url().startsWith('http://127.0.0.1') &&
        response.status() >= 400
      )
        errors.push(response.url());
    });
    await page.goto(`/${locale}/`);
    await expect(page.locator('h1')).toContainText('Artur');
    if (await page.locator('#projects').count()) {
      expect(await page.locator('.project-card').count()).toBeGreaterThan(0);
    } else {
      await expect(page.locator('.main-nav a[href="#projects"]')).toHaveCount(
        0,
      );
    }
    expect(await page.locator('.timeline-item').count()).toBeGreaterThan(0);
    if (await page.locator('.timeline-item.is-current').count())
      await expect(page.locator('.timeline-item').first()).toHaveClass(
        /is-current/,
      );
    for (const theme of ['light', 'dark']) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
        localStorage.setItem('theme', value);
      }, theme);
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const accessibility = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(accessibility.violations).toEqual([]);
    }
    const theme = page.locator('[data-theme-toggle]');
    await theme.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const menu = page.locator('[data-menu-toggle]');
    if (await menu.isVisible()) {
      await menu.focus();
      await page.keyboard.press('Enter');
      await expect(menu).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(menu).toBeFocused();
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
      await menu.click();
    }
    await page.locator('[data-nav-link][href="#experience"]').click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/#experience$`));
    const other = locale === 'pt-br' ? 'en' : 'pt-br';
    await page.locator(`[data-locale="${other}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${other}/#experience$`));
    const pdf = await page.request.get(
      `/downloads/artur-guimaraes-${locale}.pdf`,
    );
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()['content-type']).toContain('application/pdf');
    expect((await pdf.body()).subarray(0, 4).toString()).toBe('%PDF');
    expect(errors).toEqual([]);
  });
}
test('keyboard skip, no overflow at narrow widths, screenshots, reduced motion', async ({
  page,
}, info) => {
  await page.goto('/pt-br/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  for (const theme of ['light', 'dark']) {
    await page.evaluate(
      (value) => (document.documentElement.dataset.theme = value),
      theme,
    );
    await page.setViewportSize({
      width: info.project.name === 'mobile' ? 375 : 1440,
      height: 1000,
    });
    await page.screenshot({
      path: `reports/screenshots/${info.project.name}-${theme}.png`,
      fullPage: true,
      animations: 'disabled',
    });
    if (info.project.name === 'desktop') {
      await page.setViewportSize({ width: 768, height: 1000 });
      await page.screenshot({
        path: `reports/screenshots/tablet-${theme}.png`,
        fullPage: true,
        animations: 'disabled',
      });
    }
  }
});

test('system dark theme and theme switching work when storage is unavailable', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  await context.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Storage unavailable');
      },
    });
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(`${baseURL}/en/`);
  expect(
    await page
      .locator('body')
      .evaluate((element) => getComputedStyle(element).backgroundColor),
  ).toBe('rgb(16, 20, 28)');
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(errors).toEqual([]);
  await context.close();
});
test('content and navigation remain usable without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 850 },
  });
  const page = await context.newPage();
  await page.goto(`${baseURL}/en/`);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.main-nav a[href="#experience"]')).toBeVisible();
  await page.locator('.role-details').first().locator('summary').click();
  await expect(
    page.locator('.role-details').first().locator('ul'),
  ).toBeVisible();
  await context.close();
});
test('resume is linear, localized and printable; unknown pages return 404', async ({
  page,
}) => {
  for (const path of ['/pt-br/curriculo/', '/en/resume/']) {
    await page.goto(path);
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.resume-toolbar')).toBeHidden();
    expect(await page.locator('.resume-role h3').count()).toBeGreaterThan(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
  const response = await page.goto('/a-page-that-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('Este caminho');
});
