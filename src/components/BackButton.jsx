import { useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

/* The "← Back to ZeroAPI" / "← All …" button used at the top of section pages (same look as Roadmaps, Tutorials, BreakIt). */
export default function BackButton({ to = '/', children = '← Back to ZeroAPI', style }) {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      style={{
        background: isDark ? 'rgba(60,197,173,0.1)' : 'rgba(13,110,99,0.07)',
        border: isDark ? '1px solid rgba(60,197,173,0.25)' : '1px solid rgba(13,110,99,0.2)',
        borderRadius: '8px',
        color: isDark ? '#3cc5ad' : '#0d6e63',
        fontSize: '0.82rem',
        cursor: 'pointer',
        fontFamily: "'IBM Plex Mono',monospace",
        marginBottom: '36px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        fontWeight: 600,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
