// src/components/MarkdownView.jsx — renders an AI answer: headings, paragraphs, lists, code blocks
// and tables, with **bold** and `inline code`. Built from plain data (lib/markdown.js), never
// innerHTML, so model output cannot inject markup.
import { useMemo } from 'react';
import { parseMarkdown, inlineParts } from '../lib/markdown';

const S = {
  wrap: { display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-primary)', fontSize: '0.92rem', lineHeight: 1.75, textAlign: 'left' },
  heading: { fontWeight: 700, color: 'var(--accent)', marginTop: '6px' },
  code: { margin: 0, padding: '12px 14px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-medium)', borderRadius: '8px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.82rem', lineHeight: 1.6, overflowX: 'auto', whiteSpace: 'pre' },
  inlineCode: { fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.86em', background: 'var(--bg-tertiary)', padding: '1px 5px', borderRadius: '4px' },
  table: { borderCollapse: 'collapse', width: '100%', fontSize: '0.84rem' },
  th: { textAlign: 'left', padding: '7px 10px', borderBottom: '2px solid var(--border-medium)', fontWeight: 600, whiteSpace: 'nowrap' },
  td: { padding: '6px 10px', borderBottom: '1px solid var(--border-subtle)', verticalAlign: 'top' },
};

function Inline({ text }) {
  return inlineParts(text).map((p, i) => (
    p.t === 'bold' ? <strong key={i}>{p.v}</strong>
      : p.t === 'code' ? <code key={i} style={S.inlineCode}>{p.v}</code>
        : <span key={i}>{p.v}</span>
  ));
}

export default function MarkdownView({ text }) {
  const blocks = useMemo(() => parseMarkdown(text), [text]);
  return (
    <div style={S.wrap}>
      {blocks.map((b, i) => {
        if (b.type === 'heading') return <div key={i} style={S.heading}><Inline text={b.text} /></div>;
        if (b.type === 'para') return <p key={i} style={{ margin: 0 }}><Inline text={b.text} /></p>;
        if (b.type === 'list') return <ul key={i} style={{ margin: 0, paddingLeft: '22px' }}>{b.items.map((it, k) => <li key={k} style={{ marginBottom: '4px' }}><Inline text={it} /></li>)}</ul>;
        if (b.type === 'code') return <pre key={i} style={S.code}>{b.text}</pre>;
        if (b.type === 'table') return (
          <div key={i} style={{ overflowX: 'auto' }}>
            <table style={S.table}>
              <thead><tr>{b.head.map((c, k) => <th key={k} style={S.th}><Inline text={c} /></th>)}</tr></thead>
              <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} style={S.td}><Inline text={c} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        );
        return null;
      })}
    </div>
  );
}
