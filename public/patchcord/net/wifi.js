// Wi-Fi: which network a laptop hears, which access point it joins, and the messages that are exchanged for it.
// The signal depends only on the distance on the map and on the power of the radio. Walls and other radios are not worked out.
export const RANGE = 270, LOW = -72; const L10 = Math.log10;
export const dbm = (dist, mw = 100) => Math.round(-38 - 33 * L10(Math.max(dist, 25) / 25) + 10 * L10(mw / 100));
export const reach = mw => RANGE * 10 ** (10 * L10((mw || 100) / 100) / 33);
export const bars = s => s >= -55 ? 4 : s >= -62 ? 3 : s >= -68 ? 2 : 1, strength = s => ['', 'weak', 'fair', 'good', 'excellent'][bars(s)];
/** VLAN of a wireless network on the cable. VLAN 1 travels without a tag. */
export const tagOf = s => s.vlan && s.vlan !== 1 ? s.vlan : null;
export const safety = s => s.wpa ? `WPA${s.wpa === 1 ? '' : s.wpa}` : 'open';
const cipher = (ap, s) => ap.radio.cipher[s.vlan || 0] || (tagOf(s) ? '' : ap.radio.cipher[0]) || '';
/** Every network on the air at this place, the strongest first */
export function scan(net, d, all) {
  const o = []; for (const ap of net.devs.values()) { if (ap.type !== 'ap') continue; const r = ap.ports.get('d0'), dist = Math.hypot(ap.x - d.x, ap.y - d.y); if (!r.up) continue; for (const n of ap.radio.ssids) { const s = ap.ssids.get(n); if (!s) continue; const far = dist > reach(ap.radio.mw); if (!far || all) o.push({ ap, s, sig: dbm(dist, ap.radio.mw), far, ch: ap.radio.ch || 1 }); } } return o.sort((a, b) => b.sig - a.sig);
}
/** { ok, hit } or the reason why this device is not connected */
export function choose(net, d) {
  const w = d.wifi; if (!w) return { why: 'nojoin' }; const l = scan(net, d, true).filter(x => x.s.name === w.ssid); if (!l.length) { const A = [...net.devs.values()].filter(a => a.type === 'ap' && a.ssids.has(w.ssid)), on = A.find(a => a.radio.ssids.includes(w.ssid)); return on ? { why: 'radio', ap: on } : { why: 'nossid', ap: A[0] }; } const near = l.filter(x => !x.far); if (!near.length) { const o = [...net.devs.values()].find(a => a.type === 'ap' && !a.ports.get('d0').up && a.radio.ssids.includes(w.ssid) && Math.hypot(a.x - d.x, a.y - d.y) <= reach(a.radio.mw)); if (o) return { why: 'radio', ap: o }; } if (!near.length) return { why: 'far', hit: l[0], ap: l[0].ap };
  let no = null; for (const x of near) { const why = !x.s.wpa ? w.pass ? 'twin' : '' : !x.s.psk ? 'nopsk' : !cipher(x.ap, x.s) ? 'cipher' : !w.pass ? 'needpass' : w.pass !== x.s.psk ? 'badpass' : ''; if (!why) return { ok: true, hit: x, ap: x.ap }; no ||= { why, hit: x, ap: x.ap }; } return no;
}
/** Joins every wireless device again, after anything has changed */
export function associate(net) {
  const air = []; for (const d of net.devs.values()) for (const p of d.ports.values()) { if (p.type !== 'wifi') continue; const c = choose(net, d), old = p.at || ''; p.link = null; p.no = c; if (c.ok) { const { hit: { ap, s, sig, ch } } = c, q = { name: 'd0', dev: ap.name, type: 'air', up: true, err: '', acl: {}, ip6: [], s, mac: ap.ports.get('d0').mac }, l = { id: `~${d.name}`, a: [d.name, p.name], b: [ap.name, 'd0'], wl: true, cp: p, ap: q, s, sig, ch }; p.link = q.link = l; air.push(l); } p.at = c.ok ? c.ap.name : ''; if (p.at !== old) for (const x of net.devs.values()) if (x.type === 'switch') for (const k of [...x.mac.keys()]) if (k.endsWith('|' + p.mac)) x.mac.delete(k); } return air; // a real access point tells the switches in the same way
}
/** Two access points that hear each other need channels 5 apart */
export const clash = (net, a, b) => { const A = a.radio, B = b.radio; if (!a.ports.get('d0').up || !b.ports.get('d0').up || Math.hypot(a.x - b.x, a.y - b.y) > reach(A.mw) + reach(B.mw)) return null; const x = A.ch || 1, y = B.ch || 1; return Math.abs(x - y) < 5 ? { x, y } : null; };
/** The story of joining: listen, ask, prove that both know the password */
export function join(net, d, Sim) {
  net.dirty(); void net.air; const p = [...d.ports.values()].find(x => x.type === 'wifi'), s = new Sim(net), w = d.wifi, c = p ? choose(net, d) : { why: 'nojoin' }, done = ok => ({ what: 'join', from: d.name, ssid: w?.ssid, dst: w?.ssid, ok, sim: s }); if (!p || !w) { s.drop(d, 'wifi', `${d.host} has not been told which network to join.`, '', { no: c }); return done(false); }
  const l = scan(net, d), ap = c.ap; s.note(d, 'at', l.length ? `${d.host} listens on every channel. It hears ${[...new Set(l.map(x => `${x.s.guest ? `"${x.s.name}"` : 'a network that hides its name'} from ${x.ap.host} (channel ${x.ch}, ${x.sig} dBm)`))].join(' and ')}.` : `${d.host} listens on every channel, but it hears nothing.`, {}); if (['nossid', 'radio', 'far'].includes(c.why)) { s.drop(d, 'wifi', c.why === 'far' ? `"${w.ssid}" is too far away to be heard.` : `Nobody nearby sends the network "${w.ssid}".`, '', { no: c }); return done(false); }
  const L = p.link, sc = c.hit.s, hop = (x, y, op, more) => s.note(x, 'hop', op, { port: x === d ? p.name : 'd0', to: y.name, tport: y === d ? p.name : 'd0', link: L?.id, wl: { ap: ap.name, ch: c.hit.ch, sec: '' }, f: { type: 'wlan', src: x === d ? p.mac : ap.ports.get('d0').mac, dst: y === d ? p.mac : ap.ports.get('d0').mac, p: { op, more } } });
  s.note(d, 'at', `The best signal for "${w.ssid}" comes from ${ap.host}, so ${d.host} asks there.`, {}); hop(d, ap, 'Authentication request', 'open system, a formality'); hop(ap, d, 'Authentication response', 'yes'); hop(d, ap, 'Association request', `please let me join "${w.ssid}"`);
  if (c.why === 'cipher' || c.why === 'nopsk') { s.drop(ap, 'wifi', c.why === 'cipher' ? `"${w.ssid}" uses a password, but no encryption is set on the radio of ${ap.host}.` : `"${w.ssid}" should use a password, but none is set on ${ap.host}.`, '', { no: c }); return done(false); }
  hop(ap, d, 'Association response', 'yes, you are on my list'); if (sc.wpa) { if (c.why === 'needpass') { s.drop(d, 'wifi', `"${w.ssid}" needs a password, and ${d.host} has none.`, '', { no: c }); return done(false); } hop(ap, d, 'Handshake 1 of 4', 'a random number'); hop(d, ap, 'Handshake 2 of 4', 'another random number, and a check value made with the password'); if (c.why) { s.drop(ap, 'wifi', `${ap.host} works out the same check value with its own password. The two don't match, so ${d.host} has the wrong password.`, '', { no: c }); return done(false); } s.note(ap, 'at', `The check value matches. So ${d.host} knows the password, although it was never sent.`, {}); hop(ap, d, 'Handshake 3 of 4', 'the key for broadcasts, encrypted'); hop(d, ap, 'Handshake 4 of 4', 'ready'); }
  s.note(d, 'got', `${d.host} is connected to "${w.ssid}" through ${ap.host}. ${sc.wpa ? 'From now on everything on the air is encrypted.' : 'There is no password, so anyone nearby can read what is sent.'}`, {}); return done(true);
}
/** For the fault finder: title, sentence, repair */
export function wifiWhy(net, d, c) {
  const w = d.wifi, ap = c.ap, q = w ? `"${w.ssid}"` : '', r = 'interface dot11radio 0'; switch (c.why) {
    case 'nojoin': { const x = scan(net, d)[0]; return ['The device is not on any Wi-Fi network', `${d.host} has no cable, and it hasn't joined a wireless network.${x ? ` It can hear "${x.s.name}".` : ''}`, d.name, x ? [[d.name, `wifi join ${x.s.name}${x.s.wpa ? ' <password>' : ''}`]] : []]; }
    case 'nossid': return ap ? ['The radio doesn\'t send this network', `${q} is set up on ${ap.host}, but it is not switched on for the radio.`, ap.name, [[ap.name, `${r}\nssid ${w.ssid}`]]] : ['No access point has this network', `${d.host} looks for ${q}, but no access point uses that name. Capital letters count.`, d.name, []];
    case 'radio': return ['The radio is switched off', `The radio of ${ap.host} is shut down. An access point keeps it off until you type "no shutdown".`, ap.name, [[ap.name, `${r}\nno shutdown`]]];
    case 'far': return ['The device is too far away', `${d.host} gets only ${c.hit.sig} dBm from ${ap.host}. About ${LOW} dBm are needed. Drag it closer to an access point.`, d.name, []];
    case 'cipher': return ['The radio has no encryption', `${q} uses WPA2, so the radio of ${ap.host} needs an encryption method${tagOf(c.hit.s) ? ` for VLAN ${c.hit.s.vlan}` : ''}.`, ap.name, [[ap.name, `${r}\nencryption ${tagOf(c.hit.s) ? `vlan ${c.hit.s.vlan} ` : ''}mode ciphers aes-ccm`]]];
    case 'nopsk': return ['The network has no password yet', `${q} on ${ap.host} asks for WPA, but no password has been set.`, ap.name, []];
    case 'twin': return ['An open network with the same name', `${d.host} knows "${w.ssid}" as a protected network. The one it hears is open, so it could be a false one, and ${d.host} doesn't join. Does ${c.ap?.host || 'the access point'} have no WPA2, or is the real one out of reach?`, c.ap?.name || d.name, []];
    case 'needpass': return ['A password is needed', `${q} is protected, and ${d.host} joined it without a password.`, d.name, [[d.name, `wifi join ${w.ssid} <password>`]]];
    default: return ['The passwords don\'t match', `${d.host} and ${ap.host} have different passwords for ${q}. They must be exactly the same, with the same capital letters.`, d.name, [[d.name, `wifi join ${w.ssid} ${c.hit.s.psk}`]]];
  }
}
