// src/components/PlaygroundEditor.jsx — CodeMirror 6 editor for the Code Playground.
//
// Loaded lazily (CodePlayground shows its lightweight editor until this arrives), so the home page
// does not pay for CodeMirror until someone scrolls to the playground.
//
//  • Syntax highlighting, autocomplete (Ctrl+Space), bracket matching and auto-close, code folding,
//    search and replace (Ctrl+F), multiple selections, undo/redo, Ctrl+/ comment, Ctrl+Enter run
//  • Error lines from the last run are marked in red; the parent can jump to a line (apiRef.goToLine)
//  • On touch devices, a key bar (Tab, brackets, symbols phone keyboards hide, undo/redo) that stays in view

import { useEffect, useRef } from 'react';
import { EditorState, Compartment, StateField, StateEffect, Annotation, Prec } from '@codemirror/state';
import {
  EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection,
  Decoration, highlightSpecialChars, rectangularSelection,
} from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab, indentMore, indentLess, undo, redo } from '@codemirror/commands';
import {
  indentOnInput, bracketMatching, foldGutter, foldKeymap, syntaxHighlighting, HighlightStyle, indentUnit,
} from '@codemirror/language';
import {
  closeBrackets, closeBracketsKeymap, autocompletion, completionKeymap, completeAnyWord, completeFromList,
} from '@codemirror/autocomplete';
import { searchKeymap, highlightSelectionMatches } from '@codemirror/search';
import { tags as t } from '@lezer/highlight';
import { completionWords, indentUnit as indentFor } from '../playgroundCore';

const External = Annotation.define(); // marks changes that came from the parent (example loaded, fix applied…)

/* ── error-line marking ── */
const setErrorLines = StateEffect.define();
const errorMark = Decoration.line({ attributes: { class: 'cm-errorLine', title: 'The last run reported an error on this line' } });
const errorField = StateField.define({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const e of tr.effects) {
      if (!e.is(setErrorLines)) continue;
      const doc = tr.state.doc;
      const marks = [...new Set(e.value)].filter((n) => n >= 1 && n <= doc.lines).sort((a, b) => a - b)
        .map((n) => errorMark.range(doc.line(n).from));
      deco = Decoration.set(marks);
    }
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});

/* ── visualiser: the line the current step is on ── */
const setStepLine = StateEffect.define();
const stepMark = Decoration.line({ attributes: { class: 'cm-stepLine' } });
const stepField = StateField.define({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const e of tr.effects) {
      if (!e.is(setStepLine)) continue;
      const n = e.value;
      deco = n >= 1 && n <= tr.state.doc.lines ? Decoration.set([stepMark.range(tr.state.doc.line(n).from)]) : Decoration.none;
    }
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});

// Each language grammar is its own small download, fetched the first time that language is used.
const LANG_LOADERS = {
  python: () => import('@codemirror/lang-python').then((m) => m.python()),
  c: () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
  cpp: () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
  java: () => import('@codemirror/lang-java').then((m) => m.java()),
  javascript: () => import('@codemirror/lang-javascript').then((m) => m.javascript()),
  typescript: () => import('@codemirror/lang-javascript').then((m) => m.javascript({ typescript: true })),
};
const loadLanguage = (lang) => (LANG_LOADERS[lang] || LANG_LOADERS.javascript)().catch(() => []);

function completionFor(lang) {
  // Python's language package already suggests names from your code and builtins.
  if (lang === 'python') return autocompletion({ activateOnTyping: true });
  return autocompletion({ activateOnTyping: true, override: [completeFromList(completionWords(lang)), completeAnyWord] });
}

function highlightFor(d) {
  return HighlightStyle.define([
    { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword, t.definitionKeyword, t.modifier], color: d ? '#c4a7ff' : 'var(--accent)', fontWeight: '600' },
    { tag: [t.typeName, t.className, t.namespace], color: d ? '#67e8f9' : '#0e7490' },
    { tag: [t.function(t.variableName), t.function(t.propertyName)], color: d ? '#93c5fd' : '#1d4ed8' },
    { tag: [t.standard(t.variableName), t.special(t.variableName)], color: d ? '#7dd3fc' : '#0369a1' },
    { tag: [t.string, t.special(t.string), t.character], color: d ? '#86efac' : '#15803d' },
    { tag: [t.number, t.bool, t.null, t.atom], color: d ? '#fdba74' : '#c2410c' },
    { tag: [t.comment, t.lineComment, t.blockComment], color: d ? '#97a3b3' : '#5b6472', fontStyle: 'italic' },
    { tag: [t.processingInstruction, t.meta], color: d ? '#f0abfc' : '#a21caf' },
    { tag: t.invalid, color: d ? '#ff6b6b' : '#dc2626' },
  ]);
}

function themeFor(tk, fontSize, minHeight = '280px', maxHeight = 'none') {
  const d = tk.d;
  return EditorView.theme({
    '&': { backgroundColor: tk.editor, color: tk.text, fontSize: `${fontSize}px`, maxHeight },
    '&.cm-focused': { outline: 'none' },
    '.cm-scroller': { fontFamily: tk.mono, lineHeight: '1.75', minHeight, overflow: 'auto' },
    '.cm-content': { padding: '14px 0', caretColor: d ? '#fff' : '#111' },
    '.cm-line': { padding: '0 16px 0 10px' },
    // Opaque: when a long line is scrolled sideways, the code must slide under the line numbers, not show through them.
    '.cm-gutters': { backgroundColor: tk.editor, backgroundImage: `linear-gradient(${d ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.025)'}, ${d ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.025)'})`, color: tk.mute, borderRight: `1px solid ${tk.line}` },
    '.cm-activeLine': { backgroundColor: d ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.03)' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: tk.text },
    '.cm-cursor, .cm-dropCursor': { borderLeftColor: d ? '#fff' : '#111', borderLeftWidth: '2px' },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: d ? 'rgba(130,170,255,0.3)' : 'rgba(27,79,160,0.2)' },
    '.cm-matchingBracket': { backgroundColor: d ? 'rgba(130,170,255,0.25)' : 'rgba(27,79,160,0.15)', outline: 'none' },
    '.cm-selectionMatch': { backgroundColor: d ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' },
    '.cm-stepLine': { backgroundColor: d ? 'rgba(130,170,255,0.2)' : 'rgba(27,79,160,0.13)', boxShadow: `inset 3px 0 0 ${d ? '#ffc933' : '#1746a2'}` },
    '.cm-errorLine': { backgroundColor: d ? 'rgba(255,107,107,0.14)' : 'rgba(220,38,38,0.08)', boxShadow: `inset 3px 0 0 ${tk.bad}` },
    '.cm-foldPlaceholder': { backgroundColor: tk.soft, border: `1px solid ${tk.line}`, color: tk.mute },
    '.cm-tooltip': { backgroundColor: d ? '#131d40' : '#fff', border: `1px solid ${tk.line}`, borderRadius: '4px', overflow: 'hidden' },
    '.cm-tooltip-autocomplete > ul': { fontFamily: tk.mono, fontSize: '0.85em', maxHeight: '14em' },
    '.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: d ? 'rgba(130,170,255,0.25)' : 'rgba(27,79,160,0.15)', color: tk.text },
    '.cm-panels': { backgroundColor: d ? '#131d40' : '#e9eef8', color: tk.text, borderTop: `1px solid ${tk.line}` },
    '.cm-panels input, .cm-panels button': { fontSize: '14px' },
    '.cm-textfield': { backgroundColor: tk.editor, border: `1px solid ${tk.line}`, color: tk.text, borderRadius: '4px' },
    '.cm-button': { backgroundImage: 'none', backgroundColor: tk.soft, border: `1px solid ${tk.line}`, color: tk.text, borderRadius: '4px' },
    '.cm-searchMatch': { backgroundColor: d ? 'rgba(251,191,36,0.25)' : 'rgba(251,191,36,0.35)' },
  }, { dark: d });
}

/* ── phone key bar ── */
const KEYS = [
  { label: '⇥', title: 'Indent (Tab)', run: (v) => indentMore(v) },
  { label: '⇤', title: 'Outdent (Shift+Tab)', run: (v) => indentLess(v) },
  ...['{', '}', '(', ')', '[', ']', ';', ':', '"', "'", '=', '<', '>', '+', '-', '*', '/', '%', '#', '&', '|', '!', '_', ',', '.']
    .map((ch) => ({ label: ch, title: ch, insert: ch })),
  { label: '↶', title: 'Undo', run: (v) => undo(v) },
  { label: '↷', title: 'Redo', run: (v) => redo(v) },
];

function KeyBar({ viewRef, tk }) {
  const press = (k) => {
    const v = viewRef.current;
    if (!v) return;
    if (k.run) k.run(v);
    else v.dispatch(v.state.replaceSelection(k.insert), { scrollIntoView: true, userEvent: 'input.type' });
    v.focus();
  };
  return (
    // sticks under the site's top bar while you scroll through a long program
    <div role="toolbar" aria-label="Coding keys" style={{ position: 'sticky', top: 64, zIndex: 5, display: 'flex', gap: 6, overflowX: 'auto', padding: '8px 10px', borderBottom: `1px solid ${tk.line}`, background: tk.d ? '#191922' : '#f1f1f3', WebkitOverflowScrolling: 'touch' }}>
      {KEYS.map((k) => (
        <button key={k.title} type="button" title={k.title} aria-label={k.title}
          // keep focus (and the phone keyboard) in the editor
          onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}
          onClick={() => press(k)}
          style={{ flex: 'none', minWidth: 38, height: 38, borderRadius: 4, border: `1px solid ${tk.line}`, background: tk.d ? 'rgba(255,255,255,0.06)' : '#fff', color: tk.text, fontFamily: 'inherit', fontSize: 16, cursor: 'pointer', padding: '0 8px' }}>
          {k.label}
        </button>
      ))}
    </div>
  );
}

export default function PlaygroundEditor({ value, onChange, lang, fontSize, tk, onRun, errors = [], stepLine = 0, followStep = true, apiRef, showKeyBar = false, readOnly = false, onPasteText, minHeight = '280px', maxHeight = 'none' }) {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);
  const onPasteRef = useRef(onPasteText);
  const comp = useRef({ lang: new Compartment(), theme: new Compartment(), complete: new Compartment(), indent: new Compartment(), lock: new Compartment() });
  useEffect(() => { onChangeRef.current = onChange; onRunRef.current = onRun; onPasteRef.current = onPasteText; });

  // create once
  useEffect(() => {
    const c = comp.current;
    const view = new EditorView({
      parent: hostRef.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(), foldGutter(), highlightActiveLineGutter(), highlightSpecialChars(), history(), drawSelection(),
          EditorState.allowMultipleSelections.of(true), rectangularSelection(), indentOnInput(), bracketMatching(),
          closeBrackets(), highlightActiveLine(), highlightSelectionMatches(), errorField, stepField,
          Prec.highest(keymap.of([{ key: 'Mod-Enter', preventDefault: true, run: () => { onRunRef.current?.(); return true; } }])),
          keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...searchKeymap, ...historyKeymap, ...foldKeymap, ...completionKeymap, indentWithTab]),
          c.lang.of([]),
          c.lock.of(EditorState.readOnly.of(readOnly)),
          c.complete.of(completionFor(lang)),
          c.indent.of(indentUnit.of(indentFor(lang))),
          c.theme.of([themeFor(tk, fontSize, minHeight, maxHeight), syntaxHighlighting(highlightFor(tk.d))]),
          EditorView.contentAttributes.of({ tabindex: '0', 'aria-label': 'Code editor', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }),
          EditorView.updateListener.of((u) => {
            for (const tr of u.transactions) {
              if (tr.isUserEvent('input.paste')) tr.changes.iterChanges((a, b, c1, d1, text) => onPasteRef.current?.(text.toString()));
            }
            if (u.docChanged && !u.transactions.some((tr) => tr.annotation(External))) onChangeRef.current?.(u.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    if (apiRef) {
      apiRef.current = {
        goToLine(n) {
          const doc = view.state.doc;
          const line = doc.line(Math.min(Math.max(1, n), doc.lines));
          // centre the line on screen (this also scrolls the page, since the editor grows with its content)
          view.dispatch({ selection: { anchor: line.from, head: line.to }, effects: EditorView.scrollIntoView(line.from, { y: 'center' }) });
          view.focus();
        },
        focus: () => view.focus(),
      };
    }
    return () => { view.destroy(); viewRef.current = null; if (apiRef) apiRef.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // value changed outside the editor (example, fix, history, language switch)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const cur = view.state.doc.toString();
    if (cur !== value) view.dispatch({ changes: { from: 0, to: cur.length, insert: value }, annotations: External.of(true) });
  }, [value]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return undefined;
    const c = comp.current;
    let live = true;
    view.dispatch({ effects: [
      c.lang.reconfigure([]),
      c.complete.reconfigure(completionFor(lang)),
      c.indent.reconfigure(indentUnit.of(indentFor(lang))),
    ] });
    loadLanguage(lang).then((ext) => { if (live && viewRef.current) viewRef.current.dispatch({ effects: c.lang.reconfigure(ext) }); });
    return () => { live = false; };
  }, [lang]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: comp.current.theme.reconfigure([themeFor(tk, fontSize, minHeight, maxHeight), syntaxHighlighting(highlightFor(tk.d))]) });
  }, [tk, fontSize, minHeight, maxHeight]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: comp.current.lock.reconfigure(EditorState.readOnly.of(readOnly)) });
  }, [readOnly]);

  const errorKey = errors.join(',');
  useEffect(() => {
    viewRef.current?.dispatch({ effects: setErrorLines.of(errorKey ? errorKey.split(',').map(Number) : []) });
  }, [errorKey]);

  useEffect(() => {
    const v = viewRef.current;
    if (!v) return;
    const effects = [setStepLine.of(stepLine)];
    // Keep the step's line in view (skipped on phones, where it would scroll the page away from the visualiser).
    if (followStep && stepLine >= 1 && stepLine <= v.state.doc.lines) effects.push(EditorView.scrollIntoView(v.state.doc.line(stepLine).from, { y: 'nearest', yMargin: 40 }));
    v.dispatch({ effects });
  }, [stepLine, followStep]);

  return (
    <div>
      {showKeyBar && !readOnly && <KeyBar viewRef={viewRef} tk={tk} />}
      <div ref={hostRef} style={{ minHeight }} />
    </div>
  );
}
