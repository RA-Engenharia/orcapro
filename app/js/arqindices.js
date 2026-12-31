/*RA:a0ab84116bdc713530368e20f2282bdc:af9ea6142e4088020d0f8b037d931ed0*/
(function (a) {
"use strict";
function b(u, v) {
if (a[u]) return a[u];
if (typeof require === "function") { try { return require(v); } catch (w) { } }
return null;
}
function c() { return b("ArqGeo", "./arqgeo.js"); }
function d(u) { return Array.isArray(u) ? u : []; }
function e(u) { return u == null ? "" : String(u); }
function f(u, v) { var w = Number(u); return u != null && u !== "" && isFinite(w) ? w : v; }
function g(u) { return Math.round(u * 10000) / 10000; }
function h(u) { return Math.round(u * 100) / 100; }
var i = {
uberlandia: { nome: "Uberlândia/MG — LC 812/2026 (exemplo)", ocupacaoMax: 60, permeavelMin: 20, aproveitamentoMax: null, conferir: true,
fonte: "Valores de exemplo informados pela RA (taxa de ocupação ≤ 60 %, permeabilidade ≥ 20 %); a lei não foi lida aqui: CONFERIR NA LEI e no zoneamento do lote." }
};
var j = { nome: "", ocupacaoMax: null, permeavelMin: null, aproveitamentoMax: null, conferir: false, fonte: "Informe os limites do município e do zoneamento do lote." };
var k = /(grama|gramado|jardim|canteiro|terra|perme|drenante|vegeta|horta|pomar|solo)/i;
var l = /(deck\s*vazado|vazado)/i;
var m = /(grama|gramado|jardim|canteiro|terra|solo|vegeta|brita drenante|seixo)/i;
function n(u) {
if (u && typeof u === "object") {
return { nome: e(u.nome), ocupacaoMax: f(u.ocupacaoMax, null), permeavelMin: f(u.permeavelMin, null), aproveitamentoMax: f(u.aproveitamentoMax, null), conferir: !!u.conferir, fonte: e(u.fonte) };
}
var v = i[e(u).toLowerCase()];
return v ? n(v) : n(j);
}
function o(u) { return d(u).map(function (v) { return Array.isArray(v) ? [+v[0], +v[1]] : [+v.x, +v.z]; }); }
function p(u, v, w, x) {
var y = u.uniaoArea(v), z = u.uniaoArea(w), A = u.uniaoArea(x);
var B = y + z - u.uniaoArea(v.concat(w)), C = y + A - u.uniaoArea(v.concat(x)), D = z + A - u.uniaoArea(w.concat(x));
var E = u.uniaoArea(v.concat(w, x)) - y - z - A + B + C + D;
return Math.max(0, B - E);
}
function q(u, v) { return v.nomes[u] || ("divisa " + (u + 1)); }
function r(u, v) {
var w = u.length, x = [], y = [], z;
for (z = 0; z < w; z++) { var A = u[z], B = u[(z + 1) % w]; x.push((A[1] + B[1]) / 2); }
var C = isFinite(v) && v >= 0 && v < w ? v : x.indexOf(Math.max.apply(null, x));
var D = u[C], E = u[(C + 1) % w], F = E[0] - D[0], G = E[1] - D[1], H = Math.sqrt(F * F + G * G) || 1, I = -1, J = -1;
for (z = 0; z < w; z++) {
if (z === C) continue;
var K = u[z], L = u[(z + 1) % w], M = L[0] - K[0], N = L[1] - K[1], O = Math.sqrt(M * M + N * N) || 1;
var P = Math.abs((M * F + N * G) / (O * H));
var Q = Math.abs(((K[0] + L[0]) / 2 - D[0]) * (-G / H) + ((K[1] + L[1]) / 2 - D[1]) * (F / H));
if (P > 0.9 && Q > J) { J = Q; I = z; }
}
for (z = 0; z < w; z++) y.push(z === C ? "frente" : (z === I ? "fundos" : "lateral"));
var R = { esq: 0, dir: 0 };
for (z = 0; z < w; z++) if (y[z] === "lateral") {
var S = u[z], T = u[(z + 1) % w], U = (S[0] + T[0]) / 2, V = 0, W;
for (W = 0; W < w; W++) V += u[W][0]; V /= w;
y[z] = U < V ? "lateral esquerda" : "lateral direita";
}
return { frente: C, fundos: I, nomes: y };
}
function s(u, v) {
var w = c(), x = v || {}, y = u || {}, z = [];
var A = n(x.limites || {}), B = y.terreno || {}, C = B.divisa;
var D = null, E = "";
if (d(x.contornoLote).length >= 3) { D = o(x.contornoLote); E = "contorno informado"; }
else if (C && d(C.pts).length >= 3) { D = C.pts; E = "divisa do terreno (" + (C.nome || C.id) + ")"; }
var F = D ? w.areaPol(D) : null;
if (f(x.areaTerreno, 0) > 0) { F = +x.areaTerreno; E = D ? E + "; área informada" : "área informada"; }
if (!(F > 0)) z.push("Sem a divisa do lote (op divisa do terreno) nem a área do terreno: as taxas e os recuos não são calculados. Informe o contorno do lote.");
function G(wa) { return function (xa) { return xa.status === wa; }; }
var H = {};
if (D && d(y.ambientes).length) d(y.paredes).forEach(function (wa) {
if (wa.muro || !(f(wa.altura, 0) > 0 && f(wa.altura, 0) <= 3) || f(wa.pav, 0) !== 0 || d(wa.pts).length < 3) return;
var xa = D.some(function (ya, za) { var Aa = D[(za + 1) % D.length]; return wa.pts.every(function (Ba) { return I(Ba, ya, Aa) <= 0.35; }); });
if (!xa) return;
if (d(y.ambientes).some(function (ya) { return d(ya.pts).length > 2 && !K(ya) && wa.pts.some(function (za, Aa) { return w.distPolSeg(ya.pts, za, wa.pts[(Aa + 1) % wa.pts.length]) < 0.3; }); })) return;
H[wa.id] = 1;
});
function I(wa, xa, ya) { var za = ya[0] - xa[0], Aa = ya[1] - xa[1], Ba = za * za + Aa * Aa, Ca = Ba ? Math.max(0, Math.min(1, ((wa[0] - xa[0]) * za + (wa[1] - xa[1]) * Aa) / Ba)) : 0; return Math.sqrt(Math.pow(wa[0] - xa[0] - Ca * za, 2) + Math.pow(wa[1] - xa[1] - Ca * Aa, 2)); }
function J(wa, xa) {
var ya = [];
d(y.paredes).filter(function (za) { return !za.muro && !H[za.id]; }).filter(wa).forEach(function (za) { ya.push({ pts: za.pts, pav: za.pav }); });
d(y.pilares).filter(wa).forEach(function (za) { ya.push({ pts: za.pts, pav: za.pav }); });
d(y.lajes).filter(wa).forEach(function (za) { if (za.piso || xa) ya.push({ pts: za.pts, pav: za.pav }); });
d(y.ambientes).filter(wa).filter(function (za) { return !K(za); }).forEach(function (za) { ya.push({ pts: za.pts, pav: za.pav }); });
return ya;
}
function K(wa) {
var xa = wa.params || {};
if (xa.permeavel === true || xa.permeavel === "true" || xa.permeavel === 1 || xa.permeavel === "1") return true;
return k.test(e(wa.piso)) || k.test(e(wa.nome)) || l.test(e(wa.piso));
}
var L = Math.max(1, d(y.pavimentos).length);
function M(wa) {
var xa = 0, ya = [];
for (var za = 0; za < L; za++) {
var Aa = w.uniaoArea(wa.filter(function (Ba) { return (Ba.pav || 0) === za; }).map(function (Ba) { return Ba.pts; }));
ya.push(Aa); xa += Aa;
}
return { total: xa, por: ya };
}
var N = J(G("existente")), O = J(G("demolido")), P = J(G("novo"));
var Q = M(N), R = M(O), S = M(P), T = M(N.concat(P));
var U = { existente: h(Q.total), demolir: h(R.total), construir: h(S.total), total: h(T.total) };
var V = [];
for (var W = 0; W < L; W++) V.push({ pav: W, nome: (d(y.pavimentos)[W] || {}).nome || "Térreo", existente: h(Q.por[W]), demolir: h(R.por[W]), construir: h(S.por[W]), total: h(T.por[W]) });
function X(wa, xa) {
var ya = J(wa, true).map(function (za) { return za.pts; });
if (xa) d(y.telhados).filter(wa).forEach(function (za) { ya.push(x.beiralNaProjecao && za.pBeiral ? za.pBeiral : za.pts); });
return ya;
}
var Y = function (wa) { return wa.status === "existente" || wa.status === "novo"; };
var Z = function (wa) { return wa.status === "existente" || wa.status === "demolido"; };
var _ = X(Y, true), $ = X(Z, true), aa = X(G("existente"), true);
var ba = w.uniaoArea(_), ca = w.uniaoArea($), da = w.uniaoArea(aa);
var ea = D ? Math.max(0, ba - (ba + w.uniaoArea([D]) - w.uniaoArea(_.concat([D])))) : 0;
if (ea > 0.005) z.push("Parte da edificação (" + h(ea).toString().replace(".", ",") + " m²) está FORA da divisa do lote: confira o contorno do lote e as paredes.");
if (x.beiralNaProjecao !== true && d(y.telhados).some(function (wa) { return wa.beiral > 0; })) z.push("A projeção usa o contorno do telhado SEM o beiral; se a lei do município conta o beiral, ligue 'beiralNaProjecao'.");
var fa = [];
d(B.subregioes).forEach(function (wa) {
if (m.test(e(wa.material)) || k.test(e(wa.nome))) fa.push({ rotulo: wa.nome || ("Sub-região " + wa.id) + " (" + (wa.material || "?") + ")", pts: wa.pts, fator: 1, origem: "terreno" });
});
d(y.ambientes).forEach(function (wa) {
if (!K(wa)) return;
var xa = l.test(e(wa.piso));
fa.push({ rotulo: wa.nome + (wa.piso ? " (" + wa.piso + ")" : ""), pts: wa.pts, fator: xa ? f(x.fatores && x.fatores.deckVazado, 1) : 1, origem: "ambiente", deck: xa });
});
d(x.permeaveis).forEach(function (wa) {
var xa = d(wa.pts).length ? o(wa.pts) : null;
if (!xa && wa.ambienteId != null) d(y.ambientes).forEach(function (ya) { if (ya.id === String(wa.ambienteId)) xa = ya.pts; });
if (!xa && wa.subregiaoId != null) d(B.subregioes).forEach(function (ya) { if (ya.id === String(wa.subregiaoId)) xa = ya.pts; });
if (xa && xa.length >= 3) fa.push({ rotulo: e(wa.rotulo) || "Região permeável", pts: xa, fator: f(wa.fator, 1), origem: "informada" });
});
if (fa.some(function (wa) { return wa.deck; })) z.push("Deck vazado contado como permeável com fator " + String(f(x.fatores && x.fatores.deckVazado, 1)).replace(".", ",") + ": conferir na lei do município.");
var ga = 0, ha = [];
fa.forEach(function (wa) {
var xa = D ? p(w, [wa.pts], [D], _) : 0;
ha.push({ rotulo: wa.rotulo, area: h(xa), fator: wa.fator, origem: wa.origem, util: h(xa * wa.fator) });
ga += xa * wa.fator;
});
if (fa.length > 1) {
var ia = 0; fa.forEach(function (wa) { ia += w.areaPol(wa.pts); });
if (ia - w.uniaoArea(fa.map(function (wa) { return wa.pts; })) > 0.01) z.push("Há regiões permeáveis que se sobrepõem: a área permeável pode estar contada em dobro.");
}
var ja = { ok: true, terreno: { area: F != null ? h(F) : null, fonte: E, contorno: D }, areas: U, porPavimento: V,
projecao: { existente: h(da), antes: h(ca), depois: h(ba), foraDoLote: h(ea) }, permeavel: { area: h(ga), regioes: ha },
limites: A, avisos: z, ocupacaoPct: null, permeavelPct: null, aproveitamento: null, antes: { ocupacaoPct: null, aproveitamento: null }, recuos: [], verificacao: [], murosDivisa: Object.keys(H) };
if (F > 0) {
ja.ocupacaoPct = h(ba / F * 100); ja.permeavelPct = h(ga / F * 100); ja.aproveitamento = h(T.total / F);
ja.antes = { ocupacaoPct: h(ca / F * 100), aproveitamento: h((Q.total + R.total) / F) };
}
if (D) {
var ka = J(Y, true).map(function (wa) { return wa.pts; }), la = d(y.telhados).filter(Y).map(function (wa) { return wa.pBeiral || wa.pts; });
var ma = r(D, x.frente), na = D.length;
for (var oa = 0; oa < na; oa++) {
var pa = D[oa], qa = D[(oa + 1) % na], ra = qa[0] - pa[0], sa = qa[1] - pa[1], ta = Infinity, ua = Infinity;
ka.forEach(function (wa) { var xa = w.distPolSeg(wa, pa, qa); if (xa < ta) ta = xa; });
la.forEach(function (wa) { var xa = w.distPolSeg(wa, pa, qa); if (xa < ua) ua = xa; });
ja.recuos.push({ lado: oa, nome: ma.nomes[oa], de: pa, para: qa, comprimento: h(Math.sqrt(ra * ra + sa * sa)), recuo: ta === Infinity ? null : h(ta), recuoCobertura: ua === Infinity ? null : h(ua) });
}
ja.ladoFrente = ma.frente; ja.ladoFundos = ma.fundos;
}
function va(wa, xa, ya, za, Aa, Ba) {
var Ca = { indice: wa, rotulo: xa, valor: ya, limite: za, op: Aa, un: Ba, atende: null, texto: "" };
if (za == null) { Ca.texto = "informe o limite"; }
else if (ya == null) { Ca.texto = "sem cálculo"; }
else { Ca.atende = Aa === "<=" ? ya <= za + 1e-9 : ya >= za - 1e-9; Ca.texto = Ca.atende ? "ATENDE" : "NÃO ATENDE"; }
return Ca;
}
ja.verificacao.push(va("ocupacao", "Taxa de ocupação", ja.ocupacaoPct, A.ocupacaoMax, "<=", "%"));
ja.verificacao.push(va("permeavel", "Taxa de permeabilidade", ja.permeavelPct, A.permeavelMin, ">=", "%"));
ja.verificacao.push(va("aproveitamento", "Coeficiente de aproveitamento", ja.aproveitamento, A.aproveitamentoMax, "<=", ""));
if (!A.ocupacaoMax && !A.permeavelMin && !A.aproveitamentoMax) z.push("Limites do município não informados: os índices saem sem a comparação ATENDE / NÃO ATENDE.");
if (A.conferir) z.push("Limites de EXEMPLO (" + (A.nome || "município") + "): conferir na lei e no zoneamento do lote antes de protocolar.");
return ja;
}
var t = { calcular: s, limitesDe: n, MUNICIPIOS: i, LIMITES_VAZIOS: j, classificarLados: r, PERMEAVEL_RE: k, _areaMenos: p };
a.ArqIndices = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
