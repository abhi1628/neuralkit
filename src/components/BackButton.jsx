import { useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

/* The "← Back to ZeroAPI" / "← All …" button used at the top of section pages (same look as Roadmaps, Tutorials, BreakIt). */
export default function BackButton({ to = '/', children = '← Back to ZeroAPI', style }) {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  if (to === '/') return null; // the menu is on every page now
  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      style={{
        background: isDark ? 'rgba(52,211,153,0.1)' : 'rgba(4,120,87,0.07)',
        border: isDark ? '1px solid rgba(52,211,153,0.25)' : '1px solid rgba(4,120,87,0.2)',
        borderRadius: '8px',
        color: isDark ? '#34d399' : '#047857',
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
