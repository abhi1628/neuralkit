// Live forecast-vs-reality dashboard for the Avengers: Doomsday article.
// All numbers come from src/data/doomsdayTracker.js; update that file, not this one.
import { useEffect, useRef, useState } from 'react';
import {
  UPDATED, RELEASE, PUBLISHED, ORIGINAL, RERUN, RUN, WORLDWIDE, WEEKENDS, COMPARABLES, REVIEWS, OUTLOOK,
  daysSince, summary,
} from '../data/doomsdayTracker';

const CSS = `
.bot{--s1:#257de0;--s2:#f47230;--band:rgba(37,125,224,.10);--grid:var(--border-subtle);margin:28px 0;font-family:inherit}
[data-theme="dark"] .bot{--s1:#338ced;--s2:#e76624;--band:rgba(51,140,237,.16)}
.bot-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 16px;margin-bottom:14px}
.bot-head h3{margin:0;font-size:1.15rem;color:var(--text-primary)}
.bot-live{font-size:.82rem;color:var(--text-muted)}
.bot-live b{color:var(--text-primary)}
.bot-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px}
@media (max-width:640px){.bot-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
.bot-kpi{border:1px solid var(--border-medium);border-radius:6px;padding:12px;background:var(--bg-secondary)}
.bot-kpi span{display:block;font-size:.75rem;color:var(--text-muted);line-height:1.3}
.bot-kpi strong{display:block;font-size:1.35rem;color:var(--text-primary);margin:4px 0 2px;font-variant-numeric:tabular-nums}
.bot-kpi em{font-style:normal;font-size:.75rem;color:var(--text-secondary)}
.bot-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media (max-width:720px){.bot-grid{grid-template-columns:1fr}}
.bot-card{border:1px solid var(--border-medium);border-radius:6px;padding:14px 14px 10px;background:var(--bg-secondary);position:relative;min-width:0}
.bot-card.wide{grid-column:1/-1}
.bot-card h4{margin:0 0 2px;font-size:.95rem;color:var(--text-primary)}
.bot-card p.sub{margin:0 0 8px;font-size:.8rem;color:var(--text-muted);line-height:1.45}
.bot-card svg{display:block;overflow:visible}
.bot-card svg text{font-family:inherit;fill:var(--text-muted);font-size:11px}
.bot-card svg text.lab{fill:var(--text-secondary);font-size:11px;font-weight:600;paint-order:stroke;stroke:var(--bg-secondary);stroke-width:3px;stroke-linejoin:round}
.bot-key{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:.75rem;color:var(--text-secondary);margin-top:6px}
.bot-key i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:5px}
.bot-key i.dash{background:repeating-linear-gradient(90deg,var(--text-muted) 0 4px,transparent 4px 7px)}
.bot-tip{position:absolute;pointer-events:none;background:var(--bg-elevated);border:1px solid var(--border-strong);border-radius:6px;padding:6px 9px;font-size:.78rem;line-height:1.4;color:var(--text-primary);box-shadow:0 4px 14px rgba(0,0,0,.12);white-space:nowrap;z-index:2;transform:translate(-50%,calc(-100% - 10px))}
.bot-tip small{display:block;color:var(--text-muted)}
.bot-verdict{margin:14px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.bot-verdict li{border-left:3px solid var(--s1);padding:4px 0 4px 10px;font-size:.88rem;line-height:1.5;color:var(--text-secondary)}
.bot-verdict li.miss{border-color:var(--s2)}
.bot-verdict b{color:var(--text-primary)}
.bot details{margin-top:12px;font-size:.85rem;color:var(--text-secondary)}
.bot summary{cursor:pointer;color:var(--accent);font-weight:600}
.bot table{width:100%;border-collapse:collapse;margin-top:8px;font-size:.82rem}
.bot th,.bot td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border-subtle)}
.bot .src{font-size:.75rem;color:var(--text-muted);margin-top:10px;line-height:1.5}
`;

const fmt = (m) => (m >= 1000 ? `$${(m / 1000).toFixed(2)}B` : `$${Math.round(m)}M`);
const nice = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Width of the card, so charts are drawn at real pixel size (text stays readable on phones).
function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = () => setW(Math.floor(el.clientWidth));
    set();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

function Card({ title, sub, wide, children, keyItems }) {
  const [ref, w] = useWidth();
  const [tip, setTip] = useState(null);
  return (
    <div className={`bot-card${wide ? ' wide' : ''}`} ref={ref} onMouseLeave={() => setTip(null)}>
      <h4>{title}</h4>
      {sub && <p className="sub">{sub}</p>}
      {w > 0 && children(Math.max(260, w - 28), setTip)}
      {keyItems && <div className="bot-key">{keyItems}</div>}
      {tip && <div className="bot-tip" style={{ left: tip.x + 14, top: tip.y + 40 }}>{tip.title}{tip.sub && <small>{tip.sub}</small>}</div>}
    </div>
  );
}

const ticks = (max, step) => Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);

/* 1 — domestic running total against the forecast finishes */
function RunChart({ W, setTip, s }) {
  const H = 250; const m = { l: 44, r: 8, t: 10, b: 28 };
  const last = RUN[RUN.length - 1].day;
  const xMax = Math.max(35, Math.ceil((last + 10) / 7) * 7);
  const yMax = 1200;
  const x = (d) => m.l + (d / xMax) * (W - m.l - m.r);
  const y = (v) => m.t + (1 - v / yMax) * (H - m.t - m.b);
  const pts = [{ day: 0, total: 0 }, ...RUN];
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.day).toFixed(1)},${y(p.total).toFixed(1)}`).join('');
  const targets = [
    { v: RERUN.domestic.high, t: `Strong legs ${fmt(RERUN.domestic.high)}` },
    { v: RERUN.domestic.mid, t: `Typical ${fmt(RERUN.domestic.mid)}` },
    { v: RERUN.domestic.low, t: `Front-loaded ${fmt(RERUN.domestic.low)}` },
  ];
  return (
    <svg width={W} height={H} role="img" aria-label="Domestic running total by day compared with forecast totals">
      {ticks(yMax, 300).map((v) => <g key={v}><line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="var(--grid)" /><text x={m.l - 6} y={y(v) + 4} textAnchor="end">{v ? `$${v}M` : '0'}</text></g>)}
      {ticks(xMax, 7).map((d) => <text key={d} x={x(d)} y={H - 8} textAnchor="middle">{d === 0 ? 'Day 0' : d}</text>)}
      <rect x={m.l} width={W - m.l - m.r} y={y(RERUN.domestic.high)} height={y(RERUN.domestic.low) - y(RERUN.domestic.high)} fill="var(--band)" />
      {targets.map((t) => <g key={t.v}><line x1={m.l} x2={W - m.r} y1={y(t.v)} y2={y(t.v)} stroke="var(--text-muted)" strokeDasharray="4 3" /><text className="lab" x={W - m.r - 2} y={y(t.v) - 4} textAnchor="end">{t.t}</text></g>)}
      {s.dropModel && <g><line x1={m.l} x2={W - m.r} y1={y(s.dropModel.mid)} y2={y(s.dropModel.mid)} stroke="var(--s2)" strokeWidth="2" strokeDasharray="6 3" /><text className="lab" x={W - m.r - 2} y={y(s.dropModel.mid) + 15} textAnchor="end">Drop model {fmt(s.dropModel.mid)}</text></g>}
      <path d={path} fill="none" stroke="var(--s1)" strokeWidth="2.5" strokeLinejoin="round" />
      {RUN.map((p) => (
        <g key={p.day}>
          <circle cx={x(p.day)} cy={y(p.total)} r="4.5" fill={p.est ? 'var(--bg-secondary)' : 'var(--s1)'} stroke="var(--s1)" strokeWidth="2" />
          <circle cx={x(p.day)} cy={y(p.total)} r="14" fill="transparent" onMouseEnter={() => setTip({ x: x(p.day), y: y(p.total), title: `Day ${p.day}: ${fmt(p.total)}${p.est ? ' (est.)' : ''}`, sub: `${p.note} · ${p.source}` })} onClick={() => setTip({ x: x(p.day), y: y(p.total), title: `Day ${p.day}: ${fmt(p.total)}${p.est ? ' (est.)' : ''}`, sub: `${p.note} · ${p.source}` })} />
        </g>
      ))}
      <text className="lab" x={x(last) + 8} y={y(RUN[RUN.length - 1].total) + 4} style={{ fill: 'var(--text-primary)' }}>{fmt(RUN[RUN.length - 1].total)}</text>
    </svg>
  );
}

/* 2 — worldwide so far against both worldwide models (bullet chart) */
function WorldChart({ W, setTip }) {
  const ww = WORLDWIDE[WORLDWIDE.length - 1];
  const rows = [
    { t: 'Regression (all 38 films)', r: RERUN.wwFit },
    { t: 'Avengers ratio (3.03×)', r: RERUN.wwAvengers },
  ];
  const m = { l: 8, r: 10 }; const max = 3600; const rowH = 56;
  const H = rows.length * rowH + 40;
  const x = (v) => m.l + (v / max) * (W - m.l - m.r);
  return (
    <svg width={W} height={H} role="img" aria-label="Worldwide gross so far compared with the two worldwide forecasts">
      {ticks(max, 1000).map((v) => <g key={v}><line x1={x(v)} x2={x(v)} y1={0} y2={H - 20} stroke="var(--grid)" /><text x={x(v)} y={H - 6} textAnchor="middle">{v ? `$${v / 1000}B` : '0'}</text></g>)}
      {rows.map((row, i) => {
        const top = i * rowH + 16;
        return (
          <g key={row.t}>
            <text className="lab" x={m.l} y={top - 4}>{row.t}</text>
            <rect x={x(row.r.low)} y={top} width={x(row.r.high) - x(row.r.low)} height="22" rx="4" fill="var(--band)" stroke="var(--text-muted)" strokeDasharray="3 3" />
            <line x1={x(row.r.mid)} x2={x(row.r.mid)} y1={top - 2} y2={top + 24} stroke="var(--text-muted)" strokeWidth="2" />
            <rect x={x(0)} y={top + 6} width={Math.max(0, x(ww.total) - x(0))} height="10" rx="4" fill="var(--s1)" />
            {i === rows.length - 1 && <text className="lab" x={x(ww.total)} y={top + 38} textAnchor="middle" style={{ fill: 'var(--text-primary)' }}>{fmt(ww.total)} so far</text>}
            <rect x={x(row.r.low)} y={top} width={x(row.r.high) - x(row.r.low)} height="22" fill="transparent" onMouseEnter={() => setTip({ x: x(row.r.mid), y: top, title: `${row.t}: ${fmt(row.r.low)} to ${fmt(row.r.high)}`, sub: `Middle ${fmt(row.r.mid)} · so far ${fmt(ww.total)} (${Math.round((100 * ww.total) / row.r.mid)}%)` })} />
          </g>
        );
      })}
      <line x1={x(OUTLOOK.worldwide)} x2={x(OUTLOOK.worldwide)} y1={6} y2={H - 20} stroke="var(--s2)" strokeWidth="2" />
    </svg>
  );
}

/* 3 — second-weekend drop vs final legs, with the straight-line fit */
function DropChart({ W, setTip, s }) {
  const H = 260; const m = { l: 36, r: 12, t: 12, b: 32 };
  const x0 = 35; const x1 = 75; const y0 = 1.5; const y1 = 4;
  const x = (d) => m.l + ((d - x0) / (x1 - x0)) * (W - m.l - m.r);
  const y = (v) => m.t + (1 - (v - y0) / (y1 - y0)) * (H - m.t - m.b);
  const labelled = new Set(['Force Awakens', 'Black Panther', 'Batman v Superman']);
  return (
    <svg width={W} height={H} role="img" aria-label="Scatter of second weekend drop against final legs for eight event films, with Doomsday's predicted legs">
      {[2, 2.5, 3, 3.5, 4].map((v) => <g key={v}><line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="var(--grid)" /><text x={m.l - 6} y={y(v) + 4} textAnchor="end">{v.toFixed(1)}</text></g>)}
      {[40, 50, 60, 70].map((d) => <text key={d} x={x(d)} y={H - 14} textAnchor="middle">−{d}%</text>)}
      <text x={(W + m.l) / 2} y={H - 1} textAnchor="middle">Second-weekend drop</text>
      <line x1={x(x0)} y1={y(s.fit.predict(x0))} x2={x(x1)} y2={y(s.fit.predict(x1))} stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="5 3" />
      {COMPARABLES.map((c) => (
        <g key={c.title}>
          <circle cx={x(c.drop)} cy={y(c.legs)} r="5" fill="var(--s1)" stroke="var(--bg-secondary)" strokeWidth="2" />
          {labelled.has(c.title) && <text className="lab" x={x(c.drop) + (c.drop > 65 ? 4 : 8)} y={y(c.legs) + (c.drop > 65 ? 20 : 4)} textAnchor={c.drop > 65 ? 'middle' : 'start'}>{c.title}</text>}
          <circle cx={x(c.drop)} cy={y(c.legs)} r="13" fill="transparent" onMouseEnter={() => setTip({ x: x(c.drop), y: y(c.legs), title: c.title, sub: `2nd weekend −${c.drop.toFixed(1)}% · legs ${c.legs.toFixed(2)}` })} />
        </g>
      ))}
      {s.drop != null && (
        <g>
          <line x1={x(s.drop)} x2={x(s.drop)} y1={m.t} y2={H - m.b} stroke="var(--s2)" strokeWidth="1.5" />
          <circle cx={x(s.drop)} cy={y(s.legs)} r="7" fill="var(--s2)" stroke="var(--bg-secondary)" strokeWidth="2" />
          <text className="lab" x={x(s.drop) - 10} y={m.t + 12} textAnchor="end">Doomsday −{s.drop.toFixed(1)}%</text>
          <circle cx={x(s.drop)} cy={y(s.legs)} r="15" fill="transparent" onMouseEnter={() => setTip({ x: x(s.drop), y: y(s.legs), title: `Doomsday: predicted legs ${s.legs.toFixed(2)}`, sub: `${fmt(RERUN.opening)} × ${s.legs.toFixed(2)} ≈ ${fmt(s.dropModel.mid)} domestic` })} />
        </g>
      )}
    </svg>
  );
}

/* 4 — critics score of every Avengers film, CinemaScore on top */
function ReviewChart({ W, setTip }) {
  const H = 220; const m = { l: 30, r: 6, t: 22, b: 34 };
  const n = REVIEWS.length; const band = (W - m.l - m.r) / n; const bw = Math.min(46, band * 0.55);
  const y = (v) => m.t + (1 - v / 100) * (H - m.t - m.b);
  return (
    <svg width={W} height={H} role="img" aria-label="Rotten Tomatoes critics score and CinemaScore for the five Avengers films">
      {[0, 25, 50, 75, 100].map((v) => <g key={v}><line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="var(--grid)" /><text x={m.l - 6} y={y(v) + 4} textAnchor="end">{v}</text></g>)}
      {REVIEWS.map((r, i) => {
        const cx = m.l + band * i + band / 2;
        return (
          <g key={r.title}>
            <path d={`M${cx - bw / 2},${y(0)}V${y(r.rt) + 4}q0,-4 4,-4h${bw - 8}q4,0 4,4V${y(0)}Z`} fill={r.current ? 'var(--s2)' : 'var(--s1)'} opacity={r.current ? 1 : 0.55} />
            <text className="lab" x={cx} y={y(r.rt) - 6} textAnchor="middle" style={{ fill: 'var(--text-primary)' }}>{r.rt}% · {r.cinema}</text>
            <text x={cx} y={H - 18} textAnchor="middle">{r.short || r.title}</text>
            <text x={cx} y={H - 5} textAnchor="middle">{r.year}</text>
            <rect x={cx - band / 2} y={m.t} width={band} height={H - m.t - m.b} fill="transparent" onMouseEnter={() => setTip({ x: cx, y: y(r.rt), title: r.title, sub: `Critics ${r.rt}% · CinemaScore ${r.cinema}` })} />
          </g>
        );
      })}
    </svg>
  );
}

export default function BoxOfficeTracker() {
  const s = summary();
  const day = daysSince(RELEASE) + 1;
  const since = daysSince(PUBLISHED);
  const ww = s.ww;
  const pctMid = Math.round((100 * s.run.total) / RERUN.domestic.mid);
  return (
    <section className="bot" aria-label="Forecast tracker">
      <style>{CSS}</style>
      <div className="bot-head">
        <h3>Forecast vs reality, live</h3>
        <span className="bot-live"><b>Day {day}</b> of release · forecast made {since} days ago · data updated {nice(UPDATED)}</span>
      </div>

      <div className="bot-kpis">
        <div className="bot-kpi"><span>Opening weekend</span><strong>{fmt(RERUN.opening)}</strong><em>assumed {fmt(ORIGINAL.opening)} ({s.openingMiss.toFixed(1)}%)</em></div>
        <div className="bot-kpi"><span>Domestic so far (day {s.run.day})</span><strong>{fmt(s.run.total)}</strong><em>{pctMid}% of the typical forecast{s.run.est ? ' · est.' : ''}</em></div>
        <div className="bot-kpi"><span>Worldwide so far</span><strong>{fmt(ww.total)}</strong><em>{nice(ww.date).replace(', 2026', '')} · {s.wwRatio.toFixed(2)}× domestic</em></div>
        <div className="bot-kpi"><span>Second weekend</span><strong>−{s.drop.toFixed(0)}%</strong><em>{fmt(WEEKENDS[1].gross)}{WEEKENDS[1].est ? ' (est.)' : ''} vs {fmt(WEEKENDS[0].gross)}</em></div>
      </div>

      <div className="bot-grid">
        <Card wide title="Domestic running total vs the forecast finish lines" sub="Blue line: real total by day of release (hollow dot = studio estimate). Grey lines: where our model says the run ends, rerun with the real opening. Orange: the new drop model." keyItems={<><span><i style={{ background: 'var(--s1)' }} />Real total</span><span><i className="dash" />Model finish lines</span><span><i style={{ background: 'var(--s2)' }} />Drop model</span></>}>
          {(W, setTip) => <RunChart W={W} setTip={setTip} s={s} />}
        </Card>
        <Card title="Worldwide: how far along?" sub="Bar: real worldwide total. Shaded box: each model's range, line = its middle." keyItems={<><span><i style={{ background: 'var(--s1)' }} />Real total</span><span><i style={{ background: 'var(--s2)' }} />Industry outlook ($2B+)</span></>}>
          {(W, setTip) => <WorldChart W={W} setTip={setTip} />}
        </Card>
        <Card title="Reviews: the weakest Avengers ever" sub="Rotten Tomatoes critics score, with CinemaScore (opening-night audiences) on top.">
          {(W, setTip) => <ReviewChart W={W} setTip={setTip} />}
        </Card>
        <Card wide title="A steep second weekend means short legs" sub={`Eight event films: how much the second weekend fell vs how long the run lasted. Up = longer run (final legs). Straight-line fit: R² = ${s.fit.r2.toFixed(2)}. Doomsday's drop gives legs of about ${s.legs.toFixed(2)}.`} keyItems={<><span><i style={{ background: 'var(--s1)' }} />Earlier films</span><span><i className="dash" />Fit</span><span><i style={{ background: 'var(--s2)' }} />Doomsday</span></>}>
          {(W, setTip) => <DropChart W={W} setTip={setTip} s={s} />}
        </Card>
      </div>

      <ul className="bot-verdict">
        <li className="miss"><b>Opening: slightly lower.</b> The real ${RERUN.opening}M was {Math.abs(s.openingMiss).toFixed(1)}% below the ${ORIGINAL.opening}M we assumed, so every scenario moves down by the same share.</li>
        <li className="miss"><b>Legs: the front-loaded scenario is winning.</b> A {s.drop.toFixed(0)}% second-weekend drop is closer to Batman v Superman than to Endgame. Our weakest case ({fmt(RERUN.domestic.low)}) is now the one nearest the industry outlook of about {fmt(OUTLOOK.domestic)}.</li>
        <li className="miss"><b>The new drop model says {fmt(s.dropModel.mid)}, and that is probably too low.</b> It learned from mostly spring and summer films. Doomsday already has {fmt(s.run.total)} with the New Year holiday week, one of the busiest of the year, still ahead.</li>
        <li><b>Worldwide: the Avengers ratio looks too high.</b> Doomsday is earning about {s.wwRatio.toFixed(1)}× its domestic total, not 3×. The plain regression ({fmt(RERUN.wwFit.low)} to {fmt(RERUN.wwFit.mid)}) is closer to the industry's ${OUTLOOK.worldwide / 1000}B+.</li>
      </ul>

      <details>
        <summary>Show the numbers</summary>
        <table>
          <thead><tr><th>Day</th><th>Date</th><th>Domestic total</th><th>What happened</th></tr></thead>
          <tbody>{RUN.map((r) => <tr key={r.day}><td>{r.day}</td><td>{nice(r.date).replace(', 2026', '')}</td><td>{fmt(r.total)}{r.est ? ' (est.)' : ''}</td><td>{r.note} ({r.source})</td></tr>)}</tbody>
        </table>
        <table>
          <thead><tr><th>Scenario</th><th>Dec 20 forecast</th><th>Rerun, real opening</th></tr></thead>
          <tbody>
            {['low', 'mid', 'high'].map((k) => <tr key={k}><td>{{ low: 'Front-loaded', mid: 'Typical', high: 'Strong legs' }[k]}</td><td>{fmt(ORIGINAL.domestic[k])} / {fmt(ORIGINAL.wwFit[k])}</td><td>{fmt(RERUN.domestic[k])} / {fmt(RERUN.wwFit[k])}</td></tr>)}
            {s.dropModel && <tr><td>Drop model (new)</td><td>–</td><td>{fmt(s.dropModel.low)} to {fmt(s.dropModel.high)} domestic</td></tr>}
          </tbody>
        </table>
      </details>
      <p className="src">Sources: Box Office Mojo, Deadline, TheWrap, Variety, ScreenStat, World of Reel, Disney (box office); Rotten Tomatoes and CinemaScore via Variety and 9to5Marvel (reviews). Weekend figures marked “est.” are studio estimates, replaced with actuals when they are published.</p>
    </section>
  );
}
