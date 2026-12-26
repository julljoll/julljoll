import { join } from 'path';
import { test } from '@playwright/test';

type ColorScheme = 'light' | 'dark';

const COLOR_SCHEMES: ColorScheme[] = ['light', 'dark'];
const SCREENSHOTS_DIRECTORY = 'screenshots';

export function defineScreenshotTests(pageName: string, path: string): void {
  for (const colorScheme of COLOR_SCHEMES) {
    const themeName = colorScheme === 'dark' ? 'g100' : 'g10';
    test(`${pageName} page captures the Carbon ${themeName} screenshot`, async ({ page }) => {
      const outputPath = join(SCREENSHOTS_DIRECTORY, `${pageName}-${themeName}.png`);
      await page.addInitScript((mode) => {
        localStorage.setItem('site-mode', mode);
      }, colorScheme);
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await page.screenshot({ path: outputPath, animations: 'disabled' });
    });
  }
}
