// One small illustration per question ("incident scene"), built with HTML/CSS + Font Awesome icons.
// Sizes are in em, so the same scene works on the projector and on a phone. The scenes are getters, so their
// texts follow the language of the device at render time.

import { t } from './i18n.js?v=__V__';

const i = (name, cls = '') => `<i class="fa-solid fa-${name} ${cls}"></i>`;

export const SCENES = {
  // Fake Board President asking for a payment to a new IBAN
  get q1() { return `<div class="scene s-mail">
      <div class="mail">${i('envelope')}<span class="hook">${i('user-secret')}</span></div>
      <div class="bubble">"${t("New IBAN · pay before 17:00 · don't call me")}"</div>
    </div>`; },
  // Ransom screen
  get q2() { return `<div class="scene s-ransom">
      <div class="monitor"><div class="screen">
        ${i('lock', 'lock')}
        <div class="glitch" data-text="${t('YOUR FILES ARE LOCKED')}">${t('YOUR FILES ARE LOCKED')}</div>
        <div class="pay">${t('PAY €500')} <i class="fa-brands fa-bitcoin"></i></div>
        <div class="countdown">23:59:42</div>
      </div></div><div class="stand"></div>
    </div>`; },
  // Hijacked email account
  get q3() { return `<div class="scene s-mail">
      <div class="mail">${i('envelopes-bulk')}<span class="hook">${i('user-secret')}</span></div>
      <div class="bubble">${t('Your account is sending emails you never wrote')}</div>
    </div>`; },
  // Lost laptop with personal data, and the 72-hour clock
  get q4() { return `<div class="scene s-friday">
      <div class="clock-card"><span>${t('CNPD DEADLINE')}</span><b>72 h</b></div>
      <div class="laptop">${i('laptop')}<span class="bug">${i('question')}</span></div>
      <div class="door">${i('bus')}<small>${t('Lost on<br>the bus')}</small></div>
    </div>`; },
  // The incident log
  get q5() { return `<div class="scene s-notes">
      <div class="notepad"><b>${t('Incident log')}</b><span>14:15 ...</span><span>14:20 ...</span><span>14:30 ...</span>${i('pencil', 'pencil')}</div>
      <div class="photo">${i('camera')}<span class="flash"></span></div>
    </div>`; },
};
