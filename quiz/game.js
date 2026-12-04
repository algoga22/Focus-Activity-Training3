// French version of the texts: i18n-fr-data.js (same shape). Change both when you edit a text.
// Challenge 3 – "Put out the fire": the voting game to learn the 5 first-hour steps. Single source for the rooms,
// the phases, the answer key and the fire rules. Icons: Font Awesome 6 (free, solid) names.
//
// The NGO has 3 rooms = 3 rounds, one real incident in each (the DLH scenarios: a malicious attachment that turns into
// ransomware, a lost laptop, an email account taken over after a fake login page). A round = the 5 steps
// STOP – TELL – SECURE – LOG – ESCALATE; each phase is one vote with 3 options: one right move (water) and two trap
// cards (petrol) = the classic mistakes / quiz misconceptions. One fire per room for the whole team; each player
// also collects points. No phone? Teams can vote with A/B/C cards and the trainer reads the majority aloud.

export const GAME_TITLE = 'Put out the fire';

export const QUESTION_SECONDS = 30; // per phase (one decision)
export const REVEAL_SECONDS = 10;   // the result stays on screen, then the next phase starts by itself
export const GROW = 1.4;            // % of fire per second while the team is answering
export const WATER = 36;            // % removed when everybody gives the right answer
export const PETROL = 28;           // % added when everybody picks a trap card
export const START_FIRE = 20;       // % at the start of a room
export const SPREAD_FIRE = 45;      // % at the start of a room when the previous one burnt down
export const SAVED_BELOW = 50;      // a room that ends under this level is saved, otherwise damaged

// The 5 first-hour steps. quiz = the question of the diagnostic quiz on the same objective (debrief: quiz → game)
export const PHASES = [
  { name: 'Stop', lo: 'LO2 Stop', icon: 'hand', quiz: 'q2' },
  { name: 'Tell', lo: 'LO2 Tell', icon: 'phone-volume', quiz: 'q3' },
  { name: 'Secure', lo: 'LO2 Secure', icon: 'key', quiz: 'q3' },
  { name: 'Log', lo: 'LO4 Log', icon: 'clipboard-list', quiz: 'q5' },
  { name: 'Escalate', lo: 'LO3 Escalate', icon: 'building-shield', quiz: 'q4' },
];
export const TRAPS_LO = { lo: 'All the steps', icon: 'gas-pump' };

// Each step: text, options {A,B,C} with a text, an icon and (for trap cards) the name of the mistake, good, why.
export const ROOMS = [
  {
    key: 'office', name: 'The malicious attachment', icon: 'laptop',
    incident: 'Friday, 16:10. A volunteer opens "Grant_Audit_Urgent.zip" from the "Ministry of Family Affairs". A black window flashes, then file names start ending in ".locked".',
    steps: [
      {
        text: 'STOP. Files keep locking, and a note asks for €800 in Bitcoin. What do you do first?',
        options: {
          A: { t: 'Unplug the cable and turn off the Wi-Fi, leave the laptop on', icon: 'plug-circle-xmark' },
          B: { t: 'Restart the laptop: that stops most viruses', icon: 'power-off', trap: 'Restart and see' },
          C: { t: 'Pay the €800 before more files are locked', icon: 'money-bill-wave', trap: 'Pay the ransom' },
        },
        good: 'A', why: 'Cut the network so it cannot spread to the shared drive, but leave the laptop on: restarting erases the clues IT and CIRCL need.',
      },
      {
        text: 'TELL. The Director and IT must know. How?',
        options: {
          A: { t: 'Wait a few minutes to see if it calms down', icon: 'hourglass-half', trap: 'Wait and see' },
          B: { t: 'Call the Director and IT on your mobile phone', icon: 'mobile-screen-button' },
          C: { t: 'Send them an email from this laptop', icon: 'envelope', trap: 'Use the infected device' },
        },
        good: 'B', why: 'Phone or SMS, now. The infected laptop and its mailbox may be watched by the attacker.',
      },
      {
        text: 'SECURE. The laptop is signed in to the NGO\'s Microsoft 365 account. What now?',
        options: {
          A: { t: 'Change the password on this laptop, quickly', icon: 'keyboard', trap: 'Reset on the infected device' },
          B: { t: 'Delete the locked files to stop the damage', icon: 'trash-can', trap: 'Delete the evidence' },
          C: { t: 'From a clean device: new password, MFA on, IT signs out all sessions', icon: 'key' },
        },
        good: 'C', why: 'Never type a new password on an infected computer. Use a clean device, turn on MFA and close every open session.',
      },
      {
        text: 'LOG. The Director asks for a written record. Which entry do you write?',
        options: {
          A: { t: '"Volunteer clicked again, as usual. Their password is Spring2024."', icon: 'user-xmark', trap: 'Blame and passwords' },
          B: { t: '"16:10 opened Grant_Audit_Urgent.zip · 16:12 files .locked · 16:13 Wi-Fi off, laptop on · 16:15 called Director" + photo', icon: 'clipboard-list' },
          C: { t: '"Probably a foreign hacker group, maybe Russian."', icon: 'user-secret', trap: 'Guesses' },
        },
        good: 'B', why: 'Exact times, facts and what you did, with a photo of the screen. Never passwords, blame or guesses.',
      },
      {
        text: 'ESCALATE. The locked folder held files on 250 beneficiaries. What does management do?',
        options: {
          A: { t: 'Call CIRCL, assess the CNPD notice (72 h) and name one spokesperson', icon: 'building-shield' },
          B: { t: 'Nothing: small NGOs are exempt from the GDPR rules', icon: 'eye-slash', trap: 'Hide it' },
          C: { t: 'Post on Facebook: "We were hacked by criminals"', icon: 'bullhorn', trap: 'Speak before the facts' },
        },
        good: 'A', why: 'CIRCL helps for free with the technical side; personal data at risk means the CNPD within 72 hours. One voice speaks for the NGO.',
      },
    ],
  },
  {
    key: 'device', name: 'The lost laptop', icon: 'bus',
    incident: 'Thursday, 18:40. A volunteer realises they left the NGO laptop on the tram. It holds the list of 300 donors, and the disk is not encrypted.',
    steps: [
      {
        text: 'STOP. The volunteer calls you, panicking. What is the first move?',
        options: {
          A: { t: 'Buy a new laptop quietly, so nobody needs to know', icon: 'cart-shopping', trap: 'Hide it' },
          B: { t: 'Search every tram on the line for the rest of the evening', icon: 'magnifying-glass', trap: 'Wait and see' },
          C: { t: 'Pause, note when and where it was last seen, and act now', icon: 'hand' },
        },
        good: 'C', why: 'There is nothing to unplug: stopping here means not hiding it and not losing hours. Note the facts and move on to Tell.',
      },
      {
        text: 'TELL. It is 18:50 and your manager does not answer. Who do you call?',
        options: {
          A: { t: 'The backup contact on the cheat sheet, now', icon: 'phone-volume' },
          B: { t: 'Nobody until Monday morning', icon: 'calendar-days', trap: 'Wait until Monday' },
          C: { t: 'Post in the volunteers\' WhatsApp group: "Has anyone seen it?"', icon: 'comments', trap: 'Tell everyone' },
        },
        good: 'A', why: 'Incidents do not wait for office hours: that is what the backup contact is for.',
      },
      {
        text: 'SECURE. What should happen to the laptop and the accounts on it?',
        options: {
          A: { t: 'Nothing: the laptop has a login password', icon: 'lock', trap: 'A password is enough' },
          B: { t: 'IT remote-locks or wipes it; passwords are changed from another device', icon: 'key' },
          C: { t: 'Wait for the finder to bring it back', icon: 'hourglass-half', trap: 'Wait and see' },
        },
        good: 'B', why: 'Without encryption, the files can be read even without the login password. Lock it remotely and change the passwords saved on it.',
      },
      {
        text: 'LOG. Which entry goes in the incident log?',
        options: {
          A: { t: '"Laptop lost. Marie is so careless with NGO things."', icon: 'user-xmark', trap: 'Blame' },
          B: { t: 'Nothing: it was just bad luck', icon: 'eye-slash', trap: 'No record' },
          C: { t: '"18:40 laptop #3 left on tram 16, donor list on it · 18:55 called backup contact · 19:10 IT remote lock asked"', icon: 'clipboard-list' },
        },
        good: 'C', why: 'When, where, what was on it and who did what: it tells IT what to lock and management what to report.',
      },
      {
        text: 'ESCALATE. The laptop is still missing the next morning. What does management do?',
        options: {
          A: { t: 'Wait 30 days in case it turns up', icon: 'calendar-xmark', trap: 'Miss the 72 h' },
          B: { t: 'Report the loss to the police and assess the CNPD notice within 72 h', icon: 'building-shield' },
          C: { t: 'Tell only the shop that sold the laptop', icon: 'store', trap: 'Wrong contact' },
        },
        good: 'B', why: 'Unencrypted personal data out of the NGO\'s hands: the 72-hour CNPD clock is running. A police report helps too.',
      },
    ],
  },
  {
    key: 'mail', name: 'The hijacked mailbox', icon: 'envelopes-bulk',
    incident: 'Tuesday, 09:10. Yesterday you signed in on a "Microsoft 365" page from an email saying "Your mailbox is full". Now colleagues receive emails from you that you never wrote.',
    steps: [
      {
        text: 'STOP. What do you do first?',
        options: {
          A: { t: 'Delete the strange sent emails so nobody sees them', icon: 'trash-can', trap: 'Delete the evidence' },
          B: { t: 'Stop: don\'t click anything else, keep the emails as they are', icon: 'hand' },
          C: { t: 'Click the "mailbox full" link again to check it', icon: 'arrow-pointer', trap: 'Click to check' },
        },
        good: 'B', why: 'Hands off: the sent emails and the fake link are evidence, and the link may be dangerous.',
      },
      {
        text: 'TELL. How do you warn people?',
        options: {
          A: { t: 'Email everyone from your account: "ignore my emails"', icon: 'envelopes-bulk', trap: 'Use the hacked account' },
          B: { t: 'Say nothing, it\'s embarrassing', icon: 'face-flushed', trap: 'Hide it' },
          C: { t: 'Call your manager and IT by phone', icon: 'phone-volume' },
        },
        good: 'C', why: 'The attacker controls that mailbox: they would read your warning, or answer it. Use the phone.',
      },
      {
        text: 'SECURE. What do you do with the account?',
        options: {
          A: { t: 'From your phone: new password, MFA on, sign out all sessions', icon: 'key' },
          B: { t: 'Keep the same password and add a "1" at the end', icon: 'keyboard', trap: 'Weak fix' },
          C: { t: 'Leave it: they only sent a few emails', icon: 'face-meh', trap: 'Wait and see' },
        },
        good: 'A', why: 'A strong new password, MFA and closing every session lock the attacker out. IT also checks for forwarding rules.',
      },
      {
        text: 'LOG. Which entry do you write?',
        options: {
          A: { t: '"My old password was Claire1975, it\'s changed now."', icon: 'key', trap: 'Password in the log' },
          B: { t: '"Mon 16:30 signed in on fake M365 page · Tue 09:10 colleague reported odd email · 09:15 called IT · 09:25 password reset from phone, MFA on"', icon: 'clipboard-list' },
          C: { t: '"IT can see everything in the system, no need to write."', icon: 'user-gear', trap: 'Leave it to IT' },
        },
        good: 'B', why: 'The log tells the story with times: when the password was typed, when it was spotted, what was done. Never the password itself.',
      },
      {
        text: 'ESCALATE. The attacker could read emails with members\' home addresses. What does management do?',
        options: {
          A: { t: 'Email all members from the hacked account to explain', icon: 'envelopes-bulk', trap: 'Use the hacked account' },
          B: { t: 'Tell the software vendor within 6 months', icon: 'store', trap: 'Wrong contact' },
          C: { t: 'Call CIRCL for help and assess the CNPD notice within 72 h', icon: 'building-shield' },
        },
        good: 'C', why: 'Members\' personal data was exposed: CIRCL for the technical side, the CNPD within 72 hours if there is a risk to people.',
      },
    ],
  },
];

export const STEPS = ROOMS.length * PHASES.length;
export const qKeyOf = (r, s) => `r${r + 1}s${s + 1}`;
export const stepOf = (r, s) => ROOMS[r].steps[s];
/** All steps in order, with their room and phase index. */
export const ALL_STEPS = ROOMS.flatMap((room, r) => room.steps.map((st, s) => ({ r, s, key: qKeyOf(r, s), room, step: st, phase: PHASES[s] })));

/** 'good' | 'trap' | '' (no answer) */
export const kind = (st, choice) => (!choice ? '' : choice === st.good ? 'good' : 'trap');

/** Points for one answer: 100 for the right move + up to 50 for speed. Trap cards and no answer: 0. */
export function points(st, answer) {
  if (!answer || kind(st, answer.choice) !== 'good') return 0;
  const ms = Number.isFinite(answer.ms) ? answer.ms : QUESTION_SECONDS * 1000;
  return 100 + Math.round(50 * Math.max(0, 1 - ms / (QUESTION_SECONDS * 1000)));
}

/** Fire while the team is answering (the trainer screen and the phones show the same curve). */
export const liveFire = (start, seconds) => Math.min(100, start + GROW * Math.min(seconds, QUESTION_SECONDS));

/** Effect of one phase on the room's fire. n = players in the room. */
export function fireAfter(start, seconds, good, trap, n) {
  const time = Math.min(100 - start, GROW * Math.min(seconds, QUESTION_SECONDS));
  const water = n ? (WATER * good) / n : 0;
  const petrol = n ? (PETROL * trap) / n : 0;
  const level = Math.max(0, Math.min(100, start + time - water + petrol));
  return { time, water, petrol, before: start + time, level };
}

export function outcome(result) {
  if (!result) return null;
  if (result.burnt) return { key: 'burnt', label: 'Burnt down', icon: 'fire' };
  if (result.level < SAVED_BELOW) return { key: 'saved', label: 'Saved', icon: 'circle-check' };
  return { key: 'damaged', label: 'Damaged', icon: 'triangle-exclamation' };
}

/** Results of a room stored by the trainer screen (Firebase may give an array or an object). */
export const resultsOf = (state) => ROOMS.map((_, i) => state?.results?.[i] || null);

/** Players' totals, sorted. answers = room.answers */
export function leaderboard(players, answers) {
  return Object.entries(players || {}).map(([uid, p]) => {
    const per = ALL_STEPS.map(({ key, step }) => { const a = answers?.[key]?.[uid]; return { choice: a?.choice || '', points: points(step, a), kind: kind(step, a?.choice) }; });
    return { uid, nick: p.nick, per, total: per.reduce((s, x) => s + x.points, 0) };
  }).sort((a, b) => b.total - a.total || a.nick.localeCompare(b.nick));
}
