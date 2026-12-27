// LockStep's terminal isn't part of this lab. C programs that call other programs get a plain answer.
export const has = () => false, reads = () => false, names = () => []; export function run() { return { out: '', err: 'Other programs can\'t be started here.\n', code: 127 }; } export class Shell { }
