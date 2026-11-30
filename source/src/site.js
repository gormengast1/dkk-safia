// Общие функции всех страниц справочника ДКК
const D = window.DKK || { people: {}, teams: {}, links: [], pages: {} };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) document.documentElement.classList.add('reduced');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Даты (Ташкент) ----------
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const SIGNS = [[119, 'capricorn', 'Козерог'], [218, 'aquarius', 'Водолей'], [320, 'pisces', 'Рыбы'], [419, 'aries', 'Овен'], [520, 'taurus', 'Телец'], [620, 'gemini', 'Близнецы'], [722, 'cancer', 'Рак'], [822, 'leo', 'Лев'], [922, 'virgo', 'Дева'], [1022, 'libra', 'Весы'], [1121, 'scorpio', 'Скорпион'], [1221, 'sagittarius', 'Стрелец'], [1231, 'capricorn', 'Козерог']];
const plural = (n, f) => (n % 100 >= 11 && n % 100 <= 14) ? f[2] : n % 10 === 1 ? f[0] : n % 10 >= 2 && n % 10 <= 4 ? f[1] : f[2];
function today() {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tashkent', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const g = t => Number(p.find(x => x.type === t).value);
  return { y: g('year'), m: g('month'), d: g('day'), h: g('hour') };
}
export function tashkentHour() { return today().h; }
function daysUntil(md) {
  const t = today(); const [m, d] = md.split('-').map(Number);
  const cur = Date.UTC(t.y, t.m - 1, t.d); let b = Date.UTC(t.y, m - 1, d); if (b < cur) b = Date.UTC(t.y + 1, m - 1, d);
  return Math.round((b - cur) / 864e5);
}
const countdown = md => { const n = daysUntil(md); return n === 0 ? 'Сегодня день рождения' : `через ${n} ${plural(n, ['день', 'дня', 'дней'])}`; };
function tenure(hire) {
  if (!hire) return null; const t = today(); const [y, m, d] = hire.split('-').map(Number);
  const total = Math.max(0, (t.y - y) * 12 + t.m - m - (d > 1 ? 1 : 0)); const a = Math.floor(total / 12), b = total % 12;
  return `${a} ${plural(a, ['год', 'года', 'лет'])} ${b} ${plural(b, ['месяц', 'месяца', 'месяцев'])}`;
}
const zodiac = md => { const [m, d] = md.split('-').map(Number); const s = SIGNS.find(([e]) => m * 100 + d <= e); return { id: s[1], name: s[2] }; };
const bdayText = md => { const [m, d] = md.split('-').map(Number); return `${d} ${MONTHS[m - 1]}`; };

function refreshDates() {
  $$('[data-birthday]').forEach(el => {
    const n = daysUntil(el.dataset.birthday); const cd = el.querySelector('.cd'); if (cd) cd.textContent = countdown(el.dataset.birthday);
    const card = el.closest('.person'); if (card) { card.classList.toggle('bday-today', n === 0); const b = card.querySelector('.badge'); if (b) b.hidden = n !== 0; }
  });
  $$('[data-hire-date]').forEach(el => { const s = el.querySelector('strong'); if (s) s.textContent = tenure(el.dataset.hireDate); });
}

// ---------- Навигация ----------
function initBar() {
  const bar = $('#bar'), menu = $('[data-menu]'), nav = $('#nav');
  menu?.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    if (document.body.classList.contains('home')) bar.classList.toggle('solid', y > 30);
    bar.classList.toggle('hide', y > 320 && y > last + 4 && !nav.classList.contains('open'));
    if (y < last - 4 || y < 320) bar.classList.remove('hide');
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

// ---------- Поиск ----------
function initSearch() {
  const box = $('#search'), input = $('#search-input'), list = $('#search-list');
  const idx = (window.DKK_SEARCH || []).map(x => ({ ...x, hay: norm(`${x.t} ${x.k} ${x.s || ''}`) }));
  let active = 0, results = [];
  function norm(s) { return s.toLowerCase().replace(/ё/g, 'е'); }
  let prevFocus = null;
  function open() { prevFocus = document.activeElement; box.classList.add('open'); input.value = ''; render(); setTimeout(() => input.focus(), 10); }
  function close() { if (!box.classList.contains('open')) return; box.classList.remove('open'); input.blur(); prevFocus?.focus?.({ preventScroll: true }); }
  function render() {
    const q = norm(input.value.trim()); const words = q.split(/\s+/).filter(Boolean);
    results = !words.length ? idx.filter(x => x.k === 'Раздел' || x.k === 'Команда').slice(0, 14)
      : idx.map(x => { let s = 0; for (const w of words) { const i = x.hay.indexOf(w); if (i < 0) return null; s += i === 0 ? 3 : norm(x.t).includes(w) ? 2 : 1; } return [s, x]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(a => a[1]).slice(0, 20);
    active = 0;
    list.innerHTML = results.length ? results.map((r, i) => {
      const href = r.p ? (D.pages[r.p] || '#') : r.u;
      const ic = r.img ? `<img src="${r.img}" alt="" loading="lazy">` : `<span class="ic">${esc(r.i || (r.k === 'Правило' ? '!' : r.x ? '↗' : '§'))}</span>`;
      return `<li role="option"><a href="${esc(href)}" ${r.x ? 'target="_blank" rel="noopener"' : ''} ${r.p ? `data-person="${r.p}"` : ''} class="${i === 0 ? 'active' : ''}">${ic}<span>${esc(r.t)}<small>${esc(r.k)}</small></span></a></li>`;
    }).join('') : `<li class="search-empty">Ничего не нашлось. Попробуй фамилию, «HALAL», «СанПиН» или «возвраты».</li>`;
  }
  input.addEventListener('input', render);
  input.addEventListener('keydown', e => {
    const a = $$('a', list); if (!a.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); a[active].classList.remove('active'); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a[active].classList.add('active'); a[active].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); a[active].click(); }
  });
  list.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; if (a.dataset.person) { e.preventDefault(); close(); openPerson(a.dataset.person); } else close(); });
  $$('[data-search-open]').forEach(b => b.addEventListener('click', open));
  box.addEventListener('click', e => { if (e.target === box) close(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if ((e.key === '/' || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
}

// ---------- Профиль сотрудника ----------
const drawer = () => $('#drawer');
let lastFocus = null;
function connections(id) {
  return D.links.filter(l => l.a === id || l.b === id).map(l => ({ id: l.a === id ? l.b : l.a, label: l.l, kind: l.k }));
}
export function openPerson(id) {
  const p = D.people[id]; if (!p) return;
  const dr = drawer(); lastFocus = document.activeElement;
  const t = D.teams[p.t]; const z = p.b ? zodiac(p.b) : null; const ten = tenure(p.h);
  const teamChips = [p.t, ...(p.al || [])].filter(x => D.teams[x]).map(x => `<a class="chip t" style="background:${D.teams[x].color}" href="${x}.html">ДКК-${D.teams[x].num} · ${esc(D.teams[x].short)}</a>`).join(' ');
  const conn = connections(id);
  $('#drawer-body').innerHTML = `
  <div class="top"><img src="${p.ph}" alt="${esc(p.n)}"></div>
  <div class="in">
    <div style="display:flex;flex-wrap:wrap;gap:6px">${teamChips || '<span class="chip">Руководство департамента</span>'}${p.ld ? '<span class="chip lead">Лидер</span>' : ''}${p.tr ? '<span class="chip trainee">Стажёр</span>' : ''}</div>
    <h2 id="drawer-name">${esc(p.n)}</h2><p class="role">${esc(p.r)}${p.a && p.a !== p.r ? ` · <b>${esc(p.a)}</b>` : ''}</p>
    <div class="facts">
      <div class="fact"><small>Стаж в компании</small><b>${ten || '—'}</b></div>
      ${p.b ? `<div class="fact"><small>День рождения</small><b>${bdayText(p.b)} <img src="images/zodiac/${z.id}.svg" alt="${z.name}" title="${z.name}"></b></div><div class="fact wide"><small>До дня рождения</small><b>${countdown(p.b)}</b></div>` : ''}
      ${p.tel ? `<div class="fact wide"><small>Телефон</small><b><a href="tel:${p.tel}">${p.tel}</a></b></div>` : ''}
    </div>
    ${p.resp?.length ? `<h3>Чем занимается</h3><ul class="resp">${p.resp.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
    ${conn.length ? `<h3>Связи в департаменте · ${conn.length}</h3><div class="conn">${conn.map(c => { const q = D.people[c.id]; return `<button type="button" data-person="${c.id}"><img src="${q.ph}" alt=""><span><b>${esc(q.n)}</b><small>${c.kind === 'topic' ? 'Общая тема · ' : ''}${esc(c.label)}</small></span></button>`; }).join('')}</div>` : ''}
    <a class="btn ghost" href="${D.pages[id]}">Карточка на странице команды</a>
  </div>`;
  dr.classList.add('open'); dr.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { dr.classList.add('show'); $('.sheet', dr).scrollTop = 0; $('.sheet', dr).focus({ preventScroll: true }); });
}
function closePerson() {
  const dr = drawer(); if (!dr.classList.contains('open')) return;
  dr.classList.remove('show'); document.body.style.overflow = '';
  setTimeout(() => { dr.classList.remove('open'); dr.setAttribute('aria-hidden', 'true'); }, reduced ? 0 : 380);
  lastFocus?.focus?.({ preventScroll: true });
}
function initDrawer() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-person]');
    if (t && !t.closest('#search-list')) { e.preventDefault(); openPerson(t.dataset.person); return; }
    if (e.target.closest('[data-close]')) closePerson();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closePerson(); });
  // старые ссылки вида dkk-1.html#shmelev открывают профиль
  const h = decodeURIComponent(location.hash.slice(1)); const el = h && document.getElementById(h);
  if (el && el.dataset && el.dataset.person) { setTimeout(() => openPerson(el.dataset.person), 300); }
  else if (h && !el && D.pages[h] && !location.pathname.endsWith(D.pages[h].split('#')[0])) location.replace(D.pages[h]);
  else if (h && !el && D.people[h]) setTimeout(() => openPerson(h), 300);
}

// ---------- Наклон карточек ----------
function initTilt() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.tilt').forEach(el => {
    let raf = 0;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateZ(0)`; });
    });
    el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .3s'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 500); });
  });
}

// ---------- Появление и счётчики ----------
function initReveal() {
  const els = $$('.reveal'); if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); }
  else {
    const io = new IntersectionObserver(es => es.forEach((en) => { if (en.isIntersecting) { const el = en.target; const sib = [...el.parentElement.children].filter(c => c.classList.contains('reveal')); el.style.transitionDelay = `${Math.min(sib.indexOf(el), 6) * 70}ms`; el.classList.add('in'); io.unobserve(el); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }
  const nums = $$('[data-count]');
  const io2 = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io2.unobserve(en.target); const el = en.target, to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduced) return; const t0 = performance.now();
    const tick = now => { const k = Math.min(1, (now - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = pre + v + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  io2 && nums.forEach(n => io2.observe(n));
}

// ---------- Сезоны ----------
function initSeason() {
  if (reduced) return; const m = today().m; const s = m === 12 || m <= 2 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
  if (s === 'summer') return;
  const layer = document.createElement('div'); layer.className = 'season ' + s; layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 8; i++) { const it = document.createElement('i'); it.style.left = Math.random() * 100 + 'vw'; it.style.animationDuration = 12 + Math.random() * 14 + 's'; it.style.animationDelay = -Math.random() * 20 + 's'; it.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px'); const sz = 5 + Math.random() * 7; it.style.width = it.style.height = sz + 'px'; layer.append(it); }
  document.body.prepend(layer);
}

// ---------- Счётчик посещений (работает на родном хостинге) ----------
function initVisits() {
  const targets = $$('[data-visit-total]'); if (!targets.length) return;
  const key = 'dkk-internal-navigation'; const canon = p => p.replace(/\/index(?:\.html)?\/?$/, '/').replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const nav = performance.getEntriesByType('navigation')[0]; let internal = false;
  try { const m = JSON.parse(sessionStorage.getItem(key) || 'null'); sessionStorage.removeItem(key); internal = nav?.type !== 'reload' && m && canon(m.path) === canon(location.pathname) && Date.now() - m.time < 15000; } catch { }
  document.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (!a || a.target === '_blank') return; const u = new URL(a.href, location.href); if (u.origin !== location.origin || canon(u.pathname) === canon(location.pathname)) return; try { sessionStorage.setItem(key, JSON.stringify({ path: u.pathname, time: Date.now() })); } catch { } });
  const visitId = crypto.randomUUID?.() || String(Math.random());
  const render = n => { if (Number.isSafeInteger(n)) targets.forEach(t => { t.textContent = new Intl.NumberFormat('ru-RU').format(n); const w = t.closest('.visit-wrap'); if (w) w.hidden = false; }); };
  async function update(inc) { try { const r = await fetch('/api/visits', { method: inc ? 'POST' : 'GET', cache: 'no-store', ...(inc ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitId }) } : {}) }); if (!r.ok) throw 0; render((await r.json()).total); return true; } catch { return false; } }
  if (location.protocol.startsWith('http')) { update(!internal); setInterval(() => !document.hidden && update(), 30000); }
}

// ---------- Граф связей (главная) ----------
function initGraph() {
  const box = $('#graph'), svg = $('#graph-svg'), panel = $('#graph-panel'); if (!box) return;
  const NS = 'http://www.w3.org/2000/svg'; const mk = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const ids = Object.keys(D.people); const teamIds = Object.keys(D.teams);
  const W = 1000, H = 720; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const anchors = { lead: [W / 2, H / 2] }; teamIds.forEach((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / teamIds.length; anchors[t] = [W / 2 + Math.cos(a) * 340, H / 2 + Math.sin(a) * 255]; });
  const nodes = ids.map(id => { const p = D.people[id]; const t = p.t || 'lead'; const [ax, ay] = anchors[t]; return { id, p, t, x: ax + (Math.random() - .5) * 80, y: ay + (Math.random() - .5) * 80, vx: 0, vy: 0, r: id === 'tsoi' ? 30 : p.ld ? 24 : p.dp ? 18 : 15 }; });
  const N = Object.fromEntries(nodes.map(n => [n.id, n]));
  const edges = D.links.map(l => ({ a: N[l.a], b: N[l.b], l })).filter(e => e.a && e.b);
  const soft = []; nodes.forEach(n => { const t = D.teams[n.t]; if (t && t.lead !== n.id) soft.push({ a: n, b: N[t.lead] }); }); teamIds.forEach(t => soft.push({ a: N.tsoi, b: N[D.teams[t].lead] }));
  // простая физика: отталкивание, пружины, притяжение к якорю команды
  for (let it = 0; it < 420; it++) {
    const k = 1 - it / 420;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j]; let dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy + .01, d = Math.sqrt(d2); const min = a.r + b.r + 26;
      const f = 2600 / d2 + (d < min ? (min - d) * .5 : 0); dx /= d; dy /= d; a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
    }
    const spring = (e, len, s) => { const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y, d = Math.hypot(dx, dy) || 1, f = (d - len) * s; e.a.vx += dx / d * f; e.a.vy += dy / d * f; e.b.vx -= dx / d * f; e.b.vy -= dy / d * f; };
    edges.forEach(e => spring(e, 130, e.a.t === e.b.t ? .02 : .006)); soft.forEach(e => spring(e, 90, .012));
    nodes.forEach(n => { const [ax, ay] = anchors[n.t]; n.vx += (ax - n.x) * .03; n.vy += (ay - n.y) * .03; n.x += n.vx * k * .5; n.y += n.vy * k * .5; n.vx *= .6; n.vy *= .6; n.x = Math.max(n.r + 8, Math.min(W - n.r - 8, n.x)); n.y = Math.max(n.r + 8, Math.min(H - n.r - 20, n.y)); });
  }
  const gLinks = mk('g'), gNodes = mk('g'), defs = mk('defs'), gTeams = mk('g', { class: 'g-team' });
  svg.append(defs, gTeams, gLinks, gNodes);
  teamIds.forEach(t => { const [x, y] = anchors[t]; const tx = mk('text', { x, y: y + (y > H / 2 ? 120 : -110), 'text-anchor': 'middle' }); tx.textContent = 'ДКК-' + D.teams[t].num; gTeams.append(tx); });
  soft.forEach(e => gLinks.append(mk('line', { x1: e.a.x, y1: e.a.y, x2: e.b.x, y2: e.b.y, stroke: '#ffffff0d', 'stroke-width': 1 })));
  edges.forEach(e => { e.el = mk('path', { class: 'g-link' + (e.l.k === 'topic' ? ' topic' : ''), d: `M${e.a.x},${e.a.y} Q${(e.a.x + e.b.x) / 2 + (e.b.y - e.a.y) * .12},${(e.a.y + e.b.y) / 2 - (e.b.x - e.a.x) * .12} ${e.b.x},${e.b.y}` }); gLinks.append(e.el); });
  nodes.forEach(n => {
    const col = D.teams[n.t]?.color || '#e8f1ea';
    const cp = mk('clipPath', { id: 'c-' + n.id }); cp.append(mk('circle', { cx: n.x, cy: n.y, r: n.r - 2 })); defs.append(cp);
    const g = mk('g', { class: 'g-node' + (n.p.ld || n.id === 'tsoi' ? ' lead' : ''), tabindex: 0, role: 'button', 'aria-label': n.p.n });
    g.append(mk('circle', { cx: n.x, cy: n.y, r: n.r, fill: col }));
    const img = mk('image', { href: n.p.ph, x: n.x - n.r, y: n.y - n.r, width: n.r * 2, height: n.r * 2, 'clip-path': `url(#c-${n.id})`, preserveAspectRatio: 'xMidYMin slice' }); g.append(img);
    g.append(mk('circle', { class: 'ring', cx: n.x, cy: n.y, r: n.r, stroke: col }));
    const tx = mk('text', { x: n.x, y: n.y + n.r + 14, 'text-anchor': 'middle' }); const parts = n.p.n.split(' '); tx.textContent = parts[0] + ' ' + parts[1][0] + '.'; g.append(tx);
    n.el = g; gNodes.append(g);
    g.addEventListener('click', () => focus(n.id)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focus(n.id); } });
    g.addEventListener('mouseenter', () => { if (!box.classList.contains('has-focus')) hl(n.id, true); }); g.addEventListener('mouseleave', () => { if (!box.classList.contains('has-focus')) hl(n.id, false); });
  });
  function hl(id, on) { edges.forEach(e => { const m = on && (e.a.id === id || e.b.id === id); e.el.classList.toggle('hl', m); if (m) { e.a.el.classList.add('hl'); e.b.el.classList.add('hl'); } }); if (!on) nodes.forEach(n => n.el.classList.remove('hl')); }
  function focus(id) {
    nodes.forEach(n => n.el.classList.remove('hl', 'focus')); edges.forEach(e => e.el.classList.remove('hl'));
    box.classList.add('has-focus'); N[id].el.classList.add('focus'); hl(id, true);
    const p = D.people[id], c = connections(id), t = D.teams[p.t];
    panel.classList.remove('empty');
    panel.innerHTML = `<h3>${esc(p.n)}</h3><p>${esc(p.r)}${t ? ' · ДКК-' + t.num : ''}</p><ul>${c.map(x => `<li><button type="button" data-g="${x.id}"><b>${esc(D.people[x.id].n)}</b><small>${x.kind === 'topic' ? 'Общая тема · ' : ''}${esc(x.label)}</small></button></li>`).join('') || '<li><small>Прямых связей на сайте не описано — работает внутри своей команды.</small></li>'}</ul><div style="display:flex;gap:8px;margin-top:12px"><button class="btn" style="min-height:40px;font-size:14px" type="button" data-person="${id}">Профиль</button><button class="btn ghost" style="min-height:40px;font-size:14px" type="button" data-g-reset>Сбросить</button></div>`;
  }
  panel.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (g) focus(g.dataset.g); if (e.target.closest('[data-g-reset]')) reset(); });
  function reset() { box.classList.remove('has-focus'); nodes.forEach(n => n.el.classList.remove('hl', 'focus')); edges.forEach(e => e.el.classList.remove('hl')); panel.classList.add('empty'); panel.innerHTML = '<h3>Выбери человека</h3><p>Крупные узлы — лидеры. Цвет — команда. Подсказка: начни с Садыковой Наргизы — у неё больше всего связей.</p>'; }
  svg.addEventListener('click', e => { if (e.target === svg) reset(); });
}

// ---------- Новичку ----------
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
function initChecklist() {
  const boxes = $$('[data-check]'); if (!boxes.length) return;
  const saved = store.get('dkk-checklist', {});
  const upd = () => { const n = boxes.filter(b => b.checked).length; $('#check-count').textContent = `${n} из ${boxes.length}`; $('#check-bar').style.width = (n / boxes.length * 100) + '%'; };
  boxes.forEach(b => { b.checked = !!saved[b.dataset.check]; b.addEventListener('change', () => { saved[b.dataset.check] = b.checked; store.set('dkk-checklist', saved); upd(); }); });
  window.addEventListener('dkk-faces', e => { const b = boxes.find(x => x.dataset.check === 'faces'); if (b && !b.checked && e.detail >= 10) { b.checked = true; saved.faces = true; store.set('dkk-checklist', saved); upd(); } });
  upd();
}
function initFilter(inputSel, itemSel, emptySel) {
  const inp = $(inputSel); if (!inp) return; const items = $$(itemSel);
  inp.addEventListener('input', () => { const q = inp.value.trim().toLowerCase().replace(/ё/g, 'е'); let n = 0; items.forEach(i => { const show = !q || i.dataset.q.replace(/ё/g, 'е').includes(q); i.hidden = !show; n += show; }); if (emptySel) $(emptySel).hidden = n > 0; });
}
function initQuiz() {
  const box = $('#quiz'); if (!box) return;
  const img = $('#quiz-img'), opts = $('#quiz-opts'), res = $('#quiz-res'), sel = $('#quiz-team');
  let ok = store.get('dkk-faces-ok', 0), streak = 0, cur = null, last = [];
  $('#quiz-ok').textContent = ok;
  const pool = () => Object.keys(D.people).filter(id => !sel.value || D.people[id].t === sel.value || (D.people[id].al || []).includes(sel.value));
  const short = n => n.split(' ').slice(0, 2).join(' ');
  function next() {
    const p = pool(); const cand = p.filter(x => !last.includes(x)); cur = (cand.length ? cand : p)[Math.floor(Math.random() * (cand.length || p.length))];
    last = [cur, ...last].slice(0, Math.min(6, p.length - 1));
    const all = Object.keys(D.people).filter(x => x !== cur); const near = all.filter(x => D.people[x].t === D.people[cur].t);
    const others = []; const src = [...near.sort(() => Math.random() - .5), ...all.sort(() => Math.random() - .5)];
    for (const x of src) { if (others.length === 3) break; if (!others.includes(x)) others.push(x); }
    const choice = [cur, ...others].sort(() => Math.random() - .5);
    img.src = D.people[cur].ph; res.textContent = '';
    opts.innerHTML = choice.map(id => `<button type="button" data-id="${id}">${esc(short(D.people[id].n))}</button>`).join('');
  }
  opts.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const right = b.dataset.id === cur; const p = D.people[cur]; const t = D.teams[p.t];
    $$('button', opts).forEach(x => { x.disabled = true; if (x.dataset.id === cur) x.classList.add('ok'); }); if (!right) b.classList.add('no');
    if (right) { ok++; streak++; store.set('dkk-faces-ok', ok); window.dispatchEvent(new CustomEvent('dkk-faces', { detail: ok })); } else streak = 0;
    $('#quiz-ok').textContent = ok; $('#quiz-streak').textContent = streak;
    res.innerHTML = `${right ? 'Верно.' : 'Не угадал.'} <b>${esc(p.n)}</b> — ${esc(p.r)}${t ? ', ДКК-' + t.num : ''}. <button class="face" type="button" data-person="${cur}" style="display:inline-flex;margin-top:6px">Профиль</button>`;
    $('#quiz-next').focus({ preventScroll: true });
  });
  $('#quiz-next').addEventListener('click', next); sel.addEventListener('change', () => { last = []; next(); });
  window.dispatchEvent(new CustomEvent('dkk-faces', { detail: ok }));
  next();
}
function initBdays() {
  const lists = $$('[data-bdays], #bday-list'); if (!lists.length) return;
  const items = Object.entries(D.people).filter(([, p]) => p.b).map(([id, p]) => ({ id, p, n: daysUntil(p.b) })).filter(x => x.n <= 30).sort((a, b) => a.n - b.n);
  lists.forEach(ul => {
    const lim = +(ul.dataset.bdays || 99); const arr = items.slice(0, lim);
    ul.innerHTML = arr.length ? arr.map(({ id, p, n }) => `<li><button type="button" data-person="${id}" class="${n === 0 ? 'today' : ''}"><img src="${p.ph}" alt="" loading="lazy"><span><b>${esc(p.n.split(' ').slice(0, 2).join(' '))}</b><small>${bdayText(p.b)} · ${n === 0 ? 'сегодня' : n === 1 ? 'завтра' : 'через ' + n + ' ' + plural(n, ['день', 'дня', 'дней'])}</small></span></button></li>`).join('') : '<li class="empty">В ближайший месяц дней рождения нет.</li>';
  });
}

// ---------- Старт ----------
initBar(); initSearch(); initDrawer(); refreshDates(); initReveal(); initVisits(); initGraph(); initChecklist(); initFilter('#ask-filter', '.ask', '#ask-empty'); initFilter('#word-filter', '.term'); initQuiz(); initBdays();
setInterval(refreshDates, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDates(); });
window.DKKSite = { openPerson, tashkentHour };
