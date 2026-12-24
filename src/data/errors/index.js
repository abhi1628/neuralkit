// All pages of Error Doctor in one list. The outputs in runs.json are written by scripts/check-errors.mjs.
import python from './python.js'; import c from './c.js'; import cpp from './cpp.js'; import java from './java.js'; import javascript from './javascript.js';
import sql from './sql.js'; import verilog from './verilog.js'; import asm from './asm.js'; import cisco from './cisco.js';
const put = (list, lang) => list.map((e) => ({ lang, ...e }));
export const ERRORS = [...put(python, 'python'), ...put(c, 'c'), ...put(cpp, 'cpp'), ...put(java, 'java'), ...put(javascript, 'javascript'), ...sql, ...put(verilog, 'verilog'), ...put(asm, '8086'), ...put(cisco, 'cisco')];
export const LANGS = [['python', 'Python'], ['c', 'C'], ['cpp', 'C++'], ['java', 'Java'], ['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['sql', 'SQL'], ['plsql', 'PL/SQL'], ['verilog', 'Verilog'], ['8086', '8086 assembly'], ['cisco', 'Cisco IOS']];
export const LANG_NAME = Object.fromEntries(LANGS);
export { SETUP } from './sql.js';
