/* =====================================================================
 * nativ3d.js — VISOR 3D ÚNICO dos motores NATIV (módulo ES, mesmo three do BIM). Só desenha: a cena vem pronta do
 * motor puro (sólidos, barras, pressão, cargas em CENTÍMETROS; y para cima). Nada aqui calcula nem muda o modelo.
 *
 *   window.Nativ3D.montar(elemento, cena) → { opcao(nome, ligado), montagem(), foto(), destruir() }
 *   Barra com `cor` (estrutura metálica): um material por cor; grupos "aco" e "deformada"; `etapa` (0, 1, 2…) com
 *   cena.etapas = quantas há → "Ver a execução" monta a estrutura nessa ordem (pilares, vigas, contraventamento).
 *   cena = { solidos:[{tipo:"prisma"|"cilindro"|"perfil" (pontos [x,y], z0, z1), base, topo, y0, y1, grupo:"concreto"|"lastro"|"pilar"}], barras:[{pontos, phi, grupo}],
 *            solo:{x,z (meia largura em cm), y (cota do topo), prof}, pressao:{p:{A,B (m), a,b,c (kPa)}, sigmaRef, y (cm, face de baixo do lastro)},
 *            cargas:[{x,y,z,texto,sobe,dir}], rotulos:[{x,y,z,texto}] }; sólido com cor = camada de solo (ou água, com opacidade)
 * opções: concreto (transparente), armadura, solo, pressao.
 * ===================================================================== */
import * as THREE from 'three';
import { OrbitControls } from '../bim/vendor/OrbitControls.js';
import { RoomEnvironment } from '../bim/vendor/RoomEnvironment.js';

const M = 0.01; /* cm → m */

function prisma(s) {
  const b = s.base, t = s.topo || s.base, pos = [], idx = [], n = b.length;
  for (const p of b) pos.push(p[0] * M, s.y0 * M, p[1] * M);
  for (const p of t) pos.push(p[0] * M, s.y1 * M, p[1] * M);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(i, n + i, j, j, n + i, n + j); }
  for (let i = 1; i < n - 1; i++) { idx.push(0, i, i + 1); idx.push(n, n + i + 1, n + i); }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  g = g.toNonIndexed(); g.computeVertexNormals();
  return g;
}
/* "perfil": contorno em elevação (x, y) esticado entre z0 e z1 — a escada é côncava, e o prisma (planta esticada em y,
   com a tampa em leque) não a representa */
function perfil(s) {
  const f = new THREE.Shape(s.pontos.map(function (p) { return new THREE.Vector2(p[0] * M, p[1] * M); }));
  const g = new THREE.ExtrudeGeometry(f, { depth: (s.z1 - s.z0) * M, bevelEnabled: false });
  g.translate(0, 0, s.z0 * M);
  return g;
}
/* "malha3": sólido das peças de aço do BIM (js/metalpeca.js solidos): contorno com furos entre z0 e z1, levado ao mundo
   pela função `ponto` (metros), deslocado por `off` — as ligações aparecem com furos, porcas e arruelas de verdade */
function malha3(s) {
  const cont = s.poli.map(p => new THREE.Vector2(p[0], p[1])), furos = (s.furos || []).map(f => f.map(p => new THREE.Vector2(p[0], p[1])));
  const tri = THREE.ShapeUtils.triangulateShape(cont, furos), todos = [cont].concat(furos), pts = [].concat(...todos), off = s.off || [0, 0, 0], pos = [];
  const V3 = (p, z) => { const w = s.ponto(p.x, p.y, z); return [w[0] - off[0], w[1] - off[1], w[2] - off[2]]; };
  for (const t of tri) { pos.push(...V3(pts[t[0]], s.z0), ...V3(pts[t[2]], s.z0), ...V3(pts[t[1]], s.z0)); pos.push(...V3(pts[t[0]], s.z1), ...V3(pts[t[1]], s.z1), ...V3(pts[t[2]], s.z1)); }
  for (const l of todos) for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length]; pos.push(...V3(a, s.z0), ...V3(b, s.z0), ...V3(b, s.z1), ...V3(a, s.z0), ...V3(b, s.z1), ...V3(a, s.z1)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return g;
}
function solidoGeo(s) {
  if (s.tipo === 'malha3') return malha3(s);
  if (s.tipo === 'perfil') return perfil(s);
  if (s.tipo === 'cilindro') { const g = new THREE.CylinderGeometry(s.r * M, s.r * M, (s.y1 - s.y0) * M, 40); g.translate(s.cx * M, (s.y0 + s.y1) / 2 * M, s.cz * M); return g; }
  return prisma(s);
}

/* barras como cilindros por trecho + esfera nas dobras (instanciadas: centenas de barras sem pesar) */
function barras(lista, mat) {
  const segs = [], juntas = [];
  for (const b of lista) {
    const r = Math.max(b.phi / 2 / 1000, 0.004);
    for (let i = 1; i < b.pontos.length; i++) segs.push([b.pontos[i - 1], b.pontos[i], r]);
    for (let i = 1; i < b.pontos.length - 1; i++) juntas.push([b.pontos[i], r]);
  }
  const grupo = new THREE.Group();
  const cil = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1), mat, Math.max(1, segs.length));
  const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), mx = new THREE.Matrix4();
  segs.forEach(([a, b, r], i) => {
    const va = new THREE.Vector3(a[0] * M, a[1] * M, a[2] * M), vb = new THREE.Vector3(b[0] * M, b[1] * M, b[2] * M), d = vb.clone().sub(va), L = d.length();
    q.setFromUnitVectors(up, L > 0 ? d.clone().divideScalar(L) : up);
    mx.compose(va.add(vb).multiplyScalar(0.5), q, new THREE.Vector3(r, Math.max(L, 1e-4), r));
    cil.setMatrixAt(i, mx);
  });
  cil.count = segs.length; cil.castShadow = true; grupo.add(cil);
  const esf = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), mat, Math.max(1, juntas.length));
  juntas.forEach(([p, r], i) => { mx.compose(new THREE.Vector3(p[0] * M, p[1] * M, p[2] * M), new THREE.Quaternion(), new THREE.Vector3(r, r, r)); esf.setMatrixAt(i, mx); });
  esf.count = juntas.length; grupo.add(esf);
  return grupo;
}

/* cor da pressão: azul (baixa) → amarelo → vermelho (σadm ou mais) */
function corPressao(f) {
  const c = new THREE.Color();
  if (f <= 0) return c.setRGB(0.55, 0.58, 0.62);
  return c.setHSL((1 - Math.min(1, f)) * 0.6, 0.85, 0.5);
}
/* superfície de pressão pendurada sob o lastro, com as 4 saias: sem as saias ela fica escondida pela própria sapata */
function pressaoMalha(p, sigmaRef, y) {
  /* p.vals = tensão em cada nó de uma malha nx × nz (radier); sem ela, o plano a + b·x + c·z da sapata */
  const nx = p.vals ? p.nx : 40, nz = p.vals ? p.nz : 40, pos = [], col = [], idx = [], alt = (p.vals ? Math.max(0.35, Math.max(p.A, p.B) * 0.12) : 0.35) / Math.max(sigmaRef, 1e-6);   /* no radier a profundidade do desenho cresce com o tamanho, senão some */
  const ox = p.x0 || 0;   /* centro da base fora da origem (muro de contenção: x começa no pé) */
  const poe = (x, yy, z, c) => { pos.push(x + ox, yy, z); col.push(c.r, c.g, c.b); return pos.length / 3 - 1; };
  const no = (x, z) => p.vals[Math.round((z + p.B / 2) / p.B * nz) * (nx + 1) + Math.round((x + p.A / 2) / p.A * nx)];
  const sig = (x, z) => Math.max(0, p.vals ? no(x, z) : p.a + p.b * x + p.c * z);
  /* p.B1/p.B2: largura variável ao longo de x (sapata trapezoidal) */
  const larg = x => p.B2 != null ? p.B1 + (p.B2 - p.B1) * (x + p.A / 2) / p.A : p.B;
  const pt = (i, k) => { const x = -p.A / 2 + p.A * i / nx, w = larg(x); return [x, -w / 2 + w * k / nz]; };
  for (let i = 0; i <= nx; i++) for (let k = 0; k <= nz; k++) { const [x, z] = pt(i, k), s = sig(x, z); poe(x, y - s * alt, z, corPressao(s / sigmaRef)); }
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const a = i * (nz + 1) + k, b = a + nz + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const saia = (lista) => {
    for (let i = 1; i < lista.length; i++) {
      const [x0, z0] = lista[i - 1], [x1, z1] = lista[i], s0 = sig(x0, z0), s1 = sig(x1, z1), c0 = corPressao(s0 / sigmaRef), c1 = corPressao(s1 / sigmaRef);
      const a = poe(x0, y, z0, c0), b = poe(x0, y - s0 * alt, z0, c0), c = poe(x1, y, z1, c1), d = poe(x1, y - s1 * alt, z1, c1); idx.push(a, b, c, c, b, d);
    }
  };
  /* ⚠ as saias em z percorrem nz, não nx: com nx ≠ nz (radier, muro) elas saíam além da peça */
  const lado = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i));
  saia(lado(nx, i => pt(i, 0))); saia(lado(nx, i => pt(i, nz))); saia(lado(nz, i => pt(0, i))); saia(lado(nz, i => pt(nx, i)));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }));
}

/* a câmera enquadra a PEÇA (concreto, aço e cargas), não o corte de solo: senão a fundação fica miúda ou um pilar alto sai cortado.
   Distância pelos 8 cantos da caixa projetados na vista (a esfera envolvente deixava a peça pequena no meio da tela). */
function enquadrar(cam, orbit, caixa) {
  const centro = caixa.getCenter(new THREE.Vector3()), dir = new THREE.Vector3(0.75, 0.55, 1).normalize();
  const dir0 = new THREE.Vector3(0, 1, 0), dirX = new THREE.Vector3().crossVectors(dir0, dir).normalize(), dirY = new THREE.Vector3().crossVectors(dir, dirX);
  const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect;
  let dist = 0;
  for (let i = 0; i < 8; i++) {
    const c = new THREE.Vector3(i & 1 ? caixa.max.x : caixa.min.x, i & 2 ? caixa.max.y : caixa.min.y, i & 4 ? caixa.max.z : caixa.min.z).sub(centro);
    dist = Math.max(dist, c.dot(dir) + Math.abs(c.dot(dirY)) / tv, c.dot(dir) + Math.abs(c.dot(dirX)) / th);
  }
  dist = (dist || 4) * 1.08;
  cam.position.copy(centro).add(dir.multiplyScalar(dist));
  cam.near = Math.max(0.02, dist / 100); cam.far = dist * 20; cam.updateProjectionMatrix();
  orbit.target.copy(centro); orbit.update();
}

function rotulo(texto, cor) {
  const cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.width = 512; cv.height = 96;
  c.font = 'bold 44px system-ui, sans-serif'; const w = Math.min(512, c.measureText(texto).width + 36);
  c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect((512 - w) / 2, 12, w, 72); c.fillStyle = cor || '#1d2733'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(texto, 256, 50);
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(1.2, 0.225, 1); s.renderOrder = 10;
  return s;
}

function montar(el, cena) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); }
  catch (e) { el.textContent = 'O 3D não abriu neste navegador (WebGL desligado). Os resultados continuam nas outras abas.'; return null; }
  const W = () => Math.max(200, el.clientWidth), H = () => Math.max(240, el.clientHeight || 420);
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(W(), H());
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf4f6f8);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(38, W() / H(), 0.05, 200);
  const sol = new THREE.DirectionalLight(0xffffff, 0.65); sol.position.set(3, 6, 4); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
  scene.add(sol); scene.add(new THREE.HemisphereLight(0xffffff, 0x8d7b68, 0.2));
  const g = { concreto: new THREE.Group(), armadura: new THREE.Group(), solo: new THREE.Group(), pressao: new THREE.Group(), lastro: new THREE.Group(), pilar: new THREE.Group(), cargas: new THREE.Group(), aco: new THREE.Group(), deformada: new THREE.Group() };
  Object.values(g).forEach(x => scene.add(x));
  const concMat = new THREE.MeshStandardMaterial({ color: 0x9ea3a8, roughness: 0.92, metalness: 0, envMapIntensity: 0.45, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const lastroMat = new THREE.MeshStandardMaterial({ color: 0xb8a988, roughness: 1, envMapIntensity: 0.4, transparent: true, opacity: cena.pressao ? 0.6 : 1 });
  const acoMat = new THREE.MeshStandardMaterial({ color: 0x8a4b38, roughness: 0.42, metalness: 0.85 });
  const aco2Mat = new THREE.MeshStandardMaterial({ color: 0x55606b, roughness: 0.4, metalness: 0.9 });
  for (const s of cena.solidos || []) {
    const grupo = s.grupo === 'lastro' ? g.lastro : (s.grupo === 'pilar' ? g.pilar : (s.grupo === 'solo' ? g.solo : (s.grupo === 'pressao' ? g.pressao : g.concreto)));
    const geo = solidoGeo(s), mesh = new THREE.Mesh(geo, s.cor ? new THREE.MeshStandardMaterial({ color: new THREE.Color(s.cor), roughness: 1, envMapIntensity: 0.3, transparent: s.opacidade < 1, opacity: s.opacidade || 1, depthWrite: !(s.opacidade < 1) }) : (s.grupo === 'lastro' ? lastroMat : concMat));
    mesh.receiveShadow = true; grupo.add(mesh);
    grupo.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x4a5158, transparent: true, opacity: 0.55 })));
  }
  const porCor = {};
  for (const b of cena.barras || []) if (b.cor) { const k = (b.grupo === 'deformada' ? 'deformada' : 'aco') + '|' + b.cor + '|' + (b.etapa || 0); (porCor[k] = porCor[k] || []).push(b); }
  for (const k of Object.keys(porCor)) {
    const [grupo, cor, etapa] = k.split('|');
    const m = barras(porCor[k], new THREE.MeshStandardMaterial({ color: new THREE.Color(cor), roughness: 0.5, metalness: 0.35, envMapIntensity: 0.55 }));
    m.userData.etapa = +etapa; g[grupo].add(m);
  }
  const b1 = (cena.barras || []).filter(b => !b.cor && b.grupo !== 'pilar'), b2 = (cena.barras || []).filter(b => !b.cor && b.grupo === 'pilar');
  if (b1.length) g.armadura.add(barras(b1, acoMat));
  if (b2.length) g.armadura.add(barras(b2, aco2Mat));
  const caixa = new THREE.Box3();
  for (const s of cena.solidos || []) { if (s.tipo === 'cilindro') { caixa.expandByPoint(new THREE.Vector3((s.cx - s.r) * M, s.y0 * M, (s.cz - s.r) * M)); caixa.expandByPoint(new THREE.Vector3((s.cx + s.r) * M, s.y1 * M, (s.cz + s.r) * M)); } else if (s.tipo === 'malha3') { const b = new THREE.Box3().setFromBufferAttribute(malha3(s).getAttribute('position')); caixa.union(b); } else if (s.tipo === 'perfil') { for (const p of s.pontos) { caixa.expandByPoint(new THREE.Vector3(p[0] * M, p[1] * M, s.z0 * M)); caixa.expandByPoint(new THREE.Vector3(p[0] * M, p[1] * M, s.z1 * M)); } } else for (const p of s.base) { caixa.expandByPoint(new THREE.Vector3(p[0] * M, s.y0 * M, p[1] * M)); caixa.expandByPoint(new THREE.Vector3(p[0] * M, s.y1 * M, p[1] * M)); } }
  for (const b of cena.barras || []) for (const p of b.pontos) caixa.expandByPoint(new THREE.Vector3(p[0] * M, p[1] * M, p[2] * M));
  const S = cena.solo;
  if (S) {
    /* solo em corte: as duas faces de trás e o fundo, para enxergar a fundação por dentro */
    const soloMat = new THREE.MeshStandardMaterial({ color: 0x9c7450, roughness: 1, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
    const hx = S.x * M, hz = S.z * M, yt = S.y * M, yb = -S.prof * M, alt = yt - yb;
    const paredeZ = new THREE.Mesh(new THREE.PlaneGeometry(2 * hx, alt), soloMat); paredeZ.position.set(0, yb + alt / 2, -hz);
    const paredeX = new THREE.Mesh(new THREE.PlaneGeometry(2 * hz, alt), soloMat); paredeX.rotation.y = Math.PI / 2; paredeX.position.set(-hx, yb + alt / 2, 0);
    const fundo = new THREE.Mesh(new THREE.PlaneGeometry(2 * hx, 2 * hz), new THREE.MeshStandardMaterial({ color: 0x7d5a3c, roughness: 1 })); fundo.rotation.x = -Math.PI / 2; fundo.position.y = yb;
    fundo.receiveShadow = true; g.solo.add(paredeZ, paredeX, fundo);
  }
  if (cena.pressao && cena.pressao.p) { const y = (cena.pressao.y || -5) * M - 0.004; g.pressao.add(pressaoMalha(cena.pressao.p, cena.pressao.sigmaRef, y)); caixa.expandByPoint(new THREE.Vector3(0, y - (cena.pressao.p.vals ? Math.max(0.3, Math.max(cena.pressao.p.A, cena.pressao.p.B) * 0.04) : 0.3), 0)); }
  const seta = Math.max(0.25, Math.min(0.7, caixa.getSize(new THREE.Vector3()).length() * 0.25)), k = Math.max(0.55, seta / 0.7, caixa.getSize(new THREE.Vector3()).y / 8, caixa.getSize(new THREE.Vector3()).x / 9);
  for (const c of cena.cargas || []) {
    /* sobe: true = reação (de baixo para cima, rótulo embaixo): é a carga que chega em cada estaca */
    /* dir: seta numa direção qualquer (vento na torre), com a PONTA em (x,y,z); sem dir, a carga vertical de sempre */
    if (c.dir) {
      const v = new THREE.Vector3(c.dir[0], c.dir[1], c.dir[2]).normalize(), l2 = Math.max(seta, k) * 0.7, ini = new THREE.Vector3(c.x * M, c.y * M, c.z * M).addScaledVector(v, -l2);
      g.cargas.add(new THREE.ArrowHelper(v, ini, l2, 0xd93025, l2 * 0.26, l2 * 0.17));
      if (c.texto) { const rd = rotulo(c.texto, '#a3201a'); rd.scale.multiplyScalar(k * 1.3); rd.position.copy(ini).addScaledVector(v, -0.6 * k); g.cargas.add(rd); caixa.expandByPoint(rd.position); }
      caixa.expandByPoint(ini); continue;
    }
    const sg = c.sobe ? -1 : 1, l = c.sobe ? seta * 0.7 : seta, de = new THREE.Vector3(c.x * M, c.y * M + sg * l, c.z * M);
    g.cargas.add(new THREE.ArrowHelper(new THREE.Vector3(0, -sg, 0), de, l, c.sobe ? 0x1b4f8a : 0xd93025, l * 0.26, l * 0.17));
    /* seta sem texto não ganha etiqueta: em 27/12/2026 saía uma caixinha branca vazia em cada uma */
    if (c.texto) { const r = rotulo(c.texto, c.sobe ? '#12365c' : '#a3201a'); r.scale.multiplyScalar(c.sobe ? k * 0.75 : k); r.position.set(de.x, de.y + sg * 0.16 * k, de.z); g.cargas.add(r); }
    caixa.expandByPoint(new THREE.Vector3(de.x, de.y + sg * 0.25 * k, de.z));
  }
  /* peça alta (estaca de 10 m) ou comprida (baldrame): o rótulo de 1,2 m fica ilegível, então cresce com a peça */
  const kr = Math.max(0.8, caixa.getSize(new THREE.Vector3()).y / 6, caixa.getSize(new THREE.Vector3()).x / 8);
  for (const t of cena.rotulos || []) {
    /* t.grupo: o rótulo some junto com a camada dele (o da deformada não fica solto com ela desligada) */
    const r = rotulo(t.texto, '#1d2733'); r.scale.multiplyScalar(kr * (t.escala || 1)); r.position.set(t.x * M, t.y * M, t.z * M); (g[t.grupo] || g.solo).add(r);
    caixa.expandByPoint(r.position.clone().add(new THREE.Vector3(0.6 * kr, 0, 0)));
  }
  const orbit = new OrbitControls(cam, renderer.domElement); orbit.enableDamping = false;
  enquadrar(cam, orbit, caixa);
  let mexeu = false; orbit.addEventListener('start', () => { mexeu = true; });

  let vivo = true, pedido = 0, anim = null;
  function desenhar() { if (vivo) renderer.render(scene, cam); }
  function quadro() { pedido = 0; if (!vivo) return; if (anim) { if (anim()) pedido = requestAnimationFrame(quadro); else anim = null; } desenhar(); }
  function pedir() { if (vivo && !pedido) pedido = requestAnimationFrame(quadro); }
  orbit.addEventListener('change', pedir);
  const obs = window.ResizeObserver ? new ResizeObserver(() => { if (!vivo) return; renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); if (!mexeu) enquadrar(cam, orbit, caixa); pedir(); }) : null;
  if (obs) obs.observe(el);
  desenhar();

  return {
    opcao(nome, ligado) {
      if (nome === 'concreto') { concMat.opacity = ligado ? 0.35 : 0.97; concMat.depthWrite = !ligado; concMat.needsUpdate = true; }
      else if (g[nome]) g[nome].visible = !!ligado;
      pedir();
    },
    /* sequência de execução: lastro → armadura da base → esperas → concretagem subindo → carga */
    montagem() {
      const t0 = performance.now(), dur = 5000, alt = (cena.alturaPeca || 100) * M;
      if (cena.etapas) {   /* estrutura metálica: as etapas entram uma a uma */
        anim = () => {
          const f = Math.min(1, (performance.now() - t0) / dur);
          g.aco.children.forEach(m => { m.visible = f >= (m.userData.etapa + 0.15) / cena.etapas; });
          if (f >= 1) { g.aco.children.forEach(m => { m.visible = true; }); return false; }
          return true;
        };
        pedir(); return;
      }
      const plano = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
      renderer.localClippingEnabled = true; concMat.clippingPlanes = [plano]; concMat.needsUpdate = true;
      anim = () => {
        const f = Math.min(1, (performance.now() - t0) / dur);
        g.lastro.visible = f > 0.05; g.armadura.visible = f > 0.2; g.armadura.position.y = f < 0.4 ? (0.4 - f) * 2 : 0;
        g.concreto.visible = f > 0.45; plano.constant = Math.max(0, (f - 0.45) / 0.4) * alt + 0.001; g.pilar.visible = f > 0.85; g.cargas.visible = f > 0.9;
        if (f >= 1) { concMat.clippingPlanes = null; concMat.needsUpdate = true; return false; }
        return true;
      };
      pedir();
    },
    foto() { desenhar(); return renderer.domElement.toDataURL('image/png'); },
    info() { return { barras: (cena.barras || []).length, grupos: Object.keys(g).filter(k => g[k].children.length) }; },
    destruir() {
      vivo = false; if (pedido) cancelAnimationFrame(pedido); if (obs) obs.disconnect(); orbit.dispose();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      pm.dispose(); renderer.dispose(); if (renderer.forceContextLoss) renderer.forceContextLoss();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}

window.Nativ3D = { montar };
