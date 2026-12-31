/*RA:48195a95c029a7885d99c4664c065112:a1f3fae28ce5276312861b0f4eb17659*/
(function (a) {
"use strict";
function b(V, W) {
if (!W || !W.pecas) return W;
var X = {};
((V && V.pecas) || []).forEach(function (Z) { if (Z && Z.decisaoRT) X[Z.id] = Z; });
if (!Object.keys(X).length) return W;
var Y = {}; Object.keys(W).forEach(function (Z) { Y[Z] = W[Z]; });
Y.pecas = W.pecas.map(function (Z) {
var _ = X[Z.id]; if (!_) return Z;
var $ = {}; Object.keys(Z).forEach(function (aa) { $[aa] = Z[aa]; });
$.secao_cm = _.secao_cm; $.extensoes_m = _.extensoes_m || Z.extensoes_m; $.volume_m3 = _.volume_m3; $.decisaoRT = _.decisaoRT;
if (_.especie === "tatajuba") { $.especie = "Tatajuba (Bagassa guianensis)"; $.material = "Madeira Tatajuba (Bagassa guianensis) — DEFINIÇÃO RA 12/10/2026"; }
if (_.especie === "itauba") { $.especie = "Itaúba (Mezilaurus itauba)"; $.material = "Madeira Itaúba (Mezilaurus itauba) — DEFINIÇÃO RA 12/10/2026"; }
return $;
});
return Y;
}
function c(V, W) {
if (a[V]) return a[V];
try { return typeof require === "function" ? require("./" + W) : null; } catch (X) { return null; }
}
var d = { versao: "MadManual 1 (12/10/2026)" };
function e(V, W) {
W = W == null ? 2 : W;
var X = (Math.round(V * Math.pow(10, W)) / Math.pow(10, W)).toFixed(W), Y = X.charAt(0) === "-";
if (Y) X = X.slice(1);
var Z = X.split("."), _ = Z[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Y ? "−" : "") + _ + (Z[1] ? "," + Z[1] : "");
}
function f(V) { return String(V == null ? "" : V).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(V) { return (V < 0 ? "−" : "+") + e(Math.abs(V), 2); }
function h(V) { return (V < 0 ? "−" : "+") + e(Math.abs(V), 3); }
function i(V) { return V ? e(V[0], V[0] % 1 ? 1 : 0) + "×" + e(V[1], V[1] % 1 ? 1 : 0) : ""; }
function j(V) { var W = [], X = {}; V.forEach(function (Y) { if (!X[Y]) { X[Y] = 1; W.push(Y); } }); return W; }
function k(V, W) { return V[0] * W[0] + V[1] * W[1] + V[2] * W[2]; }
function l(V, W) { return [V[0] - W[0], V[1] - W[1], V[2] - W[2]]; }
function m(V, W) { return [V[0] + W[0], V[1] + W[1], V[2] + W[2]]; }
function n(V, W) { return [V[0] * W, V[1] * W, V[2] * W]; }
function o(V) { var W = Math.sqrt(k(V, V)); return W > 1e-12 ? n(V, 1 / W) : null; }
function p(V, W) { return [V[1] * W[2] - V[2] * W[1], V[2] * W[0] - V[0] * W[2], V[0] * W[1] - V[1] * W[0]]; }
function q(V) { return (Math.round(V * 10) / 10).toString(); }
var r = {
PILAR_PECA: "#8a4b22", PILAR_BLOQ: "#e4573b", PISO_VIGA: "#d4a528", PISO_BARROTE: "#efd187", PISO_BLOQ_VP: "#e08a3c",
PISO_BLOQ: "#e08a3c", PISO_REQUADRO: "#e08a3c", PISO_TESTEIRA: "#b2601c", PISO_DORMENTE: "#7a4a2a", COB_INF_VIGA: "#1f6fb2",
COB_INF_BLOQ: "#86b9e3", COB_SUP_VIGA: "#7b3fb0", COB_SUP_BLOQ: "#a77fd0", FORRO_BARROTE: "#2e9e5b", WF_MONTANTE: "#b07cc6", WF_GUIA_INF: "#5a3d8a",
WF_GUIA_SUP: "#5a3d8a", WF_BLOQ: "#d9bfe6", WF_JACK: "#9c5bb0", WF_VERGA: "#e2792f", WF_TRAVESSA: "#ec9fb4", WF_CHAPA: "#d9c9a3",
PW: "#c2cbd0", CONCRETO: "#a9cbbb", RIPADO: "#9c6b3c", VIDRO: "#9fd3e8", FERRAGEM: "#3a3f44"
};
var s = ["#4f8a8b", "#c06c84", "#6c5b7b", "#355c7d", "#99b898", "#e8a87c"];
var t = "#dfe3e7";
var u = { itauba: "Itaúba", tatajuba: "Tatajuba", pinus_cca: "Pinus autoclavado (CCA)" };
var v = {
PISO_VIGA: "vp", PISO_BARROTE: "barrotes", PISO_BLOQ_VP: "barrotes", PISO_BLOQ: "barrotes", PISO_TESTEIRA: "barrotes", PISO_REQUADRO: "barrotes",
PISO_DORMENTE: "pw", PILAR_PECA: "pilares", PILAR_BLOQ: "pilares",
WF_MONTANTE: "paineis", WF_GUIA_INF: "paineis", WF_GUIA_SUP: "paineis", WF_BLOQ: "paineis", WF_JACK: "paineis", WF_VERGA: "paineis",
WF_TRAVESSA: "paineis", WF_CHAPA: "paineis", COB_INF_VIGA: "cob1", COB_INF_BLOQ: "cob1", FORRO_BARROTE: "forro", COB_SUP_VIGA: "cob2", COB_SUP_BLOQ: "cob2"
};
var w = ["vp", "barrotes", "pw", "pilares", "paineis", "cob1", "forro", "cob2"];
var x = [[/^FORRO_/, /^FORRO_/], [/^COB_/, /^COB_SUP/], [/^COBINF_/, /^COB_INF/], [/^PILAR$/, /^PILAR_/], [/^GUIA_10x20$/, /^WF_GUIA_SUP$/], [/^VERGA/, /^WF_VERGA$/],
[/^BAR_/, /^PISO_BARROTE$/], [/^VP_/, /^PISO_VIGA$/]];
function y(V) {
if (!V) return null;
var W = /(https?:\/\/[^\s"'<>()]+|www\.[^\s"'<>(),;]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|com\.br|de|team|pl|io)\b[^\s"'<>(),;]*)/i.exec(String(V));
if (!W) return null;
var X = W[1].replace(/[.;,]+$/, "");
return { texto: X, href: /^https?:/i.test(X) ? X : "https://" + X };
}
var z = { agc: "AGC Brasil", sika: "Sika", cebrace: "Cebrace", vivix: "Vivix", dow: "Dow", "3m": "3M", kuraray: "Kuraray", solufix: "Solufix", guardian: "Guardian", engevidros: "Engevidros" };
function A(V, W, X) {
var Y = V && V.produto ? V.produto(W) : null;
if (!Y) return null;
var Z = (V.fonte && V.fonte(Y)) || {};
var _ = Y.fabricante || Z.fabricante || "";
if (/^Compila/i.test(_)) _ = z[String(W).split("-")[0]] || _;
_ = String(_).replace(/\s*\(.*$/, "").replace(/ Produtos para Construção Ltda.*/i, "").replace(/^E\.u\.r\.o\.Tec GmbH/, "Eurotec").trim();
var $ = null;
if (X && X.variante) $ = V.variante(Y, X.variante[0], X.variante[1]);
var aa = ($ && $.codigo) || null, ba = ($ && $.pagina) || Y.pagina || null;
var ca = null;
if (V.precos) {
var da = V.precos(W).filter(function (ha) { return !X || !X.variante || !ha.variante || String(ha.variante).indexOf(String(X.variante[1])) >= 0; })[0];
if (da) ca = { fornecedor: da.fornecedor, numero: da.orcamento, codigo: da.codigo, qtd: da.qtd, unidade: da.unidade };
}
var ea = y(Y.link) || y(Y.link_ficha) || y(Z.site);
var fa = null;
if (Y.instalacao && Y.instalacao.url) fa = y(Y.instalacao.url);
if (!fa && Y.fixacao && Y.fixacao.url) fa = y(Y.fixacao.url);
if (!fa && /manual/i.test(Y.link || "")) fa = y(Y.link);
var ga = null;
(function ha(ia) { if (ga || ia == null) return; if (typeof ia === "string") { if (/youtube\.com|youtu\.be/.test(ia)) ga = y(ia); return; } if (typeof ia === "object") for (var ja in ia) ha(ia[ja]); })(Y);
return { id: W, fabricante: _, nome: (Y.linha && Y.linha.length < 60 ? Y.linha : Y.nome_pt) + ($ && X.rotuloVariante ? " " + X.rotuloVariante : ""),
codigo: aa || (ca && ca.codigo ? ca.fornecedor.split(" ")[0].replace(/^NIBRA$/, "Nibra") + " " + ca.codigo : null), pagina: ba,
catalogo: Z.arquivo || "", link: ea, instalacao: fa && (!ea || fa.href !== ea.href) ? fa : null, video: ga, orcamento: ca, uso: X && X.uso || "" };
}
function B(V) {
var W = V.p0, X = V.p1, Y = V.extensoes_m || [V.comprimento_m || 0.1, 0.05, 0.05];
var Z = o(l(X, W)) || [1, 0, 0], _ = V.dir_largura ? l(V.dir_largura, n(Z, k(Z, V.dir_largura))) : null;
_ = (_ && o(_)) || o(p(Z, [0, 0, 1])) || [0, 1, 0];
var $ = p(Z, _);
return { c: n(m(W, X), 0.5), eixos: [Z, _, $], ext: [Math.max(Y[0], 0.004), Math.max(Y[1], 0.004), Math.max(Y[2], 0.004)] };
}
function C(V, W, X, Y, Z, _) {
return { c: [(V + W) / 2, (X + Y) / 2, (Z + _) / 2], eixos: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
ext: [Math.max(W - V, 0.004), Math.max(Y - X, 0.004), Math.max(_ - Z, 0.004)] };
}
function D(V) {
var W = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
for (var X = 0; X + 2 < V.length; X += 3) for (var Y = 0; Y < 3; Y++) { W[Y] = Math.min(W[Y], V[X + Y]); W[Y + 3] = Math.max(W[Y + 3], V[X + Y]); }
return W;
}
function E(V) {
var W = [];
[-1, 1].forEach(function (X) { [-1, 1].forEach(function (Y) { [-1, 1].forEach(function (Z) {
W.push(m(V.c, m(n(V.eixos[0], X * V.ext[0] / 2), m(n(V.eixos[1], Y * V.ext[1] / 2), n(V.eixos[2], Z * V.ext[2] / 2)))));
}); }); });
return W;
}
function F(V, W, X) {
var Y = false;
for (var Z = 0, _ = X.length - 1; Z < X.length; _ = Z++) {
var $ = X[Z][0], aa = X[Z][1], ba = X[_][0], ca = X[_][1];
if (((aa > W) !== (ca > W)) && (V < (ba - $) * (W - aa) / (ca - aa) + $)) Y = !Y;
}
return Y;
}
function G(V, W) {
var X = V * Math.PI / 180, Y = W * Math.PI / 180;
var Z = [Math.cos(X), Math.sin(X), 0], _ = [-Math.sin(X) * Math.sin(Y), Math.cos(X) * Math.sin(Y), Math.cos(Y)],
$ = [-Math.sin(X) * Math.cos(Y), Math.cos(X) * Math.cos(Y), -Math.sin(Y)];
function aa(ba) { return ba.map(function (ca) { return Math.abs(ca) < 1e-12 ? 0 : Math.round(ca * 1e6) / 1e6; }); }
return { R: aa(Z), U: aa(_), D: aa($), az: V, el: W };
}
function H(V, W, X, Y, Z) {
var _ = 1e9, $ = -1e9, aa = 1e9, ba = -1e9;
W.forEach(function (da) { var ea = k(V.R, da), fa = -k(V.U, da); _ = Math.min(_, ea); $ = Math.max($, ea); aa = Math.min(aa, fa); ba = Math.max(ba, fa); });
var ca = Math.min((X * (1 - Z)) / ($ - _), (Y * (1 - Z)) / (ba - aa));
return { R: V.R, U: V.U, D: V.D, az: V.az, el: V.el, s: Math.round(ca * 1e4) / 1e4, ox: Math.round((X / 2 - ca * (_ + $) / 2) * 100) / 100,
oy: Math.round((Y / 2 - ca * (aa + ba) / 2) * 100) / 100, W: X, H: Y };
}
function I(V) {
return "R" + V.R.join(",") + ";U" + V.U.join(",") + ";D" + V.D.join(",") + ";s" + V.s + ";o" + V.ox + "," + V.oy + ";" + V.W + "x" + V.H;
}
function J(V, W) { return [V.ox + V.s * k(V.R, W), V.oy - V.s * k(V.U, W)]; }
function K(V) { return [parseInt(V.substr(1, 2), 16), parseInt(V.substr(3, 2), 16), parseInt(V.substr(5, 2), 16)]; }
function L(V, W, X) {
var Y = [-0.42, -0.78, 0.46], Z;
if (W[2] > 0.7) Z = 1.0; else if (W[2] < -0.7) Z = 0.62;
else Z = 0.70 + 0.24 * Math.max(0, k(W, Y) / Math.sqrt(k(Y, Y)));
if (X) Z = 0.9 + 0.1 * Z;
var _ = K(V);
return "#" + _.map(function ($) { var aa = Math.max(0, Math.min(255, Math.round($ * Z))); return (aa < 16 ? "0" : "") + aa.toString(16); }).join("");
}
function M(V) { return (V / 10).toString().replace(/^(-?)0\./, "$1."); }
function N(V, W) {
var X = V.map(function (aa) { return [Math.round(aa[0] * 10), Math.round(aa[1] * 10)]; }), Y = "M" + M(X[0][0]) + " " + M(X[0][1]);
for (var Z = 1; Z < X.length; Z++) { var _ = X[Z][0] - X[Z - 1][0], $ = X[Z][1] - X[Z - 1][1]; Y += "l" + M(_) + ($ < 0 ? "" : " ") + M($); }
return Y + (W ? "z" : "");
}
function O(V, W) { return N([V, W], false); }
function P(V, W, X, Y) {
var Z = W.caixa;
X = W.ch || X;
var _ = Z.ext.map(function (ma) { return Math.max(1, Math.ceil(ma / X - 1e-9)); });
var $ = [Z.ext[0] / (2 * _[0]), Z.ext[1] / (2 * _[1]), Z.ext[2] / (2 * _[2])];
var aa = [];
for (var ba = 0; ba < 3; ba++) for (var ca = -1; ca <= 1; ca += 2) {
var da = n(Z.eixos[ba], ca);
if (k(da, V.D) >= -1e-9) continue;
aa.push([ba, ca, da]);
}
if (!aa.length) return;
var ea = !W.semAresta && !W.ghost;
var fa = {};
aa.forEach(function (ma) { fa[ma[0] + "" + ma[1]] = L(W.ghost ? t : W.cor, ma[2], W.ghost); });
for (var ga = 0; ga < _[0]; ga++) for (var ha = 0; ha < _[1]; ha++) for (var ia = 0; ia < _[2]; ia++) {
var ja = [ga, ha, ia];
var ka = Z.c;
for (var la = 0; la < 3; la++) ka = m(ka, n(Z.eixos[la], -Z.ext[la] / 2 + (ja[la] + 0.5) * Z.ext[la] / _[la]));
aa.forEach(function (ma) {
var na = ma[0], oa = ma[1];
if (oa < 0 ? ja[na] !== 0 : ja[na] !== _[na] - 1) return;
var pa = (na + 1) % 3, qa = (na + 2) % 3;
var ra = m(ka, n(Z.eixos[na], oa * $[na]));
var sa = n(Z.eixos[pa], $[pa]), ta = n(Z.eixos[qa], $[qa]);
var ua = [l(l(ra, sa), ta), l(m(ra, sa), ta), m(m(ra, sa), ta), m(l(ra, sa), ta)].map(function (Aa) { return J(V, Aa); });
var va = fa[na + "" + oa], wa;
if (W.transp) wa = '<path class="t" d="' + N(ua, true) + '" color="' + va + '"/>';
else {
var xa = [ja[qa] === 0, ja[pa] === _[pa] - 1, ja[qa] === _[qa] - 1, ja[pa] === 0];
if (ea && xa[0] && xa[1] && xa[2] && xa[3]) wa = '<path class="o" d="' + N(ua, true) + '" color="' + va + '"/>';
else {
wa = '<path d="' + N(ua, true) + '" color="' + va + '"/>';
if (ea) {
var ya = "";
for (var za = 0; za < 4; za++) if (xa[za]) ya += O(ua[za], ua[(za + 1) % 4]);
if (ya) wa += '<path class="e" d="' + ya + '"/>';
}
}
}
Y.push({ z: k(V.D, ra), svg: wa });
});
}
}
function Q(V, W, X, Y) {
var Z = W.laje, _ = Z.contorno, $ = 1e9, aa = -1e9, ba = 1e9, ca = -1e9;
_.forEach(function (va) { $ = Math.min($, va[0]); aa = Math.max(aa, va[0]); ba = Math.min(ba, va[1]); ca = Math.max(ca, va[1]); });
var da = Math.max(1, Math.ceil((aa - $) / X)), ea = Math.max(1, Math.ceil((ca - ba) / X)), fa = (aa - $) / da, ga = (ca - ba) / ea, ha = {};
for (var ia = 0; ia < da; ia++) for (var ja = 0; ja < ea; ja++) if (F($ + (ia + 0.5) * fa, ba + (ja + 0.5) * ga, _)) ha[ia + "," + ja] = 1;
var ka = W.ghost ? t : W.cor;
var la = [[1, 0, [1, 0, 0]], [-1, 0, [-1, 0, 0]], [0, 1, [0, 1, 0]], [0, -1, [0, -1, 0]]];
var ma = L(ka, [0, 0, 1], W.ghost);
Object.keys(ha).forEach(function (va) {
var wa = va.split(",").map(Number), xa = $ + (wa[0] + 0.5) * fa, ya = ba + (wa[1] + 0.5) * ga;
if (V.D[2] < 0) {
var za = [[xa - fa / 2, ya - ga / 2, Z.z1], [xa + fa / 2, ya - ga / 2, Z.z1], [xa + fa / 2, ya + ga / 2, Z.z1], [xa - fa / 2, ya + ga / 2, Z.z1]].map(function (Aa) { return J(V, Aa); });
Y.push({ z: k(V.D, [xa, ya, Z.z1]), svg: '<path d="' + N(za, true) + '" color="' + ma + '"/>' });
}
la.forEach(function (Aa) {
if (ha[(wa[0] + Aa[0]) + "," + (wa[1] + Aa[1])]) return;
if (k(Aa[2], V.D) >= 0) return;
var Ba = xa + Aa[0] * fa / 2, Ca = ya + Aa[1] * ga / 2, Da = Aa[1] ? fa / 2 : 0, Ea = Aa[0] ? ga / 2 : 0;
var Fa = [[Ba - Da, Ca - Ea, Z.z0], [Ba + Da, Ca + Ea, Z.z0], [Ba + Da, Ca + Ea, Z.z1], [Ba - Da, Ca - Ea, Z.z1]].map(function (Ga) { return J(V, Ga); });
Y.push({ z: k(V.D, [Ba, Ca, (Z.z0 + Z.z1) / 2]), svg: '<path d="' + N(Fa, true) + '" color="' + L(ka, Aa[2], W.ghost) + '"/>' });
});
});
if (W.ghost) return;
for (var na = 0; na < _.length; na++) {
var oa = _[na], pa = _[(na + 1) % _.length], qa = Math.sqrt(Math.pow(pa[0] - oa[0], 2) + Math.pow(pa[1] - oa[1], 2)), ra = Math.max(1, Math.ceil(qa / X));
for (var sa = 0; sa < ra; sa++) {
var ta = [oa[0] + (pa[0] - oa[0]) * sa / ra, oa[1] + (pa[1] - oa[1]) * sa / ra, Z.z1], ua = [oa[0] + (pa[0] - oa[0]) * (sa + 1) / ra, oa[1] + (pa[1] - oa[1]) * (sa + 1) / ra, Z.z1];
Y.push({ z: k(V.D, n(m(ta, ua), 0.5)) - X / 2, svg: '<path class="e" d="' + O(J(V, ta), J(V, ua)) + '"/>' });
}
}
}
function R(V, W, X, Y) {
var Z = [];
W.forEach(function ($) { if ($.caixa) P(V, $, Y, Z); else if ($.laje) Q(V, $, Math.min(Y, 0.6), Z); });
Z.sort(function ($, aa) { return aa.z - $.z; });
var _ = '<svg class="v" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + V.W + " " + V.H + '" width="' + V.W + 'mm" height="' + V.H + 'mm" data-camera="' + f(I(V)) + '">';
_ += Z.map(function ($) { return $.svg; }).join("");
(X || []).forEach(function ($) {
var aa = J(V, $.p), ba = 1.6 + 1.9 * $.t.length;
_ += '<rect x="' + q(aa[0] - ba / 2) + '" y="' + q(aa[1] - 2.3) + '" width="' + q(ba) + '" height="4.6" rx="1" fill="#fff" fill-opacity=".9" stroke="#8a969e" stroke-width=".15"/>' +
'<text x="' + q(aa[0]) + '" y="' + q(aa[1] + 1.25) + '" font-size="3.4" font-weight="700" text-anchor="middle" fill="#1d2a33">' + f($.t) + "</text>";
});
return _ + "</svg>";
}
var S = [
"@page { size: 420mm 297mm; margin: 0 }",
"* { box-sizing: border-box }",
"body { margin: 0; font-family: 'Segoe UI', Arial, sans-serif; color: #1d2a33; -webkit-print-color-adjust: exact; print-color-adjust: exact }",
".pg { width: 420mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; break-after: page; background: #fff }",
".mold { position: absolute; left: 18mm; top: 8mm; width: 394mm; height: 281mm; border: .35mm solid #00406A }",
".rod { position: absolute; left: 18mm; top: 269mm; width: 394mm; height: 20mm; border-top: .35mm solid #00406A; display: flex; align-items: stretch }",
".rod > div { border-right: .2mm solid #b8c4cc; padding: 1.6mm 3mm; display: flex; flex-direction: column; justify-content: center }",
".rod .lg { width: 46mm; flex-direction: row; align-items: center; justify-content: flex-start; gap: 2.5mm } .rod .lg img { height: 13mm }",
".rod .lg span { font-size: 7.5pt; font-weight: 700; color: #00406A; line-height: 1.15 }",
".rod .tt { flex: 1 } .rod .obra { font-size: 7.2pt; letter-spacing: .35mm; color: #6F5F48; text-transform: uppercase }",
".rod .tit { font-size: 12pt; font-weight: 700; color: #00406A; margin-top: .6mm }",
".rod .sec { width: 50mm; font-size: 7.5pt; color: #3d4b55 } .rod .sec b { color: #3F7818 }",
".rod .doc { width: 54mm; font-size: 7.2pt; color: #3d4b55; line-height: 1.35 }",
".rod .nf { width: 30mm; align-items: center } .rod .nf img { max-height: 12.5mm; max-width: 25mm } .rod .nf span { font-size: 7pt; color: #3d4b55; text-align: center }",
".rod .np { width: 26mm; border-right: 0; align-items: center; background: #00406A; color: #fff } .rod .np b { font-size: 20pt; line-height: 1 } .rod .np small { font-size: 7pt; opacity: .85 }",
".aba { position: absolute; left: 412.5mm; width: 7.5mm; background: #00406A; color: #fff; writing-mode: vertical-rl; font-size: 7.5pt; font-weight: 700; display: flex; align-items: center; justify-content: center; letter-spacing: .3mm; border-radius: 0 2mm 2mm 0 }",
".cont { position: absolute; left: 24mm; top: 13mm; width: 382mm; height: 252mm }",
"h1 { font-size: 21pt; color: #00406A; margin: 0 0 2mm 0; font-weight: 700; line-height: 1.1 }",
"h1 small { display: block; font-size: 8.5pt; color: #6F5F48; letter-spacing: .6mm; text-transform: uppercase; font-weight: 600; margin-bottom: 1mm }",
"h2 { font-size: 10.5pt; color: #00406A; margin: 2.6mm 0 1.2mm 0; border-bottom: .3mm solid #A89868; padding-bottom: .5mm }",
"p, li { font-size: 9.2pt; line-height: 1.38; margin: 0 0 1.2mm 0 } ul, ol { margin: 0 0 1.4mm 0; padding-left: 5mm }",
"table { border-collapse: collapse; width: 100% }",
"th { background: #00406A; color: #fff; font-size: 7.4pt; font-weight: 600; padding: .9mm 1.3mm; text-align: left; border: .2mm solid #00406A }",
"td { font-size: 7.8pt; padding: .7mm 1.3mm; border: .2mm solid #c9d2d8; vertical-align: top } tr:nth-child(even) td { background: #f3f6f8 }",
"td.n, th.n { text-align: right; white-space: nowrap } .tot td { font-weight: 700; background: #e7edf1 !important }",
".box { border: .3mm solid #A89868; background: #faf7f0; padding: 1.6mm 2.6mm; margin: 1.6mm 0; font-size: 8.4pt; line-height: 1.38 }",
".aten { border-left: 1.2mm solid #c8761a; background: #fdf3e6; padding: 1.4mm 2.6mm; margin: 1.6mm 0; font-size: 8.3pt; line-height: 1.36 }",
".chip { display: inline-block; background: #00406A; color: #fff; font-weight: 700; font-size: 7.6pt; padding: .4mm 1.6mm; border-radius: 1mm; margin: 0 1mm .5mm 0 }",
".etapa-cab { position: absolute; left: 24mm; top: 12mm; width: 382mm; height: 20mm; display: flex; align-items: center; gap: 5mm }",
".etapa-cab .num { width: 20mm; height: 20mm; border-radius: 50%; background: #00406A; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none }",
".etapa-cab .num small { font-size: 6.5pt; letter-spacing: .4mm; line-height: 1 } .etapa-cab .num b { font-size: 19pt; line-height: 1.05 }",
".etapa-cab h1 { margin: 0; font-size: 21pt } .etapa-cab .sub { font-size: 9.4pt; color: #3d4b55; margin-top: .8mm }",
".fig { position: absolute; display: flex; flex-direction: column; align-items: center; justify-content: flex-start }",
".fig .leg { font-size: 8pt; color: #3d4b55; margin-top: .6mm; text-align: center; line-height: 1.3 } .fig .leg b { color: #00406A }",
".fig.borda { border: .25mm solid #d5dde3; border-radius: 1.5mm; padding: 1.2mm; background: #fff }",
".painel { position: absolute; left: 258mm; top: 35mm; width: 148mm; height: 215mm; border-left: .35mm solid #A89868; padding-left: 5mm }",
".painel p, .painel li { font-size: 8.9pt; line-height: 1.36 } .painel td { font-size: 7.5pt } .painel th { font-size: 7.1pt }",
".prod { margin: 0 0 1.2mm 0; font-size: 7.9pt; line-height: 1.32 } .prod b { color: #00406A } .prod a { color: #1f5f8b; text-decoration: none; word-break: break-all } .prod i { color: #3d4b55; font-style: normal }",
".legenda-fixa { position: absolute; left: 24mm; top: 252mm; width: 382mm; height: 15mm; border-top: .25mm solid #A89868; padding-top: 1.3mm; display: flex; flex-wrap: wrap; align-content: flex-start; gap: .7mm 3.4mm }",
".legenda-fixa div { display: flex; align-items: center; gap: 1.3mm; font-size: 6.8pt; color: #3d4b55; white-space: nowrap }",
".legenda-fixa i, .legenda i { display: inline-block; width: 4.6mm; height: 3mm; border: .18mm solid #666; flex: none }",
".legenda { display: flex; flex-wrap: wrap; gap: 1.4mm 4mm } .legenda div { display: flex; align-items: center; gap: 2mm; font-size: 8.6pt; width: 47% } .legenda i { width: 8mm; height: 5mm }",
".capa .faixa { position: absolute; left: 0; top: 0; width: 118mm; height: 297mm; background: linear-gradient(180deg, #00406A 0%, #0b3150 100%) }",
".capa .faixa .l1, .capa .faixa .l2 { position: absolute; left: 18mm; width: 82mm; background: #fff; border-radius: 3mm; padding: 5mm; text-align: center; color: #00406A; font-weight: 700 }",
".capa .faixa .l1 { top: 20mm } .capa .faixa .l1 img { width: 66mm } .capa .faixa .l2 { top: 104mm } .capa .faixa .l2 img { width: 50mm }",
".capa .faixa .rod2 { position: absolute; left: 18mm; bottom: 18mm; width: 86mm; color: #dfe9ef; font-size: 8.2pt; line-height: 1.5 }",
".capa .lin { position: absolute; left: 118mm; top: 0; width: 3mm; height: 297mm; background: #A89868 } .capa .lin2 { position: absolute; left: 122.5mm; top: 0; width: 1mm; height: 297mm; background: #3F7818 }",
".capa .txt { position: absolute; left: 140mm; top: 22mm; width: 262mm } .capa .sup { font-size: 10.5pt; letter-spacing: 1.2mm; color: #6F5F48; text-transform: uppercase; font-weight: 600 }",
".capa .t1 { font-size: 36pt; font-weight: 800; color: #00406A; line-height: 1.04; margin: 4mm 0 3mm 0 } .capa .t2 { font-size: 13.5pt; color: #3d4b55; line-height: 1.3 }",
".capa .hero { position: absolute; left: 134mm; top: 84mm }",
".capa .t3 { position: absolute; left: 140mm; top: 228mm; width: 262mm; font-size: 8.8pt; color: #3d4b55; line-height: 1.5; border-top: .4mm solid #A89868; padding-top: 3mm }",
".capa .rv { position: absolute; left: 140mm; bottom: 12mm; display: flex; gap: 4mm } .capa .rv div { border: .35mm solid #00406A; padding: 1.8mm 4mm; font-size: 8.3pt; color: #00406A } .capa .rv b { display: block; font-size: 12.5pt }",
".capa .sit { margin-top: 2.5mm; font-size: 8.8pt; color: #8a4b0f; font-weight: 600; letter-spacing: .2mm; line-height: 1.45 }",
".sum .s { font-size: 12pt; color: #00406A; font-weight: 700; margin: 4mm 0 1.5mm 0 }",
".sum .i { display: flex; align-items: center; font-size: 11pt; line-height: 1.6 } .sum .i span { flex: 1; border-bottom: .2mm dotted #9aa; margin: 0 2mm 1.4mm 0 } .sum .i b { color: #00406A; min-width: 9mm; text-align: right }",
".nivel { font-family: Consolas, monospace; font-size: 8.4pt; background: #eef3f7; padding: 0 .8mm }",
".check td:first-child { width: 7mm; text-align: center; font-size: 11pt }",
"svg text { font-family: 'Segoe UI', Arial, sans-serif }",
".v { stroke-linejoin: round } .v path { fill: currentColor; stroke: currentColor; stroke-width: .12 } .v path.o { stroke: #2b2b2b; stroke-width: .13 }",
".v path.e { fill: none; stroke: #2b2b2b; stroke-width: .13 } .v path.t { fill-opacity: .42; stroke: #5d8fa6; stroke-width: .08 }"
].join("\n");
function T(V, W, X, Y, Z) {
X = X || [];
var _ = "<table class='" + (Z || "") + "'>";
if (Y) _ += "<colgroup>" + Y.map(function ($) { return "<col style='width:" + $ + "'>"; }).join("") + "</colgroup>";
_ += "<tr>" + V.map(function ($, aa) { return "<th class='" + (X.indexOf(aa) >= 0 ? "n" : "") + "'>" + $ + "</th>"; }).join("") + "</tr>";
W.forEach(function ($) {
var aa = $ && $.tot, ba = aa ? $.cel : $;
_ += "<tr class='" + (aa ? "tot" : "") + "'>" + ba.map(function (ca, da) { return "<td class='" + (X.indexOf(da) >= 0 ? "n" : "") + "'>" + ca + "</td>"; }).join("") + "</tr>";
});
return _ + "</table>";
}
function U(V) { return V.map(function (W) { return '<span class="chip">' + f(W) + "</span>"; }).join(""); }
d.gerar = function (V, W) {
W = W || {};
var X = [];
var Y = b(V, W.fonte || (V && V.fonte));
if (!V || !Y || !Y.pecas) {
return { ok: false, html: "", paginas: [], etapas: [], avisos: ["Manual não gerado: falta a fonte de peças (opcoes.fonte) — o resultado do orquestrador só traz id, grupo, seção e volume das peças."] };
}
var Z = W.catalogo || c("MadCatalogo", "madcatalogo.js");
if (!Z) X.push("Catálogo de produtos (MadCatalogo) ausente: etapas sem produtos.");
var _ = W.obra || {}, $ = W.documento || {}, aa = W.responsavel || {}, ba = W.logos || {}, ca = W.folhas || {};
var da = (V.niveisFonte) || (Y.piso_pw && Y.piso_pw.niveis) || {};
var ea = Y.pecas, fa = Y.grupos || {};
var ga = {}, ha = {};
((V.especies && V.especies.pecas) || []).forEach(function (pc) { ga[pc.id] = pc.para; });
ea.forEach(function (pc) {
var qc = ga[pc.id];
if (!qc) return;
ha[pc.grupo] = ha[pc.grupo] || {};
ha[pc.grupo][qc] = (ha[pc.grupo][qc] || 0) + 1;
});
function ia(pc) {
var qc = ga[pc.id];
if (qc) return u[qc] || qc;
if (pc.grupo === "WF_CHAPA") return "chapa";
if (pc.grupo === "FERRAGEM") return "inox A4";
return pc.especie ? String(pc.especie).split(" (")[0] : "";
}
function ja(pc) {
var qc = ha[pc] || {}, rc = Object.keys(qc).sort(function (sc, tc) { return qc[tc] - qc[sc]; });
return rc.map(function (sc) { return u[sc] || sc; });
}
function ka(pc) { var qc = /^\s*(M\d+)/.exec(pc || ""); return qc ? qc[1] : null; }
var la = {}, ma = {};
ea.forEach(function (pc) {
var qc = ka(pc.etapa_montagem);
if (!qc) return;
var rc = String(pc.etapa_montagem).replace(/^\s*M\d+\s*·\s*/, "");
if (!la[qc] || rc.length > la[qc].length) la[qc] = rc;
ma[pc.grupo] = ma[pc.grupo] || {};
ma[pc.grupo][qc] = (ma[pc.grupo][qc] || 0) + 1;
});
var na = {};
var oa = {};
ea.forEach(function (pc) {
var qc = ka(pc.etapa_montagem);
if (!qc) {
var rc = ma[pc.grupo] || {}, sc = Object.keys(rc).sort(function (tc, uc) { return rc[uc] - rc[tc]; })[0];
qc = sc || "M99";
na[pc.grupo] = (na[pc.grupo] || 0) + 1;
}
oa[pc.id] = qc;
});
Object.keys(na).forEach(function (pc) { X.push(na[pc] + " peça(s) " + pc + " sem etapa_montagem na fonte: entraram na fase da mesma função (" + Object.keys(ma[pc] || {}).join(", ") + ")."); });
var pa = {}, qa = {}, ra = {}, sa = {};
ea.forEach(function (pc) {
if (pc.grupo === "FERRAGEM") return;
var qc = oa[pc.id], rc = v[pc.grupo] || ("fase_" + qc);
pa[pc.id] = rc;
});
var ta = {};
ea.forEach(function (pc) { if (pa[pc.id]) { var qc = oa[pc.id]; ta[qc] = ta[qc] || {}; ta[qc][pa[pc.id]] = (ta[qc][pa[pc.id]] || 0) + 1; } });
ea.forEach(function (pc) {
if (pa[pc.id]) return;
var qc = ta[oa[pc.id]] || {}, rc = Object.keys(qc).sort(function (sc, tc) { return qc[tc] - qc[sc]; })[0];
pa[pc.id] = rc || ("fase_" + oa[pc.id]);
});
ea.forEach(function (pc) {
var qc = pa[pc.id];
(qa[qc] = qa[qc] || []).push(pc);
if (pc.grupo !== "FERRAGEM") {
var rc = oa[pc.id];
ra[qc] = ra[qc] || {};
ra[qc][rc] = (ra[qc][rc] || 0) + 1;
}
});
function ua(pc) { return pc ? parseInt(pc.slice(1), 10) : 999; }
var va = Object.keys(qa).map(function (pc) {
var qc = ra[pc] || {}, rc = Object.keys(qc).sort(function (sc, tc) { return ua(sc) - ua(tc); })[0] || oa[qa[pc][0].id];
return { chave: pc, fase: rc };
}).sort(function (pc, qc) {
return ua(pc.fase) - ua(qc.fase) || ((w.indexOf(pc.chave) + 1 || 99) - (w.indexOf(qc.chave) + 1 || 99)) || (pc.chave < qc.chave ? -1 : 1);
});
va.forEach(function (pc) { (sa[pc.fase] = sa[pc.fase] || []).push(pc.chave); });
var wa = W.cena && W.cena.objetos ? W.cena.objetos : null;
var xa = [], ya = [], za = {}, Aa = {};
if (wa) wa.forEach(function (pc) {
if (pc.tipo !== "malha" || !pc.v) return;
var qc = String(pc.tag || ""), rc = String(pc.nome || "");
var sc = /^20 /.test(qc) && /ripa 3x3/i.test(rc), tc = /^21/.test(qc) && /^Ripado da folha do port/i.test(rc);
if (sc || tc) {
var uc = D(pc.v), vc = Math.max(uc[3] - uc[0], uc[4] - uc[1], uc[5] - uc[2]), wc = (Math.round(vc * 100) / 100).toFixed(2);
xa.push(C(uc[0], uc[3], uc[1], uc[4], uc[2], uc[5]));
if (sc) za[wc] = (za[wc] || 0) + 1; else Aa[wc] = (Aa[wc] || 0) + 1;
} else if (/^24/.test(qc)) {
var xc = D(pc.v);
ya.push(C(xc[0], xc[3], xc[1], xc[4], xc[2], xc[5]));
}
});
function Ba(pc) { return Object.keys(pc).reduce(function (qc, rc) { return qc + pc[rc]; }, 0); }
function Ca(pc) { return Object.keys(pc).reduce(function (qc, rc) { return qc + pc[rc] * parseFloat(rc); }, 0); }
var Da = [];
function Ea(pc) { return ea.some(function (qc) { return pc.test(qc.grupo); }); }
if (Y.concreto && Y.concreto.length) Da.push({ chave: "apoios", fase: null });
var Fa = Object.keys(sa).sort(function (pc, qc) { return ua(pc) - ua(qc); });
var Ga = Fa.filter(function (pc) { return /libera o contravent/i.test(la[pc] || ""); })[0] || null;
if (!Ga && sa && Fa.some(function (pc) { return sa[pc].indexOf("cob1") >= 0; })) Ga = Fa.filter(function (pc) { return sa[pc].indexOf("cob1") >= 0; })[0];
Fa.forEach(function (pc) {
sa[pc].forEach(function (qc) { Da.push({ chave: qc, fase: pc }); });
if (pc === Ga) Da.push({ chave: "travamento", fase: null, depoisDe: pc });
});
if (xa.length) Da.push({ chave: "ripado", fase: null });
var Ha = V.acoes && V.acoes.camadasPiso;
if (Ha && Ha.pacotes) Da.push({ chave: "camadas", fase: null });
if (Ea(/^COB_/)) Da.push({ chave: "cob_camadas", fase: null });
Da.push({ chave: "checagens", fase: null });
var Ia = {};
Da.forEach(function (pc, qc) { pc.n = qc + 1; Ia[pc.chave] = qc + 1; });
var Ja = {};
(V.ligacoes || []).forEach(function (pc) {
if (pc.substituidaPor) return;
(Ja[pc.codigo] = Ja[pc.codigo] || []).push(pc);
});
function Ka(pc) {
var qc = [];
pc.forEach(function (rc) {
(Ja[rc] || []).forEach(function (sc) {
qc.push({ codigo: rc, tipo: sc.tipo || "", descricao: sc.descricao || "", quantidade: sc.quantidade });
});
});
return qc;
}
var La = [];
(V.reprovacoes || []).forEach(function (pc) {
x.forEach(function (qc) { if (qc[0].test(pc.grupo)) La.push({ re: qc[1], r: pc }); });
});
function Ma(pc) { return ea.filter(function (qc) { return pc.indexOf(qc.grupo) >= 0; }); }
function Na(pc) {
var qc = {};
Ma(pc).forEach(function (rc) { if (rc.secao_cm) qc[i(rc.secao_cm)] = (qc[i(rc.secao_cm)] || 0) + (rc.secao_cm[0] * rc.secao_cm[1]); });
return Object.keys(qc).sort(function (rc, sc) { return qc[sc] - qc[rc]; });
}
function Oa(pc) {
var qc = []; Ma(pc).forEach(function (rc) { qc.push(Math.round((rc.p0[2] + rc.p1[2]) / 2 * 1000) / 1000); });
qc.sort(function (rc, sc) { return rc - sc; });
return qc.length ? { min: qc[0], max: qc[qc.length - 1], med: qc[Math.floor(qc.length / 2)] } : null;
}
function Pa(pc) { var qc = []; pc.forEach(function (rc) { qc = qc.concat(ja(rc)); }); qc = j(qc); return qc.length ? qc.join(" / ") : ""; }
var Qa = j(Ma(["PILAR_PECA"]).map(function (pc) { return pc.pilar; })).length;
var Ra = j(ea.filter(function (pc) { return /^WF_/.test(pc.grupo) && pc.painel; }).map(function (pc) { return pc.painel; })).length;
var Sa = V.paredesPremissas || {}, Ta = (Sa.catalogo && Sa.catalogo.produto) || null;
var Ua = (Y.piso_pw && Y.piso_pw.paineis) || [], Va = Ua.reduce(function (pc, qc) { return pc + (qc.area_m2 || 0); }, 0);
var Wa = V.painelWall && V.painelWall.produto;
function Xa(pc) {
var qc = [];
pc.forEach(function (rc) {
var sc = A(Z, rc.id, rc);
if (sc) qc.push(sc); else X.push("Produto " + rc.id + " não está no catálogo: não citado.");
});
return qc;
}
function Ya(pc, qc) {
var rc = Z && Z.produto && Z.produto(pc), sc = rc;
if (!rc) return null;
qc.split(".").forEach(function (tc) { sc = sc == null ? null : sc[tc]; });
return sc == null ? null : sc;
}
var Za = (function () {
var pc = Ya("nibra-evoply", "tabelas_resistencia"), qc = Sa.tChapa || 12;
if (!pc || !pc[0]) return null;
var rc = pc[0].linhas.filter(function (sc) { return sc[0] === qc; })[0];
return rc ? { cm: rc[1], esp: qc, pagina: pc[0].pagina } : null;
})();
var _a = Ya("eurovent-home", "dados_tecnicos.resistencia_uv"), $a = Ya("eurovent-topband", "dados_tecnicos.temperatura_minima_aplicacao_C");
var ab = Ya("eternit-painel-wall-40", "instalacao.tratamento_antes_da_instalacao"), bb = Ya("eternit-painel-wall-40", "instalacao.corte");
var cb = (Ya("decorlit-painel-wall-40", "instalacao.regras") || []).filter(function (pc) { return /junta de movimenta/i.test(pc); })[0];
var db = (Ya("eternit-painel-wall-40", "contrapiso_e_revestimento.regras") || []).filter(function (pc) { return /ACIII/.test(pc) && /3 mm/.test(pc); })[0];
var eb = Ya("decorlit-painel-wall-40", "contrapiso_e_revestimento.contrapiso");
function fb(pc, qc) { var rc = qc.exec(pc || ""); return rc ? rc[1] : null; }
var gb = fb(cb, /junta de movimenta\S* de (\d+) ?mm/i), hb = fb(cb, /junta de (\d+) ?mm com/i);
var ib = fb(eb, /m[ií]nima de (\d+) ?mm/i);
function jb(pc, qc) { return { grupos: pc, nome: qc }; }
var kb = {
apoios: function () {
var pc = (Y.concreto || []).length, qc = String(da.fixacao || ""), rc = qc.indexOf(":") > 0 ? qc.split(":").slice(1).join(":").trim() : "";
return { titulo: "Conferir e preparar os apoios no concreto", sub: "Pilaretes da fundação · chumbadores · graute, sela inox e EPDM",
ligs: ["L09", "L01"], linhas: [], prod: [], cor: [], conc: true,
leg: "<b>" + pc + " pilaretes</b> da fundação (topo do concreto " + g(da.topo_concreto) + ") — o apoio de toda a madeira",
passos: [
"Conferir com topografia a locação e o topo dos " + pc + " pilaretes (" + g(da.topo_concreto) + "); desvio fora da tolerância da fundação: avisar o responsável técnico antes de montar.",
"Furar e colar os chumbadores das vigas do piso (L09) e do pé dos pilares (L01) nas posições das pranchas, com o adesivo epóxi estrutural do projeto; esperar a cura do fabricante antes de carregar.",
rc ? "Topo de cada apoio: " + rc + " — a madeira nunca encosta no concreto." : "Topo de cada apoio com graute, sela inox e EPDM: a madeira nunca encosta no concreto."
] };
},
vp: function () {
var pc = ["PISO_VIGA"], qc = Ma(pc);
return { titulo: "Vigas principais do piso (VP) sobre os pilaretes", sub: qc.length + " vigas " + Na(pc).join(" e ") + " de " + Pa(pc) + ", apoiadas nas selas inox",
ligs: ["L09", "L14"], linhas: [jb(pc, "Viga principal do piso")], prod: [],
leg: "<b>" + qc.length + " vigas principais do piso</b> apoiadas nos pilaretes",
passos: [
"Apoiar cada VP, já furada pela ficha, sobre a sela inox dos chumbadores; porca e arruela larga no topo da madeira (L09).",
"Nivelar todas as VP antes de qualquer barrote: topo em " + g(da.topo_VP) + ".",
"Viga que chega na lateral de outra VP: cantoneiras inox com tirefonds (L14).",
"Conferir a marca de cada viga com a planta do vigamento antes de apertar."
] };
},
barrotes: function () {
var pc = ["PISO_BARROTE", "PISO_BLOQ_VP", "PISO_BLOQ", "PISO_TESTEIRA", "PISO_REQUADRO"];
return { titulo: "Barrotes, testeiras, bloqueios e requadros do piso", sub: "Barrotes " + Na(["PISO_BARROTE"]).join(" e ") + " de " + Pa(["PISO_BARROTE"]) + " cruzando sobre as VP; testeiras, bloqueios e requadros dos alçapões",
ligs: ["L10", "L15", "L12", "L13"], linhas: [jb(["PISO_BARROTE"], "Barrote do piso"), jb(["PISO_BLOQ_VP", "PISO_BLOQ"], "Bloqueio sobre a VP / entre barrotes"),
jb(["PISO_TESTEIRA"], "Testeira (borda livre)"), jb(["PISO_REQUADRO"], "Requadro de alçapão")],
prod: [{ id: "eurotec-paneltwistec-a4-escareada", variante: ["codigo", "901478"], rotuloVariante: "6×120", uso: "mesma bitola e aço inox A4 do parafuso 6×120 das ligações L12 e L13" }],
leg: "<b>Barrotes</b> cruzando sobre as VP (já montadas, em cinza); <b>testeiras, bloqueios e requadros</b> em laranja",
passos: [
"Barrotes cruzando sobre as VP no espaçamento das pranchas, com tirefond inclinado em cada cruzamento, em lados alternados (L10).",
"Barrote da fila que chega no pilar composto: cantoneiras inox com tirefonds (L15).",
"Testeiras nas pontas livres (L12), bloqueios entre barrotes sob as paredes (L13) e requadros dos alçapões nas posições da planta.",
"Topo dos barrotes em " + g(da.topo_barrote) + ": é o plano de apoio do Painel Wall — conferir com nível antes da etapa " + (Ia.pw || "seguinte") + "."
] };
},
pw: function () {
return { titulo: "Painel Wall 40 e dormentes das paredes", sub: (Wa || "Painel Wall 40 mm") + " sobre os barrotes e dormentes " + Na(["PISO_DORMENTE"]).join(" e ") + " de " + Pa(["PISO_DORMENTE"]) + " sob as paredes",
ligs: ["L11"], linhas: [{ pw: true }, jb(["PISO_DORMENTE"], "Dormente sob parede")], pwCor: true,
prod: [{ id: "eternit-painel-wall-40", uso: "painel do piso seco (orçamento recebido)" }, { id: "decorlit-painel-wall-40", uso: "manual de instalação com juntas e contrapiso (referência do mesmo produto)" }],
leg: "<b>" + Ua.length + " recortes de Painel Wall</b> (" + e(Va, 1) + " m²) fechando o piso; <b>dormentes</b> marcando as paredes de wood frame",
passos: [
"Antes de assentar: " + (ab ? ab.replace(/^tratar/, "tratar").replace(/\s*\(ficha.*$/, "") + " (Eternit, ficha p. 4)" : "impermeabilizante acrílico em todas as faces e bordas") +
(bb ? "; corte só com disco de Widea e, na borda cortada, selante hidrofugante e cupinicida em 2 demãos." : "."),
"Assentar perpendicular aos barrotes, emendas sobre apoio e sem balanço; junta de " + (gb || "3") + " mm entre painéis e de " + (hb || "10") + " mm junto a paredes e pilares (Decorlit, manual p. 14).",
"Parafusar no barrote com a cabeça embutida e nivelada com massa, e silicone ou mastique sobre cada apoio (L11).",
"Dormentes sobre o painel no traçado das paredes (topo no piso acabado " + g(da.piso_acabado || 0) + "): recebem a guia dos painéis de wood frame e a barra passante (L06, etapa " + (Ia.paineis || "dos painéis") + ")."
],
atencao: V.painelWall && !V.painelWall.impedeUso && V.painelWall.criterio === "desempenho"
? "receber o painel só com a ficha ou declaração do fabricante de carga admissível (de serviço) de no mínimo " + (V.painelWall.requisitos || []).map(function (pc) { return e(pc.cargaServicoMin_kN_m2, 2) + " kN/m² com apoios a " + e(pc.vao_m, 2) + " m (" + pc.zona + ")"; }).join("; ") + " — qualquer fabricante que declare essa capacidade serve."
: V.painelWall && V.painelWall.impedeUso ? "a carga do piso passa do valor publicado na ficha do Painel Wall (" + e(V.painelWall.ficha.carga_kN_m2, 2) + " kN/m², apoios a " + e(V.painelWall.ficha.vaoMax_m, 2) + " m): o piso só recebe carga de uso depois da confirmação do fabricante para o vão de " + e(V.painelWall.vaoApoios_m, 3) + " m." : null };
},
pilares: function () {
var pc = ["PILAR_PECA", "PILAR_BLOQ"], qc = Ma(["PILAR_PECA"]), rc = qc.length ? Math.max.apply(null, qc.map(function (sc) { return Math.max(sc.p0[2], sc.p1[2]); })) : null;
return { titulo: "Pilares compostos 4×(" + (Na(["PILAR_PECA"])[0] || "") + ")", sub: Qa + " pilares de 4 peças " + Na(["PILAR_PECA"]).join(" e ") + " de " + Pa(["PILAR_PECA"]) + ", pré-montados com os bloqueadores em cruz",
ligs: ["L02", "L01"], linhas: [jb(["PILAR_PECA"], "Peça do pilar composto"), jb(["PILAR_BLOQ"], "Bloqueador em cruz")], prod: [],
leg: "<b>Pilares compostos</b> do pé (" + g(da.topo_pilarete) + ")" + (rc != null ? " ao topo (" + g(rc) + ")" : "") + ", com os bloqueadores em cruz (vermelho)",
passos: [
"Pré-montar cada pilar no chão: as 4 peças e os bloqueadores em cruz, furados pela ficha, com as barras do L02.",
"Levantar o pilar e assentar o pé sobre o pilarete, ao lado da VP; fixar o pé com o L01.",
"Aprumar (desvio de no máximo 1/500 da altura) e escorar: o escoramento só sai na etapa " + (Ia.travamento || "de travamento") + ".",
"Nenhum bloqueador pode ser suprimido ou furado fora do gabarito: o pilar só trabalha como conjunto com todos eles."
] };
},
paineis: function () {
var pc = ["WF_MONTANTE", "WF_JACK"];
return { titulo: "Fechamentos — painéis de wood frame", sub: Ra + " painéis de " + Pa(["WF_MONTANTE"]) + (Ta ? " com " + Ta : "") + " — montados deitados sobre o piso e erguidos",
ligs: ["L05", "L06", "L07"], linhas: [jb(["WF_MONTANTE", "WF_JACK"], "Montante / jack"), jb(["WF_GUIA_INF", "WF_GUIA_SUP"], "Guia inferior / superior"),
jb(["WF_BLOQ", "WF_VERGA"], "Bloqueador / verga"), jb(["WF_TRAVESSA"], "Travessa de marcenaria"), jb(["WF_CHAPA"], "Chapa de fechamento"), jb(["FERRAGEM"], "Ferragem modelada (hold-downs)")],
prod: [{ id: "nibra-wf-estrutura-pinus", uso: "montantes, guias e bloqueadores de Pinus autoclavado" }, { id: "nibra-evoply", variante: ["espessura_mm", Sa.tChapa || 12], rotuloVariante: (Sa.tChapa || 12) + " mm", uso: "chapa das paredes adotada no cálculo" },
{ id: "nibra-prego-liso", variante: ["bitola_x_comprimento", "15 x 18"], rotuloVariante: "15×18", uso: "bitola do prego da L07" }],
leg: "<b>Painéis de wood frame</b> — montantes, guias, bloqueadores, vergas e travessas; chapas por fora",
passos: [
"Montar cada painel deitado sobre o piso: montantes, guias, bloqueadores, jacks e vergas" + (Za ? ", com montantes a no máximo " + Za.cm + " cm (limite do Evoply " + Za.esp + " mm em paredes, Nibra p. " + Za.pagina + ")" : "") + ".",
"Pregar as chapas (L07), começando pelo perímetro de cada chapa.",
"Erguer, aprumar e fixar nos pilares e nos painéis vizinhos; guia inferior sobre o dormente, com as barras passantes (L06).",
"Hold-downs nas pontas dos painéis (L05): chapas no montante, barra até a viga do piso, placa e porca por baixo.",
"Travessas ficam onde a marcenaria pendura peso: nada pendurado só na chapa."
],
atencao: Ta && ea.some(function (qc) { return qc.grupo === "WF_CHAPA" && !/evoply/i.test(qc.nome + " " + qc.material); }) ?
"a fonte de peças descreve as chapas como " + f(j(ea.filter(function (qc) { return qc.grupo === "WF_CHAPA"; }).map(function (qc) { return String(qc.nome).split(" — ")[0].replace(/\s*\(.*$/, ""); })).join(" / ")) + "; o cálculo das paredes adotou " + f(Ta) + " (orçamento recebido) — comprar e pregar a chapa do cálculo." : null };
},
cob1: function () {
var pc = ["COB_INF_VIGA", "COB_INF_BLOQ"], qc = Oa(pc);
return { titulo: "Cobertura 1 (inferior" + (qc ? ", eixo " + h(qc.med) : "") + ")", sub: "Vigas " + Na(pc).join(" e ") + " de " + Pa(pc) + " no vão dos pilares e bloqueadores entre elas",
ligs: ["L03", "L04", "L08"], linhas: [jb(["COB_INF_VIGA"], "Viga da cobertura 1"), jb(["COB_INF_BLOQ"], "Bloqueador da cobertura 1")], prod: [],
leg: "<b>Cobertura 1</b> — grelha de vigas (azul) com bloqueadores (azul claro) nos vãos",
passos: [
"Vigas entram entre as peças do pilar composto; furar pelo gabarito e passar as barras do L03, com porca e arruela larga dos dois lados.",
"Bloqueadores entre as vigas: tirefonds pela lateral da viga; com bloqueador dos dois lados, furação desencontrada (L04).",
"Longarina que chega de topo em outra viga: cantoneiras inox com tirefonds (L08).",
"Eixo das vigas em " + (qc ? h(qc.med) : "nível das pranchas") + ", horizontal. Trabalho em altura conforme NR-35 e içamento conforme NR-18."
] };
},
travamento: function () {
return { titulo: "Travamento definitivo e retirada do escoramento", sub: "Sem peça nova: conferir o que trava a estrutura e só então tirar o escoramento provisório",
ligs: ["L02", "L03", "L05", "L01"], linhas: [], prod: [], destaque: ["PILAR_PECA", "PILAR_BLOQ", "COB_INF_VIGA", "COB_INF_BLOQ", "WF_CHAPA"],
leg: "<b>O que trava</b> — pilares compostos com bloqueadores, vigas da cobertura 1 e chapas dos painéis; o resto em cinza",
passos: [
"Cobertura 1 completa: todas as vigas e bloqueadores aparafusados (L03, L04, L08).",
"Todos os bloqueadores em cruz com as barras do L02 e o pé de cada pilar fixado (L01).",
"Prumo dos pilares até 1/500 da altura; painéis fixados nos pilares; hold-downs (L05) e barras da guia (L06) apertados.",
"Fotografar cada ligação com a ferragem visível antes de fechar; só então retirar o escoramento provisório."
] };
},
forro: function () {
var pc = ["FORRO_BARROTE"], qc = Ma(pc), rc = Oa(pc);
var sc = qc.length ? qc[0].extensoes_m[1] : 0;
return { titulo: "Coberturas internas — barrotes do forro", sub: qc.length + " barrotes " + Na(pc).join(" e ") + " de " + Pa(pc) + " sobre as guias superiores dos blocos" + (rc ? ", eixo a " + h(rc.med) : ""),
ligs: [], linhas: [jb(pc, "Barrote do forro")], prod: [{ id: "nibra-wf-estrutura-pinus", variante: null, uso: "barrote de Pinus autoclavado (seção 5×15 da linha Wood Framing)" }],
leg: "<b>Coberturas internas</b> — barrotes do forro (verde) dos blocos fechados, entre as paredes",
passos: [
"Apoiar os barrotes sobre as guias superiores dos painéis, nas posições da planta, com o topo em " + (rc ? h(rc.med + sc / 2) : "nível das pranchas") + ".",
"Barrotes cortados nas faces internas das paredes: não passam por cima das paredes nem saem do bloco.",
"O vidro plano dos blocos e o forro ripado entram na etapa " + (Ia.cob_camadas || "das camadas da cobertura") + "."
] };
},
cob2: function () {
var pc = ["COB_SUP_VIGA", "COB_SUP_BLOQ"], qc = Oa(["COB_SUP_VIGA"]);
return { titulo: "Cobertura 2 (superior" + (qc ? ", " + g(qc.min) + " a " + g(qc.max) : "") + ")", sub: "Vigas " + Na(pc).join(" e ") + " de " + Pa(pc) + " com caimento para o fundo, no vão dos pilares e sobre a cobertura 1",
ligs: ["L03", "L08"], linhas: [jb(["COB_SUP_VIGA"], "Viga da cobertura 2"), jb(["COB_SUP_BLOQ"], "Bloqueador da cobertura 2")], prod: [],
leg: "<b>Cobertura 2</b> — vigas (roxo) longitudinais e transversais nos eixos dos pilares",
passos: [
"Última etapa da madeira: só depois da cobertura 1 e dos barrotes do forro.",
"Vigas transversais no vão do pilar com as barras do L03; longitudinais apoiadas nas transversais com cantoneiras inox (L08).",
"Conferir o caimento com nível a laser antes de aparafusar: eixos das vigas entre " + (qc ? h(qc.min) + " e " + h(qc.max) : "os níveis das pranchas") + "; o caimento já está nos níveis e nos comprimentos das peças.",
"Topo dos pilares cortado no nível da cobertura 2: nenhuma peça solta acima das vigas; furos e cortes da obra com preservativo (2 demãos)."
] };
},
ripado: function () {
var pc = Ba(za), qc = Ba(Aa);
var rc = Object.keys(za).sort(function (vc, wc) { return parseFloat(wc) - parseFloat(vc); }).slice(0, 4).map(function (vc) { return za[vc] + " × " + e(parseFloat(vc), 2) + " m"; }).join(" · ");
var sc = c("MadEspecie", "madespecie.js"), tc = sc && sc.QUIOSQUE ? sc.regraDe({ grupo: "RIPADO" }, W.especies || sc.QUIOSQUE) : null;
var uc = tc ? u[tc.especie] || tc.especie : "Itaúba";
return { titulo: "Fechamento lateral — membrana e ripado de fachada", sub: "Membrana corta-vento sobre as chapas e ripas verticais 3×3 de " + uc + " — " + pc + " ripas nas paredes" + (qc ? " e " + qc + " nos portões" : "") + " (arquitetura)",
ligs: [], linhas: [{ ripado: true }], prod: [{ id: "eurovent-home", uso: "membrana corta-vento sobre a chapa externa (orçamento recebido)" }, { id: "eurovent-topband", uso: "emendas e reparos da membrana (base de polipropileno)" },
{ id: "eurovent-unisan", uso: "tubos e passagens que atravessam a membrana" }], ripado: true,
leg: "<b>Ripado de fachada</b> (castanho) por fora dos painéis de wood frame; a estrutura já montada em cinza",
passos: [
"Só depois dos painéis aprumados, com hold-downs e barras da guia apertados e as chapas pregadas (etapa " + (Ia.paineis || "dos painéis") + ").",
"Membrana Eurovent HOME por fora de toda a chapa externa, do piso acabado ao topo das paredes; emendas e reparos com a fita TOPBAND" + ($a != null ? " (aplicar a partir de " + $a + " °C)" : "") + " e passagens de tubo com a UNISAN.",
_a ? "Cobrir a membrana com o ripado em até " + String(_a).replace(/\s*\(.*$/, "") + ": é o limite de exposição ao sol da ficha (Eurovent HOME, p. 2)." : "Cobrir a membrana com o ripado logo depois de instalada.",
"Ripas 3×3 na vertical, nas posições da arquitetura" + (rc ? ": " + rc + (Object.keys(za).length > 4 ? " e outras" : "") : "") + " — " + e(Ca(za), 0) + " m nas paredes.",
"Cortes e furos da obra com preservativo (2 demãos), como toda madeira desta obra."
] };
},
camadas: function () {
var pc = da.topo_painel != null ? Math.round(Math.abs(da.topo_painel - (da.piso_acabado || 0)) * 100) : null;
return { titulo: "Camadas do piso e impermeabilização", sub: (pc != null ? pc + " cm do topo do Painel Wall ao piso acabado" : "Do Painel Wall ao piso acabado") + ": manta, contrapiso armado e revestimento, por zona",
ligs: [], linhas: [], camadas: true, pwCor: true, figBaixa: true,
prod: [{ id: "eternit-painel-wall-40", uso: "regras de contrapiso e revestimento sobre o painel (catálogo p. 28)" }, { id: "decorlit-painel-wall-40", uso: "contrapiso sobre o painel (manual p. 16)" }],
leg: "<b>Piso seco pronto para as camadas</b> — Painel Wall impermeabilizado, dormentes das paredes por cima",
passos: [
"Painel Wall já impermeabilizado na etapa " + (Ia.pw || "do piso") + ": conferir as bordas cortadas seladas e os parafusos embutidos.",
"1ª barreira: manta asfáltica com primer sobre todo o painel, subindo nas paredes e com pingadeira nas bordas externas (pacotes ao lado).",
"Contrapiso armado flutuante, com caimento para os ralos nas áreas molhadas" + (ib ? " e no mínimo " + ib + " mm (Decorlit, manual p. 16)" : "") + "; contrapiso e piso afastados no mínimo 3 mm de paredes e pilares (Eternit, catálogo p. 28).",
"Áreas molhadas: 2ª barreira de manta líquida ligada ao ralo, antes do revestimento.",
"Revestimento de cada zona com argamassa colante AC-III e rejunte flexível" + (db ? " (Eternit, catálogo p. 28)" : "") + "."
] };
},
cob_camadas: function () {
return { titulo: "Camadas da cobertura (arquitetura)", sub: "O que vai sobre a madeira das coberturas: ripado e vidro laminado nos dois níveis",
ligs: [], linhas: [], vidro: true, destaque: ["COB_INF_VIGA", "COB_INF_BLOQ", "COB_SUP_VIGA", "COB_SUP_BLOQ", "FORRO_BARROTE"], figBaixa: true, cobPilha: true,
prod: [{ id: "cebrace-laminado", uso: "vidro laminado de segurança (NBR 7199 para coberturas)" }, { id: "vivix-lamina", uso: "vidro laminado de segurança — alternativa" },
{ id: "agc-stratobel", uso: "vidro laminado de segurança — alternativa" }, { id: "sika-sikasil-ws-305-eu", uso: "selante de vedação do vidro" }],
leg: "<b>Madeira completa</b> — as duas coberturas e o forro com o vidro laminado dos dois níveis (azul)",
passos: [
"Cobertura alta: sobre as vigas da cobertura 2, ripado 3×3 de Itaúba e vidro laminado de segurança (NBR 7199), com caimento para o fundo.",
"Blocos fechados: vidro laminado plano rente ao topo das paredes, sobre os barrotes do forro, com o forro ripado por baixo.",
"Vidro laminado nos dois níveis, na espessura que o vidraceiro definir pelo vão entre apoios; junta do vidro com a madeira em silicone neutro de vedação.",
"A equipe da madeira garante: caimento da cobertura 2, topo das paredes reto e nenhuma peça solta acima das vigas."
] };
},
checagens: function () {
return { titulo: "Checagens finais", sub: "Antes de liberar a estrutura para as camadas, instalações e acabamentos",
ligs: ["L01", "L02", "L03", "L05", "L06", "L08", "L09", "L10"], linhas: [], prod: [], tudo: true, checklist: true,
leg: "<b>Estrutura de madeira completa</b> — " + ea.filter(function (pc) { return pc.grupo !== "FERRAGEM"; }).length + " peças de madeira e chapa",
passos: [
"Pilares: prumo até 1/500 da altura; todos os bloqueadores em cruz com as barras do L02; pé de cada pilar fixado (L01).",
"Piso: VP niveladas (topo " + g(da.topo_VP) + "); cada cruzamento barrote × VP com tirefond (L10); Painel Wall sem balanço, parafusos embutidos e bordas seladas.",
"Painéis e coberturas: barras da guia (L06) e hold-downs (L05) completos; barras do L03 com porca e arruela dos dois lados; cantoneiras do L08; caimento da cobertura 2.",
"Ferragens e madeira: tudo em inox A4; nenhuma peça substituída, emendada ou furada fora da ficha; cortes e furos da obra com preservativo.",
"Registro: foto de cada ligação antes de fechar, identificada por marca e etapa deste manual; divergência comunicada ao responsável técnico por escrito."
] };
}
};
function lb(pc) {
var qc = qa[pc] || [], rc = j(qc.map(function (tc) { return tc.grupo; }));
var sc = pc.replace(/^fase_/, "");
return { titulo: la[sc] || ("Fase " + sc), sub: "Peças da fase " + sc + " da fonte", ligs: [], linhas: rc.map(function (tc) { return jb([tc], (fa[tc] && fa[tc].descricao) || tc); }), prod: [],
leg: "<b>" + f(la[sc] || sc) + "</b>",
passos: ["Conferir a marca de cada peça com a ficha de corte antes de montar.", "Montar as peças nas posições das pranchas, na ordem da fonte.", "Fixar cada peça com a ligação indicada nas pranchas antes de passar à etapa seguinte."] };
}
var mb = {};
Da.forEach(function (pc) { mb[pc.chave] = pc.n; });
var nb = ea.filter(function (pc) { return pc.grupo !== "FERRAGEM" && pc.p0 && pc.p1; }).map(function (pc) {
return { caixa: B(pc), grupo: pc.grupo, etapa: mb[pa[pc.id]] || 0, id: pc.id };
});
var ob = (Y.concreto || []).map(function (pc) {
var qc = pc.pt || pc;
return { caixa: C(qc.xt - qc.dx_t / 2, qc.xt + qc.dx_t / 2, qc.yt - qc.dy_t / 2, qc.yt + qc.dy_t / 2, qc.topo - 0.8, qc.topo), grupo: "CONCRETO", etapa: Ia.apoios || 0 };
});
var pb = Ua.filter(function (pc) { return pc.contorno_t && pc.contorno_t.length >= 3; }).map(function (pc) {
var qc = pc.contorno_t[0][2];
return { laje: { contorno: pc.contorno_t, z0: qc, z1: qc + 0.04 }, grupo: "PW", etapa: Ia.pw || 0 };
});
var qb = xa.map(function (pc) { return { caixa: pc, grupo: "RIPADO", etapa: Ia.ripado || 0 }; });
var rb = ya.map(function (pc) { return { caixa: pc, grupo: "VIDRO", etapa: Ia.cob_camadas || 999 }; });
var sb = {}, tb = 0;
function ub(pc) { if (r[pc]) return r[pc]; if (!sb[pc]) sb[pc] = s[tb++ % s.length]; return sb[pc]; }
var vb = W.camera || {};
var wb = G(vb.azimute != null ? vb.azimute : -22, vb.elevacao != null ? vb.elevacao : 27);
var xb = [];
nb.concat(ob).concat(qb).forEach(function (pc) { xb = xb.concat(E(pc.caixa)); });
pb.forEach(function (pc) { pc.laje.contorno.forEach(function (qc) { xb.push([qc[0], qc[1], pc.laje.z1]); }); });
var yb = {};
Ma(["PILAR_PECA"]).forEach(function (pc) { (yb[pc.pilar] = yb[pc.pilar] || []).push(pc.p0); });
function zb(pc, qc) { pc = pc.slice().sort(function (sc, tc) { return sc - tc; }); var rc = []; pc.forEach(function (sc) { if (!rc.length || sc - rc[rc.length - 1].v > qc) rc.push({ v: sc, n: 1, s: sc }); else { var tc = rc[rc.length - 1]; tc.n++; tc.s += sc; tc.v = sc; } }); return rc.map(function (sc) { return sc.s / sc.n; }); }
var Ab = Object.keys(yb).map(function (pc) { var qc = yb[pc]; return [qc.reduce(function (rc, sc) { return rc + sc[0]; }, 0) / qc.length, qc.reduce(function (rc, sc) { return rc + sc[1]; }, 0) / qc.length]; });
var Bb = zb(Ab.map(function (pc) { return pc[0]; }), 0.6), Cb = zb(Ab.map(function (pc) { return pc[1]; }), 0.6);
var Db = (da.topo_concreto != null ? da.topo_concreto : -0.6) - 0.85, Eb = Bb.length ? Bb[0] : 0, Fb = Cb.length ? Cb[0] : 0;
var Gb = Bb.map(function (pc, qc) { return { p: [pc, Fb - 1.0, Db], t: String(qc + 1) }; }).concat(Cb.map(function (pc, qc) { return { p: [Eb - 1.0, pc, Db], t: String.fromCharCode(65 + qc) }; }));
Gb.forEach(function (pc) { xb.push(pc.p); });
var Hb = 230, Ib = 132, Jb = 0.8;
var Kb = H(wb, xb, Hb, Ib, 0.03);
var Lb = H(wb, xb, 274, 136, 0.02);
var Mb = H(wb, xb, 150, 78, 0.03);
var Nb = H(G(0, 90), xb, 222, 62, 0.04);
var Ob = Bb.map(function (pc, qc) { return { p: [pc, Fb - 0.9, 0], t: String(qc + 1) }; }).concat(Cb.map(function (pc, qc) { return { p: [Eb - 0.9, pc, 0], t: String.fromCharCode(65 + qc) }; }));
function Pb(pc, qc) {
var rc = qc.ate || pc;
var sc = [];
function tc(uc) { return ub(uc); }
ob.forEach(function (uc) { var vc = uc.etapa === pc; sc.push({ caixa: uc.caixa, cor: tc("CONCRETO"), ghost: !(vc || qc.tudo || qc.conc), semAresta: false }); });
pb.forEach(function (uc) { if (uc.etapa > rc && !qc.tudo) return; var vc = uc.etapa === pc || qc.tudo || qc.pwCor; sc.push({ laje: uc.laje, cor: tc("PW"), ghost: !vc }); });
nb.forEach(function (uc) {
if (uc.etapa > rc && !qc.tudo) return;
var vc = qc.tudo || (qc.destaque ? qc.destaque.indexOf(uc.grupo) >= 0 : uc.etapa === pc);
sc.push({ caixa: uc.caixa, cor: tc(uc.grupo), ghost: !vc });
});
qb.forEach(function (uc) { if (uc.etapa > rc && !qc.tudo) return; sc.push({ caixa: uc.caixa, cor: tc("RIPADO"), ghost: !(uc.etapa === pc || qc.tudo), semAresta: true, ch: 99 }); });
if (qc.vidro) rb.forEach(function (uc) { sc.push({ caixa: uc.caixa, cor: tc("VIDRO"), ghost: false, transp: 0.42 }); });
return sc;
}
function Qb(pc, qc) { var rc = Pa(pc); return qc + (rc ? " — " + rc : ""); }
var Rb = [];
function Sb(pc, qc) { if (pc === "PW" || pc === "CONCRETO" || pc === "RIPADO" || pc === "VIDRO" || Ea(new RegExp("^" + pc + "$"))) Rb.push([ub(pc), qc]); }
Sb("PILAR_PECA", Qb(["PILAR_PECA"], "Pilar composto")); Sb("PILAR_BLOQ", "Bloqueador em cruz do pilar");
Sb("PISO_VIGA", Qb(["PISO_VIGA"], "Viga principal do piso (VP)")); Sb("PISO_BARROTE", Qb(["PISO_BARROTE"], "Barrote do piso"));
Sb("PISO_BLOQ_VP", "Bloqueio, requadro e testeira do piso"); Sb("PISO_DORMENTE", "Dormente sob parede");
Sb("COB_INF_VIGA", Qb(["COB_INF_VIGA"], "Cobertura 1 — vigas e bloqueadores")); Sb("COB_SUP_VIGA", Qb(["COB_SUP_VIGA"], "Cobertura 2 — vigas"));
Sb("FORRO_BARROTE", Qb(["FORRO_BARROTE"], "Barrote do forro")); Sb("WF_MONTANTE", Qb(["WF_MONTANTE"], "Wood frame: montantes, guias, vergas"));
Sb("WF_CHAPA", "Chapa de fechamento do painel"); if (Ua.length) Sb("PW", "Painel Wall 40 mm (piso seco)");
if (ob.length) Sb("CONCRETO", "Pilarete de concreto (fundação)"); if (xa.length) Sb("RIPADO", "Ripado de fachada 3×3 (arquitetura)");
if (ya.length) Sb("VIDRO", "Vidro laminado da cobertura (arquitetura)");
Object.keys(sb).forEach(function (pc) { Rb.push([sb[pc], (fa[pc] && fa[pc].descricao) || pc]); });
Rb.push([t, "Já montado nas etapas anteriores"]);
function Tb(pc) { return '<div class="' + pc + '">' + Rb.map(function (qc) { return '<div><i style="background:' + qc[0] + '"></i>' + f(qc[1]) + "</div>"; }).join("") + "</div>"; }
var Ub = [];
function Vb(pc, qc, rc, sc) { var tc = { n: Ub.length + 1, secao: pc, titulo: qc, tipo: rc }; for (var uc in sc) tc[uc] = sc[uc]; Ub.push(tc); return tc; }
Vb("Abertura", "Capa", "capa"); Vb("Abertura", "Sumário", "sumario"); Vb("Abertura", "Como ler este manual", "como_ler");
var Wb = Da.map(function (pc) {
var qc = kb[pc.chave] ? kb[pc.chave]() : lb(pc.chave);
var rc = (qa[pc.chave] || []);
var sc = { n: pc.n, chave: pc.chave, fase: pc.fase, faseTexto: pc.fase ? la[pc.fase] || "" : "", titulo: qc.titulo, sub: qc.sub, passos: qc.passos.filter(Boolean), def: qc,
pecas: rc.map(function (tc) { return tc.id; }), produtos: Xa(qc.prod || []), ligacoes: Ka(qc.ligs || []), folha: ca[pc.chave] || null };
sc.pagina = Vb("Etapas de montagem", "Etapa " + pc.n + " — " + qc.titulo, "etapa", { etapa: pc.n });
return sc;
});
Vb("Fecho", "Tabela resumida de peças, ligações e produtos", "tabela");
var Xb = Ub.length;
Wb.forEach(function (pc) {
var qc = j((qa[pc.chave] || []).map(function (rc) { return rc.grupo; }));
La.forEach(function (rc) {
if (qc.some(function (tc) { return rc.re.test(tc); })) {
var sc = "o cálculo desta revisão não aprova " + rc.r.membros.length + " membro(s) de " + f(rc.r.funcao) + " — não montar esta etapa antes da decisão do responsável técnico.";
pc.def.atencao = pc.def.atencao ? pc.def.atencao + " Também: " + sc : sc;
}
});
});
var Yb = {}, Zb = ["Etapas de montagem", "Fecho"];
Zb.forEach(function (pc, qc) { Yb[pc] = [12 + qc * 31, 29]; });
var _b = (_.nome || "Obra") + " · Estrutura de madeira · Manual de montagem";
function $b(pc, qc, rc, sc) {
var tc = pc === "ra" ? ba.ra : ba.contratante;
return tc ? '<i class="logo-' + pc + '" title="' + f(qc) + '" style="width:' + rc + "mm;height:" + sc + 'mm"></i>' : '<span>' + f(qc) + "</span>";
}
function ac(pc, qc, rc) {
var sc = Yb[pc.secao] ? '<div class="aba" style="top:' + Yb[pc.secao][0] + "mm;height:" + Yb[pc.secao][1] + 'mm">' + f(pc.secao) + "</div>" : "";
var tc = '<div class="rod"><div class="lg">' + $b("ra", "RA", 13, 13) + "<span>" + f(aa.empresa ? "RA ENGENHARIA" : "RA ENGENHARIA") + "<br>ESPECIAL</span></div>" +
'<div class="tt"><div class="obra">' + f(_b) + '</div><div class="tit">' + f(pc.titulo) + "</div></div>" +
'<div class="sec"><b>' + f(pc.secao) + "</b><br>Ilustrações sem escala, mesma vista<br>Seções em cm · níveis em m</div>" +
'<div class="doc">' + f($.numero || "") + " · Revisão " + f($.revisao || "") + " · " + f($.data || "") + "<br>RT " + f((aa.abrev || "") + " " + (aa.nome || "")) + "<br>" + f(aa.conselho || "CREA") + " nº " + f(aa.crea || "") + "</div>" +
'<div class="nf">' + $b("ct", _.contratante || "", 25, 12.5) + "</div>" +
'<div class="np"><b>' + pc.n + "</b><small>de " + Xb + "</small></div></div>";
return '<div class="pg" id="p' + pc.n + '" data-tipo="' + pc.tipo + '">' + qc + (rc ? Tb("legenda-fixa") : "") + '<div class="mold"></div>' + tc + sc + "</div>";
}
var bc = R(Lb, Pb(999, { tudo: true }), Gb, Jb);
function cc(pc) {
var qc = [];
if ($.situacao) qc.push(f($.situacao));
if (V.ok === false) qc.push("Atenção: o cálculo desta revisão tem itens não atendidos (ver o memorial de cálculo) — manual não liberado para a obra.");
var rc = '<div class="capa"><div class="faixa"><div class="l1">' + $b("ra", aa.empresa || "RA Engenharia Especial", 66, 50) + '</div><div class="l2">' + $b("ct", _.contratante || "", 60, 30) + "</div>" +
'<div class="rod2"><b>' + f(aa.empresa || "") + "</b><br>" + (aa.cnpj ? "CNPJ " + f(aa.cnpj) + "<br>" : "") + f(aa.endereco || "") + (aa.contato ? "<br>" + f(aa.contato) : "") + "</div></div>" +
'<div class="lin"></div><div class="lin2"></div>' +
'<div class="txt"><div class="sup">Manual de montagem' + (W.pranchas ? " · projeto executivo " + f(W.pranchas) : "") + '</div><div class="t1">Estrutura de madeira<br>' + f(_.nome || "") + "</div>" +
'<div class="t2">' + Wb.length + " etapas, da preparação dos apoios às camadas do piso e da cobertura — para a equipe que monta as peças cortadas na fábrica</div>" +
(qc.length ? '<div class="sit">' + qc.join("<br>") + "</div>" : "") + "</div>" +
'<div class="hero">' + bc + "</div>" +
'<div class="t3"><b>Obra:</b> ' + f([_.nome, _.endereco, _.cidade].filter(Boolean).join(" — ")) +
(_.proprietario ? " · <b>Proprietário:</b> " + f(_.proprietario) + (_.proprietarioCnpj ? " — CNPJ " + f(_.proprietarioCnpj) : "") : "") +
(_.contratante ? " · <b>Executora da estrutura de madeira:</b> " + f(_.contratante) : "") + "<br>" +
"<b>Responsável técnico:</b> " + f((aa.abrev || "") + " " + (aa.nome || "")) + " — " + f(aa.conselho || "CREA") + " nº " + f(aa.crea || "") + (aa.empresa ? " — " + f(aa.empresa) : "") +
($.base ? " · <b>Base:</b> " + f($.base) : "") + "</div>" +
'<div class="rv"><div>Documento<b>' + f($.numero || "") + '</b></div><div>Revisão<b>' + f($.revisao || "") + '</b></div><div>Data<b>' + f($.data || "") + '</b></div><div>Formato<b>A3 · ' + Xb + " páginas</b></div></div></div>";
return '<div class="pg" id="p' + pc.n + '" data-tipo="capa">' + rc + "</div>";
}
function dc(pc) {
var qc = '<div class="cont"><h1><small>Sumário</small>As etapas, na ordem da obra</h1><div style="display:flex;gap:16mm"><div class="sum" style="width:210mm">', rc = null;
Ub.forEach(function (sc) {
if (sc.n <= 2) return;
if (sc.secao !== rc) { rc = sc.secao; qc += '<div class="s">' + f(rc) + "</div>"; }
qc += '<div class="i">' + f(sc.titulo) + "<span></span><b>" + sc.n + "</b></div>";
});
qc += '</div><div style="width:150mm">';
qc += '<div style="margin-top:3mm">' + R(Mb, Pb(999, { tudo: true }), [], Jb) + "</div>";
qc += '<div class="box"><b>Documentos que este manual acompanha (e não substitui):</b><br>· Pranchas do projeto executivo' + (W.pranchas ? " " + f(W.pranchas) : "") +
": plantas, cortes, elevações, detalhes das ligações e fichas de corte por marca;<br>· Memorial de cálculo da estrutura de madeira;<br>· Quantitativos e modelo BIM (IFC) da mesma revisão;<br>· Projeto da fundação.</div>";
qc += '<div class="box"><b>Produtos citados:</b> cada etapa traz os produtos do catálogo do sistema (fabricante, código, página do catálogo e link do fabricante). ' +
"A instalação de cada produto segue o manual do fabricante; onde o manual dá número (junta, espaçamento, exposição ao sol), ele está no texto da etapa com a página.</div>";
qc += '<div class="box"><b>Madeira por função</b> (especificação do cliente):<br>' + ec() + "</div></div></div></div>";
return ac(pc, qc, false);
}
function ec() {
var pc = (V.especies && V.especies.porEspecie) || {}, qc = {};
((V.especies && V.especies.pecas) || []).forEach(function (rc) { var sc = rc.para; qc[sc] = qc[sc] || {}; qc[sc][(fa[rc.grupo] && fa[rc.grupo].descricao) || rc.grupo] = 1; });
return Object.keys(pc).map(function (rc) {
var sc = Object.keys(qc[rc] || {});
return "· <b>" + f(u[rc] || rc) + "</b> — " + pc[rc].n + " peças, " + e(pc[rc].volume_m3, 2) + " m³: " + f(sc.slice(0, 4).join(", ").toLowerCase()) + (sc.length > 4 ? " e outras" : "");
}).join("<br>");
}
function fc(pc) {
var qc = Wb.map(function (tc) { return "<li>" + f(tc.titulo) + " <em style='color:#6F5F48;font-style:normal'>(p. " + tc.pagina.n + ")</em></li>"; }).join("");
var rc = j(((V.especies && V.especies.pecas) || []).map(function (tc) { return tc.regra && tc.regra.origem ? String(tc.regra.origem).split(";")[0] : null; }).filter(Boolean));
var sc = '<div class="cont"><h1><small>Como ler este manual</small>Cores, códigos e convenções</h1><div style="display:flex;gap:10mm">' +
'<div style="width:150mm"><h2>Cores das peças (as mesmas em todas as páginas)</h2>' + Tb("legenda") +
"<h2>Em cada etapa</h2><p>A ilustração grande mostra a estrutura sempre do <b>mesmo ponto de vista</b>: as <b>peças da etapa em cor</b> e o que já foi montado <b>em cinza claro</b>; abaixo, a planta de onde as peças vão. " +
"Ao lado: o que fazer, as peças (marca, seção, quantidade e madeira), como fixar e os produtos do catálogo com o link do fabricante. \"Ver folha\" aponta a prancha do projeto executivo com o detalhe.</p></div>" +
'<div style="width:110mm"><h2>Marcas e fichas de corte</h2><p>Cada peça chega da fábrica com a sua <b>marca</b> (sigla + número, ex. <b>VP-07</b>). Peças com a mesma marca são idênticas: mesma seção, comprimento e furação. ' +
"Na obra não se corta nem se fura fora da ficha; o identificador BIM de cada peça fica no modelo e no IFC, na obra vale a marca.</p>" +
'<h2>Ligações</h2><p>Cada tipo de ligação tem um código (<span class="chip">L01</span> a <span class="chip">L15</span>); a ferragem está na etapa em que a ligação é feita. Ferragens em <b>aço inox A4</b>: obra junto ao mar — nada de aço carbono ou zincado. ' +
"Porca e arruela larga dos dois lados nas barras passantes; aperto firme sem esmagar a madeira; reaperto depois da primeira estação seca.</p>" +
"<h2>Madeira</h2><p>A espécie de cada peça é a da especificação do cliente" + (rc.length ? " (" + f(rc[0]) + ")" : "") + ":</p><p style='font-size:8.6pt'>" + ec() + "</p>" +
"<h2>Níveis e eixos</h2><p><span class='nivel'>0,00</span> = piso acabado. Topo do Painel Wall <span class='nivel'>" + g(da.topo_painel) + "</span> · barrotes <span class='nivel'>" + g(da.topo_barrote) +
"</span> · VP <span class='nivel'>" + g(da.topo_VP) + "</span> · pé dos pilares <span class='nivel'>" + g(da.topo_pilarete) + "</span> · concreto <span class='nivel'>" + g(da.topo_concreto) + "</span>. " +
"Eixos numerados ao longo da estrutura e letras no sentido transversal, os mesmos da fundação.</p></div>" +
'<div style="width:112mm"><h2>Ordem das etapas</h2><ol style="font-size:8.8pt">' + qc + "</ol>" +
'<div class="box">A ordem é a das fases de montagem da fonte de peças (' + f(Fa.filter(function (tc) { return tc !== "M99"; }).join(", ")) + "): o piso seco vem antes dos pilares porque o pilar composto desce ao lado da viga do piso até o pilarete, e os painéis de wood frame são montados deitados sobre o piso e erguidos. " +
"Ripado e camadas vêm depois da madeira.</div>" +
'<div class="box"><b>Fora deste manual:</b> fundação e locação das estacas; esquadrias, calhas e forro ripado (arquitetura); hidráulica e elétrica.</div></div></div></div>';
return ac(pc, sc, false);
}
function gc(pc) {
var qc = [];
(pc.def.linhas || []).forEach(function (rc) {
if (rc.pw) {
if (Ua.length) qc.push(["PW", "Painel Wall 40 mm — recortes", "4,0", String(Ua.length), e(Va, 1) + " m²", f((Wa || "Painel Wall").replace(/ Painel Wall.*/, ""))]);
return;
}
if (rc.ripado) {
var sc = Ba(za), tc = Ba(Aa), uc = Object.keys(za).map(parseFloat);
if (sc) qc.push(["—", "Ripa de fachada (vertical)", "3×3", String(sc), e(Math.min.apply(null, uc), 2) + "–" + e(Math.max.apply(null, uc), 2) + " m", "Itaúba"]);
if (tc) qc.push(["—", "Ripa dos portões", "3×3", String(tc), e(Math.max.apply(null, Object.keys(Aa).map(parseFloat)), 2) + " m", "Itaúba"]);
return;
}
var vc = (qa[pc.chave] || []).filter(function (Ac) { return rc.grupos.indexOf(Ac.grupo) >= 0; });
if (!vc.length) return;
var wc = j(rc.grupos.filter(function (Ac) { return fa[Ac] && vc.some(function (Bc) { return Bc.grupo === Ac; }); }).map(function (Ac) { return fa[Ac].prefixo; }));
var xc = j(vc.filter(function (Ac) { return Ac.secao_cm; }).map(function (Ac) { return i(Ac.secao_cm); }));
if (!xc.length && vc[0].grupo === "WF_CHAPA") xc = [e(vc[0].extensoes_m[2] * 1000, 1) + " mm"];
var yc = vc.map(function (Ac) { return Ac.comprimento_m || 0; });
var zc = j(vc.map(ia)).filter(Boolean);
if (vc[0].grupo === "WF_CHAPA") zc = [Ta || "chapa"];
qc.push([f(wc.join("/")), f(rc.nome), f(xc.slice(0, 3).join(" · ")), String(vc.length),
vc[0].grupo === "FERRAGEM" ? "—" : e(Math.min.apply(null, yc), 2) + "–" + e(Math.max.apply(null, yc), 2) + " m", f(zc.join(" / "))]);
});
pc.linhasPecas = qc;
return qc;
}
function hc(pc) {
if (!Ha || !Ha.pacotes) return "";
var qc = { revest: "#b9a27a", cola: "#d9d2c4", imperm2: "#2b7bb9", contrapiso: "#bfc4c8", manta: "#222222" };
var rc = { terrazzo: "Salão, bar e depósito", banheiro: "Sanitários", externo: "Circulação externa", ducha: "Ducha" };
var sc = '<div style="position:absolute;left:24mm;top:' + (34 + Ib + 8) + 'mm;width:230mm;display:flex;flex-wrap:wrap;gap:1.5mm 6mm">';
Object.keys(Ha.pacotes).forEach(function (tc) {
var uc = Ha.pacotes[tc].map(function (Cc) {
var Dc = String(Cc[1]), Ec = "", Fc = /^\[([^\]]*)\]\s*/.exec(Dc);
if (Fc) { Ec = Fc[1]; Dc = Dc.slice(Fc[0].length); }
Dc = Dc.replace(/\s*\(.*?\)\s*$/, "").replace(/ — .*$/, "");
return [Dc.charAt(0).toUpperCase() + Dc.slice(1) + (Ec ? " · " + Ec : ""), Cc[2], qc[Cc[0]] || "#ccc"];
});
uc.push(["Painel Wall 40 mm, impermeabilizado", 4.0, r.PW]);
var vc = (Ha.zonas || {})[tc] || {};
var wc = 1.35, xc = 3.2, yc = uc.map(function (Cc) { return Math.max(xc, Cc[1] * wc); }), zc = yc.reduce(function (Cc, Dc) { return Cc + Dc; }, 0) + 11;
var Ac = '<svg xmlns="http://www.w3.org/2000/svg" width="112mm" height="' + q(zc) + 'mm" viewBox="0 0 112 ' + q(zc) + '">';
Ac += '<text x="0" y="3.6" font-size="3.1" font-weight="700" fill="#00406A">' + f((rc[tc] || tc) + (vc.area_m2 ? " · " + e(vc.area_m2, 1) + " m²" : "") + " · de cima para baixo") + "</text>";
var Bc = 6;
uc.forEach(function (Cc, Dc) {
var Ec = yc[Dc], Fc = Cc[2] === "#222222" || Cc[2] === "#2b7bb9";
Ac += '<rect x="0" y="' + q(Bc) + '" width="26" height="' + q(Ec) + '" fill="' + Cc[2] + '" stroke="#333" stroke-width=".22"/>';
Ac += '<text x="25" y="' + q(Bc + Ec / 2 + 0.9) + '" font-size="2.4" text-anchor="end" fill="' + (Fc ? "#fff" : "#333") + '">' + e(Cc[1], 1) + " cm</text>";
Ac += '<text x="28" y="' + q(Bc + Ec / 2 + 1) + '" font-size="2.6" fill="#1d2a33">' + f(String(Cc[0]).slice(0, 74)) + "</text>";
Bc += Ec;
});
if (vc.peso_camadas_kN_m2 != null) Ac += '<text x="0" y="' + q(Bc + 3.3) + '" font-size="2.5" fill="#6F5F48">camadas ' + e(vc.peso_camadas_kN_m2, 2) + " kN/m² (peso considerado no cálculo do piso)</text>";
sc += '<div style="width:112mm">' + Ac + "</svg></div>";
});
return sc + "</div>";
}
function ic() {
var pc = Oa(["COB_SUP_VIGA"]), qc = Na(["COB_SUP_VIGA"])[0], rc = Na(["COB_INF_VIGA"])[0], sc = Na(["FORRO_BARROTE"])[0];
function tc(wc, xc, yc) {
var zc = xc.length * 8 + 13, Ac = '<svg xmlns="http://www.w3.org/2000/svg" width="112mm" height="' + zc + 'mm" viewBox="0 0 112 ' + zc + '">';
Ac += '<text x="0" y="3.6" font-size="3.1" font-weight="700" fill="#00406A">' + f(wc) + "</text>";
xc.forEach(function (Bc, Cc) { var Dc = 6 + Cc * 8; Ac += '<rect x="0" y="' + Dc + '" width="26" height="7" fill="' + Bc[1] + '" stroke="#333" stroke-width=".22"/><text x="29" y="' + (Dc + 4.6) + '" font-size="2.7" fill="#1d2a33">' + f(Bc[0]) + "</text>"; });
return Ac + '<text x="0" y="' + (zc - 1.5) + '" font-size="2.5" fill="#6F5F48">' + f(yc) + "</text></svg>";
}
var uc = [["Vidro laminado de segurança (NBR 7199) — espessura pelo vão", r.VIDRO], ["Ripado 3×3 de Itaúba (arquitetura)", r.RIPADO]];
if (qc) uc.push(["Vigas " + qc + " da cobertura 2 (etapa " + Ia.cob2 + ")", r.COB_SUP_VIGA]);
if (rc) uc.push(["Vigas " + rc + " da cobertura 1 (etapa " + Ia.cob1 + ")", r.COB_INF_VIGA]);
var vc = [["Vidro laminado plano, rente ao topo das paredes", r.VIDRO]];
if (sc) vc.push(["Barrotes " + sc + " do forro (etapa " + Ia.forro + ")", r.FORRO_BARROTE]);
vc.push(["Forro ripado 3×3 de Itaúba, por baixo (arquitetura)", r.RIPADO]);
return '<div style="position:absolute;left:24mm;top:' + (34 + Ib + 8) + 'mm;width:230mm;display:flex;gap:6mm"><div style="width:112mm">' +
tc("Cobertura alta — de cima para baixo", uc, pc ? "eixos das vigas da cobertura 2 entre " + h(pc.min) + " e " + h(pc.max) + " (caimento para o fundo)" : "") + '</div><div style="width:112mm">' +
tc("Cobertura dos blocos fechados — de cima para baixo", vc, "sem caimento: os blocos ficam sob a cobertura alta") + "</div></div>";
}
function jc(pc) {
if (!pc.produtos.length) return "";
return "<h2>Produtos (catálogo do fabricante)</h2>" + pc.produtos.map(function (qc) {
var rc = qc.codigo ? " · código " + f(qc.codigo) : "", sc = qc.pagina ? " · p. " + qc.pagina : "";
var tc = qc.link ? ' · <a href="' + f(qc.link.href) + '">' + f(qc.link.texto) + "</a>" : "";
var uc = qc.instalacao ? ' · manual de instalação: <a href="' + f(qc.instalacao.href) + '">' + f(qc.instalacao.texto.replace(/^https?:\/\//, "").slice(0, 48)) + (qc.instalacao.texto.replace(/^https?:\/\//, "").length > 48 ? "…" : "") + "</a>" : "";
var vc = qc.video ? ' · vídeo: <a href="' + f(qc.video.href) + '">' + f(qc.video.texto) + "</a>" : "";
var wc = qc.orcamento ? " · orçamento " + f(qc.orcamento.fornecedor.split(" ")[0]) + " nº " + f(qc.orcamento.numero) + (qc.orcamento.qtd ? " (" + e(qc.orcamento.qtd, 0) + " " + f(qc.orcamento.unidade || "") + ")" : "") : "";
return '<div class="prod"><b>' + f(qc.fabricante) + " — " + f(qc.nome) + "</b>" + rc + sc + wc + tc + uc + vc + (qc.uso ? "<br><i>" + f(qc.uso) + "</i>" : "") + "</div>";
}).join("");
}
function kc(pc) {
var qc = pc.def, rc = pc.n;
var sc = '<div class="etapa-cab"><div class="num"><small>ETAPA</small><b>' + rc + '</b></div><div><h1>' + f(pc.titulo) + '</h1><div class="sub">' + f(pc.sub) + " &nbsp; " + U(j(pc.ligacoes.map(function (Bc) { return Bc.codigo; }))) + "</div></div></div>";
var tc = { destaque: qc.destaque || null, tudo: !!qc.tudo, pwCor: !!qc.pwCor && !qc.destaque, conc: !!qc.conc, vidro: !!qc.vidro };
if (qc.chave === "camadas" || pc.chave === "camadas") tc = { destaque: ["PISO_DORMENTE"], pwCor: true, ate: Ia.pw || rc };
var uc = Kb;
var vc = R(uc, Pb(rc, tc), Gb, Jb);
pc.camera = I(Kb);
pc.cameraUsada = I(uc);
pc.matriz = { R: uc.R, U: uc.U, D: uc.D };
var wc = '<div class="fig" style="left:24mm;top:34mm;width:' + Hb + 'mm">' + vc + '<div class="leg">' + qc.leg + "</div></div>";
if (qc.camadas) wc += hc();
else if (qc.cobPilha) wc += ic();
else if (!qc.tudo || qc.checklist) {
var xc = R(Nb, Pb(rc, tc).filter(function (Bc) { return !Bc.transp; }), Ob, 99);
pc.cameraPlanta = I(Nb);
wc += '<div class="fig borda" style="left:24mm;top:' + (34 + Ib + 10) + 'mm;width:' + Hb + 'mm;height:' + (250 - 34 - Ib - 10) + 'mm">' + xc + '<div class="leg"><b>Onde vão</b> — planta (vista de cima), mesma cor da ilustração</div></div>';
}
var yc = "";
if (qc.checklist) yc += "<h2>Lista de checagem</h2>" + T(["", "Conferir"], pc.passos.map(function (Bc) { return ["☐", f(Bc)]; }), [], ["7%", "93%"], "check");
else yc += "<h2>O que fazer</h2><ol>" + pc.passos.map(function (Bc) { return "<li>" + f(Bc) + "</li>"; }).join("") + "</ol>";
var zc = gc(pc);
if (zc.length) yc += "<h2>Peças da etapa</h2>" + T(["Marca", "Peça", "Seção (cm)", "Qtd", "Comprimentos", "Madeira / material"], zc, [3], ["10%", "31%", "15%", "7%", "17%", "20%"]);
if (pc.ligacoes.length) {
yc += "<h2>" + (qc.chave === "travamento" || qc.checklist || pc.chave === "travamento" || pc.chave === "checagens" ? "Ligações a conferir" : "Como fixar") + "</h2>" +
T(["Lig.", "Ligação e ferragem (inox A4)", "Qtd"], pc.ligacoes.map(function (Bc) {
return ['<span class="chip">' + f(Bc.codigo) + "</span>", "<b>" + f(Bc.tipo) + "</b>" + (pc.chave === "checagens" ? "" : " — " + f(Bc.descricao)), Bc.quantidade != null ? String(Bc.quantidade) : "—"];
}), [2], ["11%", "79%", "10%"]);
}
yc += jc(pc);
if (qc.atencao) yc += '<div class="aten"><b>Atenção:</b> ' + qc.atencao + "</div>";
var Ac = pc.folha ? "<b>Ver folha</b> " + f(pc.folha) + (W.pranchas ? " das pranchas " + f(W.pranchas) : "") + "." : "<b>Ver</b> as pranchas do projeto executivo" + (W.pranchas ? " " + f(W.pranchas) : "") + " (fichas de corte por marca e detalhes das ligações).";
yc += "<p style='margin-top:1.6mm'>" + Ac + "</p>";
return ac(pc.pagina, sc + wc + '<div class="painel">' + yc + "</div>", true);
}
function lc(pc) {
var qc = {};
ea.forEach(function (Cc) {
if (!Cc.secao_cm) return;
var Dc = ia(Cc) + "|" + i(Cc.secao_cm), Ec = qc[Dc] = qc[Dc] || { n: 0, m: 0, v: 0 };
Ec.n++; Ec.m += Cc.comprimento_m || 0; Ec.v += Cc.volume_m3 || 0;
});
var rc = 0, sc = 0, tc = 0;
function uc(Cc) { var Dc = /(\d+(?:,\d+)?)×(\d+(?:,\d+)?)/.exec(Cc); return Dc ? parseFloat(Dc[1].replace(",", ".")) * parseFloat(Dc[2].replace(",", ".")) : 0; }
var vc = Object.keys(qc).sort(function (Cc, Dc) { var Ec = Cc.split("|")[0], Fc = Dc.split("|")[0]; return Ec < Fc ? -1 : Ec > Fc ? 1 : uc(Dc) - uc(Cc); }).map(function (Cc) { var Dc = qc[Cc], Ec = Cc.split("|"); rc += Dc.n; sc += Dc.m; tc += Dc.v; return [f(Ec[0]), f(Ec[1]), String(Dc.n), e(Dc.m, 1), e(Dc.v, 3)]; });
vc.push({ tot: true, cel: ["Total", "", String(rc), e(sc, 1), e(tc, 3)] });
var wc = Wb.map(function (Cc) {
var Dc = j((qa[Cc.chave] || []).filter(function (Ec) { return fa[Ec.grupo]; }).map(function (Ec) { return fa[Ec.grupo].prefixo; }));
if (Cc.chave === "pw" && Ua.length) Dc.unshift("Painel Wall");
if (Cc.chave === "ripado") Dc = ["Ripas 3×3 (arquitetura)"];
return Dc.length ? [String(Cc.n), f(Cc.titulo.replace(/ \(.*\)$/, "")), f(Dc.join(", "))] : null;
}).filter(Boolean);
var xc = [];
Object.keys(Ja).sort().forEach(function (Cc) { Ja[Cc].forEach(function (Dc) { xc.push(['<span class="chip">' + f(Cc) + "</span>", f(Dc.tipo), Dc.quantidade != null ? String(Dc.quantidade) : "—"]); }); });
var yc = {}, zc = [];
Wb.forEach(function (Cc) { Cc.produtos.forEach(function (Dc) { if (yc[Dc.id]) { yc[Dc.id].push(Cc.n); return; } yc[Dc.id] = [Cc.n]; zc.push(Dc); }); });
var Ac = zc.map(function (Cc) {
return [f(Cc.fabricante), f(Cc.nome), f(Cc.codigo || "—"), Cc.pagina ? String(Cc.pagina) : "—", yc[Cc.id].join(", "), Cc.link ? '<a href="' + f(Cc.link.href) + '" style="color:#1f5f8b;text-decoration:none;word-break:break-all">' + f(Cc.link.texto.replace(/^https?:\/\//, "").slice(0, 42)) + (Cc.link.texto.replace(/^https?:\/\//, "").length > 42 ? "…" : "") + "</a>" : "—"];
});
var Bc = '<div class="cont"><h1><small>Fecho</small>Tabela resumida de peças, ligações e produtos</h1><div style="display:flex;gap:6mm">' +
'<div style="width:112mm"><h2>Madeira por espécie e seção</h2>' + T(["Madeira", "Seção (cm)", "Peças", "Compr. (m)", "Volume (m³)"], vc, [2, 3, 4], ["34%", "18%", "13%", "17%", "18%"]) +
'<div class="box">Quantidades do modelo, sem perdas. Romaneio completo por marca: quantitativos e fichas de corte das pranchas.</div></div>' +
'<div style="width:118mm"><h2>Marcas por etapa deste manual</h2>' + T(["Etapa", "Montagem", "Marcas"], wc, [], ["11%", "47%", "42%"]) +
"<h2>Ligações (quantidade de ocorrências)</h2>" + T(["Lig.", "Tipo", "Qtd"], xc, [2], ["13%", "74%", "13%"]) + "</div>" +
'<div style="width:140mm"><h2>Produtos citados (catálogo do sistema)</h2>' + T(["Fabricante", "Produto", "Código", "Pág.", "Etapas", "Link"], Ac, [3], ["16%", "27%", "14%", "7%", "10%", "26%"]) +
(Ua.length ? "<h2>Painel Wall do piso</h2>" + T(["Item", "Peças", "Área (m²)"], [["Recortes de Painel Wall 40 mm", String(Ua.length), e(Va, 1)]], [1, 2], ["64%", "14%", "22%"]) : "") +
"</div></div></div>";
return ac(pc, Bc, false);
}
var mc = [];
Ub.forEach(function (pc) {
if (pc.tipo === "capa") mc.push(cc(pc));
else if (pc.tipo === "sumario") mc.push(dc(pc));
else if (pc.tipo === "como_ler") mc.push(fc(pc));
else if (pc.tipo === "etapa") mc.push(kc(Wb[pc.etapa - 1]));
else if (pc.tipo === "tabela") mc.push(lc(pc));
});
var nc = "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>" + f(($.numero || "Manual") + " " + ($.revisao || "") + " — manual de montagem") + "</title><style>" + S + (ba.ra ? "\n.logo-ra { background-image: url(" + ba.ra + ") }" : "") + (ba.contratante ? "\n.logo-ct { background-image: url(" + ba.contratante + ") }" : "") +
"\n.logo-ra, .logo-ct { display: inline-block; background-repeat: no-repeat; background-position: center; background-size: contain }</style></head><body>" + mc.join("\n") + "</body></html>";
var oc = Wb.map(function (pc) {
return { n: pc.n, chave: pc.chave, fase: pc.fase, faseTexto: pc.faseTexto, titulo: pc.titulo, sub: pc.sub, passos: pc.passos, pecas: pc.pecas, linhasPecas: pc.linhasPecas || [],
ligacoes: pc.ligacoes, produtos: pc.produtos.map(function (qc) { return { id: qc.id, fabricante: qc.fabricante, nome: qc.nome, codigo: qc.codigo, pagina: qc.pagina, link: qc.link ? qc.link.href : null, linkTexto: qc.link ? qc.link.texto : null,
instalacao: qc.instalacao ? qc.instalacao.href : null, video: qc.video ? qc.video.href : null }; }),
atencao: pc.def.atencao || null, folha: pc.folha, pagina: pc.pagina.n, camera: pc.camera, cameraUsada: pc.cameraUsada, matriz: pc.matriz, cameraPlanta: pc.cameraPlanta || null };
});
return { ok: true, html: nc, paginas: Ub, etapas: oc, avisos: X, camera: { etapa: I(Kb), planta: I(Nb), matriz: { R: Kb.R, U: Kb.U, D: Kb.D } }, liberadoParaObra: V.ok !== false };
};
d._camera = G;
d._urlDe = y;
if (typeof module !== "undefined" && module.exports) module.exports = d;
else a.MadManual = d;
})(typeof window !== "undefined" ? window : this);
