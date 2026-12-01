// src/components/Logo.jsx
// The ZeroAPI "round-trip zero": the 0 drawn as an API call — request out across the top, response back across the bottom.
// Both pieces use currentColor, so they follow the theme (set `color` on a parent, or pass `zeroColor`).

const zeroPaths = (sw) => (
  <>
    <path d="M29.6 52.7A14 21 0 0 1 27.7 12.0 M21.4 10.2L27.7 12.0L25.2 18.1" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34.4 11.3A14 21 0 0 1 36.3 52.0 M42.6 53.8L36.3 52.0L38.8 45.9" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

/** The symbol on its own (favicon, app icon, avatar). */
export function ZeroMark({ size = 24, title }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {zeroPaths(6.5)}
    </svg>
  );
}

/** "Zer0API" — the round-trip zero sits in the word at cap height. Size it with font-size. */
export function Wordmark({ zeroColor = 'var(--accent)', style }) {
  return (
    <span role="img" aria-label="ZeroAPI" style={{ display: 'inline-flex', alignItems: 'baseline', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.02em', ...style }}>
      <span aria-hidden="true">Zer</span>
      <svg viewBox="14 8 36 48" aria-hidden="true" style={{ width: '0.6em', height: '0.8em', margin: '0 0.03em -0.05em', color: zeroColor, flexShrink: 0 }}>
        {zeroPaths(7.5) /* heavier inside the word, to match bold letters */}
      </svg>
      <span aria-hidden="true">API</span>
    </span>
  );
}
