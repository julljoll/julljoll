import { expect, test } from '@playwright/test';

test('defaults to Carbon g10 theme in light color scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');
  await expect(page.locator('#theme-toggle')).toHaveCount(0);
  await expect(page.locator('header.carbon-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('header.carbon-page-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('footer.carbon-footer')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

test('stays in Carbon g10 theme even when OS prefers dark color scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');
  await expect(page.locator('#theme-toggle')).toHaveCount(0);
  await expect(page.locator('header.carbon-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('header.carbon-page-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('footer.carbon-footer')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

test('clears any legacy dark mode preference in localStorage and stays in Carbon g10', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('site-mode', 'dark');
  });
  await page.goto('/projects/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');
  await expect(page.evaluate(() => localStorage.getItem('site-mode'))).resolves.toBeNull();
  await expect(page.locator('#theme-toggle')).toHaveCount(0);
  await expect(page.locator('.project-card-primary')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});
