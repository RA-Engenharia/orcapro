/*RA:af22a37884c07bcf1a4a0f398ff5f6fc:1c708944e965c68ea654291c8f37a378*/
(function (a) {
"use strict";
var b = 300, c = 150000, d = 12000;
function e(K, L) {
if (a[K]) return a[K];
if (typeof require === "function") { try { return require("./" + L); } catch (M) { return null; } }
return null;
}
function f(K, L) { var M = typeof K === "number" ? K : parseFloat(String(K == null ? "" : K).replace(",", ".")); return isFinite(M) ? M : L; }
function g(K) { return K == null ? "" : String(K); }
function h(K) { var L = g(K).toLowerCase(); return L.normalize ? L.normalize("NFD").replace(/[̀-ͯ]/g, "") : L; }
var i = [
{ id: "carvalho", nome: "Carvalho", tipo: "arvore", alt: [7.5, 10.5] },
{ id: "freixo", nome: "Freixo", tipo: "arvore", alt: [8.5, 12.0] },
{ id: "choupo", nome: "Choupo", tipo: "arvore", alt: [6.5, 9.0] },
{ id: "palmeira", nome: "Palmeira", tipo: "arvore", alt: [5.0, 7.5] },
{ id: "arbusto1", nome: "Arbusto 1", tipo: "arbusto", alt: [1.0, 1.7] },
{ id: "arbusto2", nome: "Arbusto 2", tipo: "arbusto", alt: [0.9, 1.5] }
];
var j = { mobiliario: "Mobiliário", luminaria: "Luminárias de decoração", equipamento: "Equipamentos", cozinha: "Cozinha", lazer: "Lazer e jardim", iluminacao: "Iluminação (com luz)", vegetacao: "Vegetação" };
var k = null, l = null, m = null;
function n() {
if (!m) { var K = e("FamiliasLuz", "familiasluz.js"); m = K ? K.lista() : []; }
return m;
}
function o() {
var K = [], L = e("FamiliasCat", "familiascat.js"), M = e("FamiliasLuz", "familiasluz.js");
function N(O) { O.busca = h([O.nome, O.catNome, O.fabricante, O.ref && (O.ref.fam || O.ref.sp)].join(" ")); K.push(O); }
if (L) {
L.familias().forEach(function (O) {
(O.tipos || []).forEach(function (P) {
var Q = P.valores || {};
N({ id: "fam:" + O.id + "/" + P.id, cat: O.categoria || "mobiliario", catNome: O.nome, nome: g(P.nome).replace(/\s+—\s+[\d,. ×x]+\s*cm\s*$/, "") || O.nome, tipo: "familia",
ref: { fam: O.id, tipo: P.id }, dim: [f(Q.Largura, 0), f(Q.Profundidade, 0), f(Q.Altura, 0)], alt: f(Q.Altura, 0),
fabricante: g(Q.Fabricante), fonte: g(P.fonte) || g(Q.Url_ficha) || g(Q.Fonte_preco), falta: "" });
});
});
}
if (M) {
n().forEach(function (O) {
(O.tipos || []).forEach(function (P) {
var Q = P.valores || {}, R = "", S = e("Familia", "familia.js");
if (S && M.pendenteDe) { var T = S.avaliar(O, P.id, {}); R = T && T.ok ? M.pendenteDe(T.valores) : "não avaliou: " + ((T && T.erros) || []).join("; "); }
else R = p(Q);
N({ id: "luz:" + O.id + "/" + P.id, cat: "iluminacao", catNome: O.nome, nome: g(P.nome) || O.nome, tipo: "luz", ref: { fam: O.id, tipo: P.id },
dim: [f(Q.Largura, f(Q.Diametro, 0)), f(Q.Lado, f(Q.Largura, f(Q.Diametro, 0))), f(Q.Altura_corpo, f(Q.Comprimento_corpo, f(Q.Diametro, 0)))], alt: Math.max(0.02, f(Q.Altura_corpo, f(Q.Comprimento_corpo, f(Q.Diametro, 0)))), fabricante: g(Q.Produto),
fonte: g(P.fonte) || g(Q.Fonte), falta: R, acende: !R });
});
});
}
i.forEach(function (O) {
var P = (O.alt[0] + O.alt[1]) / 2;
N({ id: "veg:" + O.id, cat: "vegetacao", catNome: O.tipo === "arvore" ? "Árvores" : "Arbustos", nome: O.nome, tipo: "arvore", ref: { sp: O.id, tipoVeg: O.tipo },
dim: [P * 0.6, P * 0.6, P], alt: P, fabricante: "EZ-Tree (MIT)", fonte: "EZ-Tree, licença MIT (bim/vendor/jsm/ez-tree); folha e casca do próprio OrçaPRO", falta: "" });
});
return K;
}
function p(K) {
var L = [];
if (!(f(K.Fluxo_lm, 0) > 0) && !(f(K.Fluxo_lm_m, 0) > 0)) L.push("fluxo (lm)");
if (!(f(K.Temperatura_K, 0) >= 1800)) L.push("temperatura de cor (K)");
return L.length ? "sem " + L.join(" e ") + " no catálogo" : "";
}
function q() {
if (!k) { k = o(); l = {}; k.forEach(function (K) { l[K.id] = K; }); }
return k.slice();
}
function r(K) { q(); return l[K] || null; }
function s() {
var K = q(), L = {}, M = [];
K.forEach(function (O) { if (!L[O.cat]) { L[O.cat] = 0; M.push(O.cat); } L[O.cat]++; });
var N = ["mobiliario", "iluminacao", "luminaria", "cozinha", "equipamento", "lazer", "vegetacao"];
M.sort(function (O, P) { var Q = N.indexOf(O), R = N.indexOf(P); return (Q < 0 ? 99 : Q) - (R < 0 ? 99 : R); });
return M.map(function (O) { return { cat: O, nome: j[O] || O, n: L[O] }; });
}
function t(K, L) {
var M = h(K).split(/\s+/).filter(Boolean);
return q().filter(function (N) { return (!L || N.cat === L) && M.every(function (O) { return N.busca.indexOf(O) >= 0; }); });
}
function u() {
return [
"PESSOAS: nenhuma figura humana entrou. Figura realista só de fonte com licença (CC0 ou comprada) e com a fonte anotada no próprio item; nada baixado de site sem licença clara.",
"Candidatas a AVALIAR (não baixadas): bibliotecas CC0 de personagens low-poly (ex.: Quaternius, KayKit) servem só para escala e estilo de maquete, não para realismo.",
"Realismo exige scan licenciado (compra): fica para a Entrega 2, com decisão de preço do Rogério.",
"Árvores: as espécies são as do EZ-Tree (carvalho, freixo, choupo, palmeira, arbustos); espécies brasileiras próprias (ipê, jabuticabeira, coqueiro-anão…) ficam para a Entrega 2."
];
}
var v = 0;
function w(K, L, M, N) {
var O = N || {}, P = L && L.length >= 3 ? [f(L[0], 0), f(L[1], 0), f(L[2], 0)] : [0, 0, 0];
var Q = O.id || ("obj-" + Date.now().toString(36) + "-" + (++v).toString(36) + Math.floor(Math.random() * 46656).toString(36));
return { id: Q, item: g(K), pos: P, rotY: f(M, 0), esc: f(O.esc, 1), par: O.par || {}, comando: g(O.comando) };
}
function x(K) {
var L = K || {};
var M = Math.min(5, Math.max(0.2, f(L.esc, 1)));
var N = {}; if (L.par && typeof L.par === "object") Object.keys(L.par).forEach(function (O) { var P = L.par[O]; if (typeof P === "number" ? isFinite(P) : typeof P === "string") N[O] = P; });
return { id: g(L.id) || w("").id, item: g(L.item), pos: [f(L.pos && L.pos[0], 0), f(L.pos && L.pos[1], 0), f(L.pos && L.pos[2], 0)],
rotY: f(L.rotY, 0), esc: M, par: N, comando: g(L.comando) };
}
function y(K, L) { var M = x(K); M.pos[1] = f(L, M.pos[1]); return M; }
function z(K) {
var L = e("FamiliasCat", "familiascat.js");
if (K.tipo === "familia") return L ? L.obter(K.ref.fam) : null;
if (K.tipo === "luz") { var M = n(); for (var N = 0; N < M.length; N++) if (M[N].id === K.ref.fam) return M[N]; }
return null;
}
function A(K, L) {
var M = e("Familia", "familia.js"), N = z(K);
if (!M || !N) return { ok: false, erros: ["a família do item não carregou"] };
var O = {}; Object.keys(L.par || {}).forEach(function (P) { O[P] = L.par[P]; });
return B(M.avaliar(N, K.ref.tipo, O));
}
function B(K) {
if (!K || !K.ok || !K.solidos) return K;
var L = function (O) { return O.reduce(function (P, Q) { return P + (Q.f ? Q.f.length / 3 : 0); }, 0); };
if (L(K.solidos) <= d) return K;
var M = {}, N = {}; Object.keys(K).forEach(function (O) { M[O] = K[O]; });
M.solidos = K.solidos.map(function (O) {
var P = O.lod && O.lod[0], Q = {}; if (!P || !P.v || !P.f) return O;
Object.keys(O).forEach(function (R) { if (R !== "esc" && R !== "uv" && R !== "uvm") Q[R] = O[R]; });
Q.v = P.v; Q.f = P.f; if (P.esc) Q.esc = P.esc; if (P.uvm) Q.uvm = P.uvm;
return Q;
}).filter(function (O) { return !O.f || O.f.length; });
if (K.mob) { Object.keys(K.mob).forEach(function (O) { N[O] = K.mob[O]; }); N.triangulos = L(M.solidos); M.mob = N; }
return M;
}
function C(K) {
var L = K || {}, M = L.RM || e("RenderMat", "rendermat.js");
return {
origem: L.origem && L.origem.length >= 3 ? L.origem : [0, 0, 0],
mapear: L.mapear || function (N) { return M ? M.mapear(N, {}) : { id: "" }; },
params: L.params || function (N, O, P) { return M ? M.parametros(N, { cor: O && O.cor, nome: P }) : null; },
RM: M
};
}
function D(K, L) {
var M = x(K), N = r(M.item), O = C(L);
if (!N || N.tipo === "arvore") return { grupos: [], materiais: [], triangulos: 0, caixa: null, erros: N ? ["vegetação é do Entorno, não tem malha aqui"] : ["item desconhecido: " + M.item] };
var P = A(N, M);
if (!P.ok || !P.solidos) return { grupos: [], materiais: [], triangulos: 0, caixa: null, erros: P.erros || ["não avaliou"] };
var Q = Math.cos(M.rotY), R = Math.sin(M.rotY), S = M.esc, T = O.origem, U = M.pos;
var V = {}, W = [], X = [], Y = {}, Z = 0;
var _ = [Infinity, Infinity, Infinity], $ = [-Infinity, -Infinity, -Infinity];
P.solidos.forEach(function (ba) {
if (ba.forma !== "malha" || !ba.v || !ba.f) return;
var ca = Math.floor(ba.v.length / 3), da = Math.floor(ba.f.length / 3);
var ea = new Array(ca * 3), fa, ga;
for (fa = 0; fa < ca; fa++) { ea[fa * 3] = (ba.x || 0) + ba.v[fa * 3]; ea[fa * 3 + 1] = (ba.y || 0) + ba.v[fa * 3 + 1]; ea[fa * 3 + 2] = (ba.z || 0) + ba.v[fa * 3 + 2]; }
var ha = g(ba.material) || "pintura";
if (!Y.hasOwnProperty(ha)) {
var ia = { materiais: [ha], ifc: "IFCFURNISHINGELEMENT", alfa: 1, cor: null, n: 1 }, ja = O.mapear(ia), ka = ja && ja.id ? O.params(ja.id, ia, ha) : null;
if (!ka) { Y[ha] = -1; } else { Y[ha] = X.length; X.push(ka); }
}
if (Y[ha] < 0) return;
var la = e("BimVeio", "bimveio.js"), ma = X[Y[ha]].textura, na = la && ma && ma.slug ? la.tipoDe(ma.slug) : null, oa = [], pa = [], qa;
var ra = V[ha]; if (!ra) { ra = V[ha] = { mat: Y[ha], pos: [], nor: [], uv: [], idx: [] }; W.push(ha); }
var sa = null;
if (ba.suave) {
sa = new Array(ca * 3); for (fa = 0; fa < sa.length; fa++) sa[fa] = 0;
for (ga = 0; ga < da; ga++) {
var ta = ba.f[ga * 3], ua = ba.f[ga * 3 + 1], va = ba.f[ga * 3 + 2], wa = E(ea, ta, ua, va);
for (var xa = 0; xa < 3; xa++) { var ya = ba.f[ga * 3 + xa]; sa[ya * 3] += wa[0]; sa[ya * 3 + 1] += wa[1]; sa[ya * 3 + 2] += wa[2]; }
}
}
qa = ra.uv.length;
for (ga = 0; ga < da; ga++) {
var za = ba.f[ga * 3], Aa = ba.f[ga * 3 + 1], Ba = ba.f[ga * 3 + 2];
if (!(za < ca && Aa < ca && Ba < ca)) continue;
var Ca = E(ea, za, Aa, Ba), Da = Math.sqrt(Ca[0] * Ca[0] + Ca[1] * Ca[1] + Ca[2] * Ca[2]);
if (!(Da > 1e-12)) continue;
var Ea = ra.pos.length / 3, Fa = [Ca[0] / Da, Ca[1] / Da, Ca[2] / Da];
[za, Aa, Ba].forEach(function (Ha) {
var Ia = ea[Ha * 3] * S, Ja = ea[Ha * 3 + 1] * S, Ka = ea[Ha * 3 + 2] * S;
var La = Ia * Q + Ka * R + U[0] - T[0], Ma = Ja + U[1] - T[1], Na = -Ia * R + Ka * Q + U[2] - T[2];
ra.pos.push(La, Ma, Na);
if (La < _[0]) _[0] = La; if (Ma < _[1]) _[1] = Ma; if (Na < _[2]) _[2] = Na;
if (La > $[0]) $[0] = La; if (Ma > $[1]) $[1] = Ma; if (Na > $[2]) $[2] = Na;
var Oa = Fa;
if (sa) { var Pa = Math.sqrt(sa[Ha * 3] * sa[Ha * 3] + sa[Ha * 3 + 1] * sa[Ha * 3 + 1] + sa[Ha * 3 + 2] * sa[Ha * 3 + 2]); if (Pa > 1e-12) Oa = [sa[Ha * 3] / Pa, sa[Ha * 3 + 1] / Pa, sa[Ha * 3 + 2] / Pa]; }
oa.push(Ia, Ja, Ka); pa.push(Oa[0], Oa[1], Oa[2]);
ra.nor.push(Oa[0] * Q + Oa[2] * R, Oa[1], -Oa[0] * R + Oa[2] * Q);
var Qa = Math.abs(Fa[0]), Ra = Math.abs(Fa[1]), Sa = Math.abs(Fa[2]);
if (Ra >= Qa && Ra >= Sa) ra.uv.push(Ia, Ka); else if (Qa >= Sa) ra.uv.push(Ka, Ja); else ra.uv.push(Ia, Ja);
});
ra.idx.push(Ea, Ea + 1, Ea + 2); Z++;
}
if (na && na.fibra && oa.length) { var Ga = la.uv(oa, pa, null, null, { tipo: na, escala: 1, asp: 1 }, [0, 0, 0], { superficie: false }); for (ga = 0; ga < Ga.length; ga++) ra.uv[qa + ga] = Ga[ga]; }
});
var aa = W.map(function (ba) { var ca = V[ba]; return { mat: ca.mat, pos: new Float32Array(ca.pos), nor: new Float32Array(ca.nor), uv: new Float32Array(ca.uv), idx: new Uint32Array(ca.idx) }; });
return { grupos: aa, materiais: X, triangulos: Z, caixa: Z ? { min: _, max: $ } : null, erros: [] };
}
function E(K, L, M, N) {
var O = K[M * 3] - K[L * 3], P = K[M * 3 + 1] - K[L * 3 + 1], Q = K[M * 3 + 2] - K[L * 3 + 2];
var R = K[N * 3] - K[L * 3], S = K[N * 3 + 1] - K[L * 3 + 1], T = K[N * 3 + 2] - K[L * 3 + 2];
return [P * T - Q * S, Q * R - O * T, O * S - P * R];
}
function F(K, L) {
var M = x(K), N = r(M.item), O = C(L), P = e("FamiliasLuz", "familiasluz.js");
if (!N || N.tipo !== "luz") return { luzes: [], motivo: "o item não é uma luminária" };
if (N.falta) return { luzes: [], motivo: N.falta };
var Q = A(N, M);
if (!Q.ok) return { luzes: [], motivo: (Q.erros || ["não avaliou"]).join("; ") };
var R = M.pos, S = O.origem;
var T = P.luzes(Q.valores, { x: R[0] - S[0], y: R[1] - S[1], z: R[2] - S[2], rotY: M.rotY }, { id: M.id, nome: N.nome, comando: M.comando }, O.RM);
return { luzes: T.luzes, motivo: T.pendente || "" };
}
function G(K) {
var L = K || [], M = 0, N = L.length, O = "";
L.forEach(function (P) { var Q = r(P && P.item); if (Q && Q.tipo !== "arvore") M += I(Q); else M += 0; });
if (N > b) O = "a cena aceita até " + b + " objetos (tem " + N + ")";
else if (M > c) O = "a cena aceita até " + c + " triângulos de objetos (tem " + M + ")";
return { n: N, triangulos: M, ok: !O, motivo: O, maxObjetos: b, maxTriangulos: c };
}
var H = {};
function I(K) {
if (H[K.id] != null) return H[K.id];
var L = A(K, { par: {} }), M = L && L.ok ? (L.mob && L.mob.triangulos || (L.solidos || []).reduce(function (N, O) { return N + (O.f ? O.f.length / 3 : 0); }, 0)) : d;
return (H[K.id] = M);
}
var J = {
MAX_OBJ: b, MAX_TRI: c, TETO_TRI_INST: d, VEGETACAO: i,
catalogo: q, item: r, categorias: s, buscar: t, pendencias: u,
novo: w, normalizar: x, ancorar: y, grupos: D, luz: F, orcamento: G,
triangulosDoItem: function (K) { var L = r(K); return L && L.tipo !== "arvore" ? I(L) : 0; }
};
a.BimCenaObjs = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
