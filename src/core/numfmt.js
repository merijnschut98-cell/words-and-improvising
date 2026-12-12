// Locale-aware decimal formatting: nl uses a comma, en a point.
// Integers and non-numbers pass through unchanged.
export function fmtNum(n, lang) {
  if (typeof n !== 'number' || !Number.isFinite(n) || Number.isInteger(n)) return n;
  const s = String(n);
  return lang === 'nl' ? s.replace('.', ',') : s;
}

// Fixed decimals (default 1) in the active language.
export function fmtFixed(n, lang, digits = 1) {
  const s = Number(n).toFixed(digits);
  return lang === 'nl' ? s.replace('.', ',') : s;
}
