/*RA:11b08d8c3836fce7f7c1a006ec566dc2:35b5c3d84f2fb2928dc46b9e8e2c2c09*/
(function (a) {
"use strict";
function b(V, W) {
if (a[V]) return a[V];
if (typeof require === "function") { try { return require(W); } catch (X) {} }
return null;
}
function c(V, W) { if (V == null || V === "") return W; var X = Number(V); return isFinite(X) ? X : W; }
function d(V) { return typeof V === "number" && isFinite(V); }
function e(V) { return Array.isArray(V) ? V : []; }
function f(V) { return V == null ? "" : String(V); }
function g(V) { return Math.round(V * 1000) / 1000; }
function h(V) { return Math.round(V * 10000) / 10000; }
function i(V) { return Math.round(V * 1e6) / 1e6; }
function j(V, W) { return (Math.round(c(V, 0) * Math.pow(10, W == null ? 2 : W)) / Math.pow(10, W == null ? 2 : W)).toFixed(W == null ? 2 : W).replace(".", ","); }
var k = {
ativo: false,
familia: "39-14",
espacamento: 1.20,
cantos: true, encontros: true, bordasVao: true, bordasLivres: true,
furosPorPonto: 1,
barras: 1,
bitola: 10.0,
fgk: 20,
transpasse: null,
emendas: 1,
areaFuro: null,
codGraute: "", codAco: ""
};
var l = ["29", "39-14", "39-19"];
var m = { "29": 0.15, "39-14": 0.20, "39-19": 0.20 };
var n = [6.3, 8.0, 10.0, 12.5, 16.0, 20.0];
var o = [15, 20, 25, 30, 35];
var p = {
referencia: "ABNT NBR 16868-1:2020 (alvenaria estrutural — projeto)",
situacao: "não está na biblioteca de normas da RA em 09/10/2026 — consultar no portal Confea/ABNT",
itens: [
{ campo: "espacamento", rotulo: "Espaçamento máximo entre pontos grauteados", porque: "definido pelo projeto estrutural de alvenaria; o padrão 1,20 m é só ponto de partida — conferir NBR 16868-1" },
{ campo: "cantos", rotulo: "Graute nos cantos", porque: "regra do projeto — conferir NBR 16868-1" },
{ campo: "encontros", rotulo: "Graute nos encontros (T e X)", porque: "regra do projeto — conferir NBR 16868-1" },
{ campo: "bordasVao", rotulo: "Graute nas bordas dos vãos", porque: "regra do projeto — conferir NBR 16868-1" },
{ campo: "bordasLivres", rotulo: "Graute nas bordas livres", porque: "regra do projeto — conferir NBR 16868-1" },
{ campo: "barras", rotulo: "Barras por ponto e bitola", porque: "dimensionamento do projeto estrutural — conferir NBR 16868-1" },
{ campo: "transpasse", rotulo: "Transpasse da armadura (× φ)", porque: "padrão da tabela EMENDA do js/alvenaria.js (ABCP, pelo fgk) — conferir NBR 16868-1" },
{ campo: "areaFuro", rotulo: "Área do furo do bloco", porque: "padrão derivado da ABCP (js/alvenaria.js AREA_FURO) — vale a ficha do fornecedor" }
]
};
var q = {
graute: { "15": "105792", "20": "89993", "25": "105793", "30": "105794", "35": "105795" },
aco: { "10": "89996", "12.5": "89997", "16": "102921" }
};
var r = {
ativo: "bool", cantos: "bool", encontros: "bool", bordasVao: "bool", bordasLivres: "bool",
familia: "familia", espacamento: "num", furosPorPonto: "int", barras: "int", bitola: "bitola", fgk: "fgk",
transpasse: "num", emendas: "int", areaFuro: "num", codGraute: "cod", codAco: "cod",
extras: "lista", retirados: "lista",
vergas: "vergas"
};
var s = { espacamento: [0.15, 6], furosPorPonto: [1, 4], barras: [0, 4], transpasse: [0, 100], emendas: [0, 4], areaFuro: [0.001, 0.1] };
function t(V) { return f(V).split(";").filter(function (W) { return W !== ""; }).map(function (W) { return Number(W); }).filter(function (W) { return d(W) && W >= 0; }); }
function u(V) {
var W = {};
return V.map(function (X) { return Math.round(X * 1000) / 1000; }).filter(function (X) { if (W[X]) return false; W[X] = 1; return true; })
.sort(function (X, Y) { return X - Y; }).join(";");
}
function v(V, W) {
var X = r[V]; if (!X) return undefined;
if (W === null || W === "") return null;
if (X === "lista") { if (typeof W !== "string" || !/^[0-9.;]+$/.test(W)) return undefined; return u(t(W)) || null; }
if (X === "vergas") { var Y = null; if (typeof W !== "string" || W.length > 60000) return undefined; try { Y = JSON.parse(W); } catch (ba) { return undefined; } return Y && typeof Y === "object" && !Array.isArray(Y) && Object.keys(Y).length && Object.keys(Y).every(function (ba) { return Y[ba] && d(Y[ba].h) && Y[ba].h > 0 && Y[ba].h <= 3 && d(Y[ba].ap) && Y[ba].ap > 0 && Y[ba].ap <= 3; }) ? W : undefined; }
if (X === "bool") return W === true || W === "true" || W === "Sim" || W === 1;
if (X === "familia") { var Z = f(W).trim(); return l.indexOf(Z) >= 0 ? Z : undefined; }
if (X === "cod") { var _ = f(W).trim(); return /^\d{1,8}$/.test(_) ? _ : (_ ? undefined : null); }
var $ = typeof W === "number" ? W : Number(f(W).replace(/[^0-9,.\-]/g, "").replace(",", "."));
if (!d($)) return undefined;
if (X === "int") $ = Math.round($);
if (X === "bitola") return n.indexOf($) >= 0 ? $ : undefined;
if (X === "fgk") return o.indexOf($) >= 0 ? $ : undefined;
var aa = s[V]; if (aa && ($ < aa[0] - 1e-9 || $ > aa[1] + 1e-9)) return undefined;
return $;
}
function w(V, W) {
if (W === null) return true;
var X = v(V, W);
return X !== undefined && X !== null && (typeof X === "boolean" ? typeof W === "boolean" : (typeof X === "number" ? W === X : W === X));
}
function x(V) {
if (!V || V.op !== "graute") return undefined;
var W = (typeof V.id === "string" && V.id.length > 0) || d(V.id);
if (!W || !V.campos || typeof V.campos !== "object" || Array.isArray(V.campos)) return false;
var X = Object.keys(V.campos);
if (!X.length) return false;
return X.every(function (Y) { return r[Y] && w(Y, V.campos[Y]); });
}
function y(V, W) {
if (!V || V.op !== "graute" || x(V) !== true) return false;
var X = W && W.caixas && W.caixas[V.id];
if (!X || X.tipo !== "parede") return false;
var Y = X.graute ? JSON.parse(JSON.stringify(X.graute)) : {};
Object.keys(V.campos).forEach(function (Z) { if (V.campos[Z] === null) delete Y[Z]; else Y[Z] = V.campos[Z]; });
if (Object.keys(Y).length) X.graute = Y; else delete X.graute;
return true;
}
function z(V) {
if (!V || typeof V.estender !== "function") return false;
V.estender({ nome: "graute", aplicar: y, valida: x });
return true;
}
function A(V) {
var W = (V && V.graute) || {}, X = {}, Y = b("Alvenaria", "./alvenaria.js");
Object.keys(k).forEach(function ($) { X[$] = W[$] != null ? W[$] : k[$]; });
X.ativo = !!W.ativo;
var Z = {};
Object.keys(k).forEach(function ($) { Z[$] = W[$] != null ? "projeto" : "padrão"; });
if (X.transpasse == null) {
var _ = Y && Y.EMENDA ? Y.EMENDA : null;
X.transpasse = _ ? (_[X.fgk] != null ? _[X.fgk] : (_[20] != null ? _[20] : null)) : null;
Z.transpasse = "tabela EMENDA (js/alvenaria.js, ABCP)";
}
if (X.areaFuro == null) {
X.areaFuro = Y && Y.AREA_FURO ? (Y.AREA_FURO[X.familia] != null ? Y.AREA_FURO[X.familia] : null) : null;
Z.areaFuro = "tabela AREA_FURO (js/alvenaria.js, derivada da ABCP)";
}
X.origem = Z;
return X;
}
function B(V) {
var W = b("Alvenaria", "./alvenaria.js"), X = null;
try { var Y = W && W.malha ? W.malha(V) : null; if (Y && Y.horizontal > 0) X = Y.horizontal; } catch (Z) {}
return X || m[V] || null;
}
function C(V) {
var W = b("Alvenaria", "./alvenaria.js");
return W && W.MASSA_LINEAR && W.MASSA_LINEAR[V] != null ? W.MASSA_LINEAR[V] : null;
}
function D(V) {
var W = Math.cos(c(V.rotY, 0)), X = Math.sin(c(V.rotY, 0)), Y = c(V.comprimento, 0);
return { cx: c(V.cx, 0), cz: c(V.cz, 0), co: W, si: X, L: Y, H: c(V.altura, 0), t: c(V.espessura, 0), y0: c(V.cy, 0) - c(V.altura, 0) / 2 };
}
function E(V, W) { var X = W - V.L / 2; return { x: i(V.cx + X * V.co), z: i(V.cz - X * V.si) }; }
function F(V, W) { return E(V, W === "p1" ? 0 : V.L); }
function G(V, W) { var X = W.x - V.cx, Y = W.y - V.cz; return X * V.co - Y * V.si + V.L / 2; }
function H(V, W) { var X = Math.floor(V / W + 1e-6), Y = []; for (var Z = 0; Z < X; Z++) Y.push(i((Z + 0.5) * W)); return Y; }
function I(V, W) { var X = -1, Y = 1e9; V.forEach(function (Z, _) { var $ = Math.abs(Z - W); if ($ < Y - 1e-9) { Y = $; X = _; } }); return X; }
function J(V, W) { var X = -1; V.forEach(function (Y, Z) { if (Y <= W + 1e-6) X = Z; }); return X; }
function K(V, W) { for (var X = 0; X < V.length; X++) if (V[X] >= W - 1e-6) return X; return -1; }
var L = { canto: 0, encontro: 1, "borda de vão": 2, "borda livre": 3, "intermediário": 4 };
function M(V, W, X, Y) {
var Z = N(V, W), _ = [], $ = {};
e(V && V.caixas).forEach(function (ka) { if (ka && ka.tipo === "parede") $[ka.id] = ka; });
function aa(ka, la) { return ka.some(function (ma) { return Math.abs(ma - la) < 0.02; }); }
function ba(ka, la) { return ka.filter(function (ma) { return Math.abs(ma - la) >= 0.02; }); }
function ca(ka, la, ma) {
var na = $[ka].graute || {}, oa = {}, pa = u(la) || null, qa = u(ma) || null;
if (pa !== (na.extras || null)) oa.extras = pa;
if (qa !== (na.retirados || null)) oa.retirados = qa;
if (Object.keys(oa).length) _.push({ op: "graute", id: ka, campos: oa });
}
var da = false;
Object.keys(Z.paredes).forEach(function (ka) {
var la = Z.paredes[ka].pontos.filter(Y); if (!la.length) return;
da = true;
var ma = $[ka].graute || {}, na = t(ma.extras), oa = t(ma.retirados);
la.forEach(function (pa) { if (pa.tipo === "manual") na = ba(na, pa.s); else oa = oa.concat([pa.s]); });
ca(ka, na, oa);
});
if (da) return _;
var ea = $[X && X.parede]; if (!ea) return _;
var fa = D(ea), ga = h(G(fa, { x: X.x, y: X.z })), ha = ea.graute || {}, ia = t(ha.extras), ja = t(ha.retirados);
if (ga < 0 || ga > fa.L) return _;
if (aa(ja, ga)) ja = ba(ja, ga); else ia = ia.concat([ga]);
ca(ea.id, ia, ja);
return _;
}
function N(V, W, X) {
X = X || {};
var Y = b("AlvGeo", "./alvgeo.js");
var Z = e(V && V.caixas).filter(function (ha) { return ha && ha.tipo === "parede" && c(ha.comprimento, 0) > 0; });
var _ = {}; Z.forEach(function (ha) { _[ha.id] = D(ha); });
var $ = [];
var aa = [];
if (Y && Y.encontros) {
var ba = X.tolerancia != null ? +X.tolerancia : 0.10;
aa = Y.encontros(Z.map(function (ha) { var ia = _[ha.id], ja = F(ia, "p1"), ka = F(ia, "p2"); return { id: ha.id, p1: { x: ja.x, y: ja.z }, p2: { x: ka.x, y: ka.z } }; }), { tolerancia: ba });
} else $.push("js/alvgeo.js não carregou: os encontros entre paredes não foram procurados");
function ca(ha) { return Math.round(ha.x / 0.05) + ":" + Math.round(ha.y / 0.05); }
var da = {};
aa.forEach(function (ha) {
var ia = ca(ha.ponto);
[["a", "pontaA"], ["b", "pontaB"]].forEach(function (ja) {
var ka = ha[ja[0]], la = _[ka]; if (!la) return;
var ma = ja[1] && ha[ja[1]] ? (ha[ja[1]] === "p1" ? 0 : la.L) : Math.max(0, Math.min(la.L, G(la, ha.ponto)));
var na = ha.tipo === "L" ? (c(ha.anguloGraus, 90) < 5 ? "continuacao" : "canto") : "encontro";
(da[ka] = da[ka] || []).push({ s: ma, tipo: na, no: ia, ponta: ja[1] && ha[ja[1]] ? ha[ja[1]] : null, com: ha[ja[0] === "a" ? "b" : "a"] });
});
});
var ea = {}, fa = {};
Z.forEach(function (ha) {
var ia = A(ha), ja = _[ha.id], ka = t(ha.graute && ha.graute.extras), la = t(ha.graute && ha.graute.retirados);
if (!ia.ativo && !ka.length) return;
var ma = { id: ha.id, ativo: true, cfg: ia, comprimento: h(ja.L), altura: h(ja.H), modulo: null, pontos: [], n: 0, furos: 0, volume: 0, barras: 0, comprimentoBarra: 0, acoComprimento: 0, acoKg: 0, avisos: [], vaos: [] };
ea[ha.id] = ma;
var na = B(ia.familia);
if (!na) { ma.avisos.push("família de bloco desconhecida: " + ia.familia); return; }
ma.modulo = na;
var oa = H(ja.L, na);
if (!oa.length) { ma.avisos.push("parede mais curta que um módulo (" + j(na * 100, 0) + " cm): sem furo para grautear"); return; }
var pa = [];
function qa(Na, Oa, Pa) { if (Na >= 0) pa.push({ i: Na, tipo: Oa, no: Pa || null }); }
var ra = da[ha.id] || [];
["p1", "p2"].forEach(function (Na) {
var Oa = Na === "p1" ? 0 : ja.L, Pa = Na === "p1" ? 0 : oa.length - 1;
var Qa = ra.filter(function (Ra) { return Ra.ponta === Na || (Ra.ponta == null && Math.abs(Ra.s - Oa) <= na / 2 + 1e-6); })[0];
if (Qa) { if ((Qa.tipo === "canto" && ia.cantos) || (Qa.tipo === "encontro" && ia.encontros)) qa(Pa, Qa.tipo, Qa.no); }
else if (ia.bordasLivres) qa(Pa, "borda livre", null);
});
if (ia.encontros) ra.forEach(function (Na) { if (Na.ponta == null && Na.s > na / 2 + 1e-6 && Na.s < ja.L - na / 2 - 1e-6) qa(I(oa, Na.s), "encontro", Na.no); });
var sa = e(W && W[ha.id] && W[ha.id].aceitos).map(function (Na) { return { s0: i(Na.x0 + ja.L / 2), s1: i(Na.x1 + ja.L / 2), id: Na.id, y0: Na.y0, y1: Na.y1 }; });
ma.vaos = sa;
if (ia.bordasVao) sa.forEach(function (Na) {
if (Na.s0 > 1e-6) qa(J(oa, Na.s0 - na / 2), "borda de vão", null);
if (Na.s1 < ja.L - 1e-6) qa(K(oa, Na.s1 + na / 2), "borda de vão", null);
});
var ta = {};
pa.forEach(function (Na) { var Oa = ta[Na.i]; if (!Oa || L[Na.tipo] < L[Oa.tipo]) ta[Na.i] = { i: Na.i, tipo: Na.tipo, no: Na.no || (Oa && Oa.no) || null }; else if (Na.no && !Oa.no) Oa.no = Na.no; });
var ua = Object.keys(ta).map(function (Na) { return ta[Na]; }).sort(function (Na, Oa) { return Na.i - Oa.i; });
var va = ia.espacamento, wa = [];
function xa(Na, Oa) { return sa.some(function (Pa) { return Pa.s0 < Oa - 1e-6 && Pa.s1 > Na + 1e-6; }); }
for (var ya = 0; ya + 1 < ua.length; ya++) {
var za = oa[ua[ya].i], Aa = oa[ua[ya + 1].i], Ba = Aa - za;
if (Ba <= va + 1e-6) continue;
if (xa(za, Aa)) { if (!ia.bordasVao) ma.avisos.push("com as bordas de vão desligadas, o trecho com vão entre " + j(za) + " e " + j(Aa) + " m fica sem graute intermediário"); continue; }
var Ca = null;
for (var Da = Math.max(1, Math.ceil(Ba / va - 1e-9) - 1); Da <= ua[ya + 1].i - ua[ya].i - 1 && !Ca; Da++) {
var Ea = [], Fa = true;
for (var Ga = 1; Ga <= Da; Ga++) { var Ha = I(oa, za + Ba * Ga / (Da + 1)); if (Ha <= ua[ya].i || Ha >= ua[ya + 1].i || Ea.indexOf(Ha) >= 0) { Fa = false; break; } Ea.push(Ha); }
if (!Fa) continue;
var Ia = [ua[ya].i].concat(Ea).concat([ua[ya + 1].i]);
if (Ia.every(function (Na, Oa) { return Oa === 0 || oa[Na] - oa[Ia[Oa - 1]] <= va + 1e-6; })) Ca = Ea;
}
if (!Ca) {
Ca = []; for (var Ja = ua[ya].i + 1; Ja < ua[ya + 1].i; Ja++) Ca.push(Ja);
if (va < na - 1e-9) ma.avisos.push("espaçamento máximo (" + j(va) + " m) menor que o módulo (" + j(na) + " m): todos os furos do trecho grauteados");
}
Ca.forEach(function (Na) { if (xa(oa[Na] - na / 2, oa[Na] + na / 2)) return; wa.push({ i: Na, tipo: "intermediário", no: null }); });
}
ua = ua.concat(wa).sort(function (Na, Oa) { return Na.i - Oa.i; });
if (!ia.ativo) ua = [];
if (la.length) ua = ua.filter(function (Na) { return !la.some(function (Oa) { return Math.abs(Oa - oa[Na.i]) < 0.02; }); });
ka.forEach(function (Na) {
if (Na > ja.L + 1e-6 || ua.some(function (Oa) { return Math.abs(oa[Oa.i] - Na) < 0.02; })) return;
ua.push({ i: I(oa, Na), s: Na, tipo: "manual", no: null });
});
ua.sort(function (Na, Oa) { return (Na.s != null ? Na.s : oa[Na.i]) - (Oa.s != null ? Oa.s : oa[Oa.i]); });
ma.pontos = ua.map(function (Na) {
var Oa = Na.s != null ? Na.s : oa[Na.i], Pa = E(ja, Oa), Qa = false;
if (Na.no) { if (fa[Na.no] && fa[Na.no] !== ha.id) Qa = true; else fa[Na.no] = ha.id; }
return { s: h(Oa), x: h(Pa.x), z: h(Pa.z), furo: Na.i, tipo: Na.tipo, no: Na.no, compartilhado: Qa, dono: Qa ? fa[Na.no] : ha.id };
});
var Ka = ma.pontos.filter(function (Na) { return !Na.compartilhado; });
ma.n = Ka.length;
ma.furos = ma.n * ia.furosPorPonto;
if (!(ia.areaFuro > 0)) ma.avisos.push("informe a área do furo do bloco do fornecedor: sem ela não há volume de graute");
ma.volumeExato = ia.areaFuro > 0 ? ma.furos * ia.areaFuro * ja.H : 0;
ma.volume = h(ma.volumeExato);
ma.barras = ma.n * ia.barras;
var La = C(ia.bitola), Ma = ia.transpasse != null ? ia.emendas * ia.transpasse * ia.bitola / 1000 : null;
if (Ma == null) ma.avisos.push("informe o transpasse (× φ): sem ele o comprimento da barra fica sem a emenda");
ma.comprimentoBarra = h(ja.H + (Ma || 0));
ma.transpasseM = Ma == null ? null : h(Ma);
ma.acoComprimentoExato = ma.barras * (ja.H + (Ma || 0));
ma.acoComprimento = h(ma.acoComprimentoExato);
if (La == null) ma.avisos.push("bitola " + j(ia.bitola, 1) + " mm sem massa linear na tabela");
ma.massaLinear = La;
ma.acoKgExato = La != null ? ma.acoComprimentoExato * La : 0;
ma.acoKg = g(ma.acoKgExato);
});
var ga = { paredes: 0, n: 0, volume: 0, acoComprimento: 0, acoKg: 0 };
Object.keys(ea).forEach(function (ha) { var ia = ea[ha]; ga.paredes++; ga.n += ia.n; ga.volume += ia.volumeExato || 0; ga.acoComprimento += ia.acoComprimentoExato || 0; ga.acoKg += ia.acoKgExato || 0; });
ga.volume = h(ga.volume); ga.acoComprimento = h(ga.acoComprimento); ga.acoKg = g(ga.acoKg);
return { paredes: ea, total: ga, avisos: $, norma: p };
}
function O(V, W) {
if (V === "graute") {
if (W.codGraute) return { codigo: W.codGraute, origem: "projeto" };
var X = q.graute[String(W.fgk)];
return X ? { codigo: X, origem: "tabela", descricao: "Grauteamento vertical em alvenaria estrutural, fgk = " + W.fgk + " MPa" }
: { codigo: "", motivo: "sem composição SINAPI de grauteamento vertical para fgk " + W.fgk + " MPa — pendente (escolha a composição em Propriedades › Estrutural)" };
}
if (W.codAco) return { codigo: W.codAco, origem: "projeto" };
var Y = q.aco[String(W.bitola)];
return Y ? { codigo: Y, origem: "tabela", descricao: "Armação vertical de alvenaria estrutural, φ " + j(W.bitola, 1) + " mm" }
: { codigo: "", motivo: "sem composição SINAPI de armação vertical de alvenaria estrutural para φ " + j(W.bitola, 1) + " mm — pendente (escolha a composição em Propriedades › Estrutural)" };
}
function P(V, W, X) {
var Y = N(V, W, X), Z = [];
e(V && V.caixas).forEach(function (_) {
var $ = Y.paredes[_.id]; if (!$ || !$.n) return;
var aa = O("graute", $.cfg), ba = O("aco", $.cfg);
if ($.volume > 0) Z.push({ id: _.id + ":graute", peca: _.id, medida: "grauteVolume", unidade: "m3", quantidade: $.volume, exato: $.volumeExato,
codigo: aa.codigo, origemCodigo: aa.origem || null, descricao: aa.descricao || "", motivo: aa.motivo || "",
rotulo: "Graute vertical — " + $.n + " ponto(s), parede " + _.id });
if ($.acoKg > 0) Z.push({ id: _.id + ":aco", peca: _.id, medida: "grauteAco", unidade: "kg", quantidade: $.acoKg, exato: $.acoKgExato,
codigo: ba.codigo, origemCodigo: ba.origem || null, descricao: ba.descricao || "", motivo: ba.motivo || "",
rotulo: "Armadura vertical φ " + j($.cfg.bitola, 1) + " — " + $.barras + " barra(s), parede " + _.id });
});
return Z;
}
function Q(V, W, X, Y) {
var Z = e(V && V.caixas).filter(function (ga) { return ga && String(ga.id) === String(X); })[0];
if (!Z || Z.tipo !== "parede") return null;
var _ = N(V, W, Y), $ = _.paredes[Z.id], aa = D(Z);
if (!$) return { id: Z.id, ativo: false };
var ba = $.modulo || 0.2, ca = aa.t || 0.14;
var da = [[-aa.L / 2, -ca / 2], [aa.L / 2, -ca / 2], [aa.L / 2, ca / 2], [-aa.L / 2, ca / 2]].map(function (ga) { return { x: h(aa.cx + ga[0] * aa.co + ga[1] * aa.si), z: h(aa.cz - ga[0] * aa.si + ga[1] * aa.co) }; });
var ea = $.pontos.map(function (ga) {
var ha = ga.s - aa.L / 2, ia = ba / 2 * 0.7, ja = ca / 2 * 0.7;
return { tipo: ga.tipo, compartilhado: ga.compartilhado, pts: [[ha - ia, -ja], [ha + ia, -ja], [ha + ia, ja], [ha - ia, ja]].map(function (ka) { return { x: h(aa.cx + ka[0] * aa.co + ka[1] * aa.si), z: h(aa.cz - ka[0] * aa.si + ka[1] * aa.co) }; }) };
});
var fa = {
L: h(aa.L), H: h(aa.H), modulo: ba,
vaos: $.vaos.map(function (ga) { return { s0: ga.s0, s1: ga.s1, y0: h(c(ga.y0, 0)), y1: h(c(ga.y1, aa.H)) }; }),
faixas: $.pontos.map(function (ga) { return { s0: h(ga.s - ba / 2), s1: h(ga.s + ba / 2), s: ga.s, tipo: ga.tipo, compartilhado: ga.compartilhado }; }),
barras: $.pontos.filter(function (ga) { return !ga.compartilhado; }).map(function (ga) { return { s: ga.s, y0: 0, y1: h(aa.H + ($.transpasseM || 0)) }; })
};
return { id: Z.id, ativo: true, planta: { parede: da, furos: ea }, elevacao: fa, resumo: $ };
}
function R(V, W, X, Y) {
return e(V).some(function (Z) {
if (!Z || Z.tipo !== "parede") return false; var _ = c(Z.cy, 0) - c(Z.altura, 0) / 2; if (_ < Y - 0.05 || _ > Y + 0.6) return false;
var $ = D(Z), aa = W - $.cx, ba = X - $.cz, ca = aa * $.co - ba * $.si, da = aa * $.si + ba * $.co; return Math.abs(ca) <= $.L / 2 + ($.t || 0.14) / 2 + 0.02 && Math.abs(da) <= ($.t || 0.14) / 2 + 0.02;
});
}
function S(V) {
if (!V) return "";
return V.n + " ponto(s), " + j(V.volume, 4) + " m³ de graute, " + j(V.acoKg, 2) + " kg de aço";
}
var T = {
VERSAO: 1,
PADRAO: k, FAMILIAS: l, BITOLAS: n, FGKS: o, NORMA: p, SINAPI: q, CAMPOS: r,
alternar: M, lerLista: t, normalizar: v, validaOp: x, aplicarOp: y, registrar: z,
config: A, modulo: B, furos: H, calcular: N, composicao: O, servicosOrc: P,
desenho: Q, continua: R, resumoTexto: S
};
var U = a.BimEdit || null;
if (!U && typeof require === "function") { try { U = require("./bimedit.js"); } catch (V) {} }
if (U) z(U);
a.BimGraute = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
