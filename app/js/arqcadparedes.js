/*RA:d2211155162eb8d105f927a1d6635fe4:37ac64020ea35fb20419cb868c3ac10f*/
(function (a) {
"use strict";
function b(R, S) {
if (a[R]) return a[R];
if (typeof require === "function") { try { return require(S); } catch (T) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ArqGeo", "./arqgeo.js"); }
function f() { return b("ParedeCamadas", "./paredecamadas.js"); }
function g(R) { return Array.isArray(R) ? R : []; }
function h(R) { return R == null ? "" : String(R); }
function i(R, S) { var T = Number(R); return R != null && R !== "" && isFinite(T) ? T : S; }
function j(R) { return (typeof R === "number" && isFinite(R)) ? String(Math.round(R * 1000) / 1000) : "NaN"; }
function k(R, S) { if (R == null || !isFinite(R)) return "-"; return (Math.round(R * Math.pow(10, S)) / Math.pow(10, S)).toFixed(S).replace(".", ","); }
var l = "#C50606";
var m = {
comprimentoMm: 92,
minGraficoMm: 1.0,
passoTexto: 3.4,
escalas: [5, 10, 20],
hMaxStrip: 74,
topo: 13, base: 7
};
function n(R) { return h(R).toUpperCase(); }
function o(R) { return n(h(R).replace(/_/g, " ").trim()); }
function p(R) { var S = Math.round(i(R, 0) * 10000) / 10; return (S % 1 === 0 ? String(S) : k(S, 1)) + " mm"; }
function q(R) {
var S = n(R.rotulo || R.id), T = o(R.material);
var U = [S];
if (T && T !== S && S.indexOf(T) < 0) U.push(T);
U.push(i(R.e, 0) > 0 ? p(R.e) : "PELÍCULA");
return U.join(" — ");
}
function r(R) { return n(R.rotulo || R.id || "PAREDE"); }
function s(R) {
return h(R.id) + "|" + g(R.camadas).map(function (S) { return h(S.id) + ":" + i(S.e, 0) + ":" + h(S.face) + ":" + h(S.material); }).join(",");
}
function t(R, S) {
var T = null; g(R && R.estado && R.estado.caixas).forEach(function (U) { if (!T && U && String(U.id) === String(S)) T = U; });
return T;
}
function u(R, S) { var T = 0, U; for (U = 0; U < R.length; U++) if (S >= i(R[U].cota, 0) - 0.3) T = U; return T; }
function v(R, S) {
var T = e(), U = g(S.pavimentos), V = u(U, i(R.base, 0)), W = i(R.comprimento, 0), X = i(R.espessura, 0), Y = i(R.rotY, 0), Z = Math.cos(Y), _ = Math.sin(Y);
var $ = [], aa = 0, ba = [-1, 1];
ba.forEach(function (ca) {
var da = 0, ea;
for (ea = 0; ea < 5; ea++) {
var fa = (ea - 2) * W * 0.35 / 2 * 1, ga = ca * (X / 2 + 0.1), ha = [i(R.cx, 0) + fa * Z + ga * _, i(R.cz, 0) - fa * _ + ga * Z];
g(S.ambientes).forEach(function (ia) {
if (ia.status === "demolido" || ia.pav !== V || !g(ia.pts).length) return;
if (T.pontoEmPol([ha[0], ha[1]], ia.pts)) { var ja = n(ia.nome); if ($.indexOf(ja) < 0) $.push(ja); da++; }
});
}
if (!da) aa++;
});
return { nomes: $, externa: aa > 0 };
}
function w(R, S) {
var T = {}, U = [], V = S || {};
g(V.paredes).forEach(function (W) {
if (W.status === "demolido") return;
var X = t(R, W.id), Y = X && X.tipoParede && typeof X.tipoParede === "object" ? X.tipoParede : null;
if (!Y || Y.wf || g(Y.camadas).length < 2) return;
var Z = 0; g(Y.camadas).forEach(function (ba) { Z += Math.max(0, i(ba.e, 0)); });
if (!(Z > 0.005)) return;
var _ = s(Y), $ = T[_];
if (!$) { $ = T[_] = { id: h(Y.id), rotulo: h(Y.rotulo), camadas: g(Y.camadas).map(function (ba) { return { id: h(ba.id), rotulo: h(ba.rotulo), face: h(ba.face), e: i(ba.e, 0), material: h(ba.material), hach: ba.hach, mat3d: ba.mat3d }; }), espessura: Z, paredes: [], onde: [], comprimento: 0, externa: false, muros: 0 }; U.push($); }
$.paredes.push(String(W.id)); $.comprimento += i(W.comprimento, 0); if (W.muro) $.muros++;
var aa = v(W, V); aa.nomes.forEach(function (ba) { if ($.onde.indexOf(ba) < 0) $.onde.push(ba); }); if (aa.externa) $.externa = true;
});
U.forEach(function (W, X) { W.codigo = "W" + (X + 1); W.espessuraTotal = W.espessura; });
return U;
}
function x(R, S) {
var T = 0; g(S && S.paredes).forEach(function (U) {
if (U.status === "demolido") return;
var V = t(R, U.id), W = V && V.tipoParede && typeof V.tipoParede === "object" ? V.tipoParede : null;
if (!W || W.wf || g(W.camadas).length < 2) T++;
});
return T;
}
function y(R, S) {
var T = {}; w(R, S).forEach(function (U) { U.paredes.forEach(function (V) { T[V] = U.codigo; }); });
return T;
}
function z(R) {
var S = R.onde.slice(); if (R.externa) S.push(R.muros && R.muros === R.paredes.length ? "MURO / DIVISA" : "FACE EXTERNA");
return S.length ? S.join(", ") : "-";
}
function A(R, S) {
var T = 1000 / S, U = 0, V = [];
R.camadas.forEach(function (W) {
var X = Math.max(0, i(W.e, 0)) * T, Y = X <= 0 ? 0.5 : Math.max(X, m.minGraficoMm);
V.push({ k: W, y0: U, y1: U + Y, h: Y, real: X, inflada: X < m.minGraficoMm });
U += Y;
});
return { k: T, esc: S, camadas: V, h: U, inflou: V.some(function (W) { return W.inflada; }) };
}
function B(R) {
var S, T = null;
for (S = 0; S < m.escalas.length; S++) { T = A(R, m.escalas[S]); if (T.h <= m.hMaxStrip) return T; }
return T;
}
function C(R) {
var S = B(R), T = R.camadas.length;
return { lo: S, h: m.topo + Math.max(S.h, T * m.passoTexto) + m.base + 2 };
}
function D(R) { var S = [0.06, 0.2, 0.38, 0.1, 0.26], T = 0; return S.map(function (U) { var V = { x: T, w: R * U }; T += R * U; return V; }); }
function E(R, S, T) {
var U = R.E.T, V = D(T), W = d(), X = U.tabela;
var Y = S.camadas.filter(function ($) { return i($.e, 0) > 0; }).map(function ($) { return n($.rotulo || $.id) + " " + p($.e); }).join("; ");
var Z = [[S.codigo], W.quebrar(r(S), X, V[1].w - 3), W.quebrar(Y, X, V[2].w - 3), [k(S.espessura * 100, 1) + " cm"], W.quebrar(z(S), X, V[4].w - 3)];
var _ = 1; Z.forEach(function ($) { _ = Math.max(_, $.length); });
return { cel: Z, nl: _, h: _ * X * 1.35 + 2.2 };
}
function F(R, S, T) {
var U = R.E.T, V = U.tabelaCab * 1.5 + 1.2 + 6, W = V; S.forEach(function (X) { W += E(R, X, T).h; });
return W + 3;
}
function G(R, S, T) {
var U = [], V = [], W = 0;
var X = T || c().novo(c().estilo(), false), Y = 280;
R.forEach(function (Z) {
var _ = C(Z).h, $ = F(X, V.concat([Z]), Y);
var aa = 0; V.forEach(function (ba) { aa += C(ba).h; });
if (V.length && aa + _ + $ + 12 + 22 > S) { U.push(V); V = []; }
V.push(Z);
});
if (V.length) U.push(V);
void W;
return U;
}
var H = {
alvenaria: [{ a: 45, p: 1.5 }], bloco: [{ a: 45, p: 2.0 }, { a: 135, p: 2.0 }], concreto: [{ a: 45, p: 1.1 }, { a: 135, p: 3.4 }], argamassa: [{ pts: 1.5 }],
gesso: [{ a: 45, p: 0.9 }], ceramica: [{ a: 0, p: 1.3 }, { a: 90, p: 1.3 }], la: [{ a: 60, p: 1.1 }, { a: 120, p: 1.1 }], eps: [{ a: 45, p: 2.6 }], celular: [{ pts: 1.1 }],
cimenticia: [{ a: 90, p: 1.2 }], osb: [{ a: 20, p: 1.4 }], ripa: [{ a: 90, p: 1.8 }], membrana: [], imper: [], fino: [], solido: []
};
function I(R) { var S = f(); return S ? S.hachDe(R) : "solido"; }
function J(R, S, T, U, V, W) {
var X = V.y0, Y = V.y1, Z = Y - X, _ = V.k, $ = I(_), aa = H[$] || [];
R.add('<rect x="' + j(T) + '" y="' + j(X) + '" width="' + j(U - T) + '" height="' + j(Z) + '" fill="' + ($ === "fino" || !aa.length ? "#f3f3f3" : "#fff") + '" stroke="none" data-cam="ARQ-HACHURA"/>');
if (Z >= 1.7) {
var ba = [[T, X], [U, X], [U, Y], [T, Y]];
aa.forEach(function (ca) {
if (ca.pts) {
var da, ea, fa = Math.max(0.1, ca.pts * 0.09);
for (ea = X + ca.pts / 2; ea < Y - 0.2; ea += ca.pts) for (da = T + ca.pts / 2 + ((Math.round((ea - X) / ca.pts) % 2) ? ca.pts / 2 : 0); da < U - 0.3; da += ca.pts) R.add('<circle cx="' + j(da) + '" cy="' + j(ea) + '" r="' + j(fa) + '" fill="#8a8a8a" stroke="none" data-cam="ARQ-HACHURA"/>');
} else S.hachuraLinhas(ba, ca.p, ca.a).forEach(function (ga) { R.linha(ga[0], ga[1], ga[2], ga[3], "ARQ-HACHURA"); });
});
}
R.linha(T, X, U, X, W ? "ARQ-PAREDE" : "ARQ-FINA"); R.linha(T, Y, U, Y, W ? "ARQ-PAREDE" : "ARQ-FINA");
if (W) { R.linha(T, X, T, Y, "ARQ-PAREDE"); R.linha(U, X, U, Y, "ARQ-PAREDE"); }
}
function K(R, S, T) { R.linha(S - 0.9, T + 0.9, S + 0.9, T - 0.9, "MET-COTA"); }
function L(R, S) {
var T = R.slice(), U;
for (U = 1; U < T.length; U++) if (T[U] < T[U - 1] + S) T[U] = T[U - 1] + S;
var V = 0; for (U = 0; U < T.length; U++) V += T[U] - R[U]; V = T.length ? V / T.length : 0;
return T.map(function (W) { return W - V; });
}
function M(R, S, T, U, V, W, X, Y) {
var Z = c(), _ = e(), $ = S.E.T, aa = X.lo, ba = R.A;
var ca = "1:" + aa.esc, da = Z.titulo(S, T, U, W.codigo + " - " + r(W), ca, Y);
var ea = T + 40, fa = ea + m.comprimentoMm, ga = U + m.topo + Math.max(0, (Math.max(aa.h, W.camadas.length * m.passoTexto) - aa.h) / 2);
var ha = aa.camadas.map(function (Aa) { return { k: Aa.k, y0: ga + Aa.y0, y1: ga + Aa.y1, h: Aa.h, real: Aa.real, inflada: Aa.inflada }; });
ha.forEach(function (Aa) { J(S, _, ea, fa, Aa, Aa.k.face === "nucleo"); });
S.texto(ea, ga - 1.6, "FACE DE FORA", $.nota, { cor: "#444" });
S.texto(ea, ga + aa.h + $.nota + 1.2, "FACE DE DENTRO", $.nota, { cor: "#444" });
var ia = ha.map(function (Aa) { return (Aa.y0 + Aa.y1) / 2; }), ja = L(ia, m.passoTexto), ka = fa - 5, la = fa + 9, ma = fa + 12;
ha.forEach(function (Aa, Ba) {
S.add('<circle cx="' + j(ka) + '" cy="' + j(ia[Ba]) + '" r="0.45" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
S.linha(ka, ia[Ba], la, ja[Ba], "ARQ-FINA"); S.linha(la, ja[Ba], ma - 0.6, ja[Ba], "ARQ-FINA");
S.texto(ma, ja[Ba] + $.nota * 0.36, q(Aa.k), $.nota, { cor: "#000" });
});
var na = ea - 5.5, oa = ea - 17, pa = oa - 4.2, qa = L(ia, m.passoTexto), ra = ha[0].y0, sa = ha[ha.length - 1].y1;
S.linha(oa, ra, oa, sa, "MET-COTA");
S.linha(ea - 0.6, ra, oa - 1.8, ra, "MET-COTA"); K(S, oa, ra);
ha.forEach(function (Aa, Ba) {
if (!(i(Aa.k.e, 0) > 0)) return;
S.linha(ea - 0.6, Aa.y1, oa - 1.8, Aa.y1, "MET-COTA"); K(S, oa, Aa.y1);
var Ca = k(Aa.k.e * 100, 1).replace(/,0$/, "");
S.linha(oa, (Aa.y0 + Aa.y1) / 2, pa + 1.2, qa[Ba], "MET-COTA");
S.texto(pa, qa[Ba] + $.nota * 0.36, Ca, $.nota, { al: "D", cor: l });
});
(function () {
var Aa = 3.1, Ba = T + 24 + (W.codigo + " - " + r(W)).length * 3.5 + 12, Ca = U + Aa + 0.6;
S.add('<polygon points="' + j(Ba) + "," + j(Ca - Aa) + " " + j(Ba + Aa) + "," + j(Ca) + " " + j(Ba) + "," + j(Ca + Aa) + " " + j(Ba - Aa) + "," + j(Ca) + '" fill="#fff"' + c().atr(S, "ARQ-SIMBOLO", 1) + "/>");
S.texto(Ba, Ca, W.codigo, 1.9, { al: "C", meio: true });
})();
S.linha(na, ra, na, sa, "MET-COTA"); K(S, na, ra); K(S, na, sa);
var ta = k(W.espessura * 100, 1).replace(/,0$/, ""), ua = [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9], va = null, wa, xa = sa - ra;
for (wa = 0; wa < ua.length && va === null; wa++) {
var ya = ra + xa * ua[wa], za = true; ha.forEach(function (Aa) { if (Math.abs(Aa.y1 - ya) < 1.9 || Math.abs(Aa.y0 - ya) < 1.9) za = false; });
if (za) va = ya;
}
if (va === null) va = ra + xa / 2;
S.texto(na - 0.9, va + $.nota * 0.36, ta, $.nota, { al: "D", cor: l, peso: 0.2 });
void ba; void da;
return { h: X.h, inflou: aa.inflou, escala: aa.esc };
}
function N(R, S, T, U, V, W) {
var X = S.E.T, Y = D(V), Z = 6, _ = U, $ = ["TIPO", "NOME DO TIPO", "CAMADAS (DE FORA PARA DENTRO, MAIS DE 0 mm)", "ESPESSURA TOTAL", "ONDE (AMBIENTES)"];
S.texto(T, _ + X.tabelaCab * 0.8, "QUADRO DE TIPOS DE PAREDE", X.tabelaCab, { peso: 0.2 }); _ += X.tabelaCab * 1.5 + 1.2;
Y.forEach(function (ba, ca) { S.fundo(T + ba.x, _, ba.w, Z, "#ececec"); S.texto(T + ba.x + ba.w / 2, _ + Z / 2, $[ca], X.tabelaCab * 0.74, { al: "C", meio: true }); });
S.ret(T, _, V, Z, "ARQ-TABELA"); _ += Z;
var aa = _;
W.forEach(function (ba) {
var ca = E(S, ba, V);
ca.cel.forEach(function (da, ea) { da.forEach(function (fa, ga) { S.texto(T + Y[ea].x + 1.5, _ + 1.4 + X.tabela * 0.85 + ga * X.tabela * 1.35, fa, X.tabela, { peso: ea === 0 ? 0.25 : undefined }); }); });
_ += ca.h; S.linha(T, _, T + V, _, "ARQ-TABELA");
});
Y.forEach(function (ba) { S.linha(T + ba.x, aa - Z, T + ba.x, _, "ARQ-TABELA"); });
S.linha(T + V, aa - Z, T + V, _, "ARQ-TABELA");
return _;
}
function O(R, S, T, U, V) {
var W = 1, X = R.A, Y = S.E.T, Z = X.x + 4, _ = X.y + 2, $ = Math.min(X.w - 8, 280), aa = false, ba = {};
T.forEach(function (ha) {
var ia = C(ha), ja = M(R, S, Z, _, X.w - 8, ha, ia, W++); _ += ia.h; if (ja.inflou) aa = true; ba["1:" + ja.escala] = 1;
});
var ca = ["Cada corte é um trecho de parede visto em planta: a camada de fora em cima, a de dentro embaixo. Hachura pelo material da camada. Cotas em centímetros.",
aa ? "Camadas mais finas que 1 mm de papel na escala são desenhadas com 1 mm para poderem ser vistas: a cota e a chamada dizem a espessura REAL." : "",
"Película (0 mm) é a pintura: sem espessura de projeto. O traço da argamassa não é informado pelo modelo: conferir na especificação."].filter(Boolean);
var da = 0; ca.forEach(function (ha) { da += d().quebrar(ha, Y.nota, X.w - 12).length * Y.nota * 1.4; });
var ea = Math.max(_ + 4, X.y + X.h - F(S, T, $) - da - 3 - 12);
var fa = N(R, S, Z, ea, $, T), ga = fa + 3;
ca.forEach(function (ha) { d().quebrar(ha, Y.nota, X.w - 12).forEach(function (ia) { if (ga < X.y + X.h - 0.5) { S.texto(Z, ga + Y.nota * 0.8, ia, Y.nota); ga += Y.nota * 1.4; } }); });
void U; void V;
return { escala: Object.keys(ba).sort().join(" / ").replace(/1:/g, "1:"), y: ga };
}
function P(R, S, T, U, V) {
var W = { postos: [], semLugar: [] }, X = U || {}, Y = g(X.pavimentos);
if (!R || !S || typeof S.P !== "function") return W;
var Z = w(T, X), _ = R.E.T, $ = 3.1, aa = [0.5, 0.3, 0.7, 0.15, 0.85, 0.4, 0.6, 0.1, 0.9, 0.22, 0.78], ba = [];
function ca(da, ea) { return ba.some(function (fa) { return Math.abs(fa[0] - da) < 2 * $ + 1 && Math.abs(fa[1] - ea) < 2 * $ + 1; }); }
Z.forEach(function (da) {
var ea = g(X.paredes).filter(function (ga) { return da.paredes.indexOf(String(ga.id)) >= 0 && ga.status !== "demolido" && u(Y, i(ga.base, 0)) === V; });
ea.sort(function (ga, ha) { return i(ha.comprimento, 0) - i(ga.comprimento, 0); });
var fa = false;
ea.forEach(function (ga) {
if (fa) return;
var ha = i(ga.comprimento, 0), ia = i(ga.rotY, 0), ja = Math.cos(ia), ka = Math.sin(ia), la = i(ga.cx, 0), ma = i(ga.cz, 0), na = i(ga.espessura, 0.15);
aa.forEach(function (oa) {
if (fa) return;
var pa = (oa - 0.5) * ha, qa = la + pa * ja, ra = ma - pa * ka, sa = ka, ta = ja, ua = S.P(qa, ra), va = S.P(qa + sa, ra + ta);
var wa = va[0] - ua[0], xa = va[1] - ua[1], ya = Math.sqrt(wa * wa + xa * xa);
if (!(ya > 0)) return;
var za = wa / ya, Aa = xa / ya, Ba = na / 2 * ya + $ + 1.6;
[1, -1].forEach(function (Ca) {
if (fa) return;
var Da = ua[0] + za * Ba * Ca, Ea = ua[1] + Aa * Ba * Ca;
if (ca(Da, Ea) || !R.livre([Da - $ - 0.6, Ea - $ - 0.6, Da + $ + 0.6, Ea + $ + 0.6], 0.2)) return;
R.add('<polygon points="' + j(Da) + "," + j(Ea - $) + " " + j(Da + $) + "," + j(Ea) + " " + j(Da) + "," + j(Ea + $) + " " + j(Da - $) + "," + j(Ea) + '" fill="#ffffff" stroke="#000" stroke-width="0.25" data-cam="ARQ-SIMBOLO"/>');
R.texto(Da, Ea + _.nota * 0.33, da.codigo, _.nota * 0.8, { al: "C", meio: true });
ba.push([Da, Ea]); W.postos.push({ codigo: da.codigo, x: Da, y: Ea, parede: String(ga.id) }); fa = true;
});
});
});
if (!fa) W.semLugar.push(da.codigo);
});
return W;
}
var Q = { VERSAO: 1, K: m, tipos: w, semCamadas: x, codigoPorParede: y, losangos: P, planejar: G, desenhar: O, rotuloCamada: q, alturaBloco: C, ondeTxt: z, _layoutCorte: A };
a.ArqCadParedes = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
