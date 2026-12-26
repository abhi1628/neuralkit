// src/components/WordCounter.jsx
import { useTheme } from '../ThemeContext';
import { countWords } from '../utils';

export default function WordCounter({ text, limit }) {
  const { theme } = useTheme();
  const words = countWords(text);
  const pct   = (words / limit) * 100;

  const barColor = () => {
    if (pct >= 100) return 'var(--error)';
    if (pct >= 80)  return 'var(--warning)';
    if (words > 0)  return theme === 'dark' ? '#34d399' : '#047857';
    return 'var(--text-muted)';
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', fontFamily: 'inherit', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
      <span style={{ color: pct >= 100 ? 'var(--error)' : barColor() }}>{words.toLocaleString()}</span>
      <span>/</span>
      <span>{limit.toLocaleString()}</span>
      <span>words</span>
      {pct >= 80 && pct < 100 && (
        <span style={{ color: 'var(--warning)' }}>close to the limit</span>
      )}
      <div style={{ marginLeft: 'auto', width: '80px', height: '4px', background: theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ width: `${Math.min(pct, 100)}%`, height: '100%', background: barColor(), borderRadius: '2px', transition: 'all 0.3s' }} />
      </div>
    </div>
  );
}
