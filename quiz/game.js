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

export const QUESTION_SECONDS = 35; // per phase (one decision): the options are close, so a bit of reading time
export const REVEAL_SECONDS = 10;   // the result stays on screen, then the next phase starts by itself
export const GROW = 1.2;            // % of fire per second while the team is answering (max 42 % per step)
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
    incident: 'Friday, 16:10. A volunteer opens "Grant_Audit_Urgent.zip" from the "Ministry of Family Affairs". A black window flashes, then file names start ending in ".locked", also on the shared drive. The backup disk is plugged into the office network.',
    steps: [
      {
        text: 'STOP. Files keep locking and a note asks for €800 in Bitcoin. What do you do in the first minute?',
        options: {
          A: { t: 'Shut the laptop down properly from the Start menu, so the encryption stops', icon: 'power-off', trap: 'Switch it off' },
          B: { t: 'Run a full antivirus scan and wait for the result before touching anything', icon: 'shield-virus', trap: 'Scan first' },
          C: { t: 'Pull the network cable and turn off the Wi-Fi, but leave the laptop on', icon: 'plug-circle-xmark' },
        },
        good: 'C', why: 'Isolating it stops the spread to the shared drive and the backup disk. Switching off looks safer, but it wipes the traces in memory that IT and CIRCL need, and a scan wastes the minutes that count.',
      },
      {
        text: 'TELL. The laptop is cut off. The Director is in a meeting next door; your IT volunteer works from home. What now?',
        options: {
          A: { t: 'Phone IT now and step into the meeting to tell the Director: what you saw, when, what you did', icon: 'phone-volume' },
          B: { t: 'Ask the colleague who is "good with computers" to try to fix it first, then report', icon: 'screwdriver-wrench', trap: 'Fix it yourselves first' },
          C: { t: 'Post it in the all-staff Teams channel, so IT and the Director see it fast', icon: 'comments', trap: 'Tell everyone at once' },
        },
        good: 'A', why: 'Tell the people who decide, at once and by phone. A post to all staff spreads panic and the attacker may read the NGO\'s Teams; a home-made repair destroys evidence and loses time.',
      },
      {
        text: 'SECURE. IT asks you to protect what is not hit yet. The volunteer was signed in to Microsoft 365 on that laptop. What do you do?',
        options: {
          A: { t: 'Restore the shared drive from the backup disk right away, so people can work', icon: 'rotate-left', trap: 'Restore too early' },
          B: { t: 'Unplug the backup disk; from a clean device change the M365 password, turn on MFA and sign out every session', icon: 'key' },
          C: { t: 'Change the M365 password on the infected laptop now, before the attacker does', icon: 'keyboard', trap: 'Reset on the infected device' },
        },
        good: 'B', why: 'Keep the backup safe until IT has cleaned up: restoring now can get the backup locked too. A password typed on the infected laptop can be stolen again: use a clean device.',
      },
      {
        text: 'LOG. Three people wrote a log entry. Which one does the Director keep?',
        options: {
          A: { t: '"Around 16:00, ransomware from a zip. Laptop safe now. New M365 password: Grant2024!"', icon: 'key', trap: 'Vague times and a password' },
          B: { t: '"16:10 volunteer opened a zip, even though we warned them 100 times · 16:20 laptop restarted to be safe"', icon: 'user-xmark', trap: 'Blame' },
          C: { t: '"16:10 opened Grant_Audit_Urgent.zip · 16:12 .locked files, €800 note · 16:13 cable out, laptop on · 16:15 IT called" + photo', icon: 'clipboard-list' },
        },
        good: 'C', why: 'Exact times, facts and actions, with a photo of the ransom note. "Around 16:00", a password or blame make the log useless, or dangerous.',
      },
      {
        text: 'ESCALATE. The locked folder held files on 250 beneficiaries. A board member says: "€800 is cheaper than a week without files." What does management do?',
        options: {
          A: { t: 'Pay the €800 quietly to get the files back, then decide what to report', icon: 'money-bill-wave', trap: 'Pay the ransom' },
          B: { t: 'Don\'t pay; call CIRCL and the police, and assess the CNPD notice: 72 h from when you knew', icon: 'building-shield' },
          C: { t: 'Wait for IT\'s full report next week before deciding about the CNPD', icon: 'calendar-xmark', trap: 'Miss the 72 h' },
        },
        good: 'B', why: 'Paying funds crime and guarantees neither the files nor that the data was not copied. The 72 hours start when the NGO becomes aware, not when the report is finished: you can notify in steps.',
      },
    ],
  },
  {
    key: 'device', name: 'The lost laptop', icon: 'bus',
    incident: 'Thursday, 18:40. A volunteer realises they left the NGO laptop on the tram. It holds the list of 300 donors, the browser remembers the NGO passwords, and the disk is not encrypted.',
    steps: [
      {
        text: 'STOP. The volunteer calls you, panicking: "I\'ll go back and look for it." What do you say?',
        options: {
          A: { t: '"Track it with Find my device and go and get it back yourself"', icon: 'location-crosshairs', trap: 'Play detective' },
          B: { t: '"First: which laptop, what is on it, when and where you last had it. Then we report it, now."', icon: 'hand' },
          C: { t: '"Look for it tonight; if it hasn\'t turned up by tomorrow, we report it"', icon: 'magnifying-glass', trap: 'Search first, report later' },
        },
        good: 'B', why: 'Stopping here means not losing hours: a few facts, then report. The search can wait, the remote lock cannot, and confronting whoever has the laptop is a job for the police.',
      },
      {
        text: 'TELL. It is 18:50. Your manager does not answer the phone. What now?',
        options: {
          A: { t: 'Leave a voicemail and wait for your manager to call back', icon: 'voicemail', trap: 'Wait for one person' },
          B: { t: 'Open an IT ticket: they will see it tomorrow at 9:00', icon: 'ticket', trap: 'Ticket for tomorrow' },
          C: { t: 'Call the backup contact on the desk sheet, then text your manager', icon: 'phone-volume' },
        },
        good: 'C', why: 'Incidents do not wait for office hours or for one person: that is what the backup contact is for. A ticket read tomorrow loses the whole night.',
      },
      {
        text: 'SECURE. What protects the donor list and the accounts best?',
        options: {
          A: { t: 'IT locks or wipes it remotely; every password saved in the browser is changed from another device', icon: 'key' },
          B: { t: 'Change the volunteer\'s email password: the donor list is safe behind it', icon: 'envelope', trap: 'Only the email' },
          C: { t: 'Nothing: the Windows password is strong, so nobody can open the files', icon: 'lock', trap: 'A password is enough' },
        },
        good: 'A', why: 'Without encryption, the disk can be read on another computer, without the Windows password. Lock or wipe it remotely, and change every password saved on the laptop.',
      },
      {
        text: 'LOG. Which entry goes in the incident log?',
        options: {
          A: { t: '"18:40 laptop #3 (not encrypted, 300 donors) left on tram 16 · 18:55 backup contact called · 19:10 remote wipe asked"', icon: 'clipboard-list' },
          B: { t: '"Thursday evening: laptop lost on the tram. Volunteer very upset. More when it is found."', icon: 'face-sad-tear', trap: 'Vague, and stops too early' },
          C: { t: '"18:40 laptop lost · probably stolen at the stop by the two teenagers sitting nearby"', icon: 'user-secret', trap: 'Guesses' },
        },
        good: 'A', why: 'Exact times, what was on it and who did what: IT knows what to wipe and management what to report. A guess about the thieves is not a fact.',
      },
      {
        text: 'ESCALATE. Next morning the laptop is still missing. The Treasurer says: "It\'s a loss, not a hack: no need to tell the CNPD." What does management do?',
        options: {
          A: { t: 'Agree: the GDPR notice is only for cyberattacks', icon: 'eye-slash', trap: 'Only hacks count' },
          B: { t: 'Email all 300 donors tonight that their data was stolen', icon: 'bullhorn', trap: 'Speak before the facts' },
          C: { t: 'Report it to the police and notify the CNPD within 72 h; tell the donors if the risk is high', icon: 'building-shield' },
        },
        good: 'C', why: 'A lost unencrypted laptop with personal data is a data breach, hack or not: the CNPD within 72 hours. Donors are told when the risk to them is high, with a clear message, not a guess.',
      },
    ],
  },
  {
    key: 'mail', name: 'The hijacked mailbox', icon: 'envelopes-bulk',
    incident: 'Tuesday, 09:10. Yesterday you signed in on a "Microsoft 365" page from an email saying "Your mailbox is full". Now colleagues receive emails from you that you never wrote.',
    steps: [
      {
        text: 'STOP. A colleague calls: "Did you really send me that invoice?" What do you do first?',
        options: {
          A: { t: 'Stop using the mailbox: don\'t reply, delete or click; leave everything as it is', icon: 'hand' },
          B: { t: 'Delete the strange emails in "Sent" so nobody else opens them', icon: 'trash-can', trap: 'Delete the evidence' },
          C: { t: 'Run an antivirus scan: if your computer is clean, the problem is solved', icon: 'shield-virus', trap: 'The scan will tell' },
        },
        good: 'A', why: 'The sent emails are evidence. And the attacker is in the account, not on the computer: a clean scan proves nothing.',
      },
      {
        text: 'TELL. Who do you warn, and how?',
        options: {
          A: { t: 'Reply "Ignore my last email" to everyone who got one, from the same mailbox', icon: 'reply-all', trap: 'Use the hacked account' },
          B: { t: 'Phone IT and your manager now: when you typed your password, and what you see', icon: 'phone-volume' },
          C: { t: 'Warn the colleagues on WhatsApp first, and tell IT once you know who was hit', icon: 'comments', trap: 'IT last' },
        },
        good: 'B', why: 'The attacker reads that mailbox: they would see your warning, or answer it. IT and your manager first, by phone: they decide who else must be told.',
      },
      {
        text: 'SECURE. What locks the attacker out for good?',
        options: {
          A: { t: 'Delete the account and create a new one for you', icon: 'user-minus', trap: 'Destroy the evidence' },
          B: { t: 'From your phone: new password and MFA. Done, the attacker is out', icon: 'mobile-screen-button', trap: 'Forget the sessions and rules' },
          C: { t: 'New password and MFA from a clean device, sign out all sessions, and IT removes forwarding rules', icon: 'key' },
        },
        good: 'C', why: 'A new password does not close the sessions already open, and attackers often add a hidden rule that forwards your emails to them. Deleting the account destroys the evidence.',
      },
      {
        text: 'LOG. Which entry do you write?',
        options: {
          A: { t: '"Mon: clicked a fake page (old password: Claire1975). Tue: hacked, now fixed."', icon: 'key', trap: 'Password in the log' },
          B: { t: '"Mon 16:30 signed in on fake M365 page · Tue 09:10 colleague reports odd email · 09:15 IT called · 09:40 forwarding rule removed"', icon: 'clipboard-list' },
          C: { t: '"Tue 09:10 hacked, probably through Tom\'s laptop that never gets updates"', icon: 'user-xmark', trap: 'Guesses and blame' },
        },
        good: 'B', why: 'The story with exact times: when the password was typed, when it was spotted, what was done. Never the password, never a guess about whose fault it was.',
      },
      {
        text: 'ESCALATE. The attacker could read emails with members\' home addresses. IT has locked them out. What does management do?',
        options: {
          A: { t: 'Call CIRCL, assess the CNPD notice within 72 h, and one person informs the members', icon: 'building-shield' },
          B: { t: 'Nothing more: the attacker is out, so the incident is closed', icon: 'circle-check', trap: 'Fixed = finished' },
          C: { t: 'Wait until IT knows which emails were read: the 72 h start then', icon: 'hourglass-half', trap: 'The clock starts later' },
        },
        good: 'A', why: 'Locking the attacker out ends the attack, not the incident: personal data was exposed. The 72 hours run from when you knew, and one voice speaks to the members.',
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
