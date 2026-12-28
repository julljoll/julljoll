import { expect, test } from '@playwright/test';

const ALL_SITE_ROUTES = [
  '/',
  '/en/',
  '/projects/',
  '/en/projects/',
  '/experience/',
  '/en/experience/',
  '/blog/',
  '/en/blog/',
  '/blog/ibm-razonamiento-ia-gobernada/',
  '/blog/alcance-dictamen-informatico/',
  '/blog/preservacion-evidencia-digital/',
  '/blog/que-significa-un-hash/',
  '/en/blog/ibm-governed-reasoning-ai/',
  '/tags/',
  '/en/tags/',
  '/tags/ibm/',
  '/en/tags/ibm/',
  '/cookies/',
  '/en/cookies/',
  '/404.html',
  '/en/404/',
];

const ICON_ASSETS = [
  '/favicon.ico',
  '/favicon-32x32.png',
  '/favicon-192x192.png',
  '/apple-touch-icon.png',
  '/assets/logo.webp',
  '/assets/og.png',
];

test('favicon and brand icon assets are served with HTTP 200', async ({ request }) => {
  for (const assetPath of ICON_ASSETS) {
    const response = await request.get(assetPath);
    expect(response.status(), `Expected ${assetPath} to return 200`).toBe(200);
    const body = await response.body();
    expect(body.byteLength, `Expected ${assetPath} to be non-empty`).toBeGreaterThan(0);
  }
});

test('every page includes all favicon links in head and renders the brand icon in header', async ({ page }) => {
  for (const route of ALL_SITE_ROUTES) {
    await page.goto(route);

    await expect(page.locator('head link[rel="icon"][href="/favicon.ico"]'), `favicon.ico on ${route}`).toHaveCount(1);
    await expect(
      page.locator('head link[rel="icon"][sizes="32x32"][href="/favicon-32x32.png"]'),
      `favicon-32x32 on ${route}`,
    ).toHaveCount(1);
    await expect(
      page.locator('head link[rel="icon"][sizes="192x192"][href="/favicon-192x192.png"]'),
      `favicon-192x192 on ${route}`,
    ).toHaveCount(1);
    await expect(
      page.locator('head link[rel="apple-touch-icon"][sizes="180x180"][href="/apple-touch-icon.png"]'),
      `apple-touch-icon on ${route}`,
    ).toHaveCount(1);

    const brandLogo = page.locator('header img.brand-logo');
    await expect(brandLogo, `header brand logo visible on ${route}`).toBeVisible();
    await expect(brandLogo).toHaveAttribute('src', '/assets/logo.webp');

    const loaded = await brandLogo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(loaded, `header brand logo decoded on ${route}`).toBe(true);
  }
});

for (const blogListingRoute of ['/blog/', '/en/blog/']) {
  test(`blog preview images on ${blogListingRoute} match each article cover and OG preview image`, async ({ page }) => {
    await page.goto(blogListingRoute);

    const cards = page.locator('article.carbon-article-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    const previews: { href: string; src: string; alt: string }[] = [];
    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const link = card.locator('a.carbon-article-main');
      const img = card.locator('img[data-post-cover="preview"]');
      await expect(img).toBeVisible();

      const href = await link.getAttribute('href');
      const src = await img.getAttribute('src');
      const alt = await img.getAttribute('alt');
      expect(href).toBeTruthy();
      expect(src).toBeTruthy();
      expect(alt).toBeTruthy();
      previews.push({ href: href!, src: src!, alt: alt! });
    }

    for (const preview of previews) {
      await page.goto(preview.href);

      const heroImg = page.locator('header.article-header img[data-post-cover="hero"]');
      await expect(heroImg).toBeVisible();
      await expect(heroImg).toHaveAttribute('src', preview.src);
      await expect(heroImg).toHaveAttribute('alt', preview.alt);

      const dimensions = await heroImg.evaluate((img: HTMLImageElement) => ({
        complete: img.complete,
        width: img.naturalWidth,
        height: img.naturalHeight,
      }));
      expect(dimensions).toEqual({ complete: true, width: 1200, height: 630 });

      const ogImage = await page.locator('head meta[property="og:image"]').getAttribute('content');
      const twitterImage = await page.locator('head meta[name="twitter:image"]').getAttribute('content');
      expect(ogImage?.endsWith(preview.src)).toBe(true);
      expect(twitterImage?.endsWith(preview.src)).toBe(true);
    }
  });
}
