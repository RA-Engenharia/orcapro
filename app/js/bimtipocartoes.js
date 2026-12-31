/*RA:fa41a6e91ad7705a5aee7f2e1b0b98b8:0d16660c66c12279de6e24f112bdc2c2*/
(function (a) {
"use strict";
function b(P) { return Array.isArray(P) ? P : []; }
function c(P) { return P == null ? "" : String(P); }
function d(P) { P = c(P).toLowerCase(); return P.normalize ? P.normalize("NFD").replace(/[̀-ͯ]/g, "") : P; }
function e(P) { return c(P).replace(/[&<>"]/g, function (Q) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Q]; }); }
function f(P) { return (Math.round(P * 10) / 10).toString().replace(".", ","); }
function g(P) { return (Math.round(P * 10) / 10).toString(); }
var h = [
[/^(bloco_concreto|alv_bc)/, "concreto"], [/^(bloco_ceramico|cer_|alv_c[ev])/, "ceramico"], [/^(tijolo|tijolinho|solo_cimento|alv_tm)/, "macico"],
[/^(drywall|dw_|sf_)/, "seco"], [/^wf_/, "madeira"], [/^concreto_/, "moldado"]
];
var i = [["concreto", "Bloco de concreto"], ["ceramico", "Bloco cerâmico"], ["macico", "Tijolo maciço e ecológico"], ["seco", "Drywall e steel frame"],
["madeira", "Wood frame"], ["moldado", "Concreto moldado"], ["outros", "Outros"]];
function j(P) {
var Q = c(P && P.nucleo && P.nucleo.id);
for (var R = 0; R < h.length; R++) if (h[R][0].test(Q)) return h[R][1];
return "outros";
}
function k(P, Q) { return { id: c(P.id), rotulo: c(P.rotulo), e: (+(Q ? P.e : P.espessura) || 0) * (Q ? 1000 : 1), material: c(P.material) }; }
function l(P, Q, R) {
R = R || a.AlvUnidades; var S = (Q && Q.NUCLEOS && Q.NUCLEOS[P.nucleo.id]) || {}, T = S.alv || (S.alvPorFuncao && (S.alvPorFuncao[P.funcao] || S.alvPorFuncao.estrutural)), U = T && R && R.familia ? R.familia(T) : null;
var V = U && U.pecas ? U.pecas.inteiro : "", W = V ? R.unidade(V) : null, X = W ? R.geometria(W) : null;
return X ? { c: W.c * 1000, a: W.a * 1000, l: W.l * 1000, furos: X.furos.map(function (Y) { return { eixo: Y.eixo, x: Y.x * 1000, y: Y.y * 1000, z: (Y.z + W.l / 2) * 1000, w: Y.w * 1000, h: Y.h * 1000, d: Y.d * 1000, redondo: !!Y.oculto }; }) } : null;
}
function m(P, Q, R) {
P = P || {};
var S = null, T = { id: c(P.id), nome: c(P.nome), grupo: c(P.familia), nucleo: null, fora: [], dentro: [], camadas: [], e: 0, funcao: "", nota: "" };
try { S = Q && Q.tipo ? Q.tipo(P.id) : null; } catch (W) { S = null; }
if (S && S.ok) {
T.nucleo = { id: S.nucleo.id, rotulo: S.nucleo.rotulo, e: +S.nucleo.espessura || 0, peca: l(S, Q, R) };
T.fora = b(S.fora).map(function (W) { return k(W); }); T.dentro = b(S.dentro).map(function (W) { return k(W); });
T.e = +S.espessura || 0; T.funcao = c(S.funcao); T.nota = c(S.nota); T.la = !!(S.seco && S.seco.la);
return T;
}
var U = P.campos || P.valores || {}, V = U.tipoParede;
if (V && b(V.camadas).length) {
b(V.camadas).forEach(function (W) {
var X = k(W, true);
if (W.face === "nucleo") T.nucleo = { id: X.id, rotulo: X.rotulo, e: X.e }; else if (W.face === "fora") T.fora.unshift(X); else T.dentro.push(X);
});
T.e = (+V.espessura || 0) * 1000; T.funcao = c(V.funcao);
}
return T;
}
function n(P) {
var Q = P.nome, R = P.grupo;
if (R && Q.indexOf(R + " · ") === 0) { Q = Q.slice(R.length + 3); Q = Q.charAt(0).toUpperCase() + Q.slice(1); }
return Q;
}
function o(P) {
var Q = []; if (P.e > 0) Q.push(f(P.e / 10) + " cm");
if (P.funcao === "estrutural") Q.push("estrutural"); else if (P.funcao === "vedacao") Q.push("vedação");
return Q.join(", ");
}
function p(P) {
var Q = []; P.forEach(function (R) { var S = R.rotulo.replace(/\s*\([^)]*\)/g, ""), T = Q[Q.length - 1]; S = S.charAt(0).toLowerCase() + S.slice(1); if (T && T.r === S) T.n++; else Q.push({ r: S, n: 1 }); });
Q = Q.map(function (R) { return (R.n > 1 ? R.n + " × " : "") + R.r; });
return Q.length > 1 ? Q.slice(0, -1).join(", ") + " e " + Q[Q.length - 1] : (Q[0] || "");
}
function q(P) {
if (!P.nucleo) return [];
var Q = p(P.fora), R = p(P.dentro);
if (!Q && !R) return ["Sem revestimento nas faces."];
if (Q === R) return ["Nas duas faces: " + Q + "."];
return ["Por fora: " + (Q || "sem revestimento") + ".", "Por dentro: " + (R || "sem revestimento") + "."];
}
function r(P, Q) { var R = d(P); return d(Q).split(/\s+/).every(function (S) { return !S || R.indexOf(S) >= 0; }); }
function s(P, Q) {
Q = Q || {};
return b(P).filter(function (R) {
if (Q.material && j(R) !== Q.material) return false;
if (Q.estrutural && R.funcao !== "estrutural") return false;
if (Q.nucleo && !(R.nucleo && Math.abs(R.nucleo.e - Q.nucleo) < 0.5)) return false;
return true;
});
}
var t = 176, u = 132, v = "#0b0e13";
var w = { concreto: "#b4b8bd", ceramico: "#cb7a55", macico: "#b9603f", moldado: "#a9adb1" };
function x(P, Q) {
if (/celular/.test(P) || /_cc_/.test(P)) return "#e4e6e6";
if (/_gs_/.test(P)) return "#f0f0ec";
if (/vidro|_bv_/.test(P)) return "#bfe3ea";
if (/cob_conc/.test(P)) return "#b4b8bd";
if (/cob_cer/.test(P)) return "#cb7a55";
if (/solo/.test(P)) return "#b98a5e";
if (/tijolinho/.test(P)) return "#a9502f";
if (/^blocok/.test(P)) return "#eef3f6";
if (/painel|wallboard|div_/.test(P)) return "#d9d2c3";
return w[j({ nucleo: { id: P, rotulo: Q } })] || "#c4c7ca";
}
function y(P) {
var Q = P.id, R = P.material;
if (/chapa_ru|acart_ru/.test(Q)) return "#bfe0c4"; if (/chapa_rf/.test(Q)) return "#efc3c6"; if (/glasroc/.test(Q)) return "#f0dc8c"; if (/gesso_acartonado/.test(R)) return "#eceae4";
if (/chapisco/.test(Q)) return "#8f9396"; if (/emboco|massa_unica/.test(Q)) return "#c8bfae"; if (/reboco|basecoat|estucamento/.test(Q)) return "#d8d1c2";
if (/massa_/.test(Q)) return "#ece7da"; if (/latex/.test(Q)) return "#fdfcf8"; if (/acril/.test(Q)) return "#f3dfae"; if (/textura/.test(Q)) return "#e6c98f";
if (/porcelanato/.test(Q)) return "#d6d0c8"; if (/pastilha/.test(Q)) return "#8fc0cf"; if (R === "ceramica") return "#cfe4ee";
if (/imper/.test(Q)) return "#5b7f9f"; if (/membrana|barreira/.test(Q)) return "#9fb9cf"; if (R === "osb") return "#d9ac6c"; if (/siding/.test(Q)) return "#dfe5ea";
if (R === "cimenticia") return "#bfc6c8"; if (/ripa/.test(Q)) return "#c79a62"; if (R === "eps") return "#f4f7f9"; if (R === "ar") return "#e8edf1"; if (R === "gesso") return "#f6f5f0";
return "#e4e2dc";
}
function z(P) {
var Q = /(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)/.exec(c(P.rotulo)), R = P.e / 10;
if (!Q) return { alt: 190, comp: 390 };
var S = [1, 2, 3].map(function (U) { return parseFloat(Q[U].replace(",", ".")); });
for (var T = 0; T < 3; T++) if (Math.abs(S[T] - R) < 0.6) { S.splice(T, 1); return { alt: S[0] * 10, comp: S[1] * 10 }; }
return { alt: S[1] * 10, comp: S[2] * 10 };
}
function A(P) { var Q = parseInt(P.slice(1), 16); return [Q >> 16, (Q >> 8) & 255, Q & 255]; }
function B(P, Q, R) { var S = A(P), T = A(Q), U = "#", V, W; for (V = 0; V < 3; V++) { W = Math.round(S[V] + (T[V] - S[V]) * R).toString(16); U += W.length < 2 ? "0" + W : W; } return U; }
var C = [0.848, 0.265], D = [0.53, -0.424], E = 0.866;
function F() { this.l = []; }
F.prototype.p = function (P, Q, R) { return [P * C[0] + R * D[0], P * C[1] + R * D[1] - Q * E]; };
F.prototype.pol = function (P, Q, R, S) { this.l.push({ p: P, cor: Q, sw: R == null ? 0.8 : R, op: S }); };
F.prototype.lin = function (P, Q, R, S) { this.l.push({ p: P, aberto: true, sw: Q || 0.6, op: R == null ? 1 : R, tr: S }); };
F.prototype.caixa = function (P, Q, R, S, T, U, V, W) {
this.pol([this.p(P, S, T), this.p(Q, S, T), this.p(Q, S, U), this.p(P, S, U)], B(V, "#ffffff", 0.22), W);
this.pol([this.p(Q, R, T), this.p(Q, S, T), this.p(Q, S, U), this.p(Q, R, U)], B(V, v, 0.24), W);
this.pol([this.p(P, R, T), this.p(P, S, T), this.p(Q, S, T), this.p(Q, R, T)], V, W);
};
F.prototype.svg = function () {
var P = 1e9, Q = 1e9, R = -1e9, S = -1e9, T = 5;
this.l.forEach(function (X) { X.p.forEach(function (Y) { P = Math.min(P, Y[0]); R = Math.max(R, Y[0]); Q = Math.min(Q, Y[1]); S = Math.max(S, Y[1]); }); });
var U = Math.min((t - 2 * T) / (R - P), (u - 2 * T) / (S - Q)), V = (t - (R - P) * U) / 2 - P * U, W = (u - (S - Q) * U) / 2 - Q * U;
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + " " + u + '" aria-hidden="true" focusable="false"><g stroke="' + v + '" stroke-linejoin="round" stroke-linecap="round" fill="none">' + this.l.map(function (X) {
return '<path d="M' + X.p.map(function (Y) { return g(Y[0] * U + V) + " " + g(Y[1] * U + W); }).join("L") + (X.aberto ? "" : "Z") + '"' + (X.cor ? ' fill="' + X.cor + '"' : "") + (X.tr ? ' stroke="' + X.tr + '"' : "") +
(X.sw ? ' stroke-width="' + X.sw + '"' : ' stroke="none"') + (X.op != null && X.op < 1 ? ' stroke-opacity="' + X.op + '"' : "") + "/>";
}).join("") + "</g></svg>";
};
function G(P, Q, R, S, T, U) {
var V = [], W = Math.min(U, (R - Q) / 2, (T - S) / 2);
[[R - W, S + W, -90], [R - W, T - W, 0], [Q + W, T - W, 90], [Q + W, S + W, 180]].forEach(function (X) {
for (var Y = 0; Y <= 3; Y++) { var Z = (X[2] + Y * 30) * Math.PI / 180; V.push(P(X[0] + W * Math.cos(Z), X[1] + W * Math.sin(Z))); }
});
return V;
}
function H(P, Q) { var R = Math.sin(P * 127.1 + Q * 311.7) * 43758.5453; return R - Math.floor(R); }
function I(P, Q, R, S, T, U, V, W, X, Y) {
var Z = U + Q.a, _ = T - S, $ = _ > Q.c - 1, aa = B(R, v, 0.52), ba = B(R, v, 0.74), ca, da;
P.caixa(S, T, U, Z, V, V + Q.l, R, 0.8);
Q.furos.forEach(function (ja) {
if (ja.eixo === "y" && W) {
var ka = S + ja.x, la = ka + ja.w; if (la > T - 5) return;
var ma = function (Fa, Ga) { return P.p(Fa, Z, Ga); }, na = V + ja.z, oa = na + ja.d;
P.pol(G(ma, ka, la, na, oa, ja.redondo ? 99 : 16), ja.redondo ? ba : aa, 0.7);
if (ja.redondo) return;
var pa = P.p(ka, Z, na), qa = P.p(ka, Z, oa), ra = (qa[0] - pa[0]) / C[0]; if (ra > ja.w - 4) return;
P.pol([[pa[0] + 2, pa[1] - 1], [qa[0], qa[1] + 3], P.p(ka + ra, Z, na).map(function (Fa, Ga) { return Ga ? Fa - 3 : Fa; }), P.p(ka + 6, Z, na + 3)], ba, 0);
} else if (ja.eixo === "x" && X) {
var sa = U + ja.y, ta = sa + ja.h, ua = V + ja.z, va = ua + ja.d;
P.pol(G(function (Fa, Ga) { return P.p(T, Ga, Fa); }, ua, va, sa, ta, 9), ba, 0.5);
var wa = P.p(T, sa, ua), xa = P.p(T, sa, va), ya = (xa[0] - wa[0]) / C[0];
P.pol([[wa[0] + 3, wa[1] - 3], [xa[0] - 3, xa[1] - 3], [wa[0] + 3, xa[1] - ya * C[1]]], B(R, v, 0.42), 0);
} else if (ja.eixo === "z") {
var za = S + ja.x, Aa = za + ja.w, Ba = U + ja.y, Ca = Ba + ja.h, Da = Q.l * D[0] / C[0], Ea = (-Q.l * D[1] + Da * C[1]) / E; if (Aa > T) return;
P.pol([P.p(za, Ba, V), P.p(za, Ca, V), P.p(Aa, Ca, V), P.p(Aa, Ba, V)], B(R, "#ffffff", 0.18), 0.6);
P.pol([P.p(za, Ba, V), P.p(za, Ca, V), P.p(za + Da, Ca, V), P.p(za + Da, Ba + Ea, V)], B(R, v, 0.4), 0.4);
P.pol([P.p(za + Da, Ba + Ea, V), P.p(za + Da, Ca, V), P.p(Aa, Ca, V), P.p(Aa, Ba + Ea, V)], "#f3f5f7", 0.4);
}
});
if (/^(cer_|bloco_ceramico|alv_c[ev])/.test(Y)) {
var ea = Q.furos.some(function (ja) { return ja.eixo === "x"; }), fa = ea ? Math.round(Q.a / 21) : Math.round(_ / 21);
for (ca = 1; ca < fa; ca++) { da = ca / fa; P.lin(ea ? [P.p(S + 3, U + Q.a * da, V), P.p(T - 3, U + Q.a * da, V)] : [P.p(S + _ * da, U + 3, V), P.p(S + _ * da, Z - 3, V)], 0.45, 0.35); }
} else if (/vidro|_bv_/.test(Y)) {
[22, 34].forEach(function (ja) { P.lin([P.p(S + ja, U + ja, V), P.p(S + ja, Z - ja, V), P.p(T - ja, Z - ja, V), P.p(T - ja, U + ja, V), P.p(S + ja, U + ja, V)], 0.6, 0.45, "#2c6d7d"); });
} else if ($ && /concreto|_bc_|celular|_cc_|solo/.test(Y)) {
for (ca = 0; ca < 9; ca++) { var ga = S + 14 + H(ca, S + U) * (_ - 28), ha = U + 10 + H(ca, S + U + 7) * (Q.a - 20), ia = P.p(ga, ha, V); P.lin([ia, [ia[0] + 3, ia[1] + 1]], 0.8, 0.32); }
}
}
function J(P, Q, R, S, T, U) {
var V = 10, W = Q.c + V, X = Math.max(2, Math.min(7, Math.round(400 / (Q.a + V)))), Y = Math.max(1, Math.ceil(330 / W)), Z, _, $, aa, ba = [], ca = /celular|_cc_|_gs_/.test(S) ? B(R, "#ffffff", 0.3) : "#d9d5cb";
var da = Math.ceil(T / W) * W + Y * W; if (da - T < 1.3 * Q.c) da += W / 2;
for (Z = 0; Z < X; Z++) ba.push(da - (Z % 2 ? W / 2 : 0) - (X < 4 ? 0 : Math.floor(Z / 3) * W / 2));
for (Z = 0; Z < X; Z++) {
aa = Z * (Q.a + V); var ea = Z === X - 1, fa = ea ? 0 : ba[Z + 1];
if (Z) P.caixa(0, Math.min(ba[Z], ba[Z - 1]) - V, aa - V, aa, U + 4, U + Q.l - 4, ca, 0.4);
for (_ = ba[Z] - W; _ > -W; _ -= W) _ = +_.toFixed(3);
for (; _ < ba[Z] - 1; _ += W) {
$ = Math.min(_ + Q.c, ba[Z]); var ga = Math.max(0, _); if ($ - ga < 8) continue;
if ($ < T - W && !ea) continue;
if (ga > 0) P.caixa(ga - V, ga, aa, aa + Q.a, U + 4, U + Q.l - 4, ca, 0.3);
var ha = ga > _, ia = Q;
if (ha) ia = { c: Q.c, a: Q.a, l: Q.l, furos: Q.furos.filter(function (ja) { return ja.eixo === "x" || _ + ja.x + ja.w > 22; }).map(function (ja) { var ka = Math.max(12, _ + ja.x); return ja.eixo === "x" ? ja : { eixo: ja.eixo, x: ka, y: ja.y, z: ja.z, w: _ + ja.x + ja.w - ka, h: ja.h, d: ja.d, redondo: ja.redondo }; }) };
I(P, ia, R, ga, $, aa, U, $ > fa - V, $ > ba[Z] - V - 1, S);
}
}
return { topo: X * (Q.a + V) - V, fim: Math.min.apply(null, ba) };
}
function K(P, Q, R, S, T) {
var U = Q.nucleo.e, V = j(Q) === "madeira", W = V ? "#d9ad74" : "#b8c2cc", X = V || Q.la, Y = 300, Z = V ? 38 : 36, _ = Math.ceil((R + 330) / Y) * Y + Z, $;
P.caixa(0, _, 0, V ? 38 : 22, S, S + U, W, 0.8);
var aa = V ? 38 : 22;
for ($ = 0; $ < _; $ += Y) {
if ($) {
if (X) {
P.caixa($ - Y + Z, $, aa, T - 70, S + 5, S + U - 5, "#f0d583", 0.6);
for (var ba = 1; ba < 7; ba++) { var ca = aa + (T - 70 - aa) * ba / 7, da = [], ea; for (ea = 0; ea <= 8; ea++) da.push(P.p($ - Y + Z + (Y - Z) * ea / 8, ca + (ea % 2 ? 9 : -9), S + 5)); P.lin(da, 0.5, 0.35); }
} else P.pol([P.p($ - Y + Z, aa, S + U), P.p($ - Y + Z, T, S + U), P.p($, T, S + U), P.p($, aa, S + U)], "#e6eaee", 0.4);
}
P.caixa($, $ + Z, aa, T, S, S + U, W, 0.8);
if (!V) P.pol([P.p($ + 7, T, S + 9), P.p($ + Z, T, S + 9), P.p($ + Z, T, S + U - 9), P.p($ + 7, T, S + U - 9)], "#59636d", 0.5);
else P.lin([P.p($ + 8, T, S + U / 2), P.p($ + Z - 8, T, S + U / 2)], 0.5, 0.4);
}
return { topo: T, fim: _ };
}
function L(P) {
if (!P || !P.nucleo) return "";
function Q(ra) { return ra.filter(function (sa) { return !/hidrofugante/.test(sa.id); }); }
var R = P.nucleo, S = R.id, T = j(P), U = Q(P.fora), V = Q(P.dentro), W = new F(), X = x(S, R.rotulo), Y = R.e || 100;
P = { nucleo: R, la: P.la };
function Z(ra) { return Math.max(5, ra.e); }
var _ = U.length > 4 ? 62 : 78, $ = 70, aa = U.length ? $ + _ * (U.length - 1) : 0, ba = 430, ca, da, ea, fa, ga, ha, ia, ja = new F();
ca = 0;
if (T === "seco" || T === "madeira") ia = K(W, P, aa, ca, ba);
else if (T === "moldado" || /^blocok|painel|wallboard|div_/.test(S)) {
ia = { topo: ba, fim: aa + 430 };
var ka = T === "moldado" || /div_/.test(S) ? 0 : (/^blocok/.test(S) ? 15 : 5), la = /painel_wall/.test(S) ? "#d3a56a" : "#f4f8fb", ma = "#b9bec2";
if (ka) { W.caixa(0, ia.fim, 0, ba, Y - ka, Y, ma, 0.6); W.caixa(0, ia.fim, 0, ba, ka, Y - ka, la, 0.4); W.caixa(0, ia.fim, 0, ba, 0, ka, ma, 0.6); } else W.caixa(0, ia.fim, 0, ba, 0, Y, X, 0.8);
if (T === "moldado") for (da = 0; da < 60; da++) { ea = W.p(aa + 12 + H(da, 1) * 400, 10 + H(da, 2) * (ba - 20), 0); W.lin([ea, [ea[0] + 4 + da % 4, ea[1] + 2]], 0.9, 0.45); }
else W.lin([W.p(aa + 220, 0, 0), W.p(aa + 220, ba, 0), W.p(aa + 220, ba, Y)], 0.7, 0.7);
} else {
var na = z(R), oa = R.peca && Math.abs(R.peca.l - Y) < 6 ? R.peca : { c: na.comp, a: na.alt, l: Y, furos: [] };
ia = J(W, oa, X, S, aa, 0);
}
ba = ia.topo;
ca = Y; var pa = V.length ? Math.max(120, (U.length ? aa : ia.fim * 0.45)) : 0, qa = [];
V.forEach(function (ra) { qa.push([ra, ca, ca + Z(ra)]); ca += Z(ra); });
qa.reverse().forEach(function (ra) { ja.caixa(0, pa, 0, ba, ra[1], ra[2], y(ra[0]), 0.4); });
W.l = ja.l.concat(W.l);
ca = 0;
U.forEach(function (ra, sa) {
fa = $ + _ * (U.length - 1 - sa); ca -= Z(ra); X = y(ra); W.caixa(0, fa, 0, ba, ca, ca + Z(ra), X, 0.5);
var ta = sa < U.length - 1 ? fa - _ : 0, ua = /pastilha/.test(ra.id) ? 25 : (/porcelanato/.test(ra.id) ? 215 : (ra.material === "ceramica" ? 72 : 0)), va;
if (ua) { for (va = ta + ua; va < fa - 1; va += ua) W.lin([W.p(va, 0, ca), W.p(va, ba, ca)], 0.55, 0.55); for (ha = ua; ha < ba; ha += ua) W.lin([W.p(ta, ha, ca), W.p(fa, ha, ca)], 0.55, 0.55); }
else if (/siding/.test(ra.id)) for (ha = 60; ha < ba; ha += 60) W.lin([W.p(ta, ha, ca), W.p(fa, ha, ca)], 0.6, 0.6);
else if (/chapisco|textura/.test(ra.id)) for (va = 0; va < 34; va++) { ga = W.p(ta + 6 + H(va, sa + 1) * (fa - ta - 14), 10 + (va + H(va, 9)) / 34 * (ba - 20), ca); W.lin([ga, [ga[0] + 3, ga[1] + 1]], 1, 0.5); }
else if (ra.material === "osb") for (va = 0; va < 16; va++) { ga = W.p(ta + 6 + H(va, 3) * (fa - ta - 24), 14 + (va + H(va, 5)) / 16 * (ba - 28), ca); W.lin([ga, [ga[0] + 14, ga[1] + (va % 2 ? 10 : -6)]], 0.6, 0.45); }
});
return W.svg();
}
function M(P, Q, R, S) { var T = P.createElement(Q); if (R) T.className = R; if (S != null) T.textContent = S; return T; }
function N(P) {
var Q = P.doc, R = Q.defaultView || a, S = M(Q, "div", "bp1-tipos"), T = {}, U = [], V = 0, W = null, X = false, Y = { material: "", estrutural: false, nucleo: 0 };
function Z(sa) { return T[sa.id] || (T[sa.id] = P.ler(sa)); }
S.setAttribute("role", "dialog"); S.setAttribute("aria-label", P.titulo); S.tabIndex = -1;
var _ = M(Q, "div", "bp1-tipos-cab"), $ = M(Q, "div", "bp1-tipos-tit"), aa = M(Q, "button", "bp1-tipos-x", "×");
aa.type = "button"; aa.setAttribute("aria-label", "Fechar"); aa.onclick = function () { oa(true); };
$.appendChild(M(Q, "b", null, P.titulo)); if (P.tipoAtual) $.appendChild(M(Q, "span", null, "Hoje: " + P.tipoAtual));
_.appendChild($); _.appendChild(aa); S.appendChild(_);
var ba = M(Q, "input", "bp1-tipos-busca"); ba.type = "search"; ba.placeholder = P.dicaBusca || "Buscar tipo"; ba.setAttribute("aria-label", "Buscar tipo"); ba.setAttribute("aria-controls", "bp1-tipos-lista");
S.appendChild(ba);
var ca = P.itens(""), da = ca.map(Z), ea = da.some(function (sa) { return sa.nucleo; }), fa = null;
if (ea && ca.length > 12) fa = ia();
var ga = M(Q, "ul", "bp1-tipos-lista"); ga.id = "bp1-tipos-lista"; ga.setAttribute("role", "listbox"); ga.setAttribute("aria-label", P.rotuloLista); S.appendChild(ga);
var ha = M(Q, "div", "bp1-tipos-pe"); ha.setAttribute("aria-live", "polite"); S.appendChild(ha);
function ia() {
var sa = M(Q, "div", "bp1-tipos-filtros"), ta = {}, ua = {};
da.forEach(function (za) { if (!za.nucleo) return; ta[j(za)] = 1; ua[Math.round(za.nucleo.e * 10) / 10] = 1; });
function va(za, Aa, Ba) { var Ca = M(Q, "button", "bp1-tipos-chip", za); Ca.type = "button"; Ca.setAttribute("aria-pressed", Aa ? "true" : "false"); Ca.onclick = function () { Ba(Ca); V = 0; na(); }; sa.appendChild(Ca); return Ca; }
var wa = [];
[["", "Todas"]].concat(i.filter(function (za) { return ta[za[0]]; })).forEach(function (za) {
wa.push(va(za[1], !za[0], function (Aa) { Y.material = za[0]; wa.forEach(function (Ba) { Ba.setAttribute("aria-pressed", Ba === Aa ? "true" : "false"); }); }));
});
var xa = M(Q, "select", "bp1-tipos-esp"); xa.setAttribute("aria-label", "Espessura do bloco ou do quadro");
[["0", "Qualquer espessura"]].concat(Object.keys(ua).map(Number).sort(function (za, Aa) { return za - Aa; }).map(function (za) { return [String(za), f(za / 10) + " cm sem revestimento"]; }))
.forEach(function (za) { var Aa = M(Q, "option", null, za[1]); Aa.value = za[0]; xa.appendChild(Aa); });
xa.onchange = function () { Y.nucleo = +xa.value || 0; V = 0; na(); };
if (da.some(function (za) { return za.funcao === "estrutural"; }) && da.some(function (za) { return za.funcao === "vedacao"; })) {
var ya = va("Só estrutural", false, function (za) { Y.estrutural = !Y.estrutural; za.setAttribute("aria-pressed", Y.estrutural ? "true" : "false"); }); ya.className += " bp1-tipos-chip-sep";
}
sa.appendChild(xa); S.appendChild(sa); return sa;
}
function ja(sa) {
ha.textContent = ""; if (!sa) { ha.hidden = true; return; }
var ta = Z(sa), ua = q(ta); ha.hidden = !ua.length && !ta.nota; if (ha.hidden) return;
ha.appendChild(M(Q, "b", null, ta.nome)); ua.forEach(function (va) { ha.appendChild(M(Q, "div", null, va)); }); if (ta.nota) ha.appendChild(M(Q, "div", "bp1-tipos-nota", ta.nota));
}
function ka(sa) { if (sa._feito) return; sa._feito = 1; var ta = U[+sa.getAttribute("data-bp1-mini")]; if (ta) sa.innerHTML = L(Z(ta)); }
function la() {
if (W) W.disconnect(); W = null;
var sa = [].slice.call(ga.querySelectorAll("[data-bp1-mini]"));
if (!R.IntersectionObserver) { sa.forEach(ka); return; }
W = new R.IntersectionObserver(function (ta) { ta.forEach(function (ua) { if (ua.isIntersecting) { ka(ua.target); W.unobserve(ua.target); } }); }, { root: ga, rootMargin: "240px" });
sa.forEach(function (ta) { W.observe(ta); });
}
function ma(sa, ta) {
var ua = ga.querySelector(".bp1-ativo"); if (ua) ua.classList.remove("bp1-ativo"); V = sa;
var va = Q.getElementById("bp1-t-" + sa); if (!va || !ga.contains(va)) { ba.removeAttribute("aria-activedescendant"); ja(null); return; }
va.classList.add("bp1-ativo"); ba.setAttribute("aria-activedescendant", va.id); ja(U[sa]);
if (ta && va.scrollIntoView) va.scrollIntoView({ block: ta === "centro" ? "center" : "nearest" });
}
function na(sa) {
var ta = P.itens(ba.value), ua = null, va = null, wa = {};
U = fa ? ta.filter(function (ya) { return s([Z(ya)], Y).length; }) : ta;
U.forEach(function (ya) { wa[ya.familia] = (wa[ya.familia] || 0) + 1; });
ga.textContent = ""; ga.scrollTop = 0;
U.forEach(function (ya, za) {
if (!va || ya.familia !== ua) {
ua = ya.familia; var Aa = M(Q, "li", "bp1-tipos-grupo", ua || ""); Aa.setAttribute("role", "presentation"); if (wa[ua] > 1) Aa.setAttribute("data-n", wa[ua]); ga.appendChild(Aa); va = ga;
}
var Ba = Z(ya), Ca = ya.id === P.atualId, Da = M(Q, "li", "bp1-tipos-item" + (Ca ? " bp1-atual" : "")), Ea = null;
Da.setAttribute("role", "option"); Da.setAttribute("aria-selected", Ca ? "true" : "false"); Da.id = "bp1-t-" + za; Da.setAttribute("data-bp1-tipo", ya.id); Da.title = Ba.nome;
if (Ba.nucleo) { Ea = M(Q, "span", "bp1-tipos-img"); Ea.setAttribute("data-bp1-mini", za); Da.appendChild(Ea); }
else if (P.temFoto(ya)) { Ea = Q.createElement("img"); Ea.className = "bp1-tipos-img"; Ea.alt = ""; Ea.setAttribute("data-bp1-foto", String(za)); Da.appendChild(Ea); }
if (!Ea) Da.className += " bp1-sem-img";
Da.appendChild(M(Q, "span", "bp1-tipos-nome", n(Ba)));
var Fa = o(Ba); if (Fa) Da.appendChild(M(Q, "span", "bp1-tipos-res", Fa));
if (Ca) Da.appendChild(M(Q, "span", "bp1-tipos-hoje", "Em uso"));
Da.onmouseenter = function () { ma(za); };
Da.onmousedown = function (Ga) { if (Ga.button) return; Ga.preventDefault(); pa(ya); };
va.appendChild(Da);
});
if (!U.length) { var xa = M(Q, "li", "bp1-tipos-vazio", ba.value ? "Nenhum tipo com \"" + ba.value + "\"" + (Y.material || Y.estrutural || Y.nucleo ? " neste filtro." : ".") : "Nenhum tipo neste filtro."); xa.setAttribute("role", "presentation"); ga.appendChild(xa); }
la(); P.fotos(ga, U); ma(Math.min(V, Math.max(0, U.length - 1)), sa || "perto");
}
function oa(sa) {
if (X) return; X = true; if (W) W.disconnect(); R.removeEventListener("resize", ra);
if (S.parentNode) S.parentNode.removeChild(S); P.aoFechar(!!sa);
}
function pa(sa) { oa(false); P.escolher(sa); }
function qa(sa) {
var ta = Q.getElementById("bp1-t-" + V); if (!ta) return V;
var ua = ta.getBoundingClientRect(), va = V, wa = null, xa = V, ya = 1e9;
while (U[va + sa]) {
va += sa; var za = Q.getElementById("bp1-t-" + va).getBoundingClientRect();
if (Math.abs(za.top - ua.top) < 4) continue; if (wa == null) wa = za.top; if (Math.abs(za.top - wa) > 4) break;
if (Math.abs(za.left - ua.left) < ya) { ya = Math.abs(za.left - ua.left); xa = va; }
}
return xa;
}
ba.oninput = function () { V = 0; na(); };
S.onkeydown = function (sa) {
if (sa.key === "Escape") { sa.preventDefault(); sa.stopPropagation(); oa(true); return; }
sa.stopPropagation();
if (sa.target !== ba) return;
if (sa.key === "ArrowDown" || sa.key === "ArrowUp") { sa.preventDefault(); ma(qa(sa.key === "ArrowDown" ? 1 : -1), "perto"); }
else if ((sa.key === "ArrowRight" || sa.key === "ArrowLeft") && !ba.value) { sa.preventDefault(); ma(Math.max(0, Math.min(U.length - 1, V + (sa.key === "ArrowRight" ? 1 : -1))), "perto"); }
else if (sa.key === "Enter") { sa.preventDefault(); if (U[V]) pa(U[V]); }
};
S.addEventListener("focusout", function () { setTimeout(function () { if (!X && S.parentNode && !S.contains(Q.activeElement)) oa(false); }, 150); });
function ra() {
var sa = P.ancora.getBoundingClientRect(), ta = P.ancora.closest ? P.ancora.closest(".rv-doca") : null, ua = ta ? ta.getBoundingClientRect() : sa;
var va = Q.documentElement.clientWidth || 1200, wa = Q.documentElement.clientHeight || 800, xa = ca.length > 12 || ea, ya = Math.min(xa ? 760 : 420, va - 16), za = Math.max(8, Math.min(ua.top, wa - 420));
var Aa = ua.right + 6 + ya <= va - 8 ? ua.right + 6 : (ua.left - ya - 6 >= 8 ? ua.left - ya - 6 : Math.max(8, va - ya - 8));
S.style.left = Math.round(Aa) + "px"; S.style.top = Math.round(za) + "px"; S.style.width = ya + "px"; S.style.maxHeight = Math.min(780, wa - za - 10) + "px";
}
P.host.appendChild(S); ra(); R.addEventListener("resize", ra);
V = Math.max(0, ca.map(function (sa) { return sa.id; }).indexOf(P.atualId));
na("centro"); ba.focus({ preventScroll: true });
return { fechar: oa, no: S };
}
var O = { ler: m, miniatura: L, nomeCurto: n, resumo: o, faces: q, material: j, medidas: z, bate: r, filtrar: s, abrir: N };
a.BimTipoCartoes = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
