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
      accent:      d ? '#ffc933'               : '#1746a2',
      accentLight: d ? 'rgba(130,170,255,0.12)' : '#e8eefb',
      accentGlow:  d ? 'rgba(130,170,255,0.2)'  : 'rgba(27,79,160,0.15)',
      // Old names kept so nothing breaks; they are now flat colours, not gradients/glows.
      gradient:     d ? '#ffc933' : '#1746a2',
      gradientText: d ? '#ffc933' : '#1746a2',
      glow: 'none',
      error:   d ? '#f97066' : '#b42318',
      warning: d ? '#fb923c' : '#8a5a00',
      success: d ? '#47cd89' : '#067647',
      bg: {
        primary:   d ? '#0a1024' : '#f5f7fc',
        secondary: d ? '#111937' : '#ffffff',
        tertiary:  d ? '#1a2449' : '#e9eef8',
        elevated:  d ? '#1a2449' : '#ffffff',
        code:      d ? '#0f1833' : '#0f1833',
      },
      text: {
        primary:   d ? '#e8ecf7' : '#0d1430',
        secondary: d ? '#c2cae0' : '#36405c',
        muted:     d ? '#98a3c2' : '#57607c',
        inverse:   d ? '#0a1024' : '#ffffff',
      },
      border: {
        subtle: d ? '#182145' : '#e6e9f2',
        medium: d ? '#243060' : '#d8ddeb',
        strong: d ? '#3a4980' : '#bac3d8',
      },
    };
  }, [theme]);
}
