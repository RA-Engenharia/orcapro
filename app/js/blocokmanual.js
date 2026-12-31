/*RA:a53c0e828ac27b142b4e06a887c73d2e:8436474e66d489090bdeb47062336334*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./blocokexec.js"), require("./blocokfabrica.js"), require("./blocokmarca.js"));
else a.BlocokManual = b(a.BlocokExec, a.BlocokFabrica, a.BlocokMarca);
})(typeof self !== "undefined" ? self : this, function (a, b, c) {
"use strict";
var d = String.fromCharCode(160);
var e = '<span class="ph">[a definir]</span>';
function f(M) { return typeof M === "number" && isFinite(M); }
function g(M) { return Array.isArray(M) ? M : []; }
function h(M) { return M && typeof M === "object" && !Array.isArray(M) ? M : {}; }
function i(M) { return String(M == null ? "" : M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(M, N) {
if (!f(M)) return null;
N = N == null ? 2 : N;
var O = Math.abs(M).toFixed(N), P = O.split("."), Q = P[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (M < 0 && Number(O) !== 0 ? "−" : "") + Q + (P.length > 1 ? "," + P[1] : "");
}
function k(M, N, O) { var P = j(M, N); return P == null ? e : P + (O ? d + O : ""); }
function l(M) {
if (M == null || M === "" || (typeof M === "number" && !isFinite(M))) return e;
var N = String(M);
return /^\[.*\]$/.test(N) ? '<span class="ph">' + i(N) + "</span>" : i(N);
}
function m(M) { return (Math.round(M * 10) / 10).toString(); }
var n = a.CATALOGO, o = a.DIRETRIZ;
var p = "#00406A", q = "#6F5F48", r = "#3F7818", s = "#A89868", t = "#c8761a";
var u = [
"@page { size: 420mm 297mm; margin: 0 }",
"* { box-sizing: border-box }",
"body { margin: 0; font-family: 'Segoe UI', Arial, sans-serif; color: #1d2a33; -webkit-print-color-adjust: exact; print-color-adjust: exact }",
".pg { width: 420mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; break-after: page; background: #fff }",
".mold { position: absolute; left: 12mm; top: 8mm; width: 396mm; height: 281mm; border: .35mm solid " + p + "; pointer-events: none }",
".rod { position: absolute; left: 12mm; top: 269mm; width: 396mm; height: 20mm; border-top: .35mm solid " + p + "; display: flex; align-items: stretch }",
".rod > div { border-right: .2mm solid #b8c4cc; padding: 1.6mm 3mm; display: flex; flex-direction: column; justify-content: center }",
".rod .lg { width: 46mm; font-size: 7.5pt; font-weight: 700; color: " + p + "; line-height: 1.15 }",
".rod .tt { flex: 1 } .rod .obra { font-size: 7.2pt; letter-spacing: .35mm; color: " + q + "; text-transform: uppercase }",
".rod .tit { font-size: 12pt; font-weight: 700; color: " + p + "; margin-top: .6mm }",
".rod .sec { width: 54mm; font-size: 7.5pt; color: #3d4b55 } .rod .sec b { color: " + r + " }",
".rod .doc { width: 78mm; font-size: 7.2pt; color: #3d4b55; line-height: 1.35 }",
".rod .np { width: 26mm; border-right: 0; align-items: center; background: " + p + "; color: #fff } .rod .np b { font-size: 20pt; line-height: 1 } .rod .np small { font-size: 7pt; opacity: .85 }",
".cont { position: absolute; left: 20mm; top: 13mm; width: 380mm; height: 252mm }",
"h1 { font-size: 21pt; color: " + p + "; margin: 0 0 2mm 0; font-weight: 700; line-height: 1.1 }",
"h1 small { display: block; font-size: 8.5pt; color: " + q + "; letter-spacing: .6mm; text-transform: uppercase; font-weight: 600; margin-bottom: 1mm }",
"h2 { font-size: 10.5pt; color: " + p + "; margin: 2.6mm 0 1.2mm 0; border-bottom: .3mm solid " + s + "; padding-bottom: .5mm }",
"p, li { font-size: 10.4pt; line-height: 1.42; margin: 0 0 1.6mm 0 } ul, ol { margin: 0 0 1.4mm 0; padding-left: 5mm }",
"table { border-collapse: collapse; width: 100% }",
"th { background: " + p + "; color: #fff; font-size: 8.2pt; font-weight: 600; padding: 1mm 1.5mm; text-align: left; border: .2mm solid " + p + " }",
"td { font-size: 8.8pt; padding: .8mm 1.5mm; border: .2mm solid #c9d2d8; vertical-align: top } tr:nth-child(even) td { background: #f3f6f8 }",
"td.n, th.n { text-align: right; white-space: nowrap } .tot td { font-weight: 700; background: #e7edf1 !important }",
".box { border: .3mm solid " + s + "; background: #faf7f0; padding: 1.8mm 3mm; margin: 2mm 0; font-size: 9.2pt; line-height: 1.4 }",
".aten { border-left: 1.2mm solid " + t + "; background: #fdf3e6; padding: 1.6mm 3mm; margin: 2mm 0; font-size: 9.2pt; line-height: 1.4 } .aten b { color: #8a4b0f }",
".ph { color: #b3261e; font-weight: 600 } .est { color: #8a5a00; font-size: 8pt; font-style: italic } .rec { color: " + r + "; font-size: 8.5pt; font-weight: 600; white-space: nowrap }",
".etapa-cab { position: absolute; left: 20mm; top: 12mm; width: 380mm; height: 20mm; display: flex; align-items: center; gap: 5mm }",
".etapa-cab .num { width: 20mm; height: 20mm; border-radius: 50%; background: " + p + "; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none }",
".etapa-cab .num small { font-size: 6.5pt; letter-spacing: .4mm; line-height: 1 } .etapa-cab .num b { font-size: 19pt; line-height: 1.05 }",
".etapa-cab h1 { margin: 0; font-size: 21pt } .etapa-cab .sub { font-size: 10pt; color: #3d4b55; margin-top: .8mm }",
".ilus { position: absolute; left: 20mm; top: 35mm; width: 380mm; height: 128mm; border: .25mm solid #d5dde3; border-radius: 1.5mm; background: #fff; padding: 1mm }",
".ilus svg { width: 100%; height: 100%; display: block }",
".txt { position: absolute; left: 20mm; top: 167mm; width: 232mm; height: 84mm } .txt p { font-size: 12pt; line-height: 1.45; margin-bottom: 2.4mm } .txt li { font-size: 11pt }",
".qt { position: absolute; left: 258mm; top: 167mm; width: 142mm; height: 84mm }",
".legenda-fixa { position: absolute; left: 20mm; top: 253mm; width: 380mm; height: 14mm; border-top: .25mm solid " + s + "; padding-top: 1.3mm; display: flex; flex-wrap: wrap; align-content: flex-start; gap: .7mm 4mm }",
".legenda-fixa div { display: flex; align-items: center; gap: 1.4mm; font-size: 7.4pt; color: #3d4b55; white-space: nowrap }",
".legenda-fixa i, .legenda i { display: inline-block; width: 6mm; height: 3.4mm; border: .2mm solid #666; flex: none }",
".legenda { display: flex; flex-wrap: wrap; gap: 2mm 5mm } .legenda div { display: flex; align-items: center; gap: 2mm; font-size: 9.4pt; width: 47% } .legenda i { width: 9mm; height: 5.4mm }",
".capa .faixa { position: absolute; left: 0; top: 0; width: 118mm; height: 297mm; background: linear-gradient(180deg, " + p + " 0%, #0b3150 100%) }",
".capa .faixa .l1 { position: absolute; left: 18mm; top: 20mm; width: 82mm; background: #fff; border-radius: 3mm; padding: 6mm; text-align: center; color: " + p + "; font-weight: 700; font-size: 13pt; line-height: 1.3 }",
".capa .faixa .rod2 { position: absolute; left: 18mm; bottom: 18mm; width: 86mm; color: #dfe9ef; font-size: 8.4pt; line-height: 1.5 }",
".capa .lin { position: absolute; left: 118mm; top: 0; width: 3mm; height: 297mm; background: " + s + " } .capa .lin2 { position: absolute; left: 122.5mm; top: 0; width: 1mm; height: 297mm; background: " + r + " }",
".capa .tx { position: absolute; left: 140mm; top: 22mm; width: 262mm } .capa .sup { font-size: 10.5pt; letter-spacing: 1.2mm; color: " + q + "; text-transform: uppercase; font-weight: 600 }",
".capa .t1 { font-size: 36pt; font-weight: 800; color: " + p + "; line-height: 1.04; margin: 4mm 0 3mm 0 } .capa .t2 { font-size: 13.5pt; color: #3d4b55; line-height: 1.3 }",
".capa .hero { position: absolute; left: 134mm; top: 92mm; width: 270mm; height: 130mm }",
".capa .t3 { position: absolute; left: 140mm; top: 228mm; width: 262mm; font-size: 9pt; color: #3d4b55; line-height: 1.5; border-top: .4mm solid " + s + "; padding-top: 3mm }",
".capa .rv { position: absolute; left: 140mm; bottom: 12mm; display: flex; gap: 4mm } .capa .rv div { border: .35mm solid " + p + "; padding: 1.8mm 4mm; font-size: 8.3pt; color: " + p + " } .capa .rv b { display: block; font-size: 12.5pt }",
".sum { column-count: 2; column-gap: 12mm } .sum .s { break-after: avoid }",
".sum .s { font-size: 12pt; color: " + p + "; font-weight: 700; margin: 4mm 0 1.5mm 0 }",
".sum .i { break-inside: avoid; display: flex; align-items: center; font-size: 11.5pt; line-height: 1.7 } .sum .i span { flex: 1; border-bottom: .2mm dotted #9aa; margin: 0 2mm 1.4mm 0 } .sum .i b { color: " + p + "; min-width: 9mm; text-align: right }",
".chip { display: inline-block; background: " + p + "; color: #fff; font-weight: 700; font-size: 8pt; padding: .4mm 1.6mm; border-radius: 1mm; margin: 0 1mm .5mm 0 }",
"svg text { font-family: 'Segoe UI', Arial, sans-serif }",
".pc { stroke-width: .8 } .pc.fut { fill: #fff; stroke: #c3ccd2; stroke-dasharray: 4 3 } .pc.feito { fill: #dde1e4; stroke: #aeb7bd } .pc.alvo { fill: #bcd9ee; stroke: " + p + "; stroke-width: 1.2 }",
".pc.alvoB { fill: #ecdcb8; stroke: " + q + "; stroke-width: 1.2 } .pc.alvoL { fill: #f8dcb6; stroke: " + t + "; stroke-width: 1.6 } .pc.junta { fill: #eef1f3; stroke: " + t + "; stroke-width: 2.4 } .pc.pronta { fill: #eef3f7; stroke: #b9c6cf }",
".nr { text-anchor: middle; dominant-baseline: central; font-weight: 700 } .nr.alvo { fill: " + p + " } .nr.feito { fill: #8b969d } .nr.fut { fill: #b9c2c8 }",
".vao { fill: #fff; stroke: #55616a; stroke-width: 1.2 } .vaoT { font-size: 10px; fill: #55616a; font-weight: 700 }",
".rf-pil { fill: rgba(63,120,24,.38); stroke: " + r + "; stroke-width: 1.4 } .rf-verga { fill: rgba(200,118,26,.42); stroke: " + t + "; stroke-width: 1.4 } .rf-cinta { fill: rgba(111,95,72,.45); stroke: " + q + "; stroke-width: 1.4 }",
".rf-off { fill: none; stroke: #aeb7bd; stroke-width: .8; stroke-dasharray: 3 2 }",
".fund { fill: #d9dde0; stroke: #8b969d; stroke-width: 1 } .fund.alvo { fill: #bcd9ee; stroke: " + p + "; stroke-width: 1.6 }",
".aco { stroke: #1d2a33; stroke-width: 1.1; fill: none } .espera { stroke: " + r + "; stroke-width: 3; fill: none }",
".marca { stroke: " + p + "; stroke-width: 1.6 } .marcaP { stroke: " + r + "; stroke-width: 2 } .eixo { stroke: " + p + "; stroke-width: 1; stroke-dasharray: 10 3 2 3 }",
".esc { stroke: #55616a; stroke-width: 1.4; stroke-dasharray: 3 2 } .grampo { stroke: " + t + "; stroke-width: 2.4 }",
".tl { font-size: 11px; fill: #3d4b55 } .tl.b { font-weight: 700; fill: " + p + " } .tl.s { font-size: 9px } .tl.v { fill: " + r + "; font-weight: 700 }",
".elv svg { width: 100%; height: 100%; display: block }",
".chipc { display: inline-block; width: 8mm; height: 4.4mm; border: .3mm solid #666; vertical-align: middle }",
".pcz { display: inline-block; border: .3mm solid #666; border-radius: .8mm; font-size: 8.2pt; padding: .3mm 1.6mm; margin: 0 .8mm .8mm 0; line-height: 1.2 } .pcz b { margin-left: 1.4mm; font-size: 7.4pt }",
".wm { position: absolute; left: 60mm; top: 56mm; width: 300mm; height: 180mm; background-repeat: no-repeat; background-position: center; background-size: contain; opacity: .07; pointer-events: none }",
".rod .lg img { height: 7mm; margin-top: 1mm; display: block }",
".capa .faixa .l1 img { width: 70mm; display: block; margin: 3mm auto 0 }",
".sec-face { fill: #cdb98d; stroke: #6F5F48; stroke-width: .6 } .sec-eps { fill: #f4f4f4; stroke: #8b969d; stroke-width: .6 } .sec-tubo { fill: #fff; stroke: " + p + "; stroke-width: 1.2 }"
].join("\n");
var v = 0.55, w = 0.5, x = 0.25, y = 0.12;
function z(M) {
var N = null;
M.forEach(function (O) { var P = g(h(O.pag).pecas).length; if (!N || P > g(h(N.pag).pecas).length) N = O; });
return N;
}
function A(M) {
var N = Infinity, O = -Infinity;
g(M.pecas).forEach(function (Q) { N = Math.min(N, Q.x); O = Math.max(O, Q.x + Q.w); });
var P = h(M.reforcos);
[].concat(g(P.pilaretes), g(P.vergas), g(P.contravergas), g(P.cintas)).forEach(function (Q) { N = Math.min(N, Q.x); O = Math.max(O, Q.x + Q.w); });
if (!isFinite(N)) { N = 0; O = M.comprimento || 1; }
return { x0: Math.min(N, 0), x1: Math.max(O, M.comprimento || 0) };
}
function B(M) {
var N = A(M), O = M.altura || 2.75;
var P = { x0: N.x0, x1: N.x1, H: O };
P.W = (N.x1 - N.x0 + 2 * v) * 100; P.Hh = (O + w + x + y) * 100;
P.sx = function (Q) { return (Q - P.x0 + v) * 100; };
P.sy = function (Q) { return (O - Q + w) * 100; };
return P;
}
function C(M, N, O, P, Q, R, S) {
return '<rect class="' + R + '" x="' + m(M.sx(N)) + '" y="' + m(M.sy(O + Q)) + '" width="' + m(P * 100) + '" height="' + m(Q * 100) + '"' + (S || "") + "/>";
}
function D(M, N, O) {
var P = M.sx(N.x), Q = M.sy(N.y + N.h), R = N.w * 100, S = N.h * 100;
var T = "M" + m(P) + " " + m(Q) + "h" + m(R) + "v" + m(S) + "h" + m(-R) + "z";
g(N.furos).forEach(function (U) { T += "M" + m(M.sx(U.x)) + " " + m(M.sy(U.y + U.h)) + "h" + m(U.w * 100) + "v" + m(U.h * 100) + "h" + m(-U.w * 100) + "z"; });
return '<path class="pc ' + O + '" fill-rule="evenodd" d="' + T + '"/>';
}
function E(M) {
var N = [[0.5, 0.5], [0.5, 0.78], [0.5, 0.22], [0.78, 0.5], [0.22, 0.5], [0.78, 0.78], [0.22, 0.22]];
for (var O = 0; O < N.length; O++) {
var P = M.x + M.w * N[O][0], Q = M.y + M.h * N[O][1], R = false;
g(M.furos).forEach(function (S) { if (P > S.x - 0.03 && P < S.x + S.w + 0.03 && Q > S.y - 0.05 && Q < S.y + S.h + 0.05) R = true; });
if (!R) return [P, Q];
}
return [M.x + M.w / 2, M.y + M.h / 2];
}
function F(M, N, O, P) {
var Q = g(O.fiadas).length;
switch (M) {
case 1: case 2: return "fut";
case 3: return N.fiada === 1 ? "alvo" : "fut";
case 4: return N.fiada === 1 ? "feito" : (N.tipo === "recorte-L" ? "alvoL" : "alvo");
case 5: return P[N.cod] ? (N.fiada % 2 ? "alvo" : "alvoB") : "feito";
case 9: return "junta";
case 10: return "pronta";
default: return Q ? "feito" : "feito";
}
}
function G(M, N, O, P) {
P = P || {};
var Q = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + m(M.W) + " " + m(M.Hh) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + i("Elevação da parede " + (N.id || "")) + '">';
var R = h(N.reforcos), S = g(N.pecas), T = g(N.fiadas);
var U = {};
T.forEach(function (_) {
var $ = S.filter(function (aa) { return aa.fiada === _.n; }).sort(function (aa, ba) { return aa.x - ba.x; });
if ($.length) { U[$[0].cod] = true; U[$[$.length - 1].cod] = true; }
});
Q += C(M, M.x0 - 0.25, -x, M.x1 - M.x0 + 0.5, x, "fund" + (O === 1 ? " alvo" : ""));
Q += '<text class="tl s" x="' + m(M.sx(M.x0 - 0.2)) + '" y="' + m(M.sy(-x * 0.45)) + '">fundação</text>';
S.forEach(function (_) {
var $ = P.estado ? P.estado(_) : F(O, _, N, U);
Q += D(M, _, $);
});
var V = g(R.pilaretes), W = g(R.vergas), X = g(R.contravergas), Y = g(R.cintas);
function Z(_, $) { return C(M, _.x, _.y, _.w, _.h, $); }
if (O === 6) { W.concat(X).forEach(function (_) { Q += Z(_, "rf-verga"); }); V.concat(Y).forEach(function (_) { Q += Z(_, "rf-off"); }); }
if (O === 7) { V.forEach(function (_) { Q += Z(_, "rf-pil"); }); Y.forEach(function (_) { Q += Z(_, "rf-cinta"); }); W.concat(X).forEach(function (_) { Q += Z(_, "rf-off"); }); }
if (O === 10 || O === 9) { }
if (O !== 10) S.forEach(function (_) {
var $ = P.estado ? P.estado(_) : F(O, _, N, U);
var aa = $ === "alvo" || $ === "alvoB" || $ === "alvoL" ? "alvo" : ($ === "fut" ? "fut" : "feito");
var ba = E(_), ca = _.w < 0.3 ? 8 : 11;
Q += '<text class="nr ' + aa + '" font-size="' + ca + '" x="' + m(M.sx(ba[0])) + '" y="' + m(M.sy(ba[1])) + '">' + i(_.n) + "</text>";
});
g(N.vaos).forEach(function (_) {
Q += C(M, _.x, _.y, _.w, _.h, "vao");
Q += '<text class="vaoT" text-anchor="middle" x="' + m(M.sx(_.x + _.w / 2)) + '" y="' + m(M.sy(_.y + _.h / 2)) + '" dominant-baseline="central">' + i(_.id) + "</text>";
});
T.forEach(function (_) { Q += '<text class="tl s" text-anchor="end" x="' + m(M.sx(M.x0 - 0.06)) + '" y="' + m(M.sy(_.y + _.h / 2)) + '" dominant-baseline="central">' + _.n + "ª</text>"; });
if (O === 1) {
V.filter(function (_) { return _.dono !== false; }).forEach(function (_) {
var $ = _.x + _.w / 2, aa = h(N.cfg).pilarete ? h(N.cfg).pilarete.esperaFundacao : 0.5;
[-0.05, 0.05].forEach(function (ba) { Q += '<line class="espera" x1="' + m(M.sx($ + ba)) + '" y1="' + m(M.sy(-x * 0.8)) + '" x2="' + m(M.sx($ + ba)) + '" y2="' + m(M.sy(aa)) + '"/>'; });
Q += '<text class="tl v" text-anchor="middle" x="' + m(M.sx($)) + '" y="' + m(M.sy(aa) - 5) + '">' + i(_.id) + "</text>";
});
}
if (O === 2) {
Q += '<line class="eixo" x1="' + m(M.sx(M.x0 - 0.2)) + '" y1="' + m(M.sy(0)) + '" x2="' + m(M.sx(M.x1 + 0.2)) + '" y2="' + m(M.sy(0)) + '"/>';
g(N.vaos).forEach(function (_) {
[_.x, _.x + _.w].forEach(function ($) { Q += '<line class="marca" x1="' + m(M.sx($)) + '" y1="' + m(M.sy(0)) + '" x2="' + m(M.sx($)) + '" y2="' + m(M.sy(0.14)) + '"/>'; });
Q += '<text class="tl b" text-anchor="middle" x="' + m(M.sx(_.x + _.w / 2)) + '" y="' + m(M.sy(0.07)) + '" dominant-baseline="central">' + i(_.id) + "</text>";
});
V.filter(function (_) { return _.dono !== false; }).forEach(function (_) {
var $ = _.x + _.w / 2;
Q += '<line class="marcaP" x1="' + m(M.sx($)) + '" y1="' + m(M.sy(0)) + '" x2="' + m(M.sx($)) + '" y2="' + m(M.sy(0.45)) + '"/><text class="tl v" text-anchor="middle" x="' + m(M.sx($)) + '" y="' + m(M.sy(0.45) - 4) + '">' + i(_.id) + "</text>";
});
}
if (O === 5) {
g(R.ligacoes).forEach(function (_) {
var $ = _.lado === "ini" ? 0 : N.comprimento, aa = _.lado === "ini" ? 1 : -1, ba = _.ancoragem || o.ancoragemLigacao;
T.forEach(function (ca) { Q += '<line class="grampo" x1="' + m(M.sx($)) + '" y1="' + m(M.sy(ca.y + ca.h / 2)) + '" x2="' + m(M.sx($ + aa * ba)) + '" y2="' + m(M.sy(ca.y + ca.h / 2)) + '"/>'; });
});
}
if (O === 6) {
W.forEach(function (_) {
var $ = g(N.vaos).filter(function (aa) { return aa.id === _.vao; })[0];
if (!$) return;
[0.15, 0.5, 0.85].forEach(function (aa) { var ba = $.x + $.w * aa; Q += '<line class="esc" x1="' + m(M.sx(ba)) + '" y1="' + m(M.sy($.y)) + '" x2="' + m(M.sx(ba)) + '" y2="' + m(M.sy(_.y)) + '"/>'; });
});
}
if (O === 7) {
V.forEach(function (_) { var $ = _.x + _.w / 2; [-0.05, 0.05].forEach(function (aa) { Q += '<line class="aco" x1="' + m(M.sx($ + aa)) + '" y1="' + m(M.sy(_.y + 0.03)) + '" x2="' + m(M.sx($ + aa)) + '" y2="' + m(M.sy(_.y + _.h - 0.03)) + '"/>'; }); });
Y.forEach(function (_) { [0.04, _.h - 0.04].forEach(function ($) { Q += '<line class="aco" x1="' + m(M.sx(_.x + 0.03)) + '" y1="' + m(M.sy(_.y + $)) + '" x2="' + m(M.sx(_.x + _.w - 0.03)) + '" y2="' + m(M.sy(_.y + $)) + '"/>'; }); });
}
Q += '<text class="tl b" x="' + m(M.sx(M.x0 - 0.2)) + '" y="14">' + i("Parede " + (N.id || "") + (N.nome ? " — " + N.nome : "") + " · elevação, sem escala numérica") + "</text>";
return Q + "</svg>";
}
function H(M) {
var N = Object.keys(n).sort(function (S, T) { return S - T; }), O = 10, P = 60, Q = "", R = 150;
N.forEach(function (S) {
var T = n[S], U = T.esp * 100 * O, V = 1.5 * O, W = U - 2 * V;
var X = '<g transform="translate(' + P + ',60)">';
X += '<rect class="sec-face" x="0" y="0" width="' + m(V) + '" height="' + R + '"/><rect class="sec-eps" x="' + m(V) + '" y="0" width="' + m(W) + '" height="' + R + '"/><rect class="sec-face" x="' + m(V + W) + '" y="0" width="' + m(V) + '" height="' + R + '"/>';
var Y = Math.min(T.tuboMax / 10 * O, W - 2);
X += '<circle class="sec-tubo" cx="' + m(U / 2) + '" cy="' + m(R / 2) + '" r="' + m(Y / 2) + '"/>';
X += '<text class="tl b" text-anchor="middle" x="' + m(U / 2) + '" y="' + (R + 30) + '" font-size="17">' + (M === +S ? "● " : "") + "peça de " + S + " cm</text>";
X += '<text class="tl" text-anchor="middle" x="' + m(U / 2) + '" y="' + (R + 52) + '" font-size="15">tubo máx. ' + T.tuboMax + " mm</text>";
X += '<text class="tl s" text-anchor="middle" x="' + m(U / 2) + '" y="' + (R + 72) + '" font-size="13">núcleo de EPS ' + j(T.nucleo * 100, 0) + " cm</text></g>";
Q += X; P += Math.max(U, 190) + 90;
});
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (P - 30) + ' 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Corte das peças com o tubo máximo por espessura">' + '<text class="tl b" x="60" y="30" font-size="16">Corte horizontal da parede, na mesma escala: faces de 1,5 cm, núcleo de EPS e o maior tubo que passa em cada espessura</text>' + Q + "</svg>";
}
function I(M, N) {
var O = 0, P = 0, Q = 0;
g(M.aco).forEach(function (R) { if (N.test(R.elemento)) { O += R.metros; P += R.kg; Q += R.barras; } });
return { m: O, kg: P, barras: Q };
}
function J(M, N) {
var O = 0, P = 0, Q = { inteira: 0, meia: 0, recorte: 0, "recorte-L": 0 };
g(M.pecas).forEach(function (R) { if (N(R)) { O++; P += R.peso; Q[R.tipo] = (Q[R.tipo] || 0) + 1; } });
return { n: O, peso: P, tipos: Q };
}
function K(M) {
var N = h(M.catalogo).concreto || 0, O = h(M.reforcos), P = a._ret;
var Q = [].concat(g(O.vergas), g(O.contravergas)).map(function (S) { return { x: S.x, y: S.y, w: S.w, h: S.h }; });
var R = g(M.vaos).map(function (S) { return { x: S.x, y: S.y, w: S.w, h: S.h }; });
return P.areaUniao(P.subtrairTodos(Q, R)) * N;
}
function L(M, N) {
N = N || {};
var O = [];
if (!M || !g(M.paredes).length || !M.paredes.some(function (cb) { return cb && cb.pag && g(cb.pag.pecas).length; })) {
return { ok: false, html: "", paginas: [], avisos: ["Manual não gerado: o resultado do cálculo (BlocokCalc.calcular) não tem paredes paginadas."] };
}
var P = M.paredes.filter(function (cb) { return cb && cb.pag && cb.pag.ok; });
var Q = z(P), R = Q.pag, S = B(R), T = h(R.quant), U = h(M.consolidado), V = h(U.totais);
var W = h(N.obra), X = h(N.documento), Y = h(N.responsavel);
var Z = a.montagem(R), _ = Z.diasAssentamento, $ = Z.fiadasPorDia;
var aa = Z.equipe || 3, ba = Z.m2Dia, ca = '<span class="rec">(recomendação RA)</span>';
var da = R.espessura, ea = n[da] || {}, fa = h(R.reforcos), ga = h(R.cfg);
var ha = g(R.fiadas);
var ia = g(fa.pilaretes).filter(function (cb) { return cb.dono !== false; });
var ja = (Y.nome || Y.crea) ? ((Y.abrev ? Y.abrev + " " : "") + (Y.nome || "")).trim() + (Y.crea ? " — " + (Y.conselho || "CREA") + " " + Y.crea : "") : null;
var ka = (W.nome || "[OBRA]") + " · Alvenaria Blocok · Manual de montagem";
var la = [];
function ma(cb, db, eb, fb) { var gb = { n: la.length + 1, secao: cb, titulo: db, tipo: eb }; for (var hb in fb) gb[hb] = fb[hb]; la.push(gb); return gb; }
ma("Abertura", "Capa", "capa"); ma("Abertura", "Sumário", "sumario"); ma("Abertura", "Como ler este manual", "como_ler");
var na = J(R, function (cb) { return cb.fiada === 1; }), oa = J(R, function (cb) { return cb.fiada > 1; });
var pa = I(T, /^(pilarete|estribos) /), qa = I(T, /^(verga|viga|contraverga) /), ra = I(T, /^cinta/);
var sa = K(R), ta = T.concretoM3;
var ua = Math.max(0, ta - sa);
var va = g(Q.vergas), wa = g(Q.pilaretes), xa = Q.cinta;
function ya() { var cb = wa[0]; return cb && cb.armadura ? cb.armadura : null; }
function za(cb) { return cb && cb.cisalhamento && cb.cisalhamento.ok ? "φ" + j(cb.cisalhamento.phi, 1) + " c/ " + j(cb.cisalhamento.s * 100, 0) + d + "cm" : null; }
function Aa(cb) { return "<table style='table-layout:fixed'><col style='width:46%'><col><tr><th>Item</th><th class='n'>Quantidade</th></tr>" + cb.map(function (db) { return "<tr><td>" + db[0] + "</td><td class='n' style='white-space:normal'>" + db[1] + "</td></tr>"; }).join("") + "</table>"; }
var Ba = ' <span class="est">(estimado)</span>';
var Ca = { 1: "ini", 2: "fim" };
var Da = null;
try { Da = b ? b.gerar(M, { eletrica: N.eletrica }) : null; } catch (cb) { O.push("Peças de fábrica não calculadas: " + (cb && cb.message ? cb.message : cb)); }
var Ea = b ? b.TIPOS : [], Fa = c ? c.logoPreto : null, Ga = c ? c.selo : null;
function Ha(cb) { for (var db = 0; db < Ea.length; db++) if (Ea[db].id === cb) return Ea[db]; return Ea[0] || { cor: "#eee", forte: "#999", nome: cb, curto: cb }; }
function Ia(cb) { var db = Ha(cb); return '<i class="chipc" style="background:' + db.cor + ";border-color:" + db.forte + '"></i>'; }
function Ja(cb) { return cb ? Ha(cb.tipo) : Ha("comum"); }
function Ka(cb) {
var db = cb.pag, eb = B(db), fb = Da && Da.porParede[String(db.id)], gb = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + m(eb.W) + " " + m(eb.Hh) + '" preserveAspectRatio="xMidYMid meet">';
g(db.pecas).forEach(function (hb) {
var ib = fb && fb.mapa[hb.cod], jb = Ja(ib), kb = eb.sx(hb.x), lb = eb.sy(hb.y + hb.h), mb = "M" + m(kb) + " " + m(lb) + "h" + m(hb.w * 100) + "v" + m(hb.h * 100) + "h" + m(-hb.w * 100) + "z";
g(hb.furos).forEach(function (nb) { mb += "M" + m(eb.sx(nb.x)) + " " + m(eb.sy(nb.y + nb.h)) + "h" + m(nb.w * 100) + "v" + m(nb.h * 100) + "h" + m(-nb.w * 100) + "z"; });
gb += '<path fill-rule="evenodd" d="' + mb + '" style="fill:' + jb.cor + ";stroke:#555;stroke-width:.8" + '"/>';
});
if (fb) fb.pecas.forEach(function (hb) { hb.janelas.forEach(function (ib) { gb += '<polygon points="' + ib.pts.map(function (jb) { return m(eb.sx(jb[0])) + "," + m(eb.sy(jb[1])); }).join(" ") + '" style="fill:' + Ha(ib.tipo).forte + ';opacity:.85;stroke:#222;stroke-width:.6"/>'; }); });
g(db.vaos).forEach(function (hb) { gb += C(eb, hb.x, hb.y, hb.w, hb.h, "vao") + '<text class="vaoT" text-anchor="middle" x="' + m(eb.sx(hb.x + hb.w / 2)) + '" y="' + m(eb.sy(hb.y + hb.h / 2)) + '" dominant-baseline="central">' + i(hb.id) + "</text>"; });
g(db.pecas).forEach(function (hb) {
var ib = fb && fb.mapa[hb.cod], jb = E(hb), kb = hb.w < 0.3 ? 7 : 10;
gb += '<text class="nr" style="fill:#111" font-size="' + kb + '" x="' + m(eb.sx(jb[0])) + '" y="' + m(eb.sy(jb[1])) + '">' + i(ib && ib.codigo ? ib.codigo : hb.n) + "</text>";
});
g(db.fiadas).forEach(function (hb) { gb += '<text class="tl s" text-anchor="end" x="' + m(eb.sx(eb.x0 - 0.06)) + '" y="' + m(eb.sy(hb.y + hb.h / 2)) + '" dominant-baseline="central">' + hb.n + "ª</text>"; });
return gb + "</svg>";
}
function La(cb, db) {
var eb = Da && Da.porParede[String(cb.pag.id)], fb = eb && eb.mapa[db.cod], gb = Ja(fb);
return '<span class="pcz" style="background:' + gb.cor + ";border-color:" + gb.forte + '">' + i(db.n) + (fb && fb.codigo ? '<b>' + i(fb.codigo) + "</b>" : "") + "</span>";
}
function Ma(cb, db) { var eb = []; for (var fb = 0; fb < cb.length; fb += db) eb.push(cb.slice(fb, fb + db)); return eb.length ? eb : [[]]; }
var Na = Da ? Da.resumo : null, Oa = Na ? { F: Na.totalF, E: Na.totalE } : { F: 0, E: 0 };
var Pa = ma("Preparação", "Materiais, ferramentas e EPI", "livre", { corpo: function () {
var cb = function (eb, fb, gb) { return k(eb, fb, gb); };
var db = Aa([["Painéis Blocok 90 × 90 cm (placas para compra)", cb(V.placasCompra, 0, "un")], ["Peso das peças (maior peso do catálogo)", cb(V.pesoPecasKg, 0, "kg")], ["Concreto de preenchimento (pilaretes, vergas, cintas)", cb(V.concretoM3, 2, "m³")],
["Aço CA-50 / CA-60", cb(V.acoKg, 1, "kg")], ["Grampos de ligação", cb(V.grampos, 0, "un")], ["Tela de fibra de vidro" + Ba, cb(V.telaM, 1, "m")], ["Argamassa AC-III" + Ba, cb(V.acIIIkg, 1, "kg")], ["Selador" + Ba, cb(V.seladorL, 1, "L")],
["Peças F com fôrma removível (vêm de fábrica)", cb(Oa.F, 0, "un")], ["Peças E com eletroduto e caixa (vêm de fábrica)", Da && Da.eletrica.estado === "projetada" ? cb(Oa.E, 0, "un") : "aguardando projeto elétrico"]]);
return '<div class="cont"><h1><small>Preparação</small>Materiais, ferramentas e EPI</h1><div style="display:flex;gap:10mm"><div style="width:180mm"><h2>Materiais da obra (quantidades do cálculo)</h2>' + db +
'<div class="box">Argamassa de assentamento: o fabricante não publicou o produto nem o consumo; vale o parâmetro editável marcado <i>estimado</i>. Fôrma removível e desmoldante das peças F saem da fábrica: <b>não há retirada de EPS com maçarico ou soprador na obra.</b></div></div>' +
'<div style="width:100mm"><h2>Ferramentas e equipamentos ' + ca + '</h2><ul><li>Linha de náilon, nível de bolha e prumo; nível a laser (ou mangueira) para alinhar as fiadas</li><li>Misturador de argamassa</li><li>Serra/maquita com disco diamantado, para os cortes de ajuste</li><li>Vibrador de imersão de agulha fina, para o concreto das faixas</li><li>Escoras e gabarito de madeira para o fundo das vergas</li><li>Desempenadeira dentada, colher e espátula; carrinho para as peças</li><li>Esquadro e trena; giz ou lápis de carpinteiro para marcar</li></ul></div>' +
'<div style="width:90mm"><h2>EPI ' + ca + '</h2><ul><li>Capacete e botina de segurança</li><li>Óculos de proteção</li><li>Luvas</li><li>Protetor auricular</li><li>Máscara PFF2 no corte com disco</li></ul><div class="aten"><b>Atenção.</b> O EPS não deve ser queimado na obra: solta fumaça. Peça com EPS a retirar chega de fábrica já recortada (peça F).</div></div></div></div>';
} });
var Qa = ma("Preparação", "Recebimento e conferência das peças", "livre", { corpo: function () {
var cb = Da ? Da.resumo : null;
var db = { comum: cb ? cb.comuns : 0, recortada: cb ? cb.recortadas : 0, "F-PIL": cb ? cb.F["F-PIL"] : 0, "F-VER": cb ? cb.F["F-VER"] : 0, "F-CVE": cb ? cb.F["F-CVE"] : 0, "F-CIN": cb ? cb.F["F-CIN"] : 0, "F-ENC": cb ? cb.F["F-ENC"] : 0, E: cb ? cb.totalE : 0 };
var eb = '<table><tr><th style="width:12mm">Cor</th><th>Tipo de peça (a mesma legenda das pranchas de fabricação)</th><th class="n">Quant.</th></tr>' + Ea.map(function (fb) { return "<tr><td>" + Ia(fb.id) + "</td><td>" + i(fb.nome) + "</td><td class='n'>" + db[fb.id] + "</td></tr>"; }).join("") + "</table>";
return '<div class="cont"><h1><small>Preparação</small>Recebimento e conferência das peças</h1><div style="display:flex;gap:12mm"><div style="width:200mm"><h2>Cores e números</h2>' + eb +
'<p style="margin-top:2mm">Cada peça chega com o <b>número da paginação</b> (parede-ordem) e, se for especial, o <b>código de fábrica</b> (F001… peça com fôrma removível; E001… peça elétrica). A cor da etiqueta é a da tabela acima.</p></div>' +
'<div style="width:170mm"><h2>O que conferir no descarregamento</h2><ol><li>Contar as peças por tipo e cor e comparar com a tabela ao lado e com a tabela resumida (última página).</li><li>Conferir, em cada peça, o número gravado contra a prancha de paginação.</li><li>Nas peças F, ver se a fôrma removível está no lugar, com o puxador para o topo, e sem folga no recorte.</li><li>Nas peças E, ver as pontas macho e fêmea do eletroduto e a caixa no nicho; tampar as pontas até a montagem.</li><li>Rejeitar peça com face lascada, EPS exposto fora do recorte ou número ilegível; fotografar e avisar a fábrica.</li><li>Armazenar as peças apoiadas em piso nivelado, protegidas da chuva e de choques, perto de onde serão assentadas ' + ca + '.</li></ol>' +
'<div class="box">Peso de referência por peça cheia: ' + Object.keys(n).sort(function (fb, gb) { return fb - gb; }).map(function (fb) { return n[fb].peso + d + "kg (" + fb + d + "cm)"; }).join(", ") + ' — tabela de franqueado; confirmar com a fábrica.</div></div></div></div>';
} });
var Ra = [
{ n: 1, titulo: "Fundação e esperas", sub: "A base nivelada e as barras dos pilaretes no lugar",
frases: ["A parede parte de uma fundação nivelada e esquadrejada; nada na parede corrige a base depois.",
"As esperas de aço dos pilaretes saem da fundação com " + k(h(ga.pilarete).esperaFundacao, 2, "m") + " acima do piso e têm de estar nos eixos marcados antes da primeira fiada.",
"Tipo de fundação recomendado pelo cálculo: <b>" + l(h(M.fundacao).recomendacao) + "</b>; o projeto de fundação é específico e prevalece."],
aten: "Tolerância de nível e de esquadro da base: " + e + " (a definir pelo projeto de fundação).",
qt: Aa([["Pilaretes com espera (parede de referência)", k(ia.length, 0)], ["Barras de espera φ" + j(h(h(ga.aco).pilarete).bitola, 0) + " (" + j(h(h(ga.aco).pilarete).barras, 0) + " por pilarete)", k(ia.length * (h(h(ga.aco).pilarete).barras || 0), 0)],
["Comprimento de espera acima do piso", k(h(ga.pilarete).esperaFundacao, 2, "m")], ["Carga linear máx. na fundação", k(h(M.fundacao).qMax, 2, "kN/m")], ["Pilaretes na obra (todas as paredes)", k(g(P).reduce(function (cb, db) { return cb + g(h(h(db.pag).reforcos).pilaretes).filter(function (eb) { return eb.dono !== false; }).length; }, 0), 0)]]) },
{ n: 2, titulo: "Marcação", sub: "Eixo, vãos e pilaretes marcados sobre a fundação",
frases: ["Marcar na fundação o eixo da parede, as bordas de cada vão e os eixos dos pilaretes, como na prancha.",
"Conferir o comprimento e a diagonal do conjunto antes de assentar; a modulação é de " + k(0.9, 2, "m") + " mais junta de " + k((ga.junta || 0.015) * 1000, 0, "mm") + ".",
"Vão ou peitoril que não fecha com a altura da fiada deixa uma tira fina de peça, que quebra no corte: o ajuste é no projeto, não na obra."],
aten: null,
qt: Aa([["Comprimento da parede", k(R.comprimento, 2, "m")], ["Altura da parede", k(R.altura, 2, "m")], ["Vãos a marcar", k(g(R.vaos).length, 0)], ["Pilaretes a marcar", k(ia.length, 0)], ["Fiadas", k(ha.length, 0)]]) },
{ n: 3, titulo: "Primeira fiada", sub: "A fiada que dá o nível de toda a parede",
frases: ["Espalhar a argamassa de nivelamento (cerca de " + k((h(ga.argamassa).nivelamento || 0.02) * 100, 0, "cm") + ") e assentar a primeira fiada com linha, nível e prumo.",
"Peças inteiras nos trechos cegos; os recortes e as peças em L estão numerados na prancha e saem prontos do corte.",
"Junta de " + k((ga.junta || 0.015) * 1000, 0, "mm") + " cheia nos dois sentidos. A franquia acompanha esta fiada.",
"Equipe de " + k(aa, 0) + " profissionais, como na casa de Itacaré: um assenta e dois cortam, preparam e levam as peças " + ca + "."],
aten: null,
qt: Aa([["Peças da 1ª fiada", k(na.n, 0)], ["Inteiras / recortes", k(na.tipos.inteira, 0) + " / " + k((na.tipos.recorte || 0) + (na.tipos["recorte-L"] || 0), 0)], ["Peso das peças", k(na.peso, 0, "kg")], ["Argamassa de assentamento da parede" + Ba, k(T.argamassaM3, 3, "m³")]]) },
{ n: 4, titulo: "Fiadas seguintes e amarração", sub: "Meia peça, junta desencontrada, peça em L no canto do vão",
frases: ["A segunda fiada começa em meia peça ou recorte, e assim a junta vertical nunca fica alinhada com a da fiada de baixo; transpasse mínimo de " + k(o.transpasseMin * 100, 0, "%") + " da peça.",
"Assentar na ordem da numeração e retirar a argamassa que vaza da junta ainda fresca, até 1 cm de profundidade, para o tratamento posterior.",
"No canto de cada vão entra peça em L (em laranja), de modo que nenhuma junta chegue ao canto da porta ou da janela.",
k(ha.length, 0) + " fiadas de 90" + d + "cm levam a parede a " + k(R.altura, 2, "m") + " (na casa de Itacaré, 3 fiadas até a laje); ritmo de referência de até " + k($, 0) + " fiadas por dia na mesma parede" + Ba + " e cerca de " + k(ba, 2, "m²") + " por dia para a equipe, em várias paredes" + Ba + "; esta parede leva " + k(_, 0) + " " + (_ === 1 ? "dia" : "dias") + " de assentamento" + Ba + "."],
aten: "Peça de uma fiada nunca fica sobre a junta vertical da fiada de baixo.",
qt: Aa([["Peças das fiadas 2 a " + ha.length, k(oa.n, 0)], ["Em L (cantos de vão)", k(oa.tipos["recorte-L"], 0)], ["Peso das peças", k(oa.peso, 0, "kg")], ["Menor transpasse obtido", k(h(R.validacao).menorTranspasse, 3, "m") + " (mín. " + j(h(R.validacao).transpasseMin, 3) + d + "m)"], ["Dias de assentamento" + Ba, k(_, 0)]]) },
{ n: 5, titulo: "Cantos e encontros em T", sub: "Amarração alternada nos cantos; grampo no T",
frases: ["Nos cantos as duas paredes se entrelaçam: numa fiada passa uma, na seguinte passa a outra (as pontas em azul e em marrom alternam por fiada).",
"O encontro em T segue a mesma ideia; onde não dá para entrelaçar, usar grampo de ligação a cada fiada, ancorado " + k(o.ancoragemLigacao * 100, 0, "cm") + " no mínimo.",
"Os pilaretes de canto e de encontro ficam nessas pontas; o espaçamento entre elementos estruturais não passa de " + k(o.espacamentoEstruturaMax, 1, "m") + "."],
aten: null,
qt: Aa([["Extremidade inicial / final", i((h(R.ini).tipo || "—") + " / " + (h(R.fim).tipo || "—"))], ["Grampos de ligação (parede de referência)", k(T.grampos, 0)], ["Grampos de ligação (obra)", k(V.grampos, 0)], ["Ancoragem do grampo", k(o.ancoragemLigacao * 100, 0, "cm") + " (mín.)"]]) },
{ n: 6, titulo: "Vergas e contravergas", sub: "Escorar, retirar o EPS da faixa, armar e concretar",
frases: ["As vergas e as contravergas ficam embutidas na própria peça, no lugar do EPS, como na casa de Itacaré. Escorar o fundo de cada verga antes de concretar.",
"Retrair o EPS na faixa marcada na prancha, posicionar a armadura do quadro ao lado e concretar; as faces da peça servem de fôrma.",
"A verga avança de cada lado do vão o maior valor entre " + k(h(ga.verga).apoioMin * 100, 0, "cm") + " e " + k(h(ga.verga).apoioFrac * 100, 0, "%") + " do vão; a contraverga, entre " + k(h(ga.contraverga).apoioMin * 100, 0, "cm") + " e " + k(h(ga.contraverga).apoioFrac * 100, 0, "%") + ". Vão acima de " + k(h(ga.verga).vaoMaxVerga, 2, "m") + " é viga, com armadura própria."],
aten: "Só retirar o escoramento depois da cura do concreto, conforme o projeto.",
qt: Aa([["Vergas / contravergas", k(g(fa.vergas).length, 0) + " / " + k(g(fa.contravergas).length, 0)], ["Escoras (uma por verga)", k(T.escoramentoVergas, 0)],
["Armadura (calculada) da verga", va.length && va[0].armadura ? i(va[0].armadura) + (za(va[0]) ? "; estribos " + za(va[0]) : "") : e], ["Aço de vergas e contravergas", k(qa.kg, 1, "kg")], ["Concreto C" + j(h(M.parametros).fck, 0) + " (aprox.)", k(sa, 3, "m³")]]) },
{ n: 7, titulo: "Pilaretes e cinta", sub: "Com a parede no topo: armar e concretar em camadas",
frases: ["Com a parede montada até o topo, conferir o prumo e retrair o EPS das faixas dos pilaretes e da cinta de respaldo; as faces da peça ficam como fôrma, sem madeira.",
"Retrair o EPS de preferência com soprador térmico (a obra de Itacaré usou maçarico): o EPS solta fumaça, então trabalhar com o ambiente ventilado, máscara com filtro para vapores, óculos e luvas " + ca + ".",
"Armar os pilaretes sobre as esperas da fundação e a cinta com a armadura do quadro; concretar em camadas, adensando.",
"Pilarete de peça de 20 cm recebe a laje e leva 4 barras; nas peças de 13 e 15 cm o pilarete só trava a parede ao vento."],
aten: null,
qt: Aa([["Pilaretes (parede de referência)", k(ia.length, 0)], ["Armadura do pilarete", ya() ? i(ya()) + (wa[0].estrutural ? "; estribos φ" + j(h(M.parametros).estribo, 1) : (za(wa[0]) ? "; estribos " + za(wa[0]) : "")) : e],
["Armadura da cinta", xa && xa.armadura ? i(xa.armadura) + (za(xa) ? "; estribos " + za(xa) : "") : e], ["Aço de pilaretes e estribos / cinta", k(pa.kg, 1, "kg") + " / " + k(ra.kg, 1, "kg")], ["Concreto de pilaretes e cinta (por diferença)", k(ua, 3, "m³")], ["Concreto total da parede", k(ta, 3, "m³")]]) },
{ n: 8, titulo: "Instalações", sub: "O tubo passa pelo núcleo de EPS, entre as faixas de concreto",
frases: ["O núcleo de EPS comporta tubos até o diâmetro máximo de cada espessura, como no corte ao lado.",
"Para o tubo, furar o EPS com um pedaço de tubo de PVC ou com a própria tubulação; para caixa e ramal, cortar a face com serra (maquita) e retrair o EPS com soprador térmico.",
"Não furar nem rasgar as faixas de concreto armado (pilaretes, vergas e cinta): a tubulação passa pelo EPS, entre elas.",
"Fechar o rasgo com AC-III e tela de fibra de vidro, como a junta " + ca + ", e passar as instalações antes do tratamento das juntas."],
aten: null, ilus: H(da),
qt: Aa(Object.keys(n).sort(function (cb, db) { return cb - db; }).map(function (cb) { return ["Peça de " + cb + " cm" + (+cb === da ? " (esta parede)" : ""), "tubo até " + n[cb].tuboMax + d + "mm"]; })) },
{ n: 9, titulo: "Tratamento de juntas", sub: "Sequência do vídeo oficial Blocok Original (11/06/2026)",
lista: ["Só depois de concretar a laje e retirar as escoras (sem laje: depois da cura da cinta).", "Junta de 1,5 cm entre as peças, tratada com argamassa AC-III, como na casa de Itacaré.", "Raspar a junta até 0 a 1 cm de profundidade (feito no assentamento, com a argamassa fresca).", "Quebrar a quina de 90° das bordas com ponteira triangular.",
"Desbastar 2,5 a 3 cm de cada lado da junta, com maquita e disco flap, para abrir os poros do microconcreto.", "Limpar o pó com trincha seca.", "Selar a junta e 2,5 cm de cada lado com selador diluído 1:1 (no vídeo, “Prepara Certo”).",
"Aplicar argamassa AC-III aditivada com espátula, em três movimentos, no interior da junta e 2,5 a 3 cm de cada lado.", "Assentar a tela de fibra de vidro centralizada na junta, sem dobras; na vertical, deixar sobra para sobrepor à horizontal.",
"Segunda demão de AC-III escondendo a tela; retirar o excesso."],
aten: "Fase seguinte só depois de seco: massa e pintura.",
qt: (function () { var cb = h(T.tratamento); return Aa([["Juntas por face (parede de referência)", k(cb.juntaPorFaceM, 1, "m")], ["Tela de fibra de vidro" + Ba, k(cb.telaM, 1, "m")], ["Argamassa AC-III" + Ba, k(cb.acIIIkg, 1, "kg")], ["Selador" + Ba, k(cb.seladorL, 2, "L")], ["Faces tratadas", k(cb.faces, 0)]]); })() },
{ n: 10, titulo: "Acabamento", sub: "Massa e pintura sobre o painel; sem chapisco nem reboco",
frases: ["Com as juntas tratadas e secas, aplicar a massa corrida em camada fina, porque a face da placa é lisa e regular, e depois a pintura.",
"O painel dispensa chapisco, emboço e reboco; a superfície recebe o acabamento direto.",
"Cerâmica e azulejo vão colados direto na placa, sem reboco; argamassa colante AC-III " + ca + ", porque o fabricante não especifica."],
aten: null,
qt: Aa([["Área líquida da parede (sem vãos)", k(T.areaLiquida, 2, "m²")], ["Área líquida da obra", k(V.areaLiquida, 2, "m²")], ["Consumo de massa e tinta", e]]) }
];
Ra.forEach(function (cb) { cb.pagina = ma("Etapas de montagem", "Etapa " + cb.n + " — " + cb.titulo, "etapa", { etapa: cb.n }); });
P.forEach(function (cb) {
var db = cb.pag, eb = a.montagem(db).diasAssentamento;
ma("Sequência por parede", "Parede " + db.id + (cb.nome ? " — " + cb.nome : "") + ": fiada a fiada", "livre", { corpo: function () {
var fb = g(db.fiadas).length, gb = g(db.fiadas).map(function (hb) {
var ib = g(db.pecas).filter(function (jb) { return jb.fiada === hb.n; }).sort(function (jb, kb) { return jb.x - kb.x; });
return "<tr><td class='n' style='width:20mm'><b>" + hb.n + "ª</b></td><td class='n' style='width:22mm'>" + k(hb.y + hb.h, 2, "m") + "</td><td>" + ib.map(function (jb) { return La(cb, jb); }).join(" ") + "</td><td class='n' style='width:14mm'>" + ib.length + "</td></tr>";
}).join("");
return '<div class="cont"><h1><small>Sequência por parede</small>Parede ' + i(db.id) + (cb.nome ? " — " + i(cb.nome) : "") + '</h1>' +
(fb <= 12 ? '<div class="elv" style="height:120mm;border:.25mm solid #d5dde3;border-radius:1.5mm;padding:1mm;margin-bottom:3mm">' + Ka(cb) + "</div>" : "") +
"<table><tr><th>Fiada</th><th class='n'>Topo (m)</th><th>Peças, da esquerda para a direita (nº da paginação; em destaque o código de fábrica)</th><th class='n'>Peças</th></tr>" + gb + "</table>" +
'<p style="margin-top:2mm;font-size:9.5pt">Assentar de baixo para cima e da esquerda para a direita, com junta de ' + k(ga.junta * 1000, 0, "mm") + ' cheia e a amarração indicada na prancha (a junta nunca fica alinhada com a da fiada de baixo). Estimativa: ' + k(fb, 0) + " fiadas, " + k(eb, 0) + " " + (eb === 1 ? "dia" : "dias") + " de assentamento" + Ba + ".</p></div>";
} });
});
ma("Peças de fábrica F", "Peças F: sacar a fôrma, armar e concretar", "livre", { corpo: function () {
var cb = R, db = h(ga.pilarete).largura || 0.2, eb = 120, fb = 120, gb = 20, hb = 30, ib = gb + (eb - db * 100 * 1.3) / 2, jb = db * 100 * 1.3;
var kb = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 210" preserveAspectRatio="xMidYMid meet"><g font-family="Segoe UI,Arial" font-size="9">' +
'<text x="20" y="14" class="tl b">1  Peça F assentada</text><rect x="20" y="30" width="120" height="120" style="fill:' + Ha("F-PIL").cor + ';stroke:#555"/><rect x="' + ib + '" y="30" width="' + jb + '" height="120" style="fill:' + Ha("F-PIL").forte + ';stroke:#222"/><rect x="' + (ib + jb / 2 - 6) + '" y="24" width="12" height="6" style="fill:#fff;stroke:#222"/>' +
'<text x="190" y="14" class="tl b">2  Sacar a fôrma para cima</text><rect x="190" y="60" width="120" height="120" style="fill:' + Ha("F-PIL").cor + ';stroke:#555"/><rect x="' + (190 + ib - 20) + '" y="60" width="' + jb + '" height="120" style="fill:#fff;stroke:#555;stroke-dasharray:4 3"/><rect x="' + (190 + ib - 20) + '" y="14" width="' + jb + '" height="120" style="fill:' + Ha("F-PIL").forte + ';opacity:.85;stroke:#222"/><line x1="' + (190 + ib - 20 + jb + 14) + '" y1="110" x2="' + (190 + ib - 20 + jb + 14) + '" y2="20" style="stroke:#c8761a;stroke-width:2.4"/><polygon points="' + (190 + ib - 20 + jb + 14) + ",14 " + (190 + ib - 20 + jb + 9) + ",24 " + (190 + ib - 20 + jb + 19) + ',24" style="fill:#c8761a"/>' +
'<text x="360" y="14" class="tl b">3  Armar e concretar</text><rect x="360" y="30" width="120" height="120" style="fill:' + Ha("F-PIL").cor + ';stroke:#555"/><rect x="' + (360 + ib - 20) + '" y="30" width="' + jb + '" height="120" style="fill:#c9c9c9;stroke:#222"/>' + [0.3, 0.7].map(function (mb) { return '<circle cx="' + (360 + ib - 20 + jb * mb) + '" cy="60" r="3" style="fill:#111"/><circle cx="' + (360 + ib - 20 + jb * mb) + '" cy="120" r="3" style="fill:#111"/>'; }).join("") + '</g></svg>';
var lb = ["Conferir o prumo e o nível da peça F já assentada; soltar o puxador no topo.", "Sacar a fôrma para cima, sem bater nas faces. O desmoldante aplicado de fábrica solta a fôrma sem arrancar a face.", "Limpar o recorte; retirar resíduo de desmoldante que ficou nas faces.",
"Escorar o fundo da verga (peças F-VER) antes de concretar.", "Posicionar a armadura e os espaçadores de cobrimento conforme a prancha de aço; nos pilaretes, amarrar nas esperas da fundação.", "Concretar em camadas e adensar com vibrador de agulha fina; as duas faces de microconcreto são a fôrma do concreto.", "Guardar a fôrma limpa para devolver à fábrica " + ca + "."];
return '<div class="cont"><h1><small>Peças de fábrica F</small>Sacar a fôrma, armar e concretar</h1><div class="ilus" style="position:relative;left:0;top:0;width:380mm;height:80mm;margin-bottom:3mm">' + kb + '</div><div style="display:flex;gap:10mm"><div style="width:230mm"><ol>' + lb.map(function (mb) { return "<li>" + mb + "</li>"; }).join("") + "</ol></div>" +
'<div style="width:140mm"><div class="aten"><b>Atenção.</b> Na obra <b>não se retira EPS</b> nas peças F: o recorte e a fôrma vêm de fábrica. Material da fôrma e do desmoldante: a definir pela fábrica ' + e + '. Peça F é numerada (F001…) e tem a cor do reforço na prancha de fabricação.</div><div class="box">Esta obra: <b>' + k(Oa.F, 0) + " peças F</b>" + (Na ? " (" + k(Na.F["F-PIL"], 0) + " pilarete, " + k(Na.F["F-VER"], 0) + " verga, " + k(Na.F["F-CVE"], 0) + " contraverga, " + k(Na.F["F-CIN"], 0) + " cinta, " + k(Na.F["F-ENC"], 0) + " enchimento)" : "") + " e " + k(Na ? Na.volumeEpsM3 * 1000 : null, 0, "L") + " de EPS que deixa de ser retirado na obra.</div></div></div></div>";
} });
var Sa = Da ? Da.pecas : [];
Ma(Sa, 56).forEach(function (cb, db, eb) {
ma("Peças de fábrica F", "Lista de peças F" + (eb.length > 1 ? " (" + (db + 1) + "/" + eb.length + ")" : ""), "livre", { corpo: function () {
function fb(hb) {
return "<table style='white-space:nowrap'><tr><th>Nº</th><th>Parede</th><th>Peça</th><th class='n'>Fiada</th><th>Reforço</th><th class='n'>Recorte (cm)</th><th class='n'>EPS (L)</th></tr>" + hb.map(function (ib) {
return "<tr><td><span class='pcz' style='background:" + Ha(ib.tipo).cor + ";border-color:" + Ha(ib.tipo).forte + "'><b style='margin:0'>" + i(ib.codigo) + "</b></span></td><td>" + i(ib.parede) + "</td><td>" + i(ib.cod || "—") + "</td><td class='n'>" + ib.fiada + "</td><td>" + ib.janelas.map(function (jb) { return i(jb.ref); }).join(" + ") + "</td><td class='n'>" + ib.janelas.map(function (jb) { return j(jb.w * 100, 0) + "×" + j(jb.h * 100, 0); }).join(" + ") + "</td><td class='n'>" + j(ib.volumeEpsM3 * 1000, 1) + "</td></tr>";
}).join("") + "</table>";
}
var gb = Math.ceil(cb.length / 2);
return '<div class="cont"><h1><small>Peças de fábrica F</small>Lista de peças F ' + (eb.length > 1 ? "(" + (db + 1) + "/" + eb.length + ")" : "") + '</h1><div style="display:flex;gap:8mm"><div style="width:186mm">' + fb(cb.slice(0, gb)) + '</div><div style="width:186mm">' + fb(cb.slice(gb)) + "</div></div></div>";
} });
});
ma("Peças de fábrica E", "Peças E: eletroduto, caixa e encaixe macho/fêmea", "livre", { corpo: function () {
var cb = Da ? Da.eletrica : { estado: "aguardando", mensagem: "Aguardando projeto elétrico." }, db = Ha("E");
var eb = db.cor, fb = "#1971C2";
function gb(lb, mb, nb) { return '<circle cx="' + mb + '" cy="' + nb + '" r="11" style="fill:#fff;stroke:' + fb + ';stroke-width:2"/><text x="' + mb + '" y="' + (nb + 5) + '" text-anchor="middle" style="font-size:14px;font-weight:700;fill:' + fb + '">' + lb + "</text>"; }
function hb(lb, mb, nb, ob, pb, qb) { return '<line x1="' + nb + '" y1="' + mb + '" x2="187" y2="' + ob + '" style="stroke:#444;stroke-width:1.2"/><circle cx="' + nb + '" cy="' + mb + '" r="2.5" style="fill:#444"/>' + gb(lb, 198, ob) + '<text x="218" y="' + (ob - 2) + '" style="font-size:14px;font-weight:700;fill:#222">' + pb + '</text><text x="218" y="' + (ob + 15) + '" style="font-size:12.5px;fill:#444">' + qb + "</text>"; }
var ib = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 354" preserveAspectRatio="xMidYMid meet"><g font-family="Segoe UI,Arial">' +
'<rect x="20" y="10" width="140" height="150" style="fill:' + eb + ';stroke:#444;stroke-width:1.5"/><rect x="20" y="164" width="140" height="150" style="fill:' + eb + ';stroke:#444;stroke-width:1.5"/>' +
'<text x="30" y="28" style="font-size:12px;font-weight:700;fill:#333">PEÇA QUE CHEGA</text><text x="182" y="34" style="font-size:12px;font-weight:700;fill:#444">desce</text><text x="30" y="304" style="font-size:12px;font-weight:700;fill:#333">PEÇA JÁ ASSENTADA</text>' +
'<rect x="80" y="44" width="16" height="30" style="fill:#fff;stroke:' + fb + ';stroke-width:2"/><line x1="88" y1="74" x2="88" y2="158" style="stroke:' + fb + ';stroke-width:3"/><line x1="88" y1="170" x2="88" y2="262" style="stroke:' + fb + ';stroke-width:3"/>' +
'<rect x="80" y="130" width="16" height="30" style="fill:none;stroke:' + fb + ';stroke-width:2;stroke-dasharray:5 3"/><circle cx="88" cy="166" r="6" style="fill:' + fb + '"/>' +
'<path d="M172 12 L172 52 M164 44 L172 54 L180 44" style="fill:none;stroke:#444;stroke-width:2"/>' +
hb(1, 58, 98, 58, "Caixa 4x2 ou 4x4", "já no nicho da peça; não se rasga a peça na obra") +
hb(2, 108, 90, 118, "Eletroduto embutido", "sai de fábrica dentro da peça, de ponta a ponta") +
hb(3, 148, 98, 178, "FÊMEA (borda de baixo)", "da peça que chega: o encaixe aberto") +
hb(4, 166, 94, 238, "MACHO (borda de cima)", "da peça já assentada: a ponta que sobe") +
'<text x="20" y="332" style="font-size:12.5px;fill:#444">Lado a lado: macho na borda da DIREITA, fêmea na borda da ESQUERDA.</text><text x="20" y="348" style="font-size:12.5px;fill:#444">A montagem é sempre de baixo para cima.</text></g></svg>';
var jb = cb.estado === "projetada" ? (function () {
var lb = []; Da.todas.forEach(function (mb) { if (!mb.eletrica) return; lb.push("<tr><td><b>" + i(mb.codigo) + "</b></td><td>" + i(mb.parede) + "</td><td>" + i(mb.cod || "—") + "</td><td class='n'>" + mb.fiada + "</td><td>" + mb.eletrica.caixas.map(function (nb) { return i(nb.tipo) + " em " + j(nb.lx * 100, 1) + ";" + j(nb.ly * 100, 1) + d + "cm"; }).join(" · ") + "</td><td>" + mb.eletrica.eletrodutos.map(function (nb) { return i(nb.id) + ": " + kb(nb.ponta0, nb.borda0) + " → " + kb(nb.ponta1, nb.borda1); }).join("<br>") + "</td></tr>"); });
return "<table><tr><th>Nº</th><th>Parede</th><th>Peça</th><th class='n'>Fiada</th><th>Caixas (posição na peça x;y)</th><th>Eletrodutos (ponta início → ponta fim)</th></tr>" + lb.slice(0, 22).join("") + "</table>" + (lb.length > 22 ? '<p class="est">Mais ' + (lb.length - 22) + " peça(s): ver o quadro de fabricação das pranchas.</p>" : "");
})() : '<div class="aten"><b>' + i(cb.mensagem) + "</b></div>";
function kb(lb, mb) { return lb === "macho" ? "macho (" + (mb === "topo" ? "cima" : "direita") + ")" : (lb === "fêmea" ? "fêmea (" + (mb === "base" ? "baixo" : "esquerda") + ")" : (lb === "caixa" ? "caixa" : "espera")); }
return '<div class="cont"><h1><small>Peças de fábrica E</small>Eletroduto e caixa já embutidos</h1><div style="display:flex;gap:10mm"><div style="width:215mm;height:136mm"><div class="ilus" style="position:relative;left:0;top:0;width:215mm;height:132mm">' + ib + '</div></div><div style="width:155mm"><ol>' +
"<li>A peça E chega com a caixa 4x2/4x4 no nicho e o eletroduto embutido; não se rasga a peça na obra.</li><li>Montagem de baixo para cima e da esquerda para a direita: o <b>macho</b> fica na borda de cima ou da direita da peça já assentada e a <b>fêmea</b> na borda de baixo ou da esquerda da peça que chega.</li><li>Encaixar a fêmea sobre o macho ao descer a peça; conferir a continuidade passando um fio-guia antes de concretar.</li><li>Fechar a junta sem deixar argamassa entrar no eletroduto; tampar as pontas até a montagem.</li><li>Nunca cortar o eletroduto: se a caixa estiver fora de lugar, avisar a fábrica e o projetista elétrico.</li></ol>" +
'<div class="box">Caixa 4x2: nominal 4 × 2 pol (cerca de 10,2 × 5,1 cm), 4x4: 4 × 4 pol; conferir no catálogo do fabricante da caixa. O projeto elétrico define a posição de cada caixa e o diâmetro dos eletrodutos.</div></div></div><h2>Peças E desta obra</h2>' + jb + "</div>";
} });
ma("Cobertura e respaldo", "Topo inclinado e cinta de respaldo", "livre", { corpo: function () {
var cb = P.filter(function (fb) { return g(fb.pag.perfil).length; });
var db = { dividir: "as duas últimas fiadas dividem a sobra por igual (nenhuma fica abaixo do mínimo de recorte)", cinta: "só fiadas inteiras; a sobra de altura vai para a cinta de respaldo, que cresce", topo: "uma só fiada recortada no topo, com o mínimo de recorte; a de baixo cede o que falta" }[(ga.fiadaAcerto || (R.acerto) || "dividir")] || "";
var eb = cb.length ? '<div class="ilus" style="position:relative;left:0;top:0;width:380mm;height:88mm;margin-bottom:3mm">' + Ka(cb[0]) + "</div>" : "";
return '<div class="cont"><h1><small>Cobertura e respaldo</small>Topo inclinado e cinta de respaldo</h1>' + eb + '<div style="display:flex;gap:10mm"><div style="width:190mm"><h2>Cinta de respaldo</h2><p>A cinta de respaldo é o topo da parede: o EPS é retirado na faixa de ' + k(h(ga.cinta).altura * 100, 0, "cm") + ' (peças F-CIN, já recortadas de fábrica), armada e concretada com a parede no topo. Ela amarra as paredes, recebe a laje ou o telhado e fecha o respaldo.</p><p>Quando a altura da parede não fecha em fiadas de 90 cm, o motor aplica o acerto escolhido para esta obra: ' + i(db) + ".</p></div>" +
'<div style="width:180mm"><h2>Topo inclinado (parede sob telhado)</h2>' + (cb.length ? "<p>Paredes com topo inclinado nesta obra: <b>" + cb.map(function (fb) { return i(fb.pag.id); }).join(", ") + "</b>. As fiadas sobem até a altura máxima; as peças que passam do telhado são cortadas na inclinação (peças recortadas, numeradas na prancha) e a cinta acompanha a inclinação do telhado. Ponta menor que o recorte mínimo vira <b>enchimento</b> (F-ENC) moldado junto com a cinta.</p>" : "<p>Nenhuma parede desta obra tem topo inclinado; a cinta de respaldo é horizontal. Em paredes sob telhado de uma água ou duas águas, as peças do topo chegam cortadas na inclinação do telhado e a cinta acompanha essa inclinação.</p>") + "</div></div></div>";
} });
ma("Referências", "Ensaios declarados pelo fabricante", "livre", { corpo: function () {
return '<div class="cont"><h1><small>Referências</small>Ensaios declarados pelo fabricante</h1><div style="display:flex;gap:12mm"><div style="width:250mm"><p>Segundo o site oficial da franquia Blocok, o sistema foi ensaiado no <b>LAEES/DEES, Escola de Engenharia da UFMG</b>, com interveniência da Fundação Christiano Ottoni (FCO), com referência às <b>NBR 15575, NBR 11675 e NBR 16868</b> (“dentre outras”). Ensaios declarados:</p><ul style="columns:2">' +
["corpo mole", "corpo duro", "fechamento brusco", "ações de portas", "assentamento de cerâmica", "peças suspensas", "compressão excêntrica", "calor e choque térmico", "estanqueidade"].map(function (cb) { return "<li>" + cb + "</li>"; }).join("") + '</ul><div class="aten"><b>Atenção.</b> São ensaios <b>declarados pelo fabricante</b>. O site não publica resultados numéricos nem o número do laudo; por isso nenhum valor de ensaio entra neste manual nem nos cálculos. O painel é tratado como <b>vedação</b>: a estrutura são os pilaretes, vergas e cintas de concreto armado.</div><p>Franquia Blocok — fonte: franquiablocok.com.br, consultado em 20/12/2026.</p></div>' +
(Ga ? '<div style="width:90mm;text-align:center"><img src="' + Ga + '" style="width:80mm;height:80mm"></div>' : "") + "</div></div>";
} });
ma("Fecho", "Tabela resumida da obra", "tabela");
var Ta = la.length;
function Ua(cb) {
var db = [["#bcd9ee", p, "Peças da etapa"], ["#ecdcb8", q, "Pontas das fiadas pares"], ["#f8dcb6", t, "Peça em L (canto de vão)"], ["#dde1e4", "#aeb7bd", "Já montado"], ["#fff", "#c3ccd2", "Ainda não montado (tracejado)"],
["rgba(63,120,24,.45)", r, "Pilarete (concreto)"], ["rgba(200,118,26,.5)", t, "Verga / contraverga"], ["rgba(111,95,72,.5)", q, "Cinta de respaldo"], ["#fff", "#55616a", "Vão (porta / janela)"]];
return '<div class="' + cb + '">' + db.map(function (eb) { return '<div><i style="background:' + eb[0] + ";border-color:" + eb[1] + '"></i>' + eb[2] + "</div>"; }).join("") + "</div>";
}
function Va(cb, db, eb) {
var fb = '<div class="rod"><div class="lg">RA ENGENHARIA ESPECIAL' + (Fa ? '<img src="' + Fa + '" alt="Blocok Paredes Prontas">' : "") + '</div><div class="tt"><div class="obra">' + i(ka) + '</div><div class="tit">' + i(cb.titulo) + "</div></div>" +
'<div class="sec"><b>' + i(cb.secao) + "</b><br>Mesma vista em todas as páginas</div>" +
'<div class="doc">' + i(X.numero || "") + (X.revisao ? " · Revisão " + i(X.revisao) : "") + (X.data ? " · " + i(X.data) : "") + "<br>RT " + (ja ? i(ja) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') + "</div>" +
'<div class="np"><b>' + cb.n + "</b><small>de " + Ta + "</small></div></div>";
return '<div class="pg" id="p' + cb.n + '" data-tipo="' + cb.tipo + '">' + (Fa ? '<div class="wm" data-marca="blocok" style="background-image:url(' + Fa + ')"></div>' : "") + db + (eb ? Ua("legenda-fixa") : "") + '<div class="mold"></div>' + fb + "</div>";
}
function Wa(cb) {
var db = [W.nome, W.local].filter(Boolean).map(function (fb) { return l(fb); }).join(" — ") || e;
var eb = '<div class="capa"><div class="faixa"><div class="l1">' + (Y.empresa ? i(Y.empresa) : "RA ENGENHARIA ESPECIAL") + '' + (Fa ? '<img src="' + Fa + '" alt="Blocok Paredes Prontas"><span style="font-size:8pt;font-weight:400;display:block;margin-top:1mm">Blocok Paredes Prontas</span>' : "") + '</div><div class="rod2">Manual de montagem para a equipe de obra<br>Alvenaria de painéis Blocok</div></div>' +
'<div class="lin"></div><div class="lin2"></div>' +
'<div class="tx"><div class="sup">Manual de montagem</div><div class="t1">Alvenaria Blocok<br>' + l(W.nome) + '</div><div class="t2">' + Ra.length + " etapas, da fundação ao acabamento, para a equipe que assenta os painéis" + "</div>" + (M.ok === false ? '<div style="margin-top:4mm;font-size:10pt;font-weight:600;color:#a3352b;border:.5mm solid #a3352b;padding:2mm 3mm">Atenção: o cálculo desta revisão tem itens não atendidos (ver o memorial). Manual não liberado para a obra.</div>' : "") + "</div>" +
'<div class="hero">' + G(S, R, 99, { estado: function (fb) { return fb.tipo === "recorte-L" ? "alvoL" : "alvo"; } }) + "</div>" +
'<div class="t3"><b>Obra:</b> ' + db + (W.cliente ? " · <b>Cliente:</b> " + l(W.cliente) : "") + "<br><b>Responsável técnico:</b> " + (ja ? i(ja) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') +
"<br><b>Esta edificação:</b> " + k(P.length, 0) + " paredes, " + k(V.pecas, 0) + " peças, " + k(V.areaLiquida, 1, "m²") + " de parede.</div>" +
'<div class="rv"><div>Documento<b>' + (X.numero ? i(X.numero) : e) + '</b></div><div>Revisão<b>' + (X.revisao ? i(X.revisao) : e) + '</b></div><div>Data<b>' + (X.data ? i(X.data) : (M.data ? i(String(M.data).split("-").reverse().join("/")) : e)) + '</b></div><div>Formato<b>A3 · ' + Ta + " páginas</b></div></div></div>";
return '<div class="pg capa" id="p' + cb.n + '" data-tipo="capa">' + eb + "</div>";
}
function Xa(cb) {
var db = '<div class="cont"><h1><small>Sumário</small>As etapas, na ordem da obra</h1><div class="sum" style="width:260mm">', eb = null;
la.forEach(function (fb) { if (fb.n <= 2) return; if (fb.secao !== eb) { eb = fb.secao; db += '<div class="s">' + i(eb) + "</div>"; } db += '<div class="i">' + i(fb.titulo) + "<span></span><b>" + fb.n + "</b></div>"; });
db += '</div><div style="position:absolute;left:280mm;top:34mm;width:100mm"><div class="box"><b>Documentos que este manual acompanha (e não substitui):</b><br>· Pranchas do projeto executivo: paginação peça a peça de cada parede, vergas, pilaretes, armaduras;<br>· Memorial de cálculo da edificação em Blocok;<br>· Projeto da fundação.</div>' +
'<div class="box"><b>Fora deste manual:</b> projeto de fundação, esquadrias, laje e cobertura, instalações hidráulicas e elétricas.</div></div></div>';
return Va(cb, db, false);
}
function Ya(cb) {
var db = Ra.map(function (fb) { return "<li>" + i(fb.titulo) + " <em style='color:" + q + ";font-style:normal'>(p. " + fb.pagina.n + ")</em></li>"; }).join("");
var eb = '<div class="cont"><h1><small>Como ler este manual</small>Cores, números e convenções</h1><div style="display:flex;gap:12mm">' +
'<div style="width:170mm"><h2>Cores (as mesmas em todas as páginas)</h2>' + Ua("legenda") +
"<h2>Em cada etapa</h2><p>A ilustração mostra sempre a <b>mesma parede, do mesmo ponto de vista</b>: as peças e faixas da etapa em cor, o que já foi montado em cinza e o que ainda falta em traço pontilhado. Abaixo, o que fazer e, ao lado, as quantidades da etapa.</p></div>" +
'<div style="width:110mm"><h2>Parede de referência e números das peças</h2><p>As ilustrações usam a parede <b>' + i(R.id) + (R.nome ? " — " + i(R.nome) : "") + "</b>, a de maior número de peças (" + k(g(R.pecas).length, 0) + "); as outras seguem o mesmo procedimento. O número dentro de cada peça é o da prancha: assentar na ordem da numeração. Peças cortadas (recortes e peças em L) chegam prontas e numeradas.</p>" +
"<h2>Prazos e consumos</h2><p>Consumo de argamassa, consumo do tratamento de juntas e fiadas por dia ainda não foram publicados pelo fabricante: os valores marcados <i>estimado</i> são parâmetros editáveis. A <b>" + k(_, 0) + " " + (_ === 1 ? "dia" : "dias") + " de assentamento</b> desta parede são " + k(ha.length, 0) + " fiadas a " + k($, 0) + " por dia" + Ba + ".</p>" +
"<h2>De onde vem a sequência</h2><p>Da obra real de Itacaré/BA, construída com Blocok (MARTINS et al., Brazilian Journal of Development, v. 10, n. 11, 2024), e do site oficial da Blocok. O que é escolha da RA vem marcado " + ca + ".</p></div>" +
'<div style="width:80mm"><h2>Ordem das etapas</h2><ol style="font-size:9.8pt">' + db + "</ol></div></div></div>";
return Va(cb, eb, false);
}
function Za(cb) {
var db = '<div class="etapa-cab"><div class="num"><small>ETAPA</small><b>' + cb.n + "</b></div><div><h1>" + i(cb.titulo) + '</h1><div class="sub">' + i(cb.sub) + "</div></div></div>" +
'<div class="ilus">' + (cb.ilus || G(S, R, cb.n)) + "</div>" +
'<div class="txt">' + (cb.lista ? '<ol style="columns:2;column-gap:10mm;font-size:10pt">' + cb.lista.map(function (eb) { return "<li>" + eb + "</li>"; }).join("") + "</ol>" : cb.frases.map(function (eb) { return "<p>" + eb + "</p>"; }).join("")) +
(cb.aten ? '<div class="aten"><b>Atenção.</b> ' + cb.aten + "</div>" : "") + "</div>" +
'<div class="qt"><h2 style="margin-top:0">Quantidades da etapa</h2>' + cb.qt + "</div>";
return Va(cb.pagina, db, cb.n !== 8);
}
function _a(cb) {
var db = P.map(function (hb) {
var ib = h(h(hb.pag).quant), jb = a.montagem(hb.pag).diasAssentamento;
return "<tr><td>" + i(hb.id) + (hb.nome ? " — " + i(hb.nome) : "") + "</td><td class='n'>" + k(hb.espessura, 0) + "</td><td class='n'>" + k(ib.pecas, 0) + "</td><td class='n'>" + k(ib.placasCompra, 0) + "</td><td class='n'>" + k(ib.pesoPecasKg, 0) + "</td><td class='n'>" + k(ib.concretoM3, 2) + "</td><td class='n'>" + k(ib.acoKg, 1) + "</td><td class='n'>" + k(ib.grampos, 0) + "</td><td class='n'>" + k(jb, 0) + "</td></tr>";
}).join("");
var eb = "<tr class='tot'><td>Total da obra</td><td></td><td class='n'>" + k(V.pecas, 0) + "</td><td class='n'>" + k(V.placasCompra, 0) + "</td><td class='n'>" + k(V.pesoPecasKg, 0) + "</td><td class='n'>" + k(V.concretoM3, 2) + "</td><td class='n'>" + k(V.acoKg, 1) + "</td><td class='n'>" + k(V.grampos, 0) + "</td><td class='n'></td></tr>";
var fb = g(U.aco).map(function (hb) { return ["φ" + j(hb.bitola, hb.bitola % 1 ? 1 : 0) + " mm", k(hb.metros, 1, "m"), k(hb.kg, 1, "kg")]; });
var gb = '<div class="cont"><h1><small>Fecho</small>Tabela resumida da obra</h1><div style="display:flex;gap:10mm"><div style="width:250mm"><h2>Peças, concreto e aço por parede</h2>' +
"<table><tr><th>Parede</th><th class='n'>Esp. (cm)</th><th class='n'>Peças</th><th class='n'>Placas p/ compra</th><th class='n'>Peso das peças (kg)</th><th class='n'>Concreto (m³)</th><th class='n'>Aço (kg)</th><th class='n'>Grampos</th><th class='n'>Dias assent.<span class='est'> (est.)</span></th></tr>" + db + eb + "</table>" +
'<div class="box">Quantidades do cálculo e da paginação, sem perdas além do plano de corte. O aço é a armadura construtiva do motor executivo; a calculada (memorial) prevalece onde for maior. Dias de assentamento: ' + k($, 0) + " fiadas por dia" + Ba + ", por parede, uma equipe.</div></div>" +
'<div style="width:118mm"><h2>Peças por espessura</h2><table><tr><th>Esp. (cm)</th><th class="n">Peças</th><th class="n">Placas p/ compra</th><th class="n">Área (m²)</th></tr>' +
g(U.porEspessura).map(function (hb) { return "<tr><td>" + k(hb.espessura, 0) + "</td><td class='n'>" + k(hb.pecas, 0) + "</td><td class='n'>" + k(hb.placasCompra, 0) + "</td><td class='n'>" + k(hb.area, 1) + "</td></tr>"; }).join("") + "</table>" +
"<h2>Aço por bitola</h2><table><tr><th>Bitola</th><th class='n'>Comprimento</th><th class='n'>Massa</th></tr>" + fb.map(function (hb) { return "<tr><td>" + hb[0] + "</td><td class='n'>" + hb[1] + "</td><td class='n'>" + hb[2] + "</td></tr>"; }).join("") + "</table>" +
"<h2>Tratamento de juntas" + Ba + "</h2><table><tr><td>Tela de fibra de vidro</td><td class='n'>" + k(V.telaM, 1, "m") + "</td></tr><tr><td>Argamassa AC-III</td><td class='n'>" + k(V.acIIIkg, 1, "kg") + "</td></tr><tr><td>Selador</td><td class='n'>" + k(V.seladorL, 1, "L") + "</td></tr></table></div></div></div>";
return Va(cb, gb, false);
}
var $a = "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>" + i("Manual de montagem — Alvenaria Blocok — " + (W.nome || "obra")) + "</title><style>" + u + "</style></head><body>";
la.forEach(function (cb) {
if (cb.tipo === "capa") $a += Wa(cb);
else if (cb.tipo === "sumario") $a += Xa(cb);
else if (cb.tipo === "como_ler") $a += Ya(cb);
else if (cb.tipo === "livre") $a += Va(cb, cb.corpo(cb), false);
else if (cb.tipo === "etapa") $a += Za(Ra[cb.etapa - 1]);
else $a += _a(cb);
});
$a += "</body></html>";
var ab = $a.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
var bb = ab.match(/\b(undefined|nan|null|infinity)\b/gi);
if (bb) {
O.push("O manual continha " + bb.length + " valor(es) indefinido(s), trocado(s) por “[valor indefinido]”.");
$a = $a.replace(/(>[^<]*?)\b(undefined|NaN|null|Infinity)\b/gi, function (cb, db) { return db + '<span class="ph">[valor indefinido]</span>'; });
}
if (M.ok === false) O.push("O cálculo desta revisão tem itens não atendidos (ver o memorial): manual não liberado para a obra.");
if (g(M.pendencias).length) O.push(g(M.pendencias).length + " pendência(s) do cálculo em aberto (ver o memorial).");
return { ok: true, html: $a, paginas: la, avisos: O, parede: R.id };
}
return { gerar: L };
});
