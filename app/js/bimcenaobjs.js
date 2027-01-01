/*RA:b13115ef9562dd2ca1a3a0fc124a8505:36b1439acc441142d052660ad0a21ac3*/
(function (a) {
"use strict";
var b = 300, c = 150000, d = 12000;
function e(J, K) {
if (a[J]) return a[J];
if (typeof require === "function") { try { return require("./" + K); } catch (L) { return null; } }
return null;
}
function f(J, K) { var L = typeof J === "number" ? J : parseFloat(String(J == null ? "" : J).replace(",", ".")); return isFinite(L) ? L : K; }
function g(J) { return J == null ? "" : String(J); }
function h(J) { var K = g(J).toLowerCase(); return K.normalize ? K.normalize("NFD").replace(/[̀-ͯ]/g, "") : K; }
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
if (!m) { var J = e("FamiliasLuz", "familiasluz.js"); m = J ? J.lista() : []; }
return m;
}
function o() {
var J = [], K = e("FamiliasCat", "familiascat.js"), L = e("FamiliasLuz", "familiasluz.js");
function M(N) { N.busca = h([N.nome, N.catNome, N.fabricante, N.ref && (N.ref.fam || N.ref.sp)].join(" ")); J.push(N); }
if (K) {
K.familias().forEach(function (N) {
(N.tipos || []).forEach(function (O) {
var P = O.valores || {};
M({ id: "fam:" + N.id + "/" + O.id, cat: N.categoria || "mobiliario", catNome: N.nome, nome: g(O.nome).replace(/\s+—\s+[\d,. ×x]+\s*cm\s*$/, "") || N.nome, tipo: "familia",
ref: { fam: N.id, tipo: O.id }, dim: [f(P.Largura, 0), f(P.Profundidade, 0), f(P.Altura, 0)], alt: f(P.Altura, 0),
fabricante: g(P.Fabricante), fonte: g(O.fonte) || g(P.Url_ficha) || g(P.Fonte_preco), falta: "" });
});
});
}
if (L) {
n().forEach(function (N) {
(N.tipos || []).forEach(function (O) {
var P = O.valores || {}, Q = "", R = e("Familia", "familia.js");
if (R && L.pendenteDe) { var S = R.avaliar(N, O.id, {}); Q = S && S.ok ? L.pendenteDe(S.valores) : "não avaliou: " + ((S && S.erros) || []).join("; "); }
else Q = p(P);
M({ id: "luz:" + N.id + "/" + O.id, cat: "iluminacao", catNome: N.nome, nome: g(O.nome) || N.nome, tipo: "luz", ref: { fam: N.id, tipo: O.id },
dim: [f(P.Largura, f(P.Diametro, 0)), f(P.Lado, f(P.Largura, f(P.Diametro, 0))), f(P.Altura_corpo, f(P.Comprimento_corpo, f(P.Diametro, 0)))], alt: Math.max(0.02, f(P.Altura_corpo, f(P.Comprimento_corpo, f(P.Diametro, 0)))), fabricante: g(P.Produto),
fonte: g(O.fonte) || g(P.Fonte), falta: Q, acende: !Q });
});
});
}
i.forEach(function (N) {
var O = (N.alt[0] + N.alt[1]) / 2;
M({ id: "veg:" + N.id, cat: "vegetacao", catNome: N.tipo === "arvore" ? "Árvores" : "Arbustos", nome: N.nome, tipo: "arvore", ref: { sp: N.id, tipoVeg: N.tipo },
dim: [O * 0.6, O * 0.6, O], alt: O, fabricante: "EZ-Tree (MIT)", fonte: "EZ-Tree, licença MIT (bim/vendor/jsm/ez-tree); folha e casca do próprio OrçaPRO", falta: "" });
});
return J;
}
function p(J) {
var K = [];
if (!(f(J.Fluxo_lm, 0) > 0) && !(f(J.Fluxo_lm_m, 0) > 0)) K.push("fluxo (lm)");
if (!(f(J.Temperatura_K, 0) >= 1800)) K.push("temperatura de cor (K)");
return K.length ? "sem " + K.join(" e ") + " no catálogo" : "";
}
function q() {
if (!k) { k = o(); l = {}; k.forEach(function (J) { l[J.id] = J; }); }
return k.slice();
}
function r(J) { q(); return l[J] || null; }
function s() {
var J = q(), K = {}, L = [];
J.forEach(function (N) { if (!K[N.cat]) { K[N.cat] = 0; L.push(N.cat); } K[N.cat]++; });
var M = ["mobiliario", "iluminacao", "luminaria", "cozinha", "equipamento", "lazer", "vegetacao"];
L.sort(function (N, O) { var P = M.indexOf(N), Q = M.indexOf(O); return (P < 0 ? 99 : P) - (Q < 0 ? 99 : Q); });
return L.map(function (N) { return { cat: N, nome: j[N] || N, n: K[N] }; });
}
function t(J, K) {
var L = h(J).split(/\s+/).filter(Boolean);
return q().filter(function (M) { return (!K || M.cat === K) && L.every(function (N) { return M.busca.indexOf(N) >= 0; }); });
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
function w(J, K, L, M) {
var N = M || {}, O = K && K.length >= 3 ? [f(K[0], 0), f(K[1], 0), f(K[2], 0)] : [0, 0, 0];
var P = N.id || ("obj-" + Date.now().toString(36) + "-" + (++v).toString(36) + Math.floor(Math.random() * 46656).toString(36));
return { id: P, item: g(J), pos: O, rotY: f(L, 0), esc: f(N.esc, 1), par: N.par || {}, comando: g(N.comando) };
}
function x(J) {
var K = J || {};
var L = Math.min(5, Math.max(0.2, f(K.esc, 1)));
var M = {}; if (K.par && typeof K.par === "object") Object.keys(K.par).forEach(function (N) { var O = K.par[N]; if (typeof O === "number" ? isFinite(O) : typeof O === "string") M[N] = O; });
return { id: g(K.id) || w("").id, item: g(K.item), pos: [f(K.pos && K.pos[0], 0), f(K.pos && K.pos[1], 0), f(K.pos && K.pos[2], 0)],
rotY: f(K.rotY, 0), esc: L, par: M, comando: g(K.comando) };
}
function y(J, K) { var L = x(J); L.pos[1] = f(K, L.pos[1]); return L; }
function z(J) {
var K = e("FamiliasCat", "familiascat.js");
if (J.tipo === "familia") return K ? K.obter(J.ref.fam) : null;
if (J.tipo === "luz") { var L = n(); for (var M = 0; M < L.length; M++) if (L[M].id === J.ref.fam) return L[M]; }
return null;
}
function A(J, K) {
var L = e("Familia", "familia.js"), M = z(J);
if (!L || !M) return { ok: false, erros: ["a família do item não carregou"] };
var N = {}; Object.keys(K.par || {}).forEach(function (O) { N[O] = K.par[O]; });
return L.avaliar(M, J.ref.tipo, N);
}
function B(J) {
var K = J || {}, L = K.RM || e("RenderMat", "rendermat.js");
return {
origem: K.origem && K.origem.length >= 3 ? K.origem : [0, 0, 0],
mapear: K.mapear || function (M) { return L ? L.mapear(M, {}) : { id: "" }; },
params: K.params || function (M, N, O) { return L ? L.parametros(M, { cor: N && N.cor, nome: O }) : null; },
RM: L
};
}
function C(J, K) {
var L = x(J), M = r(L.item), N = B(K);
if (!M || M.tipo === "arvore") return { grupos: [], materiais: [], triangulos: 0, caixa: null, erros: M ? ["vegetação é do Entorno, não tem malha aqui"] : ["item desconhecido: " + L.item] };
var O = A(M, L);
if (!O.ok || !O.solidos) return { grupos: [], materiais: [], triangulos: 0, caixa: null, erros: O.erros || ["não avaliou"] };
var P = Math.cos(L.rotY), Q = Math.sin(L.rotY), R = L.esc, S = N.origem, T = L.pos;
var U = {}, V = [], W = [], X = {}, Y = 0;
var Z = [Infinity, Infinity, Infinity], _ = [-Infinity, -Infinity, -Infinity];
O.solidos.forEach(function (aa) {
if (aa.forma !== "malha" || !aa.v || !aa.f) return;
var ba = Math.floor(aa.v.length / 3), ca = Math.floor(aa.f.length / 3);
var da = new Array(ba * 3), ea, fa;
for (ea = 0; ea < ba; ea++) { da[ea * 3] = (aa.x || 0) + aa.v[ea * 3]; da[ea * 3 + 1] = (aa.y || 0) + aa.v[ea * 3 + 1]; da[ea * 3 + 2] = (aa.z || 0) + aa.v[ea * 3 + 2]; }
var ga = g(aa.material) || "pintura";
if (!X.hasOwnProperty(ga)) {
var ha = { materiais: [ga], ifc: "IFCFURNISHINGELEMENT", alfa: 1, cor: null, n: 1 }, ia = N.mapear(ha), ja = ia && ia.id ? N.params(ia.id, ha, ga) : null;
if (!ja) { X[ga] = -1; } else { X[ga] = W.length; W.push(ja); }
}
if (X[ga] < 0) return;
var ka = e("BimVeio", "bimveio.js"), la = W[X[ga]].textura, ma = ka && la && la.slug ? ka.tipoDe(la.slug) : null, na = [], oa = [], pa;
var qa = U[ga]; if (!qa) { qa = U[ga] = { mat: X[ga], pos: [], nor: [], uv: [], idx: [] }; V.push(ga); }
var ra = null;
if (aa.suave) {
ra = new Array(ba * 3); for (ea = 0; ea < ra.length; ea++) ra[ea] = 0;
for (fa = 0; fa < ca; fa++) {
var sa = aa.f[fa * 3], ta = aa.f[fa * 3 + 1], ua = aa.f[fa * 3 + 2], va = D(da, sa, ta, ua);
for (var wa = 0; wa < 3; wa++) { var xa = aa.f[fa * 3 + wa]; ra[xa * 3] += va[0]; ra[xa * 3 + 1] += va[1]; ra[xa * 3 + 2] += va[2]; }
}
}
pa = qa.uv.length;
for (fa = 0; fa < ca; fa++) {
var ya = aa.f[fa * 3], za = aa.f[fa * 3 + 1], Aa = aa.f[fa * 3 + 2];
if (!(ya < ba && za < ba && Aa < ba)) continue;
var Ba = D(da, ya, za, Aa), Ca = Math.sqrt(Ba[0] * Ba[0] + Ba[1] * Ba[1] + Ba[2] * Ba[2]);
if (!(Ca > 1e-12)) continue;
var Da = qa.pos.length / 3, Ea = [Ba[0] / Ca, Ba[1] / Ca, Ba[2] / Ca];
[ya, za, Aa].forEach(function (Ga) {
var Ha = da[Ga * 3] * R, Ia = da[Ga * 3 + 1] * R, Ja = da[Ga * 3 + 2] * R;
var Ka = Ha * P + Ja * Q + T[0] - S[0], La = Ia + T[1] - S[1], Ma = -Ha * Q + Ja * P + T[2] - S[2];
qa.pos.push(Ka, La, Ma);
if (Ka < Z[0]) Z[0] = Ka; if (La < Z[1]) Z[1] = La; if (Ma < Z[2]) Z[2] = Ma;
if (Ka > _[0]) _[0] = Ka; if (La > _[1]) _[1] = La; if (Ma > _[2]) _[2] = Ma;
var Na = Ea;
if (ra) { var Oa = Math.sqrt(ra[Ga * 3] * ra[Ga * 3] + ra[Ga * 3 + 1] * ra[Ga * 3 + 1] + ra[Ga * 3 + 2] * ra[Ga * 3 + 2]); if (Oa > 1e-12) Na = [ra[Ga * 3] / Oa, ra[Ga * 3 + 1] / Oa, ra[Ga * 3 + 2] / Oa]; }
na.push(Ha, Ia, Ja); oa.push(Na[0], Na[1], Na[2]);
qa.nor.push(Na[0] * P + Na[2] * Q, Na[1], -Na[0] * Q + Na[2] * P);
var Pa = Math.abs(Ea[0]), Qa = Math.abs(Ea[1]), Ra = Math.abs(Ea[2]);
if (Qa >= Pa && Qa >= Ra) qa.uv.push(Ha, Ja); else if (Pa >= Ra) qa.uv.push(Ja, Ia); else qa.uv.push(Ha, Ia);
});
qa.idx.push(Da, Da + 1, Da + 2); Y++;
}
if (ma && ma.fibra && na.length) { var Fa = ka.uv(na, oa, null, null, { tipo: ma, escala: 1, asp: 1 }, [0, 0, 0], { superficie: false }); for (fa = 0; fa < Fa.length; fa++) qa.uv[pa + fa] = Fa[fa]; }
});
var $ = V.map(function (aa) { var ba = U[aa]; return { mat: ba.mat, pos: new Float32Array(ba.pos), nor: new Float32Array(ba.nor), uv: new Float32Array(ba.uv), idx: new Uint32Array(ba.idx) }; });
return { grupos: $, materiais: W, triangulos: Y, caixa: Y ? { min: Z, max: _ } : null, erros: [] };
}
function D(J, K, L, M) {
var N = J[L * 3] - J[K * 3], O = J[L * 3 + 1] - J[K * 3 + 1], P = J[L * 3 + 2] - J[K * 3 + 2];
var Q = J[M * 3] - J[K * 3], R = J[M * 3 + 1] - J[K * 3 + 1], S = J[M * 3 + 2] - J[K * 3 + 2];
return [O * S - P * R, P * Q - N * S, N * R - O * Q];
}
function E(J, K) {
var L = x(J), M = r(L.item), N = B(K), O = e("FamiliasLuz", "familiasluz.js");
if (!M || M.tipo !== "luz") return { luzes: [], motivo: "o item não é uma luminária" };
if (M.falta) return { luzes: [], motivo: M.falta };
var P = A(M, L);
if (!P.ok) return { luzes: [], motivo: (P.erros || ["não avaliou"]).join("; ") };
var Q = L.pos, R = N.origem;
var S = O.luzes(P.valores, { x: Q[0] - R[0], y: Q[1] - R[1], z: Q[2] - R[2], rotY: L.rotY }, { id: L.id, nome: M.nome, comando: L.comando }, N.RM);
return { luzes: S.luzes, motivo: S.pendente || "" };
}
function F(J) {
var K = J || [], L = 0, M = K.length, N = "";
K.forEach(function (O) { var P = r(O && O.item); if (P && P.tipo !== "arvore") L += H(P); else L += 0; });
if (M > b) N = "a cena aceita até " + b + " objetos (tem " + M + ")";
else if (L > c) N = "a cena aceita até " + c + " triângulos de objetos (tem " + L + ")";
return { n: M, triangulos: L, ok: !N, motivo: N, maxObjetos: b, maxTriangulos: c };
}
var G = {};
function H(J) {
if (G[J.id] != null) return G[J.id];
var K = A(J, { par: {} }), L = K && K.ok ? (K.mob && K.mob.triangulos || (K.solidos || []).reduce(function (M, N) { return M + (N.f ? N.f.length / 3 : 0); }, 0)) : d;
return (G[J.id] = L);
}
var I = {
MAX_OBJ: b, MAX_TRI: c, TETO_TRI_INST: d, VEGETACAO: i,
catalogo: q, item: r, categorias: s, buscar: t, pendencias: u,
novo: w, normalizar: x, ancorar: y, grupos: C, luz: E, orcamento: F,
triangulosDoItem: function (J) { var K = r(J); return K && K.tipo !== "arvore" ? H(K) : 0; }
};
a.BimCenaObjs = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
