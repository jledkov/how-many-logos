(function () {
  'use strict';

  const KEY = 'how-many-logos';
  const VERSION = '1.3.0';
  const SITE = 'how-many-logos.ledkov.design';
  const PRESET_REV = 3;
  const DEFAULT_PRESETS = [
    { id: 'mac', amount: '3399' },
    { id: 'phone', amount: '1999' },
    { id: 'leica', amount: '8995' },
    { id: 'eames', amount: '9395' },
    { id: 'tesla', amount: '114990' }
  ];

  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(KEY + '.' + k);
        return v === null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set(k, v) {
      try { localStorage.setItem(KEY + '.' + k, JSON.stringify(v)); } catch (e) {}
    },
    del(k) {
      try { localStorage.removeItem(KEY + '.' + k); } catch (e) {}
    }
  };

  const L10N = {
    en: {
      locale: 'en-US',
      ui: {
        welcome: 'How many logos is your life?',
        welcomeNote: 'My wife once said our holiday was only a logo and a half. Try to estimate how many logos you need for life.',
        continue: 'Continue',
        langTitle: 'Choose your language',
        langHint: 'You can change this in settings.',
        priceTitle: 'How much do you charge for a simple logo?',
        priceHint: 'Mark and wordmark only, no brand book.',
        priceGo: 'Calculate life in logos',
        amountLabel: 'Amount in dollars',
        logos: 'logos',
        logo: 'logo',
        needYou: 'You need to design',
        needI: 'I need to design',
        toBuy: (label) => 'logos to buy ' + label,
        resultTitle: 'Your life in logos',
        share: 'Share',
        saveImage: 'Download image',
        changeGoals: 'Change goals',
        again: 'Start again',
        settings: 'Settings',
        presetsTitle: 'Goals',
        addPreset: 'Add your own',
        presetName: 'Name',
        presetAmount: 'Amount',
        savePreset: 'Save',
        deletePreset: 'Delete',
        newPreset: 'New goal',
        editPreset: 'Goal',
        back: 'Back',
        language: 'Language',
        theme: 'Theme',
        light: 'Light',
        dark: 'Dark',
        auto: 'Auto',
        aboutText: 'Made by Ivan Ledkov with Grok Build. Your prices stay in your browser. Page views are counted with Vercel Web Analytics.',
        installApp: 'Install app',
        install: 'Install',
        installIos: 'Share, then Add to Home Screen.',
        installHint: 'Use the browser menu to install this app.',
        tImageCopied: 'Image copied — paste it into your post',
        tImageSaved: 'Image saved',
        tNeedPrice: 'Enter what a logo costs',
        tNeedAmount: 'Enter an amount',
        tNeedName: 'Enter a name',
        post: (n, label) => 'I need to design ' + n + ' logos to buy ' + label + '. https://' + SITE,
        updated: 'Updated. Reload for the latest version.',
        cardOf: (i, n) => i + ' / ' + n
      },
      presets: {
        mac: 'MacBook Pro 16"',
        phone: 'iPhone Duo',
        leica: 'Leica M11',
        eames: 'Eames Lounge Chair',
        tesla: 'Tesla Cybertruck'
      }
    },
    ru: {
      locale: 'ru-RU',
      ui: {
        welcome: 'Сколько логотипов стоит твоя жизнь?',
        welcomeNote: 'Моя жена как-то сказала что наш отпуск это всего полтора логотипа. Попробуй оценить сколько логотипов тебе нужно на жизнь',
        continue: 'Дальше',
        langTitle: 'Выбери язык',
        langHint: 'Язык можно поменять в настройках.',
        priceTitle: 'Сколько стоит заказать у вас простой логотип?',
        priceHint: 'Только знак и шрифтовая часть, без брендбука.',
        priceGo: 'Рассчитать жизнь в логотипах',
        amountLabel: 'Сумма в долларах',
        logos: 'логотипов',
        logo: 'логотип',
        needYou: 'Тебе нужно разработать',
        needI: 'Мне нужно разработать',
        toBuy: (label, word) => word + ', чтобы купить ' + label,
        resultTitle: 'Твоя жизнь в логотипах',
        share: 'Поделиться',
        saveImage: 'Скачать картинку',
        changeGoals: 'Изменить цели',
        again: 'Пройти снова',
        settings: 'Настройки',
        presetsTitle: 'Цели',
        addPreset: 'Добавить своё',
        presetName: 'Название',
        presetAmount: 'Сумма',
        savePreset: 'Сохранить',
        deletePreset: 'Удалить',
        newPreset: 'Новая цель',
        editPreset: 'Цель',
        back: 'Назад',
        language: 'Язык',
        theme: 'Тема',
        light: 'Светлая',
        dark: 'Тёмная',
        auto: 'Авто',
        aboutText: 'Сделал Иван Ледков вместе с Grok Build. Цены остаются в браузере. Просмотры страниц считает Vercel Web Analytics.',
        installApp: 'Установить приложение',
        install: 'Установить',
        installIos: 'Нажми «Поделиться», затем «На экран Домой».',
        installHint: 'Установи приложение из меню браузера.',
        tImageCopied: 'Картинка скопирована — вставь её в пост',
        tImageSaved: 'Картинка сохранена',
        tNeedPrice: 'Введи, сколько стоит логотип',
        tNeedAmount: 'Введи сумму',
        tNeedName: 'Введи название',
        post: (n, label, word) => 'Мне нужно разработать ' + n + ' ' + word + ', чтобы купить ' + label + '. https://' + SITE,
        updated: 'Обновилось. Нажми, чтобы перезагрузить.',
        cardOf: (i, n) => i + ' / ' + n
      },
      presets: {
        mac: 'MacBook Pro 16"',
        phone: 'iPhone Duo',
        leica: 'Leica M11',
        eames: 'Eames Lounge Chair',
        tesla: 'Tesla Cybertruck'
      }
    }
  };

  let lang = store.get('lang', 'en');
  if (lang !== 'ru' && lang !== 'en') lang = 'en';
  const D = () => L10N[lang] || L10N.en;
  const t = (k, ...a) => { const v = D().ui[k]; return typeof v === 'function' ? v(...a) : v; };

  const welcome = document.getElementById('welcome');
  const app = document.getElementById('app');

  if (store.get('presetRev', 0) !== PRESET_REV) {
    store.set('presets', DEFAULT_PRESETS.map((p) => Object.assign({}, p)));
    store.set('presetRev', PRESET_REV);
  }

  const S = {
    screen: 'welcome',
    cardIndex: 0,
    editId: null,
    card: null,
    cardBlob: null
  };
  let prevScreen = 'result';
  let deferredInstall = null;

  function presets() {
    const list = store.get('presets', null);
    return Array.isArray(list) && list.length ? list : DEFAULT_PRESETS.map((p) => Object.assign({}, p));
  }
  function savePresets(list) { store.set('presets', list); }
  function logoPrice() { return String(store.get('logoPrice', '') || ''); }
  function presetLabel(p) {
    if (p.label) return p.label;
    return D().presets[p.id] || p.id;
  }
  function normalizeDec(raw) {
    const s = String(raw == null ? '' : raw).trim().replace(/\s/g, '').replace(',', '.');
    return /^\d+(\.\d+)?$/.test(s) && Number(s) > 0 ? s : '';
  }
  function toScaled(str) {
    const s = normalizeDec(str);
    if (!s) return null;
    const parts = s.split('.');
    return { n: BigInt(parts[0] + (parts[1] || '')), scale: (parts[1] || '').length };
  }
  function divideLogos(amount, price) {
    const A = toScaled(amount), P = toScaled(price);
    const sep = lang === 'ru' ? ',' : '.';
    if (!A || !P || P.n === 0n) return { whole: '0', frac: '000', text: '0' + sep + '000', value: 0 };
    let num = A.n * (10n ** BigInt(P.scale));
    const den = P.n * (10n ** BigInt(A.scale));
    let scaled = (num * 1000n) / den;
    const rem = (num * 1000n) % den;
    if (rem * 2n >= den) scaled += 1n;
    const whole = scaled / 1000n;
    const frac = String(scaled % 1000n).padStart(3, '0');
    const text = String(whole) + sep + frac;
    return { whole: String(whole), frac: frac, text: text, value: Number(String(whole) + '.' + frac) };
  }
  function fmtMoney(n) {
    const s = normalizeDec(n) || '0';
    const num = Number(s);
    return '$' + num.toLocaleString(D().locale, { maximumFractionDigits: 2 });
  }
  function logoWord(parts) {
    const n = parts && parts.value != null ? parts.value : 0;
    if (lang !== 'ru') return Math.abs(n - 1) < 1e-9 ? t('logo') : t('logos');
    if (parts && parts.frac !== '000') return 'логотипа';
    const m = Math.abs(Math.round(n));
    const mod100 = m % 100;
    if (mod100 >= 11 && mod100 <= 14) return 'логотипов';
    const mod10 = m % 10;
    if (mod10 === 1) return 'логотип';
    if (mod10 >= 2 && mod10 <= 4) return 'логотипа';
    return 'логотипов';
  }
  function currentPreset() {
    const list = presets();
    return list[Math.max(0, Math.min(S.cardIndex, list.length - 1))] || list[0];
  }
  function currentParts() {
    const p = currentPreset();
    return divideLogos(p ? p.amount : '0', logoPrice());
  }
  function buyLine(label, parts) {
    const word = logoWord(parts);
    return lang === 'ru' ? t('toBuy', label, word) : t('toBuy', label);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function applyLang() {
    document.documentElement.lang = lang;
    const h1 = welcome.querySelector('h1');
    const note = welcome.querySelector('.ds-poster__note');
    const next = document.getElementById('welcomeNext');
    if (h1) h1.textContent = t('welcome');
    if (note) note.textContent = t('welcomeNote');
    if (next) next.textContent = t('continue');
    const upd = document.getElementById('updateToast');
    if (upd) upd.textContent = t('updated');
  }

  function go(screen) {
    S.screen = screen;
    render();
    window.scrollTo(0, 0);
    const h = document.querySelector('h1') || document.getElementById('logoSlider');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function amountField(id, value, label) {
    return '<label class="ds-amount home-amount">' +
      '<span class="ds-amount__currency">$</span>' +
      '<input class="ds-amount__value" id="' + id + '" inputmode="decimal" autocomplete="off" value="' + esc(value || '') + '" aria-label="' + esc(label || t('amountLabel')) + '">' +
      '</label>';
  }

  function cardHtml(p, i) {
    const parts = divideLogos(p.amount, logoPrice());
    const label = presetLabel(p);
    return '<article class="logo-card ds-result" data-card="' + i + '">' +
      '<p class="logo-card__lead">' + esc(t('needYou')) + '</p>' +
      '<div class="logo-card__whole' + (parts.text.length > 5 ? ' logo-card__whole--fit' : '') + '">' + esc(parts.text) + '</div>' +
      '<h2 class="ds-result__title">' + esc(buyLine(label, parts)) + '</h2>' +
      '<p class="ds-result__note">' + fmtMoney(p.amount) + '</p>' +
      '</article>';
  }

  const screens = {
    lang() {
      return '<section>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('langTitle') + '</h1>' +
        '<div class="block">' +
        '<button class="ds-action ds-arrow" data-a="set-lang" data-v="en" lang="en">English</button>' +
        '<div class="block"><button class="ds-action ds-arrow" data-a="set-lang" data-v="ru" lang="ru">Русский</button></div>' +
        '</div>' +
        '<p class="ds-t-caption ds-muted block">' + t('langHint') + '</p>' +
        '</section>';
    },
    price() {
      return '<section>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('priceTitle') + '</h1>' +
        amountField('priceInput', logoPrice(), t('priceTitle')) +
        '<p class="ds-t-caption ds-muted block">' + t('priceHint') + '</p>' +
        '<div class="block"><button class="ds-action ds-arrow" data-a="save-price">' + t('priceGo') + '</button></div>' +
        '</section>';
    },
    result() {
      const list = presets();
      return '<section class="result-screen">' +
        '<div class="logo-slider" id="logoSlider" tabindex="0" role="region" aria-label="' + esc(t('resultTitle')) + '">' +
        list.map(cardHtml).join('') +
        '</div>' +
        '<p class="ds-t-caption ds-muted slider-pos" id="sliderPos">' + t('cardOf', S.cardIndex + 1, list.length) + '</p>' +
        '<div class="block stack-actions">' +
        '<button class="ds-action ds-arrow" data-a="share">' + t('share') + '</button>' +
        '<button class="ds-action ds-arrow" data-a="save">' + t('saveImage') + '</button>' +
        '<button class="ds-action ds-arrow" data-a="presets">' + t('changeGoals') + '</button>' +
        '<button class="ds-action ds-arrow" data-a="again">' + t('again') + '</button>' +
        '<button class="ds-action ds-arrow" data-a="settings">' + t('settings') + '</button>' +
        '</div>' +
        '</section>';
    },
    presets() {
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="result">' + t('back') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('presetsTitle') + '</h1>' +
        presets().map((p) => '<button class="ds-unit" data-a="edit-preset" data-v="' + esc(p.id) + '">' +
          '<div class="ds-unit__title ds-arrow">' + esc(presetLabel(p)) + '</div>' +
          '<div class="ds-unit__sub">' + fmtMoney(p.amount) + '</div></button>').join('') +
        '<div class="block"><button class="ds-action ds-arrow" data-a="new-preset">' + t('addPreset') + '</button></div>' +
        '</section>';
    },
    edit() {
      const p = S.editId ? presets().find((x) => x.id === S.editId) : null;
      const name = p ? presetLabel(p) : '';
      const amount = p ? p.amount : '';
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="presets">' + t('back') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + (p ? t('editPreset') : t('newPreset')) + '</h1>' +
        '<div class="preset-edit">' +
        '<label class="ds-t-label ds-muted" for="presetName">' + t('presetName') + '</label>' +
        '<input class="ds-input" id="presetName" value="' + esc(name) + '" maxlength="40">' +
        '<label class="ds-t-label ds-muted" for="presetAmt">' + t('presetAmount') + '</label>' +
        '<label class="ds-amount ds-amount--s"><span class="ds-amount__currency">$</span>' +
        '<input class="ds-amount__value" id="presetAmt" inputmode="decimal" value="' + esc(amount || '') + '"></label>' +
        '</div>' +
        '<div class="block stack-actions">' +
        '<button class="ds-action ds-arrow" data-a="save-preset">' + t('savePreset') + '</button>' +
        (p ? '<button class="ds-textbutton" data-a="delete-preset">' + t('deletePreset') + '</button>' : '') +
        '</div></section>';
    },
    settings() {
      const theme = store.get('theme', 'auto');
      const langBtn = (code, label) => '<button role="radio" data-a="set-lang" data-v="' + code + '" lang="' + code + '" aria-checked="' + (lang === code) + '">' + label + '</button>';
      const themeBtn = (code, label) => '<button role="radio" data-a="set-theme" data-v="' + code + '" aria-checked="' + (theme === code) + '">' + label + '</button>';
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="settings-back">' + t('back') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('settings') + '</h1>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('language') + '</span><span class="ds-toggle" role="radiogroup" aria-label="' + t('language') + '">' + langBtn('en', 'English') + langBtn('ru', 'Русский') + '</span></div>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('theme') + '</span><span class="ds-toggle" role="radiogroup" aria-label="' + t('theme') + '">' + themeBtn('light', t('light')) + themeBtn('dark', t('dark')) + themeBtn('auto', t('auto')) + '</span></div>' +
        installSettings() +
        '<div class="about">' +
        '<p class="ds-t-body-l">' + t('aboutText') + '</p>' +
        '<div class="about-links"><a class="ds-link" href="https://ledkov.design" target="_blank" rel="noopener">ledkov.design</a>' +
        '<a class="ds-link" href="https://github.com/jledkov/how-many-logos" target="_blank" rel="noopener">GitHub</a></div>' +
        '<div class="about-ver ds-tnum">v' + VERSION + '</div></div>' +
        '</section>';
    }
  };

  function standalone() {
    return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }
  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  }
  function installSettings() {
    if (standalone()) return '';
    return '<div class="ds-row" id="installRow"><span class="ds-row__label">' + t('installApp') + '</span><button class="ds-textbutton ds-arrow" data-a="install">' + t('install') + '</button></div>' +
      (isIos() ? '<p class="install-steps">' + t('installIos') + '</p>' : '');
  }

  function bindSlider() {
    const slider = document.getElementById('logoSlider');
    if (!slider) return;
    const cards = slider.querySelectorAll('.logo-card');
    if (cards[S.cardIndex]) cards[S.cardIndex].scrollIntoView({ inline: 'start', block: 'nearest' });
    const sync = () => {
      const mid = slider.scrollLeft + slider.clientWidth / 2;
      let best = 0, dist = Infinity;
      cards.forEach((card, i) => {
        const c = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(c - mid);
        if (d < dist) { dist = d; best = i; }
      });
      if (best !== S.cardIndex) {
        S.cardIndex = best;
        const pos = document.getElementById('sliderPos');
        if (pos) pos.textContent = t('cardOf', S.cardIndex + 1, cards.length);
        prepareCard();
      }
    };
    slider.addEventListener('scroll', sync, { passive: true });
  }

  function render() {
    applyLang();
    document.documentElement.removeAttribute('data-start');
    if (S.screen === 'welcome') {
      welcome.hidden = false;
      app.hidden = true;
      return;
    }
    welcome.hidden = true;
    app.hidden = false;
    if (S.screen !== 'settings') prevScreen = S.screen;
    app.innerHTML = screens[S.screen]();
    if (S.screen === 'result') { bindSlider(); prepareCard(); }
    if (S.screen === 'price') {
      const el = document.getElementById('priceInput');
      if (el) el.focus();
    }
  }

  function resolvedColor(cssValue, fallback) {
    const probe = document.createElement('span');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;background:' + cssValue + ';color:' + cssValue;
    document.body.appendChild(probe);
    const style = getComputedStyle(probe);
    const bg = style.backgroundColor;
    const fg = style.color;
    probe.remove();
    const pick = (v) => v && v !== 'transparent' && v !== 'rgba(0, 0, 0, 0)' && v.indexOf('light-dark') === -1;
    if (pick(bg) && bg !== 'rgba(0, 0, 0, 0)') return bg;
    if (pick(fg)) return fg;
    return fallback;
  }
  function themeDark() {
    const forced = document.documentElement.getAttribute('data-theme');
    if (forced === 'dark') return true;
    if (forced === 'light') return false;
    return matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function wrap(ctx, text, maxW) {
    const lines = [];
    let cur = '';
    String(text).split(' ').forEach((word) => {
      const s = cur ? cur + ' ' + word : word;
      if (ctx.measureText(s).width > maxW && cur) { lines.push(cur); cur = word; }
      else cur = s;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  async function drawCard() {
    try { await document.fonts.ready; } catch (e) {}
    const p = currentPreset();
    const parts = currentParts();
    const label = p ? presetLabel(p) : '';
    const dark = themeDark();
    const fill = resolvedColor('var(--accent)', dark ? '#349433' : '#20641c');
    const ink = resolvedColor('var(--on-accent)', dark ? '#121210' : '#f4f3ee');
    const c = document.createElement('canvas'); c.width = 1200; c.height = 630;
    const x = c.getContext('2d'), F = (w, s) => w + ' ' + s + 'px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
    x.fillStyle = fill; x.fillRect(0, 0, 1200, 630); x.fillStyle = ink; x.textBaseline = 'alphabetic';
    if ('letterSpacing' in x) x.letterSpacing = '2.8px';
    x.font = F(700, 14); x.fillText('HOW MANY LOGOS', 64, 76);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = F(600, 36); x.fillText(t('needI'), 64, 180);
    if ('letterSpacing' in x) x.letterSpacing = '-8px';
    x.font = F(900, parts.text.length > 6 ? 120 : 180);
    x.fillText(parts.text, 64, 360);
    if ('letterSpacing' in x) x.letterSpacing = '-1.2px';
    x.font = F(800, 36);
    wrap(x, buyLine(label, parts), 1072).slice(0, 2).forEach((line, i) => x.fillText(line, 64, 440 + i * 44));
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = F(600, 28); x.fillText(fmtMoney(p ? p.amount : '0'), 64, 540);
    x.font = F(600, 18); x.textAlign = 'right'; x.fillText(SITE, 1136, 590);
    return new Promise((res) => c.toBlob(res, 'image/png'));
  }
  function prepareCard() { S.card = drawCard(); S.card.then((b) => { S.cardBlob = b; }); }
  const fileName = () => 'how-many-logos-' + (currentPreset() ? currentPreset().id : 'card') + '.png';
  const postText = () => {
    const p = currentPreset(), parts = currentParts();
    return lang === 'ru'
      ? t('post', parts.text, p ? presetLabel(p) : '', logoWord(parts))
      : t('post', parts.text, p ? presetLabel(p) : '');
  };
  function saveImage(blob) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  async function share() {
    const touch = matchMedia('(pointer: coarse)').matches;
    if (touch && S.cardBlob && navigator.canShare) {
      const file = new File([S.cardBlob], fileName(), { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], text: postText() }); } catch (e) {}
        return;
      }
    }
    if (navigator.clipboard && window.ClipboardItem) {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': S.card })]); toast(t('tImageCopied')); return; } catch (e) {}
    }
    saveImage(S.cardBlob || await S.card); toast(t('tImageSaved'));
  }

  function setTheme(v) {
    store.set('theme', v);
    if (v === 'light' || v === 'dark') document.documentElement.setAttribute('data-theme', v);
    else document.documentElement.removeAttribute('data-theme');
  }

  document.getElementById('welcomeNext').addEventListener('click', () => {
    if (!store.get('lang', null)) go('lang');
    else if (!store.get('onboarded', false) || !normalizeDec(logoPrice())) go('price');
    else go('result');
  });

  document.body.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a, v = b.dataset.v;
    switch (a) {
      case 'set-lang':
        lang = v; store.set('lang', v);
        if (S.screen === 'lang') go(store.get('onboarded', false) && normalizeDec(logoPrice()) ? 'result' : 'price');
        else render();
        break;
      case 'set-theme': setTheme(v); render(); break;
      case 'save-price': {
        const n = normalizeDec((document.getElementById('priceInput') || {}).value);
        if (!n) { toast(t('tNeedPrice')); break; }
        store.set('logoPrice', n);
        store.set('onboarded', true);
        S.cardIndex = 0;
        go('result');
        break;
      }
      case 'result': go('result'); break;
      case 'again': go('price'); break;
      case 'presets': go('presets'); break;
      case 'new-preset': S.editId = null; go('edit'); break;
      case 'edit-preset': S.editId = v; go('edit'); break;
      case 'save-preset': {
        const name = ((document.getElementById('presetName') || {}).value || '').trim();
        const amount = normalizeDec((document.getElementById('presetAmt') || {}).value);
        if (!name) { toast(t('tNeedName')); break; }
        if (!amount) { toast(t('tNeedAmount')); break; }
        const list = presets();
        if (S.editId) {
          const p = list.find((x) => x.id === S.editId);
          if (p) { p.label = name; p.amount = amount; }
        } else {
          list.push({ id: 'c' + Date.now(), label: name, amount: amount });
        }
        savePresets(list);
        go('presets');
        break;
      }
      case 'delete-preset': {
        savePresets(presets().filter((p) => p.id !== S.editId));
        S.cardIndex = 0;
        go('presets');
        break;
      }
      case 'settings': go('settings'); break;
      case 'settings-back': go(prevScreen === 'welcome' ? 'result' : prevScreen); break;
      case 'share': await share(); break;
      case 'save': {
        const blob = S.cardBlob || await S.card;
        if (blob) { saveImage(blob); toast(t('tImageSaved')); }
        break;
      }
      case 'install':
        if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; render(); }
        else toast(isIos() ? t('installIos') : t('installHint'));
        break;
    }
  });

  document.body.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (S.screen === 'price' && e.target && e.target.id === 'priceInput') {
      e.preventDefault();
      const btn = document.querySelector('[data-a="save-price"]');
      if (btn) btn.click();
    }
  });

  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; if (S.screen === 'settings') render(); });

  if (store.get('theme', 'auto') === 'light' || store.get('theme', 'auto') === 'dark') setTheme(store.get('theme', 'auto'));
  applyLang();
  render();
})();
