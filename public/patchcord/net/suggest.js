// An address that fits: what a person would write for a new PC or a new router port, seen from the devices around it.
import { netOf, inNet, plus, lastOf } from './ip.js';
const free = (net, base, len, from) => { const used = new Set([...net.devs.values()].flatMap(d => [d.gw, ...[...d.ports.values()].map(p => p.ip?.a)])); for (let i = from; i < 2 ** Math.min(32 - len, 12) - 1; i++) { const a = plus(base, i); if (!used.has(a) && a !== lastOf(base, len)) return a; } return null; };
/** Ports with an address in the same broadcast domain. A port that is shut counts, because it will be turned on. */
function around(net, p) { const q = p.link && net.peer(p), was = [p.up, q?.up]; p.up = true; if (q) q.up = true; net.dirty(); try { return [...new Set([q, ...net.l2(p)])].filter(x => x && x !== p && x.ip); } finally { p.up = was[0]; if (q) q.up = was[1]; net.dirty(); } }
/** { a, len, gw } for the port p of the device d */
export function suggest(net, d, p) {
  const end = d.type === 'pc' || d.type === 'server', l = around(net, p), rt = l.find(x => net.dev(x.dev).type === 'router') || l.find(x => x.type === 'vlan' && net.dev(x.dev).routing), pc = l.find(x => net.dev(x.dev).gw && inNet(net.dev(x.dev).gw, netOf(x.ip.a, x.ip.len), x.ip.len)), o = rt || pc || l[0];
  if (o) { const len = o.ip.len, base = netOf(o.ip.a, len), gw = rt ? rt.ip.a : pc ? net.dev(pc.dev).gw : ''; if (!end) { const has = [...net.devs.values()].some(x => [...x.ports.values()].some(y => y.ip?.a === gw)); return { a: gw && !has ? gw : free(net, base, len, 1), len, gw: '' }; } return { a: free(net, base, len, len <= 27 ? 10 : 1) || free(net, base, len, 1), len, gw }; }
  const all = [...net.devs.values()].flatMap(x => [...x.ports.values()]).filter(x => x.ip); if (p.type === 'serial') for (let k = 0; k < 255; k++) { const b = `10.0.${k}.0`; if (!all.some(x => inNet(x.ip.a, b, 24) || inNet(b, netOf(x.ip.a, x.ip.len), x.ip.len))) return { a: plus(b, 1), len: 30, gw: '' }; }
  for (let k = 1; k < 255; k++) { const b = `192.168.${k}.0`; if (!all.some(x => inNet(x.ip.a, b, 24) || inNet(b, netOf(x.ip.a, x.ip.len), x.ip.len)) && ![...net.devs.values()].some(x => x.gw && inNet(x.gw, b, 24))) return { a: plus(b, end ? 10 : 1), len: 24, gw: end ? plus(b, 1) : '' }; }
  return { a: '', len: 24, gw: '' };
}
