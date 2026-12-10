// Builds og.png (1200×630 link preview for Telegram, LinkedIn etc.) from data.js via headless Chrome. Usage: node build-og.js
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const CV = require('./data.js');
const CHROME = process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  : '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTH = 1200, HEIGHT = 630;
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// Colours match the dark theme in styles.css (:root).
const css = `*{box-sizing:border-box}html,body{margin:0;width:${WIDTH}px;height:${HEIGHT}px;overflow:hidden}
body{background:#0f1117;color:#aab1bd;font-family:Onest,system-ui,sans-serif;padding:72px 80px;display:flex;flex-direction:column;position:relative}
body::before{content:"";position:absolute;right:-220px;top:-260px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(94,234,212,.16),transparent 62%)}
.role{color:#5eead4;font-weight:600;font-size:30px;margin:0 0 14px}
h1{color:#e6e8ec;font-weight:700;font-size:76px;line-height:1.04;letter-spacing:-.035em;margin:0}
.lead{font-size:26px;line-height:1.45;max-width:30em;margin:26px 0 0}
.stats{margin-top:auto;display:flex;gap:28px}
.stat{flex:1;border-top:1px solid rgba(255,255,255,.12);padding-top:22px}
.n{display:block;color:#5eead4;font-weight:700;font-size:38px;letter-spacing:-.02em;white-space:nowrap}
.src{display:block;margin-top:8px;font:500 19px "IBM Plex Mono",monospace;color:#6b7280}
.url{position:absolute;right:80px;top:80px;font:500 20px "IBM Plex Mono",monospace;color:#6b7280}`;

function page() {
  const d = CV.en;
  const stats = d.impact.map(([big, , src]) => `<div class="stat"><span class="n">${esc(big)}</span><span class="src">${esc(src)}</span></div>`).join('');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<span class="url">&gt;_ begzhanmaxamatxanov.github.io</span>
<p class="role">${esc(d.role)}</p><h1>${esc(d.name).replace(' ', '<br>')}</h1>
<p class="lead">${esc(d.tagline.split('. ')[0])}.</p>
<div class="stats">${stats}</div>
</body></html>`;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cvog-'));
const html = path.join(tmp, 'og.html'); fs.writeFileSync(html, page());
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${WIDTH},${HEIGHT}`, '--virtual-time-budget=8000',
  `--user-data-dir=${path.join(tmp, 'profile')}`, `--screenshot=${path.resolve('og.png')}`, `file:///${html.replace(/\\/g, '/')}`], { stdio: 'ignore' });
fs.rmSync(tmp, { recursive: true, force: true });
console.log('done');
