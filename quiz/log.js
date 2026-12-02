// Challenge 4 – "Write the log": the scenario game to practise writing the incident log (game 2).
// Single source for the case, the log form (same columns as Part B of the handout), the contacts, the holding
// statement, the automatic checks and the model answer. Icons: Font Awesome 6 (free, solid) names.
//
// Participants (alone or in pairs, one phone per pair) read a messy real-life case, then on their phone:
//   1. write one row of the incident log (GDPR Art. 33(5)),
//   2. tick who must be contacted now (escalation),
//   3. fill in the holding statement.
// The trainer screen then shows the entries anonymously, with objective checks (times, key facts, evidence,
// no passwords, no guesses or blame, right contacts), the model log and the class results.

export const LOG_TITLE = 'Write the log';
export const WRITE_MINUTES = 8;

export const CASE = {
  title: 'The compromised treasurer email',
  ngo: 'ASBL Solidarité',
  day: 'Tuesday 14 October',
  role: 'You are the admin volunteer of ASBL Solidarité. It is 09:30. Here is what happened this morning.',
  events: [
    { t: 'Mon 16:30', icon: 'envelope-open-text', text: 'Claire, the Treasurer, got an email "Your mailbox is full" and signed in on a "Microsoft 365" page from its link.' },
    { t: '08:50', icon: 'envelope', text: 'An email from Claire\'s NGO mailbox reaches Tom, the accounting volunteer: "Urgent: pay our event supplier €4,200 today, to this new IBAN. I\'m in meetings, don\'t call me." Attached: donors.xlsx, with the names, emails, home addresses and IBANs of our 180 monthly donors.' },
    { t: '09:05', icon: 'money-bill-transfer', text: 'Tom makes the €4,200 transfer.' },
    { t: '09:15', icon: 'eye', text: 'Tom mentions it to you over coffee. Claire never asks for payments like this.' },
    { t: '09:18', icon: 'phone', text: 'You call Claire on her mobile. She never sent that email, and remembers the "Microsoft 365" page yesterday.' },
    { t: '09:20', icon: 'hand', text: 'You call Tom: no more payments, don\'t reply to or delete the email. You take screenshots of the email and of the transfer receipt.' },
    { t: '09:22', icon: 'phone-volume', text: 'You call Marc, the Director, on his mobile.' },
    { t: '09:25', icon: 'comment-dots', noise: true, text: 'Tom on WhatsApp: "Probably Claire\'s fault, she uses Claire1975 as her password everywhere 🙄"' },
  ],
  task: 'Write the log entry, choose who to contact now, and draft the holding statement for donors.',
};

// Part B of the handout: First-hour incident log
export const FIELDS = [
  { key: 'when', label: 'Date & time', icon: 'clock', rows: 2, hint: 'When did it happen? When was it noticed?' },
  { key: 'by', label: 'Logged by', icon: 'user-pen', rows: 1, hint: 'Your role (a name is fine too)' },
  { key: 'what', label: 'What happened & evidence', icon: 'magnifying-glass', rows: 5, hint: 'Facts only, with times. Which evidence was kept?' },
  { key: 'affected', label: 'Affected systems, data & people', icon: 'database', rows: 3, hint: 'Which account, which money, whose data?' },
  { key: 'actions', label: 'Actions taken & who was called', icon: 'phone-volume', rows: 4, hint: 'With timestamps' },
];

// Who must be contacted now? ok = must be ticked; the others are trap cards
export const CONTACTS = {
  A: { t: 'IT / Microsoft 365 admin: reset Claire\'s password from a clean device, sign out all sessions, check forwarding rules, MFA', short: 'IT / M365 admin', icon: 'user-gear', ok: true },
  B: { t: 'The bank\'s fraud desk: try to stop or recall the €4,200', short: 'Bank fraud desk', icon: 'building-columns', ok: true },
  C: { t: 'Police Grand-Ducale (113): report the fraud', short: 'Police (113)', icon: 'handcuffs', ok: true },
  D: { t: 'CIRCL (+352 247 88444): free technical help', short: 'CIRCL', icon: 'building-shield', ok: true },
  E: { t: 'CNPD within 72 h: 180 donors\' personal data and IBANs were exposed', short: 'CNPD (72 h)', icon: 'scale-balanced', ok: true },
  F: { t: 'Reply to the email and ask for the money back', short: 'Reply to the attacker', icon: 'reply', ok: false },
  G: { t: 'Email all 180 donors from Claire\'s mailbox right now', short: 'Email donors (hacked box)', icon: 'envelopes-bulk', ok: false },
  H: { t: 'Wait for Claire\'s meetings to end before doing anything', short: 'Wait', icon: 'hourglass-half', ok: false },
};
export const RIGHT_CONTACTS = Object.keys(CONTACTS).filter((l) => CONTACTS[l].ok).join('');

// Holding statement (handout, side A): text with three blanks
export const STATEMENT = [
  'We are aware of a technical incident affecting ', { key: 's1', ph: 'system / service' },
  '. We have taken immediate steps to contain it and are working with ', { key: 's2', ph: 'who helps us' },
  '. We will share a verified update by ', { key: 's3', ph: 'date & time' }, '.',
];
export const STATEMENT_KEYS = ['s1', 's2', 's3'];

export const MODEL = {
  when: 'Tue 14/10 · email sent 08:50, noticed 09:15 · logged 09:30',
  by: 'Admin volunteer',
  what: '08:50 email from the Treasurer\'s NGO mailbox to Tom: pay €4,200 to a new IBAN, with donors.xlsx (180 donors) attached. 09:05 Tom paid. 09:18 the Treasurer confirmed she did not send it; on Mon 16:30 she signed in on a fake "Microsoft 365" page. Evidence: the email is kept (not deleted), screenshots of the email and of the transfer receipt.',
  affected: 'The Treasurer\'s Microsoft 365 mailbox. €4,200 sent to an unknown IBAN. donors.xlsx: names, emails, home addresses and IBANs of 180 donors.',
  actions: '09:18 called the Treasurer (mobile). 09:20 called Tom: no more payments, keep the email; screenshots taken. 09:22 called the Director, Marc (mobile).',
  contacts: RIGHT_CONTACTS,
  s1: 'our email system', s2: 'our IT provider and CIRCL', s3: 'Thursday 16 October, 12:00',
};
export const MODEL_NEXT = 'Next (Director): IT secures the mailbox · bank fraud desk now · police report · CIRCL · CNPD notice within 72 h · one spokesperson.';

// ---------------------------------------------------------------- automatic checks (objective indicators)
const TIME = /\b([01]?\d|2[0-3])[:.h][0-5]\d\b/g;
const HAS_TIME = new RegExp(TIME.source);
const KEY_FACTS = [
  { label: '08:50 email', re: /\b0?8[:.h]50\b/ },
  { label: '€4,200 / new IBAN', re: /4[ ,.']?200|\biban\b|transfer/i },
  { label: '180 donors\' data', re: /donor|\b180\b|xlsx|spreadsheet/i },
  { label: 'Claire did not send it', re: /(never|n['’]?t|not)\s+(sen[dt]|writ|wr[io]te)|fake email|not from (her|claire)/i },
  { label: 'fake login page', re: /fake|phish|microsoft|m365|\b365\b|login page|sign(ed)?[ -]?in/i },
];
const EVIDENCE = /kept|keep|screenshot|screen shot|photo|saved|receipt|not deleted|didn['’]?t delete|copy/i;
const CALLED = /call|phone|rang|told|inform|contact|warn/i;
const PASSWORD = /claire1975|password\s*(is|was|:|=)\s*\S+/i;
const GUESS = /\b(probably|maybe|perhaps|i think|i guess|must have|likely|seems|fault|blame|stupid|careless|idiot|lazy|as usual|russian|hackers? from)\b/i;

export const text = (e) => FIELDS.map((f) => e?.[f.key] || '').join(' \n ');
export const isEmpty = (e) => !e || (![...FIELDS.map((f) => f.key), ...STATEMENT_KEYS].some((k) => (e[k] || '').trim()) && !e.contacts);

/** Objective checks of one entry: good = it should be there, bad = a red flag (passwords, guesses, blame). */
export function checks(e = {}) {
  const all = text(e);
  const statement = STATEMENT_KEYS.map((k) => e[k] || '').join(' ');
  const times = (all.match(TIME) || []).length;
  const facts = KEY_FACTS.filter((f) => f.re.test(all));
  const picked = e.contacts || '';
  const right = [...picked].filter((l) => CONTACTS[l]?.ok).length;
  const traps = [...picked].filter((l) => CONTACTS[l] && !CONTACTS[l].ok);
  return [
    { key: 'times', label: 'Exact times', detail: `${times} time${times === 1 ? '' : 's'} (3 or more)`, ok: times >= 3 },
    { key: 'facts', label: 'Key facts', detail: `${facts.length} / ${KEY_FACTS.length}`, ok: facts.length >= 4, missing: KEY_FACTS.filter((f) => !facts.includes(f)).map((f) => f.label) },
    { key: 'affected', label: 'Data & systems named', detail: 'donor data + mailbox or money', ok: /donor|iban|address|personal/i.test(e.affected || '') && /mail|365|account|€|eur|money|bank|transfer/i.test(e.affected || '') },
    { key: 'evidence', label: 'Evidence kept', detail: 'email kept, screenshots', ok: EVIDENCE.test(all) },
    { key: 'called', label: 'Who was called, when', detail: 'names + times', ok: CALLED.test(e.actions || '') && HAS_TIME.test(e.actions || '') },
    { key: 'password', label: 'No password', detail: 'never write passwords', ok: !PASSWORD.test(all + ' ' + statement), flag: true },
    { key: 'guess', label: 'No guesses or blame', detail: 'facts only', ok: !GUESS.test(all + ' ' + statement), flag: true },
    { key: 'contacts', label: 'Right contacts', detail: `${right} / ${RIGHT_CONTACTS.length}${traps.length ? ` · ${traps.length} trap${traps.length > 1 ? 's' : ''}` : ''}`, ok: right === RIGHT_CONTACTS.length && !traps.length },
    { key: 'statement', label: 'Holding statement', detail: 'helper named + update time', ok: !!(e.s1 || '').trim() && /circl|\bit\b|bank|police|provider|special|expert|support|authorit|cnpd|technician/i.test(e.s2 || '') && /\d|monday|tuesday|wednesday|thursday|friday|tomorrow|today/i.test(e.s3 || '') },
  ];
}
export const scoreOf = (e) => checks(e).filter((c) => c.ok).length;
export const MAX_SCORE = checks().length;
