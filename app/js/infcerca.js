/*RA:68e249fedf09718a37c4a774eb099ee5:1c29d541b11ac86fefbf2c0577740afa*/
(function (a) {
"use strict";
function b($, aa) { if (a[$]) return a[$]; if (typeof require === "function") { try { return require(aa); } catch (ba) {} } return null; }
function c() { return b("BimTerreno", "./bimterreno.js"); }
function d($) { return Array.isArray($) ? $ : []; }
function e($) { return $ == null ? "" : String($); }
function f($) { return typeof $ === "number" && isFinite($); }
function g($, aa) { if ($ == null || $ === "") return aa; var ba = Number(String($).replace(",", ".")); return isFinite(ba) ? ba : aa; }
function h($) { return Math.round($ * 1e4) / 1e4; }
function i($) { return Math.round($ * 1e3) / 1e3; }
function j($) { return Math.round($ * 100) / 100; }
var k = 256 * 1024;
var l = ["infCerca", "infCercaApagar"];
function m($) { return !!$ && typeof $.op === "string" && l.indexOf($.op) >= 0; }
var n = {
espacamento: 3.0,
comprimento: 2.0,
enterrado: 0.5,
diametro: 0.12,
fiadas: 5,
fiadaBaixo: 0.20,
fiadaTopo: 0.05,
esticDiametro: 0.18,
esticComprimento: null,
esticCadaM: 0,
escora: false,
escoraDiametro: 0.10, escoraComprimento: 1.6,
perdaArame: 0.05,
grampos: 2
};
var o = {
espacamento: [0.5, 10], comprimento: [1, 4], enterrado: [0.2, 1.5], diametro: [0.04, 0.4], fiadas: [1, 12], fiadaBaixo: [0.02, 1], fiadaTopo: [0, 0.5],
esticDiametro: [0.06, 0.6], esticComprimento: [1, 4.5], esticCadaM: [0, 500], escoraDiametro: [0.04, 0.3], escoraComprimento: [0.5, 4], perdaArame: [0, 0.5], grampos: [0, 6]
};
var p = {
espacamento: "Espaçamento dos mourões (m)", comprimento: "Comprimento do mourão (m)", enterrado: "Enterrado (m)", diametro: "Diâmetro do mourão (m)", fiadas: "Fiadas de arame",
fiadaBaixo: "Fiada de baixo, do chão (m)", fiadaTopo: "Fiada de cima, do topo (m)", esticDiametro: "Diâmetro do esticador (m)", esticComprimento: "Comprimento do esticador (m; vazio = o do comum)",
esticCadaM: "Esticador a cada N m em reta longa (0 = desligado)", escora: "Escora em cada esticador", escoraDiametro: "Diâmetro da escora (m)", escoraComprimento: "Comprimento da escora (m)",
perdaArame: "Perda de arame (fração)", grampos: "Grampos por mourão e fiada"
};
var q = "padrão do projetista (RA)";
function r($, aa) {
if ($ === "fiadas" || $ === "grampos") return f(aa) && Math.floor(aa) === aa && aa >= o[$][0] && aa <= o[$][1];
if ($ === "escora") return typeof aa === "boolean";
if ($ === "esticComprimento") return aa === null || (f(aa) && aa >= o[$][0] && aa <= o[$][1]);
return o[$] ? f(aa) && aa >= o[$][0] && aa <= o[$][1] : false;
}
function s($) {
var aa = f($.comprimento) ? $.comprimento : n.comprimento, ba = f($.enterrado) ? $.enterrado : n.enterrado, ca = aa - ba;
if (!(ca >= 0.3)) return "o mourão precisa sair do chão pelo menos 0,30 m (comprimento " + aa + " − enterrado " + ba + ")";
var da = f($.fiadaBaixo) ? $.fiadaBaixo : n.fiadaBaixo, ea = f($.fiadaTopo) ? $.fiadaTopo : n.fiadaTopo, fa = f($.fiadas) ? $.fiadas : n.fiadas;
if (fa >= 2 && !(ca - ea > da + 1e-9)) return "a fiada de baixo (" + da + " m) tem de ficar abaixo da de cima (altura livre " + i(ca) + " − " + ea + " m do topo)";
if (fa === 1 && !(ca - ea >= 0.02)) return "a fiada única não cabe na altura livre";
var ga = $.esticComprimento == null ? aa : $.esticComprimento;
if (!(ga - ba >= 0.3)) return "o esticador precisa sair do chão pelo menos 0,30 m";
return null;
}
function t($, aa, ba, ca) {
aa = Math.max(1, Math.round(aa));
if (aa === 1) return [h($ - ca)];
var da = $ - ca, ea = (da - ba) / (aa - 1), fa = [];
for (var ga = 0; ga < aa; ga++) fa.push(h(ba + ea * ga));
return fa;
}
function u($, aa) { var ba = aa.x - $.x, ca = aa.z - $.z; return Math.sqrt(ba * ba + ca * ca); }
function v($, aa) {
var ba = [];
d($).forEach(function (ca) { var da = { x: g(ca && ca.x, NaN), z: g(ca && ca.z, NaN) }; if (!f(da.x) || !f(da.z)) return; if (ba.length && u(ba[ba.length - 1], da) < 1e-3) return; ba.push(da); });
if (aa && ba.length > 1 && u(ba[0], ba[ba.length - 1]) < 1e-3) ba.pop();
return ba;
}
function w($, aa, ba, ca) {
var da = v($, aa), ea = [], fa = [], ga = 0, ha;
if (da.length < 2) return { postes: [], trechos: [], compPlanta: 0, pontos: da };
var ia = aa ? da.length : da.length - 1;
for (ha = 0; ha < ia; ha++) {
var ja = da[ha], ka = da[(ha + 1) % da.length], la = u(ja, ka), ma = Math.max(1, Math.ceil(la / ba - 1e-9)), na;
for (na = 0; na < ma; na++) {
var oa = na / ma, pa = na === 0 ? "esticador" : "comum";
if (na > 0 && ca > 0) { var qa = la * oa, ra = la * (na - 1) / ma; if (Math.floor(qa / ca + 1e-9) > Math.floor(ra / ca + 1e-9)) pa = "esticador"; }
ea.push({ x: h(ja.x + (ka.x - ja.x) * oa), z: h(ja.z + (ka.z - ja.z) * oa), tipo: pa, s: h(ga + la * oa), trecho: ha });
}
fa.push({ de: ha, para: (ha + 1) % da.length, len: h(la), n: ma, passo: h(la / ma) });
ga += la;
}
if (!aa) { var sa = da[da.length - 1]; ea.push({ x: h(sa.x), z: h(sa.z), tipo: "esticador", s: h(ga), trecho: ia - 1 }); }
return { postes: ea, trechos: fa, compPlanta: h(ga), pontos: da };
}
function x($) {
var aa = {}, ba;
for (ba in n) aa[ba] = n[ba];
for (ba in n) { if ($ && $[ba] !== undefined && $[ba] !== null) aa[ba] = $[ba]; }
if ($ && $.esticComprimento === null) aa.esticComprimento = null;
if (aa.esticComprimento == null) aa.esticComprimento = aa.comprimento;
return aa;
}
function y($, aa) {
aa = aa || {};
var ba = x($), ca = $.fechada === true, da = [], ea = f(aa.base) ? aa.base : 0;
var fa = w($.pontos, ca, ba.espacamento, ba.esticCadaM);
var ga = { tipo: "cerca", id: String($.id), nome: e($.nome) || "Cerca", fechada: ca, ok: fa.postes.length >= 2, divisaId: $.divisaId != null ? String($.divisaId) : null, pontos: fa.pontos.slice(), params: ba, padrao: q, avisos: da };
var ha = s(ba); if (ha) { ga.ok = false; da.push("Parâmetros incoerentes: " + ha + "."); }
if (!ga.ok) { if (!ha) da.push("A cerca precisa de 2 pontos diferentes ou mais."); return z(ga); }
var ia = h(ba.comprimento - ba.enterrado), ja = t(ia, ba.fiadas, ba.fiadaBaixo, ba.fiadaTopo);
ga.alturaLivre = ia; ga.alturas = ja;
var ka = 0, la = 0;
fa.postes.forEach(function (Ha) {
var Ia = aa.cota ? aa.cota(Ha.x, Ha.z) : null;
if (Ia == null || !f(Ia)) { Ha.y0 = h(ea); Ha.semTerreno = true; ka++; } else { Ha.y0 = h(Ia); la++; }
});
if (!aa.cota || !aa.temSuperficie) da.push("Sem superfície de terreno no projeto: a cerca ficou no nível do plano (cota " + String(j(ea)).replace(".", ",") + " m). Crie o terreno (Terreno pelo mapa ou Topossólido) para a cerca acompanhar o desnível.");
else if (ka) da.push(ka + " de " + fa.postes.length + " mourões ficaram fora da superfície do terreno: usei o nível do plano (cota " + String(j(ea)).replace(".", ",") + " m) neles.");
ga.fonteTerreno = aa.temSuperficie ? e(aa.fonteSup) : "nível do plano";
ga.mouroesForaDoTerreno = ka;
var ma = fa.postes.length, na = ca ? ma : ma - 1, oa = [], pa = 0, qa, ra;
for (qa = 0; qa < na; qa++) {
var sa = fa.postes[qa], ta = fa.postes[(qa + 1) % ma], ua = u(sa, ta), va = ta.y0 - sa.y0; pa += Math.sqrt(ua * ua + va * va);
}
for (ra = 0; ra < ja.length; ra++) {
var wa = [];
for (qa = 0; qa < na; qa++) { var xa = fa.postes[qa], ya = fa.postes[(qa + 1) % ma]; wa.push(h(xa.x), h(xa.y0 + ja[ra]), h(xa.z), h(ya.x), h(ya.y0 + ja[ra]), h(ya.z)); }
oa.push({ altura: ja[ra], seg: wa });
}
var za = 0, Aa = 0; fa.postes.forEach(function (Ha) { if (Ha.tipo === "esticador") za++; else Aa++; });
var Ba = Math.PI / 4 * ba.diametro * ba.diametro * ba.comprimento * Aa, Ca = Math.PI / 4 * ba.esticDiametro * ba.esticDiametro * ba.esticComprimento * za;
var Da = ba.escora ? za : 0, Ea = Math.PI / 4 * ba.escoraDiametro * ba.escoraDiametro * ba.escoraComprimento * Da;
var Fa = ba.fiadas * pa, Ga = Fa * (1 + ba.perdaArame);
ga.nMouroesComuns = Aa; ga.nEsticadores = za; ga.nMouroes = Aa + za; ga.nEscoras = Da;
ga.comprimentoPlanta = j(fa.compPlanta); ga.comprimentoReal = j(pa);
ga.arameBase = j(Fa); ga.arame = j(Ga); ga.fiadas = ba.fiadas;
ga.grampos = Math.round(ba.grampos * ba.fiadas * (Aa + za));
ga.volumeMadeira = h(Ba + Ca + Ea); ga.volumeComuns = h(Ba); ga.volumeEsticadores = h(Ca); ga.volumeEscoras = h(Ea);
ga.trechos = fa.trechos;
ga.cotaMin = j(Math.min.apply(null, fa.postes.map(function (Ha) { return Ha.y0; }))); ga.cotaMax = j(Math.max.apply(null, fa.postes.map(function (Ha) { return Ha.y0; })));
ga.rotuloPlanta = "CERCA – arame farpado " + ba.fiadas + " fio" + (ba.fiadas === 1 ? "" : "s");
Object.defineProperty(ga, "_g", { value: { postes: fa.postes, arame: oa, alturas: ja }, enumerable: false, configurable: true, writable: true });
return ga;
}
function z($) {
$.nMouroesComuns = 0; $.nEsticadores = 0; $.nMouroes = 0; $.nEscoras = 0; $.comprimentoPlanta = 0; $.comprimentoReal = 0; $.arame = 0; $.arameBase = 0; $.grampos = 0; $.volumeMadeira = 0; $.fiadas = $.params ? $.params.fiadas : 0; $.alturas = []; $.trechos = [];
Object.defineProperty($, "_g", { value: { postes: [], arame: [], alturas: [] }, enumerable: false, configurable: true, writable: true });
return $;
}
var A = 0.125;
function B($, aa) {
aa = aa || {}; var ba = aa.largura > 0 ? aa.largura : 0.03, ca = [], da = [], ea = [], fa = 0, ga = 0;
if (!$ || !$._g) return { pos: ca, uv: da, idx: ea, nTri: 0, nSeg: 0 };
$._g.arame.forEach(function (ha) {
var ia = ha.seg;
for (var ja = 0; ja + 5 < ia.length; ja += 6) {
var ka = ia[ja], la = ia[ja + 1], ma = ia[ja + 2], na = ia[ja + 3], oa = ia[ja + 4], pa = ia[ja + 5], qa = na - ka, ra = pa - ma, sa = Math.sqrt(qa * qa + ra * ra), ta = Math.sqrt(sa * sa + (oa - la) * (oa - la));
if (!(ta > 1e-6)) continue;
var ua = sa > 1e-9 ? -ra / sa : 0, va = sa > 1e-9 ? qa / sa : 1, wa = ta / A, xa = ba / 2;
ca.push(ka + ua * xa, la, ma + va * xa, na + ua * xa, oa, pa + va * xa, na - ua * xa, oa, pa - va * xa, ka - ua * xa, la, ma - va * xa);
da.push(0, 0, wa, 0, wa, 1, 0, 1); ea.push(ga, ga + 1, ga + 2, ga, ga + 2, ga + 3); ga += 4;
ca.push(ka, la + xa, ma, na, oa + xa, pa, na, oa - xa, pa, ka, la - xa, ma);
da.push(0, 0, wa, 0, wa, 1, 0, 1); ea.push(ga, ga + 1, ga + 2, ga, ga + 2, ga + 3); ga += 4;
fa++;
}
});
return { pos: ca, uv: da, idx: ea, nTri: ea.length / 3, nSeg: fa };
}
function C($) {
var aa = { comuns: [], esticadores: [], escoras: [] };
if (!$ || !$._g || !$.params) return aa;
var ba = $.params, ca = $._g.postes, da = ca.length;
ca.forEach(function (ea, fa) {
var ga = ea.tipo === "esticador", ha = ga ? ba.esticComprimento : ba.comprimento, ia = ga ? ba.esticDiametro : ba.diametro;
var ja = { x: ea.x, z: ea.z, y0: ea.y0, yc: h(ea.y0 - ba.enterrado + ha / 2), h: ha, d: ia, i: fa };
(ga ? aa.esticadores : aa.comuns).push(ja);
if (ga && ba.escora) {
var ka = ca[(fa - 1 + da) % da], la = ca[(fa + 1) % da], ma = $.fechada || fa > 0 ? ka : null, na = $.fechada || fa < da - 1 ? la : null, oa = null, pa = ma ? u(ea, ma) : -1, qa = na ? u(ea, na) : -1;
oa = qa >= pa ? na : ma; if (!oa) return;
var ra = u(ea, oa) || 1, sa = (oa.x - ea.x) / ra, ta = (oa.z - ea.z) / ra, ua = 1.2, va = Math.min(1.2, ha - ba.enterrado - 0.1);
var wa = ea.x + sa * ua, xa = ea.z + ta * ua, ya = ea.y0, za = ea.x, Aa = ea.y0 + va, Ba = ea.z, Ca = wa - za, Da = ya - Aa, Ea = xa - Ba, Fa = Math.sqrt(Ca * Ca + Da * Da + Ea * Ea);
aa.escoras.push({ x: h((za + wa) / 2), y: h((Aa + ya) / 2), z: h((Ba + xa) / 2), dx: h(Ca / Fa), dy: h(Da / Fa), dz: h(Ea / Fa), comp: h(Fa), d: ba.escoraDiametro });
}
});
return aa;
}
function D($) {
if (!$ || $.tipo !== "cerca") return {};
return { un: 1, comprimento: $.comprimentoReal || 0, comprimentoPlanta: $.comprimentoPlanta || 0, arame: $.arame || 0, volume: $.volumeMadeira || 0, mouroes: $.nMouroes || 0, esticadores: $.nEsticadores || 0, grampos: $.grampos || 0 };
}
function E($) {
var aa = { n: 0, mouroes: 0, comuns: 0, esticadores: 0, escoras: 0, comprimentoPlanta: 0, comprimentoReal: 0, arame: 0, grampos: 0, volumeMadeira: 0 };
d($).forEach(function (ba) { if (!ba || !ba.ok) return; aa.n++; aa.mouroes += ba.nMouroes; aa.comuns += ba.nMouroesComuns; aa.esticadores += ba.nEsticadores; aa.escoras += ba.nEscoras; aa.comprimentoPlanta += ba.comprimentoPlanta; aa.comprimentoReal += ba.comprimentoReal; aa.arame += ba.arame; aa.grampos += ba.grampos; aa.volumeMadeira += ba.volumeMadeira; });
["comprimentoPlanta", "comprimentoReal", "arame"].forEach(function (ba) { aa[ba] = j(aa[ba]); }); aa.volumeMadeira = h(aa.volumeMadeira);
return aa;
}
function F($, aa) { var ba = o[$]; return Math.min(ba[1], Math.max(ba[0], aa)); }
function G($) {
$ = $ || {}; if ($.id == null) return null;
var aa = d($.pontos).map(function (ca) { return { x: h(g(ca && ca.x, NaN)), z: h(g(ca && ca.z, NaN)) }; }).filter(function (ca) { return f(ca.x) && f(ca.z); });
if (aa.length < 2 || aa.length > 2000) return null;
var ba = { op: "infCerca", id: String($.id), pontos: aa };
if (e($.nome)) ba.nome = e($.nome).slice(0, 80);
if ($.fechada === true) ba.fechada = true;
if ($.divisaId != null && $.divisaId !== "") ba.divisaId = String($.divisaId).slice(0, 120);
if ($.topoId != null && $.topoId !== "") ba.topoId = String($.topoId).slice(0, 120);
Object.keys(o).forEach(function (ca) {
if ($[ca] === undefined || $[ca] === null || $[ca] === "") { if (ca === "esticComprimento" && $[ca] === null) ba[ca] = null; return; }
var da = g($[ca], NaN); if (!f(da)) return;
ba[ca] = ca === "fiadas" || ca === "grampos" ? Math.round(F(ca, da)) : h(F(ca, da));
});
if ($.escora === true || $.escora === false) ba.escora = $.escora;
return ba;
}
function H($) { return { op: "infCercaApagar", id: "ap" + String($) + "-" + Date.now().toString(36), alvo: String($) }; }
function I($) {
if (!m($)) return undefined;
var aa; try { aa = JSON.stringify($).length; } catch (ea) { return false; }
if (aa > k || $.id == null) return false;
if ($.op === "infCercaApagar") return $.alvo != null;
if (!Array.isArray($.pontos) || $.pontos.length < 2 || $.pontos.length > 2000) return false;
for (var ba = 0; ba < $.pontos.length; ba++) { var ca = $.pontos[ba]; if (!ca || typeof ca !== "object" || Array.isArray(ca) || !f(ca.x) || !f(ca.z) || Math.abs(ca.x) > 1e6 || Math.abs(ca.z) > 1e6) return false; }
if ($.fechada != null && typeof $.fechada !== "boolean") return false;
var da;
for (da in o) { if ($[da] !== undefined && $[da] !== null && !r(da, $[da])) return false; }
if ($.escora != null && typeof $.escora !== "boolean") return false;
if ($.nome != null && (typeof $.nome !== "string" || $.nome.length > 80)) return false;
if ($.divisaId != null && (typeof $.divisaId !== "string" || $.divisaId.length > 120)) return false;
return !s(x($));
}
function J($) {
var aa = {}, ba = [];
d($).forEach(function (da) {
if (!da || typeof da.op !== "string") return;
if (da.op === "infCerca" && da.id != null) { if (!aa[da.id]) ba.push(String(da.id)); aa[da.id] = da; }
else if (da.op === "infCercaApagar" && da.alvo != null) { delete aa[da.alvo]; ba = ba.filter(function (ea) { return ea !== String(da.alvo); }); }
});
var ca = {}; return ba.filter(function (da) { if (ca[da] || !aa[da]) return false; ca[da] = 1; return true; }).map(function (da) { return aa[da]; });
}
function K($, aa) {
var ba = {}, ca; for (ca in $) ba[ca] = $[ca];
for (ca in aa) ba[ca] = aa[ca];
if (aa && aa.espacamento !== undefined && ba.espacamento === "") delete ba.espacamento;
return G(ba);
}
function L($, aa) { var ba = {}, ca; for (ca in $) ba[ca] = $[ca]; delete ba[aa]; return G(ba); }
function M($, aa) {
var ba = c(), ca = $ && $.terreno; if (!ba || !ca || !d(ca.topos).length) return null;
var da = d(ca.topos), ea = null, fa;
function ga(ja) { var ka = ba.superficieDe($, ja.id); return ka && ka.ok ? ka : null; }
if (aa && aa.topoId != null) { for (fa = 0; fa < da.length; fa++) if (String(da[fa].id) === String(aa.topoId)) { var ha = ga(da[fa]); if (ha) return { S: ha, topo: da[fa] }; } }
["final", "projeto"].forEach(function (ja) { if (ea) return; for (var ka = 0; ka < da.length; ka++) if (da[ka].papel === ja) { var la = ga(da[ka]); if (la) { ea = { S: la, topo: da[ka] }; return; } } });
if (ea) return ea;
for (fa = 0; fa < da.length; fa++) { var ia = ga(da[fa]); if (ia) return { S: ia, topo: da[fa] }; }
return null;
}
function N($) {
var aa = d($), ba = null; aa.forEach(function (ca) { var da = f(Number(ca && ca.elevacao)) ? Number(ca.elevacao) : (f(Number(ca && ca.y)) ? Number(ca.y) : null); if (da != null && (ba == null || da < ba)) ba = da; });
return ba == null ? 0 : ba;
}
function O($, aa, ba) {
var ca = c(), da = M($, aa), ea = N(ba);
if (da) return { cota: function (fa, ga) { return ca.cota(da.S, fa, ga); }, temSuperficie: true, fonteSup: "superfície " + e(da.topo.nome || da.topo.id) + (da.topo.papel ? " (" + da.topo.papel + ")" : ""), base: ea };
return { cota: null, temSuperficie: false, fonteSup: "", base: ea };
}
function P($, aa, ba) {
return J($).map(function (ca) { var da; try { da = y(ca, O(aa, ca, ba)); } catch (ea) { da = { tipo: "cerca", id: String(ca.id), nome: e(ca.nome) || "Cerca", ok: false, avisos: ["Falha ao calcular a cerca: " + (ea && ea.message ? ea.message : ea)] }; z(da); } Object.defineProperty(da, "op", { value: ca, enumerable: false, configurable: true, writable: true }); return da; });
}
var Q = /^CERCA COM MOUR[ÕO]ES (DE )?MADEIRA/;
function R($) {
return d($).filter(function (aa) { return aa && String(aa.unidade || "").toUpperCase() === "M" && Q.test(String(aa.descricao || "").toUpperCase()); })
.map(function (aa) { return { codigo: String(aa.codigo), descricao: String(aa.descricao || ""), unidade: String(aa.unidade || ""), grupo: String(aa.grupo || "") }; })
.sort(function (aa, ba) { return Number(aa.codigo) - Number(ba.codigo); });
}
function S($, aa) {
var ba = R(aa), ca = [];
d($).forEach(function (da) {
if (!da || !da.ok || !(da.comprimentoPlanta > 0)) return;
var ea = da.params || {}, fa = [
"projeto: mourão Ø" + T(ea.diametro, 2) + " m, " + T(ea.espacamento, 2) + " m entre mourões, " + T(da.alturaLivre, 2) + " m livres, " + (da.fiadas || 0) + " fiada(s) de arame; as composições SINAPI de cerca têm mourão, espaçamento, altura e nº de fios próprios (ex.: Ø11 cm, 2,5 m, 1,7 m livres, 5 fios) — confira a diferença antes de escolher",
"escolha a composição entre os candidatos da base SINAPI carregada — sem composição, pendente"];
if (!ba.length) fa.push("pendente: sem composição SINAPI na base carregada");
ca.push({ codigo: "", medida: "cerca", chave: "cerca:" + da.id, atributos: { cerca: da.id }, descricao: "Cerca: " + (da.nome || "Cerca") + " (comprimento em planta)", unidade: "",
unidadeQto: "m", quantidade: Math.round(da.comprimentoPlanta * 10000) / 10000, avisos: fa, status: "pendente", candidatos: ba.slice() });
});
return ca;
}
function T($, aa) { $ = Number($); return isFinite($) ? $.toFixed(aa).replace(".", ",") : "?"; }
var U = {
nome: "infCerca",
valida: I,
aplicar: function ($, aa) {
if (!m($) || $.id == null || I($) !== true) return false;
if (aa) (aa.__cercaOps = aa.__cercaOps || []).push($);
return true;
},
fim: function ($, aa, ba) {
if (!$ || !aa || !$.__cercaOps || !$.__cercaOps.length) return;
var ca = Array.isArray(ba) ? ba : ($.niveisP11 || null);
try { aa.cercas = P($.__cercaOps, aa, ca); } catch (da) { aa.cercas = []; }
}
};
function V() {
var $ = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (ba) { return null; } })() : null);
if (!$ || !$.estender) return false;
$.estender(U);
var aa = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (ba) { return null; } })() : null);
if (aa && aa.registrar) aa.registrar();
return true;
}
V();
function W($) {
var aa = $ && $.ok && $._g ? d($._g.postes) : [], ba = aa.map(function (ca) { return { x: ca.x, z: ca.z }; });
if (ba.length > 2 && $.fechada) ba.push({ x: ba[0].x, z: ba[0].z });
return ba;
}
function X($, aa, ba, ca) {
var da = ca.x - ba.x, ea = ca.z - ba.z, fa = da * da + ea * ea, ga = fa > 0 ? Math.max(0, Math.min(1, (($ - ba.x) * da + (aa - ba.z) * ea) / fa)) : 0, ha = ba.x + ga * da - $, ia = ba.z + ga * ea - aa;
return Math.sqrt(ha * ha + ia * ia);
}
function Y($, aa, ba, ca) {
var da = null, ea = f(ca) && ca > 0 ? ca : 0.5;
if (!f(aa) || !f(ba)) return null;
d($).forEach(function (fa) {
var ga = W(fa), ha, ia;
if (ga.length === 1) { ia = Math.sqrt((ga[0].x - aa) * (ga[0].x - aa) + (ga[0].z - ba) * (ga[0].z - ba)); if (ia <= ea && (!da || ia < da.d)) da = { id: String(fa.id), d: ia }; return; }
for (ha = 0; ha + 1 < ga.length; ha++) { ia = X(aa, ba, ga[ha], ga[ha + 1]); if (ia <= ea && (!da || ia < da.d)) da = { id: String(fa.id), d: ia }; }
});
return da;
}
function Z($, aa, ba, ca, da) {
var ea = null, fa = f(da) && da > 0 ? da : 9;
if (typeof aa !== "function" || !f(ba) || !f(ca)) return null;
d($).forEach(function (ga) {
var ha = ga && ga.ok && ga._g ? d(ga._g.postes) : [], ia = ha.length, ja = ga && ga.fechada ? ia : ia - 1, ka = f(ga && ga.alturaLivre) ? ga.alturaLivre / 2 : 0.7, la, ma, na, oa, pa, qa, ra, sa, ta, ua, va, wa;
for (la = 0; la < ja; la++) {
ma = ha[la]; na = ha[(la + 1) % ia]; oa = aa(ma.x, (f(ma.y0) ? ma.y0 : 0) + ka, ma.z); pa = aa(na.x, (f(na.y0) ? na.y0 : 0) + ka, na.z);
if (!oa || !pa || oa.atras || pa.atras) continue;
ra = pa.x - oa.x; sa = pa.y - oa.y; ta = ra * ra + sa * sa; ua = ta > 0 ? Math.max(0, Math.min(1, ((ba - oa.x) * ra + (ca - oa.y) * sa) / ta)) : 0;
va = oa.x + ua * ra - ba; wa = oa.y + ua * sa - ca; qa = Math.sqrt(va * va + wa * wa);
if (qa <= fa && (!ea || qa < ea.d)) ea = { id: String(ga.id), d: qa };
}
});
return ea;
}
var _ = { VERSAO: 1, OPS: l, PADRAO: n, FAIXA: o, ROTULO: p, NOME_PADRAO: q, ehCerca: m, alturasFiadas: t, distribuir: w, parametros: x, incoerencia: s,
resolver: y, resolverTodas: P, malhaArame: B, instancias: C, FARPA_M: A, medidas: D, somar: E, opCerca: G, opApagar: H, valida: I, ultimas: J, ajustar: K, aoPadrao: L,
linhasOrc: S, candidatosOrc: R, polilinhaDe: W, maisPerto: Y, maisPertoTela: Z, superficieDaCerca: M, contextoDe: O, nivelBase: N, limpar: v, registrar: V, LIMITE: k };
a.InfCerca = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
