// The real number of experiments tried in the labs. Nothing is shown until the server says that it is large enough.
import { useEffect, useState } from 'react';
export const countText = (d) => (d?.show && d.runs > 0 ? `${(Math.floor(d.runs / 100) * 100).toLocaleString('en-IN')} experiments tried since ${new Date(d.since).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}` : '');
export default function LabCount() {
  const [t, setT] = useState('');
  useEffect(() => { let on = true; fetch('/api/lab-use').then((r) => (r.ok ? r.json() : null)).then((d) => { if (on) setT(countText(d)); }).catch(() => {}); return () => { on = false; }; }, []);
  return t ? <strong className="lab-count">{t}</strong> : null;
}
