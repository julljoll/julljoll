import { join } from 'path';
import { test } from '@playwright/test';

const SCREENSHOTS_DIRECTORY = 'screenshots';

export function defineScreenshotTests(pageName: string, path: string): void {
  test(`${pageName} page captures the Carbon g10 screenshot`, async ({ page }) => {
    const outputPath = join(SCREENSHOTS_DIRECTORY, `${pageName}-g10.png`);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(path);
    await page.screenshot({ path: outputPath, animations: 'disabled' });
  });
}
