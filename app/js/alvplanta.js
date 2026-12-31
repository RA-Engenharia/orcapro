/*RA:585d978f3a291999ff58ba93246e968f:766b012c9e2b3a34fb3a02d5786ee802*/
(function (a) {
"use strict";
function b(v, w) {
if (a[v]) return a[v];
if (typeof require === "function") { try { return require(w); } catch (x) {} }
return null;
}
function c(v, w) { var x = Number(v); return v == null || v === "" || !isFinite(x) ? w : x; }
function d(v) { return Math.round(v * 100000) / 100000; }
function e(v, w) {
var x = {}, y = c(v && v.H, 0);
Object.keys(v || {}).forEach(function (A) { x[A] = v[A]; });
var z = [];
((v && v.vaos) || []).forEach(function (A) {
var B = c(A.y0, 0);
if (B < 0.05 || B < c(w, 1.2)) z.push({ tipo: "porta", x0: A.x0, x1: A.x1, y0: 0, y1: y });
});
x.vaos = z;
return x;
}
function f(v) {
if (v.papel !== "meio-cortado" && !v.serrada && v.corte && /comprimento/.test(v.corte)) return "cortado";
if (v.papel === "meio-cortado") return "meio";
if (v.papel === "canaleta-j") return "canaleta-j";
if (/canaleta/.test(v.papel)) return "canaleta";
return v.papel;
}
function g(v, w, x, y) {
var z = Math.min(0.012, (x - v) / 4, (y - w) / 4);
if (!(z > 0.002)) return [[v, w], [x, w], [x, y], [v, y]];
var A = z * 0.3;
return [[v + z, w], [x - z, w], [x - A, w + A], [x, w + z], [x, y - z], [x - A, y - A], [x - z, y],
[v + z, y], [v + A, y - A], [v, y - z], [v, w + z], [v + A, w + A]];
}
function h(v, w, x) {
x = x || {};
var y = b("AlvUnidades", "./alvunidades.js");
var z = x.fiada === "respaldo", A = z ? "respaldo" : (x.fiada === 2 ? 2 : 1), B = { id: String((v && v.id) || ""), fiada: A, blocos: [], fundos: [] };
if (!y || !v || !w || !w.ok) return B;
var C = Math.cos(c(v.rotY, 0)), D = Math.sin(c(v.rotY, 0)), E = c(v.cx, 0), F = c(v.cz, 0);
var G = c(w.L, 0) / 2, H = c(x.wN, 0), I = c(w.espessura, 0);
var J = z ? (w.pecas || []).reduce(function (N, O) { return Math.max(N, O.k); }, 0) : A - 1;
function K(N, O) { var P = N - G, Q = H + O; return [d(E + P * C + Q * D), d(F - P * D + Q * C)]; }
function L(N) { return N.map(function (O) { return K(O[0], O[1]); }); }
(w.argamassa || []).forEach(function (N) {
if (N.k !== J) return;
B.fundos.push(L([[N.x0, -I / 2], [N.x1, -I / 2], [N.x1, I / 2], [N.x0, I / 2]]));
});
(w.pecas || []).forEach(function (N) {
if (N.k !== J) return;
var O = y.unidade(N.u); if (!O) return;
var P = y.geometria(O, { c: N.c, a: N.a, inv: N.inv }), Q = {}, R = [];
((P && P.furos) || []).forEach(function (T) {
var U = Math.max(0, T.x), V = Math.min(N.c, T.x + T.w), W = T.z, X = T.z + T.d;
var Y = Math.round(U * 1000) + "|" + Math.round(V * 1000) + "|" + Math.round(W * 1000) + "|" + Math.round(X * 1000);
if (Q[Y] || !(V - U > 0.003) || !(X - W > 0.003)) return;
Q[Y] = 1;
R.push({ w: d(V - U), d: d(X - W), pts: L(g(N.x + U, W, N.x + V, X)) });
});
var S = (x.ini && N.x <= 0.2) || (x.fim && N.x + N.c >= c(w.L, 0) - 0.2);
B.blocos.push({ u: N.u, tipo: f(N), c: N.c, l: N.l, a: O.a, x: N.x, amarra: !!S,
pts: L([[N.x, -N.l / 2], [N.x + N.c, -N.l / 2], [N.x + N.c, N.l / 2], [N.x, N.l / 2]]), alveolos: R,
aba: N.papel === "canaleta-j" && N.lado ? L([[N.x, N.lado * N.l / 2], [N.x + N.c, N.lado * N.l / 2]]) : null });
});
var M = {}; B.telas = [];
(w.telas || []).forEach(function (N) { var O = N.x0 + "|" + N.x1; if (M[O]) return; M[O] = 1; B.telas.push({ motivo: N.motivo, pts: L([[N.x0, -N.larg / 2], [N.x1, -N.larg / 2], [N.x1, N.larg / 2], [N.x0, N.larg / 2]]) }); });
return B;
}
function i(v) {
var w = b("AlvUnidades", "./alvunidades.js"), x = w && w.familia(v), y = x && w.unidade(x.pecas.inteiro);
if (!y) return "";
function z(E) { return String(Math.round(E * 1000) / 10).replace(".", ","); }
var A = w.geometria(y), B = (A && A.furos) || [], C = (y.grupo === "concreto" || y.grupo === "ceramico_estrutural" ? "Bloco " : "Peça ") + z(y.l) + "×" + z(y.a) + "×" + z(y.c);
var D = B[0];
if (D && D.eixo === "y") C += ", " + B.length + (B.length === 1 ? " alvéolo" : " alvéolos") + " de " + z(D.w) + " × " + z(D.d) + " cm";
else if (D && D.eixo === "x") C += ", furos na horizontal";
return C;
}
var j = {
"inteiro": { cor: "#9a9a9a", op: 0.30, marca: "" },
"meio": { cor: "#2f7fd0", op: 0.50, marca: "" },
"amarracao-l": { cor: "#f2b705", op: 0.65, marca: "" },
"amarracao-t": { cor: "#2e9e52", op: 0.65, marca: "\\" },
"compensador": { cor: "#8b4fc8", op: 0.75, marca: "/" },
"cortado": { cor: "#e0312b", op: 0.75, marca: "X" },
"canaleta": { cor: "#0fa3a3", op: 0.50, marca: "" },
"canaleta-j": { cor: "#c2185b", op: 0.45, marca: "" }
};
var k = ["inteiro", "meio", "amarracao-l", "amarracao-t", "compensador", "canaleta", "canaleta-j", "cortado"];
function l(v, w) {
var x = String(Math.round(c(w, 0) * 100));
if (v === "meio") return "Meio bloco " + x;
if (v === "amarracao-l") return "Bloco " + x + " (canto)";
if (v === "amarracao-t") return "Bloco " + x + " (T)";
if (v === "compensador") return "Compensador " + x + " (bolacha)";
if (v === "cortado") return "Cortado";
if (v === "canaleta") return "Canaleta " + x;
if (v === "canaleta-j") return "Canaleta J " + x;
return "Bloco " + x;
}
function m(v) {
var w = {}, x = [];
(v || []).forEach(function (y) {
[y.f1, y.f2].forEach(function (z) {
if (!z) return;
(z.blocos || []).forEach(function (A) {
var B = l(A.tipo, A.c), C = w[B];
if (!C) { C = w[B] = { tipo: A.tipo, rotulo: B, c: A.c, n1: 0, n2: 0 }; x.push(C); }
if (z.fiada === 2) C.n2++; else C.n1++;
});
});
});
x.sort(function (y, z) { return k.indexOf(y.tipo) - k.indexOf(z.tipo) || z.c - y.c; });
return x;
}
function n(v) {
var w = 1e9, x = 1e9, y = -1e9, z = -1e9;
v.forEach(function (A) { w = Math.min(w, A[0]); y = Math.max(y, A[0]); x = Math.min(x, A[1]); z = Math.max(z, A[1]); });
return { x0: w, z0: x, x1: y, z1: z, x: d((w + y) / 2), z: d((x + z) / 2) };
}
function o(v, w, x, y) {
var z = null, A = y == null ? 0.11 : y;
(v || []).forEach(function (B) {
var C = B.f1 || B.f2; if (!C) return;
(C.blocos || []).forEach(function (D) {
(D.alveolos || []).forEach(function (E) {
var F = n(E.pts), G = w >= F.x0 - 1e-6 && w <= F.x1 + 1e-6 && x >= F.z0 - 1e-6 && x <= F.z1 + 1e-6;
var H = G ? -1 : Math.sqrt((F.x - w) * (F.x - w) + (F.z - x) * (F.z - x));
if (H < A) { A = H; z = { parede: B.id, x: F.x, z: F.z, pts: E.pts, caixa: F }; }
});
});
});
return z;
}
function p(v, w) {
var x = [], y = {};
Object.keys(w || {}).forEach(function (z) {
var A = w[z], B = A && A.cfg;
((A && A.pontos) || []).forEach(function (C) {
var D = o(v, C.x, C.z); if (!D) return;
var E = D.x + "|" + D.z; if (y[E]) return; y[E] = 1;
x.push({ parede: z, x: D.x, z: D.z, pts: D.pts, tipo: C.tipo, compartilhado: !!C.compartilhado,
rotulo: B ? String(B.barras) + "\u03c6" + String(B.bitola).replace(".", ",") : "" });
});
});
return x;
}
function q(v) { return ((v && v.pecas) || []).filter(function (w) { return f(w) === "cortado" && w.k < 2; }); }
function r(v, w) {
w = w || {};
var x = b("AlvAssentamento", "./alvassentamento.js"); if (!x || !v) return null;
var y = w.junta ? { junta: w.junta } : null;
var z = b("AlvUnidades", "./alvunidades.js"); z = z && z.familia(v.familia);
if (z && z.funcao === "estrutural") { var A = {}; Object.keys(v).forEach(function (T) { A[T] = v[T]; }); A.H = Math.min(c(v.H, 0.61), 0.61); v = A; }
var B = x.paginar(v, y);
if (!B || !B.ok) return null;
var C = q(B), D = (B.juntasFora || []).filter(function (T) { return T.fiada <= 2; }); if (!C.length && !D.length) return null;
var E = C[0] || { c: 0, x: (D[0].x0 + D[0].x1) / 2 };
var F = { peca: Math.round(E.c * 100), x: E.x + E.c / 2, n: C.length || D.length, ajuste: null, texto: "" };
var G = v.vaos || [], H = c(v.L, 0), I = w.max || 20;
function J(T, U, V) { var W = {}; Object.keys(T).forEach(function (X) { W[X] = T[X]; }); W[U] = V; return W; }
function K(T) { var U = x.paginar(T, y); return !!(U && U.ok && !q(U).length && !(U.juntasFora || []).length); }
function L(T, U, V) {
if (U < -1e-6 || V > H + 1e-6 || V - U < 0.4) return null;
return J(v, "vaos", G.map(function (W, X) { return X === T ? J(J(W, "x0", U), "x1", V) : W; }));
}
var M, N, O, P, Q;
for (M = 1; M <= I && !F.ajuste; M++) {
for (O = 0; O < G.length && !F.ajuste; O++) {
Q = G[O];
for (N = 1; N >= -1 && !F.ajuste; N -= 2) {
P = L(O, Q.x0 + N * M / 100, Q.x1 + N * M / 100);
if (P && K(P)) F.ajuste = { acao: "mover", vao: O, cm: N * M };
}
for (N = 1; N >= -1 && !F.ajuste; N -= 2) {
P = L(O, Q.x0, Q.x1 + N * M / 100);
if (P && K(P)) F.ajuste = { acao: "largura", vao: O, cm: N * M, largura: Math.round((Q.x1 - Q.x0) * 100) + N * M };
if (!F.ajuste) { P = L(O, Q.x0 - N * M / 100, Q.x1); if (P && K(P)) F.ajuste = { acao: "largura", vao: O, cm: N * M, largura: Math.round((Q.x1 - Q.x0) * 100) + N * M }; }
}
}
}
for (M = 1; M <= I && !F.ajuste; M++) for (N = 1; N >= -1 && !F.ajuste; N -= 2) {
if (K(J(v, "L", H + N * M / 100))) F.ajuste = { acao: "parede", cm: N * M, comprimento: Math.round(H * 100) + N * M };
}
var R = F.ajuste, S = C.length ? "Peça cortada de " + F.peca + " cm: " : "Junta de " + Math.round(D[0].junta) + " mm: ";
if (!R) S += "não fecha com ajuste de até " + I + " cm";
else if (R.acao === "mover") S += "mover o vão " + Math.abs(R.cm) + " cm " + (R.cm > 0 ? "no sentido do fim" : "no sentido do início") + " da parede fecha";
else if (R.acao === "largura") S += "vão com " + R.largura + " cm de largura fecha";
else S += "parede com " + R.comprimento + " cm (" + (R.cm > 0 ? "+" : "") + R.cm + ") fecha";
F.texto = S;
return F;
}
function s(v, w, x) {
var y = x.k, z = x.ns || "", A = x.fina, B = "", C = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }, D = { x: 0, z: 0, n: 0 };
var E = 'stroke="#111111" style="stroke:var(--d2-tinta,#111111)"', F = 'fill="#ffffff" style="fill:var(--d2-papel,#ffffff)"';
function G($) { return Math.round($ * 100000) / 100000; }
function H($) { return String($ == null ? "" : $).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function I($) { return "M" + $.map(function (aa) { return G(aa[0]) + " " + G(aa[1]); }).join("L") + "Z"; }
function J($, aa) { return "M" + G($[0]) + " " + G($[1]) + "L" + G(aa[0]) + " " + G(aa[1]); }
function K($, aa) { C.x0 = Math.min(C.x0, $); C.x1 = Math.max(C.x1, $); C.y0 = Math.min(C.y0, aa); C.y1 = Math.max(C.y1, aa); }
function L($, aa, ba, ca, da, ea) {
return '<text x="' + G($) + '" y="' + G(aa) + '" font-size="' + G(ca * y) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + da + '"' + (ea || "") + ">" + H(ba) + "</text>";
}
(v || []).forEach(function ($) {
var aa = $.f1 || $.f2; if (!aa) return;
(aa.blocos || []).forEach(function (ba) { ba.pts.forEach(function (ca) { D.x += ca[0]; D.z += ca[1]; D.n++; K(ca[0], ca[1]); }); });
});
var M = D.n ? D.x / D.n : 0, N = D.n ? D.z / D.n : 0;
function O($) {
var aa = $.pts, ba = aa[1][0] - aa[0][0], ca = aa[1][1] - aa[0][1], da = Math.sqrt(ba * ba + ca * ca) || 1;
ba /= da; ca /= da;
var ea = n(aa), fa = -ca, ga = ba; if ((ea.x - M) * fa + (ea.z - N) * ga < 0) { fa = -fa; ga = -ga; }
var ha = Math.atan2(ca, ba) * 180 / Math.PI; if (ha > 90.5) ha -= 180; if (ha <= -89.5) ha += 180;
return { x: ea.x, z: ea.z, ux: ba, uz: ca, nx: fa, nz: ga, ang: ha, meia: c($.l, 0.14) / 2, comp: da };
}
(v || []).forEach(function ($) {
var aa = $.f1 || $.f2; if (!aa) return;
var ba = '<g class="d2-bloco-parede" data-bloco="' + H($.id) + '">';
(aa.fundos || []).forEach(function (da) { ba += '<path d="' + I(da) + '" class="d2-bloco-fundo" ' + F + "/>"; });
(aa.blocos || []).forEach(function (da) {
var ea = j[da.tipo] || j.inteiro, fa = "", ga = "";
ba += '<path d="' + I(da.pts) + '" class="d2-bloco d2-bloco-f' + aa.fiada + '" data-tipo="' + H(da.tipo) + '" fill="' + ea.cor + '" fill-opacity="' + ea.op + '" stroke="#111111" stroke-width="' + A + '" ' + z + ' style="stroke:var(--d2-tinta,#111111)"/>';
(da.alveolos || []).forEach(function (ha) { fa += I(ha.pts); });
if (fa) ba += '<path d="' + fa + '" class="d2-bloco-alveolo" fill="#ffffff" fill-opacity="' + (da.tipo === "inteiro" ? "1" : "0.6") + '" stroke="#111111" stroke-width="' + A + '" ' + z + (x.traco ? x.traco([0.9, 0.45]) : "") + ' style="fill:var(--d2-papel,#ffffff);stroke:var(--d2-tinta,#111111)"/>';
if (ea.marca === "/" || ea.marca === "X") ga += J(da.pts[0], da.pts[2]);
if (ea.marca === "\\" || ea.marca === "X") ga += J(da.pts[1], da.pts[3]);
if (ga) ba += '<path d="' + ga + '" class="d2-bloco-marca" fill="none" stroke-width="' + A + '" ' + z + " " + E + "/>";
});
if ($.f1 && $.f2) {
var ca = "";
($.f2.blocos || []).forEach(function (da) { ca += I(da.pts); });
if (ca) ba += '<path d="' + ca + '" class="d2-bloco d2-bloco-f2" fill="none" stroke="#0b6fd6" stroke-width="' + G(x.pena * 2) + '" ' + z + (x.traco ? x.traco([1.8, 1]) : "") + "/>";
}
if (x.cotas) (aa.blocos || []).forEach(function (da) {
if (!(da.tipo === "amarracao-l" || da.tipo === "amarracao-t" || (da.amarra && da.tipo === "inteiro"))) return;
var ea = O(da), fa = ea.meia + 1.6 * y, ga = ea.comp / 2;
var ha = [ea.x - ea.ux * ga + ea.nx * fa, ea.z - ea.uz * ga + ea.nz * fa], ia = [ea.x + ea.ux * ga + ea.nx * fa, ea.z + ea.uz * ga + ea.nz * fa];
var ja = 0.8 * y, ka = J(ha, ia);
[ha, ia].forEach(function (na) { ka += J([na[0] - ea.nx * ja, na[1] - ea.nz * ja], [na[0] + ea.nx * ja, na[1] + ea.nz * ja]); });
var la = ea.x + ea.nx * (fa + 1.9 * y), ma = ea.z + ea.nz * (fa + 1.9 * y);
ba += '<g class="d2-bloco-cota"><path d="' + ka + '" fill="none" stroke="#1a8f3c" stroke-width="' + A + '" ' + z + "/>" +
L(la, ma + 0.7 * y, Math.round(da.c * 100), 2, "#1a8f3c", ' transform="rotate(' + G(ea.ang) + " " + G(la) + " " + G(ma) + ')"') + "</g>";
K(la - 2 * y, ma - 2 * y); K(la + 2 * y, ma + 2 * y);
});
B += ba + "</g>";
});
var P = 0;
(v || []).forEach(function ($) {
var aa = $.f1 || $.f2; ((aa && aa.telas) || []).forEach(function (ba) { P++; B += '<path class="d2-tela" data-tela="' + H($.id) + '" d="' + I(ba.pts) + '" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + G(x.pena * 2) + '" ' + z + "/>"; });
});
(w || []).forEach(function ($) {
var aa = n($.pts), ba = "", ca = aa.x1 - aa.x0, da = aa.z1 - aa.z0, ea = Math.max(0.018, 1.1 * y), fa;
for (fa = ea / 2; fa < ca + da; fa += ea) ba += J([aa.x0 + Math.min(fa, ca), aa.z0 + Math.max(0, fa - ca)], [aa.x0 + Math.max(0, fa - da), aa.z0 + Math.min(fa, da)]);
var ga = Math.max(0.013, 0.75 * y);
B += '<g class="d2-graute" data-graute="' + H($.parede) + '" data-tipo="' + H($.tipo) + '">' +
'<path d="' + I($.pts) + '" fill="#8c8c8c" stroke="#111111" stroke-width="' + A + '" ' + z + ' style="stroke:var(--d2-tinta,#111111)"/>' +
'<path d="' + ba + '" fill="none" stroke="#2b2b2b" stroke-width="' + A + '" ' + z + "/>" +
'<circle cx="' + G($.x) + '" cy="' + G($.z) + '" r="' + G(ga) + '" fill="#000000" stroke="#ffffff" stroke-width="' + G(0.15 * y) + '"/>' +
($.rotulo ? L($.x, $.z - da / 2 - 0.9 * y, $.rotulo, 1.8, "#111111", ' paint-order="stroke" stroke="#ffffff" stroke-width="' + G(0.6 * y) + '" style="fill:var(--d2-tinta,#111111);stroke:var(--d2-papel,#ffffff)"') : "") + "</g>";
});
(v || []).forEach(function ($) {
if (!$.sug || !$.sug.texto) return;
var aa = $.sug.z, ba = $.sug.x, ca = $.sug.texto.length * 2 * y * 0.54, da = $.sug.ancora || "middle";
var ea = da === "start" ? ba : (da === "end" ? ba - ca : ba - ca / 2);
var fa = L(ba, aa, $.sug.texto, 2, "#d42a20", ' paint-order="stroke" stroke="#ffffff" stroke-width="' + G(0.7 * y) + '" style="stroke:var(--d2-papel,#ffffff)"').replace('text-anchor="middle"', 'text-anchor="' + da + '"');
B += '<g class="d2-bloco-sug" data-sug="' + H($.id) + '">' + fa + "</g>";
K(ea, aa - 2 * y); K(ea + ca, aa + y);
});
if (x.legenda !== false && D.n) {
var Q = m(v), R = v.some(function ($) { return $.f1; }), S = v.some(function ($) { return $.f2; });
function cont($) { return R && S ? "1\u00aa: " + $.n1 + "  2\u00aa: " + $.n2 : String(S ? $.n2 : $.n1); }
var T = Q.map(function ($) { return { cor: j[$.tipo] || j.inteiro, t: $.rotulo + " \u2014 " + cont($) }; });
if (w && w.length) {
var U = w.filter(function ($) { return !$.compartilhado; }).length;
T.push({ graute: true, t: "Graute e ferragem \u2014 " + (U === w.length ? U + " ponto(s)" : w.length + " no desenho, " + U + " no quantitativo (canto conta 1)") });
}
if (P) T.push({ cor: { cor: "#B0127B", op: "0.45" }, t: "Tela de amarra\u00e7\u00e3o \u2014 " + P + (P > 1 ? " encontros" : " encontro") });
var V = "Blocos \u2014 " + (R && S ? "1\u00aa e 2\u00aa fiada" : (S ? "2\u00aa fiada" : "1\u00aa fiada"));
var W = T.reduce(function ($, aa) { return Math.max($, aa.t.length); }, V.length);
var X = C.x0, Y = C.y1 + 5 * y, Z = 4 * y;
var _ = '<g class="d2-bloco-legenda">' + L(X, Y + 2.4 * y, V, 2.4, "#111111", ' text-anchor="start" font-weight="bold" style="fill:var(--d2-tinta,#111111)"').replace(' text-anchor="middle"', "");
T.forEach(function ($, aa) {
var ba = Y + 4 * y + aa * Z, ca = [[X, ba], [X + 5 * y, ba], [X + 5 * y, ba + 3 * y], [X, ba + 3 * y]];
_ += '<path d="' + I(ca) + '" fill="' + ($.graute ? "#8c8c8c" : $.cor.cor) + '" fill-opacity="' + ($.graute ? "1" : $.cor.op) + '" stroke-width="' + A + '" ' + z + " " + E + "/>";
var da = "";
if ($.cor && ($.cor.marca === "/" || $.cor.marca === "X")) da += J(ca[0], ca[2]);
if ($.cor && ($.cor.marca === "\\" || $.cor.marca === "X")) da += J(ca[1], ca[3]);
if (da) _ += '<path d="' + da + '" fill="none" stroke-width="' + A + '" ' + z + " " + E + "/>";
if ($.graute) _ += '<circle cx="' + G(X + 2.5 * y) + '" cy="' + G(ba + 1.5 * y) + '" r="' + G(0.75 * y) + '" fill="#000000"/>';
_ += L(X + 6.5 * y, ba + 2.4 * y, $.t, 2.2, "#111111", ' text-anchor="start" style="fill:var(--d2-tinta,#111111)"').replace(' text-anchor="middle"', "");
});
B += _ + "</g>";
K(X - y, Y); K(X + 6.5 * y + W * 2.2 * y * 0.56, Y + 4 * y + T.length * Z);
}
return { svg: B, caixa: D.n ? C : null };
}
function t(v, w) {
w = w || {};
var x = String(w.fiada || 1), y = c(w.escala, 50) / 1000, z = [];
(v || []).forEach(function (F) {
var G = { id: String((F.parede && F.parede.id) || "") }, H = { wN: F.wN, ini: F.ini, fim: F.fim };
if (x !== "2") { H.fiada = 1; G.f1 = h(F.parede, F.paginacao, H); }
if (x !== "1") { H.fiada = 2; G.f2 = h(F.parede, F.paginacao, H); }
z.push(G);
});
var A = w.graute ? p(z, w.graute.paredes || w.graute) : [];
var B = s(z, A, { k: y, fina: Math.round(0.13 * y * 100000) / 100000, pena: 0.13 * y, ns: "", cotas: !!w.cotas, legenda: w.legenda,
traco: function (F) { return ' stroke-dasharray="' + F.map(function (G) { return Math.round(G * y * 100000) / 100000; }).join(" ") + '"'; } });
var C = B.caixa || { x0: 0, y0: 0, x1: 1, y1: 1 }, D = 4 * y;
function E(F) { return Math.round(F * 10000) / 10000; }
return '<svg xmlns="http://www.w3.org/2000/svg" class="alv-fiada" style="text-rendering:geometricPrecision;letter-spacing:0;word-spacing:0" viewBox="' + E(C.x0 - D) + " " + E(C.y0 - D) + " " + E(C.x1 - C.x0 + 2 * D) + " " + E(C.y1 - C.y0 + 2 * D) + '" preserveAspectRatio="xMidYMid meet">' + B.svg + "</svg>";
}
var u = { planta: h, entradaPlanta: e, descricao: i, tipoDe: f, CORES: j, ORDEM: k, nomePeca: l,
legendaDe: m, celulaDe: o, pontosGraute: p, sugestao: r, svgCorpo: s, svgFiada: t };
a.AlvPlanta = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
