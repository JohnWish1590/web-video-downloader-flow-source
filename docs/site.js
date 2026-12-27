(function () {
  var STORAGE_KEY = 'wvdf_site_lang_v2';
  var SUPPORTED = ['en', 'ja', 'ko', 'zh-CN', 'zh-TW'];
  var header = document.getElementById('siteHeader');
  var langSelect = document.getElementById('siteLangSelect');

  function mapLang(raw) {
    var v = String(raw || '').trim().toLowerCase().replace(/_/g, '-');
    if (!v) return '';
    if (v === 'zh-tw' || v === 'zh-hk' || v === 'zh-mo' || v.indexOf('hant') !== -1) return 'zh-TW';
    if (v === 'zh' || v.indexOf('zh-') === 0) return 'zh-CN';
    if (v === 'ja' || v.indexOf('ja-') === 0) return 'ja';
    if (v === 'ko' || v.indexOf('ko-') === 0) return 'ko';
    if (v === 'en' || v.indexOf('en-') === 0) return 'en';
    return '';
  }

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var fromQuery = mapLang(params.get('lang'));
    if (fromQuery) return fromQuery;
    try {
      var saved = mapLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}
    var navList = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    for (var i = 0; i < navList.length; i++) {
      var matched = mapLang(navList[i]);
      if (matched) return matched;
    }
    return 'en';
  }

  function applyLang(lang, persist) {
    var resolved = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.setAttribute('data-lang', resolved);
    document.documentElement.setAttribute('lang', resolved);
    if (langSelect) langSelect.value = resolved;

    var titleAttr = 'data-title-' + resolved.toLowerCase();
    var pageTitle = document.body.getAttribute(titleAttr) || document.body.getAttribute('data-title-en');
    if (pageTitle) document.title = pageTitle;
    var guideId = resolved.indexOf('zh') === 0 ? 'guides-zh' : 'features-' + resolved;
    document.querySelectorAll('a[href]').forEach(function (link) {
      var path = link.getAttribute('href');
      if (!/^[a-z0-9-]+\.html(?:[?#]|$)/.test(path)) return;
      var page = new URL(path, location.href);
      page.searchParams.set('lang', resolved);
      if (link.hasAttribute('data-guides')) page.hash = guideId;
      link.setAttribute('href', page.pathname.split('/').pop() + page.search + page.hash);
    });
    if (persist) {
      var url = new URL(location.href);
      url.searchParams.set('lang', resolved);
      if (/^#(features-|guides)/.test(url.hash)) url.hash = guideId;
      if (url.hash.indexOf('#upgrade-') === 0) url.hash = '';
      history.replaceState(null, '', url);
    }
    if (demoVideo && resolved.indexOf('zh') !== 0) demoVideo.pause();

    var gifImg = document.getElementById('flowGif');
    if (gifImg) {
      var isZh = resolved === 'zh-CN' || resolved === 'zh-TW';
      var nextSrc = isZh ? gifImg.getAttribute('data-src-zh') : gifImg.getAttribute('data-src-en');
      var nextAlt = isZh ? gifImg.getAttribute('data-alt-zh') : gifImg.getAttribute('data-alt-en');
      if (nextSrc && gifImg.getAttribute('src') !== nextSrc) gifImg.setAttribute('src', nextSrc);
      if (nextAlt) gifImg.setAttribute('alt', nextAlt);
    }

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, resolved); } catch (e) {}
    }
  }

  document.querySelectorAll('.try-area').forEach(function (area) {
    var example = area.querySelector('.example');
    var caption = area.querySelector('[aria-live]');
    var replay = area.querySelector('.try-again');
    function toggle(saved) {
      example.setAttribute('aria-pressed', String(saved));
      example.setAttribute('aria-label', saved ? example.dataset.repeat : example.dataset.start);
      caption.textContent = saved ? caption.dataset.success : caption.dataset.label;
      replay.hidden = !saved;
    }
    example.addEventListener('click', function () {
      toggle(example.getAttribute('aria-pressed') !== 'true');
    });
    replay.addEventListener('click', function () { toggle(false); example.focus(); });
  });

  if (langSelect) {
    for (var i = 0; i < langSelect.options.length; i++) {
      langSelect.options[i].lang = langSelect.options[i].value;
    }
    langSelect.addEventListener('change', function () {
      applyLang(langSelect.value, true);
    });
  }

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }

  var demoVideo = document.getElementById('heroDemoVideo');
  var demoSoundBtn = document.getElementById('demoSoundBtn');
  var SOUND_LABELS = {
    en: ['Sound off', 'Sound on'],
    ja: ['音声オフ', '音声オン'],
    ko: ['음소거', '소리 켜짐'],
    'zh-CN': ['开启声音', '声音已开'],
    'zh-TW': ['開啟聲音', '聲音已開'],
  };
  function syncSoundButton() {
    if (!demoVideo || !demoSoundBtn) return;
    var soundOn = !demoVideo.muted && demoVideo.volume > 0;
    demoSoundBtn.setAttribute('aria-pressed', String(soundOn));
    Object.keys(SOUND_LABELS).forEach(function (code) {
      var span = demoSoundBtn.querySelector('[data-i18n="' + code + '"]');
      if (span) span.textContent = SOUND_LABELS[code][soundOn ? 1 : 0];
    });
  }
  if (demoVideo && demoSoundBtn) {
    demoSoundBtn.addEventListener('click', function () {
      demoVideo.muted = !demoVideo.muted;
      if (!demoVideo.muted && demoVideo.volume === 0) demoVideo.volume = 0.8;
      if (demoVideo.paused) demoVideo.play().catch(function () {});
      syncSoundButton();
    });
    demoVideo.addEventListener('volumechange', syncSoundButton);
    syncSoundButton();
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();
  applyLang(detectInitialLang(), false);
})();
