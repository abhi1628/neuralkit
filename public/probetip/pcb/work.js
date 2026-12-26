// Placing and routing run beside the page, so that it stays quick
import { design } from './foot.js'; import { auto, route } from './auto.js';
onmessage = e => { const { ckt, legs, run, B, all, from, id } = e.data; try { const D = design(ckt, legs, run), r = all ? auto(D, 9000, from) : route(D, B, { ms: 1500 }); postMessage({ id, B: r.B, left: r.left }); } catch (x) { postMessage({ id, err: x.message }); } };
