/*RA:8c1885de644de0458eb0850e185fe97a:dcbc927298e3329347247a89dcfb7657*/
(function (a) {
"use strict";
function b(ga, ha) {
if (a[ga]) return a[ga];
if (typeof require === "function") { try { return require(ha); } catch (ia) {} }
return null;
}
function c(ga, ha) { if (ga == null || ga === "") return ha; var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function d(ga) { return typeof ga === "number" && isFinite(ga); }
function e(ga) { return Math.round(ga * 1e6) / 1e6; }
function f(ga) { return Math.round(ga * 1e4) / 1e4; }
function g(ga) { return Array.isArray(ga) ? ga : []; }
function h(ga) { return ga == null ? "" : String(ga); }
function i(ga) { return ga == null ? ga : JSON.parse(JSON.stringify(ga)); }
function j(ga, ha) { return !!ga && Object.prototype.hasOwnProperty.call(ga, ha); }
var k = { face: "Na face da parede", centro: "No centro da parede", nucleo: "No núcleo da camada", centroNucleo: "No centro do núcleo" };
var l = "face";
var m = { nome: "Ambiente", deslocLimite: 2.8, deslocBase: 0 };
var n = { delimitado: "Delimitado", naoDelimitado: "Não delimitado", redundante: "Redundante" };
var o = {
nome: ["texto", 80], numero: ["texto", 24], acabPiso: ["texto", 120], acabBase: ["texto", 120], acabParede: ["texto", 120],
acabForro: ["texto", 120], ocupacao: ["texto", 80], ocupante: ["texto", 80], departamento: ["texto", 80], comentarios: ["texto", 300],
imagem: ["texto", 300], nivelId: ["nivel"], limiteSuperior: ["nivel"], deslocLimite: ["medida", 100], deslocBase: ["medida", 100],
ponto: ["ponto"], params: ["mapa"], servicos: ["servicos", 16], partesPiso: ["partes", 12]
};
function p() { var ga = b("BimEdit", "./bimedit.js"); return (ga && ga.CAMPOS_AMBIENTE) || o; }
function q(ga, ha) {
var ia = p();
Object.keys(ha || {}).forEach(function (ja) {
var ka = ia[ja], la = ha[ja]; if (!ka) return;
if (ka[0] === "texto") { if (la == null || String(la).trim() === "") delete ga[ja]; else ga[ja] = String(la).trim().slice(0, ka[1]); }
else if (ka[0] === "medida") { if (la == null || la === "") delete ga[ja]; else if (d(Number(la)) && Math.abs(Number(la)) <= ka[1]) ga[ja] = e(Number(la)); }
else if (ka[0] === "nivel") { if (la == null || la === "") delete ga[ja]; else ga[ja] = String(la).slice(0, 120); }
else if (ka[0] === "ponto") { if (la && d(Number(la.x)) && d(Number(la.z))) ga.ponto = { x: e(Number(la.x)), z: e(Number(la.z)) }; }
else if (ka[0] === "servicos") {
var ma = b("BimEdit", "./bimedit.js"), na = ma && ma.limparServicosAmbiente ? ma.limparServicosAmbiente(la) : [];
if (na.length) ga.servicos = na; else delete ga.servicos;
}
else if (ka[0] === "partes") {
var oa = Array.isArray(la) ? la.slice(0, ka[1]) : [];
if (oa.length) ga.partesPiso = i(oa); else delete ga.partesPiso;
}
else if (ka[0] === "mapa" && la && typeof la === "object" && !Array.isArray(la)) {
var pa = ga.params || (ga.params = {});
Object.keys(la).forEach(function (qa) { if (la[qa] === null) delete pa[qa]; else pa[qa] = typeof la[qa] === "string" ? la[qa].slice(0, 300) : la[qa]; });
if (!Object.keys(pa).length) delete ga.params;
}
});
return ga;
}
function r(ga, ha) { return ga[0] * ha[1] - ga[1] * ha[0]; }
function s(ga, ha) { return [ga[0] - ha[0], ga[1] - ha[1]]; }
function t(ga) { var ha = 0; for (var ia = 0, ja = ga.length; ia < ja; ia++) { var ka = ga[ia], la = ga[(ia + 1) % ja]; ha += ka[0] * la[1] - la[0] * ka[1]; } return ha / 2; }
function u(ga) { var ha = 0; for (var ia = 0, ja = ga.length; ia < ja; ia++) { var ka = ga[ia], la = ga[(ia + 1) % ja]; ha += Math.sqrt((la[0] - ka[0]) * (la[0] - ka[0]) + (la[1] - ka[1]) * (la[1] - ka[1])); } return ha; }
function v(ga, ha, ia) {
var ja = ia[0] - ha[0], ka = ia[1] - ha[1], la = ja * ja + ka * ka, ma = la > 0 ? ((ga[0] - ha[0]) * ja + (ga[1] - ha[1]) * ka) / la : 0;
ma = Math.max(0, Math.min(1, ma));
var na = ha[0] + ma * ja - ga[0], oa = ha[1] + ma * ka - ga[1];
return Math.sqrt(na * na + oa * oa);
}
function w(ga, ha, ia) { for (var ja = 0; ja < ha.length; ja++) if (v(ga, ha[ja], ha[(ja + 1) % ha.length]) <= ia) return true; return false; }
function x(ga, ha) {
var ia = ga[0], ja = ga[1], ka = false;
for (var la = 0, ma = ha.length - 1; la < ha.length; ma = la++) {
var na = ha[la], oa = ha[ma];
if (((na[1] > ja) !== (oa[1] > ja)) && (ia < (oa[0] - na[0]) * (ja - na[1]) / (oa[1] - na[1]) + na[0])) ka = !ka;
}
return ka;
}
function y(ga, ha) {
var ia = c(ga.espessura, 0), ja = g(ga.tipoParede && ga.tipoParede.camadas).filter(function (pa) { return pa && c(pa.e, 0) > 0; });
var ka = { face: 0, centro: ia / 2, nucleo: 0, centroNucleo: ia / 2 };
var la = -1; ja.forEach(function (pa, qa) { if (pa.face === "nucleo" && la < 0) la = qa; });
if (la < 0) return ka;
var ma = ga.inverterFaces ? ja.slice().reverse() : ja;
if (ga.inverterFaces) la = ja.length - 1 - la;
if (ha > 0) { ma = ma.slice().reverse(); la = ma.length - 1 - la; }
var na = 0; for (var oa = 0; oa < la; oa++) na += c(ma[oa].e, 0);
ka.nucleo = na; ka.centroNucleo = na + c(ma[la].e, 0) / 2;
return ka;
}
var z = { face: 0, centro: 0, nucleo: 0, centroNucleo: 0 };
function A(ga, ha, ia) { return ga <= ia + 1e-4 && ha > ia + 1e-4; }
function B(ga, ha, ia, ja) {
var ka = b("BimArq", "./bimarq.js"), la = [], ma = [];
var na = b("BimCurva", "./bimcurva.js"), oa = [];
g(ga && ga.caixas).forEach(function (ra) {
if (!ra || ra.delimitaAmbiente === false) return;
if (ra.tipo === "parede") {
if (!(c(ra.espessura, 0) > 0) || !(c(ra.comprimento, 0) > 0)) return;
var sa = ka ? ka.frameDe(ra) : null; if (!sa) return;
var ta = sa.y1; g(ra.topo).forEach(function (Ha) { ta = Math.max(ta, c(Ha.a, 0) + Math.abs(c(Ha.b, 0)) * sa.L); });
if (!A(sa.y0, ta, ia)) return;
if (na && na.ehCurva(ra)) { oa.push(ra); return; }
var ua = ka.pecasParede(ra, []), va = y(ra, -1), wa = y(ra, 1);
var xa = function (Ha) { return (Ha < 0) !== !!ra.inverterFaces ? "fora" : "dentro"; };
g(ua.pecas).forEach(function (Ha) {
var Ia = Ha.pts; if (Ia.length !== 4) return;
ma.push({ pts: Ia, fonte: { tipo: "parede", id: ra.id } });
var Ja = [
{ tipo: "parede", id: ra.id, s: -1, face: xa(-1), off: va, prio: 3 },
{ tipo: "parede", id: ra.id, s: 0, face: "ponta", off: z, prio: 2 },
{ tipo: "parede", id: ra.id, s: 1, face: xa(1), off: wa, prio: 3 },
{ tipo: "parede", id: ra.id, s: 0, face: "ponta", off: z, prio: 2 }
];
for (var Ka = 0; Ka < 4; Ka++) la.push({ a: Ia[Ka], b: Ia[(Ka + 1) % 4], tag: Ja[Ka] });
});
} else if (ra.tipo === "pilar") {
var ya = ra.basePilar != null ? c(ra.basePilar, 0) : c(ra.cy, 0) - c(ra.altura, 0) / 2;
if (!A(ya, ya + c(ra.altura, 0), ia) || !ka) return;
var za = ka.frameDe(ra), Aa = ra.perfil ? ka.secao(ra.perfil) : null, Ba;
if (Aa && Aa.ok && g(Aa.contorno).length >= 3) Ba = Aa.contorno;
else { var Ca = c(ra.comprimento, 0) / 2, Da = c(ra.espessura, 0) / 2; if (!(Ca > 0 && Da > 0)) return; Ba = [[-Ca, -Da], [Ca, -Da], [Ca, Da], [-Ca, Da]]; }
var Ea = Ba.map(function (Ha) { return ka.aMundo(za, Ha[0], Ha[1]); });
ma.push({ pts: Ea, fonte: { tipo: "pilar", id: ra.id } });
var Fa = { tipo: "pilar", id: ra.id, s: 0, face: "pilar", off: z, prio: 2 };
for (var Ga = 0; Ga < Ea.length; Ga++) la.push({ a: Ea[Ga], b: Ea[(Ga + 1) % Ea.length], tag: Fa });
}
});
if (oa.length) na.contornosAmbiente(oa).forEach(function (ra) {
var sa = ra.c, ta = y(sa, -1), ua = y(sa, 1), va = {};
var wa = function (ya) { return (ya < 0) !== !!sa.inverterFaces ? "fora" : "dentro"; };
function xa(ya, za) {
var Aa = ya + "|" + (za ? za.k : "");
if (!va[Aa]) va[Aa] = ya ? { tipo: "parede", id: sa.id, s: ya, face: wa(ya), off: ya < 0 ? ta : ua, prio: 3 } : { tipo: "parede", id: sa.id, s: 0, face: "ponta", off: z, prio: 2 };
if (za) va[Aa].arco = za;
return va[Aa];
}
ra.pecas.forEach(function (ya) {
ma.push({ pts: ya.pts, fonte: { tipo: "parede", id: sa.id } });
ya.arestas.forEach(function (za) { la.push({ a: za.a, b: za.b, tag: xa(za.lado || 0, za.arco) }); });
});
});
var pa = la.length, qa = {};
g(ga && ga.separadores).forEach(function (ra) {
if (!ra) return;
var sa = ra.nivelId == null ? "" : String(ra.nivelId);
if (sa !== ha && !(ja && sa === "")) return;
var ta = F(ra, la, pa, ma);
if (ta.mudou) qa[ra.id] = ta;
la.push({ a: [ta.x0, ta.z0], b: [ta.x1, ta.z1], tag: { tipo: "separador", id: ra.id, s: 0, face: "separador", off: z, prio: 1 } });
});
return { segs: la, pegadas: ma, separadores: qa };
}
var C = 1.5, D = 0.6, E = 2e-3;
function F(ga, ha, ia, ja) {
var ka = { x0: ga.x0, z0: ga.z0, x1: ga.x1, z1: ga.z1, mudou: false };
if (ga.acompanhar === false) return ka;
var la = [c(ga.x0, NaN), c(ga.z0, NaN)], ma = [c(ga.x1, NaN), c(ga.z1, NaN)];
if (!d(la[0]) || !d(la[1]) || !d(ma[0]) || !d(ma[1])) return ka;
var na = Math.sqrt((ma[0] - la[0]) * (ma[0] - la[0]) + (ma[1] - la[1]) * (ma[1] - la[1])); if (!(na > 1e-6)) return ka;
function oa(ta) {
for (var ua = 0; ua < ha.length; ua++) if (v(ta, ha[ua].a, ha[ua].b) <= E) return false;
for (var va = 0; va < ja.length; va++) if (x(ta, ja[va].pts)) return false;
return true;
}
function pa(ta, ua) {
var va = null, wa = null, xa = Math.min(na / 2, D);
for (var ya = 0; ya < ia; ya++) {
var za = ha[ya].a, Aa = s(ha[ya].b, za), Ba = r(ua, Aa);
if (Math.abs(Ba) < 1e-12) continue;
var Ca = s(za, ta), Da = r(Ca, Aa) / Ba, Ea = r(Ca, ua) / Ba;
if (Ea < -1e-9 || Ea > 1 + 1e-9) continue;
if (Da < -E && Da >= -xa) { if (va == null || Da < va) va = Da; }
else if (Da > E && Da <= C) { if (wa == null || Da < wa) wa = Da; }
}
var Fa = va != null ? va : wa;
return Fa == null ? null : [e(ta[0] + Fa * ua[0]), e(ta[1] + Fa * ua[1])];
}
var qa = [(ma[0] - la[0]) / na, (ma[1] - la[1]) / na];
if (oa(la)) { var ra = pa(la, [-qa[0], -qa[1]]); if (ra) { ka.x0 = ra[0]; ka.z0 = ra[1]; ka.mudou = true; } }
if (oa(ma)) { var sa = pa(ma, qa); if (sa) { ka.x1 = sa[0]; ka.z1 = sa[1]; ka.mudou = true; } }
return ka;
}
var G = 1e-3, H = 1e-3;
function I() {
var ga = {}, ha = [];
return {
pts: ha,
id: function (ia) {
var ja = Math.floor(ia[0] / H), ka = Math.floor(ia[1] / H);
for (var la = -1; la <= 1; la++) for (var ma = -1; ma <= 1; ma++) {
var na = ga[(ja + la) + "," + (ka + ma)]; if (!na) continue;
for (var oa = 0; oa < na.length; oa++) { var pa = ha[na[oa]]; if (Math.abs(pa[0] - ia[0]) <= H && Math.abs(pa[1] - ia[1]) <= H) return na[oa]; }
}
ha.push([ia[0], ia[1]]); var qa = ja + "," + ka; (ga[qa] = ga[qa] || []).push(ha.length - 1);
return ha.length - 1;
}
};
}
function J(ga) {
var ha = [];
ga.forEach(function (Za) {
var _a = [Number(Za.a[0]), Number(Za.a[1])], $a = [Number(Za.b[0]), Number(Za.b[1])];
if (!d(_a[0]) || !d(_a[1]) || !d($a[0]) || !d($a[1])) return;
var ab = s($a, _a), bb = ab[0] * ab[0] + ab[1] * ab[1]; if (!(bb > 1e-12)) return;
ha.push({ a: _a, b: $a, d: ab, L2: bb, L: Math.sqrt(bb), tag: Za.tag, ts: [0, 1],
x0: Math.min(_a[0], $a[0]) - G, x1: Math.max(_a[0], $a[0]) + G, z0: Math.min(_a[1], $a[1]) - G, z1: Math.max(_a[1], $a[1]) + G });
});
var ia = ha.length, ja, ka, la, ma = Infinity, na = -Infinity, oa = Infinity, pa = -Infinity, qa = [];
for (ja = 0; ja < ia; ja++) { qa.push(ja); if (ha[ja].x0 < ma) ma = ha[ja].x0; if (ha[ja].x1 > na) na = ha[ja].x1; if (ha[ja].z0 < oa) oa = ha[ja].z0; if (ha[ja].z1 > pa) pa = ha[ja].z1; }
var ra = na - ma >= pa - oa, sa = ra ? "x0" : "z0", ta = ra ? "x1" : "z1", ua = ra ? "z0" : "x0", va = ra ? "z1" : "x1";
qa.sort(function (Za, _a) { return ha[Za][sa] - ha[_a][sa] || Za - _a; });
var wa = qa.map(function (Za) { return ha[Za][sa]; }), xa = qa.map(function (Za) { return ha[Za][ta]; }), ya = qa.map(function (Za) { return ha[Za][ua]; }), za = qa.map(function (Za) { return ha[Za][va]; });
for (ka = 0; ka < ia; ka++) for (la = ka + 1; la < ia; la++) {
if (xa[ka] < wa[la]) break;
if (za[ka] < ya[la] || za[la] < ya[ka]) continue;
var Aa = ha[qa[ka] < qa[la] ? qa[ka] : qa[la]], Ba = ha[qa[ka] < qa[la] ? qa[la] : qa[ka]];
var Ca = r(Aa.d, Ba.d), Da = s(Ba.a, Aa.a);
if (Math.abs(Ca) > 1e-9 * Aa.L * Ba.L) {
var Ea = r(Da, Ba.d) / Ca, Fa = r(Da, Aa.d) / Ca, Ga = G / Aa.L, Ha = G / Ba.L;
if (Ea >= -Ga && Ea <= 1 + Ga && Fa >= -Ha && Fa <= 1 + Ha) { Aa.ts.push(Math.max(0, Math.min(1, Ea))); Ba.ts.push(Math.max(0, Math.min(1, Fa))); }
} else if (Math.abs(r(Da, Aa.d)) / Aa.L < G) {
[Ba.a, Ba.b].forEach(function (Za) { var _a = ((Za[0] - Aa.a[0]) * Aa.d[0] + (Za[1] - Aa.a[1]) * Aa.d[1]) / Aa.L2; if (_a > 0 && _a < 1) Aa.ts.push(_a); });
[Aa.a, Aa.b].forEach(function (Za) { var _a = ((Za[0] - Ba.a[0]) * Ba.d[0] + (Za[1] - Ba.a[1]) * Ba.d[1]) / Ba.L2; if (_a > 0 && _a < 1) Ba.ts.push(_a); });
}
}
var Ia = I(), Ja = {}, Ka = [];
ha.forEach(function (Za) {
Za.ts.sort(function (db, eb) { return db - eb; });
var _a = Za.ts.map(function (db) { return Ia.id([Za.a[0] + db * Za.d[0], Za.a[1] + db * Za.d[1]]); });
for (var $a = 0; $a + 1 < _a.length; $a++) {
var ab = _a[$a], bb = _a[$a + 1]; if (ab === bb) continue;
var cb = ab < bb ? ab + "|" + bb : bb + "|" + ab;
if (!Ja[cb]) { Ja[cb] = { u: ab, v: bb, tag: Za.tag }; Ka.push(cb); }
else if (Za.tag.prio > Ja[cb].tag.prio) Ja[cb].tag = Za.tag;
}
});
var La = {}, Ma = {};
Ka.forEach(function (Za) { var _a = Ja[Za]; Ma[Za] = true; (La[_a.u] = La[_a.u] || []).push(_a.v); (La[_a.v] = La[_a.v] || []).push(_a.u); });
function Na(Za, _a) { return Za < _a ? Za + "|" + _a : _a + "|" + Za; }
var Oa = {}, Pa = [];
Object.keys(La).forEach(function (Za) { Oa[Za] = La[Za].length; if (Oa[Za] === 1) Pa.push(Number(Za)); });
while (Pa.length) {
var Qa = Pa.pop(); if (Oa[Qa] !== 1) continue;
for (var Ra = 0; Ra < La[Qa].length; Ra++) {
var Sa = La[Qa][Ra], Ta = Na(Qa, Sa); if (!Ma[Ta]) continue;
Ma[Ta] = false; Oa[Qa]--; Oa[Sa]--; if (Oa[Sa] === 1) Pa.push(Sa);
break;
}
}
var Ua = Ia.pts, Va = {}, Wa = {};
Ka.forEach(function (Za) { if (!Ma[Za]) return; var _a = Ja[Za]; (Va[_a.u] = Va[_a.u] || []).push(_a.v); (Va[_a.v] = Va[_a.v] || []).push(_a.u); });
Object.keys(Va).forEach(function (Za) {
var _a = Ua[Za];
Va[Za].sort(function ($a, ab) { return Math.atan2(Ua[$a][1] - _a[1], Ua[$a][0] - _a[0]) - Math.atan2(Ua[ab][1] - _a[1], Ua[ab][0] - _a[0]); });
Wa[Za] = {}; Va[Za].forEach(function ($a, ab) { Wa[Za][$a] = ab; });
});
var Xa = {}, Ya = [];
Ka.forEach(function (Za) {
if (!Ma[Za]) return;
var _a = Ja[Za];
[[_a.u, _a.v], [_a.v, _a.u]].forEach(function ($a) {
if (Xa[$a[0] + ">" + $a[1]]) return;
var ab = [], bb = [], cb = $a[0], db = $a[1], eb = 0;
do {
Xa[cb + ">" + db] = 1; ab.push(cb); bb.push(Ja[Na(cb, db)].tag);
var fb = Va[db], gb = Wa[db][cb], hb = fb[(gb - 1 + fb.length) % fb.length];
cb = db; db = hb;
} while (!(cb === $a[0] && db === $a[1]) && ++eb < 100000);
var ib = ab.map(function (jb) { return Ua[jb]; });
Ya.push({ ids: ab, pts: ib, tags: bb, area: t(ib) });
});
});
return { ciclos: Ya };
}
var K = 1e-3;
function L(ga, ha) {
var ia = Math.sqrt(ga[0] * ga[0] + ga[1] * ga[1]), ja = Math.sqrt(ha[0] * ha[0] + ha[1] * ha[1]);
return ia > 1e-12 && ja > 1e-12 && Math.abs(r(ga, ha)) / (ia * ja) < K && ga[0] * ha[0] + ga[1] * ha[1] > 0;
}
function M(ga) {
var ha = ga.tags.slice(), ia = ha.length, ja = ga.pts;
function ka(qa) { return s(ja[(qa + 1) % ia], ja[qa]); }
for (var la = 0; la < 2; la++) for (var ma = 0; ma < ia; ma++) {
var na = ha[ma]; if (na.tipo !== "parede" || na.s !== 0) continue;
var oa = (ma - 1 + ia) % ia, pa = (ma + 1) % ia;
if (ha[oa].tipo === "parede" && ha[oa].s !== 0 && L(ka(oa), ka(ma))) ha[ma] = ha[oa];
else if (ha[pa].tipo === "parede" && ha[pa].s !== 0 && L(ka(ma), ka(pa))) ha[ma] = ha[pa];
}
return ha;
}
function N(ga, ha, ia) {
var ja = ga.slice(), ka = ha.slice(), la = ia.slice(), ma = true;
while (ma && ja.length > 3) {
ma = false;
for (var na = 0; na < ja.length && ja.length > 3; na++) {
var oa = ja[(na - 1 + ja.length) % ja.length], pa = ja[na], qa = ja[(na + 1) % ja.length];
var ra = s(pa, oa), sa = s(qa, pa), ta = Math.sqrt(ra[0] * ra[0] + ra[1] * ra[1]), ua = Math.sqrt(sa[0] * sa[0] + sa[1] * sa[1]);
var va = (na - 1 + ja.length) % ja.length;
if (ta < 1e-9 || ua < 1e-9 || (L(ra, sa) && Math.abs(ka[va] - ka[na]) < 1e-12 && la[va] === la[na])) {
ja.splice(na, 1); ka.splice(na, 1); la.splice(na, 1); ma = true; na--;
}
}
}
return { pts: ja, offs: ka, tags: la };
}
function O(ga, ha) {
var ia = ga.length, ja = [], ka = [];
for (var la = 0; la < ia; la++) {
var ma = ga[la], na = ga[(la + 1) % ia], oa = s(na, ma), pa = Math.sqrt(oa[0] * oa[0] + oa[1] * oa[1]);
var qa = [oa[0] / pa, oa[1] / pa], ra = [qa[1], -qa[0]];
ja.push({ p: [ma[0] + ra[0] * ha[la], ma[1] + ra[1] * ha[la]], u: qa, n: ra, off: ha[la] });
}
for (var sa = 0; sa < ia; sa++) {
var ta = ja[(sa - 1 + ia) % ia], ua = ja[sa], va = ga[sa], wa = r(ta.u, ua.u);
if (Math.abs(wa) > K) {
var xa = r(s(ua.p, ta.p), ua.u) / wa;
ka.push([ta.p[0] + xa * ta.u[0], ta.p[1] + xa * ta.u[1]]);
} else if (Math.abs(ta.off - ua.off) < 1e-12 && ta.u[0] * ua.u[0] + ta.u[1] * ua.u[1] > 0) {
ka.push([va[0] + ua.n[0] * ua.off, va[1] + ua.n[1] * ua.off]);
} else {
ka.push([va[0] + ta.n[0] * ta.off, va[1] + ta.n[1] * ta.off]);
ka.push([va[0] + ua.n[0] * ua.off, va[1] + ua.n[1] * ua.off]);
}
}
return ka;
}
function P(ga) { return ga.tipo + "|" + ga.id + "|" + ga.s + (ga.arco ? "|" + ga.arco.k : ""); }
function Q(ga, ha) {
var ia = M(ga);
var ja = ia.some(function (na) { return na && na.arco; }) ? b("BimCurva", "./bimcurva.js") : null;
if (ja) return ja.medirCiclo(ga, ha, ia);
var ka = ia.map(function (na) { return ha === "face" ? 0 : c(na.off && na.off[ha], 0); });
var la = N(ga.pts, ka, ia.map(function (na) { return ha === "face" ? "f" : String(na.off && na.off[ha]); }));
var ma = ha === "face" ? la.pts : O(la.pts, la.offs);
return { pts: ma, area: t(ma), perimetro: u(ma) };
}
function R(ga) {
var ha = [];
ga.forEach(function (ja) {
var ka = M(ja);
var la = N(ja.pts, ka.map(function () { return 0; }), ka.map(P));
var ma = {}; ka.forEach(function (na) { ma[P(na)] = na; });
la.pts.forEach(function (na, oa) {
var pa = la.pts[(oa + 1) % la.pts.length], qa = ma[la.tags[oa]] || {};
var ra = { tipo: qa.tipo || "?", id: qa.id != null ? qa.id : null };
if (qa.tipo === "parede") ra.face = qa.face;
var sa = { x0: e(na[0]), z0: e(na[1]), x1: e(pa[0]), z1: e(pa[1]), comprimento: e(Math.sqrt((pa[0] - na[0]) * (pa[0] - na[0]) + (pa[1] - na[1]) * (pa[1] - na[1]))), fonte: ra };
if (qa.arco) sa.arco = qa.arco;
ha.push(sa);
});
});
var ia = ha.some(function (ja) { return ja.arco; }) ? b("BimCurva", "./bimcurva.js") : null;
if (ia) ha = ia.juntarLadosArco(ha);
return ha;
}
function S(ga) { return ga.map(function (ha) { return { x: e(ha[0]), z: e(ha[1]) }; }); }
function T(ga) {
var ha = {}, ia = {};
g(ga).forEach(function (ja) { if (ja && ja.id != null && ja.elevacao != null && ja.elevacao !== "" && d(Number(ja.elevacao))) { ha[String(ja.id)] = Number(ja.elevacao); ia[String(ja.id)] = h(ja.nome) || String(ja.id); } });
return { elev: ha, nome: ia, tem: Object.keys(ha).length > 0 };
}
function U(ga) {
var ha = {}, ia = {}, ja = [], ka = 1;
ga.forEach(function (la) {
var ma = la && la.numero ? h(la.numero) : ""; if (!ma) return;
if (ha[ma]) ja.push("Número \"" + ma + "\" repetido em ambientes (" + ha[ma] + " e " + la.id + ").");
else ha[ma] = la.id;
});
ga.forEach(function (la) {
if (!la || la.numero) return;
while (ha[String(ka)]) ka++;
ia[la.id] = String(ka); ha[String(ka)] = la.id; ka++;
});
return { numeros: ia, avisos: ja };
}
function V(ga, ha) {
ha = ha || {};
var ia = k[ha.regra] ? ha.regra : (ga && k[ga.ambienteRegra] ? ga.ambienteRegra : l);
var ja = T(ha.niveis), ka = g(ga && ga.ambientes).filter(function (ta) { return ta && ta.id != null; });
var la = U(ka), ma = la.avisos.slice(), na = {}, oa = [], pa = {}, qa = [], ra = {}, sa = {};
ka.forEach(function (ta) {
var ua = ta.nivelId == null ? "" : String(ta.nivelId), va = [];
var wa = 0;
if (ua && j(ja.elev, ua)) wa = ja.elev[ua];
else if (ua && ja.tem) va.push("O nível deste ambiente não existe mais na obra.");
var xa = d(ta.deslocBase) ? ta.deslocBase : m.deslocBase, ya = d(ta.deslocLimite) ? ta.deslocLimite : m.deslocLimite;
var za = ta.limiteSuperior != null && ta.limiteSuperior !== "" ? String(ta.limiteSuperior) : ua, Aa = wa;
if (za !== ua) {
if (j(ja.elev, za)) Aa = ja.elev[za];
else { va.push("O limite superior deste ambiente não existe mais na obra: vale o próprio nível."); za = ua; }
}
var Ba = wa + xa, Ca = Aa + ya, Da = Ca - Ba;
if (!(Da >= 0.01)) { va.push("O limite superior fica abaixo da base do ambiente: a altura não delimitada não fecha."); Da = null; }
var Ea = {
estado: "naoDelimitado", regra: ia, regraNome: k[ia], area: null, perimetro: null, volume: null, areaFace: null, perimetroFace: null,
altura: Da != null ? e(Da) : null, base: e(Ba), topo: e(Ca), deslocBase: xa, deslocLimite: ya,
limiteSuperior: za || null, limiteSuperiorNome: za ? (ja.nome[za] || za) : null, nivelNome: ua ? (ja.nome[ua] || ua) : null,
numeroAuto: la.numeros[ta.id] || null, contorno: [], furos: [], lados: [], avisos: va
};
na[ta.id] = Ea; oa.push(Ea);
var Fa = ua + "|" + e(Ba);
if (!pa[Fa]) { pa[Fa] = { nk: ua, yc: Ba, ambs: [] }; qa.push(Fa); }
pa[Fa].ambs.push(ta);
});
qa.forEach(function (ta) {
var ua = pa[ta], va = B(ga, ua.nk, ua.yc), wa = null, xa = {};
Object.keys(va.separadores).forEach(function (ya) { if (!sa[ya]) sa[ya] = va.separadores[ya]; });
ua.ambs.forEach(function (ya) {
var za = na[ya.id], Aa = ya.ponto ? [c(ya.ponto.x, NaN), c(ya.ponto.z, NaN)] : [NaN, NaN];
if (!d(Aa[0]) || !d(Aa[1])) { za.avisos.push("O ambiente não tem ponto de colocação válido."); return; }
var Ba = va.pegadas.filter(function (La) { return !w(Aa, La.pts, 1e-7) && x(Aa, La.pts); })[0];
if (Ba) { za.avisos.push("O ponto do ambiente está dentro de " + (Ba.fonte.tipo === "pilar" ? "um pilar" : "uma parede") + " (" + Ba.fonte.id + "): ambiente não delimitado."); return; }
if (!wa) wa = J(va.segs);
var Ca = function (La) { return w(Aa, La.pts, 1e-7) || x(Aa, La.pts); };
var Da = null, Ea = -1;
wa.ciclos.forEach(function (La, Ma) { if (La.area > 1e-9 && Ca(La) && (!Da || La.area < Da.area)) { Da = La; Ea = Ma; } });
if (!Da) { za.avisos.push("Ambiente não delimitado: o ponto não está numa região fechada por paredes, pilares ou separadores de ambiente."); return; }
if (j(xa, Ea)) { za.estado = "redundante"; za.avisos.push("Ambiente redundante: a região já é do ambiente " + xa[Ea] + " (dois ambientes na mesma região fechada)."); return; }
xa[Ea] = ya.id;
var Fa = wa.ciclos.filter(function (La) { return La.area < -1e-9 && !Ca(La) && x(La.pts[0], Da.pts) && !w(La.pts[0], Da.pts, 1e-7); });
var Ga = Fa.filter(function (La) { return !Fa.some(function (Ma) { return Ma !== La && Math.abs(Ma.area) > Math.abs(La.area) && x(La.pts[0], Ma.pts); }); });
var Ha = [Da].concat(Ga).map(function (La) { return Q(La, "face"); });
var Ia = ia === "face" ? Ha : [Da].concat(Ga).map(function (La) { return Q(La, ia); });
var Ja = function (La, Ma) { return La.reduce(function (Na, Oa) { return Na + Oa[Ma]; }, 0); };
za.estado = "delimitado";
var Ka = Ja(Ha, "area");
za.areaFace = f(Ka); za.perimetroFace = f(Ja(Ha, "perimetro"));
za.area = f(Ja(Ia, "area")); za.perimetro = f(Ja(Ia, "perimetro"));
za.volume = za.altura != null ? f(Ka * za.altura) : null;
za.contorno = S(Ia[0].pts); za.furos = Ia.slice(1).map(function (La) { return S(La.pts); });
za.lados = R([Da].concat(Ga));
ra[ya.id] = Ha.map(function (La) { return La.pts; });
});
});
ca(ga, ka, na, ra);
oa.forEach(function (ta) { if (!ta.avisos.length) delete ta.avisos; });
return { regra: ia, porId: na, avisos: ma, separadores: sa };
}
function W(ga, ha, ia, ja, ka, la) {
function ma(va) { var wa = ha + ia * va[0] + ja * va[1] - ka; return la ? -wa : wa; }
var na = [];
for (var oa = 0, pa = ga.length; oa < pa; oa++) {
var qa = ga[oa], ra = ga[(oa + 1) % pa], sa = ma(qa), ta = ma(ra);
if (sa >= 0) na.push(qa);
if ((sa >= 0) !== (ta >= 0)) { var ua = sa / (sa - ta); na.push([qa[0] + ua * (ra[0] - qa[0]), qa[1] + ua * (ra[1] - qa[1])]); }
}
return na.length >= 3 && Math.abs(t(na)) > 1e-12 ? na : null;
}
function X(ga, ha) { return (t(ga) > 0) === ha ? ga : ga.slice().reverse(); }
function Y(ga) {
var ha = ga.filter(function (ia) { return ia && ia.length >= 3; });
return ha.length ? [X(ha[0], true)].concat(ha.slice(1).map(function (ia) { return X(ia, false); })) : [];
}
function Z(ga, ha) {
if (!ha.length || !x(ga, ha[0])) return false;
for (var ia = 1; ia < ha.length; ia++) if (x(ga, ha[ia])) return false;
return true;
}
var _ = 1e-5;
function $(ga, ha, ia) {
for (var ja = 0; ja < ia.length; ja++) for (var ka = 0, la = ia[ja], ma = la.length; ka < ma; ka++) {
var na = la[ka], oa = la[(ka + 1) % ma];
if (v(ga, na, oa) <= _) { var pa = s(oa, na); return pa[0] * ha[0] + pa[1] * ha[1] > 0 ? 1 : -1; }
}
return 0;
}
function aa(ga, ha, ia) {
var ja = s(ha, ga), ka = Math.sqrt(ja[0] * ja[0] + ja[1] * ja[1]), la = [0, 1];
ia.forEach(function (ma) {
for (var na = 0, oa = ma.length; na < oa; na++) {
var pa = ma[na], qa = s(ma[(na + 1) % oa], pa), ra = Math.sqrt(qa[0] * qa[0] + qa[1] * qa[1]); if (!(ra > 1e-12)) continue;
var sa = r(ja, qa), ta = s(pa, ga), ua = _ / ra;
if (Math.abs(sa) > 1e-12 * ka * ra) {
var va = r(ta, qa) / sa, wa = r(ta, ja) / sa;
if (va > 0 && va < 1 && wa >= -ua && wa <= 1 + ua) la.push(va);
} else if (Math.abs(r(ta, ja)) / ka < _) {
[pa, ma[(na + 1) % oa]].forEach(function (ya) { var za = ((ya[0] - ga[0]) * ja[0] + (ya[1] - ga[1]) * ja[1]) / (ka * ka); if (za > 0 && za < 1) la.push(za); });
}
if (v(pa, ga, ha) <= _) { var xa = ((pa[0] - ga[0]) * ja[0] + (pa[1] - ga[1]) * ja[1]) / (ka * ka); if (xa > 0 && xa < 1) la.push(xa); }
}
});
return la.sort(function (ma, na) { return ma - na; });
}
function ba(ga, ha) {
var ia = { area: 0, sx: 0, sz: 0 };
function ja(la, ma) { var na = la[0] * ma[1] - ma[0] * la[1]; ia.area += na / 2; ia.sx += (la[0] + ma[0]) * na / 6; ia.sz += (la[1] + ma[1]) * na / 6; }
function ka(la, ma, na) {
la.forEach(function (oa) {
for (var pa = 0, qa = oa.length; pa < qa; pa++) {
var ra = oa[pa], sa = oa[(pa + 1) % qa], ta = s(sa, ra), ua = aa(ra, sa, ma);
for (var va = 0; va + 1 < ua.length; va++) {
if (ua[va + 1] - ua[va] < 1e-12) continue;
var wa = [ra[0] + ta[0] * ua[va], ra[1] + ta[1] * ua[va]], xa = [ra[0] + ta[0] * ua[va + 1], ra[1] + ta[1] * ua[va + 1]], ya = [(wa[0] + xa[0]) / 2, (wa[1] + xa[1]) / 2];
var za = $(ya, ta, ma);
if (za !== 0) { if (za > 0 && na) ja(wa, xa); continue; }
if (Z(ya, ma)) ja(wa, xa);
}
}
});
}
ka(ga, ha, true); ka(ha, ga, false);
return ia;
}
function ca(ga, ha, ia, ja) {
var ka = g(ga && ga.forros).filter(function (oa) { return oa && oa.ok !== false && oa.delimitaAmbiente !== false && g(oa.contorno).length >= 3; });
if (!ka.length) return;
var la = b("BimForro", "./bimforro.js"); if (!la || !la.ambienteDoForro) return;
var ma = ha.map(function (oa) { return { id: oa.id, nivelId: oa.nivelId, calc: ia[oa.id] }; });
var na = {};
ka.forEach(function (oa) {
var pa = la.ambienteDoForro(oa, ma); if (!pa) return;
var qa = ia[pa.id], ra = ja[pa.id];
if (!qa || qa.estado !== "delimitado" || qa.altura == null || !ra) return;
var sa = Y([g(oa.contorno).map(function (Ea) { return [c(Ea.x, NaN), c(Ea.z, NaN)]; })].concat(g(oa.furos).map(function (Ea) { return g(Ea && Ea.pts).map(function (Fa) { return [c(Fa.x, NaN), c(Fa.z, NaN)]; }); })));
if (!sa.length || sa.some(function (Ea) { return Ea.some(function (Fa) { return !d(Fa[0]) || !d(Fa[1]); }); })) return;
var ta = c(oa.inclinacao, 0) * Math.PI / 180, ua = c(oa.cota, NaN) - qa.base, va = 0, wa = 0;
if (ta > 0) {
var xa = c(oa.dirInclinacao, 0) * Math.PI / 180, ya = Math.tan(ta);
va = Math.cos(xa) * ya; wa = Math.sin(xa) * ya; ua -= c(oa.projMin, 0) * ya;
}
if (!d(ua)) return;
var za = sa;
if (ta > 0) {
za = [];
for (var Aa = 0; Aa < sa.length; Aa++) {
var Ba = W(sa[Aa], ua, va, wa, 1e-6, false); Ba = Ba && W(Ba, ua, va, wa, qa.altura - 1e-9, true);
if (Ba) za.push(Ba); else if (Aa === 0) return;
}
} else if (!(ua > 1e-6) || !(ua < qa.altura - 1e-9)) return;
var Ca = ba(Y(ra), za); if (!(Ca.area > 1e-9)) return;
var Da = ua * Ca.area + va * Ca.sx + wa * Ca.sz;
if (!(Da > 0)) return;
(na[pa.id] = na[pa.id] || []).push({ id: String(oa.id), area: Ca.area, altura: Da / Ca.area });
});
Object.keys(na).forEach(function (oa) {
var pa = ia[oa], qa = c(pa.areaFace, 0), ra = qa, sa = 0, ta = [];
na[oa].sort(function (ua, va) { return ua.altura - va.altura; }).forEach(function (ua) {
var va = Math.min(ua.area, ra); if (!(va > 1e-9)) return;
sa += va * ua.altura; ra -= va; ta.push({ id: ua.id, area: f(va), altura: e(ua.altura) });
});
if (!ta.length) return;
sa += Math.max(0, ra) * pa.altura;
pa.volume = f(sa); pa.alturaVolume = qa > 0 ? e(sa / qa) : pa.altura; pa.forrosVolume = ta;
});
}
function da(ga, ha, ia, ja) {
var ka = B(ga, ha == null ? "" : String(ha), ia, !!ja), la = J(ka.segs), ma = [], na = [];
la.ciclos.forEach(function (ra) { if (ra.area > 1e-9) ma.push(ra); else if (ra.area < -1e-9) na.push(ra); });
function oa(ra) {
var sa = 0, ta = -1;
for (var ua = 0; ua < ra.pts.length; ua++) { var va = ra.pts[ua], wa = ra.pts[(ua + 1) % ra.pts.length], xa = Math.sqrt((wa[0] - va[0]) * (wa[0] - va[0]) + (wa[1] - va[1]) * (wa[1] - va[1])); if (xa > ta) { ta = xa; sa = ua; } }
return sa;
}
function pa(ra) {
var sa = oa(ra), ta = ra.pts[sa], ua = ra.pts[(sa + 1) % ra.pts.length], va = ua[0] - ta[0], wa = ua[1] - ta[1], xa = Math.sqrt(va * va + wa * wa);
if (!(xa > 1e-9)) return true;
var ya = [(ta[0] + ua[0]) / 2 - wa / xa * 2e-3, (ta[1] + ua[1]) / 2 + va / xa * 2e-3];
return ka.pegadas.some(function (za) { return !w(ya, za.pts, 1e-9) && x(ya, za.pts); });
}
var qa = [];
ma.forEach(function (ra) {
if (pa(ra)) return;
var sa = na.filter(function (va) { return x(va.pts[0], ra.pts) && !w(va.pts[0], ra.pts, 1e-7); });
var ta = sa.filter(function (va) { return !sa.some(function (wa) { return wa !== va && Math.abs(wa.area) > Math.abs(va.area) && x(va.pts[0], wa.pts); }); });
var ua = ra.area; ta.forEach(function (va) { ua -= Math.abs(va.area); });
qa.push({ pts: ra.pts, furos: ta.map(function (va) { return va.pts; }), area: ua, areaBruta: ra.area, tags: ra.tags });
});
return { regioes: qa, pegadas: ka.pegadas, separadores: ka.separadores };
}
var ea = { ambiente: 1, ajustarAmbiente: 1, separador: 1, delimitar: 1, ambienteRegra: 1 };
var fa = {
REGRAS: k, REGRA_PADRAO: l, PADRAO: m, ESTADOS: n, OPS: ea,
ehOp: function (ga) { return !!ea[ga]; },
aplicarOp: function (ga, ha) {
if (!ga || !ha) return false;
var ia = ha.amb;
if (ga.op === "mover" || ga.op === "apagar") {
if (!ia || ga.id == null) return false;
if (ia.ambs[ga.id]) {
if (ga.op === "apagar") { delete ia.ambs[ga.id]; ia.ordem.splice(ia.ordem.indexOf(ga.id), 1); return true; }
var ja = ia.ambs[ga.id], ka = ja.ponto || { x: 0, z: 0 };
if (d(ga.dx) || d(ga.dz)) ja.ponto = { x: e(ka.x + c(ga.dx, 0)), z: e(ka.z + c(ga.dz, 0)) };
else ja.ponto = { x: e(c(ga.cx, ka.x)), z: e(c(ga.cz, ka.z)) };
return true;
}
if (ia.seps[ga.id]) {
if (ga.op === "apagar") { delete ia.seps[ga.id]; ia.ordemS.splice(ia.ordemS.indexOf(ga.id), 1); return true; }
var la = ia.seps[ga.id], ma, na;
if (d(ga.dx) || d(ga.dz)) { ma = c(ga.dx, 0); na = c(ga.dz, 0); }
else { ma = c(ga.cx, 0) - (la.x0 + la.x1) / 2; na = c(ga.cz, 0) - (la.z0 + la.z1) / 2; }
la.x0 = e(la.x0 + ma); la.x1 = e(la.x1 + ma); la.z0 = e(la.z0 + na); la.z1 = e(la.z1 + na);
return true;
}
return false;
}
if (!ea[ga.op]) return false;
var oa = b("BimEdit", "./bimedit.js");
if (oa && oa.opAmbienteValida && !oa.opAmbienteValida(ga)) return false;
if (ga.op === "delimitar") {
var pa = ha.caixas && ha.caixas[ga.id];
if (!pa || (pa.tipo !== "parede" && pa.tipo !== "pilar")) return false;
if (ga.delimita === false) pa.delimitaAmbiente = false; else delete pa.delimitaAmbiente;
return true;
}
ia = ha.amb || (ha.amb = { ambs: {}, ordem: [], seps: {}, ordemS: [], regra: null });
if (ga.op === "ambienteRegra") { ia.regra = ga.regra; return true; }
if (ga.op === "ambiente") {
var qa = { id: ga.id }, ra = {};
Object.keys(ga).forEach(function (sa) { if (sa !== "op" && sa !== "id") ra[sa] = ga[sa]; });
q(qa, ra);
if (!qa.ponto) return false;
ia.ambs[ga.id] = qa; if (ia.ordem.indexOf(ga.id) < 0) ia.ordem.push(ga.id);
return true;
}
if (ga.op === "ajustarAmbiente") {
if (!ia.ambs[ga.id]) return false;
q(ia.ambs[ga.id], ga.campos);
return true;
}
if (ga.op === "separador") {
ia.seps[ga.id] = { id: ga.id, x0: e(ga.x0), z0: e(ga.z0), x1: e(ga.x1), z1: e(ga.z1) };
if (ga.nivelId != null && ga.nivelId !== "") ia.seps[ga.id].nivelId = String(ga.nivelId);
if (ga.acompanhar === false) ia.seps[ga.id].acompanhar = false;
if (ia.ordemS.indexOf(ga.id) < 0) ia.ordemS.push(ga.id);
return true;
}
return false;
},
fim: function (ga, ha, ia) {
if (!ga || !ga.amb || !ha) return;
var ja = ga.amb;
ha.ambientes = ja.ordem.map(function (la) { return i(ja.ambs[la]); });
ha.separadores = ja.ordemS.map(function (la) { return i(ja.seps[la]); });
ha.ambienteRegra = ja.regra || l;
var ka = V(ha, { regra: ha.ambienteRegra, niveis: ia });
ha.ambientes.forEach(function (la) { la.calc = ka.porId[la.id]; });
ha.separadores.forEach(function (la) {
var ma = ka.separadores[la.id]; if (!ma) return;
la.clicado = { x0: la.x0, z0: la.z0, x1: la.x1, z1: la.z1 };
la.x0 = ma.x0; la.z0 = ma.z0; la.x1 = ma.x1; la.z1 = ma.z1;
});
if (ka.avisos.length) ha.ambientesAvisos = ka.avisos;
},
calcular: V,
medir: function (ga, ha, ia, ja) { return V(ga, { regra: ia, niveis: ja }).porId[ha] || null; },
lados: function (ga, ha, ia) { var ja = V(ga, { regra: "face", niveis: ia }).porId[ha]; return ja ? ja.lados : []; },
numero: function (ga) { return ga ? (ga.numero ? h(ga.numero) : (ga.calc && ga.calc.numeroAuto) || null) : null; },
estadoTexto: function (ga) { return ga && ga.calc ? n[ga.calc.estado] || "" : ""; },
novoId: function (ga, ha) {
var ia = {};
["caixas", "familias", "coberturas", "volumes", "ambientes", "separadores", "eixos", "anotacoes"].forEach(function (la) { g(ga && ga[la]).forEach(function (ma) { if (ma && ma.id != null) ia[String(ma.id)] = 1; }); });
var ja = ha || "amb", ka = 1; while (ia[ja + ka]) ka++;
return ja + ka;
},
opAmbiente: function (ga, ha, ia, ja) {
if (!ha || !d(Number(ha.x)) || !d(Number(ha.z))) return { ok: false, motivo: "Clique dentro da região do ambiente." };
var ka = { op: "ambiente", id: fa.novoId(ga, "amb"), ponto: { x: e(Number(ha.x)), z: e(Number(ha.z)) } };
if (ia != null && ia !== "") ka.nivelId = String(ia);
Object.keys(ja || {}).forEach(function (ma) { if (ma !== "ponto" && ma !== "nivelId" && ja[ma] != null) ka[ma] = ja[ma]; });
var la = b("BimEdit", "./bimedit.js");
if (la && la.opAmbienteValida && !la.opAmbienteValida(ka)) return { ok: false, motivo: "Campo do ambiente com formato inválido." };
return { ok: true, op: ka };
},
arranjo: J, offsetsParede: y, deslocar: O, regioes: da,
intersecao: function (ga, ha) { return ba(Y(ga), Y(ha)); }
};
a.BimAmbiente = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
