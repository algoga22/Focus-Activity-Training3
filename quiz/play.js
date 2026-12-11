import { connect, DEMO, escapeHtml as esc } from './backend.js?v=__V__';
import { QUESTIONS, normalise, score, MAX_POINTS, AFTER, answerKey } from './questions.js?v=__V__';
import { SCENES } from './scenes.js?v=__V__';
import { wordmark, avatar, cyberName, TRAINING, BOOTCAMP } from './brand.js?v=__V__';
import { ROOMS, PHASES, QUESTION_SECONDS, GAME_TITLE, stepOf, kind, points, liveFire, outcome, resultsOf, leaderboard } from './game.js?v=__V__';
import { fireMeter, setFire, hackerBubble } from './host-game.js?v=__V__';
import { LOG_TITLE, CASE, CONTACTS, STATEMENT, MODEL, MODEL_NEXT, START_EVENTS, SELF_CHECKS, checks, scoreOf, MAX_SCORE, RIGHT_CONTACTS, isEmpty, hasRow, FIELDS } from './log.js?v=__V__';
import { caseTimeline, checkChips, logTable, contactList, statementText } from './host-log.js?v=__V__';
import { t, langSwitch, onLangChange } from './i18n.js?v=__V__';

const params = new URLSearchParams(location.search);
const app = document.getElementById('app');
document.getElementById('demo').classList.toggle('hidden', !DEMO);
const demoText = () => { document.getElementById('demo').textContent = t('Demo mode (this browser only)'); };
demoText();
onLangChange(demoText);
app.innerHTML = `<p class="muted">${t('Connecting…')}</p>`;

const top = (right = '') => `<div class="top">${wordmark()}<div style="display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px;min-width:0">${right}${langSwitch()}</div></div>`;
const deskSheet = () => `<a class="download-card" href="desk-sheet/" target="_blank" rel="noopener">
  <i class="fa-solid fa-file-pdf"></i><span><b>${t('The desk sheet')}</b><small>${t('First-hour cyber reflex · emergency contacts · incident log · preview and download (PDF)')}</small></span>
  <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
const foot = () => `<div class="foot"><a class="foot-link" href="desk-sheet/" target="_blank" rel="noopener"><i class="fa-solid fa-file-pdf"></i> ${t('Desk sheet (PDF)')}</a><br>${esc(t(BOOTCAMP))} · ${esc(t(TRAINING))}</div>`;
const nickPill = (me) => `<span class="pill" style="white-space:nowrap">${avatar(be.uid).replace('class="avatar ', 'style="font-size:.7em" class="avatar ')} ${esc(me.nick)}</span>`;
const pinPill = () => `<span class="pill">PIN ${code}</span>`;
const waiting = () => `<span class="pill"><i class="fa-solid fa-satellite-dish fa-beat-fade"></i> ${t('Waiting for the trainer…')}</span>`;

let be;
try { be = await connect(); } catch (e) {
  app.innerHTML = `${top()}<div class="center"><div class="big-icon alert"><i class="fa-solid fa-wifi"></i></div><h1>${t("Can't connect")}</h1>
    <p class="muted">${t('Check your internet connection and reload the page.')}</p></div>${foot()}`;
  throw e;
}

let code = params.get('room');
let unsubscribe = null;
let room = null;
let viewKey = '';
let selected = new Set();
let loop = null;
let screen = 'code'; // code | nick | room: what to re-render when the language changes
let codeError = '';
// Game 2 part 1 on a language change: the text being typed and the open tab are kept (planKeep saves them first)
let planKeep = null;
let planCarry = null;

// EN | FR switch: re-render the current screen in the new language (game 2 part 1 keeps the typed text)
onLangChange(() => {
  if (screen === 'code') return askCode(codeError);
  if (screen === 'nick') { const v = document.getElementById('nick')?.value; askNickname(); if (v != null) document.getElementById('nick').value = v; return; }
  if (!room) return onRoom(room);
  planKeep?.();
  viewKey = '';
  onRoom(room);
  planCarry = null;
});

if (code) enterRoom(code); else askCode();

// ---------------------------------------------------------------- join
function askCode(error = '') {
  screen = 'code'; codeError = error;
  const typed = document.getElementById('code')?.value || '';
  app.innerHTML = `${top()}
    <div class="center" style="margin:6vh 0 0">
      <div class="big-icon radar"><i class="fa-solid fa-shield-halved"></i></div>
      <div class="kicker">${esc(t(TRAINING))}</div>
      <h1>${t('Join the response team')}</h1>
    </div>
    <form id="f"><label for="code">${t('Game PIN (on the main screen)')}</label>
      <input id="code" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="1234" value="${esc(typed)}" required>
      ${error ? `<p class="error">${t(error)}</p>` : ''}
      <p><button class="btn alert" id="go">${t('Continue')} <i class="fa-solid fa-arrow-right"></i></button></p></form>${foot()}`;
  document.getElementById('f').onsubmit = (e) => { e.preventDefault(); enterRoom(document.getElementById('code').value.trim()); };
}

async function enterRoom(c) {
  if (!/^\d{4}$/.test(c) || !(await be.roomExists(c))) return askCode('This PIN does not exist. Check the PIN on the main screen.');
  code = c;
  history.replaceState(null, '', `?room=${code}${params.has('demo') ? '&demo' : ''}`);
  unsubscribe?.();
  unsubscribe = be.watchRoom(code, onRoom);
}

function askNickname() {
  screen = 'nick';
  const saved = localStorage.getItem('quiz-nick') || '';
  app.innerHTML = `${top(pinPill())}
    <div class="center" style="margin:3vh 0 0">${avatar(be.uid, 'xl')}
      <div class="kicker">${t('This is your avatar')}</div><h1>${t("Who's joining?")}</h1>
      <p class="muted" style="margin:0">${t('No real name needed: a nickname is enough.')}</p></div>
    <form id="f"><label for="nick">${t('Nickname')}</label>
      <input id="nick" maxlength="20" autocomplete="off" value="${esc(saved)}" placeholder="${t('e.g. Calm Firewall')}" required>
      <div class="row" style="margin-top:12px">
        <button type="button" class="btn ghost" id="suggest"><i class="fa-solid fa-dice"></i> ${t('Cyber name')}</button>
        <button class="btn alert" id="join">${t('Join')} <i class="fa-solid fa-arrow-right"></i></button>
      </div></form>${foot()}`;
  const input = document.getElementById('nick');
  document.getElementById('suggest').onclick = () => { input.value = cyberName(); input.focus(); };
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault();
    const nick = input.value.trim().slice(0, 20);
    if (!nick) return;
    localStorage.setItem('quiz-nick', nick);
    await be.join(code, nick);
  };
}

// ---------------------------------------------------------------- room updates
function onRoom(r) {
  room = r;
  screen = 'room';
  if (!room) { viewKey = 'gone'; return message('<i class="fa-solid fa-door-open"></i>', t('The quiz is over'), t('Thank you for taking part!')); }
  const me = room.players?.[be.uid];
  if (!me) { if (viewKey !== 'nick') { viewKey = 'nick'; askNickname(); } else screen = 'nick'; return; }
  const { phase, q, round, step } = room.state;
  const key = `${room.mode}:${phase}:${q}:${round}:${step}:${room.mode === 'log' && !!room.logOnline}`;
  if (key === viewKey) { if (room.mode === 'log') logFacts(); return; }
  viewKey = key;
  app.classList.remove('wide');
  clearInterval(loop);
  planKeep = null;
  if (!room.mode) {
    app.innerHTML = `${top(pinPill())}
      <div class="center">${avatar(be.uid, 'xl')}<div class="kicker">${t("You're in")}</div>
        <h1>${t('Hi {nick}!', { nick: esc(me.nick) })}</h1>
        <p class="muted">${t('The trainer is choosing the next activity. Keep this page open: it changes by itself.')}</p>
        ${waiting()}</div>
      ${deskSheet()}${foot()}`;
    return;
  }
  if (room.mode === 'game') return gameView(me);
  if (room.mode === 'log') return logView(me);
  const after = room.mode === AFTER;
  if (phase === 'lobby') {
    app.innerHTML = `${top(pinPill())}
      <div class="center">${avatar(be.uid, 'xl')}<div class="kicker">${after ? t('Last check') : t("You're in")}</div>
        <h1>${after ? t('Ready for the final quiz, {nick}?', { nick: esc(me.nick) }) : t('Welcome to the team, {nick}!', { nick: esc(me.nick) })}</h1>
        <p class="muted">${after ? t('The same {n} questions as at the start. Answer with what you know now: we will compare with the beginning.', { n: QUESTIONS.length }) : t('Stand by and look at the main screen: the first incident arrives soon.')}</p>
        ${waiting()}</div>${foot()}`;
  } else if (phase === 'question') showQuestion(q, me);
  else if (phase === 'closed') message('<i class="fa-solid fa-lock"></i>', t("Time's up!"), t('Answers are locked. Eyes on the main screen.'));
  else if (after) { finalScore(); confetti(); }
  else { message('<i class="fa-solid fa-flag-checkered"></i>', t('Mission complete!'), t("Thanks for your help, responder. We'll go through the right answers together during the session."), 'good'); confetti(); }
}

// End of the final quiz: the participant's own progress (start → end)
function finalScore() {
  const total = (mode) => QUESTIONS.reduce((sum, Q) => sum + score(Q, room.answers?.[answerKey(Q, mode)]?.[be.uid]?.choice || ''), 0);
  const playedStart = QUESTIONS.some((Q) => room.answers?.[Q.key]?.[be.uid]);
  const start = total('quiz'); const end = total(AFTER);
  app.innerHTML = `${top(pinPill())}<div class="center">
    <div class="big-icon good"><i class="fa-solid fa-chart-line"></i></div><div class="kicker">${t('Before / after')}</div><h1>${t('Your progress')}</h1>
    <div class="score-card">${playedStart ? `<div><b>${start}<span>/${MAX_POINTS}</span></b><small>${t('start')}</small></div>` : ''}
      <div><b>${end}<span>/${MAX_POINTS}</span></b><small>${t('end')}</small></div></div>
    <p class="muted">${!playedStart ? t('You joined after the first quiz: thanks for taking part!') : end > start ? t('+{n} points since the start. Well done, responder!', { n: end - start }) : end === start ? t('Same score as at the start. Check the cheat sheet!') : t('Look at the right answers on the main screen and keep the cheat sheet close.')}</p></div>${deskSheet()}${foot()}`;
}

function message(icon, title, text, cls = '') {
  app.innerHTML = `${top(pinPill())}<div class="center"><div class="big-icon ${cls}">${icon}</div><h1>${title}</h1><p class="muted">${text}</p></div>${foot()}`;
}

function showQuestion(q, me) {
  const Q = QUESTIONS[q];
  const qKey = room.state.qKey;
  const previous = room.answers?.[qKey]?.[be.uid]?.choice || '';
  selected = new Set(previous);
  app.innerHTML = `
    ${top(nickPill(me))}
    <div><div class="kicker"><i class="fa-solid fa-triangle-exclamation"></i>${t('Incident {n} of {total}', { n: q + 1, total: QUESTIONS.length })}</div>
      <div class="progress">${QUESTIONS.map((_, i) => `<span class="${i < q ? 'done' : i === q ? 'now' : ''}"></span>`).join('')}</div></div>
    ${SCENES[Q.key]}
    <div class="q-text">${esc(Q.text)}</div>
    ${Q.multi ? `<div><span class="pill purple"><i class="fa-solid fa-list-check"></i> ${esc(Q.hint)}</span></div>` : ''}
    <div class="choices ${Q.multi ? 'multi' : 'single'}">${Object.entries(Q.options).map(([l, text]) =>
      `<button type="button" class="choice opt-${l}" data-l="${l}" aria-pressed="false"><span class="letter">${l}</span><i class="ico fa-solid fa-${Q.icons[l]}"></i><span>${esc(text)}</span></button>`).join('')}</div>
    <div id="status" aria-live="polite"></div>`;
  const list = app.querySelector('.choices');
  const paint = () => {
    list.classList.toggle('has-selection', selected.size > 0);
    list.querySelectorAll('.choice').forEach((b) => { const on = selected.has(b.dataset.l); b.classList.toggle('selected', on); b.setAttribute('aria-pressed', on); });
  };
  paint();
  if (previous) saved(Q);

  // A tap is the answer: no "send" button. The screen updates at once; the saves run one after another.
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.choice'); if (!b) return;
    const l = b.dataset.l;
    if (Q.multi) { if (selected.has(l)) selected.delete(l); else selected.add(l); }
    else selected = new Set([l]);
    paint();
    save(Q, qKey, normalise(selected));
  });
}

let queue = Promise.resolve();
function save(Q, qKey, choice) {
  queue = queue.then(() => be.answer(code, qKey, choice))
    .then(() => { if (choice === normalise(selected)) saved(Q); navigator.vibrate?.(20); })
    .catch(() => status(`<p class="error">${t('Answers are closed for this question.')}</p>`));
}
const status = (html) => { const s = document.getElementById('status'); if (s) s.innerHTML = html; };
function saved(Q) {
  const text = !selected.size
    ? null
    : Q.multi
      ? t('Saved: {list}. Tap to add or remove an answer.', { list: [...normalise(selected)].join(' + ') })
      : t('Answer saved! Tap another option to change it.');
  if (!text) return status(`<p class="muted" style="text-align:center">${t('No answer selected yet.')}</p>`);
  const toast = document.querySelector('#status .toast span');
  if (toast) toast.textContent = text;   // update in place, no flicker
  else status(`<div class="toast"><i class="fa-solid fa-check"></i> <span>${text}</span></div>`);
}

// ---------------------------------------------------------------- game "Put out the fire"
const myPoints = () => leaderboard(room.players, room.answers).find((r) => r.uid === be.uid)?.total || 0;
function myRank() {
  const rows = leaderboard(room.players, room.answers);
  return { rank: rows.findIndex((r) => r.uid === be.uid) + 1, of: rows.length };
}
const gameTop = (me) => top(`<span class="pill" style="white-space:nowrap">${avatar(be.uid).replace('class="avatar ', 'style="font-size:.7em" class="avatar ')} ${esc(me.nick)} · <b>${myPoints()}</b> ${t('pts')}</span>`);

function gameView(me) {
  const s = room.state;
  const room_ = ROOMS[s.round];
  if (s.phase === 'lobby') {
    app.innerHTML = `${top(pinPill())}
      <div class="center">${avatar(be.uid, 'xl')}<div class="kicker">${t('Challenge 3')} · ${esc(t(GAME_TITLE))}</div>
        <h1>${t('Welcome to the fire brigade, {nick}!', { nick: esc(me.nick) })}</h1>
        <div class="rules phone">
          <span><i class="fa-solid fa-clock"></i> ${t('The fire <b>grows every second</b>: answer fast')}</span>
          <span><i class="fa-solid fa-droplet"></i> ${t('Right move = <b>water</b> + points')}</span>
          <span><i class="fa-solid fa-gas-pump"></i> ${t('Trap card = <b>petrol</b> for the whole team')}</span></div>
        ${waiting()}</div>${foot()}`;
  } else if (s.phase === 'intro') {
    app.innerHTML = `${gameTop(me)}
      <div class="center"><div class="kicker">${t('Round {n} of {total} · new incident', { n: s.round + 1, total: ROOMS.length })}</div>
        <div class="big-icon alert"><i class="fa-solid fa-${room_.icon}"></i></div>
        <h1>${esc(room_.name)}</h1><p class="ic-text">${esc(room_.incident)}</p>
        ${s.spread ? `<div class="spread"><i class="fa-solid fa-fire"></i> ${t('The fire spread from the last room!')}</div>` : ''}
        ${fireMeter(s.fire)}
        <span class="pill"><i class="fa-solid fa-eye"></i> ${t('Get ready: questions arrive here')}</span></div>${foot()}`;
  } else if (s.phase === 'question') gameQuestion(me);
  else if (s.phase === 'reveal') gameReveal(me);
  else if (s.phase === 'roundEnd') {
    const o = outcome(resultsOf(s)[s.round]);
    const { rank, of } = myRank();
    app.innerHTML = `${gameTop(me)}
      <div class="center"><div class="kicker">${t('Round {n}', { n: s.round + 1 })} · ${esc(room_.name)}</div>
        <div class="big-icon ${o.key === 'saved' ? 'good' : 'alert'}"><i class="fa-solid fa-${o.icon}"></i></div>
        <h1>${t(o.label)}</h1>
        <div class="score-card"><div><b>${myPoints()}</b><small>${t('points')}</small></div><div><b>${rank}<span>/${of}</span></b><small>${t('your rank')}</small></div></div>
        <p class="muted">${s.round < ROOMS.length - 1 ? t('Next room in a moment. Eyes on the main screen.') : t('Last room done! The results are on the main screen.')}</p></div>${foot()}`;
  } else if (s.phase === 'summary') {
    const saved = resultsOf(s).filter((r) => outcome(r)?.key === 'saved').length;
    const { rank, of } = myRank();
    app.innerHTML = `${gameTop(me)}
      <div class="center"><div class="big-icon good"><i class="fa-solid fa-fire-extinguisher"></i></div><div class="kicker">${t('Mission complete')}</div>
        <h1>${t(saved === 1 ? '{n} of {total} room saved' : '{n} of {total} rooms saved', { n: saved, total: ROOMS.length })}</h1>
        <div class="score-card"><div><b>${myPoints()}</b><small>${t('points')}</small></div><div><b>${rank}<span>/${of}</span></b><small>${t('your rank')}</small></div></div>
        <p class="muted">${t('Remember the five steps: {steps}. Thanks, firefighter!', { steps: PHASES.map((p) => esc(p.name)).join(', ') })}</p></div>${deskSheet()}${foot()}`;
    confetti();
  }
}

function gameQuestion(me) {
  const s = room.state;
  const st = stepOf(s.round, s.step);
  const shownAt = Date.now();
  const mine = room.answers?.[s.qKey]?.[be.uid]?.choice || '';
  app.innerHTML = `${gameTop(me)}
    <div><div class="kicker"><i class="fa-solid fa-${PHASES[s.step].icon}"></i>${t('Round {n} · phase {p}', { n: s.round + 1, p: s.step + 1 })}: ${esc(PHASES[s.step].name)}</div></div>
    <div class="fire-row">${fireMeter(s.fire, 'live')}<span class="p-timer" id="ptimer"></span></div>
    <p class="incident-line"><i class="fa-solid fa-${ROOMS[s.round].icon}"></i> ${esc(ROOMS[s.round].incident)}</p>
    ${st.hacker ? hackerBubble(st.hacker) : ''}
    <div class="q-text">${esc(st.text)}</div>
    <div class="choices single">${Object.entries(st.options).map(([l, o]) =>
      `<button type="button" class="choice opt-${l}" data-l="${l}"><span class="letter">${l}</span><i class="ico fa-solid fa-${o.icon}"></i><span>${esc(o.t)}</span></button>`).join('')}</div>
    <div id="status" aria-live="polite"></div>`;
  const list = app.querySelector('.choices');
  const lock = (l) => {
    list.classList.add('has-selection', 'locked');
    list.querySelectorAll('.choice').forEach((b) => { b.classList.toggle('selected', b.dataset.l === l); b.disabled = true; });
    status(`<div class="toast"><i class="fa-solid fa-lock"></i> ${t('Locked in: {l}. Watch the fire on the main screen!', { l })}</div>`);
  };
  if (mine) lock(mine);
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.choice'); if (!b || list.classList.contains('locked')) return;
    const l = b.dataset.l;
    lock(l);
    navigator.vibrate?.(20);
    be.answer(code, s.qKey, l, { ms: Date.now() - shownAt })
      .catch(() => status(`<p class="error">${t('Too late: this phase is closed.')}</p>`));
  });
  const tick = () => {
    const sec = (Date.now() - shownAt) / 1000;
    setFire(app.querySelector('.firemeter.live'), s.burnt ? 100 : liveFire(s.fire, sec));
    const pt = document.getElementById('ptimer'); if (pt) pt.innerHTML = `<i class="fa-regular fa-clock"></i> ${Math.max(0, Math.ceil(QUESTION_SECONDS - sec))}`;
  };
  tick(); loop = setInterval(tick, 250);
}

function gameReveal(me) {
  const s = room.state;
  const st = stepOf(s.round, s.step);
  const a = room.answers?.[s.qKey]?.[be.uid];
  const k = kind(st, a?.choice);
  const view = {
    good: ['good', 'droplet', t('Water!'), t('+{n} points. Right move.', { n: points(st, a) })],
    trap: ['alert', 'gas-pump', t('Petrol!'), t('Trap card: {name}', { name: esc(st.options[a?.choice]?.trap || '') })],
    '': ['', 'hourglass-end', t('Too slow!'), t('No answer: the fire kept growing.')],
  }[k];
  app.innerHTML = `${gameTop(me)}
    <div class="center"><div class="big-icon ${view[0]}"><i class="fa-solid fa-${view[1]}"></i></div>
      <h1>${view[2]}</h1><p style="margin:0;font-weight:600">${view[3]}</p>
      <div class="why card"><i class="fa-solid fa-lightbulb"></i><span><b>${st.good}: ${esc(st.options[st.good].t)}.</b> ${esc(st.why)}</span></div>
      ${fireMeter(s.fire)}
      ${s.burnt ? `<div class="spread"><i class="fa-solid fa-fire"></i> ${t('This room has burnt down!')}</div>` : ''}</div>${foot()}`;
  if (k === 'good') navigator.vibrate?.(30); else if (k === 'trap') navigator.vibrate?.([60, 40, 60]);
}

// ---------------------------------------------------------------- game 2 "Write the log"
// Part 1 (state.step 'plan'): contacts + holding statement on the phone. Part 2 ('log'): the facts arrive one by
// one and each participant writes the log row on the paper sheet. Check ('check'): self-check of the paper row vs the model.
function logView(me) {
  const s = room.state;
  const online = !!room.logOnline;
  const pill = top(nickPill(me));
  if (s.phase === 'lobby') {
    app.innerHTML = `${top(pinPill())}
      <div class="center">${avatar(be.uid, 'xl')}<div class="kicker">${t('Game 2')} · ${esc(t(LOG_TITLE))}</div>
        <h1>${t('Get your pen ready, {nick}!', { nick: esc(me.nick) })}</h1>
        <div class="rules phone">
          ${online ? `<span><i class="fa-solid fa-laptop"></i> ${t('Best on a <b>computer</b>: you will type the log here (a phone works too)')}</span>
          <span><i class="fa-solid fa-phone-volume"></i> ${t('Pick <b>who to call</b> and fill in the <b>holding statement</b>, then <b>type the log</b> as the facts arrive')}</span>`
    : `<span><i class="fa-solid fa-user"></i> ${t('Work <b>on your own</b>: one entry each, on your phone')}</span>
          <span><i class="fa-solid fa-file-pen"></i> ${t('Take the <b>printed take-home sheet</b> and a pen')}</span>
          <span><i class="fa-solid fa-phone-volume"></i> ${t('Pick <b>who to call</b> and fill in the <b>holding statement</b>, then <b>log the facts</b> on paper')}</span>`}</div>
        ${waiting()}</div>${foot()}`;
  } else if (s.phase === 'brief') {
    app.innerHTML = `${pill}
      <div><div class="kicker"><i class="fa-solid fa-book-open"></i>${t('Game 2')} · ${esc(CASE.day)}</div><h1>${esc(CASE.title)}</h1></div>
      <div class="rules phone">
        ${online ? `<span><i class="fa-solid fa-phone-volume"></i> ${t('<b>Part 1</b> · here: who to call and the holding statement')}</span>
        <span><i class="fa-solid fa-keyboard"></i> ${t('<b>Part 2</b> · here: type one log row as the facts arrive')}</span>
        <span><i class="fa-solid fa-list-check"></i> ${t('<b>Check</b> · compare your log row with the model')}</span>`
    : `<span><i class="fa-solid fa-phone-volume"></i> ${t('<b>Part 1</b> · on this phone: who to call and the holding statement')}</span>
        <span><i class="fa-solid fa-file-pen"></i> ${t('<b>Part 2</b> · on the paper sheet (Part B): log the facts as they arrive')}</span>
        <span><i class="fa-solid fa-list-check"></i> ${t('<b>Check</b> · compare your sheet with the model')}</span>`}</div>
      <span class="pill"><i class="fa-solid fa-satellite-dish fa-beat-fade"></i> ${t('Part 1 starts soon…')}</span>${foot()}`;
  } else if (s.phase === 'write' && s.step === 'log') (online ? logTyped : logPaper)(pill);
  else if (s.phase === 'write' && s.step === 'check') logSelfCheck(pill);
  else if (s.phase === 'write') logPlan(pill);
  else if (s.phase === 'review') logReview(pill);
}

/** Saves the entry of this phone (debounced) and shows the status. */
function logSaver(entry) {
  let timerId = null;
  let chain = Promise.resolve();
  return (now = false) => {
    clearTimeout(timerId);
    const run = () => { const copy = { ...entry }; chain = chain.then(() => be.saveLog(code, copy))
      .then(() => { if (!copy.done) logStatus(`<p class="muted saved-note"><i class="fa-solid fa-cloud-arrow-up"></i> ${t('Changes saved')}</p>`); })
      .catch(() => logStatus(`<p class="error">${t('Time is over: your last changes were not saved.')}</p>`)); return chain; };
    if (now) return run();
    timerId = setTimeout(run, 700);
    return chain;
  };
}
const myEntry = () => { const e = { contacts: '', ...(room.logs?.[be.uid] || {}) }; delete e.at; return e; };

function logPlan(pill) {
  const entry = planCarry?.entry || myEntry();
  let tab = planCarry?.tab || 0;
  planCarry = null;
  const blank = (part) => `<input class="blank-input" data-k="${part.key}" maxlength="120" placeholder="${esc(part.ph)}" value="${esc(entry[part.key] || '')}">`;
  app.innerHTML = `${pill}<div class="log-form" id="lf">
    <div><div class="kicker"><i class="fa-solid fa-phone-volume"></i>${t('Part 1')} · ${esc(CASE.title)}</div></div>
    <details class="case-box" open><summary><i class="fa-solid fa-book-open"></i> ${t('What we know so far')}</summary>
      ${caseTimeline(esc, 'phone', START_EVENTS)}</details>
    <div class="tabs two" role="tablist">
      <button type="button" data-tab="0"><b>1</b> ${t('Who to call')}</button><button type="button" data-tab="1"><b>2</b> ${t('Statement')}</button></div>
    <section class="tab-page" data-page="0">
      <p class="muted" style="margin:0">${t('Who must be contacted <b>now</b>? Tick all that apply.')}</p>
      <div class="choices multi contacts-pick">${Object.entries(CONTACTS).map(([l, c]) =>
        `<button type="button" class="choice pick" data-l="${l}" aria-pressed="false"><i class="ico fa-solid fa-${c.icon}"></i><span>${esc(c.t)}</span></button>`).join('')}</div></section>
    <section class="tab-page" data-page="1">
      <p class="muted" style="margin:0">${t('Donors call before the facts are clear. Fill in the three blanks.')}</p>
      <p class="statement-form">“${STATEMENT.map((part) => (typeof part === 'string' ? esc(part) : blank(part))).join('')}”</p></section>
    <div class="row form-nav"><button type="button" class="btn ghost" id="prev" aria-label="${t('Back')}"><i class="fa-solid fa-arrow-left"></i></button>
      <button type="button" class="btn alert" id="nextTab">${t('Next')} <i class="fa-solid fa-arrow-right"></i></button></div>
    <div id="status" aria-live="polite"></div></div>${foot()}`;
  const form = document.getElementById('lf');
  const push = logSaver(entry);
  planKeep = () => { push(true); planCarry = { entry, tab }; };
  const paintTabs = () => {
    app.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', Number(b.dataset.tab) === tab));
    app.querySelectorAll('[data-page]').forEach((p) => p.classList.toggle('hidden', Number(p.dataset.page) !== tab));
    document.getElementById('prev').disabled = tab === 0;
    document.getElementById('nextTab').innerHTML = tab < 1 ? `${t('Next')} <i class="fa-solid fa-arrow-right"></i>` : `<i class="fa-solid fa-check"></i> ${t('Save')}`;
  };
  const paintContacts = () => app.querySelectorAll('.pick').forEach((b) => {
    const on = entry.contacts.includes(b.dataset.l); b.classList.toggle('selected', on); b.setAttribute('aria-pressed', on); });
  paintTabs(); paintContacts();
  form.addEventListener('input', (e) => {
    const k = e.target.dataset?.k; if (!k) return;
    entry[k] = e.target.value;
    push();
  });
  form.addEventListener('click', (e) => {
    const tb = e.target.closest('[data-tab]');
    if (tb) { tab = Number(tb.dataset.tab); paintTabs(); return; }
    const pick = e.target.closest('.pick');
    if (pick) {
      const l = pick.dataset.l;
      entry.contacts = [...new Set(entry.contacts.includes(l) ? entry.contacts.replace(l, '') : entry.contacts + l)].sort().join('');
      paintContacts(); navigator.vibrate?.(15); push(); return;
    }
    if (e.target.closest('#prev')) { tab = 0; paintTabs(); scrollTo(0, 0); return; }
    if (e.target.closest('#nextTab')) {
      if (tab < 1) { tab = 1; paintTabs(); scrollTo(0, 0); return; }
      push(true).then(() => logStatus(`<div class="toast"><i class="fa-solid fa-check"></i> ${t('Saved. You can still change it until part 2 starts.')}</div>`));
      navigator.vibrate?.(30);
    }
  });
}

let factsShown = 0;
function logPaper(pill) {
  factsShown = room.state.shown || START_EVENTS;
  app.innerHTML = `${pill}
    <div><div class="kicker"><i class="fa-solid fa-file-pen"></i>${t('Part 2 · on your paper sheet')}</div><h1>${t('Log the facts')}</h1></div>
    <div class="sheet-hint phone"><i class="fa-solid fa-file-pen"></i><div>${t('Write <b>one row</b> in <b>Part B</b> of the take-home sheet. New facts arrive one by one: decide what goes in the log.')}
      <br><span class="muted">${t('Facts and exact times only. Never passwords, guesses or blame.')}</span></div></div>
    <div id="facts">${caseTimeline(esc, 'phone', factsShown, true)}</div>${foot()}`;
}
/** Part 2 of an online session: the log row is typed here (wide screens: facts on the left, the form on the right). */
function logTyped(pill) {
  const entry = planCarry?.entry || myEntry();
  planCarry = null;
  factsShown = room.state.shown || START_EVENTS;
  app.classList.add('wide');
  const field = (f) => `<label class="log-field"><span><i class="fa-solid fa-${f.icon}"></i> ${esc(f.label)}</span><small class="muted">${esc(f.hint)}</small>
    <textarea data-k="${f.key}" rows="${f.rows}" maxlength="1200">${esc(entry[f.key] || '')}</textarea></label>`;
  app.innerHTML = `${pill}
    <div><div class="kicker"><i class="fa-solid fa-keyboard"></i>${t('Part 2 · type your log row')}</div><h1>${t('Log the facts')}</h1></div>
    <div class="typed-layout">
      <div class="typed-facts"><p class="muted" style="margin:0 0 8px">${t('New facts arrive one by one: decide what goes in the log.')}</p>
        <div id="facts">${caseTimeline(esc, 'phone', factsShown, true)}</div></div>
      <div class="log-form" id="lf">
        <div class="sheet-hint phone"><i class="fa-solid fa-clipboard-list"></i><div>${t('<b>One row</b> of the first-hour incident log (Part B of the desk sheet). Saved as you type.')}
          <br><span class="muted">${t('Facts and exact times only. Never passwords, guesses or blame.')}</span></div></div>
        ${FIELDS.map(field).join('')}
        <button type="button" class="btn alert" id="saveRow"><i class="fa-solid fa-check"></i> ${t('Save')}</button>
        <div id="status" aria-live="polite"></div></div>
    </div>${foot()}`;
  const push = logSaver(entry);
  planKeep = () => { push(true); planCarry = { entry }; };
  const form = document.getElementById('lf');
  form.addEventListener('input', (e) => { const k = e.target.dataset?.k; if (!k) return; entry[k] = e.target.value; push(); });
  form.addEventListener('click', (e) => {
    if (e.target.closest('#saveRow')) push(true).then(() => logStatus(`<div class="toast"><i class="fa-solid fa-check"></i> ${t('Saved. You can keep editing until the check starts.')}</div>`));
  });
}

/** Part 2: a new fact was revealed by the trainer screen. */
function logFacts() {
  const s = room.state;
  const box = document.getElementById('facts');
  if (!box || s.phase !== 'write' || s.step !== 'log' || (s.shown || START_EVENTS) === factsShown) return;
  factsShown = s.shown || START_EVENTS;
  // no auto-scroll: the screen stays where the participant is reading or writing; the new fact is highlighted.
  // If they are below the list (writing), keep what they see in place when the list grows above it (browsers
  // without scroll anchoring, e.g. some Safari versions, would push the form down).
  const y0 = scrollY, b0 = box.getBoundingClientRect().bottom;
  box.innerHTML = caseTimeline(esc, 'phone', factsShown, true);
  const d = box.getBoundingClientRect().bottom - b0;
  if (d && scrollY === y0 && b0 < innerHeight / 2) scrollBy(0, d);
  navigator.vibrate?.(20);
}

function logSelfCheck(pill) {
  const entry = myEntry();
  entry.self = entry.self || '';
  const typed = hasRow(entry);
  if (typed) app.classList.add('wide');
  app.innerHTML = `${pill}<div class="log-form" id="lf">
    <div><div class="kicker"><i class="fa-solid fa-list-check"></i>${t('Check · look at the model on the main screen')}</div><h1>${t('What does your log row have?')}</h1></div>
    ${typed ? `<details class="case-box" open><summary><i class="fa-solid fa-clipboard-list"></i> ${t('Your log row')}</summary>${logTable(esc, entry, 'mine')}</details>
    <details class="case-box"><summary><i class="fa-solid fa-star"></i> ${t('The model log')}</summary>${logTable(esc, MODEL, 'model')}</details>
    <p class="muted" style="margin:0">${t('Compare your log row with the model and tick what is <b>really</b> there.')}</p>`
    : `<p class="muted" style="margin:0">${t('Compare your paper sheet with the model and tick what is <b>really</b> there.')}</p>`}
    <div class="choices multi contacts-pick self-pick">${SELF_CHECKS.map((c) =>
      `<button type="button" class="choice pick" data-l="${c.l}" aria-pressed="false"><i class="ico fa-solid fa-${c.flag ? 'shield-halved' : 'clipboard-check'}"></i><span><b>${esc(c.label)}</b><br>${esc(c.q)}</span></button>`).join('')}</div>
    <button type="button" class="btn alert" id="handIn">${t('Hand in')} <i class="fa-solid fa-paper-plane"></i></button>
    <div id="status" aria-live="polite"></div></div>${foot()}`;
  const push = logSaver(entry);
  const paint = () => {
    app.querySelectorAll('.pick').forEach((b) => { const on = entry.self.includes(b.dataset.l); b.classList.toggle('selected', on); b.setAttribute('aria-pressed', on); });
    document.getElementById('handIn').innerHTML = entry.done ? `<i class="fa-solid fa-check"></i> ${t('Handed in · update')}` : `${t('Hand in')} <i class="fa-solid fa-paper-plane"></i>`;
  };
  paint();
  if (entry.done) logStatus(`<div class="toast"><i class="fa-solid fa-check"></i> ${t('Handed in. You can still change it until the trainer closes.')}</div>`);
  document.getElementById('lf').addEventListener('click', (e) => {
    const pick = e.target.closest('.pick');
    if (pick) {
      const l = pick.dataset.l;
      entry.self = [...new Set(entry.self.includes(l) ? entry.self.replace(l, '') : entry.self + l)].sort().join('');
      paint(); navigator.vibrate?.(15); push(); return;
    }
    if (e.target.closest('#handIn')) {
      entry.done = true; paint();
      push(true).then(() => logStatus(`<div class="toast"><i class="fa-solid fa-check"></i> ${t('Handed in. You can still change it until the trainer closes.')}</div>`));
      navigator.vibrate?.(30);
    }
  });
}
const logStatus = (html) => { const s = document.getElementById('status'); if (s) s.innerHTML = html; };

function logReview(pill) {
  const e = room.logs?.[be.uid];
  const has = !isEmpty(e);
  app.innerHTML = `${pill}
    <div class="center" style="margin:0"><div class="big-icon ${has ? 'good' : ''}"><i class="fa-solid fa-clipboard-check"></i></div>
      <div class="kicker">${t("Time's up · eyes on the main screen")}</div>
      <h1>${has ? t('Your result: {n} / {max}', { n: scoreOf(e), max: MAX_SCORE }) : t('Nothing handed in')}</h1></div>
    ${has ? checkChips(esc, checks(e), true) : ''}
    ${hasRow(e) ? `<details class="case-box"><summary><i class="fa-solid fa-clipboard-list"></i> ${t('Your log row')}</summary>${logTable(esc, e, 'phone')}</details>` : ''}
    <details class="case-box" open><summary><i class="fa-solid fa-star"></i> ${t('The model log')}</summary>
      ${logTable(esc, MODEL, 'model phone')}
      <h3>${t('Who must be contacted now')}</h3>${contactList(esc, has ? e.contacts || '' : RIGHT_CONTACTS, has)}
      <p class="muted">${esc(t(MODEL_NEXT))}</p>
      <h3>${t('Holding statement')}</h3><p class="statement">“${statementText(esc, MODEL)}”</p></details>${deskSheet()}${foot()}`;
}

function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const colors = ['#9F54F6', '#FF6B3D', '#34C77B', '#3D8BFD', '#F5B82E'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = 2 + Math.random() * 2.5 + 's';
    p.style.animationDelay = Math.random() * .8 + 's';
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 6000);
}
