import { useEffect } from 'react';
import type { Theme } from '../hooks/useTheme';

/** Keeps browser tab theme-color meta synced with light/dark toggle. */
export function useThemeMetaSync(theme: Theme) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#08111F' : '#F8FBFF');
    }
  }, [theme]);
}
