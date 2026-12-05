// The App Store link for every "Get" and "Download" button. Empty = buttons show "Coming soon".
const APP_STORE_URL = '';

// Language: zh-Hant for Chinese browsers, English for everyone else, the reader's choice remembered.
// Loaded in <head> so the page never flashes both languages.
const lang = (() => {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  return saved || (/^zh/i.test(navigator.language) ? 'zh' : 'en');
})();
document.documentElement.className = 'l-' + lang;
document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-lang-toggle]').forEach((b) => b.addEventListener('click', () => {
    const next = document.documentElement.className === 'l-zh' ? 'en' : 'zh';
    try { localStorage.setItem('lang', next); } catch (e) {}
    document.documentElement.className = 'l-' + next;
    document.documentElement.lang = next === 'zh' ? 'zh-Hant' : 'en';
  }));

  document.querySelectorAll('[data-appstore]').forEach((a) => {
    if (APP_STORE_URL) {
      a.href = APP_STORE_URL;
    } else {
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      a.innerHTML = a.dataset.short !== undefined
        ? '<span class="zh">即將上架</span><span class="en">Soon</span>'
        : '<span class="zh">即將登上 App Store</span><span class="en">Coming soon to the App Store</span>';
    }
  });
});
