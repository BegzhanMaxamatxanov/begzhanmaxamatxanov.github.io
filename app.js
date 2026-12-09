(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let lang = 'ru';

  /** Picks the initial language: ?lang= → saved → browser. */
  function initialLang() {
    const q = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('lang');
    const pick = q || saved || (navigator.language || 'ru').slice(0, 2);
    return pick === 'en' ? 'en' : 'ru';
  }

  function render() {
    const d = CV[lang];
    document.documentElement.lang = lang;
    document.title = `${d.name} — ${d.role}`;
    $('#name').textContent = d.name;
    $('#brand').textContent = d.name;
    $('#role').textContent = d.role;
    $('#tagline').textContent = d.tagline;
    $('#about-line').textContent = d.about;
    $('#meta').textContent = d.meta;
    $('#hint').textContent = d.ui.hint;
    $('#year').textContent = new Date().getFullYear();
    $('#cta-tg').href = CV.links.telegram;
    $('#cta-li').href = CV.links.linkedin;
    $('#cmdk-input').placeholder = d.ui.cmdPlaceholder;
    document.querySelectorAll('[data-i]').forEach(n => { n.textContent = d.ui[n.dataset.i]; });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));

    const impact = $('#impact-list'); impact.replaceChildren();
    d.impact.forEach(([big, text, src]) => impact.append(el('div', 'stat', `<div class="big">${esc(big)}</div><p>${esc(text)}</p><div class="src">${esc(src)}</div>`)));

    const exp = $('#exp-list'); exp.replaceChildren();
    d.experience.forEach((e, i) => {
      const bullets = list => `<ul>${list.map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('')}</ul>`;
      const body = e.projects ? e.projects.map(p => `<div class="proj"><b>${esc(p.name)}</b> <span>— ${esc(p.desc)}</span></div>${bullets(p.bullets)}`).join('') : bullets(e.bullets);
      const node = el('div', 'xcard' + (i === 0 ? ' open' : ''),
        `<button class="xhead" aria-expanded="${i === 0}"><span class="co">${esc(e.company)} <span style="color:var(--dim);font-weight:500">· ${esc(e.place)}</span></span><span class="pd">${esc(e.period)}</span><span class="rl">${esc(e.role)} · ${esc(e.domain)}</span><span class="chev" aria-hidden="true">▾</span></button>
         <div class="xbody"><div><div class="xin"><div class="tags">${e.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>${body}</div></div></div>`);
      node.querySelector('button').addEventListener('click', ev => { const o = node.classList.toggle('open'); ev.currentTarget.setAttribute('aria-expanded', o); });
      exp.append(node);
    });

    const sk = $('#skills-list'); sk.replaceChildren();
    d.skills.forEach(([k, v]) => sk.append(el('div', 'skill', `<h3>${esc(k)}</h3><div class="pills">${splitTop(v).map(x => `<span>${esc(x)}</span>`).join('')}</div>`)));

    const edu = $('#edu-list'); edu.replaceChildren();
    d.education.forEach(([k, v]) => edu.append(el('div', 'skill', `<h3>${esc(k)}</h3><p class="txt">${esc(v)}</p>`)));
    edu.append(el('div', 'skill', `<h3>${lang === 'ru' ? 'Языки' : 'Languages'}</h3><div class="pills">${d.languages.map(([k, v]) => `<span>${esc(k)} · ${esc(v)}</span>`).join('')}</div>`));
    edu.append(el('div', 'skill wide', `<h3>${lang === 'ru' ? 'Сертификаты' : 'Certificates'}</h3><div class="pills">${d.certs.split(' · ').map(x => `<span>${esc(x)}</span>`).join('')}</div>`));

    const links = $('#links-list'); links.replaceChildren();
    [['Telegram', '@begzhan_maxamatxanov', CV.links.telegram], ['LinkedIn', 'in/begzhan-maxamatxanov', CV.links.linkedin], ['GitHub', 'BegzhanMaxamatxanov', CV.links.github]]
      .forEach(([k, t, u]) => {
        const a = el('a', 'link', `<span><b>${k}</b><small>${t}</small></span><span class="ar">↗</span>`);
        a.href = u; a.target = '_blank'; a.rel = 'noopener';
        links.append(a);
      });
    observeReveal();
    bindSpotlight();
  }

  /** Splits "a, b (c, d), e" on top-level commas only. */
  function splitTop(s) {
    const out = []; let depth = 0, cur = '';
    for (const ch of s) {
      if (ch === '(') depth++; if (ch === ')') depth--;
      if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  let io;
  function observeReveal() {
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
    document.querySelectorAll('.reveal:not(.in)').forEach(n => io.observe(n));
  }

  /** Cursor-follow highlight on cards (sets --mx/--my). */
  function bindSpotlight() {
    document.querySelectorAll('.stat,.skill,.xcard,.link').forEach(c => {
      if (c.dataset.sp) return; c.dataset.sp = '1';
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`); });
    });
  }

  function setLang(l) { lang = l; localStorage.setItem('lang', l); render(); }

  // Clock (Tashkent)
  function tick() {
    $('#clock').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  }

  // Theme
  function setTheme(t) { document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); }
  const savedTheme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  setTheme(savedTheme);

  $('#theme-btn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  // PDF menu
  // PDF preview modal
  const PDF = l => `pdf/Begzhan_Maxamatxanov_CV_${l.toUpperCase()}.pdf`;
  const pv = $('#pv'), pvFrame = $('#pv-frame');
  function showPdf(l) {
    const url = PDF(l);
    pvFrame.src = `${url}#view=FitH`;
    $('#pv-open').href = url; $('#pv-dl').href = url;
    pv.querySelectorAll('[data-pv]').forEach(b => b.classList.toggle('on', b.dataset.pv === l));
  }
  function openPdf(l = lang) { pv.classList.remove('hidden'); showPdf(l); document.body.style.overflow = 'hidden'; $('#pv-close').focus(); }
  function closePdf() { pv.classList.add('hidden'); pvFrame.src = 'about:blank'; document.body.style.overflow = ''; }
  $('#pdf-btn').addEventListener('click', () => openPdf());
  $('#pv-close').addEventListener('click', closePdf);
  pv.addEventListener('click', e => { if (e.target === pv) closePdf(); });
  pv.querySelectorAll('[data-pv]').forEach(b => b.addEventListener('click', () => showPdf(b.dataset.pv)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pv.classList.contains('hidden')) closePdf(); });
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // Command palette
  const cmdk = $('#cmdk'), input = $('#cmdk-input'), listEl = $('#cmdk-list');
  let items = [], sel = 0;
  const commands = () => {
    const u = CV[lang].ui;
    const go = id => () => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    const open = url => () => window.open(url, '_blank', 'noopener');
    return [
      [u.impact, '#', go('impact')], [u.experience, '#', go('work')], [u.skills, '#', go('stack')], [u.education, '#', go('education')],
      ['Русский', 'lang', () => setLang('ru')], ['English', 'lang', () => setLang('en')], [u.theme, 'theme', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')],
      ['PDF · RU', '→', () => openPdf('ru')], ['PDF · EN', '→', () => openPdf('en')],
      ['Telegram', '↗', open(CV.links.telegram)], ['LinkedIn', '↗', open(CV.links.linkedin)], ['GitHub', '↗', open(CV.links.github)],
    ];
  };
  function drawCmd() {
    const q = input.value.trim().toLowerCase();
    items = commands().filter(c => c[0].toLowerCase().includes(q)); sel = Math.min(sel, Math.max(items.length - 1, 0));
    listEl.replaceChildren(...items.map((c, i) => { const li = el('li', i === sel ? 'sel' : '', `<span>${esc(c[0])}</span><small>${esc(c[1])}</small>`); li.addEventListener('click', () => run(i)); return li; }));
  }
  function run(i) { const c = items[i]; if (c) { closeCmd(); c[2](); } }
  function openCmd() { cmdk.classList.remove('hidden'); input.value = ''; sel = 0; drawCmd(); input.focus(); }
  function closeCmd() { cmdk.classList.add('hidden'); }
  $('#cmdk-btn').addEventListener('click', openCmd);
  cmdk.addEventListener('click', e => { if (e.target === cmdk) closeCmd(); });
  input.addEventListener('input', () => { sel = 0; drawCmd(); });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmdk.classList.contains('hidden') ? openCmd() : closeCmd(); return; }
    if (cmdk.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeCmd();
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % items.length; drawCmd(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; drawCmd(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
  });

  // Ambient point-cloud background
  (function bg() {
    const cv = $('#bg'), ctx = cv.getContext('2d');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w, h, pts;
    const init = () => { const r = devicePixelRatio || 1; w = cv.width = innerWidth * r; h = cv.height = innerHeight * r; const n = Math.min(110, Math.floor(innerWidth / 12)); pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25 * r, vy: (Math.random() - .5) * .25 * r })); };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.dataset.theme === 'light';
      const rgb = light ? '59,91,219' : '124,156,255', r = devicePixelRatio || 1, max = 130 * r;
      for (const p of pts) { p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h; ctx.fillStyle = `rgba(${rgb},.5)`; ctx.fillRect(p.x, p.y, 1.6 * r, 1.6 * r); }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, dd = Math.hypot(dx, dy); if (dd < max) { ctx.strokeStyle = `rgba(${rgb},${.14 * (1 - dd / max)})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); } }
      requestAnimationFrame(draw);
    };
    addEventListener('resize', init); init(); draw();
  })();

  lang = initialLang(); render(); tick();
  if (location.hash === '#pdf') openPdf(); setInterval(tick, 15000);
})();
