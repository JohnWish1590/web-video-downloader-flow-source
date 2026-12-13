(function () {
  var STORAGE_KEY = 'wvdf_site_lang';
  var header = document.getElementById('siteHeader');
  var radioEn = document.getElementById('langEn');
  var radioZh = document.getElementById('langZh');

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var queryLang = (params.get('lang') || '').toLowerCase();
    if (queryLang === 'zh' || queryLang === 'zh-cn') return 'zh';
    if (queryLang === 'en') return 'en';
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    return 'en';
  }

  function applyLang(lang, persist) {
    var resolved = lang === 'zh' ? 'zh' : 'en';
    document.documentElement.setAttribute('data-lang', resolved);
    document.documentElement.setAttribute('lang', resolved === 'zh' ? 'zh-CN' : 'en');
    if (radioEn) radioEn.checked = resolved === 'en';
    if (radioZh) radioZh.checked = resolved === 'zh';

    var pageTitle = document.body.getAttribute(resolved === 'zh' ? 'data-title-zh' : 'data-title-en');
    if (pageTitle) document.title = pageTitle;

    var gifImg = document.getElementById('flowGif');
    if (gifImg) {
      var nextSrc = resolved === 'zh' ? gifImg.getAttribute('data-src-zh') : gifImg.getAttribute('data-src-en');
      var nextAlt = resolved === 'zh' ? gifImg.getAttribute('data-alt-zh') : gifImg.getAttribute('data-alt-en');
      if (nextSrc && gifImg.getAttribute('src') !== nextSrc) {
        gifImg.setAttribute('src', nextSrc);
      }
      if (nextAlt) {
        gifImg.setAttribute('alt', nextAlt);
      }
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, resolved);
      } catch (e) {}
    }
  }

  if (radioEn) {
    radioEn.addEventListener('change', function () {
      if (radioEn.checked) applyLang('en', true);
    });
  }
  if (radioZh) {
    radioZh.addEventListener('change', function () {
      if (radioZh.checked) applyLang('zh', true);
    });
  }

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }

  var demoVideo = document.getElementById('heroDemoVideo');
  var demoSoundBtn = document.getElementById('demoSoundBtn');
  function syncSoundButton() {
    if (!demoVideo || !demoSoundBtn) return;
    var soundOn = !demoVideo.muted && demoVideo.volume > 0;
    demoSoundBtn.setAttribute('aria-pressed', String(soundOn));
    var enSpan = demoSoundBtn.querySelector('[data-i18n="en"]');
    var zhSpan = demoSoundBtn.querySelector('[data-i18n="zh"]');
    if (enSpan) enSpan.textContent = soundOn ? 'Sound on' : 'Sound off';
    if (zhSpan) zhSpan.textContent = soundOn ? '声音已开' : '开启声音';
  }
  if (demoVideo && demoSoundBtn) {
    demoSoundBtn.addEventListener('click', function () {
      demoVideo.muted = !demoVideo.muted;
      if (!demoVideo.muted && demoVideo.volume === 0) demoVideo.volume = 0.8;
      if (demoVideo.paused) {
        demoVideo.play().catch(function () {});
      }
      syncSoundButton();
    });
    demoVideo.addEventListener('volumechange', syncSoundButton);
    syncSoundButton();
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();
  applyLang(detectInitialLang(), false);
})();
