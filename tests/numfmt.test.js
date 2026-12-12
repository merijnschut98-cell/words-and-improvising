import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fmtNum, fmtFixed } from '../src/core/numfmt.js';
import { translator } from '../src/i18n.js';

test('fmtNum follows the language', () => {
  assert.equal(fmtNum(2.5, 'nl'), '2,5');
  assert.equal(fmtNum(2.5, 'en'), '2.5');
  assert.equal(fmtNum(3, 'nl'), 3);
  assert.equal(fmtNum(null, 'nl'), null);
});

test('fmtFixed follows the language', () => {
  assert.equal(fmtFixed(1.25, 'nl'), '1,3');
  assert.equal(fmtFixed(2, 'nl'), '2,0');
  assert.equal(fmtFixed(2, 'en'), '2.0');
});

test('translator shows decimals with the language separator', () => {
  const nl = translator('nl');
  const en = translator('en');
  assert.match(nl('weekFillers', 2.5), /2,5/);
  assert.match(en('weekFillers', 2.5), /2\.5/);
  assert.match(nl('weekFillersDown', 1.5, 2.5), /2,5 → 1,5/);
  assert.match(nl('pb_fillerRate', 1.2), /1,2/);
  assert.match(nl('challengeText', 'x', 100, 2.5), /2,5/);
  assert.match(nl('voice_fact_pace', 4.5), /4,5/);
  assert.match(nl('voice_fact_phrases', 3, 2.5), /2,5/);
  assert.match(nl('voice_fact_volume', 6.5, -3.5), /6,5.*zachter/);
  assert.match(nl('lbHintPace', 120.5), /120,5/);
});

test('calibration and gap lines use the decimal comma in nl', () => {
  const nl = translator('nl');
  assert.match(nl('calib_harsh', -1.5, 8), /1,5 lager/);
  assert.match(nl('calib_fair', 0.5, 8), /0,5/);
  assert.match(nl('calibListen_generous', 1.5, 4), /1,5/);
  assert.match(nl('lbGap_generous', 4, 2.5, 1.5), /1,5/);
  assert.match(nl('friendsCalib', 3, 4.5, 3.5, 2), /4,5.*3,5/);
  assert.match(translator('en')('calib_harsh', -1.5, 8), /1\.5/);
});

test('English templates keep the decimal point', () => {
  const en = translator('en');
  assert.match(en('calib_fair', 0.5, 8), /within 0\.5 of/);
  assert.match(en('calib_fair', -0.5, 8), /within 0\.5 of/);
  assert.match(en('friendsCalib', 3, 4.5, 3.5, 2), /4\.5.*3\.5/);
  assert.match(en('lbGap_generous', 4, 2.5, 1.5), /1\.5 too high/);
});

test('translator leaves integers, negatives and missing values usable', () => {
  const nl = translator('nl');
  assert.match(nl('voice_fact_phrases', 1, 2.5), /^1 zinsstuk,/);
  assert.match(nl('voice_fact_volume', 6.5, -3.5), /werd je zachter/);
  assert.match(nl('voice_fact_volume', 6.5, -1.5), /bleef je gelijk/);
  assert.match(nl('voice_fact_volume', 6.5, null), /6,5 dB$/);
  assert.equal(nl.num(-1.5), '-1,5');
  assert.equal(nl.num(undefined), undefined);
  assert.ok(Number.isNaN(nl.num(NaN)));
});
