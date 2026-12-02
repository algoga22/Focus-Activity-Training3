// One small illustration per question ("incident scene"), built with HTML/CSS + Font Awesome icons.
// Sizes are in em, so the same scene works on the projector and on a phone.

const i = (name, cls = '') => `<i class="fa-solid fa-${name} ${cls}"></i>`;

export const SCENES = {
  // Fake Board President asking for a payment to a new IBAN
  q1: `<div class="scene s-mail">
      <div class="mail">${i('envelope')}<span class="hook">${i('user-secret')}</span></div>
      <div class="bubble">"New IBAN · pay before 17:00 · don't call me"</div>
    </div>`,
  // Ransom screen
  q2: `<div class="scene s-ransom">
      <div class="monitor"><div class="screen">
        ${i('lock', 'lock')}
        <div class="glitch" data-text="YOUR FILES ARE LOCKED">YOUR FILES ARE LOCKED</div>
        <div class="pay">PAY €500 <i class="fa-brands fa-bitcoin"></i></div>
        <div class="countdown">23:59:42</div>
      </div></div><div class="stand"></div>
    </div>`,
  // Hijacked email account
  q3: `<div class="scene s-mail">
      <div class="mail">${i('envelopes-bulk')}<span class="hook">${i('user-secret')}</span></div>
      <div class="bubble">Your account is sending emails you never wrote</div>
    </div>`,
  // Lost laptop with personal data, and the 72-hour clock
  q4: `<div class="scene s-friday">
      <div class="clock-card"><span>CNPD DEADLINE</span><b>72 h</b></div>
      <div class="laptop">${i('laptop')}<span class="bug">${i('question')}</span></div>
      <div class="door">${i('bus')}<small>Lost on<br>the bus</small></div>
    </div>`,
  // The incident log
  q5: `<div class="scene s-notes">
      <div class="notepad"><b>Incident log</b><span>14:15 ...</span><span>14:20 ...</span><span>14:30 ...</span>${i('pencil', 'pencil')}</div>
      <div class="photo">${i('camera')}<span class="flash"></span></div>
    </div>`,
};
