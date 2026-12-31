/*RA:a4d7917988a13faa0900664eb58ba3df:c6883798cf5a34f1aea0d6464d86b5bd*/
(function (a) {
"use strict";
function b(o) { return Array.isArray(o) ? o : []; }
function c(o) { return o == null ? "" : String(o); }
function d(o) { return (typeof o === "number" && isFinite(o)) ? String(Math.round(o * 1000) / 1000) : "NaN"; }
function e(o) { return c(o).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(o, p) { return Math.sqrt(o * o + p * p); }
var g = {};
g.VERSAO = "arquitetura_interiores v2.13";
g.FONTE = {
padrao: "Verdana", marcador: "Verdana Bold", reserva: "DejaVu Sans", reserva2: "Arial",
css: "Verdana, 'DejaVu Sans', Arial, sans-serif",
caixa: "MAIÚSCULAS em notas, legendas, títulos e OBS.; números de cota como medidos"
};
g.PENAS = {
parede_cortada: 0.3, piso_teto_em_vista: 0.3, bancada_e_batente: 0.3,
marcenaria_em_vista: 0.09, folha_de_esquadria: 0.09, moldura_interna: 0.09, sublinhado_titulo: 0.09,
mobiliario_em_planta: 0.05, linha_de_cota: 0.05, marca_de_cota: 0.05, hachura: 0.05,
leader_de_nota: 0.21, simbolo_luminotecnico: 0.25, moldura_da_folha: 0.3,
barra_marcador_vista: 0.45,
tracejado: { traco: 2.0, espaco: 1.0, pena: 0.05 }
};
g.TRACEJADO = g.PENAS.tracejado.traco + " " + g.PENAS.tracejado.espaco;
g.PENAS_ARQ = {
parede_cortada: { mm: 0.35, cor: [0, 0, 0], poche: [138, 138, 138], hachura: [232, 232, 232] },
vista: { mm: 0.13, cor: [0, 0, 0] },
chamada: { mm: 0.18, cor: [155, 38, 38], traco: "9.6 1.6 0.4 1.6" },
forro: { mm: 0.13, cor: [223, 0, 0], hachura: [248, 248, 248] },
revestimento: { mm: 0.13, cor: [121, 121, 121] }
};
g.hex = function (o) { return "#" + [0, 1, 2].map(function (p) { var q = Math.max(0, Math.min(255, Math.round(+o[p] || 0))).toString(16); return q.length < 2 ? "0" + q : q; }).join(""); };
g.CORES = { construir: "#D61B0A", demolir: "#F5E642", luminotecnico: "#D61B0A", texto_secundario: "#BABABA", vidro_reflexo: "#DBDBDB", preto: "#000" };
g.TEXTOS = {
cota: { "1:50": 3.3, "1:25": 2.48, "1:20": 2.2, "1:10": 2.2, minimo: 2.0 },
nota_de_material: 2.75, legenda: 2.75, obs: 2.15,
titulo_numero: 11.0, titulo_nome: 5.5, titulo_escala: 2.75,
marcador_letra: 4.13, marcador_prancha: 2.75,
legenda_titulo: 3.44
};
g.ALTURA_MAIUSCULA = 0.727;
g.COTA = {
marca_ponto_diametro: 0.64, marca_cruz: 2.0,
texto_acima_da_linha_mm: 1.04, texto_ao_lado_vertical_mm: 1.08,
afastamento_1a_cadeia_mm: 5.0,
entre_cadeias_mm: { "1:50": 5.3, "1:25": 4.4 },
linha_passa_da_ultima_marca_mm: 1.0,
linha_de_chamada: { alem_da_linha_mm: 1.0, do_objeto_mm: 1.0 }
};
g.NOTA_MATERIAL = { seta_recuo_mm: 1.7, seta_meia_abertura_mm: 1.75, baseline_acima_da_linha_mm: 0.8, entrelinha_mm: 3.4 };
g.MARCADOR_VISTA = {
A: { base: 15.0, altura: 7.87, barra: 22.0, barra_da_base: 1.31, letra_baseline: 1.78, prancha_abaixo_da_barra: 2.75 },
B: { base: 10.0, altura: 5.25, barra: [30.0, 36.0], barra_da_base: 1.14, prancha_ao_lado_da_barra: 2.9 }
};
g.TITULO = { folga_numero_nome: 0.95, nome_acima_do_sublinhado: 1.19, escala_abaixo_do_sublinhado: 3.13 };
g.LEGENDAS = {
demolir_construir: { titulo: "QUADRO DE LEGENDAS", linha_titulo: 6.4, linha: 9.0, amostra_w: 6.0, amostra_h: 5.0, amostra_da_borda: 5.0, texto_x: 13.5,
largura: 94.8, obs: "OBS: CHECAR MEDIDAS NO LOCAL", obs_abaixo: 3.4 }
};
g.OBS_PADRAO = [
"OBS.: 1 - A ALTURA DOS INTERRUPTORES SERÁ IGUAL A 1.10m, EXCETO QUANDO MARCADO (NESTE CASO A ALTURA ESTÁ INDICADA EM PLANTA OU NA VISTA);",
"OBS.: 2 - OBSERVAR ATENTAMENTE ALTURA DE TOMADAS EM VISTA;",
"OBS.: 3 - AS MEDIDAS DE COTAS E ALTURAS DOS PONTOS SÃO DADAS DE EIXO A EIXO;",
"OBS.: 4 - SEGUIR MEDIDAS PELAS COTAS EM M, DÚVIDAS LIGAR PARA O RESPONSÁVEL TÉCNICO;"
];
g.CONVENCAO = {
novo: { rotulo: "CONSTRUIR PAREDE", cor: g.CORES.construir, fill: g.CORES.construir, hachura: null, tracejado: null },
demolido: { rotulo: "DEMOLIR", cor: g.CORES.demolir, fill: g.CORES.demolir, hachura: null, tracejado: g.TRACEJADO },
existente: { rotulo: "EXISTENTE A MANTER", cor: "#1a1a1a", fill: "#bdbdbd", hachura: null, tracejado: null }
};
g.formatoNumero = "ponto";
g.numeroCota = function (o) {
if (typeof o !== "number" || !isFinite(o)) return "-";
if (g.visual && /^(cm|mm)$/.test(g.visual.cota.unidade)) return String(Math.round(o * 100) * (g.visual.cota.unidade === "mm" ? 10 : 1));
var p = o < -0.0049, q = Math.abs(Math.round(o * 100) / 100), r = q.toFixed(2);
if (g.cotaCm) return (p ? "-" : "") + String(Math.round(q * 100));
if (g.formatoNumero === "virgula") return (p ? "-" : "") + r.replace(".", ",");
if (q < 1) r = r.replace(/^0/, "");
return (p ? "-" : "") + r;
};
g.escalaTxt = function (o) {
var p = c(o), q = /1\s*[:\/]\s*(\d+)/.exec(p);
if (q) return "1/" + q[1];
if (typeof o === "number" && isFinite(o) && o > 0) return "1/" + Math.round(o);
return p;
};
function h(o, p) {
if (!(o > 0)) o = 50;
if (o <= p[0][0]) return p[0][1];
if (o >= p[p.length - 1][0]) return p[p.length - 1][1];
for (var q = 0; q + 1 < p.length; q++) {
if (o <= p[q + 1][0]) { var r = (o - p[q][0]) / (p[q + 1][0] - p[q][0]); return p[q][1] + r * (p[q + 1][1] - p[q][1]); }
}
return p[p.length - 1][1];
}
g.alturaCota = function (o) {
var p = g.TEXTOS.cota, q = h(o, [[10, p["1:10"]], [20, p["1:20"]], [25, p["1:25"]], [50, p["1:50"]]]);
return Math.max(p.minimo, Math.round(q * 100) / 100);
};
g.entreCadeias = function (o) { var p = g.COTA.entre_cadeias_mm; return Math.round(h(o, [[25, p["1:25"]], [50, p["1:50"]]]) * 100) / 100; };
g.afastamento1 = function () { return g.COTA.afastamento_1a_cadeia_mm; };
var i = [352,394,459,818,636,1076,727,269,454,454,636,818,364,454,364,454,636,636,636,636,636,636,636,636,636,636,454,454,818,818,818,545,
1000,684,686,698,771,632,575,775,751,421,455,693,557,843,748,787,603,787,695,684,616,732,684,989,685,615,685,454,454,454,818,636,
636,601,623,521,623,596,352,623,633,274,344,592,274,973,633,607,623,623,427,521,394,633,592,818,592,592,525,635,454,635,818,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
352,394,636,636,636,636,454,636,636,1000,545,645,818,454,1000,636,542,818,542,542,636,642,636,364,636,542,545,645,1000,1000,1000,545,
684,684,684,684,684,684,984,698,632,632,632,632,421,421,421,421,775,748,787,787,787,787,787,818,787,732,732,732,732,615,605,620,
601,601,601,601,601,601,955,521,596,596,596,596,274,274,274,274,612,633,607,607,607,607,607,818,607,633,633,633,633,592,623,592];
var j = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,
1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,
333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,552,400,549,333,333,333,576,537,278,333,333,365,556,834,834,834,611,
667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,
556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,549,611,556,556,556,556,500,556,500];
var k = 1.02;
g.largTexto = function (o, p) {
var q = g.grafico ? j : i;
o = c(o); var r = 0;
for (var s = 0; s < o.length; s++) {
var t = o.charCodeAt(s), u = t >= 32 && t < 256 ? q[t - 32] : 0;
if (!u) u = (t === 8212 || t === 8230) ? 1000 : ((t === 8211) ? 636 : ((t === 8804 || t === 8805 || t === 8594) ? 818 : 760));
r += u;
}
return r / 1000 * p * k;
};
g.quebrar = function (o, p, q) {
var r = c(o).split(/\s+/), s = [], t = "";
r.forEach(function (u) {
if (!u) return;
var v = t ? t + " " + u : u;
if (t && g.largTexto(v, p) > q) { s.push(t); t = u; } else t = v;
});
if (t) s.push(t);
return s;
};
g.maiusc = function (o) { return c(o).toUpperCase(); };
g.espacado = function (o) { return c(o).split(" ").map(function (p) { return p.split("").join(" "); }).join("   "); };
g.caixaTexto = function (o, p, q, r, s) {
s = s || {};
var t = s.al || "E", u = g.largTexto(c(q), r), v = s.meio ? p + 0.37 * r : p, w = (s.rot || 0) * Math.PI / 180, x = Math.cos(w), y = Math.sin(w);
var z = t === "C" ? -u / 2 : (t === "D" ? -u : 0);
return [[z, -0.76 * r], [z + u, -0.76 * r], [z + u, 0.18 * r], [z, 0.18 * r]].map(function (A) { return [o + A[0] * x - A[1] * y, v + A[0] * y + A[1] * x]; });
};
g.marca = function (o, p, q, r, s) {
if (g.visual && g.visual.cota.marca !== "obliquo") {
var t = g.visual.cota.cor, u = r == null ? 1 : r, v = s == null ? 0 : s, w = ' fill="' + t + '" stroke="none" data-cam="ARQ-COTA-MARCA" data-vs="1" data-marca="1"/>';
if (g.visual.cota.marca === "ponto") o.add('<circle cx="' + d(p) + '" cy="' + d(q) + '" r="0.6"' + w);
else [1, -1].forEach(function (F) { o.add('<polygon points="' + [[0, 0], [2.2, 0.42], [2.2, -0.42]].map(function (G) { return d(p + F * u * G[0] - v * G[1]) + "," + d(q + F * v * G[0] + u * G[1]); }).join(" ") + '"' + w); });
return;
}
if (g.tiqueInclinado) {
var x = r == null ? 1 : r, y = s == null ? 0 : s, z = (x - y) / Math.SQRT2, A = (y + x) / Math.SQRT2, B = 1.0;
o.add('<line x1="' + d(p - z * B) + '" y1="' + d(q - A * B) + '" x2="' + d(p + z * B) + '" y2="' + d(q + A * B) + '"' + o.estilo(g.grafico ? "ARQ-COTA-MARCA" : "MET-COTA") + ' data-marca="1"/>');
return;
}
var C = g.COTA.marca_ponto_diametro / 2, D = g.COTA.marca_cruz / 2, E = o.estilo("MET-COTA");
o.add('<line x1="' + d(p - D) + '" y1="' + d(q) + '" x2="' + d(p + D) + '" y2="' + d(q) + '"' + E + "/>");
o.add('<line x1="' + d(p) + '" y1="' + d(q - D) + '" x2="' + d(p) + '" y2="' + d(q + D) + '"' + E + "/>");
o.add('<circle cx="' + d(p) + '" cy="' + d(q) + '" r="' + d(C) + '" fill="' + g.CORES.preto + '"' + E + ' data-marca="1"/>');
};
g.aplicar = function (o) {
if (o._estiloArq) return o;
o._estiloArq = true; o.escCota = o.escCota || 50;
o.larg = g.largTexto;
o.texto = function (q, r, s, t, u) {
u = u || {}; s = c(s);
if (!s) return 0;
this._ultimoTexto = s;
var v = u.al || "E", w = v === "C" ? "middle" : (v === "D" ? "end" : "start"), x = u.meio ? r + 0.37 * t : r, y = u.rot || 0, z = g.largTexto(s, t) * (g.grafico && u.negrito ? 1.08 : 1);
this.s.push('<text x="' + d(q) + '" y="' + d(x) + '" font-size="' + d(t) + '"' + (w !== "start" ? ' text-anchor="' + w + '"' : "") +
(y ? ' transform="rotate(' + d(y) + " " + d(q) + " " + d(x) + ')"' : "") + (u.cor ? ' fill="' + u.cor + '"' : "") + (u.negrito ? ' font-weight="bold"' : "") + (/\s\s/.test(s) ? ' style="white-space:pre"' : "") + (u.attr || "") + ">" + e(s) + "</text>");
var A = w === "middle" ? -z / 2 : (w === "end" ? -z : 0), B = y * Math.PI / 180, C = Math.cos(B), D = Math.sin(B);
var E = [[A, -0.76 * t], [A + z, -0.76 * t], [A + z, 0.18 * t], [A, 0.18 * t]].map(function (F) { return [q + F[0] * C - F[1] * D, x + F[0] * D + F[1] * C]; });
this.tb.push([Math.min(E[0][0], E[1][0], E[2][0], E[3][0]), Math.min(E[0][1], E[1][1], E[2][1], E[3][1]), Math.max(E[0][0], E[1][0], E[2][0], E[3][0]), Math.max(E[0][1], E[1][1], E[2][1], E[3][1])]);
if (this.caixas && !u.semCaixa) this.caixas.push({ s: s, p: E });
return z;
};
o.tique = function (q, r, s, t) { g.marca(this, q, r, s, t); };
o.pecas = function (q, r, s) {
var t = this, u = { cam: s, texto: function (v, w, x, y, z) { var A = c(z.papel); t.texto(v, w, x, y, { al: z.an === "middle" ? "C" : z.an === "end" ? "D" : "E", cor: z.cor, negrito: z.negrito, attr: ' data-vs="1"' + (/num/.test(A) ? ' data-titulo-numero="1"' : /nome/.test(A) ? ' data-titulo="1"' : "") }); } };
q.forEach(function (v) { var w = g._motorVisual().svgMm([v], r, u); if (w) t.add(w); });
};
if (g.visual) {
var p = o.nivel;
o.nivel = function (q, r, s, t) {
var u = g.visualCorte || g.visual, v = /^([+\-±]?[\d.,]+)\s*(.*)$/.exec(c(s)); if (!u.nivel.ver) return; if (!v) { p.call(this, q, r, s, t); return; }
var w = g._motorVisual().nivel(u, { nome: v[2] ? v[2].charAt(0).toUpperCase() + v[2].substr(1) : "", cota: v[1] }, t < 0 ? "esq" : "dir"); this.pecas(w.pecas, function (x, y) { return [q + x, r + y]; }, "ARQ-SIMBOLO");
};
}
o.cadeia = function (q, r, s, t) {
t = t || {}; if (g.visual && !g.visual.cota.ver) return;
if (q.length < 2) return;
var u = this, v = t.h || g.alturaCota(this.escCota), w = g.COTA, x = q.length - 1;
var y = q[0], z = q[x], A = f(z[0] - y[0], z[1] - y[1]);
if (A < 1e-6) return;
var B = (z[0] - y[0]) / A, C = (z[1] - y[1]) / A, D = C, E = -B;
var F = Math.atan2(C, B) * 180 / Math.PI, G = B, H = C;
if (F > 90.01 || F < -90.01) { F = F > 0 ? F - 180 : F + 180; G = -B; H = -C; }
var I = H, J = -G, K = Math.abs(Math.abs(F) - 90) < 1, L = K ? w.texto_ao_lado_vertical_mm : w.texto_acima_da_linha_mm, M = w.linha_passa_da_ultima_marca_mm;
function N(X) {
var Y = q.map(function (sa) { return [sa[0] + D * X, sa[1] + E * X]; }), Z = 0, _ = M, $ = M, aa = [];
function ba(sa) { return sa < 0 || sa >= x ? 0 : f(Y[sa + 1][0] - Y[sa][0], Y[sa + 1][1] - Y[sa][1]); }
function ca(sa, ta) { var ua = s[sa], va = ba(sa), wa = ua == null || ua === "" ? 0 : g.largTexto(ua, v); return va > 0 && wa + 1.0 <= va && (va - wa) / 2 >= ta + 2.4; }
for (var da = 0; da < x; da++) {
var ea = s[da]; if (ea == null || ea === "") continue;
var fa = Y[da], ga = Y[da + 1], ha = f(ga[0] - fa[0], ga[1] - fa[1]), ia = g.largTexto(ea, v), ja = (fa[0] + ga[0]) / 2, ka = (fa[1] + ga[1]) / 2, la = L;
if (ia + 1.0 > ha) {
if (da === 0 && x > 1) { var ma = ia / 2 + 1.6; ja = fa[0] - B * ma; ka = fa[1] - C * ma; _ = Math.max(_, ia + 2.4); }
else if (da === x - 1 && x > 1) { var na = ia / 2 + 1.6; ja = ga[0] + B * na; ka = ga[1] + C * na; $ = Math.max($, ia + 2.4); }
else if (ca(da + 1, ia)) { ja = ga[0] + B * (ia / 2 + 1.6); ka = ga[1] + C * (ia / 2 + 1.6); Z = 0; }
else if (ca(da - 1, ia)) { ja = fa[0] - B * (ia / 2 + 1.6); ka = fa[1] - C * (ia / 2 + 1.6); Z = 0; }
else if (x > 1) { Z++; la = L + v * (Z % 2 ? 1.25 : 2.5); }
} else Z = 0;
if (t.evitar && t.evitar.length) {
var oa = ia / 2 + 0.9, pa = t.evitar.map(function (sa) { return (sa[0] - ja) * B + (sa[1] - ka) * C; });
var qa = function (sa) { return pa.every(function (ta) { return Math.abs(ta - sa) >= oa; }); };
if (!qa(0)) {
var ra = []; pa.forEach(function (sa) { ra.push(sa - oa, sa + oa); });
ra = ra.filter(qa).sort(function (sa, ta) { return Math.abs(sa) - Math.abs(ta); });
if (ra.length) { ja += B * ra[0]; ka += C * ra[0]; }
}
}
aa.push([ja + I * la, ka + J * la, ea, t.attrs ? t.attrs[da] : "", da]);
}
return { of: X, Q: Y, txs: aa, ext0: _, ext1: $ };
}
var O = N(r);
if (t.offs && t.offs.length) {
var P = [r].concat(t.offs), Q = null;
for (var R = 0; R < P.length && !Q; R++) {
var S = N(P[R]);
if (S.txs.every(function (X) { return u.livreQ(g.caixaTexto(X[0], X[1], X[2], v, { al: "C", rot: F }), 0.3); })) Q = S;
}
if (Q) O = Q;
}
var T = O.Q, U = O.of >= 0 ? 1 : -1, V = this.s.length, W = w.linha_de_chamada;
if (!t.semExt) q.forEach(function (X, Y) {
if (t.desde && t.desde[Y] === false) return;
var Z = t.desde && t.desde[Y] != null ? t.desde[Y] : W.do_objeto_mm;
if (Math.abs(O.of) - Z < 0.6) return;
u.linha(X[0] + D * Z * U, X[1] + E * Z * U, T[Y][0] + D * W.alem_da_linha_mm * U, T[Y][1] + E * W.alem_da_linha_mm * U, "MET-COTA");
});
this.linha(T[0][0] - B * O.ext0, T[0][1] - C * O.ext0, T[x][0] + B * O.ext1, T[x][1] + C * O.ext1, "MET-COTA");
T.forEach(function (X) { u.tique(X[0], X[1], B, C); });
O.txs.forEach(function (X) {
if (t.txDesl != null) { X[0] += B * t.txDesl; X[1] += C * t.txDesl; }
var Y = g.largTexto(X[2], v), Z = Math.min(X[4], x - 1), _ = f(T[Z + 1][0] - T[Z][0], T[Z + 1][1] - T[Z][1]);
if (t.txDesl == null && !u.livreQ(g.caixaTexto(X[0], X[1], X[2], v, { al: "C", rot: F }), 0.2)) {
var $ = Math.max(_, Y) / 2 + Y / 2 + 1.0, aa = [];
for (var ba = 0.5; ba <= $; ba += 0.5) aa.push(ba, -ba);
for (var ca = 0; ca < aa.length; ca++) {
var da = X[0] + B * aa[ca], ea = X[1] + C * aa[ca];
if (u.livreQ(g.caixaTexto(da, ea, X[2], v, { al: "C", rot: F }), 0.2)) { X[0] = da; X[1] = ea; break; }
}
}
u.texto(X[0], X[1], X[2], v, { al: "C", rot: F, attr: (X[3] || "") + (g.visual ? ' data-vs="1"' : ""), cor: u.corCota || g.corCota });
});
this.grupoCota("cadeia", q, O.of, O.txs.map(function (X) { return X[4]; }), V, q.map(function (X, Y) {
if (t.semExt || (t.desde && t.desde[Y] === false)) return "x";
var Z = t.desde && t.desde[Y] != null ? t.desde[Y] : W.do_objeto_mm;
return Math.abs(O.of) - Z < 0.6 ? "x" : d(Z);
}), O.ext0, O.ext1);
return O.of;
};
o.chamada = function (q, r, s, t, u, v) {
v = v || {};
var w = v.dir || (s >= q ? 1 : -1), x = b(u).map(function (z) { return (z && typeof z === "object") ? z : { t: c(z) }; }).filter(function (z) { return !!z.t; });
var y = 0; x.forEach(function (z) { y = Math.max(y, g.largTexto(g.maiusc(z.t), g.TEXTOS.nota_de_material)); });
return g.notaMaterial(this, q, r, q + w * (Math.abs(s - q) + y), x, v);
};
return o;
};
g.titulo = function (o, p, q, r, s, t, u) {
u = u || {};
var v = g.TEXTOS, w = g.TITULO, x = typeof r === "number" ? ("0" + r).slice(-2) : c(r || "01"), y = g.maiusc(s);
var z = q + v.titulo_numero * g.ALTURA_MAIUSCULA + 0.2, A = z - w.escala_abaixo_do_sublinhado, B = g.largTexto(x, v.titulo_numero);
var C = p + B + w.folga_numero_nome, D = g.largTexto(y, v.titulo_nome);
if (o._capturaTitulo && o._titulos) { o._titulos.push({ x: p, y: q, numero: r, nome: s, escala: t }); return (z + 0.9 - q) + 1.0; }
if (g.visual) {
var E = g.escalaTxt(t), F = /^1\//.test(E) ? "ESCALA " + E.replace("/", ":") : g.maiusc(E), G = g._motorVisual().tituloFolha(g.visual, { num: String(x).replace(/^0(?=\d)/, ""), nome: y, esc: F, hNome: 4.6, hEsc: 2.8, larg: function (Q, R) { return g.largTexto(Q, R) * 1.08; } });
o.pecas(G.pecas, function (Q, R) { return [p + Q, q + 0.4 + R]; }, "ARQ-TITULO");
return (z + 0.9 - q) + 1.0;
}
if (g.grafico) {
var H = 4.4, I = q + H + 0.4, J = p + 2 * H + 2.2, K = 4.6, L = g.largTexto(y, K) * 1.08, M = g.escalaTxt(t), N = /^1\//.test(M) ? "ESCALA " + M.replace("/", ":") : g.maiusc(M);
o.circ(p + H, I, H, "ARQ-TITULO"); o.texto(p + H, I, String(x).replace(/^0(?=\d)/, ""), 4.2, { al: "C", meio: true, negrito: true, attr: ' data-titulo-numero="1"' });
o.texto(J, I - 1.0, y, K, { negrito: true, attr: ' data-titulo="1"' });
o.linha(p + 2 * H, I, J + Math.max(L, 34), I, "ARQ-TITULO");
if (N) o.texto(J, I + 3.4, N, 2.8);
return (z + 0.9 - q) + 1.0;
}
o.texto(p, z, x, v.titulo_numero, { attr: ' data-titulo-numero="1"' });
o.texto(C, A - w.nome_acima_do_sublinhado, y, v.titulo_nome, { attr: ' data-titulo="1"' });
o.linha(C, A, C + D, A, "MET-TITULO");
var O = g.escalaTxt(t), P = !/^1\//.test(O);
if (P) { if (c(O)) o.texto(C, z, g.maiusc(O), v.titulo_escala); }
else { o.texto(C, z, "ESCALA", v.titulo_escala); o.texto(C + D, z, g.escalaComEspaco ? O.replace("/", " : ") : O, v.titulo_escala, { al: "D" }); }
return (z + 0.9 - q) + 1.0;
};
g.TITULO_CADERNO = { nome: 3.5, escala: 2.0, entre: 1.6 };
g.tituloEmbaixo = function (o, p, q, r, s) {
var t = g.TITULO_CADERNO, u = g.maiusc(r), v = g.escalaTxt(s), w = /^1\//.test(v), x = w ? "ESCALA " + v.replace("/", " : ") : g.maiusc(v);
o.texto(p, q + t.nome * 0.76, u, t.nome, { attr: ' data-titulo="1"' });
var y = g.largTexto(u, t.nome), z = t.nome * 0.94;
if (x) { o.texto(p, q + z + t.entre + t.escala * 0.76, x, t.escala); y = Math.max(y, g.largTexto(x, t.escala)); z += t.entre + t.escala * 0.94; }
return { w: y, h: z };
};
var l = g.alturaCota;
g.alturaCota = function (o) { return g.cotaCm ? 1.9 : l(o); };
g.grafico = false;
var m = {
PENAS: { parede_cortada: 0.35, piso_teto_em_vista: 0.25, bancada_e_batente: 0.18, marcenaria_em_vista: 0.13, folha_de_esquadria: 0.18, moldura_interna: 0.13, sublinhado_titulo: 0.35,
mobiliario_em_planta: 0.13, linha_de_cota: 0.13, marca_de_cota: 0.35, hachura: 0.09, leader_de_nota: 0.13, simbolo_luminotecnico: 0.18, moldura_da_folha: 0.5 },
PENAS_ARQ: { parede_cortada: { mm: 0.35, cor: [0, 0, 0], poche: [220, 220, 220], hachura: [220, 220, 220] }, vista: { mm: 0.18, cor: [0, 0, 0] }, chamada: { mm: 0.25, cor: [0, 0, 0], traco: "7 1.5 0.5 1.5" },
forro: { mm: 0.18, cor: [74, 79, 85], hachura: [214, 217, 220] }, revestimento: { mm: 0.09, cor: [125, 131, 138] } },
CORES: { luminotecnico: "#111111", texto_secundario: "#6b7178" },
FONTE: { padrao: "Arial", marcador: "Arial Bold", reserva: "Helvetica", reserva2: "sans-serif", css: "Arial, Helvetica, sans-serif" },
COTA: { texto_acima_da_linha_mm: 0.8, texto_ao_lado_vertical_mm: 0.8 }
};
var n = null;
g.ligarGrafico = function (o) {
var p = g.grafico; o = !!o; if (o === p) return p;
if (o) {
n = { formatoNumero: g.formatoNumero, tiqueInclinado: g.tiqueInclinado };
Object.keys(m).forEach(function (q) { n[q] = {}; Object.keys(m[q]).forEach(function (r) { n[q][r] = g[q][r]; g[q][r] = m[q][r]; }); });
g.formatoNumero = "virgula"; g.tiqueInclinado = true;
} else {
Object.keys(m).forEach(function (q) { Object.keys(m[q]).forEach(function (r) { g[q][r] = n[q][r]; }); });
g.formatoNumero = n.formatoNumero; g.tiqueInclinado = n.tiqueInclinado; n = null;
}
g.grafico = o; return p;
};
g.visual = null; g.visualCorte = null;
g._motorVisual = function () { return a.BimVisual || (typeof require === "function" ? require("./bimvisual.js") : null); };
g.ligarVisual = function (o) {
var p = { planta: g.visual, corte: g.visualCorte, cor: g.corCota }, q = o && o.planta && g._motorVisual() ? o.planta : null;
if (!q && !g.visual) return p;
g.visual = q; g.visualCorte = q ? o.corte || q : null; g.corCota = q ? q.cota.cor : o ? o.cor : undefined; return p;
};
g.marcadorVista = function (o, p, q, r, s, t, u, v) {
var w = g.MARCADOR_VISTA, x = g.TEXTOS, y = u === "B" ? "B" : "A", z = w[y], A = (t || 0) * Math.PI / 180, B = Math.cos(A), C = Math.sin(A);
function D(N, O) { return [p + N * B - O * C, q + N * C + O * B]; }
var E = [D(-z.base / 2, 0), D(z.base / 2, 0), D(0, -z.altura)];
o.poli(E, "ARQ-SIMBOLO", true);
var F = z.barra_da_base, G = g.PENAS.barra_marcador_vista, H = y === "A" ? z.barra : (v && v.barra >= z.barra[0] && v.barra <= z.barra[1] ? v.barra : z.barra[0]);
var I = y === "A" ? -H / 2 : -z.base / 2, J = I + H;
o.cheio([D(I, F), D(J, F), D(J, F + G), D(I, F + G)], g.CORES.preto);
var K = D(0, -(y === "A" ? z.letra_baseline : z.altura * 0.2));
o.texto(K[0], K[1], g.maiusc(r), y === "A" ? x.marcador_letra : x.marcador_prancha, { al: "C", rot: t || 0, negrito: true, attr: ' data-marcador="' + e(r) + '"' });
if (s != null && c(s) !== "") {
var L = "PR " + c(s), M = y === "A" ? D(0, F + G + z.prancha_abaixo_da_barra) : D(I + H / 2, F + G + z.prancha_ao_lado_da_barra + x.marcador_prancha * g.ALTURA_MAIUSCULA);
o.texto(M[0], M[1], L, x.marcador_prancha, { al: "C", rot: t || 0 });
}
return { w: Math.max(z.base, H), h: z.altura + F + G + 2.75 + x.marcador_prancha };
};
g.notaMaterial = function (o, p, q, r, s, t) {
t = t || {};
var u = g.NOTA_MATERIAL, v = t.h || g.TEXTOS.nota_de_material, w = b(s).map(function (D) { return (D && typeof D === "object") ? { t: g.maiusc(D.t), cor: D.cor, attr: D.attr } : { t: g.maiusc(D) }; }).filter(function (D) { return !!D.t; });
if (!w.length) return null;
var x = r < p, y = q, z = "ARQ-LIDER";
o.linha(r, y, p, y, z);
var A = x ? 1 : -1;
o.linha(p, q, p - A * u.seta_recuo_mm, q - u.seta_meia_abertura_mm, z);
o.linha(p, q, p - A * u.seta_recuo_mm, q + u.seta_meia_abertura_mm, z);
var B = y - u.baseline_acima_da_linha_mm;
for (var C = w.length - 1; C >= 0; C--) { o.texto(r, B, w[C].t, v, { al: x ? "E" : "D", cor: w[C].cor, attr: w[C].attr }); B -= u.entrelinha_mm; }
return { h: w.length * u.entrelinha_mm };
};
g.quadroLegendas = function (o, p, q, r, s, t) {
t = t || {};
var u = g.LEGENDAS.demolir_construir, v = u.linha_titulo, w = u.linha, x = b(s), y = r || u.largura, z = v + x.length * w, A = g.TEXTOS.legenda;
o.ret(p, q, y, z, "ARQ-QUADRO");
o.texto(p + y / 2, q + v / 2, g.espacado(u.titulo), g.TEXTOS.legenda_titulo, { al: "C", meio: true });
o.linha(p, q + v, p + y, q + v, "ARQ-QUADRO-DIV");
x.forEach(function (C, D) {
var E = q + v + D * w, F = E + (w - u.amostra_h) / 2;
if (D) o.linha(p, E, p + y, E, "ARQ-QUADRO-DIV");
o.add('<rect x="' + d(p + u.amostra_da_borda) + '" y="' + d(F) + '" width="' + d(u.amostra_w) + '" height="' + d(u.amostra_h) + '" fill="' + (C.fill || "#fff") + '"' + o.estilo("ARQ-QUADRO") + (C.tracejado ? ' stroke-dasharray="' + e(C.tracejado) + '"' : "") + "/>");
o.texto(p + u.texto_x, E + w / 2, g.maiusc(C.t), A, { meio: true });
});
var B = q + z + u.obs_abaixo;
o.texto(p + 1.0, B + g.TEXTOS.legenda * 0.76, u.obs, A);
return { w: y, h: z + u.obs_abaixo + A * 0.76 + 0.8 };
};
a.ArqEstilo = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
