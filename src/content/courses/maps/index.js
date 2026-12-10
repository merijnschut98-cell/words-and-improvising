// v17: the subject maps by subject. A subject without a map keeps the list-only
// home.
import pm from './pm.js';
import eng from './eng.js';
import speak from './speak.js';

const MAPS = { pm, eng, speak };
export const mapFor = (subject) => MAPS[subject] || null;
