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

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();
  applyLang(detectInitialLang(), false);
})();
