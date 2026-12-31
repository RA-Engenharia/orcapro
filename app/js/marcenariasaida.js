/*RA:f8dd5d76d4b5e0f601ee2b625641cb4f:94b084a2b651214a405d0e0b7832e9ee*/
(function (a) {
"use strict";
function b(U) { return Array.isArray(U) ? U : []; }
function c(U) { return U == null ? "" : String(U); }
function d(U, V) { var W = typeof U === "number" ? U : parseFloat(c(U).replace(",", ".")); return isFinite(W) ? W : V; }
function e(U) { return Math.round(U * 10) / 10; }
function f(U) { return c(U).normalize ? c(U).normalize("NFD").replace(/[̀-ͯ]/g, "") : c(U); }
function g() { return a.Marcenaria || (typeof require === "function" ? require("./marcenaria.js") : null); }
function h(U, V) { var W = U ? g().fitaDe(V || g().catalogo(), U) : null; return W ? W.nome : (U || ""); }
var i = {
codigo: "Código", peca: "Peça/Função", comprimento: "Comprimento (veio)", largura: "Largura", espessura: "Espessura",
quantidade: "Quantidade", material: "Material", veio: "Veio (S/N)", fitaC1: "Fita C1", fitaC2: "Fita C2", fitaL1: "Fita L1", fitaL2: "Fita L2",
obs: "Observação", modulo: "Módulo/ambiente", chapa: "Chapa (código)"
};
var j = ["codigo", "peca", "comprimento", "largura", "espessura", "quantidade", "material", "veio", "fitaC1", "fitaC2", "fitaL1", "fitaL2", "obs", "modulo"];
var k = { comprimento: 1, largura: 1, espessura: 1, quantidade: 1 };
var l = {
planilha: { nome: "Planilha completa", colunas: j.slice(), separador: ";", decimal: ",", cabecalho: true },
cortecerto: { nome: "Corte Certo (conferir)", colunas: ["quantidade", "comprimento", "largura", "espessura", "material", "peca", "veio", "fitaC1", "fitaC2", "fitaL1", "fitaL2", "modulo", "codigo"], separador: ";", decimal: ",", cabecalho: true,
nota: "O layout de importação do Corte Certo não é público: este perfil é ponto de partida. Confira a ordem das colunas com a empresa de corte e ajuste." }
};
function m(U, V) {
var W = {}, X = [];
b(U && U.pecas).forEach(function (Y) {
var Z = [Y.modulo, Y.nome, Y.comprimento, Y.largura, Y.espessura, Y.chapa, Y.veio ? 1 : 0, Y.fita.C1, Y.fita.C2, Y.fita.L1, Y.fita.L2, Y.obs].join("|");
if (!W[Z]) {
W[Z] = { codigos: [], peca: Y.nome, comprimento: Y.comprimento, largura: Y.largura, espessura: Y.espessura, quantidade: 0, material: Y.material, chapa: Y.chapa, veio: Y.veio ? "S" : "N",
fitaC1: h(Y.fita.C1, V), fitaC2: h(Y.fita.C2, V), fitaL1: h(Y.fita.L1, V), fitaL2: h(Y.fita.L2, V),
fitaIds: { C1: Y.fita.C1, C2: Y.fita.C2, L1: Y.fita.L1, L2: Y.fita.L2 }, obs: Y.obs || "",
modulo: [Y.modulo, Y.nomeModulo, Y.ambiente].filter(function (_) { return !!c(_).trim(); }).join(" · ") };
X.push(Z);
}
W[Z].quantidade++; W[Z].codigos.push(Y.codigo);
});
return X.map(function (Y) { var Z = W[Y]; Z.codigo = Z.codigos.join(", "); return Z; });
}
function n(U, V) { return U[V] == null ? "" : U[V]; }
function o(U, V, W) {
var X = V || l.planilha, Y = X.separador === "tab" ? "\t" : (X.separador || ";"), Z = X.decimal === "." ? "." : ",";
var _ = b(X.colunas).filter(function (ba) { return i[ba]; });
if (!_.length) _ = j.slice();
if (Y === Z) return { ok: false, erro: "o separador de colunas não pode ser igual ao separador decimal" };
function $(ba, ca) {
var da = k[ca] && typeof ba === "number" ? String(ba).replace(".", Z) : c(ba);
return /["\r\n]/.test(da) || da.indexOf(Y) >= 0 ? '"' + da.replace(/"/g, '""') + '"' : da;
}
var aa = [];
if (X.cabecalho !== false) aa.push(_.map(function (ba) { return $(i[ba], ""); }).join(Y));
m(U, W).forEach(function (ba) { aa.push(_.map(function (ca) { return $(n(ba, ca), ca); }).join(Y)); });
return { ok: true, texto: (X.bom === false ? "" : "﻿") + aa.join("\r\n") + "\r\n", colunas: _, linhas: aa.length - (X.cabecalho !== false ? 1 : 0) };
}
function p(U, V) {
var W = {}, X = [];
["C1", "C2", "L1", "L2"].forEach(function (Y) { var Z = U[Y]; if (!Z) return; if (!W[Z]) { W[Z] = []; X.push(Z); } W[Z].push(Y); });
return X.map(function (Y) {
var Z = g().fitaDe(V || g().catalogo(), Y), _ = Z ? String(Z.espessura).replace(".", ",") + " mm" : "";
var $ = Z ? Z.nome : Y;
return W[Y].join("+") + " " + $ + (_ && $.indexOf(_) < 0 ? " " + _ : "");
}).join(" / ");
}
function q(U) { var V = String(U.espessura).replace(".", ",") + " mm"; return U.material.indexOf(V) >= 0 ? U.material : U.material + " " + V; }
function r(U, V) {
return m(U, V).map(function (W) { return [W.quantidade, W.comprimento, W.largura, W.peca + (W.modulo ? " (" + W.modulo.split(" · ")[0] + ")" : "") + (W.obs ? " — " + W.obs : ""), p(W.fitaIds, V), q(W)]; });
}
function s(U) {
U.font = { bold: true, color: { argb: "FFFFFFFF" } };
U.eachCell(function (V) { V.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F3A5F" } }; V.alignment = { vertical: "middle", wrapText: true }; });
}
function t(U, V, W, X) {
var Y = X || {}, Z = Y.catalogo, _ = new U.Workbook();
_.creator = "NativBIM"; _.created = Y.data || new Date(0);
var $ = _.addWorksheet("Peças", { views: [{ state: "frozen", ySplit: 1 }] });
$.columns = j.map(function (ka) { return { header: i[ka], key: ka, width: { codigo: 18, peca: 24, material: 28, modulo: 30, obs: 30 }[ka] || (/^fita/.test(ka) ? 22 : 12) }; });
s($.getRow(1));
m(V, Z).forEach(function (ka) { var la = {}; j.forEach(function (ma) { la[ma] = n(ka, ma); }); $.addRow(la); });
["comprimento", "largura", "espessura"].forEach(function (ka) { $.getColumn(ka).numFmt = "0.0"; });
var aa = _.addWorksheet("Ferragens");
aa.columns = [{ header: "Item", key: "nome", width: 54 }, { header: "Unidade", key: "unidade", width: 10 }, { header: "Quantidade", key: "quantidade", width: 12 }];
s(aa.getRow(1));
b(V.ferragens).forEach(function (ka) { aa.addRow({ nome: ka.nome, unidade: ka.unidade, quantidade: ka.quantidade }); });
if (W) {
var ba = _.addWorksheet("Fitas");
ba.columns = [{ header: "Fita", key: "nome", width: 34 }, { header: "Arestas", key: "arestas", width: 10 }, { header: "Metros", key: "metros", width: 10 }, { header: "Metros com sobra", key: "metrosComSobra", width: 16 }];
s(ba.getRow(1));
b(W.fitas).forEach(function (ka) { ba.addRow(ka); });
var ca = _.addWorksheet("Plano de corte");
ca.columns = [{ header: "Material", key: "material", width: 32 }, { header: "Chapa (mm)", key: "chapa", width: 14 }, { header: "Chapa nº", key: "n", width: 10 }, { header: "Peças", key: "pecas", width: 8 }, { header: "Aproveitamento (%)", key: "ap", width: 18 }, { header: "Retalhos (mm)", key: "sobras", width: 40 }];
s(ca.getRow(1));
b(W.grupos).forEach(function (ka) {
ka.chapas.forEach(function (ma) { ca.addRow({ material: ka.material, chapa: ka.comprimento + " × " + ka.largura, n: ma.indice + " de " + ka.nChapas, pecas: ma.pecas.length, ap: ma.aproveitamento, sobras: ma.sobras.map(function (na) { return Math.round(na.w) + "×" + Math.round(na.h); }).join(", ") }); });
var la = ca.addRow({ material: ka.material + " — total", chapa: "", n: ka.nChapas + " chapa(s)", pecas: ka.pecas, ap: ka.aproveitamento }); la.font = { bold: true };
});
ca.addRow({}); ca.addRow({ material: "Serra (kerf) " + W.kerf + " mm · refilo " + W.refilo + " mm por borda · aproveitamento = área das peças ÷ área da chapa" });
}
var da = b(V.serradas);
if (da.length) {
var ea = g(), fa = ea.agruparSerradas(da), ga = _.addWorksheet("Peças serradas");
ga.columns = [{ header: "Código", key: "codigo", width: 18 }, { header: "Peça", key: "nome", width: 24 }, { header: "Seção b × h (mm)", key: "secao", width: 16 }, { header: "Comprimento (mm)", key: "comprimento", width: 16 },
{ header: "Quantidade", key: "quantidade", width: 11 }, { header: "Espécie", key: "especie", width: 34 }, { header: "Corte 1", key: "c1", width: 22 }, { header: "Corte 2", key: "c2", width: 22 },
{ header: "Volume (m³)", key: "volume", width: 12 }, { header: "Massa (kg)", key: "massa", width: 11 }, { header: "Observação", key: "obs", width: 40 }];
s(ga.getRow(1));
fa.forEach(function (ka) { ga.addRow({ codigo: ka.codigos.join(", "), nome: ka.nome, secao: ka.b + " × " + ka.h, comprimento: ka.comprimento, quantidade: ka.quantidade, especie: ka.especie, c1: ka.corte1.descricao, c2: ka.corte2.descricao, volume: ka.volume, massa: ka.massa, obs: ka.obs }); });
var ha = ea.otimizarBarras(da, { barra: Y.barra }), ia = _.addWorksheet("Barras");
ia.columns = [{ header: "Seção", key: "secao", width: 16 }, { header: "Espécie", key: "especie", width: 34 }, { header: "Barra nº", key: "n", width: 10 }, { header: "Cortes (mm)", key: "cortes", width: 50 }, { header: "Sobra (mm)", key: "sobra", width: 12 }];
s(ia.getRow(1));
ha.grupos.forEach(function (ka) { ka.barras.forEach(function (la, ma) { ia.addRow({ secao: ka.secao, especie: ka.especie, n: (ma + 1) + " de " + ka.nBarras, cortes: la.cortes.map(function (na) { return na.c; }).join(" + "), sobra: la.sobra }); }); });
ia.addRow({}); ia.addRow({ secao: "Barra de " + ha.barra + " mm, serra de " + ha.kerf + " mm (valores de partida, editáveis)" + (ha.maioresQueABarra.length ? " · maiores que a barra (pedir sob medida ou emendar): " + ha.maioresQueABarra.join(", ") : "") });
ia.addRow({ secao: g().AVISO_NBR });
}
var ja = _.addWorksheet("Leia-me");
ja.getColumn(1).width = 110;
["NativBIM — lista de corte",
"Comprimento = sentido do VEIO da chapa. Peça com Veio = S não pode girar no corte.",
"Bordas: C1 e C2 são as bordas do comprimento; L1 e L2 as da largura. C1 = a borda da frente (na porta, a das dobradiças; na gaveta, o topo).",
"Medidas em milímetros. Folgas, furação e fitas são valores de partida, editáveis no OrçaPRO (Chapas e fitas).",
"Conferir as medidas na obra antes de cortar."].forEach(function (ka) { ja.addRow([ka]); });
ja.getRow(1).font = { bold: true, size: 13 };
return _;
}
function u(U, V, W) {
var X = new U.Workbook(), Y = X.addWorksheet("Peças");
r(V, W).forEach(function (Z) { Y.addRow(Z); });
[8, 14, 12, 34, 50, 34].forEach(function (Z, _) { Y.getColumn(_ + 1).width = Z; });
return X;
}
function v(U) { var V = String(e(U)); return V.replace(".", "_"); }
function w(U, V) { return "FURO_" + v(U.d) + "_PROF_" + v(U.prof) + (V === "B" ? "_FACE_B" : ""); }
function x(U) { return "FURO_HORIZ_" + v(U.d) + "_PROF_" + v(U.prof); }
function y(U) { return "CANAL_FUNDO_LARG_" + v(U.larg) + "_PROF_" + v(U.prof) + (U.face === "B" ? "_FACE_B" : ""); }
function z(U) {
var V = [], W = {};
function X(_) { var $ = JSON.stringify(_); if (W[$]) return; W[$] = 1; V.push(_); }
var Y = U.comprimento, Z = U.largura;
X({ t: "POLY", c: "CONTORNO", pts: [[0, 0], [Y, 0], [Y, Z], [0, Z]] });
b(U.furos).forEach(function (_) { X({ t: "CIRCLE", c: w(_, _.face), x: _.u, y: _.v, r: _.d / 2 }); });
b(U.furosTopo).forEach(function (_) {
var $, aa;
if (_.lado === "L1") { $ = [0, _.pos]; aa = [_.prof, _.pos]; }
else if (_.lado === "L2") { $ = [Y, _.pos]; aa = [Y - _.prof, _.pos]; }
else if (_.lado === "C1") { $ = [_.pos, 0]; aa = [_.pos, _.prof]; }
else { $ = [_.pos, Z]; aa = [_.pos, Z - _.prof]; }
X({ t: "LINE", c: x(_), p: [$[0], $[1], aa[0], aa[1]] });
});
b(U.usinagens).forEach(function (_) { if (_.tipo === "canal_fundo") X({ t: "POLY", c: y(_), pts: [[_.u0, _.v0], [_.u1, _.v0], [_.u1, _.v1], [_.u0, _.v1]] }); });
return V;
}
function A(U) { var V = Math.round(U * 1e4) / 1e4; if (Math.abs(V) < 1e-9) V = 0; return String(V); }
function B(U, V, W, X) {
function Y(Z, _) { U.push(String(Z)); U.push(String(_)); }
W = W || 0; X = X || 0;
V.forEach(function (Z) {
if (Z.t === "POLY") {
Y(0, "POLYLINE"); Y(8, Z.c); Y(66, 1); Y(10, 0); Y(20, 0); Y(30, 0); Y(70, 1);
Z.pts.forEach(function (_) { Y(0, "VERTEX"); Y(8, Z.c); Y(10, A(_[0] + W)); Y(20, A(_[1] + X)); Y(30, 0); });
Y(0, "SEQEND"); Y(8, Z.c);
} else if (Z.t === "CIRCLE") { Y(0, "CIRCLE"); Y(8, Z.c); Y(10, A(Z.x + W)); Y(20, A(Z.y + X)); Y(30, 0); Y(40, A(Z.r)); }
else if (Z.t === "LINE") { Y(0, "LINE"); Y(8, Z.c); Y(10, A(Z.p[0] + W)); Y(20, A(Z.p[1] + X)); Y(30, 0); Y(11, A(Z.p[2] + W)); Y(21, A(Z.p[3] + X)); Y(31, 0); }
else if (Z.t === "TEXT") { Y(0, "TEXT"); Y(8, Z.c); Y(10, A(Z.x + W)); Y(20, A(Z.y + X)); Y(30, 0); Y(40, A(Z.h)); Y(1, f(Z.s).replace(/[^\x20-\x7e]/g, "?")); }
else if (Z.t === "INSERT") { Y(0, "INSERT"); Y(8, Z.c); Y(2, Z.bloco); Y(10, A(Z.x)); Y(20, A(Z.y)); Y(30, 0); }
});
}
function C(U) { if (U === "CONTORNO") return 7; if (/^FURO_HORIZ/.test(U)) return 3; if (/^FURO_/.test(U)) return /FACE_B/.test(U) ? 6 : 1; if (/^CANAL/.test(U)) return 4; if (U === "ETIQUETA") return 8; return 2; }
function D(U, V, W, X) {
var Y = [];
function Z(_, $) { Y.push(String(_)); Y.push(String($)); }
Z(0, "SECTION"); Z(2, "HEADER"); Z(9, "$ACADVER"); Z(1, "AC1009"); Z(9, "$INSUNITS"); Z(70, 4); Z(9, "$MEASUREMENT"); Z(70, 1);
Z(9, "$EXTMIN"); Z(10, A(X[0])); Z(20, A(X[1])); Z(30, 0); Z(9, "$EXTMAX"); Z(10, A(X[2])); Z(20, A(X[3])); Z(30, 0); Z(0, "ENDSEC");
Z(0, "SECTION"); Z(2, "TABLES");
Z(0, "TABLE"); Z(2, "LTYPE"); Z(70, 1); Z(0, "LTYPE"); Z(2, "CONTINUOUS"); Z(70, 0); Z(3, "Solid line"); Z(72, 65); Z(73, 0); Z(40, 0); Z(0, "ENDTAB");
Z(0, "TABLE"); Z(2, "LAYER"); Z(70, U.length);
U.forEach(function (_) { Z(0, "LAYER"); Z(2, _); Z(70, 0); Z(62, C(_)); Z(6, "CONTINUOUS"); });
Z(0, "ENDTAB"); Z(0, "ENDSEC");
Z(0, "SECTION"); Z(2, "BLOCKS");
V.forEach(function (_) { Z(0, "BLOCK"); Z(8, "0"); Z(2, _.nome); Z(70, 0); Z(10, 0); Z(20, 0); Z(30, 0); Z(3, _.nome); B(Y, _.ents); Z(0, "ENDBLK"); Z(8, "0"); });
Z(0, "ENDSEC");
Z(0, "SECTION"); Z(2, "ENTITIES"); B(Y, W); Z(0, "ENDSEC"); Z(0, "EOF");
return Y.join("\r\n") + "\r\n";
}
function E(U) { var V = {}, W = []; U.forEach(function (X) { X.forEach(function (Y) { if (!V[Y.c]) { V[Y.c] = 1; W.push(Y.c); } }); }); return W; }
function F(U) {
var V = z(U);
return D(E([V]), [], V, [0, 0, U.comprimento, U.largura]);
}
function G(U) { return f(U.codigo || U.id || "PECA").toUpperCase().replace(/[^A-Z0-9_\-]/g, "_"); }
function H(U, V) {
var W = V || {}, X = d(W.espaco, 50), Y = d(W.largura, 6000), Z = 0, _ = 0, $ = 0, aa = [], ba = [], ca = [0, 0, 0, 0];
b(U).forEach(function (ea) {
if (Z > 0 && Z + ea.comprimento > Y) { Z = 0; _ += $ + X + 30; $ = 0; }
var fa = G(ea);
aa.push({ nome: fa, ents: z(ea) });
ba.push({ t: "INSERT", c: "0", bloco: fa, x: Z, y: _ });
ba.push({ t: "TEXT", c: "ETIQUETA", x: Z, y: _ - 22, h: 12, s: (ea.codigo || "") + " " + (ea.nome || "") + " " + ea.comprimento + "x" + ea.largura + "x" + ea.espessura });
ca[2] = Math.max(ca[2], Z + ea.comprimento); ca[1] = Math.min(ca[1], _ - 30); ca[3] = Math.max(ca[3], _ + ea.largura);
Z += ea.comprimento + X; $ = Math.max($, ea.largura);
});
var da = E(aa.map(function (ea) { return ea.ents; }).concat([ba.filter(function (ea) { return ea.t === "TEXT"; })]));
if (da.indexOf("0") < 0) da.unshift("0");
return D(da, aa, ba, ca);
}
function I(U, V) {
var W = {};
b(U).forEach(function (X) { W[G(X) + ".dxf"] = F(X); });
return V(W);
}
function J(U) {
var V = String(U).split(/\r?\n/), W = { versao: null, camadas: [], blocos: {}, entidades: [] };
var X = null, Y = false, Z = null, _ = false, $ = null, aa = null;
function ba() { return Z ? W.blocos[Z].ents : W.entidades; }
function ca() {
if (!$) return;
if ($.t === "VERTEX") { if (aa) aa.pts.push([$.x, $.y]); }
else if ($.t === "SEQEND") { if (aa) { ba().push(aa); aa = null; } }
else if ($.t === "POLYLINE") { aa = $; aa.pts = []; }
else if ($.t === "LAYERDEF") W.camadas.push($.nome);
else if ($.t !== "BLOCK" && $.t !== "ENDBLK") ba().push($);
$ = null;
}
for (var da = 0; da + 1 < V.length; da += 2) {
var ea = parseInt(V[da], 10), fa = V[da + 1];
if (ea === 0) {
ca();
if (fa === "SECTION") Y = true;
else if (fa === "ENDSEC") X = null;
else if (X === "TABLES") { if (fa === "LAYER") $ = { t: "LAYERDEF" }; }
else if (X === "BLOCKS" && fa === "BLOCK") { _ = true; $ = { t: "BLOCK" }; }
else if (fa === "ENDBLK") { Z = null; $ = { t: "ENDBLK" }; }
else if (X === "ENTITIES" || X === "BLOCKS") $ = { t: fa };
continue;
}
if (Y && ea === 2) { X = fa; Y = false; continue; }
if (_ && ea === 2) { Z = fa; W.blocos[fa] = { ents: [] }; _ = false; continue; }
if (X === "HEADER" && ea === 1 && /^AC/.test(fa)) W.versao = fa;
if (!$) continue;
if ($.t === "LAYERDEF") { if (ea === 2) $.nome = fa; continue; }
if (ea === 8) $.camada = fa;
else if (ea === 10) $.x = parseFloat(fa); else if (ea === 20) $.y = parseFloat(fa);
else if (ea === 11) $.x2 = parseFloat(fa); else if (ea === 21) $.y2 = parseFloat(fa);
else if (ea === 40) $.r = parseFloat(fa); else if (ea === 1) $.texto = fa;
else if (ea === 2 && $.t === "INSERT") $.bloco = fa;
else if (ea === 70 && $.t === "POLYLINE") $.fechado = (parseInt(fa, 10) & 1) === 1;
}
ca();
return W;
}
var K = { 0x20ac: 0x80, 0x201a: 0x82, 0x192: 0x83, 0x201e: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x2c6: 0x88, 0x2030: 0x89, 0x160: 0x8a, 0x2039: 0x8b, 0x152: 0x8c, 0x17d: 0x8e,
0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x2dc: 0x98, 0x2122: 0x99, 0x161: 0x9a, 0x203a: 0x9b, 0x153: 0x9c, 0x17e: 0x9e, 0x178: 0x9f };
function L(U) {
var V = "";
for (var W = 0; W < U.length; W++) {
var X = U.charCodeAt(W), Y = X < 0x80 || (X >= 0xa0 && X <= 0xff) ? X : (K[X] || 0x3f);
var Z = String.fromCharCode(Y);
V += Z === "(" || Z === ")" || Z === "\\" ? "\\" + Z : Z;
}
return V;
}
function M() { this.paginas = []; this.atual = null; }
var N = 72 / 25.4;
M.prototype = {
pagina: function (U, V) { this.atual = { w: U, h: V, ops: [] }; this.paginas.push(this.atual); return this; },
_y: function (U) { return (this.atual.h - U) * N; },
_n: function (U) { return (Math.round(U * 100) / 100).toString(); },
cor: function (U, V) {
var W = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(U || "#000000"); if (!W) W = [0, "00", "00", "00"];
var X = [1, 2, 3].map(function (Y) { return (parseInt(W[Y], 16) / 255).toFixed(3); }).join(" ");
this.atual.ops.push(X + (V ? " rg" : " RG")); return this;
},
espessura: function (U) { this.atual.ops.push(this._n(U * N) + " w"); return this; },
linha: function (U, V, W, X) { this.atual.ops.push(this._n(U * N) + " " + this._n(this._y(V)) + " m " + this._n(W * N) + " " + this._n(this._y(X)) + " l S"); return this; },
ret: function (U, V, W, X, Y) { this.atual.ops.push(this._n(U * N) + " " + this._n(this._y(V + X)) + " " + this._n(W * N) + " " + this._n(X * N) + " re " + (Y === "f" ? "f" : Y === "B" ? "B" : "S")); return this; },
tracejado: function (U) { this.atual.ops.push(U ? "[2 2] 0 d" : "[] 0 d"); return this; },
texto: function (U, V, W, X, Y) {
Y = Y || {}; var Z = c(X); if (Y.max && Z.length > Y.max) Z = Z.slice(0, Y.max - 1) + "…";
var _ = Z.length * W * 0.5 / N, $ = Y.centro ? U - _ / 2 : (Y.direita ? U - _ : U);
this.atual.ops.push("BT /" + (Y.negrito ? "F2" : "F1") + " " + this._n(W) + " Tf " + this._n($ * N) + " " + this._n(this._y(V)) + " Td (" + L(Z) + ") Tj ET"); return this;
},
qr: function (U, V, W, X, Y) {
if (!U || !V) return false;
var Z; try { Z = U(0, "M"); Z.addData(String(V)); Z.make(); } catch (ca) { return false; }
var _ = Z.getModuleCount(), $ = Y / _;
this.cor("#000000", true);
for (var aa = 0; aa < _; aa++) for (var ba = 0; ba < _; ba++) if (Z.isDark(aa, ba)) this.atual.ops.push(this._n((W + ba * $) * N) + " " + this._n(this._y(X + (aa + 1) * $)) + " " + this._n($ * N + 0.05) + " " + this._n($ * N + 0.05) + " re f");
return true;
},
bytes: function () {
var U = [], V = this;
U.push("<< /Type /Catalog /Pages 2 0 R >>");
var W = this.paginas.map(function (aa, ba) { return (5 + 2 * ba) + " 0 R"; }).join(" ");
U.push("<< /Type /Pages /Kids [" + W + "] /Count " + this.paginas.length + " >>");
U.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
U.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
this.paginas.forEach(function (aa, ba) {
var ca = aa.ops.join("\n");
U.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + V._n(aa.w * N) + " " + V._n(aa.h * N) + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + (6 + 2 * ba) + " 0 R >>");
U.push("<< /Length " + ca.length + " >>\nstream\n" + ca + "\nendstream");
});
var X = "%PDF-1.4\n%\xe2\xe3\xcf\xd3\n", Y = [];
U.forEach(function (aa, ba) { Y.push(X.length); X += (ba + 1) + " 0 obj\n" + aa + "\nendobj\n"; });
var Z = X.length;
X += "xref\n0 " + (U.length + 1) + "\n0000000000 65535 f \n";
Y.forEach(function (aa) { X += ("0000000000" + aa).slice(-10) + " 00000 n \n"; });
X += "trailer\n<< /Size " + (U.length + 1) + " /Root 1 0 R >>\nstartxref\n" + Z + "\n%%EOF\n";
var _ = new Uint8Array(X.length); for (var $ = 0; $ < X.length; $++) _[$] = X.charCodeAt($) & 255;
return _;
}
};
function O(U) { return (U && U.qrcode) || a.qrcode || null; }
function P(U, V, W) {
var X = V || {}, Y = d(X.colunas, 3), Z = d(X.linhas, 8), _ = d(X.margem, 0), $ = 210, aa = 297;
var ba = ($ - 2 * _) / Y, ca = (aa - 2 * _) / Z, da = Y * Z, ea = new M(), fa = O(W), ga = X.catalogo, ha = 0;
b(U).forEach(function (ia, ja) {
if (ja % da === 0) ea.pagina($, aa);
var ka = ja % da, la = _ + (ka % Y) * ba, ma = _ + Math.floor(ka / Y) * ca, na = 2.5, oa = Math.min(ca - 2 * na - 12, 20);
ea.cor("#c8ccd2", false).espessura(0.1).ret(la, ma, ba, ca);
ea.cor("#000000", true);
ea.texto(la + na, ma + na + 4, 11, ia.codigo, { negrito: true });
ea.texto(la + na, ma + na + 9, 8.5, ia.nome, { max: 28 });
ea.texto(la + na, ma + na + 13.2, 7, [ia.modulo, ia.nomeModulo, ia.ambiente].filter(function (ua) { return !!c(ua).trim(); }).join(" · "), { max: 34 });
ea.texto(la + na, ma + na + 18.5, 9.5, ia.comprimento + " × " + ia.largura + " × " + ia.espessura + " mm", { negrito: true });
ea.texto(la + na, ma + na + 23, 6.5, ia.material + (ia.veio ? " · VEIO no comprimento" : ""), { max: 56 });
var pa = ["C1", "C2", "L1", "L2"].filter(function (ua) { return ia.fita && ia.fita[ua]; });
ea.texto(la + na, ma + na + 27.6, 7.5, pa.length ? "Fita: " + pa.join(" ") : "Sem fita", {});
var qa = 14, ra = 6, sa = la + ba - na - qa, ta = ma + ca - na - ra;
ea.cor("#888888", false).espessura(0.15).ret(sa, ta, qa, ra);
ea.cor("#000000", false).espessura(0.7);
if (ia.fita && ia.fita.C1) ea.linha(sa, ta + ra, sa + qa, ta + ra);
if (ia.fita && ia.fita.C2) ea.linha(sa, ta, sa + qa, ta);
if (ia.fita && ia.fita.L1) ea.linha(sa, ta, sa, ta + ra);
if (ia.fita && ia.fita.L2) ea.linha(sa + qa, ta, sa + qa, ta + ra);
ea.espessura(0.2);
if (ea.qr(fa, ia.codigo, la + ba - na - oa, ma + na, oa)) ha++;
void ga;
});
if (!b(U).length) ea.pagina($, aa).texto(20, 30, 12, "Nenhuma peça.");
return { bytes: ea.bytes(), paginas: ea.paginas.length, etiquetas: b(U).length, comQr: ha };
}
var Q = ["#dbeafe", "#dcfce7", "#fef9c3", "#fde2e2", "#ede9fe", "#ffedd5", "#ccfbf1", "#f5f5f4"];
function R(U, V, W) {
var X = W || {}, Y = new M(), Z = 297, _ = 210, $ = c(X.titulo) || "Plano de corte";
var aa = U.grupos.reduce(function (da, ea) { return da + ea.nChapas; }, 0), ba = 0;
U.grupos.forEach(function (da) {
da.chapas.forEach(function (ea) {
ba++;
Y.pagina(Z, _);
Y.cor("#000000", true).texto(10, 12, 13, $ + " — " + da.material, { negrito: true, max: 80 });
Y.texto(10, 18, 9, "Chapa " + ea.indice + " de " + da.nChapas + " · " + da.comprimento + " × " + da.largura + " mm · " + ea.pecas.length + " peças · aproveitamento " + String(ea.aproveitamento).replace(".", ",") + "%" +
" · serra " + U.kerf + " mm · refilo " + U.refilo + " mm" + (da.veio ? " · VEIO no comprimento da chapa" : ""), { max: 140 });
Y.texto(Z - 10, 12, 8, "folha " + ba + " de " + (aa + 1), { direita: true });
var fa = 200, ga = 170, ha = Math.min(fa / da.comprimento, ga / da.largura), ia = 10, ja = 25;
Y.cor("#000000", false).espessura(0.3).ret(ia, ja, da.comprimento * ha, da.largura * ha);
Y.cor("#999999", false).tracejado(true).espessura(0.15).ret(ia + U.refilo * ha, ja + U.refilo * ha, (da.comprimento - 2 * U.refilo) * ha, (da.largura - 2 * U.refilo) * ha).tracejado(false);
ea.pecas.forEach(function (ma, na) {
var oa = ia + ma.x * ha, pa = ja + ma.y * ha, qa = ma.w * ha, ra = ma.h * ha;
Y.cor(Q[na % Q.length], true).cor("#333333", false).espessura(0.2).ret(oa, pa, qa, ra, "B");
Y.cor("#000000", true).texto(oa + qa / 2, pa + ra / 2 + 1.5, Math.max(5, Math.min(10, Math.min(qa, ra) * 0.5)), String(na + 1), { centro: true, negrito: true });
if (qa > 22 && ra > 8) Y.texto(oa + qa / 2, pa + ra / 2 + 5, 5.5, ma.w + " × " + ma.h, { centro: true });
});
ea.sobras.forEach(function (ma) { Y.cor("#9ca3af", true).texto(ia + (ma.x + ma.w / 2) * ha, ja + (ma.y + ma.h / 2) * ha, 5, "retalho " + Math.round(ma.w) + "×" + Math.round(ma.h), { centro: true }); });
var ka = 215, la = 30;
Y.cor("#000000", true).texto(ka, la - 3, 8, "Nº  Código        Peça · C × L (mm)", { negrito: true });
ea.pecas.forEach(function (ma, na) {
if (la + na * 4.2 > _ - 8) return;
Y.texto(ka, la + 2 + na * 4.2, 6.8, (na + 1) + "  " + ma.codigo + "  " + ma.nome + " · " + ma.comprimento + " × " + ma.largura + (ma.girada ? " (girada)" : ""), { max: 52 });
});
});
});
Y.pagina(Z, _);
Y.cor("#000000", true).texto(10, 12, 13, $ + " — ferragens e fitas", { negrito: true });
var ca = 22;
Y.texto(10, ca, 9, "Ferragens", { negrito: true }); ca += 5;
b(V && V.ferragens).forEach(function (da) { if (ca > _ - 10) return; Y.texto(12, ca, 8, da.quantidade + " " + da.unidade + " — " + da.nome, { max: 90 }); ca += 4.2; });
ca += 3; Y.texto(10, ca, 9, "Fita de borda", { negrito: true }); ca += 5;
b(U.fitas).forEach(function (da) { if (ca > _ - 10) return; Y.texto(12, ca, 8, da.nome + ": " + String(da.metros).replace(".", ",") + " m (" + String(da.metrosComSobra).replace(".", ",") + " m com a sobra de ponta) — " + da.arestas + " arestas"); ca += 4.2; });
ca += 3; Y.texto(10, ca, 9, "Chapas", { negrito: true }); ca += 5;
U.grupos.forEach(function (da) { if (ca > _ - 10) return; Y.texto(12, ca, 8, da.nChapas + " × " + da.material + " (" + da.comprimento + " × " + da.largura + ") — aproveitamento " + String(da.aproveitamento).replace(".", ",") + "%"); ca += 4.2; });
if (U.naoCouberam.length) { ca += 3; Y.cor("#b91c1c", true).texto(10, ca, 8.5, "Não couberam na chapa: " + U.naoCouberam.join(", "), { negrito: true, max: 140 }); }
Y.cor("#555555", true).texto(10, _ - 8, 7, "Medidas em mm. Folgas, furação e fitas são valores de partida, editáveis no OrçaPRO. Conferir as medidas na obra antes de cortar.");
return { bytes: Y.bytes(), paginas: Y.paginas.length };
}
function S(U) {
var V = ""; for (var W = 0; W < U.length; W++) V += String.fromCharCode(U[W]);
var X = (V.match(/\/Type \/Page\b(?!s)/g) || []).length, Y = [];
V.replace(/\(((?:\\.|[^\\)])*)\) Tj/g, function (Z, _) { Y.push(_.replace(/\\(.)/g, "$1")); return Z; });
return { ok: /^%PDF-1\.\d/.test(V) && /%%EOF\s*$/.test(V), paginas: X, textos: Y, qrModulos: (V.match(/ re f/g) || []).length };
}
var T = {
CAMPOS: i, ORDEM_PLANILHA: j, PERFIS_CSV: l,
linhas: m, csv: o, planilha: t, cortecloudLinhas: r, planilhaCortecloud: u, fitaCortecloud: p,
entidadesPeca: z, dxfPeca: F, dxfTodas: H, dxfZip: I, lerDxf: J, camadaFuro: w,
Pdf: M, pdfEtiquetas: P, pdfPlano: R, lerPdf: S
};
a.MarcenariaSaida = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
