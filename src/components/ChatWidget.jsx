// src/components/ChatWidget.jsx
// Zer0 — Softened UX, no intimidating counters

import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import { useChat } from '../hooks/useChat';
import { QUICK_REPLIES } from '../constants';

function formatMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong style="font-weight:700">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(27,79,160,0.1);padding:2px 6px;border-radius:4px;font-family:monospace;font-size:0.9em;">$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline;">$1</a>')
    .replace(/\n/g, '<br/>');
}

export default function ChatWidget() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const { messages, isLoading, isLimited, sendMessage, resetChat, messageCount, activeContext } = useChat();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, isLoading]);
  useEffect(() => { if (isOpen && inputRef.current) setTimeout(() => inputRef.current.focus(), 100); }, [isOpen]);
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape' && isOpen) setIsOpen(false); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isLimited) return;
    sendMessage(input.trim());
    setInput('');
  };

  const handleQuickReply = (text) => { if (isLoading || isLimited) return; sendMessage(text); };

  const ac = isDark ? '#ffc933' : '#1746a2';
  const bg = isDark ? '#0f0f1a' : '#ffffff';
  const border = 'var(--border-medium)';
  const text = 'var(--text-primary)';
  const textMuted = 'var(--text-secondary)';

  const currentReplies = QUICK_REPLIES[activeContext] || QUICK_REPLIES.general;
  const remaining = 10 - messageCount;

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Chat with Zer0"
          style={{
            position: 'fixed', bottom: '24px', right: '24px',
            width: '52px', height: '52px', borderRadius: 4,
            background: 'var(--shelf)',
            border: 'none', color: 'var(--bg-primary)', fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--display)',
            cursor: 'pointer',
                        zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'transform 0.2s',
          }}
        >Z</button>
      )}

      {isOpen && (
        <div style={{
          position: 'fixed',
          ...(isMobile
            ? { top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0, width: '100%', height: '100vh' }
            : { bottom: '90px', right: '24px', width: '380px', height: '600px', maxHeight: '80vh', borderRadius: '4px' }
          ),
          background: bg, border: `1px solid ${border}`,
          boxShadow: isDark ? '0 20px 60px rgba(0,0,0,0.6)' : '0 20px 60px rgba(0,0,0,0.15)',
          zIndex: 9999, display: 'flex', flexDirection: 'column', overflow: 'hidden',
          fontFamily: 'inherit',
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 20px', borderBottom: `1px solid ${border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--bg-secondary)',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'var(--shelf)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', fontWeight: 700, color: 'var(--bg-primary)',
              }}>Z</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: text }}>Zer0</div>
                <div style={{ fontSize: '0.86rem', color: textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: isLimited ? '#ef4444' : isLoading ? '#fb923c' : '#22c55e', display: 'inline-block' }} />
                  {isLimited ? 'Limit reached' : isLoading ? 'Thinking...' : 'Online'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={resetChat} title="New chat" style={{
                background: 'transparent', border: `1px solid ${border}`,
                borderRadius: '4px', padding: '6px 10px',
                color: textMuted, fontSize: '0.86rem', cursor: 'pointer',
              }}>New</button>
              <button onClick={() => setIsOpen(false)} aria-label="Close chat" style={{
                background: 'transparent', border: 'none',
                color: textMuted, fontSize: '1.2rem', cursor: 'pointer', padding: '4px',
              }}>✕</button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} style={{
            flex: 1, overflowY: 'auto', padding: '16px 20px',
            display: 'flex', flexDirection: 'column', gap: '12px', minHeight: 0,
          }}>
            {messages.length === 0 && (
              <div style={{ textAlign: 'center', padding: '32px 8px', color: textMuted }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '50%',
                  background: 'var(--shelf)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 700, color: 'var(--bg-primary)',
                  margin: '0 auto 16px',
                }}>Z</div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: text, marginBottom: '6px' }}>
                  Hi, I'm Zer0
                </div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '4px' }}>
                  Ask about a lab, a page or a problem
                </div>
                {/* Subtle hint, only when low */}
                {remaining <= 3 && remaining > 0 && (
                  <div style={{ fontSize: '0.86rem', opacity: 0.5, marginTop: '8px' }}>
                    A few messages left this visit
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '20px' }}>
                  {currentReplies.map((reply, i) => (
                    <button key={i} onClick={() => handleQuickReply(reply.text)} disabled={isLoading || isLimited} style={{
                      background: 'var(--bg-secondary)',
                      border: `1px solid ${border}`, borderRadius: '4px',
                      padding: '10px 14px', color: text, fontSize: '0.9rem',
                      textAlign: 'left', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <span>{reply.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '8px',
              }}>
                {msg.role === 'assistant' && (
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: 'var(--shelf)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.9rem', color: 'var(--bg-primary)', flexShrink: 0, marginTop: '4px',
                  }}>Z</div>
                )}
                <div style={{
                  maxWidth: 'calc(100% - 40px)', padding: '10px 14px',
                  borderRadius: 4,
                  background: msg.role === 'user' ? `${ac}` : 'var(--bg-secondary)',
                  color: msg.role === 'user' ? '#fff' : text,
                  fontSize: '0.9rem', lineHeight: 1.6, wordBreak: 'break-word',
                }}>
                  {msg.isLoading ? (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <span style={{ animation: 'pulse 1.4s infinite 0s' }}>●</span>
                      <span style={{ animation: 'pulse 1.4s infinite 0.2s' }}>●</span>
                      <span style={{ animation: 'pulse 1.4s infinite 0.4s' }}>●</span>
                    </div>
                  ) : (
                    <div dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.content) }} />
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '8px' }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'var(--shelf)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', color: 'var(--bg-primary)', flexShrink: 0,
                }}>Z</div>
                <div style={{
                  padding: '10px 14px', borderRadius: '4px',
                  background: 'var(--bg-secondary)',
                  color: textMuted,
                }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <span style={{ animation: 'pulse 1.4s infinite 0s' }}>●</span>
                    <span style={{ animation: 'pulse 1.4s infinite 0.2s' }}>●</span>
                    <span style={{ animation: 'pulse 1.4s infinite 0.4s' }}>●</span>
                  </div>
                </div>
              </div>
            )}

            {isLimited && (
              <div style={{
                padding: '16px', borderRadius: '4px', textAlign: 'center',
                background: 'var(--accent-light)',
                border: `1px solid var(--border-strong)`,
              }}>
                <div style={{ fontWeight: 600, color: text, fontSize: '0.9rem', marginBottom: '4px' }}>
                  That is the limit for one chat
                </div>
                <div style={{ color: textMuted, fontSize: '0.9rem', marginBottom: '12px' }}>
                  Start a new one to go on
                </div>
                <button onClick={resetChat} style={{
                  background: 'var(--shelf)',
                  border: 'none', borderRadius: '4px',
                  padding: '8px 20px', color: 'var(--bg-primary)',
                  fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer',
                }}>New Chat</button>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} style={{
            padding: '12px 20px 16px', borderTop: `1px solid ${border}`,
            display: 'flex', gap: '8px', alignItems: 'flex-end', flexShrink: 0,
          }}>
            <textarea
              ref={inputRef} value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(e); }}}
              placeholder={isLimited ? 'Start a new chat to continue' : 'Ask Zer0...'}
              disabled={isLimited || isLoading}
              rows={1}
              style={{
                flex: 1, resize: 'none',
                border: `1px solid ${border}`, borderRadius: '4px',
                padding: '12px 16px',
                background: 'var(--bg-secondary)',
                color: text, fontSize: '0.9rem',
                fontFamily: 'inherit',
                outline: 'none', maxHeight: '120px', lineHeight: 1.5,
              }}
            />
            <button
              type="submit" disabled={!input.trim() || isLoading || isLimited}
              style={{
                width: '42px', height: '42px', borderRadius: '50%',
                background: (!input.trim() || isLoading || isLimited)
                  ? 'var(--bg-tertiary)'
                  : `${ac}`,
                border: 'none', color: '#fff', fontSize: '1.1rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >↑</button>
          </form>
        </div>
      )}
    </>
  );
}
