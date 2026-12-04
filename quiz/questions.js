// French version of the texts: i18n-fr-data.js (same shape). Change both when you edit a text.
// Challenge 2 – diagnostic quiz (the 5 questions of the joint training plan, one per learning outcome; LO2 has two). Single source for the questions, the answer key and the scoring.
// Keep in sync with 02-learner-assessment/README.md. Icons: Font Awesome 6 (free, solid) names.

export const QUESTIONS = [
  {
    key: 'q1', lo: 'LO1 Recognise', loIcon: 'magnifying-glass',
    text: 'An urgent email from your Board President: "Pay the event supplier today, to this NEW IBAN, before 17:00. I am in a meeting, don\'t call me." What is this a classic sign of?',
    options: {
      A: 'Normal board urgency: pay it before 17:00',
      B: 'A cyber incident: someone is impersonating the President',
      C: 'A bank software update',
      D: 'A harmless spam newsletter',
    },
    icons: { A: 'business-time', B: 'user-secret', C: 'building-columns', D: 'newspaper' },
    correct: 'B',
    misconception: '"An incident looks like a hacked screen" (social engineering and fake bosses count too)',
  },
  {
    key: 'q2', lo: 'LO2 Stop', loIcon: 'hand',
    text: 'You open an attachment on the NGO laptop and a message says your files are being encrypted. What do you do in the first 60 seconds?',
    options: {
      A: 'Delete the email and restart the laptop',
      B: 'Reply to the email to ask who sent it',
      C: 'Turn off the Wi-Fi or unplug the cable, and stop clicking',
      D: 'Pay the small fee at once to unlock the files',
    },
    icons: { A: 'power-off', B: 'reply', C: 'plug-circle-xmark', D: 'money-bill-wave' },
    correct: 'C',
    misconception: '"Restart / delete it / pay" (restarting erases clues, Wi-Fi on lets it spread, paying fixes nothing)',
  },
  {
    key: 'q3', lo: 'LO2 Tell & secure', loIcon: 'phone-volume',
    text: 'You think an attacker has taken over your NGO email account. How do you warn your manager and change your password?',
    options: {
      A: 'Email all staff from that account, and change the password on the same computer',
      B: 'Call your manager, and change the password from a separate clean device (and check MFA)',
      C: 'Wait for tomorrow\'s team meeting to mention it',
      D: 'Post a warning on the NGO\'s public Facebook page',
    },
    icons: { A: 'envelopes-bulk', B: 'mobile-screen-button', C: 'calendar-days', D: 'bullhorn' },
    correct: 'B',
    misconception: '"Use the same email / computer" (the attacker reads that mailbox; reset from a clean device)',
  },
  {
    key: 'q4', lo: 'LO3 Escalate', loIcon: 'building-shield',
    text: 'A volunteer loses an unencrypted laptop with personal data on 400 beneficiaries. Besides management and IT, who in Luxembourg is relevant, and what is the deadline?',
    options: {
      A: 'CIRCL for technical help, and the CNPD within 72 hours (GDPR)',
      B: 'Only the local commune, within 30 days',
      C: 'Nobody: small NGOs are exempt from the GDPR breach rules',
      D: 'Only the laptop vendor, within 6 months',
    },
    icons: { A: 'building-shield', B: 'landmark', C: 'ban', D: 'store' },
    correct: 'A',
    misconception: '"Small NGOs are exempt" / not knowing CIRCL and the 72-hour CNPD rule',
  },
  {
    key: 'q5', lo: 'LO4 Log', loIcon: 'clipboard-list',
    text: 'Which of these is a correct entry for your NGO\'s incident log?',
    options: {
      A: '"Someone probably hacked us because Jean uses weak passwords like Ngo2025!"',
      B: '"14:15 volunteer reported missing laptop · 14:20 IT remote-locked it · 14:30 Director informed, to assess the CNPD notice"',
      C: 'Nothing: better not to write anything in case the authorities ask to see it',
      D: 'Only log incidents where money was actually stolen',
    },
    icons: { A: 'user-secret', B: 'clipboard-list', C: 'eye-slash', D: 'money-bill-wave' },
    correct: 'B',
    misconception: '"Guesses, blame or passwords in the log" / "better not to write anything down"',
  },
];

// The same quiz runs twice: at the start (mode 'quiz') and at the end (mode 'quiz-after'), to measure progress.
export const AFTER = 'quiz-after';
export const isQuiz = (mode) => mode === 'quiz' || mode === AFTER;
/** Where the answers of a question are stored: q1 (start) or q1-after (end). */
export const answerKey = (Q, mode) => (mode === AFTER ? `${Q.key}-after` : Q.key);

export const MAX_POINTS = QUESTIONS.length * 2;

/** Points for one answer (a string of letters, e.g. "ACD"): 2 good, 1 partial (multi-choice questions only), 0 wrong. */
export function score(question, choice) {
  if (!choice) return 0;
  if (choice === question.correct) return 2;
  if (!question.multi) return 0;
  const hits = [...choice].filter((l) => question.correct.includes(l)).length;
  return hits > 0 ? 1 : 0;
}

/** Normalise a set of letters to a sorted string ("DA" -> "AD"). */
export const normalise = (letters) => [...new Set(letters)].sort().join('');
