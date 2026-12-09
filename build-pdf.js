// Builds compact one/two-page PDFs from data.js via headless Chrome. Usage: node build-pdf.js
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const CV = require('./data.js');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const css = `@page{size:A4;margin:12mm 14mm}*{box-sizing:border-box}body{font:9pt/1.4 Onest,-apple-system,"Helvetica Neue",Arial,sans-serif;color:#111;margin:0}
h1{font-size:19pt;margin:0}.role{color:#1f3a8a;font-weight:600;font-size:10.5pt;margin:2px 0 3px}.contact{font-size:8.3pt;color:#444;margin-bottom:6px}.contact a{color:#1f3a8a;text-decoration:none}
h2{font-size:8.5pt;letter-spacing:.12em;text-transform:uppercase;color:#1f3a8a;border-top:1px solid #1f3a8a;border-bottom:1px solid #c9d1ea;padding:2px 0;margin:9px 0 5px}
.sum{margin:0}.job{margin-top:6px;break-inside:avoid-page}.hd{display:flex;justify-content:space-between;font-weight:700}.hd span:last-child{font-weight:400;color:#444}
.sub{color:#555;font-size:8.3pt}h1,h2,.hd{font-feature-settings:'kern'}.stack{color:#555;font:7.6pt/1.4 'IBM Plex Mono',monospace;margin:2px 0 3px}.proj{margin:4px 0 1px}.proj span{color:#555}
ul{margin:1px 0 2px;padding-left:14px}li{margin:1px 0}.two{display:flex;gap:18px}.two>div{flex:1}.cert{margin-top:3px}`;
function page(lang) {
  const d = CV[lang], u = d.ui;
  const bl = l => `<ul>${l.map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('')}</ul>`;
  const jobs = d.experience.map(e => `<div class="job"><div class="hd"><span>${esc(e.company)}, ${esc(e.place)} — ${esc(e.role)}</span><span>${esc(e.period)}</span></div><div class="sub">${esc(e.domain)}</div><div class="stack">${esc(e.tags.join(' · '))}</div>` +
    (e.projects ? e.projects.map(p => `<div class="proj"><b>${esc(p.name)}</b> <span>— ${esc(p.desc)}</span></div>${bl(p.bullets)}`).join('') : bl(e.bullets)) + `</div>`).join('');
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(d.name)} CV</title><link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<h1>${esc(d.name)}</h1><div class="role">${esc(d.role)}</div>
<div class="contact">${esc(d.meta.split(' · ')[0])} · <a href="${CV.links.telegram}">Telegram @begzhan_maxamatxanov</a> · <a href="${CV.links.linkedin}">LinkedIn</a> · <a href="${CV.links.github}">GitHub</a></div>
<h2>${lang === 'ru' ? 'О себе' : 'Summary'}</h2><p class="sum">${esc(d.tagline)} ${esc(d.about)}</p>
<h2>${esc(u.impact)}</h2><ul>${d.impact.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join('')}</ul>
<h2>${lang === 'ru' ? 'Опыт работы' : 'Experience'}</h2>${jobs}
<h2>${lang === 'ru' ? 'Навыки' : 'Skills'}</h2>${d.skills.map(([k, v]) => `<div><b>${esc(k)}:</b> ${esc(v)}</div>`).join('')}
<div class="two"><div><h2>${esc(u.education)}</h2>${d.education.map(([k, v]) => `<div><b>${esc(k)}</b> — ${esc(v)}</div>`).join('')}<div class="cert">${esc(d.certs)}</div></div>
<div><h2>${lang === 'ru' ? 'Языки' : 'Languages'}</h2>${d.languages.map(([k, v]) => `<div><b>${esc(k)}</b> — ${esc(v)}</div>`).join('')}</div></div>
</body></html>`;
}
fs.mkdirSync('pdf', { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cvpdf-'));
for (const [lang, name] of [['ru', 'RU'], ['en', 'EN']]) {
  const f = path.join(tmp, `${lang}.html`); fs.writeFileSync(f, page(lang));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000', `--print-to-pdf=${path.resolve('pdf', `Begzhan_Maxamatxanov_CV_${name}.pdf`)}`, `file://${f}`], { stdio: 'ignore' });
}
console.log('done');
