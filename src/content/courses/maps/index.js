// v17: the subject maps by subject. A subject without a map keeps the list-only
// home.
import pm from './pm.js';
import eng from './eng.js';
import speak from './speak.js';

const MAPS = { pm, eng, speak };
export const mapFor = (subject) => MAPS[subject] || null;

// D2 (DMAIC road): the phase of a module on its subject's map: the phase it is in
// ({ id, label, letter }), the toolbox for all phases ({ id: 'all', label }), or null
// (off the road, or a subject without phases).
export function phaseOf(moduleId) {
  const map = mapFor(String(moduleId).split('.')[0]);
  if (!map) return null;
  const ph = (map.phases || []).find((p) => p.modules.includes(moduleId));
  if (ph) return { id: ph.id, label: ph.label, letter: ph.letter };
  if (map.toolbox && map.toolbox.modules.includes(moduleId)) return { id: 'all', label: map.toolbox.label, letter: '' };
  return null;
}
