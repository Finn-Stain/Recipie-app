// Utility helpers (no external libraries)

function uid(prefix = 'r'){
  return `${prefix}_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
}

function clampNum(n, min, max){
  n = Number(n);
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function readJSON(key, fallback){
  try{
    const raw = localStorage.getItem(key);
    if(!raw) return fallback;
    return JSON.parse(raw);
  }catch{ return fallback; }
}

function writeJSON(key, value){
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHtml(str){
  return String(str)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'",'&#039;');
}

function minutesLabel(min){
  const m = Number(min) || 0;
  if(m < 60) return `${m}m`;
  const h = Math.floor(m/60);
  const r = m%60;
  return r ? `${h}h ${r}m` : `${h}h`;
}

function normalise(str){
  return String(str || '').toLowerCase().trim();
}

function makeSvgDataUri(title){
  // Simple local image placeholder that still looks nice.
  const t = String(title || 'Recipe').slice(0, 38);
  const bg1 = '#2f7b5a';
  const bg2 = '#f28c28';
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${bg1}"/>
        <stop offset="1" stop-color="${bg2}"/>
      </linearGradient>
      <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity="0.25"/>
      </filter>
    </defs>
    <rect width="800" height="520" fill="url(#g)"/>
    <rect x="36" y="36" width="728" height="448" rx="30" fill="#ffffff" opacity="0.18"/>
    <g filter="url(#s)">
      <rect x="64" y="84" width="672" height="352" rx="26" fill="#ffffff" opacity="0.92"/>
    </g>
    <text x="400" y="255" text-anchor="middle" font-family="Georgia,serif" font-size="44" fill="#0f2b1f">${escapeHtml(t)}</text>
    <text x="400" y="308" text-anchor="middle" font-family="system-ui,Segoe UI,Arial" font-size="18" fill="#1f5a41">Recipe Manager</text>
  </svg>`;
  const encoded = encodeURIComponent(svg)
    .replaceAll('%0A','')
    .replaceAll('%20',' ');
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

function toast(msg){
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(()=> el.remove(), 200);
  }, 1600);
}
