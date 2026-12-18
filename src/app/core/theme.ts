export type ThemeMode = 'system' | 'light' | 'dark';
const key = 'dv.theme';

export function savedTheme(): ThemeMode {
  try {
    const value = localStorage.getItem(key);
    if (value === 'dark' || value === 'light') return value;
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return 'system';
}

// Color-scheme follows the OS live unless the visitor has chosen an override.
export function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-mode');
  else root.dataset['mode'] = mode;
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    const scheme = meta.dataset['scheme'];
    meta.media =
      mode === 'system' ? `(prefers-color-scheme: ${scheme})` : mode === scheme ? 'all' : 'not all';
  }
}

export function setTheme(mode: ThemeMode): void {
  applyTheme(mode);
  try {
    if (mode === 'system') localStorage.removeItem(key);
    else localStorage.setItem(key, mode);
  } catch {
    // The chosen theme still applies for this page.
  }
}
