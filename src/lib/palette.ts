export const PALETTE_CONFIG = {
  modeStorageKey: 'site-mode',
  legacyPaletteStorageKey: 'site-palette',
  legacyThemeStorageKey: 'site-theme',
} as const;

export type PaletteMode = 'light';
export type CarbonTheme = 'g10';

function clearStoredThemeKeys(): void {
  try {
    localStorage.removeItem(PALETTE_CONFIG.modeStorageKey);
    localStorage.removeItem(PALETTE_CONFIG.legacyPaletteStorageKey);
    localStorage.removeItem(PALETTE_CONFIG.legacyThemeStorageKey);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function getMode(): PaletteMode {
  return 'light';
}

export function modeToCarbonTheme(): CarbonTheme {
  return 'g10';
}

export function applyPalette(): void {
  clearStoredThemeKeys();
  document.documentElement.setAttribute('data-theme', modeToCarbonTheme());
}

export function initializePalette(): void {
  applyPalette();
  document.addEventListener('astro:after-swap', applyPalette);
}
