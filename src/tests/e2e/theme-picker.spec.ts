import { expect, test } from '@playwright/test';

test('defaults to Carbon g10 theme in light color scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');
});

test('defaults to Carbon g10 theme even when OS prefers dark color scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');
});

test('theme toggle switches between Carbon g10 and g100 and persists after reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');

  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g100');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g100');

  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'g10');
});

test('theme toggle stays visible on a phone-sized screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('/');

  await expect(page.locator('#theme-toggle')).toBeVisible();
});
