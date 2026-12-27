// src/data/doomsdayTracker.js
// Live data for the Avengers: Doomsday forecast tracker
// (article: /learn/avengers-doomsday-box-office-python-prediction).
//
// TO UPDATE: add one row to RUN (and WORLDWIDE if there is a new figure), then change
// UPDATED. Everything in the dashboard (charts, scores, verdicts, the static HTML for
// search engines) is computed from these arrays. All money is in millions of US dollars.
// "est" = a weekend estimate that studios correct on Monday; replace it with the actual.

export const UPDATED = '2026-12-27';
export const RELEASE = '2026-12-18'; // US & Canada release (Friday = day 1)
export const PUBLISHED = '2026-12-20'; // the day the forecast in the article was published

// What the article assumed on December 20, kept unchanged as the benchmark.
export const ORIGINAL = {
  opening: 380,
  domestic: { low: 912, mid: 1001, high: 1144 },
  wwFit: { low: 2330, mid: 2570, high: 2960 },
  wwAvengers: { low: 2760, mid: 3030, high: 3470 },
};

// The same model rerun with the real opening (doomsday_forecast.py with OPENING = 365.3).
export const RERUN = {
  opening: 365.3,
  domestic: { low: 876, mid: 962, high: 1100 },
  wwFit: { low: 2240, mid: 2470, high: 2840 },
  wwAvengers: { low: 2650, mid: 2910, high: 3330 },
};

// Domestic (US & Canada) running total by day of release.
export const RUN = [
  { day: 1, date: '2026-12-18', total: 180, note: 'Opening day, previews included', source: 'Deadline' },
  { day: 3, date: '2026-12-20', total: 365.3, note: 'Opening weekend: record $365.3M', source: 'Box Office Mojo' },
  { day: 5, date: '2026-12-22', total: 456.1, note: 'Monday and Tuesday added $90.8M', source: 'Deadline' },
  { day: 6, date: '2026-12-23', total: 495.0, note: 'Wednesday', source: 'Box Office Mojo' },
  { day: 7, date: '2026-12-24', total: 519, note: 'Christmas Eve: $24.2M', source: 'ScreenStat' },
  { day: 10, date: '2026-12-27', total: 644.7, est: true, note: 'Second weekend: about $122M (est.)', source: 'Deadline, TheWrap' },
];

// Worldwide running total.
export const WORLDWIDE = [
  { date: '2026-12-20', total: 977.2, note: 'Opening weekend', source: 'Disney' },
  { date: '2026-12-24', total: 1277, note: '$519M domestic + $758M overseas', source: 'World of Reel' },
];

// Weekend grosses.
export const WEEKENDS = [
  { n: 1, label: 'Dec 18-20', gross: 365.3, source: 'Box Office Mojo' },
  { n: 2, label: 'Dec 25-27', gross: 122, est: true, source: 'TheWrap' },
];

// What happened to earlier event films after their second weekend:
// drop = how much the 2nd weekend fell from the opening (%), legs = final domestic / opening
// (same numbers as drop_model.py in the article).
// Source: Box Office Mojo (Brand New Day's final total from TheWrap).
const RAW = [
  // title, opening, second weekend, final domestic
  ['Force Awakens', 247.97, 149.20, 936.66],
  ['Black Panther', 202.00, 111.66, 700.06],
  ['The Avengers', 207.44, 103.05, 623.36],
  ['Infinity War', 257.70, 114.75, 678.82],
  ['Endgame', 357.12, 147.38, 858.37],
  ['Age of Ultron', 191.27, 77.75, 459.01],
  ['Brand New Day', 360.00, 144.25, 968.00],
  ['Batman v Superman', 166.01, 51.34, 330.36],
];
export const COMPARABLES = RAW.map(([title, opening, weekend2, domestic]) => ({
  title, opening, weekend2, domestic,
  drop: 100 * (1 - weekend2 / opening),
  legs: domestic / opening,
}));

// Reviews: Rotten Tomatoes critics score (%) and CinemaScore (opening-night audiences).
export const REVIEWS = [
  { title: 'The Avengers', short: 'Avengers', year: 2012, rt: 91, cinema: 'A+' },
  { title: 'Age of Ultron', short: 'Ultron', year: 2015, rt: 75, cinema: 'A' },
  { title: 'Infinity War', short: 'Inf. War', year: 2018, rt: 85, cinema: 'A' },
  { title: 'Endgame', year: 2019, rt: 94, cinema: 'A+' },
  { title: 'Doomsday', year: 2026, rt: 40, cinema: 'B', current: true },
];

export const OUTLOOK = { domestic: 900, worldwide: 2000, source: 'TheWrap, Dec 27: "$900 million domestic / $2 billion-plus global" within reach' };

/* ───────── derived numbers (used by the dashboard and the static page) ───────── */

const DAY = 86400000;
export const daysSince = (iso, now = new Date()) => Math.max(0, Math.floor((now - new Date(`${iso}T00:00:00Z`)) / DAY));
export const latest = (arr) => arr[arr.length - 1];

// Straight-line fit of legs on second-weekend drop (least squares).
export function fitDropModel(rows = COMPARABLES) {
  const n = rows.length;
  const mx = rows.reduce((s, r) => s + r.drop, 0) / n;
  const my = rows.reduce((s, r) => s + r.legs, 0) / n;
  let sxy = 0; let sxx = 0; let syy = 0;
  for (const r of rows) { sxy += (r.drop - mx) * (r.legs - my); sxx += (r.drop - mx) ** 2; syy += (r.legs - my) ** 2; }
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  const r2 = (sxy * sxy) / (sxx * syy);
  const resid = rows.map((r) => r.legs - (slope * r.drop + intercept));
  const se = Math.sqrt(resid.reduce((s, e) => s + e * e, 0) / (n - 2));
  return { slope, intercept, r2, se, predict: (x) => slope * x + intercept };
}

export function summary() {
  const run = latest(RUN);
  const ww = latest(WORLDWIDE);
  const [w1, w2] = WEEKENDS;
  const drop = w2 ? 100 * (1 - w2.gross / w1.gross) : null;
  const fit = fitDropModel();
  const legs = drop == null ? null : fit.predict(drop);
  return {
    run, ww, drop, fit, legs,
    dropModel: legs == null ? null : {
      low: Math.round((legs - fit.se) * RERUN.opening),
      mid: Math.round(legs * RERUN.opening),
      high: Math.round((legs + fit.se) * RERUN.opening),
    },
    openingMiss: 100 * (RERUN.opening / ORIGINAL.opening - 1),
    wwRatio: ww.total / (RUN.find((r) => r.date === ww.date)?.total || run.total),
  };
}
