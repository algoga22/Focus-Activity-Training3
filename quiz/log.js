// French version of the texts: i18n-fr-data.js (same shape). Change both when you edit a text.
// Challenge 4 – "Write the log": the scenario game to practise the incident log (game 2).
// Single source for the case, the log columns (Part B of the take-home sheet), the contacts, the holding statement,
// the checks and the model answer. Icons: Font Awesome 6 (free, solid) names.
//
// Individually (one entry each), with a phone and the printed take-home sheet, in three steps:
//   1. Part 1 (PLAN_MINUTES): the screen shows the first START_EVENTS facts. On the phone: tick who must be
//      contacted now and fill in the holding statement.
//   2. Part 2 (LOG_MINUTES): the other facts appear on the screen one by one (every REVEAL_SECONDS), with a noise
//      message. Each participant decides what to log and writes the log row ON THE PAPER SHEET (Part B).
//   3. Check: the model log on the screen; on the phone each participant ticks what their paper row has (self-check).
// Online session (room.logOnline, chosen by the trainer in the lobby): in part 2 the log row is typed on the website
// (the FIELDS below) instead of the paper sheet; the self-check and the review then show the typed row.
// Then the trainer screen shows the entries anonymously, with the checks, the model and the class results.

export const LOG_TITLE = 'Write the log';
export const PLAN_MINUTES = 3;
export const LOG_MINUTES = 5;
export const WRITE_MINUTES = PLAN_MINUTES + LOG_MINUTES;
export const START_EVENTS = 3;     // facts known in part 1 (enough to decide the contacts)
export const REVEAL_SECONDS = 30;  // part 2: one new fact every 30 seconds

export const CASE = {
  title: 'The compromised treasurer email',
  ngo: 'ASBL Solidarité',
  day: 'Tuesday 14 October',
  role: 'Tuesday 14 October, in the morning. You are the admin volunteer of ASBL Solidarité. Here is what we know so far. More facts arrive as the morning goes on.',
  events: [
    { t: 'Mon 13/10 16:30', icon: 'envelope-open-text', text: 'Claire, the Treasurer, got an email "Your mailbox is full" and signed in on a "Microsoft 365" page from its link.' },
    { t: 'Tue 14/10 08:50', icon: 'envelope', text: 'An email from Claire\'s NGO mailbox reaches Tom, the accounting volunteer: "Urgent: pay our event supplier €4,200 today, to this new IBAN. I\'m in meetings, don\'t call me." Attached: donors.xlsx, with the names, emails, home addresses and IBANs of our 180 monthly donors.' },
    { t: '09:05', icon: 'money-bill-transfer', text: 'Tom makes the €4,200 transfer.' },
    { t: '09:15', icon: 'eye', text: 'Tom mentions it to you over coffee. Claire never asks for payments like this.' },
    { t: '09:18', icon: 'phone', text: 'You call Claire on her mobile. She never sent that email, and remembers the "Microsoft 365" page yesterday.' },
    { t: '09:20', icon: 'hand', text: 'You call Tom: no more payments, don\'t reply to or delete the email. You take screenshots of the email and of the transfer receipt.' },
    { t: '09:22', icon: 'phone-volume', text: 'You call Marc, the Director, on his mobile.' },
    { t: '09:25', icon: 'comment-dots', noise: true, text: 'Tom on WhatsApp: "Probably Claire\'s fault, she uses Claire1975 as her password everywhere 🙄"' },
  ],
  task: 'Choose who to contact now, draft the holding statement for donors, then log the facts on the paper sheet as they arrive.',
};

// Part B of the take-home sheet: First-hour incident log (written on paper; used here for the model answer)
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

// Holding statement (take-home sheet, section 4): text with three blanks
export const STATEMENT = [
  'We are aware of a technical incident affecting ', { key: 's1', ph: 'system / service' },
  '. We have taken immediate steps to contain it and are working with ', { key: 's2', ph: 'who helps us' },
  '. We will share a verified update by ', { key: 's3', ph: 'date & time' }, '.',
];
export const STATEMENT_KEYS = ['s1', 's2', 's3'];

export const MODEL = {
  when: 'Tue 14/10 · email sent 08:50, noticed 09:15 · logged 09:30',
  by: 'Admin volunteer',
  what: '08:50 email from the Treasurer\'s NGO mailbox to Tom: pay €4,200 to a new IBAN, with donors.xlsx (180 donors) attached. 09:05 Tom paid. 09:18 the Treasurer confirmed she did not send it; on Mon 13/10 at 16:30 she signed in on a fake "Microsoft 365" page. Evidence: the email is kept (not deleted), screenshots of the email and of the transfer receipt.',
  affected: 'The Treasurer\'s Microsoft 365 mailbox. €4,200 sent to an unknown IBAN. donors.xlsx: names, emails, home addresses and IBANs of 180 donors.',
  actions: '09:18 called the Treasurer (mobile). 09:20 called Tom: no more payments, keep the email; screenshots taken. 09:22 called the Director, Marc (mobile).',
  contacts: RIGHT_CONTACTS,
  s1: 'our email system', s2: 'our IT provider and CIRCL', s3: 'Thursday 16 October, 12:00',
};
export const MODEL_NEXT = 'Next (Director): IT secures the mailbox · bank fraud desk now · police report · CIRCL · CNPD notice within 72 h · one spokesperson.';

// ---------------------------------------------------------------- checks
// The log row is on paper, so its 7 checks are a self-check: each participant compares their sheet with the model
// and ticks what they have (letters stored in entry.self). Contacts and statement are checked automatically.
export const SELF_CHECKS = [
  { l: 'T', key: 'times', label: 'Exact times', q: 'At least 3 exact times (e.g. 08:50, 09:05, 09:18)' },
  { l: 'F', key: 'facts', label: 'Key facts', q: 'The key facts: the 08:50 email, €4,200 to a new IBAN, donors.xlsx attached, Claire did not send it, the fake "Microsoft 365" page' },
  { l: 'A', key: 'affected', label: 'Data & systems named', q: 'What is affected: Claire\'s mailbox, the €4,200, the data of the 180 donors' },
  { l: 'E', key: 'evidence', label: 'Evidence kept', q: 'The evidence: email kept (not deleted), screenshots of the email and of the receipt' },
  { l: 'C', key: 'called', label: 'Who was called, when', q: 'Who was called, with the time: Claire 09:18, Tom 09:20, the Director 09:22' },
  { l: 'P', key: 'password', label: 'No password', q: 'No password anywhere on the sheet (not even part of one)', flag: true },
  { l: 'G', key: 'guess', label: 'No guesses or blame', q: 'No guesses or blame ("probably", "her fault"…): facts only', flag: true },
];

export const isEmpty = (e) => !e || (![...STATEMENT_KEYS, ...FIELDS.map((f) => f.key)].some((k) => (e[k] || '').trim()) && !e.contacts && !e.self);
/** The log row was typed on the website (online session) rather than written on paper. */
export const hasRow = (e) => !!e && FIELDS.some((f) => (e[f.key] || '').trim());

/** Checks of one entry: the 7 self-checks of the paper log row, then the contacts and the holding statement. */
export function checks(e = {}) {
  const self = e.self || '';
  const picked = e.contacts || '';
  const right = [...picked].filter((l) => CONTACTS[l]?.ok).length;
  const traps = [...picked].filter((l) => CONTACTS[l] && !CONTACTS[l].ok);
  return [
    ...SELF_CHECKS.map((c) => ({ key: c.key, label: c.label, detail: c.q, ok: self.includes(c.l), flag: c.flag, self: true })),
    { key: 'contacts', label: 'Right contacts', detail: `${right} / ${RIGHT_CONTACTS.length}${traps.length ? ` · ${traps.length} trap${traps.length > 1 ? 's' : ''}` : ''}`, ok: right === RIGHT_CONTACTS.length && !traps.length },
    { key: 'statement', label: 'Holding statement', detail: 'helper named + update time', ok: !!(e.s1 || '').trim() && /circl|\bit\b|bank|banque|police|provider|prestataire|informati|special|spécialist|expert|support|authorit|autorit|cnpd|technic|technicien/i.test(e.s2 || '') && /\d|monday|tuesday|wednesday|thursday|friday|tomorrow|today|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|aujourd/i.test(e.s3 || '') },
  ];
}
export const scoreOf = (e) => checks(e).filter((c) => c.ok).length;
export const MAX_SCORE = checks().length;
