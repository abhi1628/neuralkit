// src/components/LineNumbers.jsx
export default function LineNumbers({ code }) {
  const count = (code || '').split('\n').length;
  return (
    <div style={{ userSelect: 'none', paddingRight: '12px', textAlign: 'right', color: 'rgba(255,255,255,0.2)', fontFamily: 'inherit', fontSize: '0.86rem', lineHeight: '1.6', minWidth: '32px' }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>{i + 1}</div>
      ))}
    </div>
  );
}
