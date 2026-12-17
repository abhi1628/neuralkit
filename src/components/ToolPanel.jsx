// src/components/ToolPanel.jsx — Research Summarizer and Code Explainer.
//
// v2:
//  • Task modes (src/data/toolModes.js): summary / explain simply / key terms / viva questions /
//    literature-review paragraph; and explain / find bugs / complexity / dry run / viva questions.
//  • Uses aiCall (resumeCore.js): per-device rate limits (a whole campus on one Wi-Fi no longer
//    shares one limit), low reasoning effort so the answer is not cut off, fast clear errors.
//  • Renders code blocks and tables properly (MarkdownView).
//  • Code Explainer: "Run it in the Playground" opens the code in the Code Playground.
import { useState, useRef, useMemo, useEffect } from 'react';
import { WORD_LIMIT, EXAMPLES, MODELS } from '../constants';
import { sanitizeInput, sanitizeOutput, trackEvent, countWords } from '../utils';
import { aiCall } from '../resumeCore';
import { TOOL_MODES, guessPlaygroundLang } from '../data/toolModes';
import WordCounter from './WordCounter';
import TryExample from './TryExample';
import OutputActions from './OutputActions';
import MarkdownView from './MarkdownView';

const S = {
  modes: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' },
  mode: (on) => ({
    padding: '7px 12px', borderRadius: '999px', fontSize: '0.82rem', cursor: 'pointer',
    border: `1px solid ${on ? 'var(--accent)' : 'var(--border-medium)'}`,
    background: on ? 'var(--accent-light)' : 'transparent',
    color: on ? 'var(--accent)' : 'var(--text-secondary)', fontWeight: on ? 600 : 400,
  }),
  playground: {
    display: 'inline-block', marginTop: '12px', fontSize: '0.85rem', color: 'var(--accent)',
    border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '7px 12px', textDecoration: 'none',
  },
};

export default function ToolPanel({ tool }) {
  const modes = TOOL_MODES[tool.id] || [];
  const [modeId, setModeId] = useState(modes[0]?.id || '');
  const [input,  setInput]  = useState('');
  const [output, setOutput] = useState('');
  const [outputMode, setOutputMode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error,  setError]  = useState('');
  const outputRef = useRef(null);
  const topRef    = useRef(null);
  const isOverLimit = useMemo(() => countWords(input) > WORD_LIMIT, [input]);
  const mode = modes.find((m) => m.id === modeId) || modes[0];

  // Reset when the tool changes
  useEffect(() => {
    setInput(''); setOutput(''); setError(''); setModeId((TOOL_MODES[tool.id] || [])[0]?.id || '');
  }, [tool.id]);

  async function runTool() {
    if (!input.trim() || isOverLimit || loading) return;
    const sanitized = sanitizeInput(input);
    setLoading(true); setOutput(''); setError('');
    trackEvent('tool_run', { tool_name: tool.name, mode: mode?.id || 'default', input_length: sanitized.length });
    try {
      const system = mode?.instruction
        ? `${tool.systemPrompt}\n\nIMPORTANT: For this request, use the task below INSTEAD of the output format described above. All security rules above still apply.\n\n${mode.instruction}`
        : tool.systemPrompt;
      const { text } = await aiCall({
        toolId: tool.id,
        model: tool.model || MODELS.MEDIUM,
        system,
        user: sanitized,
        maxTokens: 3000,
        temperature: 0.3,
        reasoning: 'low',
      });
      setOutput(sanitizeOutput(text));
      setOutputMode(mode?.label || '');
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    } catch (e) {
      setError(e?.message || 'Connection error. Please try again.');
    }
    setLoading(false);
  }

  function handleClear() {
    setInput(''); setOutput(''); setError('');
    setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }

  const playLang = tool.id === 'codeExplainer' ? guessPlaygroundLang(input) : null;
  const playHref = playLang && input.length < 6000
    ? `/playground?lang=${playLang}&code=${encodeURIComponent(input)}`
    : null;

  return (
    <div ref={topRef} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        {modes.length > 1 && (
          <div role="radiogroup" aria-label="What should the tool do?" style={S.modes}>
            {modes.map((m) => (
              <button key={m.id} type="button" role="radio" aria-checked={m.id === modeId} style={S.mode(m.id === modeId)} onClick={() => setModeId(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        )}
        <label className="input-label">{tool.inputLabel}</label>
        <TryExample onFill={setInput} exampleMap={EXAMPLES} toolId={tool.id} />
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={tool.placeholder}
          rows={8}
          className={`tool-textarea ${isOverLimit ? 'tool-textarea-error' : ''}`}
          aria-label={tool.inputLabel}
          spellCheck={tool.id !== 'codeExplainer'}
        />
        <WordCounter text={input} limit={WORD_LIMIT} />
        {playHref && (
          <a href={playHref} style={S.playground}>Run this code in the Playground →</a>
        )}
      </div>
      <button
        onClick={runTool}
        disabled={loading || !input.trim() || isOverLimit}
        className={`run-btn ${loading || !input.trim() || isOverLimit ? 'run-btn-disabled' : ''}`}
        aria-label={tool.cta}
      >
        {loading ? <><span className="spinner" />Working…</> : isOverLimit ? 'Over word limit — trim input' : `→ ${mode && mode.id !== modes[0]?.id ? mode.label : tool.cta}`}
      </button>
      {error  && <div className="error-box" role="alert">⚠ {error}</div>}
      {output && (
        <div ref={outputRef}>
          <div className="output-panel">
            <div className="output-header">{outputMode || 'Output'}</div>
            <MarkdownView text={output} />
          </div>
          <OutputActions text={output} filename={`zeroapi-${tool.id}-${modeId}`} onClear={handleClear} />
        </div>
      )}
    </div>
  );
}
