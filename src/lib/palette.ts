export const PALETTE_CONFIG = {
  modeStorageKey: 'site-mode',
  legacyPaletteStorageKey: 'site-palette',
  legacyThemeStorageKey: 'site-theme',
} as const;

export type PaletteMode = 'light' | 'dark';
export type CarbonTheme = 'g10' | 'g100';

function migrateLegacyKeys(): void {
  const legacyPalette = localStorage.getItem(PALETTE_CONFIG.legacyPaletteStorageKey);
  if (legacyPalette !== null) {
    localStorage.removeItem(PALETTE_CONFIG.legacyPaletteStorageKey);
    const legacyMode = legacyPalette.split('-').pop() ?? '';
    if ((legacyMode === 'light' || legacyMode === 'dark') && localStorage.getItem(PALETTE_CONFIG.modeStorageKey) === null) {
      localStorage.setItem(PALETTE_CONFIG.modeStorageKey, legacyMode);
    }
  }
  if (localStorage.getItem(PALETTE_CONFIG.legacyThemeStorageKey) !== null) {
    localStorage.removeItem(PALETTE_CONFIG.legacyThemeStorageKey);
  }
}

export function getMode(): PaletteMode {
  const storedMode = localStorage.getItem(PALETTE_CONFIG.modeStorageKey);
  if (storedMode === 'light' || storedMode === 'dark') return storedMode;
  if (storedMode !== null) localStorage.removeItem(PALETTE_CONFIG.modeStorageKey);
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function modeToCarbonTheme(mode: PaletteMode): CarbonTheme {
  return mode === 'dark' ? 'g100' : 'g10';
}

export function setMode(mode: PaletteMode): void {
  localStorage.setItem(PALETTE_CONFIG.modeStorageKey, mode);
  document.documentElement.setAttribute('data-theme', modeToCarbonTheme(mode));
}

export function toggleMode(): PaletteMode {
  const current = document.documentElement.getAttribute('data-theme');
  const nextMode: PaletteMode = current === 'g100' ? 'light' : 'dark';
  setMode(nextMode);
  return nextMode;
}

export function applyPalette(): void {
  migrateLegacyKeys();
  document.documentElement.setAttribute('data-theme', modeToCarbonTheme(getMode()));
}

export function initializePalette(): void {
  applyPalette();
  document.addEventListener('astro:after-swap', applyPalette);
}
