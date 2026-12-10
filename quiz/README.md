# Quiz and game app (joint training: quiz, game 1 and game 2)

Our own Kahoot-style web app for the session, adapted to the joint training plan: the **5 first-hour steps
STOP – TELL – SECURE – LOG – ESCALATE** and the 4 learning outcomes (LO1 Recognise, LO2 Apply the 5 steps, LO3 Contact
CIRCL / CNPD, LO4 Record in a log). The trainer screen opens on a **menu** with four activities:

- **Quiz: what would you do?** The diagnostic quiz (Challenge 2), minutes 3–8: the 5 questions of the joint plan, one per learning outcome (two for LO2). The right answers stay hidden.
- **Game 1: Put out the fire, the 5 steps.** The voting game to learn the 5 steps (Challenge 3), minutes 23–35.
- **Game 2: Write the log.** The scenario game to practise writing the incident log (Challenge 4), minutes 35–47.
- **Quiz again: what have we learned?** The same 5 questions at minutes 52–57 (30 s each), then the **before / after** comparison: % of right answers per objective at the start and at the end, team score, how many people improved, the misconceptions that remain, and every person's progress. Each phone shows that person's own score at the start and at the end.

Participants scan a QR code, pick a nickname and answer on their phone: no app, no account. They join **once**. When the trainer switches activity (button **Menu**), the phones follow by themselves. **The answers of every activity are kept** in the room, so the final quiz can be compared with the first one, and the game debrief shows the quiz result at the start next to each objective.

| Page | Who | What it does |
|---|---|---|
| `host.html` | Trainer (projected) | Creates a room with a 4-digit code and QR, then the menu (quiz, game 1, game 2, final quiz). Shows who joined, the questions, a timer, the answers, then the results per learning objective, CSV export and data deletion |
| `index.html` | Participants (phone) | Join with the QR or the code, choose a nickname, answer by tapping. Quiz: answers can be changed until the trainer closes the question. Game 1: the first tap locks the answer. Game 2: a 3-step form (log row, contacts, holding statement), saved as they type |

**Look and feel:** Digital Learning Hub branding and an "incident response team" theme for Training 3. Each question is an *incident* with its own animated illustration ([`scenes.js`](scenes.js)): a fake President's email, a ransom screen, a hijacked mailbox, a lost laptop and the 72-hour clock, the incident log. Every option has a colour, a letter and an icon; every participant gets an avatar and can ask for a random "cyber name"; the results end with a *mission debrief*. Branding is in [`brand.js`](brand.js) (no trainer names on screen).

The questions, the answer key and the scoring (2 points per right answer, max 10) are in [`questions.js`](questions.js). They are the 5 questions of the joint training plan.

## Game 1: Put out the fire, the 5 steps

Content and rules: [`game.js`](game.js). Trainer screen: [`host-game.js`](host-game.js).

- **3 rooms of the NGO = 3 rounds**, one incident each (the DLH scenarios): *The malicious attachment* (a fake "Ministry" zip turns into ransomware: John's story), *The lost laptop* (unencrypted, donor list on it), *The hijacked mailbox* (password typed on a fake Microsoft 365 page).
- **Each round = 5 votes, one per step: Stop, Tell, Secure, Log, Escalate.** Each vote has 1 right move and 2 **trap cards**: plausible mistakes, close to the right answer, so the group has to think (switch it off, scan first, restore too early, a new password without closing the sessions, "it's a loss, not a hack", "the 72 h start when we know everything", vague times or a password in the log, …). Each room tests different points, so the 3 rooms do not repeat each other. After each vote the screen explains why.
- **One fire per room for the whole team** (the "NGO safety meter"). It grows 1.2 % per second while people vote. When the vote closes it goes down with the share of right answers (water, up to −36 %) and up with the share of trap cards (petrol, up to +28 %). A room that ends under 50 % is *saved*, otherwise *damaged*; at 100 % it *burns down* and the next room starts at 45 % instead of 20 % (*the fire spreads*).
- **Points for everyone:** 100 for a right move + up to 50 for speed. Leaderboard after each room.
- **Pace:** the trainer starts each room. The votes then run by themselves: 35 s to vote (or less, if everybody has voted), 10 s for the result with the explanation, then the next step. **Pause** stops the countdown, so you can comment. About 3–4 minutes per room.
- **Someone stops playing?** A player who did not vote in the last 2 steps counts as *inactive*: the vote closes as soon as all active players have voted, and the water is shared among them (the trainer screen shows "· 1 inactive player"). They count again as soon as they vote. In the first 2 steps everybody counts.
- **No phones?** Teams hold up A/B/C cards and one trainer reads the majority aloud (the phones are the main way: the fire reacts to every vote).
- **Debrief:** rooms saved, right moves per step (with the quiz result at the start for the same objective), the most chosen trap cards, top 3, every player's answers and a CSV.

## Game 2: Write the log

Content, checks and model answer: [`log.js`](log.js). Trainer screen: [`host-log.js`](host-log.js).

Individually, **one entry each**: every participant uses their own phone and the printed take-home sheet (print it twice per person: one copy is filled in during the session, the other is taken home). The case is *The compromised treasurer email* (ASBL Solidarité): the Treasurer typed her password on a fake Microsoft 365 page; her mailbox asked for €4,200 to a new IBAN with the list of 180 donors attached; the transfer was made; you called her, Tom and the Director. The last fact is a distractor on purpose: a colleague blames the Treasurer and gives her password.

1. **How it works:** the role, the sheet and the 3 steps (no facts yet).
2. **Part 1 · 3 min · on the phone:** the screen shows the first 3 facts (the fake login page, the 08:50 email, the €4,200 transfer), which are enough to decide:
   1. **Who to call now:** 5 right contacts (IT / M365 admin, bank fraud desk, police 113, CIRCL, CNPD within 72 h) and 3 trap cards.
   2. **Holding statement:** the three blanks of the template on the take-home sheet.
3. **Part 2 · 5 min · on the paper sheet:** the other 5 facts appear on the screen and on the phones **one by one, every 15 seconds** (**Next fact now** shows the next one at once). Each participant decides what goes in the log and writes one row in **Part B** of the sheet (date & time, logged by, what happened & evidence, affected systems, data & people, actions taken & who was called).
4. **Check the sheets:** the model log on the main screen. On the phone, each participant ticks what their paper row really has (exact times, key facts, data and systems named, evidence kept, who was called and when, **no password**, **no guesses or blame**) and hands in.
5. **Close and see the results:** the entries **anonymously** (Entry 1, 2, …) with their contacts, holding statement and the 9 checks (7 self-checks of the paper row + right contacts + holding statement, checked automatically). Click an entry to show it big and discuss it. **Model log** shows a good answer, **Results** the share of entries that pass each check, the contacts forgotten and the trap contacts ticked. Each phone shows its own checks and the model log.

The 3 / 5 minutes and the 15 seconds are set at the top of [`log.js`](log.js) (`PLAN_MINUTES`, `LOG_MINUTES`, `REVEAL_SECONDS`).

**Online session (no paper):** in the game 2 lobby, under *Where is the log written?*, pick **On the website (online)** (the default is *Paper sheet (in the room)*). Everything works the same, except:
- Participants work **one entry each**, ideally on a **computer** (a phone works too). Share the link with **Copy link for the chat**.
- **Part 2:** instead of the paper sheet, the participant page shows the facts as they arrive and a form with the 5 columns of Part B (date & time, logged by, what happened & evidence, affected, actions & who was called). On a computer the facts are on the left and the form on the right. It is saved as people type, and a new fact never interrupts the typing.
- **Check:** each participant sees their own typed row (and the model, if they open it) above the self-check.
- **Review:** the entry cards show the typed row, and the big view of an entry shows the full row next to its checks, so the trainer can discuss real entries anonymously. The CSV has the 5 columns too.
- No Firebase rules change is needed (the 5 columns were already allowed).

**Correct answers are not shown at the start**: the quiz is a diagnostic, the answers are covered during the session, and the same questions are asked again at the end. In the final quiz the trainer can reveal them on the main screen (*Show correct answer*).

## Try it now (demo mode)

Add `?demo` to the address (or leave the Firebase config empty) to run the app in **demo mode**: everything stays in one browser, so open the participant page in other tabs.

```sh
cd quiz && python3 -m http.server 8000
```

Open <http://localhost:8000/host.html?demo>, choose an activity, then open the link shown under the QR in one or more new tabs.

## Set-up for real use (one time, ~10 minutes)

The phones and the trainer screen talk through a free **Firebase Realtime Database**. Only the team needs a Google account; participants sign in anonymously without noticing.

1. Go to <https://console.firebase.google.com> → **Create a project** (Google Analytics: off).
2. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable.**
3. **Build → Realtime Database → Create database** → location **europe-west1 (Belgium)** → *Start in locked mode*. Open the **Rules** tab, paste the content of [`database.rules.json`](database.rules.json) and **Publish**.
4. **Project settings → General → Your apps → Web (`</>`)** → register an app called `quiz` (no hosting yet) → copy the values of `firebaseConfig` into [`firebase-config.js`](firebase-config.js). Make sure `databaseURL` is included.
5. Publish the site (choose one):
   - **GitHub Pages** (what we use: <https://algoga22.github.io/Focus-Activity-Training3/>): *Settings → Pages → Source: GitHub Actions*. The workflow [`quiz-pages.yml`](../.github/workflows/quiz-pages.yml) publishes this folder on every push. Then in Firebase, **Authentication → Settings → Authorized domains → Add** `<github-user>.github.io`.
   - **Firebase Hosting** (works with a private repository): `cd quiz && npx firebase-tools login && npx firebase-tools deploy --project <project-id>`. This also uploads the database rules.

The config values in `firebase-config.js` are public by design; the [rules](database.rules.json) protect the data:
- only signed-in (anonymous) users can read a room, and only if they know its code;
- only the device that created a room can change it or delete it;
- participants can only write their own nickname and their own answer, only for the open question;
- in game 2, participants can only write their own log entry, only while the writing time is open.

**The rules changed for game 2** (`logs` part, and the new `self` field for the self-check of the paper log). After pulling this version, paste [`database.rules.json`](database.rules.json) again in **Realtime Database → Rules → Publish** (or `npx firebase-tools deploy --only database`). Without it, the phones cannot save their log entries (demo mode works without it).

## English / French

Every screen has an **EN | FR** switch in its top bar. The language is chosen **on each device**: a participant can play in French while the main screen and the other phones stay in English. The choice is remembered on that device, and switching re-draws the current screen at once (typed text is kept). Answers are stored as letters, so the language never changes the data, the scores or the comparisons.

- Screens: the English text is the key, wrapped in `t()` ([`i18n.js`](i18n.js)). French: [`i18n-fr-host.js`](i18n-fr-host.js) (trainer screens), [`i18n-fr-play.js`](i18n-fr-play.js) (phones and game 2 screens).
- Questions, game 1 and the game 2 case: [`i18n-fr-data.js`](i18n-fr-data.js), same shape as `questions.js`, `game.js` and `log.js`. **When you change a question or a fact, change it in both places.**
- To find untranslated texts: switch to FR, go through the screens, then type `__i18nMissing` in the browser console.
- The take-home desk sheet (PDF), its page and the demo videos are in English only.

## Take-home desk sheet

Page with a preview and a download button: <https://algoga22.github.io/Focus-Activity-Training3/desk-sheet/> ([`desk-sheet/`](desk-sheet/index.html)). The phones link to it from the waiting screen (between activities). It is the *Luxembourg NGO Cyber Reflex Desk Sheet*, the same sheet that is printed for game 2: the PDF is in [`downloads/`](downloads/Luxembourg-NGO-Cyber-Reflex-Desk-Sheet.pdf) and the preview images are `desk-sheet/page-1.jpg` to `page-3.jpg`. To update it, replace the PDF (same name) and render its pages again as images.

## On the day

1. Open `host.html` on the trainer laptop a few minutes before (it keeps the same room if you reload) and choose **Quiz** in the menu.
2. Show the QR while you introduce yourselves, so people join before the quiz starts. Online: **Copy link for the chat**.
3. Keyboard: `→`, `Space` or `Enter` = main button (start, close answers, next).
   **Restart** (during or after an activity) goes back to the waiting room and deletes the answers of that activity; participants stay connected and do not need to scan again.
4. Minute 23: **Menu → Game 1**. Minute 35: **Menu → Game 2**. Minute 52: **Menu → Quiz again**. The menu marks the activities already played; their results are kept.
5. At the end: **Download CSV** in the before / after screen (both quizzes per person) in the game 1 debrief and in the game 2 review (evidence for Challenges 3 and 4), then **Delete data** (deletes the whole room).

**Restart** only deletes the answers of the activity you are in. Starting an activity that was already played asks for confirmation first.

**Reset room** (top right, always visible) starts the whole room from zero: it deletes the room (the answers of all activities and the list of participants) and opens a new one with a **new PIN and QR code**, so participants scan again. Useful to rehearse, or to reuse the room with a new group.

**No internet at the venue?** Read the quiz and game 1 questions aloud (they are in [`questions.js`](questions.js) and [`game.js`](game.js)) and let people answer with A/B/C/D colour cards. Game 2 works on paper with Part B of the handout (the incident log) and the case printed from the trainer screen.

## Privacy

Only a nickname, the answers and the game 2 log entries (about a fictional case) are stored, on servers in the EU (Belgium). No names, e-mails or IP addresses are saved by the app. The trainer deletes the room data after the session.

## Demo videos

[`demos/`](demos/) has one page per activity with a short video (host screen + 4 phones, recorded in demo mode): `demos/1-quiz/`, `demos/2-game1-five-steps/`, `demos/3-game2-write-the-log/`, `demos/4-quiz-again/`. Published at https://algoga22.github.io/Focus-Activity-Training3/demos/. The trainer menu links to it.
