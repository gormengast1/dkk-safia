// Тренажёр «Найди нарушение в цехе»
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { OrbitControls } from './vendor/OrbitControls.js';

const box = document.getElementById('game'), canvas = document.getElementById('game-canvas');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ui = { count: document.getElementById('g-count'), time: document.getElementById('g-time'), found: document.getElementById('g-found'), toast: document.getElementById('g-toast'), start: document.getElementById('g-start'), go: document.getElementById('g-go') };
let ok = true; try { const c = document.createElement('canvas'); ok = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { ok = false; }
if (box && ok) init(); else if (box) box.style.display = 'none';

function init() {
  const coarse = matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.5 : 2)); renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = !coarse; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#e9ece9');
  const camera = new THREE.PerspectiveCamera(40, 1, .1, 100); camera.position.set(0, 4.6, 6.4);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4c0, 1.8));
  const key = new THREE.DirectionalLight(0xfff4e2, 2.4); key.position.set(3, 8, 4); key.castShadow = renderer.shadowMap.enabled; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); key.shadow.radius = 3; scene.add(key);
  const controls = new OrbitControls(camera, canvas); controls.target.set(0, .9, 0); controls.enableDamping = true; controls.enablePan = false;
  controls.minDistance = 3.2; controls.maxDistance = 9; controls.minPolarAngle = .35; controls.maxPolarAngle = 1.25; controls.minAzimuthAngle = -1.2; controls.maxAzimuthAngle = 1.2; controls.enabled = false;

  const mat = (c, o) => new THREE.MeshLambertMaterial({ color: c, ...o });
  const steel = mat('#cfd5d4'), dark = mat('#38403e'), white = mat('#ffffff'), dough = mat('#f1dcb2'), crust = mat('#d49a4a');
  const glassM = mat('#d6f0f3', { transparent: true, opacity: .45 }), filmM = mat('#eef6f7', { transparent: true, opacity: .55 }), gloveM = mat('#f2f6f8', { transparent: true, opacity: .6 });
  const wood = mat('#c08a4a'), wood2 = mat('#a8743a'), tapeM = mat('#e8d9a8', { transparent: true, opacity: .9 }), red = mat('#d9423a');
  const M = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
  const rb = (w, h, d, r = .03) => new RoundedBoxGeometry(w, h, d, 2, r);

  // Пол и стол из нержавейки
  const floor = M(new THREE.PlaneGeometry(30, 30), mat('#dfe4e1'), 0, 0, 0); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const grid = new THREE.GridHelper(30, 50, 0xc8cfcc, 0xc8cfcc); grid.position.y = .002; scene.add(grid);
  const table = new THREE.Group(); table.add(M(rb(4.4, .08, 2.2), steel, 0, .9, 0));
  [[-2.05, -.95], [2.05, -.95], [-2.05, .95], [2.05, .95]].forEach(([x, z]) => table.add(M(new THREE.CylinderGeometry(.04, .04, .9, 8), steel, x, .45, z)));
  table.add(M(rb(4.2, .04, 2, .01), steel, 0, .22, 0)); scene.add(table);
  const wall = M(rb(9, 3, .2), mat('#f4f6f4'), 0, 1.5, -2.2); scene.add(wall);
  const tiles = new THREE.GridHelper(9, 18, 0xdfe5e2, 0xdfe5e2); tiles.rotation.x = Math.PI / 2; tiles.position.set(0, 1.5, -2.09); scene.add(tiles);

  const items = []; const Y = .94;
  function add(obj, id, bad, title, why) { obj.traverse(o => { o.userData.item = id; o.castShadow = true; }); scene.add(obj); items.push({ id, obj, bad, title, why, found: false }); return obj; }
  const grp = (...ch) => { const g = new THREE.Group(); ch.forEach(c => g.add(c)); return g; };

  // Разрешённое (обманки)
  const tray = grp(M(rb(1.3, .05, .9), steel, 0, 0, 0)); for (let i = 0; i < 6; i++) { const c = M(new THREE.CapsuleGeometry(.08, .22, 4, 8), crust, -.45 + (i % 3) * .45, .08, -.2 + Math.floor(i / 3) * .4); c.rotation.z = Math.PI / 2; tray.add(c); }
  tray.position.set(-.9, Y, -.2); add(tray, 'tray', false, 'Противень с круассанами', 'Нержавейка и продукция — это норма для стола.');
  const bowl = grp(M(new THREE.SphereGeometry(.35, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), steel, 0, .35, 0), M(new THREE.SphereGeometry(.28, 16, 10), dough, 0, .3, 0)); bowl.children[0].material = steel; bowl.children[0].material.side = THREE.DoubleSide; bowl.children[1].scale.y = .5;
  bowl.position.set(.7, Y, -.45); add(bowl, 'bowl', false, 'Миска с тестом', 'Металлическая миска — разрешённый инвентарь.');
  const scale = grp(M(rb(.4, .08, .35), white, 0, .04, 0), M(rb(.28, .02, .28), steel, 0, .09, 0)); scale.position.set(1.65, Y, -.6); add(scale, 'scale', false, 'Весы', 'Весы на столе — рабочий инструмент.');
  const pin = grp(M(new THREE.CylinderGeometry(.06, .06, .7, 12), white, 0, .06, 0)); pin.children[0].rotation.z = Math.PI / 2; pin.position.set(.2, Y, .45); add(pin, 'pin', false, 'Пластиковая скалка', 'Белая пищевая пластмасса — допустимо.');
  const cakeG = grp(M(new THREE.CylinderGeometry(.25, .25, .16, 20), mat('#fbeede'), 0, .08, 0), M(new THREE.CylinderGeometry(.25, .25, .04, 20), mat('#e98a9b'), 0, .18, 0), M(new THREE.SphereGeometry(.05, 8, 6), red, 0, .24, 0)); cakeG.position.set(-1.8, Y, .55); add(cakeG, 'cake', false, 'Торт', 'Это продукция, а не нарушение 🙂');
  const bag = grp(M(new THREE.ConeGeometry(.08, .45, 10), mat('#f7f2e6'), 0, .08, 0)); bag.children[0].rotation.z = Math.PI / 2; bag.position.set(1.1, Y + .02, .2); add(bag, 'bag', false, 'Кондитерский мешок', 'Разрешённый инвентарь.');

  // Запрещённое
  const pallet = new THREE.Group(); for (let i = 0; i < 5; i++) pallet.add(M(rb(1.2, .04, .16, .01), wood, 0, .14, -.48 + i * .24)); for (let i = 0; i < 3; i++) pallet.add(M(rb(1.2, .1, .1, .01), wood2, 0, .06, -.45 + i * .45));
  pallet.position.set(2.9, 0, .6); pallet.rotation.y = .3; add(pallet, 'pallet', true, 'Деревянный поддон', 'Дерево: щепа и занозы могут попасть в продукцию.');
  const stapler = grp(M(rb(.34, .06, .09), dark, 0, .03, 0), M(rb(.32, .05, .08), red, -.01, .09, 0)); stapler.children[1].rotation.z = .08; for (let i = 0; i < 3; i++) stapler.add(M(new THREE.BoxGeometry(.03, .004, .012), steel, .25 + i * .04, .002, .05));
  stapler.position.set(-.1, Y, -.7); stapler.rotation.y = .6; add(stapler, 'stapler', true, 'Степлер и скобы', 'Металл: скоба в продукте — прямая угроза гостю.');
  const skewers = new THREE.Group(); for (let i = 0; i < 7; i++) { const s = M(new THREE.CylinderGeometry(.008, .008, .6, 5), mat('#d8b07a'), 0, .02, -.04 + i * .012); s.rotation.z = Math.PI / 2; s.rotation.y = (i - 3) * .03; skewers.add(s); }
  skewers.position.set(-1.05, Y + .07, .2); skewers.rotation.y = -.4; add(skewers, 'skewers', true, 'Деревянные шпажки', 'Дерево: тонкие щепки почти незаметны в продукте.');
  const tape = grp(M(new THREE.TorusGeometry(.09, .035, 10, 22), tapeM, 0, .035, 0)); tape.children[0].rotation.x = Math.PI / 2; tape.position.set(1.55, Y, .65); add(tape, 'tape', true, 'Скотч', 'Пластик: кусочек ленты легко прилипает к тесту.');
  const film = grp(M(new THREE.CylinderGeometry(.11, .11, .5, 18), filmM, 0, .11, 0), M(new THREE.CylinderGeometry(.03, .03, .54, 8), mat('#a77a45'), 0, .11, 0)); film.children[0].rotation.z = film.children[1].rotation.z = Math.PI / 2; film.position.set(.95, .26, -.3); film.rotation.y = .2; add(film, 'film', true, 'Стрейч-плёнка', 'Плёнка: обрывки попадают в продукт и не видны.');
  const glove = new THREE.Group(); const palm = M(new THREE.SphereGeometry(.09, 10, 8), gloveM, 0, .02, 0); palm.scale.set(1.3, .3, 1); glove.add(palm); for (let i = 0; i < 4; i++) { const f = M(new THREE.CapsuleGeometry(.018, .1, 3, 6), gloveM, -.06 + i * .04, .02, -.12); f.rotation.x = Math.PI / 2; glove.add(f); }
  glove.position.set(-.35, Y + .01, .65); glove.rotation.y = 2.4; add(glove, 'glove', true, 'Одноразовая целлофановая перчатка', 'Плёнка: рвётся, и куски остаются в продукте.');
  const jar = grp(M(new THREE.CylinderGeometry(.12, .12, .26, 18, 1, true), glassM, 0, .13, 0), M(new THREE.CylinderGeometry(.12, .12, .01, 18), glassM, 0, .005, 0)); jar.children[0].material.side = THREE.DoubleSide; jar.position.set(-2.05, Y, -.55); add(jar, 'glass', true, 'Стеклянная банка', 'Стекло: осколок в продукте — самое опасное несоответствие.');
  const BAD = items.filter(i => i.bad);
  const short = { pallet: 'поддон', stapler: 'скобы', skewers: 'шпажки', tape: 'скотч', film: 'плёнка', glove: 'перчатка', glass: 'стекло' };
  ui.found.innerHTML = BAD.map(b => `<span data-f="${b.id}" data-n="${short[b.id]}">?</span>`).join('');

  // Маркеры найденного
  const markers = new THREE.Group(); scene.add(markers);
  function mark(item) { const b = new THREE.Box3().setFromObject(item.obj); const c = b.getCenter(new THREE.Vector3()); const r = Math.min(.5, Math.max(.18, b.getSize(new THREE.Vector3()).length() * .55));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .02, 8, 40), new THREE.MeshBasicMaterial({ color: '#d9423a' })); ring.position.copy(c); ring.lookAt(camera.position); ring.userData.t0 = performance.now(); markers.add(ring); }

  // Игра
  let found = 0, misses = 0, t0 = 0, timerId = 0, toastId = 0, playing = false;
  const toast = (html, cls) => { ui.toast.className = 'game-toast ' + cls; ui.toast.innerHTML = html; clearTimeout(toastId); toastId = setTimeout(() => ui.toast.classList.add('hide'), 4200); };
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function startGame() {
    found = 0; misses = 0; items.forEach(i => i.found = false); markers.clear(); ui.found.querySelectorAll('span').forEach(s => { s.classList.remove('ok'); s.textContent = '?'; });
    ui.count.textContent = `0 / ${BAD.length}`; ui.start.hidden = true; controls.enabled = true; playing = true; t0 = performance.now();
    clearInterval(timerId); timerId = setInterval(() => ui.time.textContent = `время ${fmt((performance.now() - t0) / 1000)} · ошибок ${misses}`, 500);
    toast('<b>Подсказка:</b> покрути стол — что-то лежит и на полу.', 'good'); kick();
  }
  ui.go.addEventListener('click', startGame);
  const ray = new THREE.Raycaster(), m = new THREE.Vector2(); let down = null;
  canvas.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
  canvas.addEventListener('pointerup', e => {
    if (!playing || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = canvas.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m, camera);
    const hit = ray.intersectObjects(items.map(i => i.obj), true)[0]; if (!hit) return; const it = items.find(i => i.id === hit.object.userData.item); if (!it) return;
    if (it.bad && !it.found) { it.found = true; found++; mark(it); { const sp = ui.found.querySelector(`[data-f=${it.id}]`); sp.classList.add('ok'); sp.textContent = sp.dataset.n; } ui.count.textContent = `${found} / ${BAD.length}`; toast(`<b>Нарушение: ${it.title}.</b> ${it.why}`, 'bad'); }
    else if (!it.bad) { misses++; toast(`<b>${it.title} — можно.</b> ${it.why}`, 'good'); }
    if (found === BAD.length) { playing = false; clearInterval(timerId); const s = (performance.now() - t0) / 1000;
      setTimeout(() => { ui.start.hidden = false; ui.start.querySelector('h3').textContent = misses ? `Готово за ${fmt(s)} · ошибок: ${misses}` : `Идеальный обход за ${fmt(s)}!`; ui.start.querySelector('p').textContent = 'В реальном цехе: зафиксируй нарушение, сообщи ответственным и проконтролируй устранение.'; ui.go.textContent = 'Пройти ещё раз'; controls.enabled = false; }, 1400); }
    kick();
  });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m, camera);
    canvas.style.cursor = playing && ray.intersectObjects(items.map(i => i.obj), true).length ? 'pointer' : '';
  });

  function resize() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.copy(controls.target).add(new THREE.Vector3(0, 3.1, 4.3).setLength(w < 600 ? 7.4 : 5.6)); camera.updateProjectionMatrix(); kick(); }
  new ResizeObserver(resize).observe(box);
  let raf = 0, vis = false, until = 0;
  function kick() { until = performance.now() + 1500; if (!raf && vis) raf = requestAnimationFrame(loop); }
  controls.addEventListener('change', kick);
  function loop(now) { raf = 0; controls.update(); markers.children.forEach(r => { const k = Math.min(1, (now - r.userData.t0) / 400); r.scale.setScalar(.4 + .6 * (reduced ? 1 : 1 - Math.pow(1 - k, 3))); r.lookAt(camera.position); });
    renderer.render(scene, camera); if (!raf && vis && now < until) raf = requestAnimationFrame(loop); }
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) kick(); }).observe(box);
  resize();
}
