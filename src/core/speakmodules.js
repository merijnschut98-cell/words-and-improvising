// Speaking as modules (design 2026-12-10-speaking-modules, 1.3 and 1.4). Pure.
// Every drill belongs to exactly one module (one home for its mastery). Nothing in the old
// state moves: the modules read history, drill levels, medals and titles as they are.
import { DRILLS } from './progress.js';
import { masteryOf } from './mastery.js';
import { DRILL_GROUPS } from './layout.js';
import { medalFor, storedMedal, speakMedalFor, storedSpeakMedal, TIERS } from './flair.js';

const rankOf = (tier) => TIERS.indexOf(tier) + 1;

export const DRILL_MODULE = {
  real: 'speak.words',
  minute: 'speak.voice',
  pause: 'speak.voice',
  prep: 'speak.structure',
  frame: 'speak.structure',
  explain: 'speak.structure',
  story: 'speak.structure',
  bridge: 'speak.structure',
  listen: 'speak.talk',
  followUp: 'speak.talk',
  smalltalk: 'speak.talk',
  yesAnd: 'speak.talk',
  rapid: 'speak.pressure',
  pressure: 'speak.pressure',
  expert: 'speak.pressure',
  debate: 'speak.pressure',
};

// The three old medal groups that map onto one module each; `basics` has no single new home.
export const GROUP_MODULE = { structure: 'speak.structure', conversation: 'speak.talk', pressure: 'speak.pressure', basics: null };

export const drillModule = (drill) => DRILL_MODULE[drill] || null;
// The module's drills, in the order of DRILLS.
export const drillsOf = (moduleId) => DRILLS.filter((d) => DRILL_MODULE[d] === moduleId);

const group = (id) => DRILL_GROUPS.find((g) => g.id === id);
const higher = (a, b) => (rankOf(a) >= rankOf(b) ? a : b) || null;

// The tier an old drill group shows now: the stored medal or the one the rules give, whichever is higher.
function groupTier(state, groupId, now) {
  const g = group(groupId);
  if (!g) return null;
  return higher(storedSpeakMedal(state, groupId), speakMedalFor(state, g, now));
}

// The earned `basics` badge (its drills went to two modules, so it stays a badge on the progress screen).
export const basicsBadge = (state, now = Date.now()) => groupTier(state, 'basics', now);

// What the module screen and the home row show for a Speaking module, from the index and the state alone.
// medal: the higher of the module's course medal and the old group medal that maps onto it. A module with
// lessons still to come has no course medal (medalFor is null for it).
export function speakModuleModel(state, meta, now = Date.now()) {
  const history = (state && state.history) || [];
  const drills = drillsOf(meta.id).map((drill) => ({ drill, mastery: masteryOf(history, drill, now) }));
  const oldGroup = Object.keys(GROUP_MODULE).find((g) => GROUP_MODULE[g] === meta.id) || null;
  const course = higher(storedMedal(state, meta.subject, meta.id), medalFor(state, meta));
  const medal = higher(course, oldGroup ? groupTier(state, oldGroup, now) : null);
  return {
    id: meta.id,
    drills,
    owned: drills.filter((d) => d.mastery === 'own').length,
    practised: drills.filter((d) => d.mastery === 'practise').length,
    total: drills.length,
    medal: medal || null,
  };
}

// The topics of a module that are still to be written, in the language; none for a module without any.
export const comingTopicsOf = (meta, lang = 'nl') => ((meta && meta.comingTopics) || []).map((x) => ({ id: x.id, title: x.title[lang] || x.title.en }));
