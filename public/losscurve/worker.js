// Runs the student's Python in the browser: Pyodide (CPython as WebAssembly) in a worker, so that the page never freezes.
// in:  { type: 'run' | 'check' | 'ask', id, code, stdin, tests, name, args, files, index }   out: { type: 'say' | 'go' | 'done' | 'dead', id, text | json }
let ready = null, own = new Set(); const HOME = new URL('./', import.meta.url), NEED = { torch: ['numpy'], keras: ['numpy'], tensorflow: ['numpy'], sklearn: ['numpy', 'scikit-learn'], seaborn: ['matplotlib', 'pandas'] };
const say = (id, text) => postMessage({ type: 'say', id, text }), text = async u => { const r = await fetch(new URL(u, HOME)); if (!r.ok) throw new Error(`${u} could not be loaded.`); return r.text(); };
const start = (index, id) => ready ||= (async () => {
  say(id, 'Python is starting. The first time it loads about 10 MB, later it comes from this browser.'); const { loadPyodide } = await import(index + 'pyodide.mjs'), py = await loadPyodide({ indexURL: index }), list = JSON.parse(await text('files.json'));
  py.FS.mkdirTree('/lab/py'); py.FS.mkdirTree('/lab/data'); await Promise.all([...list.py.map(async f => py.FS.writeFile('/lab/py/' + f, await text('py/' + f))), ...list.data.map(async f => py.FS.writeFile('/lab/data/' + f, await text('data/' + f)))]);
  py.runPython("import sys, os\nsys.path.insert(0, '/lab/py')\nos.chdir('/lab/data')\nos.environ['MPLBACKEND'] = 'AGG'\nimport watch"); return py;
})();
const NAMES = { 'scikit-learn': 'scikit-learn', scipy: 'scipy', numpy: 'NumPy', pandas: 'pandas', matplotlib: 'matplotlib', nltk: 'nltk', statsmodels: 'statsmodels' };
onmessage = async ({ data: d }) => {
  try {
    const py = await start(d.index, d.id); if (d.files) for (const [n, c] of Object.entries(d.files)) { py.FS.writeFile('/lab/data/' + n, c); own.add(n); }
    if (d.type === 'ask') { py.globals.set('_n', d.name); py.globals.set('_a', JSON.stringify(d.args || {})); postMessage({ type: 'done', id: d.id, json: py.runPython('watch.ask(_n, _a)') }); return; }
    const want = Object.entries(NEED).filter(([k]) => new RegExp(`^\\s*(?:from|import)\\s+${k}\\b`, 'm').test(d.code)).flatMap(q => q[1]); if (/^\s*(from|import)\s+(pandas|scipy|statsmodels|matplotlib)\b/m.test(d.code)) want.push('numpy'); if (/as_frame/.test(d.code)) want.push('pandas');
    const tell = m => { const l = Object.keys(NAMES).filter(k => m.includes(k)); if (/^Loading/.test(m) && l.length) say(d.id, `Loading ${l.map(k => NAMES[k]).join(', ')}. Only the first time it takes longer.`); };
    if (want.length) await py.loadPackage([...new Set(want)], { messageCallback: tell }); await py.loadPackagesFromImports(d.code.replace(/^\s*(?:from|import)\s+(torch|keras|tensorflow)\b.*$/gm, ''), { messageCallback: tell });
    postMessage({ type: 'go', id: d.id }); py.globals.set('_c', d.code); py.globals.set('_i', d.stdin || ''); if (d.type === 'check') { py.globals.set('_t', JSON.stringify(d.tests)); } const go = () => py.runPython(d.type === 'check' ? 'watch.check(_c, _t)' : 'watch.run(_c, _i)'); let json = go();
    const miss = /requires (pandas|matplotlib)|No module named '([a-z]\w+)/.exec(JSON.parse(json).err || ''), pk = miss && ({ sklearn: 'scikit-learn', PIL: 'pillow' }[miss[2]] || miss[1] || miss[2]); if (pk) { const before = Object.keys(py.loadedPackages).length; await py.loadPackage([pk], { messageCallback: tell, errorCallback: () => { } }).catch(() => { }); if (Object.keys(py.loadedPackages).length > before) json = go(); }
    postMessage({ type: 'done', id: d.id, json });
  } catch (e) { const m = String(e?.message || e); if (!/PythonError|Traceback/.test(m) && !/^.{0,40}loaded/.test(m)) ready = null; postMessage({ type: 'dead', id: d.id, text: m.slice(-600) }); }
};
