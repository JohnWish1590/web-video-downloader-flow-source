(() => {
  const menu = document.querySelector('select');
  const options = Array.from(menu.options);
  const fromCode = raw => {
    const code = String(raw || '').toLowerCase().replaceAll('_','-');
    if (/^zh/.test(code)) return /tw|hant|hk|mo/.test(code) ? 'zh-TW' : 'zh-CN';
    return options.find(o => o.lang.split('-')[0] === code.split('-')[0])?.lang;
  };
  const here = new URL(location.href);
  const requested = fromCode(here.searchParams.get('lang'));
  let selected;
  try { selected = fromCode(localStorage.getItem('wvdf_site_lang_v2')); } catch {}
  const home = here.pathname.endsWith('/') || here.pathname.endsWith('/index.html');
  const target = requested || (home && !here.searchParams.has('lang') &&
    (selected || (navigator.languages || []).map(fromCode).find(Boolean)));
  function go(file, replace) {
    const next = new URL(file, location.href);
    next.search = here.search;
    next.searchParams.delete('lang');
    if (file === 'index.html') next.searchParams.set('lang','en');
    next.hash = here.hash;
    if (/^#(guides|features)/.test(next.hash)) next.hash = 'guides';
    if (/^#upgrade/.test(next.hash)) next.hash = 'upgrade';
    if (replace) location.replace(next.href); else location.assign(next.href);
  }
  const dest = options.find(o => o.lang === target);
  if (dest && !dest.selected) { go(dest.value,true); return; }
  menu.addEventListener('change', () => {
    try { localStorage.setItem('wvdf_site_lang_v2', menu.selectedOptions[0].lang); } catch {}
    go(menu.value, false);
  });
  const demo = document.querySelector('.example');
  if (!demo) return;
  const stage = demo.querySelector('.stage');
  const tabs = demo.querySelectorAll('.tabs button');
  const replay = demo.querySelector('.file button');
  let photo = stage.classList.contains('photo');
  let step = 0;
  function show() {
    tabs.forEach((t,i) => t.setAttribute('aria-pressed', String(Boolean(i) === photo)));
    const saved = step === (photo ? 1 : 2);
    stage.classList.toggle('photo',photo);
    stage.classList.toggle('saved',saved);
    stage.querySelector('b').textContent = saved ? '✓ ' + (photo ? 'ZIP' : 'MP4') :
      photo ? stage.dataset.photos : step ? '1920 × 1080' : stage.dataset.video;
    demo.querySelector('output').textContent = saved ? (photo ? '✓ 4 → Photos.zip' : '✓ Earth.mp4') :
      photo ? '4 × JPG' : step ? 'MP4 · 1080p' : 'MP4';
    replay.hidden = !step;
    demo.querySelector('.credit').hidden = photo;
  }
  tabs.forEach((t,i)=>t.onclick=()=>{photo=Boolean(i);step=0;show();});
  stage.onclick=()=>{step=(step+1)%(photo ? 2 : 3);show();};
  replay.onclick=()=>{step=0;show();stage.focus();};
  show();
})();
