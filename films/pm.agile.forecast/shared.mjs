// Dev tool, not shipped. Helpers the Projects agile films share (film split, step 1, 11 Dec 2026): the static-path
// compaction, the scene lengths from the narration and the beat stills, and the page script. The rooms of the two
// families (films/pm.agile.forecast/room.mjs, films/pm.agile.board/room.mjs) import it; so do their lesson films.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { shake } from '../_kit/shake.mjs';
import { resolveFilm } from '../_kit/build-film.mjs';
import { NARRATION_WPS } from '../_kit/assert.mjs';
import { beatStarts, minSceneDur, wordsOf, sayable } from '../_kit/timeline.mjs';

// Static paths with relative line-tos (the helper of pm.itproject.cutover and
// pm.itproject.uat): the same points, fewer bytes; each rewrite is read back.
function compactPath(d) {
  const tok = d.match(/[MLZ]|-?\d*\.?\d+/g);
  const n = (v) => { const a = Math.abs(v); const t = `${Math.floor(a / 10)}${a % 10 ? `.${a % 10}` : ''}`.replace(/^0\./, '.'); return (v < 0 ? '-' : '') + t; };
  let out = '';
  let cmd = '';
  let cur = [0, 0];
  let start = [0, 0];
  let last = '';
  const put2 = (c, nums) => {
    let s = c === last && c === 'l' ? '' : c;
    nums.forEach((v, i) => { const t = n(v); s += (i === 0 && s === '' && !t.startsWith('-') && out && /[\d.]$/.test(out)) || (i > 0 && !t.startsWith('-')) ? ` ${t}` : t; });
    out += s;
    last = c;
  };
  for (let i = 0; i < tok.length;) {
    if (/[MLZ]/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z') { put2('Z', []); cur = start; } continue; }
    const p = [Math.round(Number(tok[i]) * 10), Math.round(Number(tok[i + 1]) * 10)];
    i += 2;
    if (cmd === 'M') { put2('M', p); cur = p; start = p; cmd = 'L'; } else { put2('l', [p[0] - cur[0], p[1] - cur[1]]); cur = p; }
  }
  return out;
}
function pointsOf(d) {
  const tok = d.match(/[MLZlz]|-?\d*\.?\d+/g);
  const out = [];
  let cmd = '';
  let cur = [0, 0];
  let start = [0, 0];
  for (let i = 0; i < tok.length;) {
    if (/[MLZlz]/.test(tok[i])) { cmd = tok[i++]; if (/[Zz]/.test(cmd)) { out.push('Z'); cur = start; } continue; }
    const v = [Math.round(Number(tok[i]) * 10), Math.round(Number(tok[i + 1]) * 10)];
    i += 2;
    cur = cmd === 'l' ? [cur[0] + v[0], cur[1] + v[1]] : v;
    if (cmd === 'M') { start = cur; cmd = 'L'; out.push('M'); }
    out.push(cur.join());
  }
  return out.join(' ');
}
export const compact = (html) => html.replace(/ d="([MLZ\d.\s-]+)"/g, (m, d) => {
  if (/\.\d\d/.test(d)) return m;
  const c = compactPath(d);
  if (pointsOf(c) !== pointsOf(d)) throw new Error(`compactPath changed a path: ${d.slice(0, 60)}`);
  return ` d="${c}"`;
});

// The voice's text of a caption or narration line: the term and number markers resolved to what is written
export const plainSay = (src) => src.replace(/\{t:[^|}]*\|([^}]*)\}/g, '$1').replace(/\{n:([^}]*)\}/g, '$1');

// The checks every narration line passes (the film kit's guard runs on top): no symbol the voice would read aloud,
// no digit in the Dutch voice, none of the words espeak-ng misreads (they stay in captions and on cards). `misread`
// is the family's list of words it says around.
export function checkSay(SAY, misread) {
  for (const scene of SAY) for (const line of scene) for (const lang of ['nl', 'en']) {
    const said = sayable(plainSay(line[lang]), lang);
    if (/[/&×÷=+()“”"‘…%€<>~≈−]|:\S/.test(said)) throw new Error(`narration: a symbol the voice reads aloud in "${said.slice(0, 50)}"`);
    if (lang === 'nl' && /\d/.test(said)) throw new Error(`narration: a number in digits in "${said.slice(0, 50)}"`);
    if (misread[lang].test(said)) throw new Error(`narration: "${misread[lang].exec(said)[0]}" is misread by the ${lang} voice in "${said.slice(0, 60)}"`);
  }
}

// Each scene's length: its share of the narration (the longer of nl and en, at the kit's words a second), never
// shorter than its captions need, the whole as long as the narration needs (no padding), within `cap` seconds.
export function sizeScenes(spec, SAY, cap = 300) {
  const said = SAY.map((s) => Math.max(...['nl', 'en'].map((lang) => s.reduce((a, l) => a + wordsOf(sayable(plainSay(l[lang]), lang)), 0))));
  const all = said.reduce((a, b) => a + b, 0);
  const TOTAL = Math.min(cap, Math.round(all / NARRATION_WPS));
  spec.scenes.forEach((s, si) => {
    const need = Math.max(...['nl', 'en'].map((lang) => minSceneDur(wordsOf(s.beats.map((b) => plainSay(b[lang])).join(' ')) + 4)));
    s.dur = Math.max(Math.ceil(need), Math.floor((said[si] / all) * TOTAL));
  });
  const left = TOTAL - spec.scenes.reduce((a, s) => a + s.dur, 0);
  spec.scenes.map((s, si) => [si, (said[si] / all) * TOTAL - s.dur]).sort((x, y) => y[1] - x[1])
    .slice(0, Math.max(0, left)).forEach(([si]) => { spec.scenes[si].dur += 1; });
  const total = spec.scenes.reduce((a, s) => a + s.dur, 0);
  if (total > cap) throw new Error(`film is ${total} s, over ${cap} (words per scene ${said.join(' ')}, all ${all})`);
  return total;
}

// Each beat's still (reduced motion) sits late in its own share of the scene; a beat shorter than 4 s in either
// language is reported (a card-only point needs the time to be read).
export function setStills(spec, lessons) {
  const short = [];
  const resolved = resolveFilm(spec, lessons);
  resolved.scenes.forEach((rs, si) => {
    const st = beatStarts(rs, 'nl');
    spec.scenes[si].beats.forEach((b, bi) => {
      const a0 = st[bi] / rs.dur;
      const a1 = bi + 1 < st.length ? st[bi + 1] / rs.dur : 1;
      b.still = Math.round((a0 + 0.86 * (a1 - a0)) * 1000) / 1000;
    });
    for (const lang of ['nl', 'en']) {
      const s2 = beatStarts(rs, lang);
      s2.forEach((t, bi) => { const len = (bi + 1 < s2.length ? s2[bi + 1] : rs.dur) - t; if (len < 4) short.push(`${rs.id} beat ${bi + 1} (${lang}) ${len.toFixed(1)} s`); });
    }
  });
  if (short.length) console.warn(`beats under 4 s: ${short.join(', ')}`);
}

// The page script of a film: the kit (shaken to what the stage names), the preamble, the stage library of the
// family folder and the film's own stage (its scenes and the closing of the function), then the beat warp.
const noComments = (s) => s.replace(/^[ \t]*\/\/.*\n/gm, '');
export function pageScript({ here, kitScript, ownStage, preamble }) {
  const LIB = noComments(readFileSync(join(here, 'stage-lib.js'), 'utf8')).replace(/^[ \t]+/gm, '');
  const OWN = noComments(readFileSync(ownStage, 'utf8')).replace(/^[ \t]+/gm, '');
  const RUN = ['timeline.mjs', 'player-runtime.js', 'beatwarp.js'].map((f) => readFileSync(join(here, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${RUN}`);
  return `${kit.prelude}${kit.body}\n${preamble}${LIB}${OWN}\n;\n${readFileSync(join(here, '../_kit/beatwarp.js'), 'utf8')}`;
}
