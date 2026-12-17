// src/components/ErrorBoundary.jsx
import React from 'react';

export default class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) {
    console.error('ZeroAPI Error:', error, info);
    // After a new deploy, an open tab may ask for an old code file that no longer exists.
    // Reload once to get the new version instead of showing an error.
    const msg = String(error?.message || '');
    if (/dynamically imported module|Importing a module script failed|Loading chunk|error loading dynamically/i.test(msg)) {
      try {
        if (!sessionStorage.getItem('zeroapi:chunk-reload')) {
          sessionStorage.setItem('zeroapi:chunk-reload', '1');
          window.location.reload();
        }
      } catch { /* storage blocked: show the normal error screen */ }
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-primary, #fbfaf7)', color: 'var(--text-primary, #1c1b19)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: "'IBM Plex Sans', system-ui, sans-serif", padding: '40px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Something went wrong</h2>
          <p style={{ color: 'var(--text-muted, #6b6862)', marginBottom: '24px' }}>Please refresh the page to continue.</p>
          <button onClick={() => window.location.reload()} style={{ background: 'var(--accent, #0d6e63)', border: 'none', borderRadius: '8px', padding: '10px 20px', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
