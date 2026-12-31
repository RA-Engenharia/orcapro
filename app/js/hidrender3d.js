/*RA:28952d8981f42586cbc80fd3a922980d:58f4358fc1bb5e210e9efb7bc39c7175*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) { return null; } } return null; }
function c(l) { return Array.isArray(l) ? l : []; }
function d(l) { return Math.round(l * 1e5) / 1e5; }
function e(l, m, n, o, p, q) {
if (!l || !l.pos || !l.idx || !l.pos.length) return null;
var r = { tipo: m, sis: n, cor: o, id: p, pos: Array.prototype.map.call(l.pos, d), nrm: Array.prototype.map.call(l.nrm, function (t) { return Math.round(t * 1000) / 1000; }), idx: Array.prototype.slice.call(l.idx) };
if (q) for (var s in q) r[s] = q[s];
return r;
}
function f(l, m, n) {
var o = l.length, p = [], q = [], r;
for (r = 0; r < o; r++) p.push(l[r][0], m, l[r][1]);
for (r = 0; r < o; r++) p.push(l[r][0], n, l[r][1]);
for (r = 1; r + 1 < o; r++) { q.push(0, r, r + 1); q.push(o, o + r + 1, o + r); }
for (r = 0; r < o; r++) { var s = (r + 1) % o; q.push(r, s, o + s); q.push(r, o + s, o + r); }
return { pos: p.map(d), idx: q };
}
var g = "#b9b9b9";
function h(l, m, n) {
n = n || {};
var o = b("BimInst", "./biminst.js"), p = b("HidGeo", "./biminstgeo.js"), q = b("HidCI", "./hidcigeo.js"), r = b("HidVentGeo", "./hidventgeo.js");
var s = { malhas: [], arq: [], louca: [], semMalha: [], vista: m.vista, aviso: [] };
if (!o || !p) { s.aviso.push("HidGeo/BimInst indisponíveis: sem malhas 3D."); return s; }
var t = n.cores || {}, u = n.corConexao || "#f4f1ea", v = n.corPeca || "#d8d8d8", w = n.corRegistro || "#6b6b6b";
var x = l.rede, y = n.lod || "perto", z = {}, A = {}, B = {}, C = {};
c(x.trechos).forEach(function (aa) { z[aa.id] = aa; });
var D = m.P;
var E = {}, F = [], G = {};
m.itens.forEach(function (aa) { if (aa.tipo === "conexao") G[aa.cx.id] = 1; });
c(x.conexoes).forEach(function (aa) {
var ba = aa.x + "," + aa.y + "," + aa.z + "|" + aa.sistema;
(E[ba] = E[ba] || []).push(aa);
});
var H = {};
Object.keys(E).forEach(function (aa) {
var ba = E[aa]; if (!ba.some(function (ea) { return G[ea.id]; })) return;
var ca = o.MATERIAIS[ba[0].material] || {}; if (ca.secao) return;
var da = null; try { da = p.no(ba, z, { lod: y, tol: o.TOL }); } catch (ea) { da = null; }
if (!da) { ba.forEach(function (ea) { if (G[ea.id]) s.semMalha.push(ea.id); }); return; }
da.pecas.forEach(function (ea) { H[ea.id] = { pc: ea, sis: ba[0].sistema }; });
Object.keys(da.recuos).forEach(function (ea) { A[ea] = Math.max(A[ea] || 0, da.recuos[ea]); });
Object.keys(da.bolsas || {}).forEach(function (ea) { B[ea] = da.bolsas[ea]; });
Object.keys(da.deslocs || {}).forEach(function (ea) { C[ea] = da.deslocs[ea]; });
});
var I = {};
m.itens.forEach(function (aa) {
if (aa.tipo !== "peca") return;
var ba = aa.k, ca = o.PECAS[ba.peca]; if (!ca || !/^(ralo_|caixa_sifonada|caixa_inspecao|terminal_ventilacao)/.test(ba.peca)) return;
var da = c(x.ligacoes).filter(function (fa) { return fa.tipo === "peca" && fa.alvo === ba.id; }).map(function (fa) {
var ga = z[fa.trecho]; if (!ga) return null;
var ha = Math.hypot(ga.p1.x - fa.x, ga.p1.y - fa.y, ga.p1.z - fa.z), ia = Math.hypot(ga.p2.x - fa.x, ga.p2.y - fa.y, ga.p2.z - fa.z), ja = ha <= ia ? 0 : 1;
var ka = ja ? ga.p2 : ga.p1, la = ja ? ga.p1 : ga.p2;
return { trecho: ga.id, lado: ja, dn: ga.dn, ponto: ka, dir: [la.x - ka.x, la.y - ka.y, la.z - ka.z], saida: la.y < ka.y - 1e-4 && Math.abs(la.y - ka.y) < Math.hypot(la.x - ka.x, la.z - ka.z) };
}).filter(Boolean);
var ea = null;
try { ea = ba.peca === "caixa_inspecao" ? (q ? q.geo(ba, da, { lod: y }) : null) : ba.peca === "terminal_ventilacao" ? (r ? r.terminal(ba, { lod: y }) : null) : p.peca(ba, da, { lod: y }); } catch (fa) { ea = null; }
if (!ea) { s.semMalha.push(ba.id); return; }
I[ba.id] = ea;
c(ea.portas).forEach(function (fa) {
var ga = z[fa.trecho]; if (!ga) return;
var ha = fa.lado ? ga.p2 : ga.p1, ia = fa.lado ? ga.p1 : ga.p2, ja = [ia.x - ha.x, ia.y - ha.y, ia.z - ha.z], ka = Math.hypot(ja[0], ja[1], ja[2]); if (!(ka > 0)) return;
ja = [ja[0] / ka, ja[1] / ka, ja[2] / ka];
var la = null;
if (fa.raio != null) { var ma = ha.x - fa.centro[0], na = ha.z - fa.centro[2], oa = ja[0] * ja[0] + ja[2] * ja[2], pa = ma * ja[0] + na * ja[2], qa = ma * ma + na * na - fa.raio * fa.raio; if (oa > 1e-9 && pa * pa - oa * qa >= 0) la = (-pa + Math.sqrt(pa * pa - oa * qa)) / oa; }
else if (fa.recuoAbs && Math.abs(ja[1]) > 1e-6) la = (fa.recuoAbs[1] - ha.y) / ja[1];
if (la != null && la > 0 && la < ka - 0.01) { var ra = fa.trecho + ":" + fa.lado; A[ra] = Math.max(A[ra] || 0, la); }
});
});
m.itens.forEach(function (aa) {
if (aa.tipo !== "tubo") return;
var ba = aa.t, ca = o.MATERIAIS[ba.material] || {}; if (ca.secao) return;
var da = aa.ta < 1e-6 && Math.abs(aa.q1.y - ba.p1.y) < 1e-6, ea = aa.tb > 1 - 1e-6 && Math.abs(aa.q2.y - ba.p2.y) < 1e-6;
var fa = {}; for (var ga in ba) fa[ga] = ba[ga]; fa.p1 = aa.q1; fa.p2 = aa.q2;
var ha = null;
try { ha = p.tubo(fa, { recuo1: da ? (A[ba.id + ":0"] || 0) : 0, recuo2: ea ? (A[ba.id + ":1"] || 0) : 0, livre1: !da, livre2: !ea, bolsaAtras1: da ? B[ba.id + ":0"] : undefined, bolsaAtras2: ea ? B[ba.id + ":1"] : undefined, desloc1: da ? C[ba.id + ":0"] : undefined, desloc2: ea ? C[ba.id + ":1"] : undefined, lod: y }); } catch (ia) { ha = null; }
if (!ha || !ha.partes || !ha.partes.length) { s.semMalha.push(ba.id); return; }
ha.partes.forEach(function (ia, ja) { var ka = e(ia.malha, ja ? "anel" : "tubo", ba.sistema, ja ? "#222222" : (t[ba.sistema] || "#888888"), ba.id); if (ka) s.malhas.push(ka); });
});
m.itens.forEach(function (aa) {
if (aa.tipo !== "conexao") return;
var ba = H[aa.cx.id]; if (!ba) return;
ba.pc.partes.forEach(function (ca) { var da = e(ca.malha, "conexao", aa.cx.sistema, ca.papel === "anel" || ca.papel === "borracha" ? "#222222" : u, aa.cx.id); if (da) s.malhas.push(da); });
});
m.itens.forEach(function (aa) {
if (aa.tipo !== "peca") return;
var ba = I[aa.k.id]; if (!ba) return;
c(ba.partes).forEach(function (ca) { var da = e(ca.malha, "peca", aa.k.sistema, /grelha|puxador/.test(ca.papel || "") ? "#5a5a5a" : /ferro|tampa/.test(ca.papel || "") ? g : v, aa.k.id); if (da) s.malhas.push(da); });
});
c(m.acess).forEach(function (aa) {
var ba = ((o.ACESSORIOS[aa.acessorio] || {}).variantes || {})[aa.variante] || {}, ca = null;
try { ca = p.registro({ centro: aa.centro, dir: aa.dir, comprimento: aa.comprimento, dn: aa.dn, material: aa.material, variante: aa.variante, acessorio: aa.acessorio, varMaterial: ba.material, base: aa.base }, { lod: y }); } catch (da) { ca = null; }
if (!ca) { s.semMalha.push(aa.id); return; }
c(ca.partes).forEach(function (da) { var ea = e(da.malha, "registro", aa.sistema, w, aa.id); if (ea) s.malhas.push(ea); });
});
c(m.par3d).forEach(function (aa) { var ba = f(aa.pl, aa.y0, aa.y1); s.arq.push({ pos: ba.pos, idx: ba.idx }); });
var J = m.b, K = m.pv.cota, L = 0.002;
var M = f([[J.x0, J.z0], [J.x1, J.z0], [J.x1, J.z1], [J.x0, J.z1]], K - L, K); s.arq.push({ pos: M.pos, idx: M.idx, piso: true });
s.louca = c(m.loucas).map(function (aa) { return [aa[0][0], aa[0][1], aa[0][2], aa[1][0], aa[1][1], aa[1][2]].map(d); });
var N = D({ x: 0, y: 0, z: 0 }), O = D({ x: 1, y: 0, z: 0 }), P = D({ x: 0, y: 1, z: 0 }), Q = D({ x: 0, y: 0, z: 1 });
var R = [O.u - N.u, P.u - N.u, Q.u - N.u], S = [O.v - N.v, P.v - N.v, Q.v - N.v], T = [O.d - N.d, P.d - N.d, Q.d - N.d];
var U = Infinity, V = -Infinity, W = Infinity, X = -Infinity, Y = Infinity, Z = -Infinity;
function _(aa, ba, ca) { var da = R[0] * aa + R[1] * ba + R[2] * ca, ea = S[0] * aa + S[1] * ba + S[2] * ca, fa = T[0] * aa + T[1] * ba + T[2] * ca; if (da < U) U = da; if (da > V) V = da; if (ea < W) W = ea; if (ea > X) X = ea; if (fa < Y) Y = fa; if (fa > Z) Z = fa; }
s.malhas.forEach(function (aa) { for (var ba = 0; ba < aa.pos.length; ba += 3) _(aa.pos[ba], aa.pos[ba + 1], aa.pos[ba + 2]); });
s.arq.forEach(function (aa) { for (var ba = 0; ba < aa.pos.length; ba += 3) _(aa.pos[ba], aa.pos[ba + 1], aa.pos[ba + 2]); });
s.louca.forEach(function (aa) { _(aa[0], aa[1], aa[2]); _(aa[3], aa[4], aa[5]); });
var $ = n.margemM != null ? n.margemM : 0.12;
s.proj = { au: R, bv: S, ed: T, u0: U - $, u1: V + $, v0: W - $, v1: X + $, d0: Y - 0.5, d1: Z + 0.5 };
s.viewer = D.viewer;
s.clip = { x0: J.x0 - (n.folga != null ? n.folga : 0.12), x1: J.x1 + (n.folga != null ? n.folga : 0.12), z0: J.z0 - (n.folga != null ? n.folga : 0.12), z1: J.z1 + (n.folga != null ? n.folga : 0.12), yTop: m.yT + 0.3 };
return s;
}
function i(l, m, n) {
n = n || {};
var o = h(l, m, n), p = n.box, q = n.cotaPiso, r = n.yCorte;
o.modo = "planta"; o.arq = []; o.louca = [];
c(n.paredes).forEach(function (s) { if (c(s.pts).length >= 3) { var t = f(s.pts, q - 0.02, r); o.arq.push({ pos: t.pos, idx: t.idx }); } });
c(n.pilares).forEach(function (s) { if (c(s.pts).length >= 3) { var t = f(s.pts, q - 0.02, r); o.arq.push({ pos: t.pos, idx: t.idx, pilar: true }); } });
o.louca = c(n.loucas).map(function (s) { return [s[0][0], s[0][1], s[0][2], s[1][0], s[1][1], s[1][2]].map(d); });
o.arqCor = n.arqCor || "#e4e4e4"; o.arqContorno = n.arqContorno || "#8c8c8c"; o.corLouca = n.corLouca || "#9a9a9a";
o.proj = { au: [1, 0, 0], bv: [0, 0, 1], ed: [0, 1, 0], u0: p.x0, u1: p.x1, v0: p.z0, v1: p.z1, d0: q - 1, d1: r + 1 };
o.viewer = [0, 1, 0];
o.clip = { x0: p.x0, x1: p.x1, z0: p.z0, z1: p.z1, yTop: r + 0.004 };
return o;
}
function j(l, m, n) {
n = n || {};
var o = n.vis || {}, p = o.arquitetura || {}, q = o.louca || {};
var r = n.soLinhas !== false, s = 0xc8ccd1;
function t(U, V) { var W = /^#?([0-9a-f]{6})$/i.exec(String(U || "")); return W ? parseInt(W[1], 16) : V; }
if (n.opacArq == null && p.opacidade != null) n.opacArq = +p.opacidade;
var u = m.proj, v = n.largura || 2800, w = Math.round(v * (u.v1 - u.v0) / (u.u1 - u.u0));
var x = n.canvas || document.createElement("canvas"); x.width = v; x.height = w;
var y = new l.WebGLRenderer({ canvas: x, antialias: true, preserveDrawingBuffer: true, alpha: false });
y.setPixelRatio(1); y.setSize(v, w, false); y.setClearColor(0xffffff, 1);
var z = new l.Scene(), A = new l.Camera();
var B = (u.u0 + u.u1) / 2, C = (u.u1 - u.u0) / 2, D = (u.v0 + u.v1) / 2, E = (u.v1 - u.v0) / 2, F = (u.d0 + u.d1) / 2, G = (u.d1 - u.d0) / 2;
A.projectionMatrix.set(
u.au[0] / C, u.au[1] / C, u.au[2] / C, -B / C,
-u.bv[0] / E, -u.bv[1] / E, -u.bv[2] / E, D / E,
-u.ed[0] / G, -u.ed[1] / G, -u.ed[2] / G, F / G,
0, 0, 0, 1);
A.projectionMatrixInverse.copy(A.projectionMatrix).invert();
var H = v / (u.u1 - u.u0), I = (n.contornoPx != null ? n.contornoPx : 1.6) / H;
var J = [new l.Plane(new l.Vector3(1, 0, 0), -m.clip.x0), new l.Plane(new l.Vector3(-1, 0, 0), m.clip.x1), new l.Plane(new l.Vector3(0, 0, 1), -m.clip.z0), new l.Plane(new l.Vector3(0, 0, -1), m.clip.z1)];
var K = m.modo === "planta";
if (K && m.clip.yTop != null) J.push(new l.Plane(new l.Vector3(0, -1, 0), m.clip.yTop));
y.localClippingEnabled = true;
var L = m.viewer || [0.577, 0.577, 0.577];
z.add(new l.HemisphereLight(0xffffff, 0x9a9a9a, 0.55));
var M = new l.DirectionalLight(0xffffff, 0.75); M.position.set(L[0] * 10 + 3, L[1] * 10 + 6, L[2] * 10 - 2); z.add(M);
var N = new l.DirectionalLight(0xffffff, 0.25); N.position.set(-L[0] * 6, 2, -L[2] * 6); z.add(N);
function O(U, V) {
var W = new l.BufferGeometry(), X = new Float32Array(U.pos);
if (V) for (var Y = 0; Y < X.length; Y += 3) { X[Y] += U.nrm[Y] * V; X[Y + 1] += U.nrm[Y + 1] * V; X[Y + 2] += U.nrm[Y + 2] * V; }
W.setAttribute("position", new l.BufferAttribute(X, 3)); if (U.nrm) W.setAttribute("normal", new l.BufferAttribute(new Float32Array(U.nrm), 3)); W.setIndex(U.idx); return W;
}
var P = 0.25;
var Q = new l.MeshBasicMaterial({ color: 0x111111, side: l.BackSide, clippingPlanes: J });
m.arq.forEach(function (U) {
if (K) {
var V = new l.BufferGeometry(); V.setAttribute("position", new l.BufferAttribute(new Float32Array(U.pos), 3)); V.setIndex(U.idx);
if (!r) { var W = new l.Mesh(V, new l.MeshBasicMaterial({ color: t(m.arqCor, 0xe4e4e4), side: l.DoubleSide, depthWrite: false, depthTest: false, clippingPlanes: J })); W.renderOrder = -2; W.frustumCulled = false; z.add(W); }
var X = new l.LineSegments(new l.EdgesGeometry(V, 25), new l.LineBasicMaterial({ color: r ? s : t(m.arqContorno, 0x8c8c8c), depthWrite: false, depthTest: false, clippingPlanes: J })); X.renderOrder = -1; X.frustumCulled = false; z.add(X);
return;
}
var Y = new l.BufferGeometry(); Y.setAttribute("position", new l.BufferAttribute(new Float32Array(U.pos), 3)); Y.setIndex(U.idx); Y.computeVertexNormals();
var Z = new l.MeshLambertMaterial({ color: U.piso ? 0xc9c9c9 : 0xb4b4b4, transparent: true, opacity: U.piso ? (p.piso != null ? +p.piso : 0.30) : (n.opacArq != null ? n.opacArq : 0.2), depthWrite: false, side: l.DoubleSide, clippingPlanes: J });
if (!r) { var _ = new l.Mesh(Y, Z); _.renderOrder = 5; _.frustumCulled = false; z.add(_); }
var $ = new l.LineSegments(new l.EdgesGeometry(Y, 25), new l.LineBasicMaterial({ color: r ? s : t(p.aresta, 0x8c8c8c), transparent: !r, opacity: r ? 1 : 0.85, depthTest: !r, depthWrite: false, clippingPlanes: J })); $.renderOrder = r ? -1 : 6; $.frustumCulled = false; z.add($);
});
if (m.louca.length) {
var R = new Float32Array(m.louca.length * 6); m.louca.forEach(function (U, V) { for (var W = 0; W < 6; W++) R[V * 6 + W] = U[W]; });
var S = new l.BufferGeometry(); S.setAttribute("position", new l.BufferAttribute(R, 3));
var T = new l.LineSegments(S, new l.LineBasicMaterial({ color: r ? s : t(K ? m.corLouca : q.cor, 0x9a9a9a), transparent: !r, opacity: r ? 1 : (K ? 1 : 0.7), depthTest: r ? false : !K, clippingPlanes: J })); T.renderOrder = r ? -1 : 6; T.frustumCulled = false; z.add(T);
}
m.malhas.forEach(function (U) {
var V = new l.MeshStandardMaterial({ color: new l.Color(U.cor), roughness: U.tipo === "registro" ? 0.35 : 0.55, metalness: U.tipo === "registro" ? 0.5 : 0.0, side: l.DoubleSide, clippingPlanes: J });
var W = new l.Mesh(O(U), V); W.frustumCulled = false; W.renderOrder = 1; z.add(W);
var X = 0; if (U.tipo === "peca") { var Y = [1e9, 1e9, 1e9], Z = [-1e9, -1e9, -1e9]; for (var _ = 0; _ < U.pos.length; _ += 3) for (var $ = 0; $ < 3; $++) { if (U.pos[_ + $] < Y[$]) Y[$] = U.pos[_ + $]; if (U.pos[_ + $] > Z[$]) Z[$] = U.pos[_ + $]; } X = Math.max(Z[0] - Y[0], Z[2] - Y[2]); }
if (X > P) { var aa = new l.LineSegments(new l.EdgesGeometry(O(U), 30), new l.LineBasicMaterial({ color: 0x333333, clippingPlanes: J })); aa.frustumCulled = false; aa.renderOrder = 2; z.add(aa); }
else { var ba = new l.Mesh(O(U, I), Q); ba.frustumCulled = false; ba.renderOrder = 0; z.add(ba); }
});
y.render(z, A);
return { canvas: x, w: v, h: w, renderer: y };
}
var k = { VERSAO: 2, cena: h, cenaPlanta: i, renderizar: j };
a.HidRender3D = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
