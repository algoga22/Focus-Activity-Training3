// Trainer screen of game 2 "Write the log" (Challenge 4). host.js handles the room, the menu and the lobby;
// this module shows the case, runs the writing time and the review: anonymous entries with automatic checks,
// the model log and the class results.
import { CASE, FIELDS, CONTACTS, RIGHT_CONTACTS, STATEMENT, MODEL, MODEL_NEXT, WRITE_MINUTES, checks, scoreOf, MAX_SCORE, isEmpty } from './log.js?v=__V__';
import { avatar } from './brand.js?v=__V__';

// ---------------------------------------------------------------- shared pieces (also used by the phone page)
export const caseTimeline = (esc, cls = '') => `<ol class="timeline ${cls}">${CASE.events.map((e) =>
  `<li class="${e.noise ? 'noise' : ''}"><span class="tl-time">${esc(e.t)}</span><i class="fa-solid fa-${e.icon} tl-icon"></i><span>${esc(e.text)}</span></li>`).join('')}</ol>`;

export const statementText = (esc, e) => STATEMENT.map((part) => (typeof part === 'string' ? esc(part)
  : `<b class="blank ${(e?.[part.key] || '').trim() ? '' : 'empty'}">${esc((e?.[part.key] || '').trim() || part.ph)}</b>`)).join('');

export const checkChips = (esc, list, withDetail = false) => `<div class="checks">${list.map((c) =>
  `<span class="check ${c.ok ? 'ok' : c.flag ? 'flag' : 'miss'}" title="${esc(c.detail)}"><i class="fa-solid fa-${c.ok ? 'circle-check' : c.flag ? 'triangle-exclamation' : 'circle-xmark'}"></i> ${esc(c.label)}${withDetail ? ` <small>${esc(c.detail)}</small>` : ''}</span>`).join('')}</div>`;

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

  /** Entries of the people still in the room, in join order, without empty ones. */
  const entries = () => {
    const logs = getRoom().logs || {};
    return players().map(([uid, p]) => ({ uid, nick: p.nick, e: logs[uid] })).filter((x) => !isEmpty(x.e));
  };

  Object.assign(actions, {
    lBrief: () => be.setState(code, { phase: 'brief', q: 0, qKey: '' }),
    lWrite: () => be.setState(code, { phase: 'write', q: 0, qKey: '', startedAt: Date.now() }),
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
      <span class="pill"><i class="fa-solid fa-clipboard-list"></i> LO4 Log · LO3 Escalate</span></div>`;
  }

  const taskList = `<ol class="task-list">
      <li><b>1</b><span><b>Write the log row</b><br><span class="muted">Date & time · logged by · what happened & evidence · affected systems, data & people · actions & who was called</span></span></li>
      <li><b>2</b><span><b>Who must be contacted now?</b><br><span class="muted">Tick every right contact, avoid the traps</span></span></li>
      <li><b>3</b><span><b>Holding statement</b><br><span class="muted">Fill in the three blanks for the donors</span></span></li></ol>`;

  function buildBrief() {
    $('#main').innerHTML = `
      ${head(`Game 2 · ${esc(CASE.ngo)} · ${esc(CASE.day)}`)}
      <section class="case-layout">
        <div><p class="case-role">${esc(CASE.role)}</p>${caseTimeline(esc)}</div>
        <aside class="card task-card"><h3><i class="fa-solid fa-mobile-screen-button"></i> On your phone · ${WRITE_MINUTES} minutes · in pairs</h3>${taskList}
          <p class="muted"><i class="fa-solid fa-triangle-exclamation"></i> Facts and exact times only. Never passwords, guesses or blame.</p></aside>
      </section>`;
    setActions([['menu', '<i class="fa-solid fa-table-cells-large"></i> Menu', 'ghost'], ['lWrite', `Start writing (${WRITE_MINUTES} min) <i class="fa-solid fa-pen"></i>`, 'alert']]);
  }

  function buildWrite() {
    $('#main').innerHTML = `
      ${head(`Game 2 · writing · ${esc(CASE.day)}`)}
      <section class="case-layout">
        <div><p class="case-role">${esc(CASE.role)}</p>${caseTimeline(esc, 'compact')}</div>
        <aside class="side">
          <div class="clock" id="clock">${WRITE_MINUTES}:00</div>
          <div class="write-count"><div><span class="count" id="done">0</span><span class="muted"> handed in</span></div>
            <div><span class="count small" id="writing">0</span><span class="muted"> writing · <span id="joined">0</span> joined</span></div></div>
          <div class="answered-avatars" id="writers"></div>
          ${taskList}
        </aside>
      </section>`;
    setActions([RESTART, ['lClose', 'Close and review <i class="fa-solid fa-lock"></i>', 'alert']]);
    const tick = () => {
      const left = WRITE_MINUTES * 60 - Math.floor((Date.now() - state().startedAt) / 1000);
      const c = $('#clock'); if (!c) return;
      const a = Math.abs(left);
      c.textContent = `${left < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
      c.classList.toggle('hurry', left <= 60);
      c.classList.toggle('over', left < 0);
    };
    tick(); loop = setInterval(tick, 500);
    update();
  }

  function entryCard(x, i) {
    const list = checks(x.e);
    return `<button class="entry card" data-entry="${i}">
      <div class="entry-head"><b>Entry ${i + 1}</b><span class="entry-score">${scoreOf(x.e)} / ${MAX_SCORE}</span></div>
      ${FIELDS.filter((f) => f.key !== 'by').map((f) => `<div class="entry-field"><i class="fa-solid fa-${f.icon}"></i><span>${esc(x.e[f.key] || '–')}</span></div>`).join('')}
      ${checkChips(esc, list)}</button>`;
  }

  function buildReview() {
    const list = entries();
    let body;
    if (view === 'model') {
      body = `<section class="review-model">
        <h2><i class="fa-solid fa-star" style="color:var(--amber)"></i> A model log entry</h2>
        ${logTable(esc, MODEL, 'model')}
        <div class="model-grid">
          <div class="card"><h3>Who must be contacted now</h3>${contactList(esc, RIGHT_CONTACTS)}<p class="muted">${esc(MODEL_NEXT)}</p></div>
          <div class="card"><h3>Holding statement</h3><p class="statement">“${statementText(esc, MODEL)}”</p></div>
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
        <div class="card"><h3 style="margin-bottom:.4em">Entries that pass each check</h3>
          ${rows.map(({ c, rate }) => `<div class="lo-row ${n && rate < 0.6 ? 'weak' : ''}"><span class="lo-icon"><i class="fa-solid fa-${c.flag ? 'triangle-exclamation' : 'circle-check'}"></i></span><b>${esc(c.label)}</b>
            <div class="bar"><i class="fill" data-w="${Math.round(rate * 100)}"></i></div><span class="bar-num">${Math.round(rate * 100)}%</span></div>`).join('')}</div>
        <div style="display:flex;flex-direction:column;gap:1.2em">
          <div class="card" style="display:flex;align-items:center;gap:1.2em">
            <div class="gauge" style="--p:${avg / MAX_SCORE}"><div><b>${avg.toFixed(1)}</b><small>/ ${MAX_SCORE}</small></div></div>
            <div><h3>Average log</h3><div class="muted">${n} entr${n === 1 ? 'y' : 'ies'}</div></div></div>
          <div class="card"><h3 style="margin-bottom:.3em"><i class="fa-solid fa-phone-slash" style="color:var(--alert)"></i> Contacts forgotten</h3>
            ${missed.map(([name, k]) => `<div class="trap-row"><span>${esc(name)}</span><div class="bar"><i class="fill" data-w="${(k / tmax) * 100}"></i></div><b>${k}</b></div>`).join('')}
            <h3 style="margin:.6em 0 .3em"><i class="fa-solid fa-gas-pump" style="color:var(--alert)"></i> Trap contacts ticked</h3>
            ${traps.map(([name, k]) => `<div class="trap-row"><span>${esc(name)}</span><div class="bar"><i class="fill" data-w="${(k / tmax) * 100}"></i></div><b>${k}</b></div>`).join('')}</div>
        </div></section>`;
    } else if (focus != null && list[focus]) {
      const x = list[focus];
      body = `<section class="review-focus">
        <div class="entry-head big"><h2>Entry ${focus + 1}</h2><span class="entry-score">${scoreOf(x.e)} / ${MAX_SCORE}</span></div>
        ${logTable(esc, x.e)}
        <div class="model-grid">
          <div class="card"><h3>Contacts ticked</h3>${contactList(esc, x.e.contacts || '')}</div>
          <div class="card"><h3>Holding statement</h3><p class="statement">“${statementText(esc, x.e)}”</p></div>
        </div>
        ${checkChips(esc, checks(x.e), true)}</section>`;
    } else {
      body = list.length ? `<section class="entries">${list.map(entryCard).join('')}</section>`
        : '<div class="card"><h3>No entries yet</h3><p class="muted">Nobody has written anything. Use the model log to discuss the case.</p></div>';
    }
    const n = list.length;
    $('#main').innerHTML = `
      <div class="q-head"><div><div class="kicker"><i class="fa-solid fa-magnifying-glass"></i>Game 2 · review · ${n} entr${n === 1 ? 'y' : 'ies'} · anonymous</div>
        <h1 class="case-title">${view === 'model' ? 'What a good log looks like' : view === 'stats' ? 'How the room did' : focus != null ? 'One entry, up close' : 'Your log entries'}</h1></div>
        <span class="pill"><i class="fa-solid fa-clipboard-list"></i> ${esc(CASE.title)}</span></div>
      ${body}`;
    grow();
    const tab = (id, label, on) => [id, label, on ? '' : 'ghost'];
    setActions([RESTART,
      tab('lEntries', focus != null ? '<i class="fa-solid fa-arrow-left"></i> All entries' : '<i class="fa-solid fa-table-cells"></i> Entries', view === 'entries' && focus == null),
      tab('lModel', '<i class="fa-solid fa-star"></i> Model log', view === 'model'),
      tab('lStats', '<i class="fa-solid fa-chart-simple"></i> Results', view === 'stats'),
      ['lCsv', '<i class="fa-solid fa-download"></i> CSV', 'ghost'], ['menu', '<i class="fa-solid fa-table-cells-large"></i> Menu', 'ghost']]);
  }

  function update() {
    if (state()?.phase !== 'write' || !$('#done')) return;
    const logs = getRoom().logs || {};
    const list = players();
    $('#joined').textContent = list.length;
    $('#done').textContent = list.filter(([uid]) => logs[uid]?.done).length;
    $('#writing').textContent = list.filter(([uid]) => !isEmpty(logs[uid]) && !logs[uid]?.done).length;
    $('#writers').innerHTML = list.filter(([uid]) => !isEmpty(logs[uid]))
      .map(([uid]) => avatar(uid, logs[uid].done ? 'done' : '')).join('');
  }

  function build() {
    clearInterval(loop);
    const { phase } = state();
    ({ brief: buildBrief, write: buildWrite, review: buildReview })[phase]?.();
  }

  function downloadCsv() {
    const q = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
    const list = entries();
    const keys = [...FIELDS.map((f) => f.key), 'contacts', 's1', 's2', 's3'];
    const cks = checks({}).map((c) => c.key);
    const head = ['entry', 'nickname', ...keys, ...cks.map((k) => `check_${k}`), 'score'];
    const lines = list.map((x, i) => [i + 1, q(x.nick), ...keys.map((k) => q(x.e[k])), ...checks(x.e).map((c) => (c.ok ? 1 : 0)), scoreOf(x.e)].join(','));
    const blob = new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `log-game-${code}-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  }

  return {
    build() { view = 'entries'; focus = null; build(); },
    update,
    stop() { clearInterval(loop); },
  };
}
