// components/ChannelBanner.jsx: the box at the end of an article that points to the author's YouTube channel.
// There are no affiliate links on the site. If one is added, label it and say so in src/data/privacyContent.js.
const CHANNEL = {
  name: 'pyofpython on YouTube',
  url: 'https://www.youtube.com/@pyofpython9668',
  cta: 'Watch video tutorials →',
  label: 'From the author',
  icon: '▶️',
  color: '#047857',
  bgLight: 'rgba(4,120,87,0.05)',
  bgDark: 'rgba(52,211,153,0.08)',
  borderLight: 'rgba(4,120,87,0.18)',
  borderDark: 'rgba(52,211,153,0.25)',
  desc: 'Step-by-step coding walkthroughs on @pyofpython.'
};

export default function ChannelBanner({ slug, theme }) {
  const isDark = theme === 'dark';
  const bg = isDark ? CHANNEL.bgDark : CHANNEL.bgLight;
  const border = isDark ? CHANNEL.borderDark : CHANNEL.borderLight;

  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '14px',
      padding: '20px 24px',
      margin: '32px 0',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      transition: 'all 0.2s',
      cursor: 'pointer'
    }}
    onClick={() => {
      window.open(CHANNEL.url, '_blank', 'noopener,noreferrer');
      if (window.gtag) window.gtag('event', 'channel_click', { slug });
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = isDark ? '0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.1)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>

      <div style={{
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        background: CHANNEL.color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.4rem',
        flexShrink: 0
      }}>{CHANNEL.icon}</div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '6px'
        }}>
          <div>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.62rem',
              color: CHANNEL.color,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 700
            }}>{CHANNEL.label}</span>
            <div style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontWeight: 700,
              fontSize: '1rem',
              color: isDark ? '#fff' : '#1a1a1a',
              marginTop: '2px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap'
            }}>
              {CHANNEL.name}
            </div>
          </div>
          <span style={{
            background: 'linear-gradient(135deg, ' + CHANNEL.color + ', ' + CHANNEL.color + '88)',
            color: '#fff',
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.72rem',
            fontWeight: 700,
            padding: '6px 14px',
            borderRadius: '8px',
            maxWidth: '100%',
            overflowWrap: 'anywhere'
          }}>{CHANNEL.cta}</span>
        </div>
        <p style={{
          fontSize: '0.82rem',
          color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
          lineHeight: 1.6,
          margin: 0
        }}>{CHANNEL.desc}</p>
      </div>
    </div>
  );
}
