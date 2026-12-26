// src/components/LightEditor.jsx: a small code editor with colours, indents and bracket pairs. The Playground shows it until the full editor arrives; the homepage uses it alone.
import { useEffect, useMemo, useRef } from 'react';
import { highlight, editEnter, editTab, editComment, editType, editBackspace } from '../playgroundCore';

const SYNTAX_CSS = (d) => `
.pgt-kw{color:${d ? '#c4a7ff' : '#1746a2'};font-weight:600}.pgt-ty{color:${d ? '#67e8f9' : '#0e7490'}}.pgt-bi{color:${d ? '#7dd3fc' : '#0369a1'}}
.pgt-fn{color:${d ? '#93c5fd' : '#1d4ed8'}}.pgt-str{color:${d ? '#86efac' : '#15803d'}}.pgt-num{color:${d ? '#fdba74' : '#c2410c'}}
.pgt-com{color:${d ? '#97a3b3' : '#5b6472'};font-style:italic}.pgt-pp{color:${d ? '#f0abfc' : '#a21caf'}}
.pg-ta::selection{background:${d ? 'rgba(130,170,255,0.35)' : 'rgba(27,79,160,0.25)'};color:transparent}
.pg-ta{-webkit-text-fill-color:transparent}
`;

/* ─────────────── editor ─────────────── */
function applyEdit(ta, ed) {
  let done = false;
  try {
    ta.focus();
    ta.setSelectionRange(ed.from, ed.to);
    if (typeof document.execCommand === 'function') done = ed.text === '' ? document.execCommand('delete') : document.execCommand('insertText', false, ed.text);
  } catch { done = false; }
  if (!done) {
    ta.setRangeText(ed.text, ed.from, ed.to, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  ta.setSelectionRange(ed.selStart, ed.selEnd);
}

/** tk: d (dark), text, mute, line, editor (background), mono. Esc and then Tab leaves the editor, so the keyboard is never caught in it. */
export default function LightEditor({ value, onChange, lang, fontSize, tk, onRun, taRef, minHeight = 280 }) {
  const html = useMemo(() => (value.length > 40000 ? value.replace(/&/g, '&amp;').replace(/</g, '&lt;') : highlight(value, lang)), [value, lang]);
  const lines = useMemo(() => value.split('\n').length, [value]);
  const gutterW = String(lines).length * 0.62 + 1.9;
  const shared = {
    fontFamily: tk.mono, fontSize, lineHeight: 1.75, letterSpacing: 0, tabSize: 4, MozTabSize: 4,
    padding: '16px 18px 16px 12px', margin: 0, whiteSpace: 'pre', wordBreak: 'normal', overflowWrap: 'normal', border: 0, boxSizing: 'border-box',
  };

  // typed characters → bracket / quote pairing (native beforeinput so it also works with mobile keyboards)
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return undefined;
    const h = (ev) => {
      if (ev.isComposing || ev.inputType !== 'insertText' || !ev.data || ev.data.length !== 1) return;
      const ed = editType(ta.value, ta.selectionStart, ta.selectionEnd, ev.data, lang);
      if (!ed) return;
      ev.preventDefault();
      if (ed.skip) { ta.setSelectionRange(ed.selStart, ed.selEnd); return; }
      applyEdit(ta, ed);
    };
    ta.addEventListener('beforeinput', h);
    return () => ta.removeEventListener('beforeinput', h);
  }, [lang, taRef]);

  const leaving = useRef(false);
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { leaving.current = true; return; }
    if (e.key === 'Tab' && leaving.current) { leaving.current = false; return; }
    if (e.key !== 'Shift') leaving.current = false;
    const ta = e.currentTarget;
    const mod = e.ctrlKey || e.metaKey;
    if (e.nativeEvent?.isComposing) return;
    if (mod && e.key === 'Enter') { e.preventDefault(); onRun(); return; }
    if (mod && e.key === '/') { e.preventDefault(); applyEdit(ta, editComment(ta.value, ta.selectionStart, ta.selectionEnd, lang)); return; }
    if (e.key === 'Tab' && !mod && !e.altKey) { e.preventDefault(); applyEdit(ta, editTab(ta.value, ta.selectionStart, ta.selectionEnd, lang, e.shiftKey)); return; }
    if (e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) { e.preventDefault(); applyEdit(ta, editEnter(ta.value, ta.selectionStart, ta.selectionEnd, lang)); return; }
    if (e.key === 'Backspace' && !mod && !e.altKey) {
      const ed = editBackspace(ta.value, ta.selectionStart, ta.selectionEnd);
      if (ed) { e.preventDefault(); applyEdit(ta, ed); }
    }
  };

  return (
    <div style={{ display: 'flex', overflowX: 'auto', background: tk.editor, minHeight }}>
      <style>{SYNTAX_CSS(tk.d)}</style>
      <div aria-hidden style={{ ...shared, flex: 'none', width: `${gutterW}em`, textAlign: 'right', color: tk.mute, userSelect: 'none', borderRight: `1px solid ${tk.line}`, padding: '16px 10px 16px 6px', background: tk.d ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.025)' }}>
        {Array.from({ length: lines }, (_, i) => i + 1).join('\n')}
      </div>
      <div style={{ position: 'relative', flex: '1 0 auto', minWidth: 0 }}>
        <pre aria-hidden style={{ ...shared, position: 'relative', color: tk.text, pointerEvents: 'none', minHeight }} dangerouslySetInnerHTML={{ __html: `${html}\n` }} />
        <textarea
          ref={taRef} className="pg-ta code-editor" value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off" aria-label="Code editor. Press Escape and then Tab to leave it."
          style={{ ...shared, position: 'absolute', inset: 0, width: '100%', height: '100%', background: 'transparent', color: 'transparent', caretColor: tk.d ? '#fff' : '#111', resize: 'none', outline: 'none', overflow: 'hidden' }}
        />
      </div>
    </div>
  );
}
