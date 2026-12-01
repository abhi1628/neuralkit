// src/components/ToolCard.jsx
// `icon` and `fullWidth` are still accepted so existing callers don't break; icons are no longer shown.
// eslint-disable-next-line no-unused-vars
export default function ToolCard({ icon, name, tagline, active, onClick, fullWidth = true }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tool-card${active ? ' is-active' : ''}`}
      aria-pressed={active}
    >
      <div className="tool-card-name">{name}</div>
      <div className="tool-card-tagline">{tagline}</div>
    </button>
  );
}
