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
      accent:      d ? '#34d399'               : '#047857',
      accentLight: d ? 'rgba(52,211,153,0.12)' : '#e7f6ef',
      accentGlow:  d ? 'rgba(52,211,153,0.2)'  : 'rgba(4,120,87,0.15)',
      // Old names kept so nothing breaks; they are now flat colours, not gradients/glows.
      gradient:     d ? '#34d399' : '#047857',
      gradientText: d ? '#34d399' : '#047857',
      glow: 'none',
      error:   d ? '#f97066' : '#b42318',
      warning: d ? '#fb923c' : '#b45309',
      success: d ? '#47cd89' : '#067647',
      bg: {
        primary:   d ? '#0b1412' : '#f7f9f8',
        secondary: d ? '#111d1a' : '#ffffff',
        tertiary:  d ? '#172521' : '#eef3f1',
        elevated:  d ? '#172521' : '#ffffff',
        code:      d ? '#0f1f1a' : '#0f1f1a',
      },
      text: {
        primary:   d ? '#e8f0ed' : '#0f1a17',
        secondary: d ? '#c3d0cb' : '#334155',
        muted:     d ? '#8fa39b' : '#5f6b76',
        inverse:   d ? '#0b1412' : '#ffffff',
      },
      border: {
        subtle: d ? '#182722' : '#e8eeeb',
        medium: d ? '#1f332c' : '#dbe3df',
        strong: d ? '#2f4a40' : '#c3cec9',
      },
    };
  }, [theme]);
}
