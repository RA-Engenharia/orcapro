/*RA:fa71e9fc759a1ea0fac1a1b846beade2:1bfcac0954e3f918ce87eff7ddb0455b*/
(function (a) {
"use strict";
function b(U, V) {
if (a[U]) return a[U];
if (typeof require === "function") { try { return require(V); } catch (W) {} }
return null;
}
function c(U, V) { if (U == null || U === "") return V; var W = Number(U); return isFinite(W) ? W : V; }
function d(U) { return typeof U === "number" && isFinite(U); }
function e(U) { return Array.isArray(U) ? U : []; }
function f(U) { return U == null ? "" : String(U); }
function g(U) { return Math.round(U * 10000) / 10000; }
function h(U) { return Math.round(U * 1e6) / 1e6; }
function i(U) { return U == null ? U : JSON.parse(JSON.stringify(U)); }
function j(U, V) { return !!U && Object.prototype.hasOwnProperty.call(U, V); }
function k(U, V) { return (Math.round(U * Math.pow(10, V == null ? 2 : V)) / Math.pow(10, V == null ? 2 : V)).toFixed(V == null ? 2 : V).replace(".", ","); }
function l(U) { return (typeof U === "string" && U.length > 0 && U.length <= 120) || d(U); }
function m() { return b("BimTelhado", "./bimtelhado.js"); }
function n() { return b("BimTelhadoEstrut", "./bimtelhadoestrut.js"); }
function o() { return b("BimArq", "./bimarq.js"); }
var p = "drywall-12_5-madeira";
var q = { espMm: 12.5, largura: 1.20, comprimento: 2.40, fonte: "SINAPI 06/2026, insumo 39413: chapa de gesso acartonado standard (ST), 12,5 mm, 1200 × 2400 mm" };
var r = { recuo: 0.20, profundidade: 0.12, espSarrafo: 0.40, espBarrote: 1.20, secaoSarrafo: "5x5", secaoBarrote: "5x10", margemParede: 0.05,
espLuminarias: 1.20, margemLuminarias: 0.40, tipoLuminaria: "spote" };
var s = { recuo: [0.05, 1.5], profundidade: [0.03, 0.8] };
var t = {
base: "SINAPI 06/2026 (MG)",
forroDrywall: { cod: "96110", un: "M2", aprox: true, desc: "FORRO EM DRYWALL PARA AMBIENTES RESIDENCIAIS, INCLUSIVE ESTRUTURA UNIDIRECIONAL DE FIXAÇÃO", obs: "a composição traz estrutura de aço (canaleta e pendural): com estrutura de madeira só a chapa, os parafusos e o tratamento das juntas valem — a estrutura de madeira vai à parte" },
sancaGesso: { cod: "99054", un: "M2", aprox: true, desc: "ACABAMENTOS PARA FORRO (SANCA DE GESSO, MONTADA NA OBRA)", obs: "sanca de gesso montada na obra: a de drywall com luz indireta é parecida, não igual" },
fundoSelador: { cod: "88484", un: "M2", desc: "FUNDO SELADOR ACRÍLICO, APLICAÇÃO MANUAL EM TETO, UMA DEMÃO" },
pinturaTeto: { cod: "104640", un: "M2", desc: "PINTURA LÁTEX ACRÍLICA STANDARD, APLICAÇÃO MANUAL EM TETO, DUAS DEMÃOS" }
};
function u(U) { var V = t[U]; return V ? { codigo: V.cod, un: V.un, descricao: V.desc, base: t.base, aproximado: !!V.aprox, obs: V.obs || null } : null; }
var v = { pq18e: "luminaria|plafon_quadrada|embutir|18", spote: "luminaria|spot_par20|embutir|-", p60e: "luminaria|painel_60x60|embutir|-", pq24s: "luminaria|plafon_quadrada|sobrepor|24", pc12s: "luminaria|plafon_circular|sobrepor|12/13" };
function w(U) {
var V = b("BimInstSinapi", "./biminstsinapi.js"), W = v[String(U)], X = V && W && V.chaves ? V.chaves[W] : null;
return X && X.length ? { codigo: X[0][0], un: X[0][1], descricao: X[0][2], base: "SINAPI 06/2026 (MG)", aproximado: false, obs: null } : null;
}
function x(U) { return [Number(U.x), Number(U.z)]; }
function y(U) { var V = 0; for (var W = 0, X = U.length; W < X; W++) { var Y = U[W], Z = U[(W + 1) % X]; V += Y[0] * Z[1] - Z[0] * Y[1]; } return V / 2; }
function z(U) { var V = 0; for (var W = 0, X = U.length; W < X; W++) { var Y = U[W], Z = U[(W + 1) % X]; V += Math.sqrt((Z[0] - Y[0]) * (Z[0] - Y[0]) + (Z[1] - Y[1]) * (Z[1] - Y[1])); } return V; }
function A(U) { return { x: h(U[0]), z: h(U[1]) }; }
function B(U, V) {
var W = false, X = V.length;
for (var Y = 0, Z = X - 1; Y < X; Z = Y++) { var _ = V[Y], $ = V[Z]; if (((_[1] > U[1]) !== ($[1] > U[1])) && (U[0] < ($[0] - _[0]) * (U[1] - _[1]) / ($[1] - _[1]) + _[0])) W = !W; }
return W;
}
function C(U, V, W) {
var X = W[0] - V[0], Y = W[1] - V[1], Z = X * X + Y * Y, _ = Z > 0 ? Math.max(0, Math.min(1, ((U[0] - V[0]) * X + (U[1] - V[1]) * Y) / Z)) : 0;
var $ = V[0] + _ * X - U[0], aa = V[1] + _ * Y - U[1]; return Math.sqrt($ * $ + aa * aa);
}
function D(U, V) { var W = Infinity; for (var X = 0, Y = V.length; X < Y; X++) W = Math.min(W, C(U, V[X], V[(X + 1) % Y])); return W; }
function E(U) { return y(U) >= 0 ? U.slice() : U.slice().reverse(); }
function F(U, V) {
var W = i(U), X = [], Y = V[String(U.forro)];
W.tipo = "sanca"; W.ok = false;
W.recuoEf = d(Number(U.recuo)) ? Number(U.recuo) : r.recuo;
W.profundidadeEf = d(Number(U.profundidade)) ? Number(U.profundidade) : r.profundidade;
W.luzEf = U.luz !== false;
if (!Y) { X.push("O forro desta sanca não existe mais."); W.avisos = X; return W; }
if (!Y.ok || e(Y.contorno).length < 3) { X.push("O forro não fechou (ver os avisos dele): sem sanca."); W.avisos = X; return W; }
var Z = m(); if (!Z || !Z.deslocar) { X.push("O motor de deslocamento (js/bimtelhado.js) não carregou."); W.avisos = X; return W; }
var _ = E(e(Y.contorno).map(x));
if (e(Y.contorno).some(function (aa) { return aa && aa.m; })) X.push("O contorno do forro tem arco: a sanca segue só os pontos dele.");
var $ = Z.deslocar(_, _.map(function () { return -W.recuoEf; }));
if (!$ || $.length < 3 || !(y($) > 0.05)) { X.push("Recuo de " + k(W.recuoEf) + " m grande demais para este forro: diminua o recuo."); W.avisos = X; return W; }
W.interno = $.map(A); W.contorno = _.map(A);
W.comprimento = g(z($));
W.areaTotal = g(y(_)); W.areaCentral = g(y($)); W.areaFaixa = g(y(_) - y($));
W.areaTesteira = g(W.comprimento * W.profundidadeEf);
W.areaDesenvolvida = g(W.areaFaixa + W.areaTesteira);
W.fitaLedM = W.luzEf ? W.comprimento : 0;
W.cota = h(c(Y.cota, 0)); W.cotaFaixa = h(W.cota + W.profundidadeEf);
W.espessura = h(c(Y.espessura, 0.0125));
W.ok = true;
if (X.length) W.avisos = X;
return W;
}
function G(U) {
if (!l(U.id)) return false;
if (U.forro !== undefined && !l(U.forro)) return false;
if (U.recuo !== undefined && U.recuo !== null && !(d(U.recuo) && U.recuo >= s.recuo[0] && U.recuo <= s.recuo[1])) return false;
if (U.profundidade !== undefined && U.profundidade !== null && !(d(U.profundidade) && U.profundidade >= s.profundidade[0] && U.profundidade <= s.profundidade[1])) return false;
if (U.luz !== undefined && U.luz !== null && typeof U.luz !== "boolean") return false;
return U.forro !== undefined || U.recuo !== undefined || U.profundidade !== undefined || U.luz !== undefined;
}
function H(U) { return U && U.op === "sanca" ? G(U) : undefined; }
function I(U, V) {
if (!U || !V) return false;
var W = V.sanca || (V.sanca = { m: {}, ord: [] });
if (U.op === "sanca") {
if (H(U) !== true) return false;
var X = !W.m[U.id];
if (X) { if (U.forro === undefined) return false; W.m[U.id] = { id: U.id }; W.ord.push(U.id); }
["forro", "recuo", "profundidade", "luz"].forEach(function (Y) { if (!j(U, Y)) return; if (U[Y] === null) delete W.m[U.id][Y]; else W.m[U.id][Y] = U[Y]; });
return true;
}
if (U.op === "apagar" && W.m[U.id]) { delete W.m[U.id]; W.ord.splice(W.ord.indexOf(U.id), 1); return true; }
return false;
}
function J(U, V) {
var W = U && U.sanca; if (!W || !W.ord.length || !V) return;
var X = {}; e(V.forros).forEach(function (Y) { X[String(Y.id)] = Y; });
V.sancas = W.ord.map(function (Y) { return F(W.m[Y], X); });
V.sancas.forEach(function (Y) { if (Y.ok && X[String(Y.forro)]) X[String(Y.forro)].sancaInterno = Y.interno.map(function (Z) { return { x: Z.x, z: Z.z }; }); });
}
function K(U) {
if (!U || typeof U.estender !== "function") return false;
return U.estender({ nome: "forro-drywall-sanca", aplicar: I, valida: H, fim: J });
}
function L(U, V) { var W = null; e(U && U.forros).forEach(function (X) { if (String(X.id) === String(V)) W = X; }); return W; }
function M(U, V) { var W = null; e(U && U.sancas).forEach(function (X) { if (X.ok && String(X.forro) === String(V)) W = X; }); return W; }
function N(U) { var V = n(); return V && V.secaoMadeira ? V.secaoMadeira(U) : null; }
function O(U, V, W) {
W = W || {}; var X = L(U, V), Y = o(), Z = n(), _ = [], $ = [];
if (!X) return { ok: false, motivo: "Forro não encontrado: " + V };
if (!X.ok) return { ok: false, motivo: "O forro não fechou: sem estrutura." };
if (!Y || !Z) return { ok: false, motivo: "Motores da estrutura (js/bimarq.js, js/bimtelhadoestrut.js) não carregaram." };
var aa = d(Number(W.espacamento)) ? Number(W.espacamento) : r.espSarrafo;
var ba = d(Number(W.espBarrote)) ? Number(W.espBarrote) : r.espBarrote;
var ca = N(W.secaoSarrafo || r.secaoSarrafo), da = N(W.secaoBarrote || r.secaoBarrote);
if (!ca || !da) return { ok: false, motivo: "Seção fora do catálogo (" + Z.FONTE_MADEIRA + ")." };
$.push("espaçamento entre sarrafos " + k(aa) + " m — " + (d(Number(W.espacamento)) ? "informado" : "ADOTADO, NÃO VERIFICADO: o manual do fabricante da chapa não foi achado em fonte pública (Knauf/Placo bloqueiam o acesso); conferir antes de comprar"));
$.push("barrotes a cada " + k(ba) + " m (ADOTADO) e seções do catálogo " + Z.FONTE_MADEIRA + ": sarrafo " + ca.b * 100 + "×" + ca.h * 100 + " cm, barrote " + da.b * 100 + "×" + da.h * 100 + " cm");
var ea = M(U, V), fa = E(e(X.contorno).map(x)), ga = ea ? ea.interno.map(x) : fa;
var ha = c(X.cota, 0) + c(X.espessura, 0.0125);
var ia = 0, ja = [], ka = "tef-" + X.id + "-";
var la = ga.map(function (Ka) { return Ka[0]; }), ma = ga.map(function (Ka) { return Ka[1]; }), na = Math.max.apply(null, la) - Math.min.apply(null, la), oa = Math.max.apply(null, ma) - Math.min.apply(null, ma);
var pa = W.dir === "x" ? true : (W.dir === "z" ? false : na <= oa);
var qa = pa ? [0, 1] : [1, 0], ra = [-qa[1], qa[0]];
function sa(Ka, La, Ma, Na, Oa) {
var Pa = Y.vigaPerfil([Ka[0], Ka[1]], [La[0], La[1]], { perfil: { forma: "ret", b: Ma.b, h: Ma.h }, material: "madeira", topo: Na });
if (!Pa) return null;
Pa.id = ka + (++ia); Pa.nome = Oa === "forro-sarrafo" ? "Sarrafo do forro" : (Oa === "forro-barrote" ? "Barrote do forro" : "Sarrafo da faixa da sanca");
Pa.cob = { forro: String(X.id), papel: Oa, material: "madeira" };
ja.push(Pa); return Pa;
}
function ta(Ka, La, Ma, Na, Oa, Pa, Qa) {
var Ra = Infinity, Sa = -Infinity;
Ka.forEach(function (_a) { var $a = Pa[0] * _a[0] + Pa[1] * _a[1]; if ($a < Ra) Ra = $a; if ($a > Sa) Sa = $a; });
var Ta = Ra + r.margemParede, Ua = Sa - r.margemParede, Va = Ua > Ta ? Math.max(1, Math.ceil((Ua - Ta) / La - 1e-9)) : 0, Wa, Xa = 0, Ya = 0;
for (Wa = 0; Wa <= Va; Wa++) {
var Za = Va === 0 ? (Ra + Sa) / 2 : Ta + (Ua - Ta) * Wa / Va;
Z.cordasU(Ka, Za, Pa, Qa).forEach(function (_a) {
var $a = [Za * Pa[0] + (_a[0] + r.margemParede) * Qa[0], Za * Pa[1] + (_a[0] + r.margemParede) * Qa[1]], ab = [Za * Pa[0] + (_a[1] - r.margemParede) * Qa[0], Za * Pa[1] + (_a[1] - r.margemParede) * Qa[1]];
if (Math.sqrt(($a[0] - ab[0]) * ($a[0] - ab[0]) + ($a[1] - ab[1]) * ($a[1] - ab[1])) < 0.2) return;
if (Math.sqrt(($a[0] - ab[0]) * ($a[0] - ab[0]) + ($a[1] - ab[1]) * ($a[1] - ab[1])) > 6) Ya++;
if (sa($a, ab, Ma, Na, Oa)) Xa++;
});
}
if (Ya) _.push(Ya + " peça(s) de " + Oa.replace("forro-", "") + " passam de 6 m (maior comprimento do catálogo): emendar.");
return Xa;
}
var ua = ta(ga, aa, ca, ha + ca.h, "forro-sarrafo", qa, ra);
var va = ta(ga, ba, da, ha + ca.h + da.h, "forro-barrote", ra, [-ra[1], ra[0]]);
var wa = 0;
if (ea) {
var xa = ea.cotaFaixa + c(X.espessura, 0.0125);
for (var ya = 0; ya < fa.length; ya++) {
var za = fa[ya], Aa = fa[(ya + 1) % fa.length], Ba = Math.sqrt((Aa[0] - za[0]) * (Aa[0] - za[0]) + (Aa[1] - za[1]) * (Aa[1] - za[1]));
if (Ba < 0.3) continue;
var Ca = (Aa[0] - za[0]) / Ba, Da = (Aa[1] - za[1]) / Ba, Ea = -Da, Fa = Ca;
var Ga = r.margemParede + ca.b / 2;
if (sa([za[0] + Ea * Ga, za[1] + Fa * Ga], [Aa[0] + Ea * Ga, Aa[1] + Fa * Ga], ca, xa + ca.h, "forro-faixa")) wa++;
}
}
if (!ja.length) return { ok: false, motivo: "Nenhuma peça gerada para o forro." };
var Ha = e(U.caixas).filter(function (Ka) { return Ka && Ka.cob && String(Ka.cob.forro) === String(X.id); }).map(function (Ka) { return { op: "apagar", id: Ka.id }; });
var Ia = { op: "lote", id: "tef-" + X.id, origem: "estrutura-forro", ops: Ha.concat(ja.map(function (Ka) { return { op: "criar", id: Ka.id, caixa: Y.paraOp(Ka) }; })) };
var Ja = { ok: true, forro: X.id, lote: Ia, ops: [Ia], pecas: ja, premissas: $, avisos: _, resumo: { sarrafos: ua, barrotes: va, faixa: wa, espacamento: aa } };
Ja.resumo.total = Z.resumoDePecas(ja, "madeira");
return Ja;
}
function P(U, V, W) {
W = W || {}; var X = L(U, V), Y = [], Z = [];
if (!X) return { ok: false, motivo: "Forro não encontrado: " + V };
if (!X.ok) return { ok: false, motivo: "O forro não fechou: sem luminárias." };
var _ = W.tipoId || r.tipoLuminaria, $ = d(Number(W.espacamento)) ? Number(W.espacamento) : r.espLuminarias, aa = d(Number(W.margem)) ? Number(W.margem) : r.margemLuminarias;
var ba = M(U, V), ca = ba ? ba.interno.map(x) : E(e(X.contorno).map(x)), da = e(X.furos).map(function (ya) { return e(ya.pts).map(x); });
Z.push("espaçamento da grade " + k($) + " m, a " + k(aa) + " m das bordas — " + (d(Number(W.espacamento)) ? "informado" : "ADOTADO (a conferir no projeto luminotécnico; as frentes de elétrica definem os pontos)"));
var ea = ca.map(function (ya) { return ya[0]; }), fa = ca.map(function (ya) { return ya[1]; });
var ga = Math.min.apply(null, ea) + aa, ha = Math.max.apply(null, ea) - aa, ia = Math.min.apply(null, fa) + aa, ja = Math.max.apply(null, fa) - aa;
if (!(ha >= ga) || !(ja >= ia)) return { ok: false, motivo: "O forro é pequeno demais para a margem de " + k(aa) + " m." };
var ka = Math.max(1, Math.round((ha - ga) / $) + 1), la = Math.max(1, Math.round((ja - ia) / $) + 1), ma = [], na = c(X.cota, 0) - c(X.deslocNivel, 0), oa = 0, pa, qa;
for (pa = 0; pa < ka; pa++) for (qa = 0; qa < la; qa++) {
var ra = ka === 1 ? (ga + ha) / 2 : ga + (ha - ga) * pa / (ka - 1), sa = la === 1 ? (ia + ja) / 2 : ia + (ja - ia) * qa / (la - 1), ta = [ra, sa];
if (!B(ta, ca) || D(ta, ca) < aa - 1e-3) continue;
if (da.some(function (ya) { return B(ta, ya); })) continue;
var ua = { Altura_montagem: g(c(X.deslocNivel, 2.6)) };
if (W.circuito) ua.Circuito = String(W.circuito);
ma.push({ op: "familia", id: "lum-" + X.id + "-" + (++oa), famId: "ra-luminaria", tipoId: _, x: g(ra), y: g(na), z: g(sa), rotY: 0, inst: ua });
}
if (!ma.length) return { ok: false, motivo: "Nenhum ponto coube dentro do forro com a margem de " + k(aa) + " m." };
var va = "lum-" + X.id + "-", wa = e(U.familias).filter(function (ya) { return ya && String(ya.id).indexOf(va) === 0; }).map(function (ya) { return { op: "apagar", id: ya.id }; });
var xa = { op: "lote", id: "tlu-" + X.id, origem: "luminarias-forro", ops: wa.concat(ma) };
return { ok: true, forro: X.id, lote: xa, ops: [xa], n: ma.length, tipoId: _, premissas: Z, avisos: Y };
}
function Q(U, V) {
if (!V || !V.ok) return e(U).slice();
var W = V.lote, X = [], Y = -1;
e(U).forEach(function (Z) { if (Z && Z.op === "lote" && Z.id === W.id) { if (Y < 0) Y = X.length; return; } X.push(Z); });
if (Y < 0) Y = X.length;
X.splice(Y, 0, W);
return X;
}
function R(U, V, W, X, Y, Z) {
var _ = { grupo: "Forro", item: U, un: V, qtd: g(W), sinapi: X || null, orcarAParte: !X, obs: Y || null };
if (Z) Object.keys(Z).forEach(function ($) { _[$] = Z[$]; });
return _;
}
function S(U) {
var V = [], W = [];
e(U && U.forros).forEach(function (X) {
if (!X || !X.ok || !X.tipoForro || String(X.tipoForro.id).indexOf("drywall") !== 0) return;
var Y = M(U, X.id), Z = Y ? Y.areaFaixa : 0, _ = Y ? Y.areaTesteira : 0, $ = { forro: X.id };
V.push(R("Forro de drywall 12,5 mm (chapa, parafusos e tratamento das juntas) — sem a faixa da sanca", "m²", c(X.area, 0) - Z, u("forroDrywall"), t.forroDrywall.obs, $));
if (Y) {
V.push(R("Sanca de drywall com luz indireta (faixa superior + testeira: " + k(Y.areaFaixa) + " + " + k(Y.areaTesteira) + " m²; recuo " + k(Y.recuoEf) + " m, profundidade " + k(Y.profundidadeEf) + " m)", "m²", Y.areaDesenvolvida, u("sancaGesso"), t.sancaGesso.obs, $));
V.push(R("Sanca — extensão (comprimento da linha da testeira)", "m", Y.comprimento, null, "para a fita de LED e a conferência; a composição de sanca é por m²", $));
if (Y.fitaLedM > 0) V.push(R("Fita de LED da sanca (luz indireta) e fonte", "m", Y.fitaLedM, null, "sem composição na base: orçar à parte", $));
}
V.push(R("Fundo selador acrílico no forro (uma demão)", "m²", c(X.area, 0) + _, u("fundoSelador"), null, $));
V.push(R("Pintura látex acrílica no forro (duas demãos)", "m²", c(X.area, 0) + _, u("pinturaTeto"), null, $));
var aa = e(U.caixas).filter(function (ea) { return ea && ea.cob && String(ea.cob.forro) === String(X.id); });
if (aa.length) {
var ba = 0, ca = 0; aa.forEach(function (ea) { ba += c(ea.comprimento, 0); ca += c(ea.volume, 0); });
V.push(R("Estrutura de madeira do forro (" + aa.length + " peças, " + k(ba) + " m)", "m³", ca, null, "sarrafos e barrotes do catálogo do fornecedor (medidas brutas); espaçamento NÃO verificado no manual do fabricante da chapa", $));
} else if (X.telhado == null) W.push("Forro " + X.id + ": sem estrutura de madeira lançada — a estrutura do forro NÃO está no quantitativo.");
var da = {};
e(U.familias).forEach(function (ea) {
if (!ea || ea.famId !== "ra-luminaria") return;
var fa = E(e(X.contorno).map(x));
if (!B([ea.x, ea.z], fa)) return;
var ga = c(ea.y, 0) + c(ea.inst && ea.inst.Altura_montagem, 0);
if (Math.abs(ga - c(X.cota, 0)) > 0.06) return;
da[ea.tipoId] = (da[ea.tipoId] || 0) + 1;
});
Object.keys(da).forEach(function (ea) {
var fa = w(ea);
V.push(R("Luminária embutida no forro (família ra-luminaria, tipo " + ea + ")", "un", da[ea], fa, fa ? null : "tipo sem composição SINAPI na tabela das instalações: orçar à parte", $));
});
});
return { itens: V, avisos: W };
}
var T = {
TIPO_ID: p, CHAPA: q, PADRAO: r, LIM: s, SINAPI: t, sin: u, sinLuminaria: w,
calcularSanca: F, valida: H, aplicarOp: I, fim: J, registrar: K,
opsEstruturaForro: O, opsLuminarias: P, opsSubstituir: Q, quantitativo: S,
opSanca: function (U, V) {
V = V || {}; var W = { op: "sanca", id: U, forro: V.forro != null ? String(V.forro) : V.forro };
["recuo", "profundidade", "luz"].forEach(function (X) { if (V[X] !== undefined && V[X] !== null) W[X] = V[X]; });
return G(W) ? W : null;
}
};
K(b("BimEdit", "./bimedit.js"));
a.BimForroDrywall = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
