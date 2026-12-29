import { expect, test } from '@playwright/test';

const PROJECT_REPOSITORIES = [
  'https://github.com/julljoll/forensic-chief-compliance-officer',
  'https://github.com/julljoll/IPEDPY',
  'https://github.com/julljoll/JullForensics',
  'https://github.com/julljoll/JullAssist',
  'https://github.com/julljoll/JullEditor',
  'https://github.com/julljoll/sha256.us',
];

test('projects page lists all featured repositories in Spanish', async ({ page }) => {
  await page.goto('/projects/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { name: 'Forensic Chief Compliance Officer (FCCO)' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'IPEDPY' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'JullForensics' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'JullAssist' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'JullEditor' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'SHA256.US · Portal & Ecosistema' })).toBeVisible();
  await expect(page.locator('article.project-card a')).toHaveCount(PROJECT_REPOSITORIES.length);

  for (const [index, repository] of PROJECT_REPOSITORIES.entries()) {
    await expect(page.locator('article.project-card a').nth(index)).toHaveAttribute('href', repository);
    const coverImg = page.locator('article.project-card img').nth(index);
    await expect(coverImg).toBeVisible();
    const dimensions = await coverImg.evaluate((img: HTMLImageElement) => ({
      complete: img.complete,
      width: img.naturalWidth,
      height: img.naturalHeight,
    }));
    expect(dimensions).toEqual({ complete: true, width: 1200, height: 630 });
  }

  const wcUpgraded = await page.evaluate(() => ({
    tile: Boolean(customElements.get('cds-tile')),
    tag: Boolean(customElements.get('cds-tag')),
    callout: Boolean(customElements.get('cds-callout-notification')),
  }));
  expect(wcUpgraded).toEqual({ tile: true, tag: true, callout: true });
});

test('projects are available in English and the colors page is removed from navigation', async ({ page }) => {
  await page.goto('/en/projects/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeVisible();
  await expect(page.locator('article.project-card a')).toHaveCount(PROJECT_REPOSITORIES.length);
  await expect(page.getByRole('link', { name: 'Colors' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Colores' })).toHaveCount(0);
});

test('homepage featured repositories section lists all 6 updated projects with images and none of the retired ones', async ({
  page,
}) => {
  await page.goto('/');
  const reposSection = page.locator('#repositories');
  await expect(reposSection.getByRole('heading', { name: 'Forensic Chief Compliance Officer (FCCO)' })).toBeVisible();
  await expect(reposSection.getByRole('heading', { name: 'IPEDPY' })).toBeVisible();
  await expect(reposSection.getByRole('heading', { name: 'JullForensics' })).toBeVisible();
  await expect(reposSection.getByRole('heading', { name: 'JullAssist' })).toBeVisible();
  await expect(reposSection.getByRole('heading', { name: 'JullEditor' })).toBeVisible();
  await expect(reposSection.getByRole('heading', { name: 'SHA256.US · Portal & Ecosistema' })).toBeVisible();

  await expect(reposSection.locator('img')).toHaveCount(PROJECT_REPOSITORIES.length);
  await expect(page.getByText(/Ulpiano|JullBrain|FotoForense|IPED_SHA256/)).toHaveCount(0);
});
