/*RA:d5803746593ae7b6381e9bbd55b24140:83810d913c7d7b384303b3876711c968*/
(function (a) {
"use strict";
function b(x) { return Array.isArray(x) ? x : []; }
function c(x) { return x == null ? "" : String(x); }
function d(x, y) { var z = Number(x); return x != null && x !== "" && isFinite(z) ? z : y; }
function e(x) { return (typeof x === "number" && isFinite(x)) ? String(Math.round(x * 1000) / 1000) : "NaN"; }
function f(x) { return c(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(x) { return JSON.parse(JSON.stringify(x)); }
var h = {
raio: 3.5,
hBalao: 2.3,
hChamada: 2.2,
hRotulo: 2.0,
folga: 0.6,
passo: 2.2,
colFolga: 3,
noMaxW: 45,
colW: 30,
caminhos: [1, 0],
distancias: [0.8, 2.4, 4.4, 7, 10, 14, 19, 25],
longe: 2.2,
quadrantes: ["SE", "SO", "NE", "NO"],
tinta: "#222222", fio: 0.2, fioChamada: 0.15, caixaCor: "#7a7a7a"
};
var i = {
arquitetura: { estilo: "transparente", opacidade: 0.2, aresta: "#8c8c8c", piso: 0.30 },
louca: { estilo: "contorno", cor: "#9a9a9a" },
instalacao: { destaque: true, cor: "sistema", opaca: true },
outrosSistemas: "oculto"
};
function j(x) {
x = x || {};
var y = x.ambiente || {}, z = x.caixa || y;
return {
versao: 1, tipo: x.tipo === "planta" ? "planta" : "iso",
ambiente: { id: c(y.id), nome: c(y.nomeBase || y.nome) },
grupo: c(x.grupo || "esgoto"), quadrante: h.quadrantes.indexOf(x.quadrante) >= 0 ? x.quadrante : "SE",
caixa: { x0: d(z.x0, 0), x1: d(z.x1, 0), z0: d(z.z0, 0), z1: d(z.z1, 0) },
visibilidade: g(i),
k: x.k != null ? d(x.k, null) : null,
anot: { manual: {} },
criadoEm: c(x.criadoEm)
};
}
function k(x, y) { return "hidiso:" + c(x || "geral") + ":" + c(y.ambiente.id) + ":" + c(y.grupo) + ":" + y.tipo; }
function l(x) {
var y = { agua: "água", esgoto: "esgoto e ventilação", pluvial: "pluvial", gas: "gás" };
return (x.tipo === "planta" ? "Planta do ambiente" : "Isométrico do ambiente") + " — " + c(x.ambiente.nome) + " (" + (y[x.grupo] || x.grupo) + ")";
}
function m(x) {
var y = x.hidIso; return { id: k(x.obraId, y), obraId: c(x.obraId), nome: l(y), criadoEm: c(x.criadoEm || y.criadoEm), completa: false, hidIso: y,
camera: x.camera || { pos: [10, 10, 10], alvo: [0, 0, 0], up: [0, 1, 0], fov: 50 } };
}
function n(x, y, z) { return !(x[2] + z <= y[0] || y[2] + z <= x[0] || x[3] + z <= y[1] || y[3] + z <= x[1]); }
function o(x, y, z) {
var A = y[0] - z, B = y[1] - z, C = y[2] + z, D = y[3] + z;
if (Math.max(x[0], x[2]) < A || Math.min(x[0], x[2]) > C || Math.max(x[1], x[3]) < B || Math.min(x[1], x[3]) > D) return false;
function E(H, I) { return H >= A && H <= C && I >= B && I <= D; }
if (E(x[0], x[1]) || E(x[2], x[3])) return true;
var F = [[A, B, C, B], [C, B, C, D], [C, D, A, D], [A, D, A, B]];
for (var G = 0; G < 4; G++) if (q(x, F[G])) return true;
return false;
}
function p(x, y, z, A, B, C) { return (z - x) * (C - y) - (A - y) * (B - x); }
function q(x, y) {
var z = p(y[0], y[1], y[2], y[3], x[0], x[1]), A = p(y[0], y[1], y[2], y[3], x[2], x[3]), B = p(x[0], x[1], x[2], x[3], y[0], y[1]), C = p(x[0], x[1], x[2], x[3], y[2], y[3]);
return ((z > 1e-9 && A < -1e-9) || (z < -1e-9 && A > 1e-9)) && ((B > 1e-9 && C < -1e-9) || (B < -1e-9 && C > 1e-9));
}
function r(x, y, z) {
var A = y - x.x, B = z - x.y, C = Math.sqrt(A * A + B * B); if (C < 1e-9) return [x.x, x.y];
if (x.r) return [x.x + A / C * x.r, x.y + B / C * x.r];
var D = Math.abs(A) > 1e-9 ? (x.w / 2) / Math.abs(A) : Infinity, E = Math.abs(B) > 1e-9 ? (x.h / 2) / Math.abs(B) : Infinity, F = Math.min(D, E);
return [x.x + A * F, x.y + B * F];
}
function s(x) { var y = x.wBox || x.w; return [x.x - y / 2, x.y - x.h / 2, x.x + y / 2, x.y + x.h / 2]; }
function t(x, y, z) {
var A = y && y.hidIso ? y.hidIso : y, B = (A && A.anot && A.anot.manual) || {}, C = d(z.escala, 1) || 1;
var D = z.larg || function (qa, ra) { return c(qa).length * ra * 0.6; };
var E = z.compacto ? 3.0 : h.raio, F = z.compacto ? 2.0 : h.hBalao, G = z.compacto ? 1.2 : h.passo;
var H = z.area, I = z.bbox, J = b(z.obst), K = b(z.obstParede), L = b(z.seg), M = [], N = {}, O = [], P = [];
function Q(qa, ra) {
var sa = qa.tipo === "codigo" ? "c:" + c(b(qa.ids)[0] || qa.trecho) : qa.tipo === "destaque" ? "d:" + c(qa.trecho) : qa.tipo === "nivel" ? "p:piso" : (qa.tipo === "dn" ? "n:" : qa.tipo === "registro" ? "r:" : "a:") + c(qa.trecho);
var ta = sa, ua = 2; while (N[ta]) ta = sa + "#" + (ua++); N[ta] = 1; return ta;
}
b(z.pend).forEach(function (qa, ra) {
var sa = b(qa.anchors).length ? qa.anchors : [[0, 0]], ta = { tipo: qa.tipo, s: c(qa.s), key: Q(qa, ra), coluna: (qa.tipo === "codigo" || qa.tipo === "destaque") && !qa.perto, an: sa, ids: b(qa.ids) };
ta.A = qa.tipo === "dn" ? sa[Math.floor(sa.length / 2)] : sa[0];
if (qa.tipo === "codigo") {
ta.cod = c(qa.cod || ta.s); ta.qtd = d(qa.n, 1) > 1 ? "x" + d(qa.n, 1) : ""; ta.s = ta.cod;
ta.r = Math.max(E, D(ta.cod, F) / 2 + 0.7); ta.w = ta.h = 2 * ta.r; ta.fs = F; ta.wq = ta.qtd ? D(ta.qtd, h.hRotulo) : 0; ta.wBox = ta.qtd ? 2 * (ta.r + 0.7 + ta.wq) : ta.w;
}
else if (qa.tipo === "destaque") {
var ua = h.colW - h.colFolga - 4, va = ta.s.split(/\s+/), wa = [], xa = "";
va.forEach(function (Da) { var Ea = xa ? xa + " " + Da : Da; if (xa && D(Ea, h.hChamada) > ua) { wa.push(xa); xa = Da; } else xa = Ea; });
if (xa) wa.push(xa); ta.linhas = wa;
var ya = 0; wa.forEach(function (Da) { ya = Math.max(ya, D(Da, h.hChamada)); });
ta.fs = h.hChamada; ta.w = ya + 2.6; ta.h = wa.length * h.hChamada * 1.3 + 1.2;
}
else if (qa.tipo === "no_critico" && D(ta.s, h.hRotulo) > h.noMaxW) {
var za = ta.s.split(/\s{2,}/), Aa = [], Ba = "";
za.forEach(function (Da) { var Ea = Ba ? Ba + "  " + Da : Da; if (Ba && D(Ea, h.hRotulo) > h.noMaxW) { Aa.push(Ba); Ba = Da; } else Ba = Ea; });
if (Ba) Aa.push(Ba); ta.linhas = Aa;
var Ca = 0; Aa.forEach(function (Da) { Ca = Math.max(Ca, D(Da, h.hRotulo)); });
ta.fs = h.hRotulo; ta.w = Ca; ta.h = Aa.length * h.hRotulo * 1.3;
}
else { ta.fs = h.hRotulo; ta.w = D(ta.s, h.hRotulo); ta.h = h.hRotulo * 1.05; }
M.push(ta);
});
var R = [];
M.forEach(function (qa) {
var ra = B[qa.key]; if (!ra) return;
if (ra.ai != null && qa.an[ra.ai]) qa.A = qa.an[ra.ai];
qa.manual = true; qa.x = qa.A[0] + d(ra.dx, 0) * C; qa.y = qa.A[1] + d(ra.dy, 0) * C; qa.fixo = true; R.push(qa);
});
var S = M.filter(function (qa) { return qa.coluna && !qa.manual; }), T = (I.x0 + I.x1) / 2;
var U = H.h - 4;
function V(qa) { var ra = 0; qa.forEach(function (sa) { ra += sa.h + G; }); return ra - G <= U + 1e-6; }
var W = 99;
var X = { E: [], D: [] };
S.sort(function (qa, ra) { return qa.A[1] - ra.A[1] || qa.A[0] - ra.A[0]; }).forEach(function (qa) { qa.lado = qa.A[0] < T ? "E" : "D"; X[qa.lado].push(qa); });
["E", "D"].forEach(function (qa) {
var ra = qa === "E" ? "D" : "E";
while (!V(X[qa])) {
X[qa].sort(function (ta, ua) { return Math.abs(ua.A[0] - T) - Math.abs(ta.A[0] - T); });
var sa = X[qa].pop(); if (!V(X[ra].concat([sa]))) { X[qa].push(sa); break; } sa.lado = ra; X[ra].push(sa); X[ra].sort(function (ta, ua) { return ta.A[1] - ua.A[1]; });
X[qa].sort(function (ta, ua) { return ta.A[1] - ua.A[1]; });
}
});
var Y = H.y + 2, Z = H.y + H.h - 2;
function _(qa) {
qa.forEach(function (va) { va.y = Math.min(Math.max(va.ty, Y + va.h / 2), Z - va.h / 2); });
for (var ra = 1; ra < qa.length; ra++) { var sa = qa[ra - 1].y + qa[ra - 1].h / 2 + qa[ra].h / 2 + G; if (qa[ra].y < sa) qa[ra].y = sa; }
if (qa.length && qa[qa.length - 1].y + qa[qa.length - 1].h / 2 > Z) {
qa[qa.length - 1].y = Z - qa[qa.length - 1].h / 2;
for (var ta = qa.length - 2; ta >= 0; ta--) { var ua = qa[ta + 1].y - qa[ta + 1].h / 2 - qa[ta].h / 2 - G; if (qa[ta].y > ua) qa[ta].y = ua; }
}
}
function $(qa) { if (qa.x == null || !qa.A) return null; var ra = qa.coluna || qa.manual || Math.hypot(qa.x - qa.A[0], qa.y - qa.A[1]) > Math.max(qa.wBox || qa.w, qa.h) / 2 + h.longe; return ra ? aa(qa) : null; }
function aa(qa) { var ra = r(qa, qa.A[0], qa.A[1]); return [ra[0], ra[1], qa.A[0], qa.A[1]]; }
function ba(qa) { var ra = 0; for (var sa = 0; sa < qa.length; sa++) { var ta = aa(qa[sa]); for (var ua = sa + 1; ua < qa.length; ua++) if (q(ta, aa(qa[ua]))) ra++; } return ra; }
function ca(qa) { var ra = 0; qa.forEach(function (sa) { ra += Math.abs(sa.y - sa.A[1]); }); return ra; }
function da(qa, ra) {
var sa = ra.slice(); if (!sa.length) return sa;
var ta = 0; sa.forEach(function (Ia) { if (Ia.r && Ia.r > ta) ta = Ia.r; });
var ua = qa === "E" ? Math.min(I.x0 - h.colFolga, H.x + H.w) : Math.max(I.x1 + h.colFolga, H.x);
sa.forEach(function (Ia) {
Ia.lado = qa; if (Ia.r) Ia.x = qa === "E" ? ua - ta : ua + ta; else Ia.x = qa === "E" ? ua - Ia.w / 2 : ua + Ia.w / 2;
});
sa.sort(function (Ia, Ja) { return Ia.A[1] - Ja.A[1] || Ia.A[0] - Ja.A[0]; });
sa.forEach(function (Ia) { Ia.ty = Ia.A[1]; });
var va = sa.map(function (Ia) { return Ia.ty; }).sort(function (Ia, Ja) { return Ia - Ja; });
function wa(Ia) { Ia.forEach(function (Ja, Ka) { Ja.ty = va[Ka]; }); _(Ia); }
wa(sa);
for (var xa = 0; xa < 8; xa++) {
var ya = ba(sa); if (ya === 0) break;
var za = null, Aa = ya, Ba = ca(sa);
for (var Ca = 0; Ca < sa.length; Ca++) for (var Da = Ca + 1; Da < sa.length; Da++) {
var Ea = sa.slice(), Fa = Ea[Ca]; Ea[Ca] = Ea[Da]; Ea[Da] = Fa; wa(Ea);
var Ga = ba(Ea), Ha = ca(Ea);
if (Ga < Aa || (Ga === Aa && Ga < ya && Ha < Ba)) { Aa = Ga; Ba = Ha; za = Ea; }
}
if (!za) { wa(sa); break; }
sa = za; wa(sa);
}
return sa;
}
X.E = da("E", X.E); X.D = da("D", X.D);
for (var ea = 0; ea < 2; ea++) {
var fa = false;
S.slice().forEach(function (qa) {
if (qa.manual) return;
var ra = qa.lado, sa = ra === "E" ? "D" : "E", ta = ba(X.E.concat(X.D));
if (!ta || !V(X[sa].concat([qa])) || X[ra].indexOf(qa) < 0) return;
var ua = X[ra].filter(function (Da) { return Da !== qa; }), va = X[sa].concat([qa]);
var wa = { E: X.E, D: X.D }, xa = S.map(function (Da) { return [Da.x, Da.y, Da.lado]; });
var ya = da(ra, ua), za = da(sa, va), Aa = ra === "E" ? ya : za, Ba = ra === "E" ? za : ya;
var Ca = ba(Aa.concat(Ba));
if (Ca < ta) { X.E = Aa; X.D = Ba; fa = true; }
else { X.E = wa.E; X.D = wa.D; S.forEach(function (Da, Ea) { Da.x = xa[Ea][0]; Da.y = xa[Ea][1]; Da.lado = xa[Ea][2]; }); da("E", X.E); da("D", X.D); }
});
if (!fa) break;
}
["E", "D"].forEach(function (qa) {
X[qa].forEach(function (ra) {
if (qa === "E" && ra.x - ra.w / 2 < H.x) O.push("Marcação " + ra.s + ": passa da borda esquerda da área.");
if (qa === "D" && ra.x + ra.w / 2 > H.x + H.w) O.push("Marcação " + ra.s + ": passa da borda direita da área.");
R.push(ra);
});
});
var ga = { aparelho: 0, registro: 1, nivel: 2, dn: 3 };
var ha = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]];
function ia(qa, ra, sa) {
var ta = qa.wBox || qa.w, ua = [ra - ta / 2, sa - qa.h / 2, ra + ta / 2, sa + qa.h / 2], va = 0.35;
if (ua[0] < H.x || ua[1] < H.y || ua[2] > H.x + H.w || ua[3] > H.y + H.h) return false;
var wa;
for (wa = 0; wa < J.length; wa++) if (n(ua, J[wa], 0.2)) return false;
if (qa.tipo !== "codigo") for (wa = 0; wa < K.length; wa++) if (n(ua, K[wa], 0.2)) return false;
for (wa = 0; wa < L.length; wa++) if (o(L[wa], ua, va + d(L[wa][4], 0))) return false;
for (wa = 0; wa < R.length; wa++) { var xa = s(R[wa]); if (n(ua, xa, h.folga)) return false; }
var ya = { x: ra, y: sa, w: ta, h: qa.h, r: 0 }, za = null;
if (Math.hypot(ra - qa.A0[0], sa - qa.A0[1]) > Math.max(ta, qa.h) / 2 + h.longe) { var Aa = r(ya, qa.A0[0], qa.A0[1]); za = [Aa[0], Aa[1], qa.A0[0], qa.A0[1]]; }
for (wa = 0; wa < R.length; wa++) {
var Ba = $(R[wa]); if (!Ba) continue;
if (za && q(za, Ba)) return false;
if (o(Ba, ua, 0.2)) return false;
}
return true;
}
M.filter(function (qa) { return !qa.coluna && !qa.manual; }).sort(function (qa, ra) { return ga[qa.tipo] - ga[ra.tipo]; }).forEach(function (qa) {
var ra = false;
for (var sa = 0; sa < h.distancias.length && !ra; sa++) {
for (var ta = 0; ta < qa.an.length && !ra; ta++) {
var ua = qa.an[(ta + Math.floor(qa.an.length / 2)) % qa.an.length];
for (var va = 0; va < ha.length && !ra; va++) {
var wa = ha[va], xa = h.distancias[sa], ya = ua[0] + wa[0] * (qa.w / 2 + xa) * (wa[1] !== 0 && wa[0] !== 0 ? 0.75 : 1), za = ua[1] + wa[1] * (qa.h / 2 + xa);
qa.A0 = ua; if (ia(qa, ya, za)) { qa.x = ya; qa.y = za; qa.A = ua; qa.ai = qa.an.indexOf(ua); qa.dist = xa; ra = true; }
}
}
}
if (ra) R.push(qa); else { qa.omitido = true; P.push(qa.s); }
});
if (P.length) O.push(P.length + " rótulo(s) sem lugar livre ficaram de fora do desenho (constam nas tabelas): " + P.slice(0, 5).join("; ") + ".");
var ja = M.filter(function (qa) { return !qa.omitido && qa.x != null; }), ka = [];
ja.forEach(function (qa) {
var ra = Math.hypot(qa.x - qa.A[0], qa.y - qa.A[1]) > (qa.coluna || qa.manual ? 0 : Math.max(qa.w, qa.h) / 2 + h.longe);
if (!(qa.coluna || qa.manual || ra)) return;
if (Math.hypot(qa.x - qa.A[0], qa.y - qa.A[1]) <= (qa.r || Math.max(qa.w, qa.h) / 2) + 0.4) return;
var sa = r(qa, qa.A[0], qa.A[1]); ka.push({ it: qa, seg: [sa[0], sa[1], qa.A[0], qa.A[1]] });
x.linha(sa[0], sa[1], qa.A[0], qa.A[1], "HID-CHAMADA", ' data-vi-chamada="' + f(qa.key) + '"');
x.ponto(qa.A[0], qa.A[1], 0.4, h.tinta);
});
ja.forEach(function (qa) {
var ra = ' data-vi="' + f(qa.key) + '"';
if (qa.tipo === "codigo") {
x.add('<circle cx="' + e(qa.x) + '" cy="' + e(qa.y) + '" r="' + e(qa.r) + '" fill="#ffffff" stroke="' + h.tinta + '" stroke-width="' + e(h.fio) + '"' + ra + '/>');
x.texto(qa.x, qa.y, qa.s, qa.fs, { al: "C", meio: true, attr: ra });
if (qa.qtd) { var sa = qa.lado === "E" ? -1 : 1; x.texto(qa.x + sa * (qa.r + 0.7 + qa.wq / 2), qa.y, qa.qtd, h.hRotulo, { al: "C", meio: true, attr: ra }); }
} else if (qa.tipo === "destaque") {
x.add('<rect x="' + e(qa.x - qa.w / 2) + '" y="' + e(qa.y - qa.h / 2) + '" width="' + e(qa.w) + '" height="' + e(qa.h) + '" fill="#ffffff" stroke="' + h.caixaCor + '" stroke-width="' + e(h.fioChamada) + '"' + ra + '/>');
var ta = qa.linhas.length, ua = qa.y - (ta - 1) * qa.fs * 1.3 / 2;
qa.linhas.forEach(function (xa, ya) { x.texto(qa.x, ua + ya * qa.fs * 1.3, xa, qa.fs, { al: "C", meio: true, attr: ra + ' font-style="italic"' }); });
} else if (qa.linhas) {
var va = qa.linhas.length, wa = qa.y - (va - 1) * qa.fs * 1.3 / 2;
qa.linhas.forEach(function (xa, ya) { x.texto(qa.x, wa + ya * qa.fs * 1.3, xa, qa.fs, { al: "C", meio: true, attr: ra }); });
} else x.texto(qa.x, qa.y, qa.s, qa.fs, { al: "C", meio: true, attr: ra });
});
var la = 0, ma = [], na, oa;
for (na = 0; na < ka.length; na++) for (oa = na + 1; oa < ka.length; oa++) if (q(ka[na].seg, ka[oa].seg)) { la++; ma.push([ka[na].it.s, ka[oa].it.s]); }
var pa = []; Object.keys(B).forEach(function (qa) { if (!M.some(function (ra) { return ra.key === qa; })) pa.push({ key: qa, s: c(B[qa].s), dx: B[qa].dx, dy: B[qa].dy }); });
if (pa.length) O.push(pa.length + " marcação(ões) ligada(s) a peça que não existe mais no modelo (órfã): " + pa.slice(0, 5).map(function (qa) { return qa.s || qa.key; }).join("; ") + ".");
return { itens: ja.map(function (qa) { return { key: qa.key, tipo: qa.tipo, s: qa.s, x: qa.x, y: qa.y, w: qa.w, h: qa.h, r: qa.r || 0, ax: qa.A[0], ay: qa.A[1], ai: qa.ai != null ? qa.ai : null, manual: !!qa.manual, ids: qa.ids }; }),
orfaos: pa, avisos: O, cruzamentos: la, cruzPares: ma, omitidos: P, bbox: I };
}
function u(x, y, z, A, B, C, D, E, F) {
var G = x.hidIso || x; G.anot = G.anot || { manual: {} }; G.anot.manual = G.anot.manual || {};
var H = d(D, 1) || 1;
G.anot.manual[y] = { dx: Math.round((z - B) / H * 100) / 100, dy: Math.round((A - C) / H * 100) / 100, s: c(E) };
if (typeof F === "number" && F >= 0) G.anot.manual[y].ai = F;
return G.anot.manual[y];
}
function v(x, y) { var z = x.hidIso || x; if (y == null) { z.anot.manual = {}; return true; } if (z.anot && z.anot.manual && z.anot.manual[y]) { delete z.anot.manual[y]; return true; } return false; }
var w = { VERSAO: 1, K: h, VIS_PADRAO: i, nova: j, registro: m, idDa: k, nomeDa: l, compor: t, mover: u, soltar: v, _int: { cruza: q, segCaixa: o, bordaDe: r } };
a.HidVistaIso = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
