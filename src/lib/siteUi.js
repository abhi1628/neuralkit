// src/lib/siteUi.js: small helpers for tiles and page headers.
export const inApp = (u) => /^\/(learn|tutorials|roadmaps|errors|breakit|playground|drive-day|virtual-labs|lab-programs|tools)(\/|$)/.test(u);
export const isNew = (d) => d && Date.now() - new Date(d) < 14 * 864e5;
export const colorOf = (s, subjects) => (subjects.find((x) => x.id === s?.[0]) || {}).color || '#2459b8';
