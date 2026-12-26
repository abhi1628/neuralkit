// src/components/PageHead.jsx: the top of every page under the menu: way back, heading, one paragraph, facts.
// color: the subject of the page. It tints the band and draws the line under it, like the tiles.
import { Link } from 'react-router-dom';
export default function PageHead({ back, title, children, facts, color, wide }) {
  return (
    <header className={color ? 'ph ph-tint' : 'ph'} style={color ? { '--bg': color } : undefined}>
      <div className={wide ? 'ph-in ph-wide' : 'ph-in'}>
        {back && <p className="ph-back">{back.map((b, i) => <span key={b.to}>{i ? <span aria-hidden="true"> / </span> : null}<Link to={b.to}>{b.label}</Link></span>)}</p>}
        <h1>{title}</h1>
        {children && <p className="ph-lede">{children}</p>}
        {facts?.length > 0 && <p className="ph-facts">{facts.filter(Boolean).map((f, i) => <span key={i}>{f}</span>)}</p>}
      </div>
    </header>
  );
}
