/*RA:18f4c2252c0b3a2f02ccfccf741881c0:bc9aa79e74621e4914e9d591a06ed076*/
(function (a) {
"use strict";
function b(u, v) {
if (a[u]) return a[u];
if (typeof require === "function") { try { return require(v); } catch (w) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ArqQuadros", "./arqquadros.js"); }
function f() { return b("ArqGeo", "./arqgeo.js"); }
function g() { return b("Marmoraria", "./marmoraria.js"); }
function h() { return b("MarmorariaPranchas", "./marmorariapranchas.js"); }
function i(u) { return Array.isArray(u) ? u : []; }
function j(u) { return u == null ? "" : String(u); }
function k(u, v) { u = parseFloat(u); return isFinite(u) ? u : v; }
function l(u) { return (Math.round(u * 1000) / 1000).toString(); }
var m = "#c00000", n = "#C50606", o = [20, 15, 10, 25, 50];
function p(u) {
var v = g(), w = f(), x = [];
if (!v || !h() || !h().desenhos) return x;
i(u && u.moveis).forEach(function (y) {
if (y.status === "demolido" || !v.ehMarmoraria(y.famId) || !y.valores) return;
var z = /cozinha/.test(j(y.famId)), A = null;
try { A = v.montar(y.valores, { ambiente: z ? "cozinha" : "banheiro" }); } catch (D) { A = null; }
if (!A) return;
var B = "";
i(u.ambientes).forEach(function (D) { if (!B && D.status !== "demolido" && D.pav === y.pav && i(D.pts).length >= 3 && w.pontoEmPol([y.x, y.z], D.pts)) B = j(D.nome).toUpperCase(); });
var C = x.length + 1;
x.push({ id: "marm-" + y.id, rotulo: "B" + C, m: y, def: A, ambiente: B, nome: z ? "BANCADA DE COZINHA" : "BANCADA DE BANHEIRO" });
});
return x;
}
function q(u) {
var v = [];
u.e.forEach(function (w) {
if (w.t !== "H") { v.push(w); return; }
var x = w.pts, y = +w.esp || 1, z = Infinity, A = -Infinity, B, C;
x.forEach(function (K) { z = Math.min(z, K[0] + K[1]); A = Math.max(A, K[0] + K[1]); });
for (B = Math.floor(z / (y * Math.SQRT2)); B <= Math.ceil(A / (y * Math.SQRT2)); B++) {
var D = B * y * Math.SQRT2, E = [];
for (C = 0; C < x.length; C++) {
var F = x[C], G = x[(C + 1) % x.length], H = F[0] + F[1] - D, I = G[0] + G[1] - D;
if ((H < 0 && I >= 0) || (H >= 0 && I < 0)) { var J = H / (H - I); E.push(F[0] + (G[0] - F[0]) * J); }
}
E.sort(function (K, L) { return K - L; });
for (C = 0; C + 1 < E.length; C += 2) v.push({ t: "L", c: "EST-HACHURA", p: [Math.round(E[C] * 1000) / 1000, Math.round((D - E[C]) * 1000) / 1000, Math.round(E[C + 1] * 1000) / 1000, Math.round((D - E[C + 1]) * 1000) / 1000] });
}
});
u.e = v;
}
function r(u, v) {
q(v);
var w = v.e.filter(function (A) { return A.c === "EST-COTA"; }), x = v.e.filter(function (A) { return A.c !== "EST-COTA"; });
var y = new u.Desenho(v.modelo); y.e = w;
v.e = x;
var z = y.svg().replace(/stroke="#000"/g, 'stroke="' + n + '"').replace(/fill="#000"/g, 'fill="' + n + '"');
return v.svg() + z;
}
function s(u, v, w, x) {
var y = u.A, z = c(), A = v.E.T, B = u.avisos, C = u.def && u.def.numero, D = h().desenhos, E = D.BP, F = w.def, G = g().quantitativo(F), H = E.MODELOS.ra;
var I = Math.round(y.w * 0.56), J = y.x + 2, K = F.furos.length + (F.cubas.length ? 1 : 0) + 1, L = o[o.length - 1], M, N = false;
var O = 0, P = 0;
for (M = 0; M < o.length && !N; M++) {
var Q = new E.Desenho(H), R = D.planta(Q, F, 0, 0, o[M]), S = D.frontal(Q, F, 0, R.base + 10, o[M]);
if (F.L * 1000 / o[M] + K * 7 + 24 <= I && R.base + S.h + 46 + K * 7 <= y.h - 40 && !E.sobreposicoes({ caixasTexto: Q.cx, segmentosCota: Q.cs }).length) { L = o[M]; N = true; O = R.base; P = S.h; }
}
if (!N) B.push("Página " + C + " (" + w.rotulo + "): a bancada não cabe em 1:20, 1:25 nem 1:50 nesta folha.");
var T = "1:" + L, U = new E.Desenho(H), V = y.y + 2;
var W = z.titulo(v, J + 2, V, "PLANTA DA PEÇA - " + w.rotulo, T, 1), X = J + 8 + K * 7, Y = V + W + K * 7 + 6;
var Z = D.planta(U, F, X, Y, L), _ = Z.base + 10;
var $ = z.titulo(v, J + 2, _, "VISTA FRONTAL - " + w.rotulo, T, 2); _ += $ + 4;
var aa = D.frontal(U, F, X, _, L);
var ba = y.x + I + 4, ca = y.w - I - 8, da = y.y + 2, ea = Math.round(y.h * 0.27);
var fa = z.titulo(v, ba, da, "IMAGEM ESQUEMÁTICA - " + w.rotulo, "SEM ESCALA", 3), ga = da + fa + 2, ha = ea - fa - 2, ia = null;
if (x && x.temFoto) {
var ja = w.m.pts ? f().bbox(w.m.pts) : [w.m.x - 1, w.m.z - 1, w.m.x + 1, w.m.z + 1], ka = { x0: ja[0] - 0.4, z0: ja[1] - 0.4, x1: ja[2] + 0.4, z1: ja[3] + 0.4, y0: k(w.m.h0, 0) - 0.05, y1: k(w.m.h1, 1.2) + 0.4 };
ia = x.fotoDe("marm-" + w.m.id, x.argsIso(ka, 45));
}
if (ia) {
var la = Math.min(ca, ha * ia.w / ia.h), ma = la * ia.h / ia.w;
v.add('<image data-im="' + ia.key + '" x="' + l(ba) + '" y="' + l(ga) + '" width="' + l(la) + '" height="' + l(ma) + '" preserveAspectRatio="none" href="' + ia.href + '"/>'); v.ret(ba, ga, la, ma, "ARQ-FINA");
} else {
v.ret(ba, ga, ca, ha, "ARQ-FINA");
v.texto(ba + ca / 2, ga + ha / 2 - 1, "IMAGEM 3D DA BANCADA: ABRA O MODELO NO BIM PARA GERAR", A.nota, { al: "C", cor: m });
v.texto(ba + ca / 2, ga + ha / 2 + 3, "(A FOTO SAI DA PRÓPRIA CENA 3D; NADA É DESENHADO POR FORA)", A.nota * 0.9, { al: "C", cor: m });
B.push("Página " + C + " (" + w.rotulo + "): a imagem 3D da bancada não saiu — o 3D do BIM não está aberto.");
}
var na = da + ea + 6, oa = z.titulo(v, ba, na, "DETALHE DA BORDA - " + w.rotulo, "1:2", 4), pa = D.detalheBorda(U, F, ba + 4, na + oa + 4);
var qa = na + oa + 4 + pa.h + 4, ra = e(), sa = j(F.pedra && F.pedra.nome) ? (j(F.pedra.nome) + (F.pedra.tipo ? " (" + F.pedra.tipo + ")" : "")).toUpperCase() : { t: "informe", cor: m };
var ta = ra.tabela(v, ba, qa, ca, "MARMORARIA", [{ t: "CÓD", f: 0.8, al: "C" }, { t: "LEGENDA", f: 2.4, al: "E" }, { t: "QTD", f: 0.7, al: "C" }, { t: "MATERIAL", f: 2.4, al: "E" }, { t: "AMBIENTE", f: 1.6, al: "E" }],
[[w.rotulo, w.nome, "01", sa, w.ambiente || { t: "informe", cor: m }]]);
var ua = D.lista(F, G), va = ra.tabela(v, ba, qa + ta.h + 5, ca, "LISTA DE PEÇAS", [{ t: "PEÇA", f: 0.8, al: "C" }, { t: "DESCRIÇÃO", f: 2.2, al: "E" }, { t: "DIMENSÕES (MM)", f: 2.2, al: "C" }, { t: ["ÁREA", "(M²)"], f: 1, al: "D" }], ua.linhas.map(function (za) { return za.total ? { total: [za.total[0], za.total[1], "", za.total[3]] } : [za[0], za[1], za[2], za[3]]; }));
var wa = qa + ta.h + 5 + va.h + 6;
v.texto(ba, wa + A.nota, "IMPRESCINDÍVEL A REALIZAÇÃO DE MEDIÇÃO IN LOCO", A.tabelaCab * 0.9, { peso: 0.2 });
var xa = wa + A.nota * 3;
["Cotas em milímetros, a partir da borda esquerda e da frente da peça. Conferir o gabarito da cuba e da torneira na obra.", "Acrescentar o percentual de perda na soma da compra do material."].forEach(function (za) {
d().quebrar(za, A.nota * 0.9, ca).forEach(function (Aa) { v.texto(ba, xa, Aa, A.nota * 0.9); xa += A.nota * 1.4; });
});
i(F.avisos).concat(i(F.pendencias)).forEach(function (za) { B.push("Página " + C + " (" + w.rotulo + "): " + j(za)); });
B.push("Página " + C + " (" + w.rotulo + "): a vista lateral da bancada não existe no motor de marmoraria (planta, vista frontal e detalhe da borda sim): informe se a obra pede.");
var ya = E.sobreposicoes({ caixasTexto: U.cx, segmentosCota: U.cs });
if (ya.length) B.push("Página " + C + " (" + w.rotulo + "): " + ya.length + " sobreposição(ões) no desenho da bancada (ex.: '" + ya[0].a + "' x '" + ya[0].b + "').");
v.add(r(E, U));
return { escala: T, sobreposicoes: ya.length };
}
var t = { VERSAO: 1, ESCALAS: o, bancadas: p, desenhar: s };
a.ArqCadMarmoraria = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
