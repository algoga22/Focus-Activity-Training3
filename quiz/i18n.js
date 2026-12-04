// Language of THIS device (English or French). Each phone and the trainer screen choose their own language with the
// EN | FR switch; the choice is kept in localStorage. Answers are stored as letters, so the language never changes
// the data or the scores.
//
// t('English text {n}', { n }) returns the French text when the device is in French. The English text is the key:
// the French dictionaries are in i18n-fr-ui.js (screens) and i18n-fr-data.js (questions, game, case). The data modules
// (questions.js, game.js, log.js) stay in English; setLang() patches their exported objects in place, so the screens
// read the right language at render time.
import { QUESTIONS } from './questions.js?v=__V__';
import { ROOMS, PHASES } from './game.js?v=__V__';
import { CASE, FIELDS, CONTACTS, STATEMENT, MODEL, SELF_CHECKS } from './log.js?v=__V__';
import FR_UI from './i18n-fr-ui.js?v=__V__';
import FR_DATA, { FR_STRINGS } from './i18n-fr-data.js?v=__V__';

export const LANGS = ['en', 'fr'];
const KEY = 'quiz-lang';
const FR = { ...FR_STRINGS, ...FR_UI };
const DATA = { QUESTIONS, ROOMS, PHASES, CASE, FIELDS, CONTACTS, STATEMENT, MODEL, SELF_CHECKS };
const EN_DATA = structuredClone(DATA);

export let lang = LANGS.includes(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : 'en';
const missing = new Set(); // French texts not found (for testing: window.__i18nMissing)
window.__i18nMissing = missing;

/** Translate an English text. vars fill {name} placeholders (after translation). */
export function t(s, vars) {
  let out = s;
  if (lang === 'fr' && s) {
    if (Object.hasOwn(FR, s)) out = FR[s];
    else missing.add(s);
  }
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (Object.hasOwn(vars, k) ? vars[k] : m)) : out;
}

function merge(target, src) {
  for (const [k, v] of Object.entries(src)) {
    if (v && typeof v === 'object' && target[k] && typeof target[k] === 'object') merge(target[k], v);
    else target[k] = v;
  }
}
function applyData() {
  merge(DATA, structuredClone(EN_DATA));
  if (lang === 'fr') merge(DATA, structuredClone(FR_DATA));
  document.documentElement.lang = lang;
}

const listeners = [];
/** Called after the language changes: re-render the current screen. */
export const onLangChange = (fn) => listeners.push(fn);
export function setLang(l) {
  if (!LANGS.includes(l) || l === lang) return;
  lang = l;
  localStorage.setItem(KEY, l);
  applyData();
  listeners.forEach((fn) => fn(l));
}

/** The EN | FR switch (one per screen). Clicks are handled once for the whole page. */
export const langSwitch = () => `<span class="lang-switch" role="group" aria-label="${t('Language')}">${LANGS.map((l) =>
  `<button type="button" data-lang="${l}" class="${l === lang ? 'on' : ''}" aria-pressed="${l === lang}" title="${l === 'en' ? 'English' : 'Français'}">${l.toUpperCase()}</button>`).join('')}</span>`;
document.addEventListener('click', (e) => {
  const b = e.target.closest('.lang-switch [data-lang]');
  if (b) { e.preventDefault(); setLang(b.dataset.lang); }
});

applyData();
