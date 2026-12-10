(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover)').matches;
  let lang = 'ru', typedOnce = false;
  // Apple devices use ⌘ for app shortcuts, everything else uses Ctrl.
  const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent);
  const PALETTE_SHORTCUT_LABEL = isApple ? '⌘K' : 'Ctrl+K';

  /** Initial language: ?lang= → saved → browser. */
  function initialLang() {
    const q = new URLSearchParams(location.search).get('lang');
    const pick = q || localStorage.getItem('lang') || (navigator.language || 'ru').slice(0, 2);
    return pick === 'en' ? 'en' : 'ru';
  }

  /** Splits "a, b (c, d), e" on top-level commas only. */
  function splitTop(s) {
    const out = []; let depth = 0, cur = '';
    for (const ch of s) {
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function typeText(node, text) {
    node.classList.remove('done');
    if (reduced || typedOnce) { node.textContent = text; node.classList.add('done'); return; }
    typedOnce = true; node.textContent = '';
    let i = 0;
    const t = setInterval(() => { node.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(t); setTimeout(() => node.classList.add('done'), 1400); } }, 38);
  }

  function render() {
    const d = CV[lang];
    document.documentElement.lang = lang;
    document.title = `${d.name} — ${d.role}`;
    $('#name').innerHTML = d.name.split(' ').map((w, i) => `<span class="w"><span class="wi" style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    $('#brand').textContent = d.name;
    typeText($('#role'), d.role);
    $('#tagline').textContent = d.tagline;
    $('#about-line').innerHTML = d.about.split(' ').map(w => `<span class="wd">${esc(w)}</span>`).join(' ');
    $('#meta').textContent = d.meta;
    $('#hint').textContent = d.ui.hint.replace('{shortcut}', PALETTE_SHORTCUT_LABEL);
    $('#year').textContent = new Date().getFullYear();
    $('#cta-tg').href = CV.links.telegram; $('#cta-li').href = CV.links.linkedin; $('#cta-gh').href = CV.links.github;
    $('#cmdk-input').placeholder = d.ui.cmdPlaceholder;
    $('#cmdk-input').setAttribute('aria-label', d.ui.cmdPlaceholder);
    $$('[data-i]').forEach(n => { n.textContent = d.ui[n.dataset.i]; });
    $$('.lang button[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));

    const impact = $('#impact-list'); impact.replaceChildren(); impact.className = 'group';
    d.impact.forEach(([big, text, src]) => impact.append(el('div', 'c stat reveal', `<span class="n">${esc(big).replace(/\d+/g, m => `<span class="num" data-v="${m}">${m}</span>`)}</span><p>${esc(text)}</p><span class="src">${esc(src)}</span>`)));

    const exp = $('#exp-list'); exp.replaceChildren(); exp.className = 'group';
    d.experience.forEach((e, i) => {
      let k = 0;
      const open0 = i === 0 && !matchMedia('(max-width:980px)').matches;
      const bullets = list => `<ul>${list.map(([b, t]) => `<li style="--k:${k++}"><b>${esc(b)}</b> ${esc(t)}</li>`).join('')}</ul>`;
      const body = e.projects ? e.projects.map(p => `<div class="proj"><b>${esc(p.name)}</b> <span>— ${esc(p.desc)}</span></div>${bullets(p.bullets)}`).join('') : bullets(e.bullets);
      const node = el('div', 'c xcard reveal' + (open0 ? ' open' : ''),
        `<button class="xhead" aria-expanded="${open0}"><span class="co">${esc(e.company)} <em>· ${esc(e.place)}</em></span><span class="pd">${esc(e.period)}</span><span class="rl">${esc(e.role)} · ${esc(e.domain)}</span><span class="chev" aria-hidden="true">▾</span></button>
         <div class="xbody"><div><div class="xin"><div class="tags">${e.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>${body}</div></div></div>`);
      node.querySelector('button').addEventListener('click', ev => { const o = node.classList.toggle('open'); ev.currentTarget.setAttribute('aria-expanded', o); });
      exp.append(node);
    });

    const sk = $('#skills-list'); sk.replaceChildren(); sk.className = 'group';
    d.skills.forEach(([k, v]) => sk.append(el('div', 'c skill reveal', `<h3>${esc(k)}</h3><div class="pills">${splitTop(v).map(x => `<span>${esc(x)}</span>`).join('')}</div>`)));

    const edu = $('#edu-list'); edu.replaceChildren(); edu.className = 'group';
    d.education.forEach(([k, v]) => edu.append(el('div', 'c skill reveal', `<h3>${esc(k)}</h3><p class="txt">${esc(v)}</p>`)));
    edu.append(el('div', 'c skill reveal', `<h3>${lang === 'ru' ? 'Языки' : 'Languages'}</h3><div class="pills">${d.languages.map(([k, v]) => `<span>${esc(k)} · ${esc(v)}</span>`).join('')}</div>`));
    edu.append(el('div', 'c skill reveal', `<h3>${lang === 'ru' ? 'Сертификаты' : 'Certificates'}</h3><div class="pills">${d.certs.split(' · ').map(x => `<span>${esc(x)}</span>`).join('')}</div>`));

    const links = $('#links-list'); links.replaceChildren(); links.className = 'links group';
    [['Telegram', '@begzhan_maxamatxanov', CV.links.telegram], ['LinkedIn', 'in/begzhan-maxamatxanov', CV.links.linkedin], ['GitHub', 'BegzhanMaxamatxanov', CV.links.github]].forEach(([k, t, u]) => {
      const a = el('a', 'c reveal', `<span><b>${k}</b><small>${t}</small></span><span class="ar">↗</span>`);
      a.href = u; a.target = '_blank'; a.rel = 'noopener'; links.append(a);
    });
    $$('.block').forEach(b => b.classList.add('reveal'));
    $$('.group').forEach(g => $$('.reveal', g).forEach((n, i) => n.style.setProperty('--d', `${i * 90}ms`)));
    observeReveal(); bindSpotlight(); if (typeof update === 'function') requestAnimationFrame(update);
  }

  // ---- reveal + count-up
  let io;
  function countUp(card) {
    $$('.num', card).forEach(n => {
      const v = +n.dataset.v; if (reduced) return;
      const t0 = performance.now(), dur = 1300;
      const step = now => { const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4); n.textContent = Math.round(v * e); if (p < 1) requestAnimationFrame(step); else n.textContent = n.dataset.v; };
      n.textContent = '0'; requestAnimationFrame(step);
    });
  }
  function observeReveal() {
    io = io || new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.classList.contains('stat')) countUp(e.target);
    }), { threshold: .12 });
    $$('.reveal:not(.in)').forEach(n => io.observe(n));
  }

  /** Cursor-follow highlight on rows. */
  function bindSpotlight() {
    $$('.c').forEach(c => {
      if (c.dataset.sp) return; c.dataset.sp = '1';
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`); });
    });
  }

  function setLang(l) { lang = l; localStorage.setItem('lang', l); render(); }

  // ---- clock (Tashkent)
  const tick = () => { $('#clock').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); };

  // ---- theme
  const setTheme = t => { document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); };
  setTheme(localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  const toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  $$('.theme-btn').forEach(b => b.addEventListener('click', toggleTheme));
  $$('.lang button[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---- scrollspy + progress + tab bar
  const secs = ['about', 'impact', 'work', 'stack', 'education', 'elsewhere'];
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.snav a').forEach(a => a.classList.toggle('on', a.dataset.sec === e.target.id)); }), { rootMargin: '-35% 0px -60% 0px' });
  secs.forEach(id => { const n = document.getElementById(id); if (n) spy.observe(n); });
  const bar = $('#progress');
  const clamp01 = v => Math.max(0, Math.min(1, v));
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = document.documentElement;
    bar.style.transform = `scaleX(${clamp01(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1))})`;
    const vh = innerHeight;
    // words of the "about" paragraph light up as it scrolls through the viewport
    const ab = $('#about-line'), r = ab.getBoundingClientRect();
    const p = clamp01((vh * .85 - r.top) / (vh * .5 + r.height * .6));
    const words = $$('.wd', ab), n = Math.ceil(p * words.length);
    words.forEach((w, i) => w.classList.toggle('lit', i < n));
    // experience line fills; dots light up when passed
    const ex = $('#exp-list'), er = ex.getBoundingClientRect();
    ex.style.setProperty('--p', clamp01((vh * .6 - er.top) / er.height).toFixed(3));
    $$('.xcard', ex).forEach(c => c.classList.toggle('passed', c.getBoundingClientRect().top < vh * .6));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); update();

  // ---- cursor aura + magnetic buttons
  if (canHover && !reduced) {
    const aura = $('#aura'); let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty;
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
    (function loop() { x += (tx - x) * .08; y += (ty - y) * .08; aura.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('pointermove', e => {
      const b = e.target.closest && e.target.closest('.btn'); if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--tx', `${(e.clientX - r.left - r.width / 2) * .12}px`); b.style.setProperty('--ty', `${(e.clientY - r.top - r.height / 2) * .2}px`);
    });
    document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn'); if (b) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); } });
  }

  // ---- PDF preview
  const PDF = l => `pdf/Begzhan_Maxamatxanov_CV_${l.toUpperCase()}.pdf`;
  const pv = $('#pv'), pvFrame = $('#pv-frame');
  function showPdf(l) {
    const url = PDF(l);
    pvFrame.src = `${url}#view=FitH`; $('#pv-open').href = url; $('#pv-dl').href = url;
    $$('[data-pv]', pv).forEach(b => b.classList.toggle('on', b.dataset.pv === l));
  }
  function openPdf(l = lang) { pv.classList.remove('hidden'); showPdf(l); document.body.style.overflow = 'hidden'; $('#pv-close').focus(); }
  function closePdf() { pv.classList.add('hidden'); pvFrame.src = 'about:blank'; document.body.style.overflow = ''; }
  $('#pdf-btn').addEventListener('click', () => openPdf());
  $('#pv-close').addEventListener('click', closePdf);
  pv.addEventListener('click', e => { if (e.target === pv) closePdf(); });
  $$('[data-pv]', pv).forEach(b => b.addEventListener('click', () => showPdf(b.dataset.pv)));

  // ---- command palette
  const cmdk = $('#cmdk'), input = $('#cmdk-input'), listEl = $('#cmdk-list');
  let items = [], sel = 0, focusBeforeOpen = null;
  const commands = () => {
    const u = CV[lang].ui, go = id => () => document.getElementById(id).scrollIntoView({ behavior: 'smooth' }), open = url => () => window.open(url, '_blank', 'noopener');
    return [
      [u.about, '#', go('about')], [u.impact, '#', go('impact')], [u.experience, '#', go('work')], [u.skills, '#', go('stack')], [u.education, '#', go('education')],
      ['Русский', 'lang', () => setLang('ru')], ['English', 'lang', () => setLang('en')], [u.theme, 'theme', toggleTheme],
      ['PDF · RU', '→', () => openPdf('ru')], ['PDF · EN', '→', () => openPdf('en')],
      ['Telegram', '↗', open(CV.links.telegram)], ['LinkedIn', '↗', open(CV.links.linkedin)], ['GitHub', '↗', open(CV.links.github)],
    ];
  };
  function drawCmd() {
    const q = input.value.trim().toLowerCase();
    items = commands().filter(c => c[0].toLowerCase().includes(q)); sel = Math.min(sel, Math.max(items.length - 1, 0));
    listEl.replaceChildren(...items.map((c, i) => {
      const li = el('li', i === sel ? 'sel' : '', `<span>${esc(c[0])}</span><small>${esc(c[1])}</small>`);
      li.id = `cmdk-opt-${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', i === sel);
      li.addEventListener('click', () => run(i)); return li;
    }));
    // Screen readers announce the highlighted option while focus stays in the input.
    if (items.length) input.setAttribute('aria-activedescendant', `cmdk-opt-${sel}`); else input.removeAttribute('aria-activedescendant');
  }
  function run(i) { const c = items[i]; if (c) { closeCmd(); c[2](); } }
  function openCmd() { focusBeforeOpen = document.activeElement; cmdk.classList.remove('hidden'); input.value = ''; sel = 0; drawCmd(); input.focus(); }
  function closeCmd() {
    if (cmdk.classList.contains('hidden')) return;
    cmdk.classList.add('hidden');
    focusBeforeOpen?.focus?.(); focusBeforeOpen = null;
  }
  $('#cmdk-btn').textContent = PALETTE_SHORTCUT_LABEL;
  $('#cmdk-btn').setAttribute('aria-keyshortcuts', isApple ? 'Meta+K' : 'Control+K');
  $('#cmdk-btn').addEventListener('click', openCmd);
  cmdk.addEventListener('click', e => { if (e.target === cmdk) closeCmd(); });
  input.addEventListener('input', () => { sel = 0; drawCmd(); });
  document.addEventListener('keydown', e => {
    const paletteModifier = isApple ? e.metaKey : e.ctrlKey;
    if (paletteModifier && !e.altKey && !e.shiftKey && e.code === 'KeyK') { e.preventDefault(); cmdk.classList.contains('hidden') ? openCmd() : closeCmd(); return; }
    if (e.key === 'Escape') { if (!pv.classList.contains('hidden')) closePdf(); else closeCmd(); return; }
    if (cmdk.classList.contains('hidden')) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % items.length; drawCmd(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; drawCmd(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
  });

  lang = initialLang(); render(); tick(); setInterval(tick, 15000);
  if (location.hash === '#pdf') openPdf();
})();
