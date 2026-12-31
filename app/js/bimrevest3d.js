/*RA:81c4904f3037b3e15dd30bb19812eb5d:01f8f57473fda72a82f231595de488e5*/
(function (a) {
"use strict";
function b(j, k) {
if (a[j]) return a[j];
if (typeof require === "function") { try { return require(k); } catch (l) { } }
return null;
}
function c() { return b("BimRevest", "./bimrevest.js"); }
function d() { return b("BimRevestCena", "./bimrevestcena.js"); }
function e() { return typeof performance !== "undefined" ? performance.now() : Date.now(); }
var f = 220;
var g = 14;
function h(j) {
var k = j.THREE, l = {}, m = [], n = null, o = { mo: null, id: {} }, p = { aoPronto: null };
function q(L, M) {
var N = M && M.tex; if (!N || !N.cor) return;
var O = L.userData._linha && L.userData._linha.rev;
if (O) { O.map = N.cor; O.nm = N.normal || null; L.userData._linha.c.setRGB(1, 1, 1); }
else { L.map = N.cor; L.normalMap = N.normal || null; L.color.setRGB(1, 1, 1); }
if (N.normal) L.normalScale.set(L.userData.ns, L.userData.ns);
L.userData.corLin = new k.Color(1, 1, 1); L.needsUpdate = true; if (j.sujar) j.sujar();
}
function r(L) {
var M = [L.slug, L.rug, L.met, L.ns, L.dupla ? 1 : 0].join("|") + (L.foto ? "|foto" : ""), N = l[M]; if (N) return N;
var O = L.slug ? c().mediaLin(L.slug) : [1, 1, 1];
N = l[M] = new k.MeshStandardMaterial({ vertexColors: true, roughness: L.rug, metalness: L.met, side: L.dupla ? k.DoubleSide : k.FrontSide });
N.color.setRGB(O[0], O[1], O[2]);
N.name = "revest:" + (L.slug || "cor"); N.userData.rev = true; N.userData.ns = L.ns; N.userData.corLin = N.color.clone();
if (L.slug && j.textura) { try { j.textura(L.slug).then(function (P) { q(N, P); }, function () { }); } catch (P) { } }
return N;
}
function s(L) {
var M = "chapa|" + L, N = l[M]; if (N) return N;
var O = c().lin(L); N = l[M] = new k.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: k.DoubleSide }); N.color.setRGB(O[0], O[1], O[2]);
N.name = "revest:chapa"; N.userData.rev = true; N.userData.corLin = N.color.clone(); return N;
}
function t(L, M) {
var N = L.userData._linha; if (!L.userData.rev || !N) return;
if (M) { N.rev = { vc: L.vertexColors, map: L.map, nm: L.normalMap }; L.vertexColors = false; L.map = null; L.normalMap = null; }
else if (N.rev) { L.vertexColors = N.rev.vc; L.map = N.rev.map; L.normalMap = N.rev.nm; }
}
function u(L) {
var M = new k.BufferGeometry();
M.setAttribute("position", new k.BufferAttribute(L.pos, 3)); M.setAttribute("normal", new k.BufferAttribute(L.nor, 3));
M.setAttribute("uv", new k.BufferAttribute(L.uv, 2)); M.setAttribute("color", new k.BufferAttribute(L.cor, 3)); M.setIndex(new k.BufferAttribute(L.idx, 1));
M.userData.metGeo = true;
return M;
}
function v(L, M) {
var N = d(), O = N.montar(L, M); if (!O || !O.malhas.length) return null;
return O.malhas.map(function (P, Q) {
var R = u(P);
R.rev = { papel: P.papel, slug: P.slug, rug: P.rug, met: P.met, ns: P.ns, dupla: P.dupla, esp: O.esp, tipo: O.tipo, w: P.w };
R.rev2d = Q ? null : { planta: O.planta, vista: O.vista, borda: O.borda, pecas: O.pecasLinhas, corpo: O.corpo || null };
if (j.arestas) j.arestas(R, Q ? new Float32Array(0) : O.borda);
return R;
});
}
function w(L, M) { L.position.set(M.M.x, M.M.y, M.M.z); L.rotation.order = "YXZ"; L.rotation.set(M.M.rx || 0, M.M.ry || 0, 0); L.updateMatrix(); L.updateMatrixWorld(true); }
function x() { }
function y(L, M, N, O) {
L.userData.revest = { peca: M.id, face: M.face, camada: M.camada, material: M.material, item: M.liso ? "" : (M.rev && M.rev.item) || "", papel: N, esp: O, ambiente: M.ambiente || null };
L.userData.foraDoMesclado = 1; L.raycast = x;
var P = !!(j.sombra && j.sombra()); L.receiveShadow = P; L.castShadow = P && N !== "fundo" && !M.liso;
}
function z(L, M, N, O) {
var P = [];
M.forEach(function (Q) {
var R = Q.rev, S = L.liso ? j.acab(L.material) : r(R), T = new k.Mesh(Q, S);
w(T, L); y(T, L, R.papel, R.esp); if (L.liso) T.renderOrder = 2;
N(T, L.ambiente ? "rev:" + L.id : L.id, "IFCCOVERING", S); P.push(T);
if (L.liso && j.registrarLiso) j.registrarLiso(T);
});
return P;
}
function A(L, M) {
var N = d(), O = L.rev && c().porId(L.rev.item), P = c().receita(L.rev), Q = {}, R; for (R in L) Q[R] = L[R];
Q.rev = { tipo: "pele", esp: P.esp }; var S = null; try { S = N.montar(Q, { teto: 3000 }); } catch (T) { S = null; } if (!S || !S.malhas.length) return [];
return S.malhas.map(function (T, U) {
var V = u(T); V.userData.metGeo = false; V.rev = { papel: "chapa", slug: "", rug: 0.9, met: 0, ns: 1, dupla: true, esp: P.esp, tipo: "pele", w: T.w }; V.rev2d = U ? null : { planta: S.planta, vista: S.vista, borda: S.borda, pecas: S.pecasLinhas, corpo: null };
if (j.arestas) j.arestas(V, U ? new Float32Array(0) : S.borda);
var W = new k.Mesh(V, s(O ? c().corMedia(O) : "#9a948a")); w(W, L); y(W, L, "chapa", P.esp);
M(W, L.ambiente ? "rev:" + L.id : L.id, "IFCCOVERING", W.material); return W;
});
}
function B(L, M, N, O, P) {
H(); m = []; o = { mo: M, id: {} };
var Q = d(), R = c(), S; if (!Q || !R || !L) return 0;
try { S = Q.trechos(L, O || {}, { ralos: P || [] }); } catch (W) { try { console.warn("[revestimento]", W); } catch (X) { } return 0; }
if (!S.length) return 0;
var T = 0; S.forEach(function (W) { if (!W.liso) T++; });
var U = { teto: Q.teto(T) }, V = e();
S.forEach(function (W) {
if (!W.liso && !W.ambiente) (o.id[W.id] || (o.id[W.id] = [])).push(W);
var X = "rev:" + W.id + ":" + W.face + ":" + W.camada + ":" + W.n, Y = Q.chave(W, U), Z = j.cache.mapa[X];
if (Z && Z.chave === Y && j.cache.ligado !== false) { Z.usado = j.cache.rodada; z(W, Z.geos, N, M); return; }
if (W.liso || e() - V < f) { Z = C(X, Y, W, U); if (Z) z(W, Z.geos, N, M); return; }
m.push({ q: W, k: X, ch: Y, op: U, mo: M, addMesh: N, chapas: A(W, N) });
});
if (m.length) G();
return S.length;
}
function C(L, M, N, O) {
var P = null; try { P = v(N, O); } catch (R) { try { console.warn("[revestimento]", N.id, N.face, R); } catch (S) { } }
var Q = j.cache.mapa[L]; if (Q) Q.geos.forEach(function (R) { R.dispose(); });
if (!P) { delete j.cache.mapa[L]; return null; }
return (j.cache.mapa[L] = { chave: M, geos: P, usado: j.cache.rodada });
}
function D() {
var L = m.shift(); if (!L) return;
if (j.vivo && !j.vivo(L.mo)) { m = []; return; }
var M = !L.chapas.length || L.chapas[0].visible, N = L.chapas.length ? L.chapas[0].userData._fase : null, O = C(L.k, L.ch, L.q, L.op); if (!O) return;
O.usado = j.cache.rodada - 1;
L.chapas.forEach(function (P) { if (P.parent) P.parent.remove(P); if (L.mo.nTri) L.mo.nTri -= P.geometry.index.count / 3; if (j.aoTirar) j.aoTirar(P); P.geometry.dispose(); });
z(L.q, O.geos, L.addMesh, L.mo).forEach(function (P) { P.visible = M; if (N) P.userData._fase = N; });
L.mo._revTrocou = true;
}
function E(L) { if (L && L._revTrocou) { L._revTrocou = false; if (j.aoTrocar) j.aoTrocar(L); } if (j.sujar) j.sujar(); if (p.aoPronto) { try { p.aoPronto(); } catch (M) { } } }
function F() {
n = null; var L = e(), M = m.length ? m[0].mo : null; if (!M) return;
do D(); while (m.length && e() - L < g);
if (m.length) { if (j.sujar) j.sujar(); G(); } else E(M);
}
function G() { if (n == null) n = (j.agendar || function (L) { return setTimeout(L, 16); })(F); }
function H() { if (n != null) { try { (j.desagendar || clearTimeout)(n); } catch (L) { } n = null; } }
function I() { if (!m.length) return 0; H(); var L = m[0].mo, M = 0; while (m.length) { D(); M++; } E(L); return M; }
function J(L, M) {
var N = L.parent && o.mo && L.parent === o.mo.grupo ? o.id[L.userData.expressID] : null; if (!N || !M.length) return M;
if (!N.prontas) N.prontas = N.map(function (O) { try { return d().capa(O); } catch (P) { return null; } }).filter(Boolean);
return N.prontas.length ? d().descobertas(M, L.matrixWorld.elements, N.prontas) : M;
}
function K(L, M, N) {
var O = d(), P = M[2] - M[0], Q = M[3] - M[1], R = e(); N = N || {}; if (!L || !L.length || !(P > 0) || !(Q > 0) || typeof document === "undefined") return Promise.resolve(null);
var S = Math.min(N.px || 400, (N.max || 2600) / Math.max(P, Q)), T = Math.max(2, Math.round(P * S)), U = Math.max(2, Math.round(Q * S)), V = new k.Scene(), W = [], X = [], Y = {};
function Z() { return null; }
L.forEach(function (_) {
var $ = {}, aa, ba = null; for (aa in _) $[aa] = _[aa]; $.arco = null;
try { ba = O.montar($, { teto: N.teto || 90000 }); } catch (ca) { ba = null; } if (!ba) return;
ba.malhas.forEach(function (ca) {
var da = u(ca), ea = _.liso ? j.acab(_.material) : r({ slug: ca.slug, rug: ca.rug, met: ca.met, ns: ca.ns, dupla: ca.dupla, foto: 1 }), fa = new k.Mesh(da, ea), ga = _.liso ? (ea.userData.tex && ea.userData.tex.slug) : ca.slug;
W.push(da); fa.castShadow = !_.liso && ca.papel !== "fundo"; V.add(fa); if (_.liso && j.registrarLiso) { try { j.registrarLiso(fa); } catch (ha) { } } fa.receiveShadow = true;
if (ga && !Y[ga] && j.textura) { Y[ga] = 1; X.push(j.textura(ga).then(Z, Z)); }
});
});
if (!W.length) return Promise.resolve(null);
return Promise.all(X).then(function () {
var _ = document.createElement("canvas"), $ = new k.WebGLRenderer({ canvas: _, antialias: true, alpha: true, preserveDrawingBuffer: true }), aa = new k.OrthographicCamera(M[0], M[2], M[3], M[1], -3, 3), ba = Math.max(P, Q) / 2 + 0.2;
function ca() { W.forEach(function (ha) { ha.dispose(); }); V.children.slice().forEach(function (ha) { V.remove(ha); }); $.dispose(); try { $.forceContextLoss(); } catch (ha) { } }
try {
$.setPixelRatio(1); $.setSize(T, U, false); $.setClearColor(0x000000, 0); $.outputEncoding = k.sRGBEncoding; $.toneMapping = k.NoToneMapping;
V.add(new k.HemisphereLight(0xffffff, 0xa9a9a9, 0.62)); var da = new k.DirectionalLight(0xffffff, 0.62), ea = (M[0] + M[2]) / 2, fa = (M[1] + M[3]) / 2;
da.position.set(ea - 0.55 * ba, fa + 0.85 * ba, 1.35 * ba); da.target.position.set(ea, fa, 0); V.add(da); V.add(da.target);
if (Math.max(P, Q) < 16) {
$.shadowMap.enabled = true; $.shadowMap.type = k.PCFSoftShadowMap; da.castShadow = true; da.shadow.mapSize.set(2048, 2048); da.shadow.bias = -0.0008; da.shadow.normalBias = 0.004;
var ga = da.shadow.camera; ga.left = -1.5 * ba; ga.right = 1.5 * ba; ga.top = 1.5 * ba; ga.bottom = -1.5 * ba; ga.near = 0.01; ga.far = 6 * ba; ga.updateProjectionMatrix();
}
$.render(V, aa);
} catch (ha) { ca(); try { console.warn("[revestimento] foto", ha); } catch (ia) { } return null; }
return new Promise(function (ha) {
function ia(ja) { ca(); ha(ja ? { url: URL.createObjectURL(ja), w: T, h: U, ms: Math.round(e() - R) } : null); }
try { _.toBlob(ia, "image/webp", 0.92); } catch (ja) { ia(null); }
});
});
}
p.foto = K; p.descobertas = J; p.montar = B; p.terminar = I; p.pendentes = function () { return m.length; }; p.linha = t; p.material = r; p.mats = l;
return p;
}
var i = { criar: h, ORC_MS: f };
if (typeof module !== "undefined" && module.exports) module.exports = i;
a.BimRevest3D = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
