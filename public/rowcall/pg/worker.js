// PostgreSQL, away from the page. About 5.5 MB are loaded the first time somebody chooses it.
import { PGlite } from '../vendor/pg/pglite.js'; import { core } from './core.js';
const at = f => new URL('../vendor/pg/' + f, import.meta.url).href, got = async f => { const r = await fetch(at(f)); if (!r.ok) throw new Error('PostgreSQL could not be loaded. Check the connection.'); return r; };
/** The server may already have unpacked a .gz file */
const unzip = async f => { const b = new Uint8Array(await (await got(f)).arrayBuffer()); return b[0] === 0x1f && b[1] === 0x8b ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : b; };
let parts = null; const load = () => parts ||= Promise.all([unzip('pglite.wasm.gz').then(b => WebAssembly.compile(b)), unzip('initdb.wasm.gz').then(b => WebAssembly.compile(b)), unzip('pglite.data.gz').then(b => new Blob([b]))]).catch(e => { parts = null; throw e; });
const vector = { name: 'vector', setup: async (_, o) => ({ emscriptenOpts: o, bundlePath: new URL(at('vector.bin')) }) };
const API = core(async o => { const [pgliteWasmModule, initdbWasmModule, fsBundle] = await load(); return PGlite.create({ ...o, pgliteWasmModule, initdbWasmModule, fsBundle, extensions: { vector } }); });
let line = Promise.resolve(); onmessage = e => { const { id, f, a } = e.data; line = line.then(async () => { try { postMessage({ id, ok: await API[f](a || {}) }); } catch (x) { postMessage({ id, bad: String(x?.message || x) }); } }); };
postMessage({ ready: true });
