// src/ThemeContext.jsx
import { createContext, useState, useEffect, useContext, useCallback, useMemo } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const getInitialTheme = () => {
    const saved = localStorage.getItem('zeroapi_theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    localStorage.setItem('zeroapi_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    // Explicit document.body overrides removed to guarantee simultaneous CSS transitions.
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

// Mirrors the CSS variables in appStyles.js — keep the two in sync if you change the palette.
export function useThemeStyles() {
  const { theme } = useTheme();
  return useMemo(() => {
    const d = theme === 'dark';
    return {
      isDark: d,
      accent:      d ? '#3cc5ad'               : '#0d6e63',
      accentLight: d ? 'rgba(60,197,173,0.12)' : '#e3f1ee',
      accentGlow:  d ? 'rgba(60,197,173,0.2)'  : 'rgba(13,110,99,0.15)',
      // Old names kept so nothing breaks; they are now flat colours, not gradients/glows.
      gradient:     d ? '#3cc5ad' : '#0d6e63',
      gradientText: d ? '#3cc5ad' : '#0d6e63',
      glow: 'none',
      error:   d ? '#f97066' : '#b42318',
      warning: d ? '#fbbf24' : '#b45309',
      success: d ? '#47cd89' : '#067647',
      bg: {
        primary:   d ? '#141413' : '#fbfaf7',
        secondary: d ? '#1c1c1a' : '#ffffff',
        tertiary:  d ? '#232321' : '#f3f1ec',
        elevated:  d ? '#232321' : '#ffffff',
        code:      d ? '#1a1a18' : '#1f1f1d',
      },
      text: {
        primary:   d ? '#ecebe6' : '#1c1b19',
        secondary: d ? '#c9c7c0' : '#3d3b37',
        muted:     d ? '#9b9890' : '#6b6862',
        inverse:   d ? '#141413' : '#ffffff',
      },
      border: {
        subtle: d ? '#262624' : '#eeebe5',
        medium: d ? '#2f2f2c' : '#e2ded6',
        strong: d ? '#45443f' : '#cfc9bf',
      },
    };
  }, [theme]);
}
