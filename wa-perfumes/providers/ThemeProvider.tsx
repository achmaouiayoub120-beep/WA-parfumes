'use client';

import React, { createContext, useContext, useEffect } from 'react';

/**
 * Thème unique WA PERFUMES : champagne/soie (maquette).
 * Le toggle sombre est supprimé ; cette API est conservée pour
 * compatibilité et force toujours le thème clair.
 */
type Theme = 'light';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const VALUE: ThemeContextValue = {
  theme: 'light',
  resolvedTheme: 'light',
  setTheme: () => undefined,
  toggleTheme: () => undefined,
};

const ThemeContext = createContext<ThemeContextValue>(VALUE);

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    try {
      localStorage.removeItem('wa-theme');
    } catch {
      /* stockage indisponible : aucun impact, le thème est forcé */
    }
  }, []);

  return <ThemeContext.Provider value={VALUE}>{children}</ThemeContext.Provider>;
}
