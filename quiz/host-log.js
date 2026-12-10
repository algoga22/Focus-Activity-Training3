// Trainer screen of game 2 "Write the log" (Challenge 4). host.js handles the room, the menu and the lobby;
// this module shows the case and runs the three steps of the writing time (state.phase 'write', state.step
// 'plan' | 'log' | 'check'), then the review: anonymous entries with their checks, the model log and the class results.
// Part 2 reveals one fact every REVEAL_SECONDS: the host writes state.shown, the phones follow it.
import { CASE, FIELDS, CONTACTS, RIGHT_CONTACTS, STATEMENT, MODEL, MODEL_NEXT, PLAN_MINUTES, LOG_MINUTES, START_EVENTS, REVEAL_SECONDS, checks, scoreOf, MAX_SCORE, isEmpty, hasRow } from './log.js?v=__V__';
import { avatar } from './brand.js?v=__V__';
import { t } from './i18n.js?v=__V__';

// ---------------------------------------------------------------- shared pieces (also used by the phone page)
/** The case as a timeline: the first `n` facts (all by default); with `more`, a line saying more facts are coming. */
// "Mon 13/10 16:30" → the date on a small line above the time, so the time column stays narrow
const tlTime = (esc, x) => { const m = /^(.*\S)\s+(\d\d:\d\d)$/.exec(x); return m ? `<small>${esc(m[1])}</small>${esc(m[2])}` : esc(x); };
export const caseTimeline = (esc, cls = '', n = CASE.events.length, more = false) => `<ol class="timeline ${cls}">${CASE.events.slice(0, n).map((e, i) =>
  `<li class="${e.noise ? 'noise' : ''} ${i >= START_EVENTS && i === n - 1 ? 'new' : ''}"><span class="tl-time">${tlTime(esc, e.t)}</span><i class="fa-solid fa-${e.icon} tl-icon"></i><span>${esc(e.text)}</span></li>`).join('')}${
  more && n < CASE.events.length ? `<li class="more"><span class="tl-time">…</span><i class="fa-solid fa-hourglass-half fa-fade tl-icon"></i><span>${t('More facts arrive soon ({n} to go)', { n: CASE.events.length - n })}</span></li>` : ''}</ol>`;

export const statementText = (esc, e) => STATEMENT.map((part) => (typeof part === 'string' ? esc(part)
  : `<b class="blank ${(e?.[part.key] || '').trim() ? '' : 'empty'}">${esc((e?.[part.key] || '').trim() || part.ph)}</b>`)).join('');

// Labels of checks(): the self-checks come from SELF_CHECKS (already in the device language), the two automatic
// checks (contacts, statement) are translated here.
const checkLabel = (c) => (c.self ? c.label : t(c.label));
const checkDetail = (c) => (c.self ? c.detail : c.key === 'contacts'
  ? c.detail.replace(/(\d+) traps?/, (m, n) => t(n === '1' ? '{n} trap' : '{n} traps', { n })) : t(c.detail));
export const checkChips = (esc, list, withDetail = false) => `<div class="checks">${list.map((c) =>
  `<span class="check ${c.ok ? 'ok' : c.flag ? 'flag' : 'miss'}" title="${esc(checkDetail(c))}"><i class="fa-solid fa-${c.ok ? 'circle-check' : c.flag ? 'triangle-exclamation' : 'circle-xmark'}"></i> ${esc(checkLabel(c))}${withDetail ? ` <small>${esc(checkDetail(c))}</small>` : ''}</span>`).join('')}</div>`;

export const logTable = (esc, e, cls = '') => `<div class="log-row ${cls}">${FIELDS.map((f) =>
  `<div class="log-cell"><div class="log-head"><i class="fa-solid fa-${f.icon}"></i> ${esc(f.label)}</div><div class="log-text">${esc(e?.[f.key] || '') || '<span class="muted">–</span>'}</div></div>`).join('')}</div>`;

export const contactList = (esc, picked = '', reveal = true) => `<div class="contact-list">${Object.entries(CONTACTS).map(([l, c]) => {
  const on = picked.includes(l);
  const cls = reveal ? (c.ok ? (on ? 'ok' : 'missed') : on ? 'trap' : 'off') : on ? 'on' : 'off';
  return `<span class="contact ${cls}"><i class="fa-solid fa-${c.icon}"></i> ${esc(c.short)}${reveal && on ? (c.ok ? ' <i class="fa-solid fa-check"></i>' : ' <i class="fa-solid fa-xmark"></i>') : ''}</span>`;
}).join('')}</div>`;

// ---------------------------------------------------------------- controller
export function createLog(ctx) {
  const { be, code, $, esc, setActions, actions, RESTART, grow, getRoom, players } = ctx;
  let loop = null;
  let view = 'entries';   // review: entries | model | stats
  let focus = null;       // review: index of the entry shown big
  const state = () => getRoom().state;
  const online = () => !!getRoom().logOnline; // online session: the log row is typed on the website, not on paper

  /** Entries of the people still in the room, in join order, without empty ones. */
  const entries = () => {
    const logs = getRoom().logs || {};
    return players().map(([uid, p]) => ({ uid, nick: p.nick, e: logs[uid] })).filter((x) => !isEmpty(x.e));
  };

  Object.assign(actions, {
    lBrief: () => be.setState(code, { phase: 'brief', q: 0, qKey: '' }),
    lWrite: () => be.setState(code, { phase: 'write', step: 'plan', q: 0, qKey: '', shown: START_EVENTS, startedAt: Date.now() }),
    lLog: () => be.setState(code, { ...state(), step: 'log', shown: START_EVENTS, startedAt: Date.now(), revealFrom: Date.now() }),
    lReveal: () => reveal(true),
    lCheck: () => be.setState(code, { ...state(), step: 'check', shown: CASE.events.length }),
    lClose: () => be.setState(code, { ...state(), phase: 'review' }),
    lEntries: () => { view = 'entries'; focus = null; build(); },
    lModel: () => { view = 'model'; focus = null; build(); },
    lStats: () => { view = 'stats'; focus = null; build(); },
    lCsv: downloadCsv,
  });
  $('#main').addEventListener('click', (e) => {
    const card = e.target.closest('[data-entry]');
    if (card && state()?.phase === 'review' && getRoom().mode === 'log') { focus = Number(card.dataset.entry); build(); }
  });

  function head(kicker) {
    return `<div class="q-head"><div><div class="kicker"><i class="fa-solid fa-clipboard-list"></i>${kicker}</div>
      <h1 class="case-title">${esc(CASE.title)}</h1></div>
      <span class="pill"><i class="fa-solid fa-clipboard-list"></i> ${t('LO4 Log · LO3 Escalate')}</span></div>`;
  }

  const taskList = (now) => (online() ? `<ol class="task-list">
      <li class="${now === 'plan' ? 'now' : ''}"><b>1</b><span><b>${t('Part 1 · {n} min · on the website', { n: PLAN_MINUTES })}</b><br><span class="muted">${t('Who must be contacted now? · fill in the holding statement')}</span></span></li>
      <li class="${now === 'log' ? 'now' : ''}"><b>2</b><span><b>${t('Part 2 · {n} min · on the website', { n: LOG_MINUTES })}</b><br><span class="muted">${t('New facts arrive one by one: decide what to log and type one log row (date & time · logged by · what happened & evidence · affected · actions & who was called)')}</span></span></li>
      <li class="${now === 'check' ? 'now' : ''}"><b>3</b><span><b>${t('Check · on the website')}</b><br><span class="muted">${t('Compare your log row with the model and tick what it has')}</span></span></li></ol>`
    : `<ol class="task-list">
      <li class="${now === 'plan' ? 'now' : ''}"><b>1</b><span><b>${t('Part 1 · {n} min · on the phone', { n: PLAN_MINUTES })}</b><br><span class="muted">${t('Who must be contacted now? · fill in the holding statement')}</span></span></li>
      <li class="${now === 'log' ? 'now' : ''}"><b>2</b><span><b>${t('Part 2 · {n} min · on the paper sheet', { n: LOG_MINUTES })}</b><br><span class="muted">${t('New facts arrive one by one: decide what to log in Part B (date & time · logged by · what happened & evidence · affected · actions & who was called)')}</span></span></li>
      <li class="${now === 'check' ? 'now' : ''}"><b>3</b><span><b>${t('Check · on the phone')}</b><br><span class="muted">${t('Compare your sheet with the model log and tick what it has')}</span></span></li></ol>`);

  function buildBrief() {
    $('#main').innerHTML = `
      ${head(`${t('Game 2')} · ${esc(CASE.ngo)} · ${esc(CASE.day)}`)}
      <section class="case-layout">
        <div class="brief-box card">
          <p class="case-role" style="font-size:1.1em">${t("{day}, in the morning. You are the <b>admin volunteer</b> of {ngo}. Something is wrong with the Treasurer's mailbox.", { day: esc(CASE.day), ngo: esc(CASE.ngo) })}</p>
          ${online() ? `<div class="sheet-hint"><i class="fa-solid fa-laptop"></i><div><b>${t('Type the log on the website')}</b><br><span class="muted">${t('Open the link on your computer if you can (a phone works too). Everything is saved as you type.')}</span></div></div>
          <div class="sheet-hint"><i class="fa-solid fa-file-pdf"></i><div><b>${t('One entry each')}</b><br><span class="muted">${t('The desk sheet (PDF) has the same incident log table: download it at the end, to keep.')}</span></div></div>`
    : `<div class="sheet-hint"><i class="fa-solid fa-file-pen"></i><div><b>${t('Take the printed take-home sheet')}</b><br><span class="muted">${t('Two copies each: one to fill in now, one to keep. Part B on the back is the incident log.')}</span></div></div>
          <div class="sheet-hint"><i class="fa-solid fa-user-group"></i><div><b>${t('Work in pairs')}</b><br><span class="muted">${t('One phone and one sheet per pair is enough.')}</span></div></div>`}
        </div>
        <aside class="card task-card"><h3><i class="fa-solid fa-list-ol"></i> ${t('{n} minutes in 3 steps', { n: PLAN_MINUTES + LOG_MINUTES })}</h3>${taskList()}
          <p class="muted"><i class="fa-solid fa-triangle-exclamation"></i> ${t('Facts and exact times only. Never passwords, guesses or blame.')}</p></aside>
      </section>`;
    setActions([['menu', `<i class="fa-solid fa-table-cells-large"></i> ${t('Menu')}`, 'ghost'], ['lWrite', `${t('Start part 1 ({n} min)', { n: PLAN_MINUTES })} <i class="fa-solid fa-phone-volume"></i>`, 'alert']]);
  }

  function counters(label) {
    return `<div class="write-count"><div><span class="count" id="done">0</span><span class="muted"> ${label}</span></div>
      <div><span class="muted">${t('{n} joined', { n: '<span id="joined">0</span>' })}</span></div></div>
      <div class="answered-avatars" id="writers"></div>`;
  }

  function buildWrite() {
    const st = state();
    const step = st.step || 'plan';
    if (step === 'check') return buildCheck();
    const plan = step === 'plan';
    const minutes = plan ? PLAN_MINUTES : LOG_MINUTES;
    $('#main').innerHTML = `
      ${head(`${t('Game 2')} · ${plan ? t('part 1 · who to call & holding statement') : online() ? t('part 2 · type the log row on the website') : t('part 2 · log the facts on your paper sheet')} · ${esc(CASE.day)}`)}
      <section class="case-layout">
        <div><p class="case-role">${esc(CASE.role)}</p><div id="tl">${caseTimeline(esc, plan ? '' : 'compact', st.shown || START_EVENTS, true)}</div></div>
        <aside class="side">
          <div class="clock" id="clock">${minutes}:00</div>
          ${counters(online() ? t('entries started') : t('pairs answered'))}
          ${taskList(step)}
          ${plan ? '' : '<p class="muted" id="nextFact"></p>'}
        </aside>
      </section>`;
    setActions(plan ? [RESTART, ['lLog', `${t('Part 2: log the facts ({n} min)', { n: LOG_MINUTES })} <i class="fa-solid fa-arrow-right"></i>`, 'alert']]
      : [RESTART, ['lReveal', `<i class="fa-solid fa-forward"></i> ${t('Next fact now')}`, 'ghost'], ['lCheck', `${t('Check the sheets')} <i class="fa-solid fa-list-check"></i>`, 'alert']]);
    const tick = () => {
      const s = state();
      const left = minutes * 60 - Math.floor((Date.now() - s.startedAt) / 1000);
      const c = $('#clock'); if (!c) return;
      const a = Math.abs(left);
      c.textContent = `${left < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
      c.classList.toggle('hurry', left <= 60);
      c.classList.toggle('over', left < 0);
      if (!plan) reveal(false);
    };
    tick(); loop = setInterval(tick, 500);
    update();
  }

  /** Part 2: show the next fact when its time has come (or now, if `now`). */
  function reveal(now) {
    const s = state();
    if (s?.phase !== 'write' || s.step !== 'log') return;
    const shown = s.shown || START_EVENTS;
    const total = CASE.events.length;
    const due = START_EVENTS + Math.floor((Date.now() - (s.revealFrom || s.startedAt)) / (REVEAL_SECONDS * 1000));
    const hint = $('#nextFact');
    if (hint) {
      const wait = REVEAL_SECONDS - Math.floor(((Date.now() - (s.revealFrom || s.startedAt)) / 1000) % REVEAL_SECONDS);
      hint.innerHTML = shown < total ? `<i class="fa-solid fa-hourglass-half"></i> ${t('Next fact in {n} s', { n: wait })}` : `<i class="fa-solid fa-check"></i> ${t('All the facts are on the screen')}`;
    }
    if (shown >= total) return;
    if (now) {
      // the next fact now, and the following ones REVEAL_SECONDS after it
      be.setState(code, { ...s, shown: shown + 1, revealFrom: Date.now() - (shown + 1 - START_EVENTS) * REVEAL_SECONDS * 1000 });
    } else if (due > shown) be.setState(code, { ...s, shown: Math.min(total, due) });
  }

  function buildCheck() {
    $('#main').innerHTML = `
      <div class="q-head"><div><div class="kicker"><i class="fa-solid fa-list-check"></i>${online() ? t('Game 2 · check your log row · tick what it has') : t('Game 2 · check your sheet · tick on your phone what your log row has')}</div>
        <h1 class="case-title">${t('A model log entry')}</h1></div>
        <span class="pill"><i class="fa-solid fa-clipboard-list"></i> ${esc(CASE.title)}</span></div>
      <section class="review-model">
        ${logTable(esc, MODEL, 'model')}
        <div class="model-grid">
          <div class="card"><h3><i class="fa-solid fa-triangle-exclamation" style="color:var(--alert)"></i> ${t('Not in the log')}</h3>
            <p class="muted" style="margin:0">${t('Tom\'s WhatsApp at 09:25: "probably Claire\'s fault" is a guess and blame, and the password must never be written down. Only facts and exact times.')}</p></div>
          <div class="card">${counters(online() ? t('entries handed in') : t('pairs handed in'))}</div>
        </div></section>`;
    setActions([RESTART, ['lClose', `${t('Close and see the results')} <i class="fa-solid fa-lock"></i>`, 'alert']]);
    update();
  }

  function entryCard(x, i) {
    const list = checks(x.e);
    return `<button class="entry card" data-entry="${i}">
      <div class="entry-head"><b>${t('Entry {n}', { n: i + 1 })}</b><span class="entry-score">${scoreOf(x.e)} / ${MAX_SCORE}</span></div>
      ${contactList(esc, x.e.contacts || '')}
      ${hasRow(x.e) ? FIELDS.filter((f) => ['when', 'what', 'actions'].includes(f.key) && (x.e[f.key] || '').trim()).map((f) =>
        `<div class="entry-field"><i class="fa-solid fa-${f.icon}"></i><span>${esc(x.e[f.key])}</span></div>`).join('') : ''}
      <p class="statement small">“${statementText(esc, x.e)}”</p>
      ${checkChips(esc, list)}</button>`;
  }

  function buildReview() {
    const list = entries();
    let body;
    if (view === 'model') {
      body = `<section class="review-model">
        <h2><i class="fa-solid fa-star" style="color:var(--amber)"></i> ${t('A model log entry')}</h2>
        ${logTable(esc, MODEL, 'model')}
        <div class="model-grid">
          <div class="card"><h3>${t('Who must be contacted now')}</h3>${contactList(esc, RIGHT_CONTACTS)}<p class="muted">${esc(t(MODEL_NEXT))}</p></div>
          <div class="card"><h3>${t('Holding statement')}</h3><p class="statement">“${statementText(esc, MODEL)}”</p></div>
        </div></section>`;
    } else if (view === 'stats') {
      const n = list.length;
      const all = list.map((x) => checks(x.e));
      const rows = (all[0] || checks({})).map((c, k) => ({ c, rate: n ? all.filter((l) => l[k].ok).length / n : 0 }));
      const traps = Object.entries(CONTACTS).filter(([, c]) => !c.ok).map(([l, c]) => [c.short, list.filter((x) => (x.e.contacts || '').includes(l)).length]);
      const missed = Object.entries(CONTACTS).filter(([, c]) => c.ok).map(([l, c]) => [c.short, list.filter((x) => !(x.e.contacts || '').includes(l)).length]);
      const avg = n ? list.reduce((s, x) => s + scoreOf(x.e), 0) / n : 0;
      const tmax = Math.max(1, ...traps.map((t) => t[1]), ...missed.map((t) => t[1]));
      body = `<section class="summary log-stats">
        <div class="card"><h3 style="margin-bottom:.4em">${t('Entries that pass each check')}</h3>
          ${rows.map(({ c, rate }) => `<div class="lo-row ${n && rate < 0.6 ? 'weak' : ''}"><span class="lo-icon"><i class="fa-solid fa-${c.flag ? 'triangle-exclamation' : 'circle-check'}"></i></span><b>${esc(checkLabel(c))}</b>
            <div class="bar"><i class="fill" data-w="${Math.round(rate * 100)}"></i></div><span class="bar-num">${Math.round(rate * 100)}%</span></div>`).join('')}</div>
        <div style="display:flex;flex-direction:column;gap:1.2em">
          <div class="card" style="display:flex;align-items:center;gap:1.2em">
            <div class="gauge" style="--p:${avg / MAX_SCORE}"><div><b>${avg.toFixed(1)}</b><small>/ ${MAX_SCORE}</small></div></div>
            <div><h3>${t('Average score')}</h3><div class="muted">${t(n === 1 ? '{n} entry' : '{n} entries', { n })}</div></div></div>
          <div class="card"><h3 style="margin-bottom:.3em"><i class="fa-solid fa-phone-slash" style="color:var(--alert)"></i> ${t('Contacts forgotten')}</h3>
            ${missed.map(([name, k]) => `<div class="trap-row"><span>${esc(name)}</span><div class="bar"><i class="fill" data-w="${(k / tmax) * 100}"></i></div><b>${k}</b></div>`).join('')}
            <h3 style="margin:.6em 0 .3em"><i class="fa-solid fa-gas-pump" style="color:var(--alert)"></i> ${t('Trap contacts ticked')}</h3>
            ${traps.map(([name, k]) => `<div class="trap-row"><span>${esc(name)}</span><div class="bar"><i class="fill" data-w="${(k / tmax) * 100}"></i></div><b>${k}</b></div>`).join('')}</div>
        </div></section>`;
    } else if (focus != null && list[focus]) {
      const x = list[focus];
      body = `<section class="review-focus">
        <div class="entry-head big"><h2>${t('Entry {n}', { n: focus + 1 })}</h2><span class="entry-score">${scoreOf(x.e)} / ${MAX_SCORE}</span></div>
        <div class="model-grid">
          <div class="card"><h3>${t('Contacts ticked')}</h3>${contactList(esc, x.e.contacts || '')}</div>
          <div class="card"><h3>${t('Holding statement')}</h3><p class="statement">“${statementText(esc, x.e)}”</p></div>
        </div>
        ${hasRow(x.e) ? `<h3 style="margin:.2em 0 0">${t('Their log row')}</h3>${logTable(esc, x.e)}<h3 style="margin:.2em 0 0">${t('Self-check')}</h3>`
          : `<h3 style="margin:.2em 0 0">${t('Their paper log row: self-check')}</h3>`}
        ${checkChips(esc, checks(x.e), !hasRow(x.e))}</section>`;
    } else {
      body = list.length ? `<section class="entries">${list.map(entryCard).join('')}</section>`
        : `<div class="card"><h3>${t('No entries yet')}</h3><p class="muted">${t('Nobody has written anything. Use the model log to discuss the case.')}</p></div>`;
    }
    const n = list.length;
    $('#main').innerHTML = `
      <div class="q-head"><div><div class="kicker"><i class="fa-solid fa-magnifying-glass"></i>${t('Game 2')} · ${t('review')} · ${t(n === 1 ? '{n} entry' : '{n} entries', { n })} · ${t('anonymous')}</div>
        <h1 class="case-title">${view === 'model' ? t('What a good log looks like') : view === 'stats' ? t('How the room did') : focus != null ? t('One entry, up close') : t('Your log entries')}</h1></div>
        <span class="pill"><i class="fa-solid fa-clipboard-list"></i> ${esc(CASE.title)}</span></div>
      ${body}`;
    grow();
    const tab = (id, label, on) => [id, label, on ? '' : 'ghost'];
    setActions([RESTART,
      tab('lEntries', focus != null ? `<i class="fa-solid fa-arrow-left"></i> ${t('All entries')}` : `<i class="fa-solid fa-table-cells"></i> ${t('Entries')}`, view === 'entries' && focus == null),
      tab('lModel', `<i class="fa-solid fa-star"></i> ${t('Model log')}`, view === 'model'),
      tab('lStats', `<i class="fa-solid fa-chart-simple"></i> ${t('Results')}`, view === 'stats'),
      ['lCsv', '<i class="fa-solid fa-download"></i> CSV', 'ghost'], ['menu', `<i class="fa-solid fa-table-cells-large"></i> ${t('Menu')}`, 'ghost']]);
  }

  function update() {
    const s = state();
    if (s?.phase !== 'write' || !$('#done')) return;
    if (s.step === 'log' && $('#tl') && $('#tl').dataset.n !== String(s.shown)) {
      $('#tl').dataset.n = s.shown;
      $('#tl').innerHTML = caseTimeline(esc, 'compact', s.shown, true);
    }
    const logs = getRoom().logs || {};
    const list = players();
    const check = s.step === 'check';
    const counted = ([uid]) => (check ? logs[uid]?.done : !isEmpty(logs[uid]));
    $('#joined').textContent = list.length;
    $('#done').textContent = list.filter(counted).length;
    $('#writers').innerHTML = list.filter(counted).map(([uid]) => avatar(uid, 'done')).join('');
  }

  function build() {
    clearInterval(loop);
    const { phase } = state();
    ({ brief: buildBrief, write: buildWrite, review: buildReview })[phase]?.();
  }

  function downloadCsv() {
    const q = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
    const list = entries();
    const keys = ['contacts', 's1', 's2', 's3', ...FIELDS.map((f) => f.key), 'self'];
    const cks = checks({}).map((c) => c.key);
    const head = ['entry', 'nickname', ...keys, ...cks.map((k) => `check_${k}`), 'score'];
    const lines = list.map((x, i) => [i + 1, q(x.nick), ...keys.map((k) => q(x.e[k])), ...checks(x.e).map((c) => (c.ok ? 1 : 0)), scoreOf(x.e)].join(','));
    const blob = new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `log-game-${code}-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  }

  return {
    build() { view = 'entries'; focus = null; build(); },
    /** Same screen again (e.g. after a language change), keeping the review tab and the entry shown big. */
    rebuild() { build(); },
    update,
    stop() { clearInterval(loop); },
  };
}
