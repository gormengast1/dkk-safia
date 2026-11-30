// 3D-диорама фабрики Safia: маршрут качества по скроллу
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { EffectComposer } from './vendor/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/postprocessing/RenderPass.js';
import { ShaderPass } from './vendor/postprocessing/ShaderPass.js';
import { OutputPass } from './vendor/postprocessing/OutputPass.js';

// Тилт-шифт «макет»: резкая полоса в фокусе, плавный уход в размытие, лёгкое затемнение краёв
const TiltShift = {
  uniforms: { tDiffuse: { value: null }, dir: { value: new THREE.Vector2(1, 0) }, focus: { value: .5 }, band: { value: .14 }, amount: { value: 0 }, vignette: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 dir; uniform float focus, band, amount, vignette; varying vec2 vUv;
    void main(){
      float d = max(0.0, abs(vUv.y - focus) - band);
      vec2 o = dir * smoothstep(0.0, 0.42, d) * amount;
      vec4 c = texture2D(tDiffuse, vUv) * 0.1633;
      c += (texture2D(tDiffuse, vUv + o) + texture2D(tDiffuse, vUv - o)) * 0.1531;
      c += (texture2D(tDiffuse, vUv + 2.0 * o) + texture2D(tDiffuse, vUv - 2.0 * o)) * 0.12245;
      c += (texture2D(tDiffuse, vUv + 3.0 * o) + texture2D(tDiffuse, vUv - 3.0 * o)) * 0.0918;
      c += (texture2D(tDiffuse, vUv + 4.0 * o) + texture2D(tDiffuse, vUv - 4.0 * o)) * 0.051;
      if (vignette > 0.0) { vec2 q = vUv - 0.5; c.rgb *= 1.0 - vignette * dot(q, q) * 1.4; }
      gl_FragColor = c;
    }`,
};
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const D = window.DKK;
const canvas = document.getElementById('factory');
const stage = document.getElementById('stage');
const labelsEl = document.getElementById('labels');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const saveData = navigator.connection?.saveData;

function hasWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }
if (!hasWebGL() || saveData) { document.documentElement.classList.add('no-3d'); canvas.remove(); } else start();

function start() {
  let visible = true, raf = 0, idleUntil = 0;
  if (!reduced) document.documentElement.classList.add('tour-anim');
  const small = () => innerWidth < 760;
  const quality = coarse || innerWidth < 900 ? 'low' : 'high';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' });
  const forceHQ = /[?&]hq=1/.test(location.search);
  renderer.setPixelRatio(Math.min(devicePixelRatio, quality === 'high' ? 1.75 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = quality === 'high'; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 400);
  const HQ = quality === 'high';
  if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = .5; pm.dispose(); }

  // ---------- Свет ----------
  const hemi = new THREE.HemisphereLight(0xfff6e6, 0xc9b48f, 1.7); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.6); sun.position.set(14, 26, 12); scene.add(sun);
  sun.castShadow = renderer.shadowMap.enabled; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 3; sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 20, bottom: -20, near: 1, far: 70 });
  const lamps = [];

  // ---------- Материалы ----------
  const M = {};
  const mat = (c, o = {}) => (M[c + JSON.stringify(o)] ||= HQ ? new THREE.MeshStandardMaterial({ color: c, roughness: .82, metalness: 0, ...o }) : new THREE.MeshLambertMaterial({ color: c, ...o }));
  const C = { dough: '#dcc7a0', ground: '#f2ead9', path: '#fffaf0', cream: '#fbf6ec', wall: '#f7f0e2', green: '#1f5f38', green2: '#2f7d4f', leaf: '#5f9a4e', leaf2: '#7fb35f', black: '#2a2a2a', wood: '#c98b2b', berry: '#d9423a', skin: '#e3b48f', glass: '#bfe3ea', steel: '#b9bfbd', road: '#cdbd9c', blue: '#6c8fc7' };
  const winMat = new THREE.MeshLambertMaterial({ color: '#3d4b45', emissive: '#ffcf7a', emissiveIntensity: 0 });
  const winMats = [winMat, winMat.clone(), winMat.clone(), winMat.clone()]; // окна загораются не разом, а группами
  let winPick = 0;
  const bulbMat = new THREE.MeshLambertMaterial({ color: '#fff3d0', emissive: '#ffcf7a', emissiveIntensity: 0 });
  const headMat = new THREE.MeshLambertMaterial({ color: '#fff8e0', emissive: '#fff1c4', emissiveIntensity: 0 });

  const G = {};
  const geo = (k, f) => (G[k] ||= f());
  function rbox(w, h, d, c, r = 0.12, m) { const g = geo(`rb${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2))); const mesh = new THREE.Mesh(g, m || mat(c)); mesh.castShadow = mesh.receiveShadow = true; return mesh; }
  function cyl(rt, rb, h, c, seg = 16, m) { const g = geo(`cy${rt},${rb},${h},${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg)); const mesh = new THREE.Mesh(g, m || mat(c)); mesh.castShadow = mesh.receiveShadow = true; return mesh; }
  function sph(r, c, m, seg = 16) { const g = geo(`sp${r},${seg}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * .75))); const mesh = new THREE.Mesh(g, m || mat(c)); mesh.castShadow = true; return mesh; }
  function at(o, x, y, z, ry = 0) { o.position.set(x, y, z); o.rotation.y = ry; return o; }
  function prism(w, h, d, c) { // двускатная крыша
    const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
    const g = geo(`pr${w},${h},${d}`, () => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 1 }); g.translate(0, 0, -d / 2); return g; });
    const m = new THREE.Mesh(g, mat(c)); m.castShadow = m.receiveShadow = true; return m;
  }
  function windows(group, w, h, rows, cols, z, y0, x0 = 0, gap = .25) {
    const ww = (w - gap * (cols + 1)) / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const m = rbox(ww, h, .08, null, .03, winMats[(winPick++ * 7 + r * 3 + c) % winMats.length]); m.castShadow = false; at(m, x0 - w / 2 + gap + ww / 2 + c * (ww + gap), y0 + r * (h + .35), z); group.add(m);
    }
  }
  function textTex(text, bg, fg, w = 512, h = 128, font = '700 72px Unbounded, Arial') {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function person(uniform = C.green, x = 0, z = 0, ry = 0) {
    const g = new THREE.Group();
    const legs = cyl(.13, .15, .42, C.black, 8); legs.position.y = .21; g.add(legs);
    const body = cyl(.16, .2, .5, uniform, 10); body.position.y = .66; g.add(body);
    const stripe = cyl(.205, .205, .08, C.black, 10); stripe.position.y = .58; g.add(stripe);
    const head = sph(.15, C.skin, null, 12); head.position.y = 1.04; g.add(head);
    const cap = sph(.16, uniform, null, 12); cap.scale.set(1, .6, 1); cap.position.y = 1.12; g.add(cap);
    g.scale.setScalar(1.05); at(g, x, 0, z, ry); g.userData.bob = Math.random() * 6; return g;
  }
  function tree(x, z, s = 1, kind = 0) {
    const g = new THREE.Group(); const t = cyl(.1, .14, .7, '#8a5a2b', 6); t.position.y = .35; g.add(t);
    if (kind) { const c = new THREE.Mesh(geo('cone', () => new THREE.ConeGeometry(.55, 1.4, 7)), mat(C.leaf)); c.position.y = 1.3; c.castShadow = true; g.add(c); }
    else { const a = sph(.55, C.leaf2, null, 8); a.position.y = 1.15; const b = sph(.38, C.leaf, null, 8); b.position.set(.3, 1.45, .1); g.add(a, b); }
    g.scale.setScalar(s); return at(g, x, 0, z, Math.random() * 6);
  }
  function crate(c = C.wood, s = .5) { return rbox(s, s * .8, s, c, .05); }
  function cake(scale = 1) {
    const g = new THREE.Group(); const a = cyl(.32, .32, .16, '#f6e9d6', 18); a.position.y = .08; const b = cyl(.32, .32, .05, '#e98a9b', 18); b.position.y = .185;
    const c = cyl(.26, .26, .14, '#fff8ee', 18); c.position.y = .28; const s = sph(.07, C.berry, null, 8); s.position.y = .38; g.add(a, b, c, s); g.scale.setScalar(scale); return g;
  }
  function lamp(x, z) {
    const g = new THREE.Group(); const p = cyl(.05, .06, 1.8, C.black, 6); p.position.y = .9; const b = sph(.14, null, bulbMat, 10); b.position.y = 1.85; g.add(p, b);
    const L = new THREE.PointLight(0xffc870, 0, 6, 1.6); L.position.y = 1.7; L.userData.bulb = b; g.add(L); lamps.push(L); b.material = bulbMat.clone(); L.userData.x = x; return at(g, x, 0, z);
  }

  // ---------- Остров ----------
  const world = new THREE.Group(); scene.add(world);
  const island = rbox(38, 1.4, 28, C.dough, .6); island.position.y = -.72; world.add(island);
  const top = rbox(37, .2, 27, C.ground, .5); top.position.y = -.08; top.castShadow = false; world.add(top);
  const road = rbox(3, .06, 13, C.road, .1); at(road, -18.5, .02, -3); road.castShadow = false;
  const road2 = rbox(26, .06, 1.6, C.road, .1); at(road2, -3, .03, -11.2); road2.castShadow = false; world.add(road2);

  // ---------- Станции ----------
  const S = {}; const stationGroups = [];
  const st = (id, x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.userData.station = id; world.add(g); S[id] = { group: g, pos: new THREE.Vector3(x, 0, z), top: 3 }; stationGroups.push(g); return g; };

  // 1. Поставщики — поле ягод, амбар, ящики
  { const g = st('supplier', -14, -6.5);
    const barn = rbox(3.2, 2, 2.6, C.wall); barn.position.y = 1; g.add(barn);
    const roof = prism(3.6, 1.2, 2.9, '#a2552f'); roof.position.y = 2; g.add(roof);
    const door = rbox(1, 1.3, .08, '#7a3e20', .04); at(door, 0, .65, 1.32); g.add(door);
    const silo = cyl(.6, .6, 2.8, C.steel, 14); at(silo, 2.3, 1.4, -.4); const sc = sph(.6, C.steel); sc.scale.y = .6; at(sc, 2.3, 2.8, -.4); g.add(silo, sc);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const b = sph(.26, C.leaf, null, 8); at(b, -2.6 + c * .55, .2, 2.4 + r * .7); g.add(b); if ((r + c) % 2) { const s = sph(.07, C.berry, null, 6); at(s, -2.5 + c * .55, .36, 2.55 + r * .7); g.add(s); } }
    for (let i = 0; i < 4; i++) { const k = crate(); at(k, 2.2 + (i % 2) * .55, .2 + Math.floor(i / 2) * .41, 1.5); g.add(k); }
    S.supplier.top = 3.6; }
  // 2. Входной контроль — склад + физхим-лаборатория
  { const g = st('intake', -7.5, -3.2);
    const body = rbox(6, 2.6, 4.2, C.wall); body.position.y = 1.3; g.add(body);
    const roof = prism(6.5, 1.3, 4.6, C.green); roof.rotation.y = Math.PI / 2; roof.position.y = 2.6; roof.scale.set(.68, 1, 1.45); g.add(roof);
    const band = rbox(6.05, .3, 4.25, C.black, .05); band.position.y = .15; g.add(band);
    const dock = rbox(2.2, 1.7, .1, '#4a4f4c', .04); at(dock, -1.2, .95, 2.11); g.add(dock);
    windows(g, 2.4, .5, 1, 3, 2.12, 1.6, 1.6);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .55), new THREE.MeshBasicMaterial({ map: textTex('ВХОДНОЙ КОНТРОЛЬ', '#1f5f38', '#fff', 1024, 200, '700 70px Unbounded, Arial') })); at(sign, 0, 2.25, 2.13); g.add(sign);
    for (let i = 0; i < 3; i++) { const pal = rbox(1.1, .14, 1.1, C.wood, .03); at(pal, -2 + i * 1.3, .07, 3.1); g.add(pal); for (let j = 0; j < 3; j++) { const sack = rbox(.45, .3, .8, '#fffdf7', .14); at(sack, -2.25 + i * 1.3 + (j % 2) * .5, .3 + Math.floor(j / 2) * .3, 3.1); g.add(sack); } }
    const flask = new THREE.Group(); const fb = sph(.32, null, new THREE.MeshLambertMaterial({ color: C.glass, transparent: true, opacity: .75 })); const fn = cyl(.09, .09, .4, C.glass); fn.position.y = .4; flask.add(fb, fn); at(flask, 2.2, 3.15, .8); g.add(flask); g.userData.spin = flask;
    const insp2 = person(C.green, 1.2, 3.9, Math.PI); g.add(insp2);
    const lens = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .035, 8, 24), mat(C.black)); const glass = new THREE.Mesh(new THREE.CircleGeometry(.19, 20), new THREE.MeshLambertMaterial({ color: '#cfeff3', transparent: true, opacity: .55 }));
    const handle = cyl(.03, .03, .35, C.black, 6); handle.position.set(.3, -.12, 0); handle.rotation.z = 1; lens.add(ring, glass, handle); lens.rotation.x = -Math.PI / 2.4; g.add(lens);
    const tags = []; for (let i = 0; i < 3; i++) { const tg = rbox(.16, .2, .04, '#2f9a55', .02); at(tg, -2 + i * 1.3, .72, 3.56); tg.scale.setScalar(.001); g.add(tg); tags.push(tg); }
    g.userData.lens = lens; g.userData.tags = tags; g.userData.insp = insp2; insp2.userData.bob = undefined; S.intake.top = 3.9; }
  // 3. Санпропускник — будка, турникет, очередь
  { const g = st('gate', -3.2, 4.2);
    const booth = rbox(2.4, 2.1, 2, C.wall); booth.position.y = 1.05; g.add(booth);
    const rf = rbox(2.8, .25, 2.4, '#7a4fa0', .08); rf.position.y = 2.2; g.add(rf);
    windows(g, 1.6, .6, 1, 2, 1.01, 1.2, 0);
    const arch = new THREE.Group(); const p1 = rbox(.2, 2.2, .2, C.black, .05); at(p1, -1, 1.1, 0); const p2 = p1.clone(); p2.position.x = 1; const bar = rbox(2.2, .35, .22, '#7a4fa0', .06); bar.position.y = 2.25; arch.add(p1, p2, bar);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .3), new THREE.MeshBasicMaterial({ map: textTex('САНПРОПУСКНИК', '#7a4fa0', '#fff', 1024, 160, '700 74px Unbounded, Arial') })); at(sg, 0, 2.25, .12); arch.add(sg);
    at(arch, 2.4, 0, .6); g.add(arch);
    const ts = rbox(.12, .9, 1, C.steel, .04); at(ts, 2.4, .45, .6); g.add(ts);
    const ppl = []; for (let i = 0; i < 4; i++) { const p = person(i % 2 ? C.green : '#245a44', 2.6 + 0, 1.8 + i * .7, Math.PI); ppl.push(p); g.add(p); }
    const insp = person('#7a4fa0', 1.8, 1.2, Math.PI / 2); g.add(insp); const roller = cyl(.07, .07, .32, '#f2f2f2', 10); roller.rotation.x = Math.PI / 2; roller.position.set(.28, .8, 0); insp.add(roller); g.userData.roller = roller;
    ppl.forEach(p => { p.userData.bob = undefined; });
    g.userData.queue = ppl; S.gate.top = 3.2; }
  // 4. Цех — большой корпус, пилообразная крыша, конвейер с тортами
  { const g = st('shop', 3, -3.6);
    const body = rbox(10, 3.2, 6.2, C.wall, .18); body.position.y = 1.6; g.add(body);
    const base = rbox(10.05, .45, 6.25, C.black, .08); base.position.y = .22; g.add(base);
    for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(geo('saw', () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(2, 0); s.lineTo(0, 1.1); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: 6.2, bevelEnabled: false }); e.translate(-1, 0, -3.1); return e; }), mat(C.green)); t.castShadow = true; at(t, -4 + i * 2, 3.2, 0); g.add(t); const gl = rbox(.06, 1, 6, null, .02, winMat); at(gl, -5 + i * 2 + .02, 3.7, 0); gl.rotation.z = .0; g.add(gl); }
    windows(g, 9, .7, 2, 7, 3.12, 1.05);
    const chim = cyl(.35, .45, 2.4, '#b9a585', 12); at(chim, 3.6, 4.4, -1.8); g.add(chim);
    const steam = []; for (let i = 0; i < 4; i++) { const s = sph(.32, null, new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: .8 }), 10); s.castShadow = false; at(s, 3.6, 5.8 + i * .6, -1.8); steam.push(s); g.add(s); }
    g.userData.steam = steam;
    const belt = rbox(9, .35, .9, '#333', .08); at(belt, 0, .55, 4); g.add(belt);
    for (let i = 0; i < 6; i++) { const l = cyl(.05, .05, .5, C.steel, 6); at(l, -4 + i * 1.6, .2, 4); g.add(l); }
    const oven = rbox(1.7, 1.15, 1.2, '#5b625f', .12); at(oven, .2, 1.05, 4); g.add(oven);
    const mouth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .5), new THREE.MeshBasicMaterial({ color: '#ff9a3c' })); at(mouth, .2, .92, 4.61); g.add(mouth); g.userData.mouth = mouth;
    const vent = cyl(.12, .12, .5, C.steel, 8); at(vent, .2, 1.85, 4); g.add(vent);
    const raw = () => { const r = new THREE.Group(); const a = cyl(.3, .3, .26, '#f3e3c3', 16); a.position.y = .13; r.add(a); r.scale.setScalar(.9); return r; };
    const cakes = []; for (let i = 0; i < 7; i++) { const c = new THREE.Group(); const b = cake(.9), r = raw(); c.add(b, r); c.userData.b = b; c.userData.r = r; c.position.set(-4.3 + i * 1.3, .73, 4); cakes.push(c); g.add(c); }
    g.userData.cakes = cakes;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .6), new THREE.MeshBasicMaterial({ map: textTex('ПРОИЗВОДСТВО', '#1f5f38', '#fff', 1024, 180, '700 78px Unbounded, Arial') })); at(sign, -2.4, 2.75, 3.13); g.add(sign);
    g.add(person(C.green, -3.2, 4.9, 0), person('#c98b2b', 1.4, 4.9, .3), person(C.green, 3.8, 4.8, -.2));
    S.shop.top = 5.2; }
  // 5. Лаборатории — колба на крыше
  { const g = st('labs', 11, -7);
    const body = rbox(4.4, 2.4, 3.2, '#ffffff'); body.position.y = 1.2; g.add(body);
    const band = rbox(4.45, .35, 3.25, '#3f8f7a', .05); band.position.y = 1.9; g.add(band);
    windows(g, 4, .6, 1, 4, 1.62, .9);
    const fg = new THREE.Group(); const glassM = new THREE.MeshLambertMaterial({ color: '#cfeff3', transparent: true, opacity: .7 });
    const bulb = sph(.9, null, glassM, 20); bulb.position.y = .9; const neck = cyl(.28, .32, .9, null, 14, glassM); neck.position.y = 2; const liq = sph(.7, '#7fd1a6', null, 16); liq.scale.y = .55; liq.position.y = .6;
    fg.add(liq, bulb, neck); at(fg, 0, 2.4, 0); g.add(fg); g.userData.bubble = liq;
    const bubbles = []; for (let i = 0; i < 7; i++) { const bb = sph(.06, '#e9fff4', null, 6); bb.castShadow = false; bb.userData.o = Math.random(); bb.userData.x = (Math.random() - .5) * .7; bb.userData.z = (Math.random() - .5) * .7; fg.add(bb); bubbles.push(bb); } g.userData.bubbles = bubbles;
    g.add(person('#ffffff', -1.5, 2.2, .4)); S.labs.top = 5.6; }
  // 6. Склады — холодильные камеры и коробки
  { const g = st('store', 13, .4);
    const body = rbox(4, 2.6, 3.6, '#eef3f4'); body.position.y = 1.3; g.add(body);
    const rf = rbox(4.3, .25, 3.9, '#9fb7c6', .08); rf.position.y = 2.7; g.add(rf);
    const door = rbox(1.6, 1.9, .08, '#c9d6dc', .04); at(door, -.6, .95, 1.86); g.add(door); g.userData.door = door;
    const gap = rbox(1.6, 1.9, .04, '#33403b', .02); at(gap, -.6, .95, 1.8); g.add(gap);
    const cart = new THREE.Group(); const base = rbox(.9, .12, .6, C.black, .03); base.position.y = .25; cart.add(base); for (let i = 0; i < 2; i++) { const bx = crate('#d9b47a', .38); bx.position.set(-.2 + i * .4, .5, 0); cart.add(bx); }
    const wheel = cyl(.1, .1, .64, '#222', 8); wheel.rotation.x = Math.PI / 2; wheel.position.y = .1; cart.add(wheel); g.add(cart); g.userData.cart = cart;
    const pusher = person(C.green, 0, 0, Math.PI); pusher.userData.bob = undefined; g.add(pusher); g.userData.pusher = pusher;
    const snow = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), new THREE.MeshBasicMaterial({ map: textTex('❄', '#eef3f4', '#6c8fc7', 128, 128, '96px Arial') })); at(snow, 1.1, 1.6, 1.82); g.add(snow);
    for (let i = 0; i < 5; i++) { const k = crate('#d9b47a', .55); at(k, -1.2 + (i % 3) * .6, .22 + Math.floor(i / 3) * .45, 2.7); g.add(k); }
    S.store.top = 3.6; }
  // 7. Торговая точка — кафе Safia с маркизой
  { const g = st('retail', 12.5, 8);
    const body = rbox(4.6, 2.4, 3.4, C.cream); body.position.y = 1.2; g.add(body);
    const rf = rbox(4.9, .3, 3.7, C.green, .1); rf.position.y = 2.5; g.add(rf);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .6), new THREE.MeshBasicMaterial({ map: textTex('Safia', '#1f5f38', '#ffffff', 512, 128, 'italic 700 84px Georgia, serif'), transparent: true })); at(sgn, 0, 2.95, .4); g.add(sgn);
    const shopW = rbox(3.6, 1.2, .08, null, .03, winMat); at(shopW, 0, 1.15, 1.72); g.add(shopW);
    for (let i = 0; i < 8; i++) { const a = rbox(.56, .06, 1, i % 2 ? '#ffffff' : C.green, .02); a.rotation.x = .45; at(a, -1.96 + i * .56, 1.95, 2.1); g.add(a); }
    for (let i = 0; i < 2; i++) { const t = new THREE.Group(); const leg = cyl(.04, .04, .6, C.black, 6); leg.position.y = .3; const top = cyl(.35, .35, .05, '#fff', 14); top.position.y = .62; const c = cake(.45); c.position.y = .64; t.add(leg, top, c); at(t, -1.2 + i * 2.4, 0, 3.3); g.add(t); }
    g.add(person('#e98a9b', -.2, 3.4, Math.PI * .9), person('#6c8fc7', .6, 3.6, Math.PI * 1.1));
    S.retail.top = 3.6; }
  // 8. Приёмка возвратов и списаний — ангар, конвейер с ящиками из магазинов, 4 направления сортировки
  { const g = st('returns', 4, 7.6);
    const body = rbox(5.8, 2.4, 3, C.wall); at(body, 0, 1.2, -1.2); g.add(body);
    const roofG = geo('hangar', () => new THREE.CylinderGeometry(1.62, 1.62, 6.1, 20, 1, false, 0, Math.PI));
    const roof = new THREE.Mesh(roofG, mat('#2f7d4f')); roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.rotation.order = 'YZX';
    roof.rotation.set(0, 0, 0); roof.rotateZ(Math.PI / 2); roof.rotateX(Math.PI / 2); roof.scale.set(1, 1, .55); at(roof, 0, 2.4, -1.2); roof.castShadow = roof.receiveShadow = true; g.add(roof);
    const door = rbox(2.6, 1.7, .08, '#3d4643', .04); at(door, -.9, .85, .32); g.add(door);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .5), new THREE.MeshBasicMaterial({ map: textTex('ПРИЁМКА ВОЗВРАТОВ', '#2f7d4f', '#fff', 1024, 140, '700 64px Unbounded, Arial') })); at(sign, .4, 2.05, .33); g.add(sign);
    // роликовый конвейер вдоль фасада: ящики приезжают с торговых точек
    const belt = rbox(5.2, .22, .7, '#3a3a3a', .06); at(belt, .2, .5, 1.05); g.add(belt);
    for (let i = 0; i < 7; i++) { const leg = cyl(.04, .04, .4, C.steel, 6); at(leg, -2.2 + i * .75, .2, 1.05); g.add(leg); }
    const crates = []; for (let i = 0; i < 4; i++) { const k = crate('#f1e2c4', .5); at(k, 2.6 - i * 1.4, .82, 1.05); crates.push(k); g.add(k); }
    g.userData.crates = crates;
    // четыре направления: утилизация, столовая к чаю, продажа персоналу, реставрация
    [['#4a4f4c', 'УТИЛИЗАЦИЯ'], [C.wood, 'СТОЛОВАЯ'], [C.green, 'ПЕРСОНАЛУ'], [C.blue, 'РЕСТАВРАЦИЯ']].forEach(([c, t], i) => {
      const x = -2.25 + i * 1.5; const b = rbox(1.1, .9, .9, c, .1); at(b, x, .45, 2.35); g.add(b);
      const lid = rbox(1.14, .08, .94, '#ffffff', .03); at(lid, x, .92, 2.35); g.add(lid);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(1, .24), new THREE.MeshBasicMaterial({ map: textTex(t, '#ffffff', '#15211b', 512, 120, '700 52px Unbounded, Arial') })); at(lb, x, .55, 2.81); g.add(lb);
    });
    // трое на сортировке, лицом к конвейеру
    const sorters = [person(C.green, -1.5, 1.75, Math.PI), person(C.green, 0, 1.75, Math.PI), person('#245a44', 1.5, 1.75, Math.PI)];
    sorters.forEach(p => { const box = crate('#f1e2c4', .3); box.position.set(0, .95, .32); box.visible = false; p.add(box); p.userData.box = box; g.add(p); }); g.userData.sorters = sorters;
    S.returns.top = 3.9; }
  // 9. Офис ДКК-1 — несоответствия, документы, SAP
  { const g = st('office', -10.5, 7);
    const body = rbox(5, 3.8, 3.6, C.wall); body.position.y = 1.9; g.add(body);
    const rf = rbox(5.3, .3, 3.9, C.green, .1); rf.position.y = 3.9; g.add(rf);
    windows(g, 4.6, .7, 2, 5, 1.82, 1.1);
    const pole = cyl(.05, .05, 2.4, C.steel, 6); at(pole, 2, 5.2, -1.2); g.add(pole);
    const flag = rbox(1, .6, .04, C.green2, .02); at(flag, 2.52, 6, -1.2); g.add(flag); g.userData.flag = flag;
    for (let i = 0; i < 5; i++) { const d = rbox(.6, .06, .8, i % 2 ? '#ffffff' : '#f3efe6', .02); at(d, 3.2, .06 + i * .07, 1.4, i * .1); g.add(d); }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .5), new THREE.MeshBasicMaterial({ map: textTex('ОФИС ДКК', '#2a2a2a', '#fff', 1024, 210, '700 96px Unbounded, Arial') })); at(sign, 0, 3.35, 1.82); g.add(sign);
    g.add(person(C.green, 1.2, 2.5, .3)); S.office.top = 6.6; }

  // ---------- Деревья, фонари, грузовики ----------
  const trees = [];
  [[-17, -11, 1.2, 1], [-16.5, 10.5, 1, 0], [-12, -11.5, .9, 0], [-1, 11.5, 1.1, 1], [8, 12, .9, 0], [17, -11, 1.2, 1], [17.2, 4, 1, 0], [6.5, -11.6, .8, 1], [-17.2, 1, 1.1, 0], [16.5, 11.5, .9, 1], [-6, 11.6, .8, 0], [-3.5, -7.8, .8, 1]].forEach(([x, z, s, k]) => { const t = tree(x, z, s, k); trees.push(t); world.add(t); });
  [[-5, 1.2], [1, 6.6], [8.5, 3.6], [-14, 3], [9, -10]].forEach(([x, z]) => { const l = lamp(x, z); trees.push(l); world.add(l); });
  function truck(color) {
    const g = new THREE.Group(); const cab = rbox(.9, .9, 1, '#ffffff', .12); at(cab, .9, .6, 0); const box = rbox(1.8, 1.2, 1.1, color, .1); at(box, -.5, .75, 0);
    const lg = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .4), new THREE.MeshBasicMaterial({ map: textTex('Safia', color, '#ffffff', 256, 80, 'italic 700 52px Georgia, serif') })); at(lg, -.5, .8, .56); g.add(lg);
    const w = cyl(.2, .2, 1.15, '#222', 10); w.rotation.x = Math.PI / 2; const w1 = w.clone(); at(w, -.9, .2, 0); at(w1, .8, .2, 0); w.rotation.x = w1.rotation.x = Math.PI / 2; g.add(cab, box, w, w1);
    for (const z of [-.3, .3]) { const hl = sph(.08, null, headMat, 8); hl.castShadow = false; at(hl, 1.36, .55, z); g.add(hl); }
    return g;
  }
  const truck1 = truck(C.green); world.add(truck1);
  const van = truck('#c98b2b'); van.scale.setScalar(.85); world.add(van);

  // ---------- Маршрут качества ----------
  const routeOrder = D.route.map(r => r.id);
  const front = { supplier: [-13.6, -2.4], intake: [-7.5, .6], gate: [-3.2, 6.6], shop: [3, 1.6], labs: [9.2, -3.4], store: [12.4, 3.4], retail: [9.6, 11], returns: [4, 11.6], office: [-6, 10.6] };
  const pts = routeOrder.map(id => new THREE.Vector3(front[id][0], .12, front[id][1]));
  pts.push(new THREE.Vector3(-15.6, .12, 4.5));
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', .5);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 400, .16, 6, true), new THREE.MeshLambertMaterial({ color: '#ffffff' })); tube.scale.y = .25; tube.receiveShadow = true; world.add(tube);
  const DOTS = 70; const dotGeo = new THREE.SphereGeometry(.17, 10, 8); const dots = new THREE.InstancedMesh(dotGeo, new THREE.MeshLambertMaterial({ color: '#ffffff' }), DOTS); dots.castShadow = false; world.add(dots);
  const stationT = routeOrder.map((_, i) => i / pts.length);
  const TC = {}; const teamColor = id => (TC[id] ||= new THREE.Color(D.teams[D.route.find(r => r.id === id).team].color)); const WHITE = new THREE.Color('#ffffff');
  const tmpM = new THREE.Matrix4(), tmpC = new THREE.Color();
  // круги-площадки под станциями
  routeOrder.forEach((id, i) => { const ring = new THREE.Mesh(new THREE.RingGeometry(.45, .75, 28), new THREE.MeshBasicMaterial({ color: teamColor(id), side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.copy(pts[i]).setY(.16); world.add(ring); S[id].ring = ring; S[id].pad = pts[i]; });
  // ---------- Продукт-герой: проходит маршрут и меняется на каждой станции ----------
  // Мешок муки → проверенный мешок → тесто → торт → торт на анализе → коробка → торт у гостя → возврат → документ
  const hero = new THREE.Group(); world.add(hero);
  const forms = [];
  const tag = (color, x, y, z) => { const t = rbox(.16, .2, .03, color, .02); t.position.set(x, y, z); return t; };
  { // 0 мешок от поставщика
    const g = new THREE.Group(); const b = rbox(.46, .56, .34, '#fffaf0', .16); b.position.y = .28; const tie = cyl(.07, .1, .1, '#c9b48f', 8); tie.position.y = .6;
    const band = rbox(.47, .1, .35, '#a2552f', .03); band.position.y = .3; g.add(b, tie, band); forms.push(g); }
  { // 1 мешок с зелёной биркой «проверено»
    const g = forms[0].clone(); g.add(tag('#2f9a55', .24, .38, .12)); forms.push(g); }
  { // 2 тесто в миске
    const g = new THREE.Group(); const bowl = new THREE.Mesh(new THREE.SphereGeometry(.34, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(C.steel, { side: THREE.DoubleSide })); bowl.position.y = .34;
    const d = sph(.27, '#f1dcb2', null, 14); d.scale.y = .55; d.position.y = .3; g.add(bowl, d); forms.push(g); }
  { // 3 торт
    const g = cake(1); forms.push(g); }
  { // 4 торт на лабораторной проверке: рядом пробирка
    const g = cake(1); const tube = cyl(.05, .05, .36, '#cfeff3', 10); tube.position.set(.36, .18, .1); const liq = cyl(.045, .045, .14, '#7fd1a6', 10); liq.position.set(.36, .08, .1); g.add(tube, liq); forms.push(g); }
  { // 5 коробка с тортом
    const g = new THREE.Group(); const b = rbox(.62, .4, .62, '#ffffff', .05); b.position.y = .2; const r1 = rbox(.64, .41, .09, C.green, .02); r1.position.y = .2; const r2 = rbox(.09, .41, .64, C.green, .02); r2.position.y = .2;
    const bow = sph(.08, C.green, null, 8); bow.position.y = .43; g.add(b, r1, r2, bow); forms.push(g); }
  { // 6 торт на тарелке у гостя
    const g = new THREE.Group(); const plate = cyl(.42, .36, .04, '#ffffff', 22); plate.position.y = .02; const c = cake(.9); c.position.y = .04; g.add(plate, c); forms.push(g); }
  { // 7 возврат: коробка с красной биркой
    const g = forms[5].clone(); g.add(tag(C.berry, .33, .3, .2)); forms.push(g); }
  { // 8 документ: планшет с листом
    const g = new THREE.Group(); const board = rbox(.5, .04, .64, '#3a3a3a', .03); board.position.y = .03; const paper = rbox(.42, .02, .54, '#ffffff', .01); paper.position.y = .06;
    for (let l = 0; l < 4; l++) { const line = rbox(.3, .005, .025, '#9aa5a0', .002); line.position.set(-.03, .072, -.16 + l * .1); g.add(line); }
    const clip = rbox(.18, .05, .08, C.steel, .02); clip.position.set(0, .08, -.3); g.add(board, paper, clip); forms.push(g); }
  forms.forEach((g, i) => { g.visible = i === 0; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); hero.add(g); });
  const heroShadow = new THREE.Mesh(new THREE.CircleGeometry(.42, 24), new THREE.MeshBasicMaterial({ color: '#1b2a20', transparent: true, opacity: .2, depthWrite: false }));
  heroShadow.rotation.x = -Math.PI / 2; world.add(heroShadow);
  const HS = 1.8; hero.scale.setScalar(HS);
  const hp = new THREE.Vector3(), ht = new THREE.Vector3(); let heroForm = 0, heroIntro = 1;
  function updateHero(f, i, k) {
    // f: 0 — обзор, 1..N — станции. Пока обзор, продукт ждёт у поставщика
    const g = Math.max(0, f - 1); const si = Math.min(N - 1, Math.floor(g)); const kk = f <= 1 ? 0 : ease(g - si);
    const u = (si + (si === N - 1 ? 0 : kk)) / pts.length;
    curve.getPoint(u, hp); curve.getTangent(u, ht);
    const moving = si < N - 1 ? Math.sin(kk * Math.PI) : 0;
    hero.position.set(hp.x, .2 + moving * 1.15, hp.z);
    hero.rotation.y = Math.atan2(ht.x, ht.z);
    hero.rotation.x = moving * .18 * (kk < .5 ? 1 : -1);
    const form = Math.min(N - 1, Math.round(si + kk)); // смена формы на середине прыжка, когда продукт в воздухе
    if (form !== heroForm) { forms[heroForm].visible = false; forms[form].visible = true; heroForm = form; }
    const pop = 1 - .35 * Math.exp(-Math.pow((kk - .5) / .09, 2)) * (si < N - 1 ? 1 : 0);
    hero.scale.setScalar(HS * pop * heroIntro);
    heroShadow.position.set(hp.x, .19, hp.z); heroShadow.scale.setScalar((1 - moving * .45) * heroIntro);
    heroShadow.material.opacity = .22 - moving * .12;
  }


  // ---------- Подписи ----------
  const labels = {};
  D.route.forEach(r => {
    const t = D.teams[r.team]; const el = document.createElement('button'); el.type = 'button'; el.className = 'label';
    el.innerHTML = `<i style="background:${t.color}">${r.n}</i><span>${r.title}</span>`; el.setAttribute('aria-label', `Шаг ${r.n}: ${r.title}`);
    el.addEventListener('click', () => goTo(r.id)); el.addEventListener('mouseenter', () => setHover(r.id)); el.addEventListener('mouseleave', () => setHover(null));
    labelsEl.append(el); labels[r.id] = el;
  });
  const shopLabel = labels.shop.querySelector('span');

  // ---------- Камера и виды ----------
  const steps = [...document.querySelectorAll('#steps .step')];
  const N = routeOrder.length;
  function overview() {
    const a = camera.aspect; const far = a < .8 ? 1.5 : a < 1.2 ? 1.3 : 1;
    const wide = a >= 1.2; const shift = wide ? Math.min(20, 14 + (a - 1.2) * 8) : 0; return { p: new THREE.Vector3(wide ? -shift * .5 : 0, (wide ? 47 : 36) * far, (wide ? 55 : 43) * far), t: new THREE.Vector3(-shift, 0, wide ? 2 : -13) };
  }
  function viewFor(id) {
    const s = S[id]; const a = camera.aspect; const k = a < .8 ? 1.65 : a < 1.2 ? 1.25 : 1;
    const t = s.pos.clone(); t.y = 1.4;
    if (a >= 1.2) t.x -= 5.6; // карточка слева — объект правее
    else t.z += 7, t.y -= 1.6; // карточка снизу — станция и продукт выше карточки
    const p = s.pos.clone().add(new THREE.Vector3(4, 13, 18.5).multiplyScalar(k));
    if (id === 'shop') p.add(new THREE.Vector3(1, 6, 8));
    return { p, t };
  }
  let views = [], camCurve, tgtCurve;
  // Камера летит по одной гладкой кривой через все точки обзора, а не по прямым отрезкам
  const computeViews = () => {
    views = [overview(), ...routeOrder.map(viewFor)];
    camCurve = new THREE.CatmullRomCurve3(views.map(v => v.p), false, 'centripetal', .5);
    tgtCurve = new THREE.CatmullRomCurve3(views.map(v => v.t), false, 'centripetal', .5);
  };
  const state = { prog: 0 }; let shown = 0;
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(), par = new THREE.Vector2(), parT = new THREE.Vector2();
  const ease = k => k * k * k * (k * (k * 6 - 15) + 10); // smootherstep: камера задерживается у станций
  let disp = 0;
  function applyCamera(time, dt) {
    disp = reduced ? state.prog : disp + (state.prog - disp) * (1 - Math.exp(-dt * 7));
    if (Math.abs(state.prog - disp) > .0005) kick();
    const f = Math.max(0, Math.min(N, disp)); const i = Math.min(N - 1, Math.floor(f)); const k = ease(f - i);
    const u = (i + k) / N;
    camCurve.getPoint(u, camPos); tgtCurve.getPoint(u, camTgt);
    camPos.y += Math.sin(k * Math.PI) * 2.2; // небольшая дуга между станциями
    updateHero(f, i, k);
    const sway = reduced ? 0 : (1 - Math.min(1, f)) * Math.sin(time * .00012) * 3;
    par.lerp(parT, .06);
    camera.position.set(camPos.x + sway + par.x * 1.6, camPos.y + par.y * .8, camPos.z);
    camera.lookAt(camTgt);
  }

  // ---------- Активная станция ----------
  const prog = [...document.querySelectorAll('#progress button')];
  prog.forEach((b, i) => b.addEventListener('click', () => i === 0 ? window.scrollTo({ top: document.getElementById('tour').offsetTop, behavior: reduced ? 'auto' : 'smooth' }) : goTo(routeOrder[i - 1])));
  let active = null, hover = null;
  function setActive(idx) {
    if (idx === shown) return; shown = idx; active = idx > 0 ? routeOrder[idx - 1] : null;
    steps[idx]?.classList.add('live');
    prog.forEach((s, i) => { s.classList.toggle('on', i === idx); s.setAttribute('aria-current', i === idx ? 'step' : 'false'); });
    Object.entries(labels).forEach(([id, el]) => { el.classList.toggle('on', id === active); el.classList.toggle('dim', !!active && id !== active); });
    kick();
  }
  function setHover(id) { hover = id; canvas.style.cursor = id ? 'pointer' : ''; Object.entries(labels).forEach(([k, el]) => el.classList.toggle('on', k === id || k === active)); kick(); }
  function goTo(id) {
    const el = document.getElementById('step-' + id); if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  }

  // ---------- Смена: день/ночь ----------
  const shift = { v: 0 };
  const dayBtn = document.querySelector('[data-shift=day]'), nightBtn = document.querySelector('[data-shift=night]');
  const dayHemi = [new THREE.Color(0xfff6e6), new THREE.Color(0xc9b48f)], nightHemi = [new THREE.Color(0x4f5f92), new THREE.Color(0x1b2236)];
  const daySun = new THREE.Color(0xfff0d6), nightSun = new THREE.Color(0x9fb4ff);
  function applyShift() {
    const v = shift.v;
    hemi.color.copy(dayHemi[0]).lerp(nightHemi[0], v); hemi.groundColor.copy(dayHemi[1]).lerp(nightHemi[1], v); hemi.intensity = (HQ ? 1.1 : 1.7) - v * (HQ ? .75 : 1.05); if (HQ) scene.environmentIntensity = .5 * (1 - v * .8);
    sun.color.copy(daySun).lerp(nightSun, v); sun.intensity = 2.6 - v * 2.05;
    const ramp = (o) => Math.min(1, Math.max(0, (v - o) / .45));
    winMats.forEach((m, i) => { m.emissiveIntensity = ramp(.1 + i * .13) * 1.6; });
    lamps.forEach(l => { const k = ramp(.2 + (l.userData.x + 18) / 36 * .3); l.intensity = k * 6; l.userData.bulb.material.emissiveIntensity = k * 2.4; });
    headMat.emissiveIntensity = ramp(.35) * 2; bulbMat.emissiveIntensity = v * 2.2;
    const a = v * Math.PI * .85; sun.position.set(14 * Math.cos(a) - 6 * Math.sin(a), 26 - v * 6, 12 * Math.cos(a) + 4 * Math.sin(a));
    kick();
  }
  function setShift(night, animate = true) {
    document.documentElement.classList.toggle('night', night);
    dayBtn.setAttribute('aria-pressed', !night); nightBtn.setAttribute('aria-pressed', night);
    shopLabel.textContent = night ? 'Цех · ночью ДКК-4' : 'Цех · днём ДКК-3';
    try { sessionStorage.setItem('dkk-shift', night ? 'night' : 'day'); } catch { }
    if (animate && !reduced) gsap.to(shift, { v: night ? 1 : 0, duration: 1.4, ease: 'power2.inOut', onUpdate: applyShift }); else { shift.v = night ? 1 : 0; applyShift(); }
  }
  dayBtn.addEventListener('click', () => setShift(false)); nightBtn.addEventListener('click', () => setShift(true));
  let saved = null; try { saved = sessionStorage.getItem('dkk-shift'); } catch { }
  const h = window.DKKSite?.tashkentHour?.() ?? new Date().getHours();
  setShift(saved ? saved === 'night' : (h >= 20 || h < 8), false);

  // ---------- Наведение и клики по 3D ----------
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect(); mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera); const hit = ray.intersectObjects(stationGroups, true)[0];
    let o = hit?.object; while (o && !o.userData.station) o = o.parent; return o?.userData.station || null;
  }
  stage.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { parT.set((e.clientX / innerWidth - .5), -(e.clientY / innerHeight - .5)); kick(); }
    if (e.target !== canvas) return; const id = pick(e); if (id !== hover) setHover(id);
  });
  canvas.addEventListener('click', e => { const id = pick(e); if (id) goTo(id); });

  // ---------- Скролл ----------
  ScrollTrigger.create({
    trigger: '#steps', start: 'top top', end: 'bottom bottom', scrub: reduced ? true : .9,
    onUpdate: self => { state.prog = self.progress * N; stage.style.setProperty('--hero', Math.max(0, 1 - state.prog * 1.6).toFixed(3)); setActive(Math.round(state.prog)); kick(); },
  });

  // ---------- Постобработка: эффект макета (только на мощных устройствах) ----------
  let composer = null, passH = null, passV = null; const focusV = new THREE.Vector3(); let focusY = .5;
  if (HQ && !reduced) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    passH = new ShaderPass(TiltShift); passV = new ShaderPass(TiltShift);
    composer.addPass(passH); composer.addPass(passV); composer.addPass(new OutputPass());
    passV.uniforms.vignette.value = .5;
  }
  // Автоподстройка: если кадр дольше ~28 мс в среднем, сначала отключаем эффект макета, потом снижаем разрешение
  let slow = 0, frames = 0, degraded = 0;
  function watchPerf(dt) {
    if (forceHQ || reduced || dt <= 0 || dt > .25) return;
    frames++; slow = slow * .9 + (dt > .028 ? 1 : 0) * .1;
    if (frames > 40 && slow > .6) {
      frames = 0; slow = 0; degraded++;
      if (composer) { composer.dispose?.(); composer = null; }
      else if (degraded > 1 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); renderer.shadowMap.enabled = false; resize(); }
    }
  }
  function render(dt) {
    watchPerf(dt);
    if (!composer) { renderer.render(scene, camera); return; }
    // фокус следует за активной станцией (или центром острова в обзоре)
    const id = active || hover; focusV.copy(id ? S[id].pad : hero.position); focusV.y = .5; focusV.project(camera);
    const target = Math.min(.85, Math.max(.15, (focusV.y + 1) / 2));
    focusY += (target - focusY) * Math.min(1, dt * 4);
    const w = stage.clientWidth, h = stage.clientHeight, px = renderer.getPixelRatio();
    const amt = state.prog < .5 ? 1.4 : 2.1; // в обзоре размытие мягче
    passH.uniforms.dir.value.set(1 / (w * px), 0); passV.uniforms.dir.value.set(0, 1 / (h * px));
    for (const p of [passH, passV]) { p.uniforms.focus.value = focusY; p.uniforms.amount.value = amt * px; p.uniforms.band.value = state.prog < .5 ? .22 : .13; }
    composer.render(dt);
  }

  // ---------- Размер ----------
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); composer?.setPixelRatio(renderer.getPixelRatio()); composer?.setSize(w, h); camera.aspect = w / h; camera.fov = camera.aspect < .8 ? 38 : 30; camera.updateProjectionMatrix(); computeViews(); kick();
  }
  new ResizeObserver(resize).observe(stage); resize();

  // ---------- Цикл ----------
  const timer = new THREE.Timer(); timer.connect?.(document);
  const v3 = new THREE.Vector3();
  function kick() { idleUntil = performance.now() + 1200; if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); }
  // ---------- Люди, которые ходят по делу ----------
  const walkers = [];
  function walker(pts2, uniform, speed, carry) {
    const p = person(uniform); p.userData.bob = undefined; if (carry) { carry.position.set(.28, .78, .12); p.add(carry); }
    world.add(p); const path = new THREE.CatmullRomCurve3(pts2.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
    walkers.push({ p, path, len: path.getLength(), speed, off: Math.random() }); return p;
  }
  { const swab = cyl(.04, .04, .3, '#cfeff3', 8); swab.rotation.z = .4;
    const clip = rbox(.26, .34, .03, '#3a3a3a', .02); const sack = rbox(.34, .42, .26, '#fffaf0', .12); sack.position.y = .2;
    walker([[-8.2, 9.7], [-2, 9.9], [-.2, 6], [.6, 2.4], [5.5, 2.4], [.8, 2.9], [-1.2, 6.2], [-2.6, 9.4]], C.green, .9, clip);   // ДКК-1: обход цеха
    walker([[10.4, -4.9], [8.4, -4.4], [8.3, -1.1], [9.9, -1.7]], '#ffffff', .55, swab);                                            // микробиолог со смывом
    walker([[9.4, 12.7], [12.2, 12.9], [14.6, 11.4], [12.3, 12.5]], '#e98a9b', .5);                                               // гость кафе
    walker([[10.2, 13], [12.8, 13.2], [15.2, 12], [12.6, 12.4]], '#6c8fc7', .42);                                                 // ещё гость
    walker([[-14.1, -5.1], [-12.2, -5.1], [-12.2, -9.6], [-14.1, -9.6]], '#a2552f', .6, sack);                                    // грузчик у поставщика
  }
  let bobbers = null; const wv = new THREE.Vector3(), wt = new THREE.Vector3();
  const sq = (x, d = .12) => { const r = (x % 1 + 1) % 1; return r < .5 ? THREE.MathUtils.smoothstep(r, 0, d) : 1 - THREE.MathUtils.smoothstep(r, .5, .5 + d); }; // плавная «ступенька» туда-обратно
  function animateWorld(t, dt) {
    if (reduced) return;
    const s = t * .001;
    if (!bobbers) { bobbers = []; world.traverse(o => { if (o.userData.bob !== undefined) bobbers.push(o); }); }
    // ходьба: позиция по кривой, поворот по направлению, шаг — покачивание
    for (const w of walkers) {
      const u = (w.off + s * w.speed / w.len) % 1; w.path.getPointAt(u, wv); w.path.getTangentAt(u, wt);
      w.p.position.set(wv.x, Math.abs(Math.sin(s * 9 + w.off * 9)) * .06, wv.z); w.p.rotation.y = Math.atan2(wt.x, wt.z); w.p.rotation.z = Math.sin(s * 9 + w.off * 9) * .05;
    }
    // входной контроль: лупа проходит над мешками, проверенный получает бирку
    { const ud = S.intake.group.userData; const k = (s * .18) % 1; const x = -2 + k * 3.6; ud.lens.position.set(x, 1.15 + Math.sin(s * 6) * .05, 3.1);
      ud.insp.position.x = x + .6; ud.insp.position.y = Math.abs(Math.sin(s * 7)) * .03;
      ud.tags.forEach((tg, i) => { const tx = -2 + i * 1.3; const seen = k > (tx + 2.2) / 3.6 ? 1 : 0; const sc = tg.scale.x + (Math.max(.001, seen) - tg.scale.x) * Math.min(1, dt * 10); tg.scale.setScalar(sc); }); }
    // санпропускник: очередь идёт через турникет, контролёр прокатывает ролик
    { const ud = S.gate.group.userData; ud.queue.forEach((p, i) => { const k = (s * .16 + i / ud.queue.length) % 1; // 0 — хвост, 1 — вошёл в цех
        const z = 4.2 - k * 4.6; p.position.set(2.6, Math.abs(Math.sin(s * 8 + i)) * .05, z); const fade = z < 0 ? Math.max(0, 1 + z / .6) : Math.min(1, (4.2 - z) / .4 + .001); p.scale.setScalar(1.05 * fade); });
      ud.roller.position.y = .55 + (Math.sin(s * 5) + 1) * .35; }
    // цех: сырые торты заходят в печь и выходят пропечёнными
    { const ud = S.shop.group.userData; ud.cakes.forEach((c, i) => { const x = -4.3 + ((i * 1.3 + s * .7) % 9.1); c.position.x = x; c.visible = x < 4.4; const baked = x > .3; c.userData.b.visible = baked; c.userData.r.visible = !baked; c.visible = c.visible && !(x > -.5 && x < 1); });
      ud.mouth.material.color.setHSL(.07, 1, .55 + Math.sin(s * 3) * .06); }
    // лаборатория: пузырьки поднимаются в колбе
    S.labs.group.userData.bubbles.forEach(b => { const k = (s * .35 + b.userData.o) % 1; b.position.set(b.userData.x * (1 - k * .6), .35 + k * 1.75, b.userData.z * (1 - k * .6)); b.scale.setScalar(1 - k * .5); });
    // склад: тележка завозит коробки, дверь отъезжает
    { const ud = S.store.group.userData; const k = sq(s * .09, .18); // 0 — у двери снаружи, 1 — внутри
      ud.cart.position.set(-.6, 0, 3.6 - k * 1.7); ud.pusher.position.set(-.6, Math.abs(Math.sin(s * 8)) * .04, 4.4 - k * 1.7); ud.cart.visible = ud.pusher.visible = k < .96;
      const open = Math.min(1, Math.max(0, (k - .25) / .3)); ud.door.position.x = -.6 + open * 1.55; }
    // возвраты: сортировщик берёт ящик с конвейера и поворачивается к своему контейнеру
    S.returns.group.userData.sorters.forEach((p, i) => { const k = sq(s * .22 + i * .33, .15); p.rotation.y = Math.PI - k * Math.PI; p.userData.box.visible = k > .5; p.position.y = Math.abs(Math.sin(s * 6 + i)) * .02; });
    for (let i = 0; i < DOTS; i++) {
      const u = (i / DOTS + s * .012) % 1; curve.getPointAt(u, v3); tmpM.makeTranslation(v3.x, .2, v3.z); dots.setMatrixAt(i, tmpM);
      let best = 0; for (let k = 0; k < stationT.length; k++) if (u >= stationT[k]) best = k; dots.setColorAt(i, tmpC.copy(teamColor(routeOrder[best])).lerp(WHITE, .15));
    }
    dots.instanceMatrix.needsUpdate = true; if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
    S.shop.group.userData.steam.forEach((p, i) => { const k = ((s * .25 + i / 4) % 1); p.position.y = 5.7 + k * 2.6; p.scale.setScalar(.6 + k * 1.1); p.material.opacity = .85 * (1 - k); });
    S.returns.group.userData.crates.forEach((k, i) => { const x = 2.6 - ((i * 1.4 + s * .45) % 5.4); k.position.x = x; k.visible = x > -2.6; });
    S.labs.group.userData.bubble.scale.y = .55 + Math.sin(s * 2) * .04;
    S.intake.group.userData.spin.rotation.y = s * .8;
    S.office.group.userData.flag.rotation.y = Math.sin(s * 2.2) * .25;
    bobbers.forEach(o => { o.position.y = Math.abs(Math.sin(s * 2 + o.userData.bob)) * .03; });
    // грузовик поставщика → склад, фургон → кафе
    const a = (s * .07) % 1, k1 = a < .5 ? a * 2 : 2 - a * 2; truck1.position.set(-16 + k1 * 9.5, 0, -11.2); truck1.rotation.y = a < .5 ? 0 : Math.PI;
    const b = (s * .06 + .3) % 1, k2 = b < .5 ? b * 2 : 2 - b * 2; van.position.set(8.2 + k2 * 0, 0, 2 + k2 * 6.5); van.rotation.y = b < .5 ? -Math.PI / 2 : Math.PI / 2;
    // подсветка активной/наведённой станции
    stationGroups.forEach(g => { const id = g.userData.station; const on = id === active || id === hover; const ty = on ? .22 : 0; g.position.y += (ty - g.position.y) * Math.min(1, dt * 8); S[id].ring.scale.setScalar(1 + (on ? .35 + Math.sin(s * 4) * .1 : 0)); });
  }
  const proj = new THREE.Vector3();
  function placeLabels() {
    const w = stage.clientWidth, h = stage.clientHeight;
    for (const id of routeOrder) {
      const el = labels[id]; proj.copy(S[id].pos); proj.y = S[id].top + .4; proj.applyMatrix4(world.matrixWorld).project(camera);
      const off = proj.z > 1 || proj.x < -1.1 || proj.x > 1.1 || proj.y < -1.1 || proj.y > 1.1;
      const sx = (proj.x + 1) / 2, sy = (1 - proj.y) / 2;
      const clear = camera.aspect >= 1.2 ? sx > .61 : sy > .58; // в обзоре — только там, где нет заголовка
      el.classList.toggle('hidden', off || (state.prog < .55 && id !== hover && !clear));
      el.style.transform = `translate(${((proj.x + 1) / 2 * w).toFixed(1)}px,${((1 - proj.y) / 2 * h).toFixed(1)}px) translate(-50%,-100%)`;
    }
  }
  function loop(now) {
    raf = 0; timer.update(now); const dt = Math.min(.05, timer.getDelta());
    animateWorld(now, dt); applyCamera(now, dt); render(dt); placeLabels();
    if (!raf && visible && !document.hidden && (!reduced || now < idleUntil)) raf = requestAnimationFrame(loop);
  }
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { rootMargin: '100px' }).observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  computeViews(); setActive(0); shown = -1; setActive(0); kick();

  // ---------- Сборка фабрики при первом появлении ----------
  // Здания поднимаются в порядке маршрута качества, следом прорисовывается дорожка, последним появляется продукт
  if (!reduced && scrollY < innerHeight * .5) {
    const tl = gsap.timeline({ onUpdate: kick, delay: .15 });
    const order = routeOrder.map(id => S[id].group);
    order.forEach(g => { g.scale.y = .001; });
    trees.forEach(t => { t.userData.s0 = t.scale.x; t.scale.setScalar(.001); });
    const hidden = [truck1, van, dots, ...routeOrder.map(id => S[id].ring)]; hidden.forEach(o => { o.visible = false; });
    const total = tube.geometry.index.count; tube.geometry.setDrawRange(0, 0);
    heroIntro = 0;
    order.forEach((g, i) => tl.to(g.scale, { y: 1, duration: .7, ease: 'back.out(1.4)' }, i * .1));
    const draw = { n: 0 };
    tl.to(draw, { n: total, duration: 1.4, ease: 'power1.inOut', onUpdate: () => tube.geometry.setDrawRange(0, Math.floor(draw.n / 3) * 3) }, .25);
    trees.forEach((t, i) => tl.to(t.scale, { x: t.userData.s0, y: t.userData.s0, z: t.userData.s0, duration: .45, ease: 'back.out(2)' }, .5 + (i % 6) * .07));
    tl.call(() => hidden.forEach(o => { o.visible = true; }), null, 1.55);
    const pop = { v: 0 };
    tl.to(pop, { v: 1, duration: .55, ease: 'back.out(2.4)', onUpdate: () => { heroIntro = pop.v; } }, 1.6);
  }
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
