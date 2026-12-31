/*RA:fd2cc8d6e9c48ab06613a48346ddcab1:cabeb1211d936537bdccadc5c3416439*/
(function (a) {
"use strict";
function b(T, U) {
if (a[T]) return a[T];
if (typeof require === "function") { try { return require(U); } catch (V) {} }
return null;
}
function c() { return b("PerfisAco", "./perfisaco.js"); }
function d(T, U) { if (T == null || T === "") return U; var V = Number(String(T).replace(",", ".")); return isFinite(V) ? V : U; }
function e(T) { return Array.isArray(T) ? T : []; }
function f(T) { return T == null ? "" : String(T); }
function g(T) { return Math.round(T * 100) / 100; }
function h(T) { return Math.round(T * 1000) / 1000; }
function i(T) { return Math.round(T * 1e6) / 1e6; }
function j(T, U) { U = U == null ? 2 : U; var V = (Math.round(d(T, 0) * Math.pow(10, U)) / Math.pow(10, U)).toFixed(U), W = V.charAt(0) === "-"; if (W) V = V.slice(1); var X = V.split("."); return (W ? "-" : "") + X[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (X[1] ? "," + X[1] : ""); }
function k(T) { return f(T).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(T) { T = f(T).toLowerCase(); return T.normalize ? T.normalize("NFD").replace(/[̀-ͯ]/g, "") : T; }
function m(T) { return Math.ceil(i(T) - 1e-9); }
var n = 7850;
var o = "pendente — cotar";
var p = "índice de consumíveis: referência do cliente (editável)";
var q = [
{ codigo: "PEND-FAB-01", chave: "cachorroTerca", descricao: "CACHORRO P/ TERÇA", unidade: "un" },
{ codigo: "PEND-FAB-02", chave: "cachorroContravento", descricao: "CACHORRO P/ CONTRAVENTO", unidade: "un" },
{ codigo: "PEND-FAB-03", chave: "cachorroCorrente", descricao: "CACHORRO P/ LINHA DE CORRENTE", unidade: "un" },
{ codigo: "PEND-FAB-04", chave: "eletrodo250", descricao: "ELETRODO OK-46 Ø 2,50 MM", unidade: "kg" },
{ codigo: "PEND-FAB-05", chave: "eletrodo325", descricao: "ELETRODO OK-46 Ø 3,25 MM", unidade: "kg" },
{ codigo: "PEND-FAB-06", chave: "thinner", descricao: "THINNER (LATA 18 L)", unidade: "lata" },
{ codigo: "PEND-FAB-07", chave: "zarcao", descricao: "ZARCÃO (LATA 18 L)", unidade: "lata" },
{ codigo: "PEND-FAB-08", chave: "disco7", descricao: "DISCO DE CORTE 7\"", unidade: "un" },
{ codigo: "PEND-FAB-09", chave: "disco12", descricao: "DISCO DE CORTE 12\"", unidade: "un" },
{ codigo: "PEND-FAB-10", chave: "calha", descricao: "CALHA CHAPA #18 DESENVOLVIMENTO 600", unidade: "m" },
{ codigo: "PEND-FAB-11", chave: "condutor", descricao: "CONDUTOR 150", unidade: "un" }
];
function r() { return q.map(function (T) { return { codigo: T.codigo, chave: T.chave, descricao: T.descricao, unidade: T.unidade, preco: null, status: o }; }); }
function s(T) { for (var U = 0; U < q.length; U++) if (q[U].chave === T) return q[U]; return null; }
var t = [
{ qtd: 48, comp: 6000, cat: "U 100 x 40 x 3,04", desc: "PERFIL U 100X40X1/8\" X 6000", aprox: "U 100×40 de 1/8\" (3,17 mm): o catálogo tem 3,04 mm" },
{ qtd: 33, comp: 6000, cat: "U 100 x 40 x 4,76", desc: "PERFIL U 100X40X3/16\" X 6000" },
{ qtd: 38, comp: 12000, cat: "BR 3/8\" (D 9,53 mm) Gerdau", desc: "VERGALHÃO CA-25 3/8\" X 12000", aprox: "CA-25: massa da barra redonda do mesmo diâmetro" },
{ qtd: 13, comp: 12000, cat: "BR 5/8\" (D 15,88 mm) Gerdau", desc: "VERGALHÃO CA-25 5/8\" X 12000", aprox: "CA-25: massa da barra redonda do mesmo diâmetro" },
{ qtd: 73, comp: 6000, cat: "TR 40 x 100 x 2 Tuper", desc: "METALON 100X40X2 X 6000" },
{ qtd: 12, comp: 6000, cat: "L 2.1/2\" x 1/4\" Gerdau", desc: "CANTONEIRA 2.1/2\"X1/4\" X 6000" },
{ qtd: 190, comp: 6000, cat: "L 25,4 x 3,17 (serie pol) ArcelorMittal", desc: "CANTONEIRA 1\"X1/8\" X 6000" }
];
var u = [
{ qtd: 36, t: 7.9375, a: 260, b: 500, desc: "CHAPA LISA 5/16\" 260 X 500" },
{ qtd: 72, t: 4.7625, a: 150, b: 500, desc: "CHAPA LISA 3/16\" 150 X 500" }
];
var v = { eletrodo250: 20, eletrodo325: 220, thinner: 8, zarcao: 8, disco7: 25, disco12: 25 };
var w = { cachorroTerca: 84, cachorroContravento: 24, cachorroCorrente: 240 };
var x = [
{ qtd: 108, desc: "PARAFUSO SEXTAVADO 5/8\" X 1.1/2\" C/ PORCA" }, { qtd: 420, desc: "PARAFUSO SEXTAVADO 5/16\" X 1\" C/ PORCA" },
{ qtd: 10, desc: "BARRA ROSCADA 3/8\" X 1000" }, { qtd: 50, desc: "PORCA 3/8\"" }, { qtd: 4, desc: "BARRA ROSCADA 3/4\" X 1000" }, { qtd: 24, desc: "PORCA 3/4\"" },
{ qtd: 62, desc: "CALHA CHAPA #18 DESENV. 600 (m)" }, { qtd: 10, desc: "CONDUTOR 150" }
];
function y(T) { var U = c(), V = U && U.obter ? U.obter(T) : null; return V && d(V.massa, 0) > 0 ? d(V.massa, 0) : null; }
function z() {
var T = 0, U = [];
t.forEach(function (V) { var W = y(V.cat); if (W == null) U.push(V.cat); else T += V.qtd * V.comp / 1000 * W; });
u.forEach(function (V) { T += V.qtd * (V.a / 1000) * (V.b / 1000) * (V.t / 1000) * n; });
return { kg: g(T), ton: h(T / 1000), falta: U };
}
function A() {
var T = z(), U = {};
if (!(T.kg > 0) || T.falta.length) return null;
Object.keys(v).forEach(function (V) { U[V] = i(v[V] / (T.kg / 1000)); });
return U;
}
var B = {
eletrodo250: ["Eletrodo OK-46 Ø 2,50 mm", "kg por tonelada de aço"], eletrodo325: ["Eletrodo OK-46 Ø 3,25 mm", "kg por tonelada de aço"],
thinner: ["Thinner (lata 18 L)", "latas por tonelada"], zarcao: ["Zarcão (lata 18 L)", "latas por tonelada"],
disco7: ["Disco de corte 7\"", "un por tonelada"], disco12: ["Disco de corte 12\"", "un por tonelada"]
};
var C = {
indice: null,
fatorCachorro: { terca: 2, contravento: 2, corrente: 2 },
extras: { calhaM: 0, condutores: 0, barrasRoscadas: [] }
};
function D(T) {
T = T || {};
var U = A() || {}, V = {}, W;
Object.keys(v).forEach(function ($) { var aa = T.indice && T.indice[$] != null ? d(T.indice[$], null) : null; V[$] = aa != null && aa >= 0 ? aa : (U[$] || 0); });
var X = T.fatorCachorro || {}, Y = {};
["terca", "contravento", "corrente"].forEach(function ($) { var aa = d(X[$], C.fatorCachorro[$]); Y[$] = aa >= 0 ? aa : C.fatorCachorro[$]; });
var Z = T.extras || {}, _ = [];
e(Z.barrasRoscadas).forEach(function ($) { if ($ && d($.qtd, 0) > 0) _.push({ rotulo: f($.rotulo), qtd: Math.round(d($.qtd, 0)) }); });
return { indice: V, indiceEditado: !!(T.indice && Object.keys(T.indice).some(function ($) { return T.indice[$] != null && T.indice[$] !== ""; })), fatorCachorro: Y,
extras: { calhaM: Math.max(0, d(Z.calhaM, 0)), condutores: Math.max(0, Math.round(d(Z.condutores, 0))), barrasRoscadas: _ } };
}
var E = [[3.175, "1/8\""], [4.7625, "3/16\""], [6.35, "1/4\""], [7.9375, "5/16\""], [9.525, "3/8\""], [12.7, "1/2\""], [15.875, "5/8\""], [19.05, "3/4\""], [25.4, "1\""]];
function F(T) {
for (var U = 0; U < E.length; U++) if (Math.abs(E[U][0] - T) <= 0.2) return E[U][1];
return j(T, 1) + " mm";
}
function G(T) {
var U = f(T), V;
if ((V = /^BR (\S+) \(D ([\d,.]+) mm\)/.exec(U))) return "VERGALHÃO CA-25 " + V[1];
if ((V = /^TR (\d+) x (\d+) x ([\d,.]+)/.exec(U))) return "METALON " + Math.max(+V[1], +V[2]) + "X" + Math.min(+V[1], +V[2]) + "X" + V[3].replace(".", ",");
if ((V = /^L (\d+(?:\.\d+\/\d+)?)" x (\d+\/\d+)"/.exec(U))) return "CANTONEIRA L " + V[1] + "\"X" + V[2] + "\"";
if ((V = /^L ([\d,]+) x ([\d,]+)/.exec(U))) return "CANTONEIRA L " + V[1] + "X" + V[2] + " MM";
if ((V = /^U (\d+) x (\d+) x ([\d,]+)/.exec(U))) return "PERFIL U " + V[1] + "X" + V[2] + "X" + V[3];
return U.toUpperCase().replace(/\s+(GERDAU|TUPER|VMB|ARCELORMITTAL)$/i, "");
}
function H(T) { var U = /^BR (\S+) \(D/.exec(f(T)); return U ? U[1] : null; }
function I(T) {
var U = l(T);
if (/chumbador/.test(U)) return "chumbador";
if (/banzo da coluna/.test(U)) return "colunaTrel";
if (/^banzo (superior|inferior)|^diagonal|^montante/.test(U)) return "tesoura";
if (/^terca/.test(U)) return "terca";
if (/corrente de terca|^tirante$/.test(U)) return "corrente";
if (/contravento/.test(U)) return "contravento";
if (/^pilar|coluna de tapamento/.test(U)) return "coluna";
if (/viga de cobertura|misula/.test(U)) return "viga";
if (/travessa/.test(U)) return "travessa";
if (/mao-francesa/.test(U)) return "maoFrancesa";
return "outros";
}
var J = { colunaTrel: "COLUNA TRELIÇADA", terca: "TERÇA", corrente: "LINHA DE CORRENTE", contravento: "CONTRAVENTO", chumbador: "CHUMBADOR", coluna: "COLUNA / PILAR", viga: "VIGA DE COBERTURA",
travessa: "TRAVESSA DE FECHAMENTO", maoFrancesa: "MÃO-FRANCESA" };
var K = ["tesoura", "colunaTrel", "coluna", "viga", "terca", "corrente", "contravento", "travessa", "maoFrancesa", "chumbador", "outros"];
function L(T, U, V) {
var W = s(T) || {};
var X = { codigo: W.codigo || "", status: W.codigo ? o : "", preco: null, unidade: W.unidade || "un", qtd: U };
if (V) Object.keys(V).forEach(function (Y) { X[Y] = V[Y]; });
return X;
}
function M(T, U, V) {
var W = D(V), X = [];
T = T || {}; var Y = e(T.pecas), Z = Y.filter(function (Ea) { return Ea.tipo === "Perfil" || Ea.tipo === "Mecânica"; });
var _ = Y.filter(function (Ea) { return Ea.tipo === "Chapa"; });
var $ = {}; K.forEach(function (Ea) { $[Ea] = []; });
Z.forEach(function (Ea) { $[I(Ea.papel)].push(Ea); });
var aa = [], ba = 0;
function ca(Ea, Fa, Ga, Ha) { ba++; aa.push({ item: ba, qtd: Ea, descricao: Fa, tamanho: Ga == null ? null : g(Ga), categoria: Ha }); }
var da = $.tesoura.filter(function (Ea) { return /^banzo inferior/.test(l(Ea.papel)); }), ea = $.tesoura.filter(function (Ea) { return /^banzo superior/.test(l(Ea.papel)); });
var fa = $.tesoura.filter(function (Ea) { return /^(diagonal|montante)/.test(l(Ea.papel)); });
if ($.tesoura.length) {
var ga = 0, ha = 0, ia = da.length ? da : ea;
ia.forEach(function (Ea) { ga += Ea.quantidade; ha += Ea.comprimento / 1000 * Ea.quantidade; });
if (!da.length) { ga = Math.round(ga / 2); ha = ga ? ha / ga * 2 : 0; X.push("Tesoura: não há banzo inferior no modelo — contei as tesouras pela metade dos banzos superiores."); }
else if (ga) ha = ha / ga;
if (ga > 0) {
var ja = (ea[0] || da[0]).perfil, ka = fa.length ? fa[0].perfil : null;
ca(ga, "TESOURA METÁLICA EM PERFIS " + G(ja).replace(/^PERFIL /, "") + (ka ? ", TRELIÇADA EM " + G(ka) : ""), ha, "tesoura");
}
}
K.forEach(function (Ea) {
if (Ea === "tesoura") return;
var Fa = {}, Ga = [];
$[Ea].forEach(function (Ha) {
var Ia = (Ea === "outros" ? l(Ha.papel) + "|" : "") + Ha.perfil + "|" + Ha.comprimento;
if (!Fa[Ia]) { Fa[Ia] = { p: Ha, qtd: 0 }; Ga.push(Ia); }
Fa[Ia].qtd += Ha.quantidade;
});
Ga.sort(function (Ha, Ia) { return Fa[Ia].p.comprimento - Fa[Ha].p.comprimento; });
Ga.forEach(function (Ha) {
var Ia = Fa[Ha], Ja = Ea === "outros" ? f(Ia.p.papel).toUpperCase() : J[Ea];
ca(Ia.qtd, Ja + " EM " + G(Ia.p.perfil).replace(/^PERFIL /, ""), Ia.p.comprimento / 1000, Ea);
});
});
var la = [], ma = 0;
function na(Ea, Fa, Ga) { ma++; var Ha = { item: ma, qtd: Ea, descricao: Fa, unidade: "un", codigo: "", status: "", preco: null }; if (Ga) Object.keys(Ga).forEach(function (Ia) { Ha[Ia] = Ga[Ia]; }); la.push(Ha); return Ha; }
var oa = 0, pa = !U || !e(U.grupos).length;
if (!pa) {
e(U.grupos).forEach(function (Ea) {
e(Ea.compra).forEach(function (Fa) {
oa += d(Ea.kgm, 0) * Fa.comprimento / 1000 * Fa.quantidade;
na(Fa.quantidade, G(Ea.perfil) + " X " + Math.round(Fa.comprimento), { tipo: "barra", comprimento: Fa.comprimento, perfil: Ea.perfil, kg: g(d(Ea.kgm, 0) * Fa.comprimento / 1000 * Fa.quantidade) });
});
});
} else {
X.push("Sem a lista de corte: as barras comerciais (6/12 m) não entraram. Gere o plano de barras (Lista de corte) para a Parte 2 trazer as barras a comprar.");
Z.forEach(function (Ea) { oa += d(Ea.pesoTotal, 0); });
}
var qa = {}, ra = [];
_.forEach(function (Ea) {
var Fa = /#([\d,.]+)[^]*?(\d+) × (\d+) mm/.exec(f(Ea.descricao)); if (!Fa) { X.push("Chapa sem medidas legíveis ficou de fora: " + f(Ea.descricao)); return; }
var Ga = d(Fa[1], 0), Ha = Math.min(+Fa[2], +Fa[3]), Ia = Math.max(+Fa[2], +Fa[3]), Ja = /dobrada/.test(f(Ea.descricao)), Ka = (Ja ? "D" : "L") + "|" + Ga + "|" + Ha + "|" + Ia;
if (!qa[Ka]) { qa[Ka] = { t: Ga, a: Ha, b: Ia, dob: Ja, qtd: 0, kg: 0 }; ra.push(Ka); }
qa[Ka].qtd += Ea.quantidade; qa[Ka].kg += d(Ea.pesoTotal, 0);
});
ra.sort(function (Ea, Fa) { return qa[Fa].t - qa[Ea].t || qa[Fa].b - qa[Ea].b || qa[Fa].a - qa[Ea].a; });
ra.forEach(function (Ea) { var Fa = qa[Ea]; oa += Fa.kg; na(Fa.qtd, (Fa.dob ? "CHAPA DOBRADA " : "CHAPA LISA ") + F(Fa.t) + " " + Math.round(Fa.a) + " X " + Math.round(Fa.b), { tipo: "chapa", kg: g(Fa.kg) }); });
function sa(Ea) { var Fa = 0; $[Ea].forEach(function (Ga) { Fa += Ga.quantidade; }); return Fa; }
var ta = { cachorroTerca: Math.round(sa("terca") * W.fatorCachorro.terca), cachorroContravento: Math.round(sa("contravento") * W.fatorCachorro.contravento), cachorroCorrente: Math.round(sa("corrente") * W.fatorCachorro.corrente) };
["cachorroTerca", "cachorroContravento", "cachorroCorrente"].forEach(function (Ea) {
if (ta[Ea] > 0) { var Fa = L(Ea, ta[Ea]); na(ta[Ea], s(Ea).descricao, { tipo: "cachorro", codigo: Fa.codigo, status: Fa.status, unidade: "un" }); }
});
var ua = b("BimMetalFixacao", "./metalfixacao.js"), va = { parafuso: 1, chumbador: 2, porca: 3, arruela: 4, "chumbador-acessorio": 5 }, wa = {}, xa = [];
e(T.parafusos).forEach(function (Ea) {
if (/^Porca e arruela do tirante/.test(f(Ea.tipo))) { if (Ea.porcas > 0) na(Ea.porcas, "PORCA SEXTAVADA " + f(Ea.diametro), { tipo: "porca" }); return; }
if (!ua) {
if (Ea.quantidade > 0) na(Ea.quantidade, "PARAFUSO SEXTAVADO " + f(Ea.diametro) + (Ea.comprimento ? " X " + Ea.comprimento + " MM" : "") + " C/ PORCA" + (Ea.arruelas ? " E ARRUELA" : "") + (Ea.classe ? " (" + Ea.classe + ")" : ""), { tipo: "parafuso" });
return;
}
ua.itensDoGrupo(Ea).forEach(function (Fa) {
var Ga = Fa.chave;
if (!wa[Ga]) { wa[Ga] = { it: Fa, qtd: 0, kg: 0, kgOk: true }; xa.push(Ga); }
if (Fa.qtd != null) wa[Ga].qtd += Fa.qtd;
if (Fa.massa_kg != null && Fa.qtd != null) wa[Ga].kg += Fa.massa_kg * Fa.qtd; else if (Fa.qtd != null) wa[Ga].kgOk = false;
});
});
xa.sort(function (Ea, Fa) { return (va[wa[Ea].it.tipo] || 9) - (va[wa[Fa].it.tipo] || 9) || (Ea < Fa ? -1 : Ea > Fa ? 1 : 0); });
var ya = 0;
xa.forEach(function (Ea) {
var Fa = wa[Ea], Ga = Fa.it, Ha = Ga.estado === (ua && ua.A_DIMENSIONAR);
if (Fa.kgOk && Fa.kg > 0) ya += Fa.kg;
na(Ga.tipo === "chumbador-acessorio" ? 0 : Fa.qtd, Ga.descricao, { tipo: Ga.tipo, status: Ha ? "A DIMENSIONAR" : "", obs: Ga.obs || "", kg: Fa.kgOk && Fa.kg > 0 ? h(Fa.kg) : null });
});
e(W.extras.barrasRoscadas).forEach(function (Ea) { na(Ea.qtd, "BARRA ROSCADA " + (Ea.rotulo || "") + " X 1000", { tipo: "roscada" }); });
var za = L("calha", W.extras.calhaM, { tipo: "calha" });
na(W.extras.calhaM, "CALHA CHAPA #18 DESENV. 600 (m)", { tipo: "calha", codigo: za.codigo, status: za.status, unidade: "m", obs: W.extras.calhaM > 0 ? "" : "informar: o modelo não tem calha" });
var Aa = L("condutor", W.extras.condutores, { tipo: "condutor" });
na(W.extras.condutores, "CONDUTOR 150", { tipo: "condutor", codigo: Aa.codigo, status: Aa.status, unidade: "un", obs: W.extras.condutores > 0 ? "" : "informar: o modelo não tem condutor" });
var Ba = oa / 1000, Ca = [];
Object.keys(v).forEach(function (Ea) {
var Fa = m(W.indice[Ea] * Ba), Ga = s(Ea);
Ca.push({ chave: Ea, descricao: Ga.descricao, codigo: Ga.codigo, status: o, preco: null, unidade: Ga.unidade, indice: W.indice[Ea], qtd: Fa });
na(Fa, Ga.descricao, { tipo: "consumivel", codigo: Ga.codigo, status: o, unidade: Ga.unidade, indice: W.indice[Ea] });
});
if (!(Ba > 0)) X.push("Sem aço no modelo: os consumíveis ficaram em zero.");
var Da = A();
return { parte1: aa, parte2: la, consumiveis: Ca, avisos: X,
indice: { rotulo: p, editado: W.indiceEditado, porTonelada: W.indice, padrao: Da, rotulos: B, base: z() },
totais: { acoKg: g(oa), acoTon: h(Ba), itensParte1: aa.length, itensParte2: la.length, semPlano: pa },
config: W };
}
function N() {
return { barras: t.map(function (T) { return { qtd: T.qtd, comp: T.comp, cat: T.cat, desc: T.desc, kgm: y(T.cat), aprox: T.aprox || "" }; }),
chapas: u.map(function (T) { return { qtd: T.qtd, t: T.t, a: T.a, b: T.b, desc: T.desc }; }),
consumiveis: JSON.parse(JSON.stringify(v)), cachorros: JSON.parse(JSON.stringify(w)), outros: x.map(function (T) { return { qtd: T.qtd, desc: T.desc }; }), ton: z() };
}
function O(T) {
var U = T.indice;
return U.rotulo + (U.editado ? " — valores ajustados por você" : " — padrão derivado da obra de referência: " + j(U.base.ton, 2) + " t de aço");
}
function P(T, U) {
U = U || {};
var V = '<div data-mrf="relacao">';
if (U.obra) V += '<p style="margin:0 0 6px"><b>' + k(U.obra) + "</b></p>";
V += '<h4 style="margin:8px 0 4px;font-size:13px">Componentes da estrutura</h4><table class="tbl tbl-compacta" data-mrf="parte1"><thead><tr><th class="num">ITEM</th><th class="num">QTDE</th><th>DESCRIÇÃO</th><th class="num">TAMANHO (m)</th></tr></thead><tbody>' +
T.parte1.map(function (W) { return '<tr><td class="num">' + W.item + '</td><td class="num">' + W.qtd + "</td><td>" + k(W.descricao) + '</td><td class="num">' + (W.tamanho == null ? "" : j(W.tamanho, 2)) + "</td></tr>"; }).join("") + "</tbody></table>";
V += '<h4 style="margin:12px 0 4px;font-size:13px">Relação de materiais</h4><table class="tbl tbl-compacta" data-mrf="parte2"><thead><tr><th class="num">ITEM</th><th class="num">QTDE</th><th>DESCRIÇÃO</th><th>Situação</th></tr></thead><tbody>' +
T.parte2.map(function (W) { return '<tr><td class="num">' + W.item + '</td><td class="num">' + j(W.qtd, W.qtd % 1 ? 2 : 0) + "</td><td>" + k(W.descricao) + "</td><td>" + (W.status ? k((W.codigo ? W.codigo + " — " : "") + W.status) : "") + (W.obs ? " " + k(W.obs) : "") + "</td></tr>"; }).join("") + "</tbody></table>";
V += '<p style="font-size:12px;margin:8px 0 0" data-mrf="rotulo-indice"><b>' + k(O(T)) + "</b>. Aço do modelo: " + j(T.totais.acoKg, 0) + " kg (" + j(T.totais.acoTon, 3) + " t). Eletrodo, thinner, zarcão e discos = índice por tonelada × aço; sem preço (pendente — cotar).</p>";
T.avisos.forEach(function (W) { V += '<p style="font-size:12px;margin:4px 0;color:#a86a10">' + k(W) + "</p>"; });
return V + "</div>";
}
function Q(T, U) {
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relação de materiais — formato fábrica</title><style>body{font:13px/1.4 Arial,sans-serif;margin:24px;color:#1d2733}table{border-collapse:collapse;width:100%;margin:6px 0}th,td{border:1px solid #9aa7b4;padding:3px 8px;text-align:left}th{background:#dde5ee}.num{text-align:right}</style></head><body><h2>Relação de materiais — formato fábrica</h2>' + P(T, U) + "</body></html>";
}
function R(T, U, V) {
V = V || {};
var W = new U.Workbook(); W.creator = "OrçaPRO"; W.created = V.data ? new Date(V.data) : new Date(0);
var X = W.addWorksheet("Relação", { pageSetup: { orientation: "portrait", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
X.columns = [{ width: 8 }, { width: 9 }, { width: 62 }, { width: 14 }, { width: 34 }];
var Y = "FFDDE5EE";
function Z(ea, fa) { var ga = X.getRow(ea); fa.forEach(function (ha, ia) { var ja = ga.getCell(ia + 1); ja.value = ha; ja.font = { bold: true }; ja.fill = { type: "pattern", pattern: "solid", fgColor: { argb: Y } }; ja.border = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } }; }); }
function _(ea, fa, ga) { var ha = X.getRow(ea); fa.forEach(function (ia, ja) { var ka = ha.getCell(ja + 1); ka.value = ia; ka.border = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } }; if (ga && ga[ja]) ka.numFmt = ga[ja]; }); }
X.getCell("A1").value = "RELAÇÃO DE MATERIAIS — FORMATO FÁBRICA"; X.getCell("A1").font = { bold: true, size: 14 };
X.getCell("A2").value = V.obra || ""; var $ = 4;
X.getCell("A" + $).value = "COMPONENTES DA ESTRUTURA"; X.getCell("A" + $).font = { bold: true }; $++;
Z($++, ["ITEM", "QTDE", "DESCRIÇÃO", "TAMANHO (m)"]);
T.parte1.forEach(function (ea) { _($++, [ea.item, ea.qtd, ea.descricao, ea.tamanho], [null, "0", null, "#,##0.00"]); });
$++; X.getCell("A" + $).value = "RELAÇÃO DE MATERIAIS"; X.getCell("A" + $).font = { bold: true }; $++;
Z($++, ["ITEM", "QTDE", "DESCRIÇÃO", "", "SITUAÇÃO"]);
T.parte2.forEach(function (ea) { _($++, [ea.item, ea.qtd, ea.descricao, "", ea.status ? (ea.codigo ? ea.codigo + " — " : "") + ea.status + (ea.obs ? " (" + ea.obs + ")" : "") : (ea.obs || "")], [null, ea.qtd % 1 ? "#,##0.00" : "0"]); });
$++; X.getCell("A" + $).value = p + " — aço do modelo " + j(T.totais.acoKg, 0) + " kg (" + j(T.totais.acoTon, 3) + " t)"; X.getCell("A" + $).font = { italic: true };
var aa = W.addWorksheet("Consumíveis (índice)");
aa.columns = [{ header: "Consumível", width: 34 }, { header: "Código", width: 14 }, { header: "Unid.", width: 8 }, { header: "Índice por tonelada de aço", width: 26 }, { header: "Qtd. nesta obra", width: 16 }, { header: "Situação", width: 20 }];
aa.getRow(1).font = { bold: true };
T.consumiveis.forEach(function (ea) { aa.addRow([ea.descricao, ea.codigo, ea.unidade, ea.indice, ea.qtd, ea.status]); });
aa.getColumn(4).numFmt = "0.000"; aa.addRow([]); aa.addRow([p + (T.indice.editado ? " — ajustado" : " — padrão da obra de referência: " + j(T.indice.base.ton, 2) + " t de aço")]);
var ba = W.addWorksheet("Pendentes — cotar");
ba.columns = [{ header: "Código", width: 14 }, { header: "Item de catálogo", width: 44 }, { header: "Unid.", width: 8 }, { header: "Preço", width: 12 }, { header: "Situação", width: 22 }];
ba.getRow(1).font = { bold: true };
r().forEach(function (ea) { ba.addRow([ea.codigo, ea.descricao, ea.unidade, "", ea.status]); });
var ca = W.addWorksheet("Fixação (massa)");
ca.columns = [{ header: "Descrição", width: 62 }, { header: "Qtde", width: 9 }, { header: "Massa total (kg)", width: 18 }, { header: "Situação", width: 18 }, { header: "Observação", width: 60 }];
ca.getRow(1).font = { bold: true };
T.parte2.forEach(function (ea) { if (/^(parafuso|chumbador|porca|arruela|chumbador-acessorio)$/.test(ea.tipo || "")) ca.addRow([ea.descricao, ea.qtd, ea.kg == null ? "" : ea.kg, ea.status || "ok", ea.obs || ""]); });
ca.addRow([]); ca.addRow(["Massa de porca/arruela/parafuso: valor do fabricante onde existe; senão estimativa pela geometria (sem chanfro, 10-20 % acima). Fonte e regra: js/metalfixacao.js."]);
var da = W.addWorksheet("Leia-me");
["NativBIM — Metálica: relação de materiais no formato da fábrica (Parte 1 componentes, Parte 2 materiais).",
"Barras comerciais: da lista de corte (6 e 12 m) do modelo. Chapas: peça a peça. Parafusos, porcas: do modelo. Cachorro: 1 por ligação (2 pontas por peça, fator editável).",
"Calha e condutores não existem no modelo: foram digitados (campo 'informar' quando zerados).",
p + ": eletrodo, thinner, zarcão e discos = índice por tonelada de aço da obra de referência da metalúrgica (galpão 20×30, pé-direito 8 m) × aço desta obra. Não é norma: ajuste com a prática da fábrica.",
"Nenhum preço foi inventado: os itens sem insumo no catálogo estão como 'pendente — cotar'.",
"Modelagem e fabricação — não é cálculo estrutural."].concat(T.avisos).forEach(function (ea) { da.addRow([ea]); });
da.getColumn(1).width = 140;
return W;
}
var S = {
CONFIG: C, STATUS_PEND: o, ROTULO_INDICE: p, INDICE_ROTULOS: B,
cfg: D, montar: M, catalogoPendente: r, referenciaCliente: N, indicePadrao: A, tonReferencia: z,
categoria: I, perfilRot: G, espessuraRot: F, barraRot: H,
html: P, htmlDocumento: Q, xlsx: R, textoIndice: O, br: j
};
a.BimMetalRelacaoFab = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
