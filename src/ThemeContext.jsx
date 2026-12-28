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
      accent:      d ? '#8ab4ff'               : '#2459b8',
      accentLight: d ? 'rgba(130,170,255,0.12)' : '#e5edfb',
      accentGlow:  d ? 'rgba(130,170,255,0.2)'  : 'rgba(27,79,160,0.15)',
      // Old names kept so nothing breaks; they are now flat colours, not gradients/glows.
      gradient:     d ? '#8ab4ff' : '#2459b8',
      gradientText: d ? '#8ab4ff' : '#2459b8',
      glow: 'none',
      error:   d ? '#f97066' : '#b42318',
      warning: d ? '#fb923c' : '#8a5a00',
      success: d ? '#47cd89' : '#067647',
      bg: {
        primary:   d ? '#141b28' : '#f3f5f9',
        secondary: d ? '#1c2535' : '#ffffff',
        tertiary:  d ? '#273247' : '#e6ebf4',
        elevated:  d ? '#273247' : '#ffffff',
        code:      d ? '#1e293b' : '#1e293b',
      },
      text: {
        primary:   d ? '#e8edf6' : '#1c2638',
        secondary: d ? '#c3ccdb' : '#455168',
        muted:     d ? '#9ca8bc' : '#5b667c',
        inverse:   d ? '#141b28' : '#ffffff',
      },
      border: {
        subtle: d ? '#232e40' : '#e4e8f0',
        medium: d ? '#334057' : '#d9dfe9',
        strong: d ? '#4a5a75' : '#b9c3d4',
      },
    };
  }, [theme]);
}
