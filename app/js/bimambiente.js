/*RA:74010d657f8a6b03cc571cd59fe7ea69:e42fcc094508639783e465682c4c9fe3*/
(function (a) {
"use strict";
function b(ia, ja) {
if (a[ia]) return a[ia];
if (typeof require === "function") { try { return require(ja); } catch (ka) {} }
return null;
}
function c(ia, ja) { if (ia == null || ia === "") return ja; var ka = Number(ia); return isFinite(ka) ? ka : ja; }
function d(ia) { return typeof ia === "number" && isFinite(ia); }
function e(ia) { return Math.round(ia * 1e6) / 1e6; }
function f(ia) { return Math.round(ia * 1e4) / 1e4; }
function g(ia) { return Array.isArray(ia) ? ia : []; }
function h(ia) { return ia == null ? "" : String(ia); }
function i(ia) { return ia == null ? ia : JSON.parse(JSON.stringify(ia)); }
function j(ia, ja) { return !!ia && Object.prototype.hasOwnProperty.call(ia, ja); }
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
function p() { var ia = b("BimEdit", "./bimedit.js"); return (ia && ia.CAMPOS_AMBIENTE) || o; }
function q(ia, ja) {
var ka = p();
Object.keys(ja || {}).forEach(function (la) {
var ma = ka[la], na = ja[la]; if (!ma) return;
if (ma[0] === "texto") { if (na == null || String(na).trim() === "") delete ia[la]; else ia[la] = String(na).trim().slice(0, ma[1]); }
else if (ma[0] === "medida") { if (na == null || na === "") delete ia[la]; else if (d(Number(na)) && Math.abs(Number(na)) <= ma[1]) ia[la] = e(Number(na)); }
else if (ma[0] === "nivel") { if (na == null || na === "") delete ia[la]; else ia[la] = String(na).slice(0, 120); }
else if (ma[0] === "ponto") { if (na && d(Number(na.x)) && d(Number(na.z))) ia.ponto = { x: e(Number(na.x)), z: e(Number(na.z)) }; }
else if (ma[0] === "servicos") {
var oa = b("BimEdit", "./bimedit.js"), pa = oa && oa.limparServicosAmbiente ? oa.limparServicosAmbiente(na) : [];
if (pa.length) ia.servicos = pa; else delete ia.servicos;
}
else if (ma[0] === "partes") {
var qa = Array.isArray(na) ? na.slice(0, ma[1]) : [];
if (qa.length) ia.partesPiso = i(qa); else delete ia.partesPiso;
}
else if (ma[0] === "mapa" && na && typeof na === "object" && !Array.isArray(na)) {
var ra = ia.params || (ia.params = {});
Object.keys(na).forEach(function (sa) { if (na[sa] === null) delete ra[sa]; else ra[sa] = typeof na[sa] === "string" ? na[sa].slice(0, 300) : na[sa]; });
if (!Object.keys(ra).length) delete ia.params;
}
});
return ia;
}
function r(ia, ja) { return ia[0] * ja[1] - ia[1] * ja[0]; }
function s(ia, ja) { return [ia[0] - ja[0], ia[1] - ja[1]]; }
function t(ia) { var ja = 0; for (var ka = 0, la = ia.length; ka < la; ka++) { var ma = ia[ka], na = ia[(ka + 1) % la]; ja += ma[0] * na[1] - na[0] * ma[1]; } return ja / 2; }
function u(ia) { var ja = 0; for (var ka = 0, la = ia.length; ka < la; ka++) { var ma = ia[ka], na = ia[(ka + 1) % la]; ja += Math.sqrt((na[0] - ma[0]) * (na[0] - ma[0]) + (na[1] - ma[1]) * (na[1] - ma[1])); } return ja; }
function v(ia, ja, ka) {
var la = ka[0] - ja[0], ma = ka[1] - ja[1], na = la * la + ma * ma, oa = na > 0 ? ((ia[0] - ja[0]) * la + (ia[1] - ja[1]) * ma) / na : 0;
oa = Math.max(0, Math.min(1, oa));
var pa = ja[0] + oa * la - ia[0], qa = ja[1] + oa * ma - ia[1];
return Math.sqrt(pa * pa + qa * qa);
}
function w(ia, ja, ka) { for (var la = 0; la < ja.length; la++) if (v(ia, ja[la], ja[(la + 1) % ja.length]) <= ka) return true; return false; }
function x(ia, ja) {
var ka = ia[0], la = ia[1], ma = false;
for (var na = 0, oa = ja.length - 1; na < ja.length; oa = na++) {
var pa = ja[na], qa = ja[oa];
if (((pa[1] > la) !== (qa[1] > la)) && (ka < (qa[0] - pa[0]) * (la - pa[1]) / (qa[1] - pa[1]) + pa[0])) ma = !ma;
}
return ma;
}
function y(ia, ja) {
var ka = c(ia.espessura, 0), la = g(ia.tipoParede && ia.tipoParede.camadas).filter(function (ra) { return ra && c(ra.e, 0) > 0; });
var ma = { face: 0, centro: ka / 2, nucleo: 0, centroNucleo: ka / 2 };
var na = -1; la.forEach(function (ra, sa) { if (ra.face === "nucleo" && na < 0) na = sa; });
if (na < 0) return ma;
var oa = ia.inverterFaces ? la.slice().reverse() : la;
if (ia.inverterFaces) na = la.length - 1 - na;
if (ja > 0) { oa = oa.slice().reverse(); na = oa.length - 1 - na; }
var pa = 0; for (var qa = 0; qa < na; qa++) pa += c(oa[qa].e, 0);
ma.nucleo = pa; ma.centroNucleo = pa + c(oa[na].e, 0) / 2;
return ma;
}
var z = { face: 0, centro: 0, nucleo: 0, centroNucleo: 0 };
function A(ia, ja, ka) { return ia <= ka + 1e-4 && ja > ka + 1e-4; }
function B(ia, ja, ka, la) {
var ma = b("BimArq", "./bimarq.js"), na = [], oa = [];
var pa = b("BimCurva", "./bimcurva.js"), qa = [];
g(ia && ia.caixas).forEach(function (ta) {
if (!ta || ta.delimitaAmbiente === false) return;
if (ta.tipo === "parede") {
if (!(c(ta.espessura, 0) > 0) || !(c(ta.comprimento, 0) > 0)) return;
var ua = ma ? ma.frameDe(ta) : null; if (!ua) return;
var va = ua.y1; g(ta.topo).forEach(function (Ja) { va = Math.max(va, c(Ja.a, 0) + Math.abs(c(Ja.b, 0)) * ua.L); });
if (!A(ua.y0, va, ka)) return;
if (pa && pa.ehCurva(ta)) { qa.push(ta); return; }
var wa = ma.pecasParede(ta, []), xa = y(ta, -1), ya = y(ta, 1);
var za = function (Ja) { return (Ja < 0) !== !!ta.inverterFaces ? "fora" : "dentro"; };
g(wa.pecas).forEach(function (Ja) {
var Ka = Ja.pts; if (Ka.length !== 4) return;
oa.push({ pts: Ka, fonte: { tipo: "parede", id: ta.id } });
var La = [
{ tipo: "parede", id: ta.id, s: -1, face: za(-1), off: xa, prio: 3 },
{ tipo: "parede", id: ta.id, s: 0, face: "ponta", off: z, prio: 2 },
{ tipo: "parede", id: ta.id, s: 1, face: za(1), off: ya, prio: 3 },
{ tipo: "parede", id: ta.id, s: 0, face: "ponta", off: z, prio: 2 }
];
for (var Ma = 0; Ma < 4; Ma++) na.push({ a: Ka[Ma], b: Ka[(Ma + 1) % 4], tag: La[Ma] });
});
} else if (ta.tipo === "pilar") {
var Aa = ta.basePilar != null ? c(ta.basePilar, 0) : c(ta.cy, 0) - c(ta.altura, 0) / 2;
if (!A(Aa, Aa + c(ta.altura, 0), ka) || !ma) return;
var Ba = ma.frameDe(ta), Ca = ta.perfil ? ma.secao(ta.perfil) : null, Da;
if (Ca && Ca.ok && g(Ca.contorno).length >= 3) Da = Ca.contorno;
else { var Ea = c(ta.comprimento, 0) / 2, Fa = c(ta.espessura, 0) / 2; if (!(Ea > 0 && Fa > 0)) return; Da = [[-Ea, -Fa], [Ea, -Fa], [Ea, Fa], [-Ea, Fa]]; }
var Ga = Da.map(function (Ja) { return ma.aMundo(Ba, Ja[0], Ja[1]); });
oa.push({ pts: Ga, fonte: { tipo: "pilar", id: ta.id } });
var Ha = { tipo: "pilar", id: ta.id, s: 0, face: "pilar", off: z, prio: 2 };
for (var Ia = 0; Ia < Ga.length; Ia++) na.push({ a: Ga[Ia], b: Ga[(Ia + 1) % Ga.length], tag: Ha });
}
});
if (qa.length) pa.contornosAmbiente(qa).forEach(function (ta) {
var ua = ta.c, va = y(ua, -1), wa = y(ua, 1), xa = {};
var ya = function (Aa) { return (Aa < 0) !== !!ua.inverterFaces ? "fora" : "dentro"; };
function za(Aa, Ba) {
var Ca = Aa + "|" + (Ba ? Ba.k : "");
if (!xa[Ca]) xa[Ca] = Aa ? { tipo: "parede", id: ua.id, s: Aa, face: ya(Aa), off: Aa < 0 ? va : wa, prio: 3 } : { tipo: "parede", id: ua.id, s: 0, face: "ponta", off: z, prio: 2 };
if (Ba) xa[Ca].arco = Ba;
return xa[Ca];
}
ta.pecas.forEach(function (Aa) {
oa.push({ pts: Aa.pts, fonte: { tipo: "parede", id: ua.id } });
Aa.arestas.forEach(function (Ba) { na.push({ a: Ba.a, b: Ba.b, tag: za(Ba.lado || 0, Ba.arco) }); });
});
});
var ra = na.length, sa = {};
g(ia && ia.separadores).forEach(function (ta) {
if (!ta) return;
var ua = ta.nivelId == null ? "" : String(ta.nivelId);
if (ua !== ja && !(la && ua === "")) return;
var va = F(ta, na, ra, oa);
if (va.mudou) sa[ta.id] = va;
na.push({ a: [va.x0, va.z0], b: [va.x1, va.z1], tag: { tipo: "separador", id: ta.id, s: 0, face: "separador", off: z, prio: 1 } });
});
return { segs: na, pegadas: oa, separadores: sa };
}
var C = 1.5, D = 0.6, E = 2e-3;
function F(ia, ja, ka, la) {
var ma = { x0: ia.x0, z0: ia.z0, x1: ia.x1, z1: ia.z1, mudou: false };
if (ia.acompanhar === false) return ma;
var na = [c(ia.x0, NaN), c(ia.z0, NaN)], oa = [c(ia.x1, NaN), c(ia.z1, NaN)];
if (!d(na[0]) || !d(na[1]) || !d(oa[0]) || !d(oa[1])) return ma;
var pa = Math.sqrt((oa[0] - na[0]) * (oa[0] - na[0]) + (oa[1] - na[1]) * (oa[1] - na[1])); if (!(pa > 1e-6)) return ma;
function qa(va) {
for (var wa = 0; wa < ja.length; wa++) if (v(va, ja[wa].a, ja[wa].b) <= E) return false;
for (var xa = 0; xa < la.length; xa++) if (x(va, la[xa].pts)) return false;
return true;
}
function ra(va, wa) {
var xa = null, ya = null, za = Math.min(pa / 2, D);
for (var Aa = 0; Aa < ka; Aa++) {
var Ba = ja[Aa].a, Ca = s(ja[Aa].b, Ba), Da = r(wa, Ca);
if (Math.abs(Da) < 1e-12) continue;
var Ea = s(Ba, va), Fa = r(Ea, Ca) / Da, Ga = r(Ea, wa) / Da;
if (Ga < -1e-9 || Ga > 1 + 1e-9) continue;
if (Fa < -E && Fa >= -za) { if (xa == null || Fa < xa) xa = Fa; }
else if (Fa > E && Fa <= C) { if (ya == null || Fa < ya) ya = Fa; }
}
var Ha = xa != null ? xa : ya;
return Ha == null ? null : [e(va[0] + Ha * wa[0]), e(va[1] + Ha * wa[1])];
}
var sa = [(oa[0] - na[0]) / pa, (oa[1] - na[1]) / pa];
if (qa(na)) { var ta = ra(na, [-sa[0], -sa[1]]); if (ta) { ma.x0 = ta[0]; ma.z0 = ta[1]; ma.mudou = true; } }
if (qa(oa)) { var ua = ra(oa, sa); if (ua) { ma.x1 = ua[0]; ma.z1 = ua[1]; ma.mudou = true; } }
return ma;
}
var G = 1e-3, H = 1e-3;
function I() {
var ia = {}, ja = [];
return {
pts: ja,
id: function (ka) {
var la = Math.floor(ka[0] / H), ma = Math.floor(ka[1] / H);
for (var na = -1; na <= 1; na++) for (var oa = -1; oa <= 1; oa++) {
var pa = ia[(la + na) + "," + (ma + oa)]; if (!pa) continue;
for (var qa = 0; qa < pa.length; qa++) { var ra = ja[pa[qa]]; if (Math.abs(ra[0] - ka[0]) <= H && Math.abs(ra[1] - ka[1]) <= H) return pa[qa]; }
}
ja.push([ka[0], ka[1]]); var sa = la + "," + ma; (ia[sa] = ia[sa] || []).push(ja.length - 1);
return ja.length - 1;
}
};
}
var J = null;
function K(ia) {
var ja = a.BimRefaz; if (!ja || !ja.lembrar || ia.length < 24) return L(ia);
J = J || ja.lembrar(24);
return { ciclos: J(JSON.stringify(ia), function () { return L(ia); }).ciclos.map(function (ka) { return { ids: ka.ids.slice(), pts: ka.pts.map(function (la) { return la.slice(); }), tags: ka.tags.slice(), area: ka.area }; }) };
}
function L(ia) {
var ja = [];
ia.forEach(function ($a) {
var ab = [Number($a.a[0]), Number($a.a[1])], bb = [Number($a.b[0]), Number($a.b[1])];
if (!d(ab[0]) || !d(ab[1]) || !d(bb[0]) || !d(bb[1])) return;
var cb = s(bb, ab), db = cb[0] * cb[0] + cb[1] * cb[1]; if (!(db > 1e-12)) return;
ja.push({ a: ab, b: bb, d: cb, L2: db, L: Math.sqrt(db), tag: $a.tag, ts: [0, 1],
x0: Math.min(ab[0], bb[0]) - G, x1: Math.max(ab[0], bb[0]) + G, z0: Math.min(ab[1], bb[1]) - G, z1: Math.max(ab[1], bb[1]) + G });
});
var ka = ja.length, la, ma, na, oa = Infinity, pa = -Infinity, qa = Infinity, ra = -Infinity, sa = [];
for (la = 0; la < ka; la++) { sa.push(la); if (ja[la].x0 < oa) oa = ja[la].x0; if (ja[la].x1 > pa) pa = ja[la].x1; if (ja[la].z0 < qa) qa = ja[la].z0; if (ja[la].z1 > ra) ra = ja[la].z1; }
var ta = pa - oa >= ra - qa, ua = ta ? "x0" : "z0", va = ta ? "x1" : "z1", wa = ta ? "z0" : "x0", xa = ta ? "z1" : "x1";
sa.sort(function ($a, ab) { return ja[$a][ua] - ja[ab][ua] || $a - ab; });
var ya = sa.map(function ($a) { return ja[$a][ua]; }), za = sa.map(function ($a) { return ja[$a][va]; }), Aa = sa.map(function ($a) { return ja[$a][wa]; }), Ba = sa.map(function ($a) { return ja[$a][xa]; });
for (ma = 0; ma < ka; ma++) for (na = ma + 1; na < ka; na++) {
if (za[ma] < ya[na]) break;
if (Ba[ma] < Aa[na] || Ba[na] < Aa[ma]) continue;
var Ca = ja[sa[ma] < sa[na] ? sa[ma] : sa[na]], Da = ja[sa[ma] < sa[na] ? sa[na] : sa[ma]];
var Ea = r(Ca.d, Da.d), Fa = s(Da.a, Ca.a);
if (Math.abs(Ea) > 1e-9 * Ca.L * Da.L) {
var Ga = r(Fa, Da.d) / Ea, Ha = r(Fa, Ca.d) / Ea, Ia = G / Ca.L, Ja = G / Da.L;
if (Ga >= -Ia && Ga <= 1 + Ia && Ha >= -Ja && Ha <= 1 + Ja) { Ca.ts.push(Math.max(0, Math.min(1, Ga))); Da.ts.push(Math.max(0, Math.min(1, Ha))); }
} else if (Math.abs(r(Fa, Ca.d)) / Ca.L < G) {
[Da.a, Da.b].forEach(function ($a) { var ab = (($a[0] - Ca.a[0]) * Ca.d[0] + ($a[1] - Ca.a[1]) * Ca.d[1]) / Ca.L2; if (ab > 0 && ab < 1) Ca.ts.push(ab); });
[Ca.a, Ca.b].forEach(function ($a) { var ab = (($a[0] - Da.a[0]) * Da.d[0] + ($a[1] - Da.a[1]) * Da.d[1]) / Da.L2; if (ab > 0 && ab < 1) Da.ts.push(ab); });
}
}
var Ka = I(), La = {}, Ma = [];
ja.forEach(function ($a) {
$a.ts.sort(function (fb, gb) { return fb - gb; });
var ab = $a.ts.map(function (fb) { return Ka.id([$a.a[0] + fb * $a.d[0], $a.a[1] + fb * $a.d[1]]); });
for (var bb = 0; bb + 1 < ab.length; bb++) {
var cb = ab[bb], db = ab[bb + 1]; if (cb === db) continue;
var eb = cb < db ? cb + "|" + db : db + "|" + cb;
if (!La[eb]) { La[eb] = { u: cb, v: db, tag: $a.tag }; Ma.push(eb); }
else if ($a.tag.prio > La[eb].tag.prio) La[eb].tag = $a.tag;
}
});
var Na = {}, Oa = {};
Ma.forEach(function ($a) { var ab = La[$a]; Oa[$a] = true; (Na[ab.u] = Na[ab.u] || []).push(ab.v); (Na[ab.v] = Na[ab.v] || []).push(ab.u); });
function Pa($a, ab) { return $a < ab ? $a + "|" + ab : ab + "|" + $a; }
var Qa = {}, Ra = [];
Object.keys(Na).forEach(function ($a) { Qa[$a] = Na[$a].length; if (Qa[$a] === 1) Ra.push(Number($a)); });
while (Ra.length) {
var Sa = Ra.pop(); if (Qa[Sa] !== 1) continue;
for (var Ta = 0; Ta < Na[Sa].length; Ta++) {
var Ua = Na[Sa][Ta], Va = Pa(Sa, Ua); if (!Oa[Va]) continue;
Oa[Va] = false; Qa[Sa]--; Qa[Ua]--; if (Qa[Ua] === 1) Ra.push(Ua);
break;
}
}
var Wa = Ka.pts, Xa = {}, Ya = {};
Ma.forEach(function ($a) { if (!Oa[$a]) return; var ab = La[$a]; (Xa[ab.u] = Xa[ab.u] || []).push(ab.v); (Xa[ab.v] = Xa[ab.v] || []).push(ab.u); });
Object.keys(Xa).forEach(function ($a) {
var ab = Wa[$a];
Xa[$a].sort(function (bb, cb) { return Math.atan2(Wa[bb][1] - ab[1], Wa[bb][0] - ab[0]) - Math.atan2(Wa[cb][1] - ab[1], Wa[cb][0] - ab[0]); });
Ya[$a] = {}; Xa[$a].forEach(function (bb, cb) { Ya[$a][bb] = cb; });
});
var Za = {}, _a = [];
Ma.forEach(function ($a) {
if (!Oa[$a]) return;
var ab = La[$a];
[[ab.u, ab.v], [ab.v, ab.u]].forEach(function (bb) {
if (Za[bb[0] + ">" + bb[1]]) return;
var cb = [], db = [], eb = bb[0], fb = bb[1], gb = 0;
do {
Za[eb + ">" + fb] = 1; cb.push(eb); db.push(La[Pa(eb, fb)].tag);
var hb = Xa[fb], ib = Ya[fb][eb], jb = hb[(ib - 1 + hb.length) % hb.length];
eb = fb; fb = jb;
} while (!(eb === bb[0] && fb === bb[1]) && ++gb < 100000);
var kb = cb.map(function (lb) { return Wa[lb]; });
_a.push({ ids: cb, pts: kb, tags: db, area: t(kb) });
});
});
return { ciclos: _a };
}
var M = 1e-3;
function N(ia, ja) {
var ka = Math.sqrt(ia[0] * ia[0] + ia[1] * ia[1]), la = Math.sqrt(ja[0] * ja[0] + ja[1] * ja[1]);
return ka > 1e-12 && la > 1e-12 && Math.abs(r(ia, ja)) / (ka * la) < M && ia[0] * ja[0] + ia[1] * ja[1] > 0;
}
function O(ia) {
var ja = ia.tags.slice(), ka = ja.length, la = ia.pts;
function ma(sa) { return s(la[(sa + 1) % ka], la[sa]); }
for (var na = 0; na < 2; na++) for (var oa = 0; oa < ka; oa++) {
var pa = ja[oa]; if (pa.tipo !== "parede" || pa.s !== 0) continue;
var qa = (oa - 1 + ka) % ka, ra = (oa + 1) % ka;
if (ja[qa].tipo === "parede" && ja[qa].s !== 0 && N(ma(qa), ma(oa))) ja[oa] = ja[qa];
else if (ja[ra].tipo === "parede" && ja[ra].s !== 0 && N(ma(oa), ma(ra))) ja[oa] = ja[ra];
}
return ja;
}
function P(ia, ja, ka) {
var la = ia.slice(), ma = ja.slice(), na = ka.slice(), oa = true;
while (oa && la.length > 3) {
oa = false;
for (var pa = 0; pa < la.length && la.length > 3; pa++) {
var qa = la[(pa - 1 + la.length) % la.length], ra = la[pa], sa = la[(pa + 1) % la.length];
var ta = s(ra, qa), ua = s(sa, ra), va = Math.sqrt(ta[0] * ta[0] + ta[1] * ta[1]), wa = Math.sqrt(ua[0] * ua[0] + ua[1] * ua[1]);
var xa = (pa - 1 + la.length) % la.length;
if (va < 1e-9 || wa < 1e-9 || (N(ta, ua) && Math.abs(ma[xa] - ma[pa]) < 1e-12 && na[xa] === na[pa])) {
la.splice(pa, 1); ma.splice(pa, 1); na.splice(pa, 1); oa = true; pa--;
}
}
}
return { pts: la, offs: ma, tags: na };
}
function Q(ia, ja) {
var ka = ia.length, la = [], ma = [];
for (var na = 0; na < ka; na++) {
var oa = ia[na], pa = ia[(na + 1) % ka], qa = s(pa, oa), ra = Math.sqrt(qa[0] * qa[0] + qa[1] * qa[1]);
var sa = [qa[0] / ra, qa[1] / ra], ta = [sa[1], -sa[0]];
la.push({ p: [oa[0] + ta[0] * ja[na], oa[1] + ta[1] * ja[na]], u: sa, n: ta, off: ja[na] });
}
for (var ua = 0; ua < ka; ua++) {
var va = la[(ua - 1 + ka) % ka], wa = la[ua], xa = ia[ua], ya = r(va.u, wa.u);
if (Math.abs(ya) > M) {
var za = r(s(wa.p, va.p), wa.u) / ya;
ma.push([va.p[0] + za * va.u[0], va.p[1] + za * va.u[1]]);
} else if (Math.abs(va.off - wa.off) < 1e-12 && va.u[0] * wa.u[0] + va.u[1] * wa.u[1] > 0) {
ma.push([xa[0] + wa.n[0] * wa.off, xa[1] + wa.n[1] * wa.off]);
} else {
ma.push([xa[0] + va.n[0] * va.off, xa[1] + va.n[1] * va.off]);
ma.push([xa[0] + wa.n[0] * wa.off, xa[1] + wa.n[1] * wa.off]);
}
}
return ma;
}
function R(ia) { return ia.tipo + "|" + ia.id + "|" + ia.s + (ia.arco ? "|" + ia.arco.k : ""); }
function S(ia, ja) {
var ka = O(ia);
var la = ka.some(function (pa) { return pa && pa.arco; }) ? b("BimCurva", "./bimcurva.js") : null;
if (la) return la.medirCiclo(ia, ja, ka);
var ma = ka.map(function (pa) { return ja === "face" ? 0 : c(pa.off && pa.off[ja], 0); });
var na = P(ia.pts, ma, ka.map(function (pa) { return ja === "face" ? "f" : String(pa.off && pa.off[ja]); }));
var oa = ja === "face" ? na.pts : Q(na.pts, na.offs);
return { pts: oa, area: t(oa), perimetro: u(oa) };
}
function T(ia) {
var ja = [];
ia.forEach(function (la) {
var ma = O(la);
var na = P(la.pts, ma.map(function () { return 0; }), ma.map(R));
var oa = {}; ma.forEach(function (pa) { oa[R(pa)] = pa; });
na.pts.forEach(function (pa, qa) {
var ra = na.pts[(qa + 1) % na.pts.length], sa = oa[na.tags[qa]] || {};
var ta = { tipo: sa.tipo || "?", id: sa.id != null ? sa.id : null };
if (sa.tipo === "parede") ta.face = sa.face;
var ua = { x0: e(pa[0]), z0: e(pa[1]), x1: e(ra[0]), z1: e(ra[1]), comprimento: e(Math.sqrt((ra[0] - pa[0]) * (ra[0] - pa[0]) + (ra[1] - pa[1]) * (ra[1] - pa[1]))), fonte: ta };
if (sa.arco) ua.arco = sa.arco;
ja.push(ua);
});
});
var ka = ja.some(function (la) { return la.arco; }) ? b("BimCurva", "./bimcurva.js") : null;
if (ka) ja = ka.juntarLadosArco(ja);
return ja;
}
function U(ia) { return ia.map(function (ja) { return { x: e(ja[0]), z: e(ja[1]) }; }); }
function V(ia) {
var ja = {}, ka = {};
g(ia).forEach(function (la) { if (la && la.id != null && la.elevacao != null && la.elevacao !== "" && d(Number(la.elevacao))) { ja[String(la.id)] = Number(la.elevacao); ka[String(la.id)] = h(la.nome) || String(la.id); } });
return { elev: ja, nome: ka, tem: Object.keys(ja).length > 0 };
}
function W(ia) {
var ja = {}, ka = {}, la = [], ma = 1;
ia.forEach(function (na) {
var oa = na && na.numero ? h(na.numero) : ""; if (!oa) return;
if (ja[oa]) la.push("Número \"" + oa + "\" repetido em ambientes (" + ja[oa] + " e " + na.id + ").");
else ja[oa] = na.id;
});
ia.forEach(function (na) {
if (!na || na.numero) return;
while (ja[String(ma)]) ma++;
ka[na.id] = String(ma); ja[String(ma)] = na.id; ma++;
});
return { numeros: ka, avisos: la };
}
function X(ia, ja) {
ja = ja || {};
var ka = k[ja.regra] ? ja.regra : (ia && k[ia.ambienteRegra] ? ia.ambienteRegra : l);
var la = V(ja.niveis), ma = g(ia && ia.ambientes).filter(function (va) { return va && va.id != null; });
var na = W(ma), oa = na.avisos.slice(), pa = {}, qa = [], ra = {}, sa = [], ta = {}, ua = {};
ma.forEach(function (va) {
var wa = va.nivelId == null ? "" : String(va.nivelId), xa = [];
var ya = 0;
if (wa && j(la.elev, wa)) ya = la.elev[wa];
else if (wa && la.tem) xa.push("O nível deste ambiente não existe mais na obra.");
var za = d(va.deslocBase) ? va.deslocBase : m.deslocBase, Aa = d(va.deslocLimite) ? va.deslocLimite : m.deslocLimite;
var Ba = va.limiteSuperior != null && va.limiteSuperior !== "" ? String(va.limiteSuperior) : wa, Ca = ya;
if (Ba !== wa) {
if (j(la.elev, Ba)) Ca = la.elev[Ba];
else { xa.push("O limite superior deste ambiente não existe mais na obra: vale o próprio nível."); Ba = wa; }
}
var Da = ya + za, Ea = Ca + Aa, Fa = Ea - Da;
if (!(Fa >= 0.01)) { xa.push("O limite superior fica abaixo da base do ambiente: a altura não delimitada não fecha."); Fa = null; }
var Ga = {
estado: "naoDelimitado", regra: ka, regraNome: k[ka], area: null, perimetro: null, volume: null, areaFace: null, perimetroFace: null,
altura: Fa != null ? e(Fa) : null, base: e(Da), topo: e(Ea), deslocBase: za, deslocLimite: Aa,
limiteSuperior: Ba || null, limiteSuperiorNome: Ba ? (la.nome[Ba] || Ba) : null, nivelNome: wa ? (la.nome[wa] || wa) : null,
numeroAuto: na.numeros[va.id] || null, contorno: [], furos: [], lados: [], avisos: xa
};
pa[va.id] = Ga; qa.push(Ga);
var Ha = wa + "|" + e(Da);
if (!ra[Ha]) { ra[Ha] = { nk: wa, yc: Da, ambs: [] }; sa.push(Ha); }
ra[Ha].ambs.push(va);
});
sa.forEach(function (va) {
var wa = ra[va], xa = B(ia, wa.nk, wa.yc), ya = null, za = {};
Object.keys(xa.separadores).forEach(function (Aa) { if (!ua[Aa]) ua[Aa] = xa.separadores[Aa]; });
wa.ambs.forEach(function (Aa) {
var Ba = pa[Aa.id], Ca = Aa.ponto ? [c(Aa.ponto.x, NaN), c(Aa.ponto.z, NaN)] : [NaN, NaN];
if (!d(Ca[0]) || !d(Ca[1])) { Ba.avisos.push("O ambiente não tem ponto de colocação válido."); return; }
var Da = xa.pegadas.filter(function (Na) { return !w(Ca, Na.pts, 1e-7) && x(Ca, Na.pts); })[0];
if (Da) { Ba.avisos.push("O ponto do ambiente está dentro de " + (Da.fonte.tipo === "pilar" ? "um pilar" : "uma parede") + " (" + Da.fonte.id + "): ambiente não delimitado."); return; }
if (!ya) ya = K(xa.segs);
var Ea = function (Na) { return w(Ca, Na.pts, 1e-7) || x(Ca, Na.pts); };
var Fa = null, Ga = -1;
ya.ciclos.forEach(function (Na, Oa) { if (Na.area > 1e-9 && Ea(Na) && (!Fa || Na.area < Fa.area)) { Fa = Na; Ga = Oa; } });
if (!Fa) { Ba.avisos.push("Ambiente não delimitado: o ponto não está numa região fechada por paredes, pilares ou separadores de ambiente."); return; }
if (j(za, Ga)) { Ba.estado = "redundante"; Ba.avisos.push("Ambiente redundante: a região já é do ambiente " + za[Ga] + " (dois ambientes na mesma região fechada)."); return; }
za[Ga] = Aa.id;
var Ha = ya.ciclos.filter(function (Na) { return Na.area < -1e-9 && !Ea(Na) && x(Na.pts[0], Fa.pts) && !w(Na.pts[0], Fa.pts, 1e-7); });
var Ia = Ha.filter(function (Na) { return !Ha.some(function (Oa) { return Oa !== Na && Math.abs(Oa.area) > Math.abs(Na.area) && x(Na.pts[0], Oa.pts); }); });
var Ja = [Fa].concat(Ia).map(function (Na) { return S(Na, "face"); });
var Ka = ka === "face" ? Ja : [Fa].concat(Ia).map(function (Na) { return S(Na, ka); });
var La = function (Na, Oa) { return Na.reduce(function (Pa, Qa) { return Pa + Qa[Oa]; }, 0); };
Ba.estado = "delimitado";
var Ma = La(Ja, "area");
Ba.areaFace = f(Ma); Ba.perimetroFace = f(La(Ja, "perimetro"));
Ba.area = f(La(Ka, "area")); Ba.perimetro = f(La(Ka, "perimetro"));
Ba.volume = Ba.altura != null ? f(Ma * Ba.altura) : null;
Ba.contorno = U(Ka[0].pts); Ba.furos = Ka.slice(1).map(function (Na) { return U(Na.pts); });
Ba.lados = T([Fa].concat(Ia));
ta[Aa.id] = Ja.map(function (Na) { return Na.pts; });
});
});
ea(ia, ma, pa, ta);
qa.forEach(function (va) { if (!va.avisos.length) delete va.avisos; });
return { regra: ka, porId: pa, avisos: oa, separadores: ua };
}
function Y(ia, ja, ka, la, ma, na) {
function oa(xa) { var ya = ja + ka * xa[0] + la * xa[1] - ma; return na ? -ya : ya; }
var pa = [];
for (var qa = 0, ra = ia.length; qa < ra; qa++) {
var sa = ia[qa], ta = ia[(qa + 1) % ra], ua = oa(sa), va = oa(ta);
if (ua >= 0) pa.push(sa);
if ((ua >= 0) !== (va >= 0)) { var wa = ua / (ua - va); pa.push([sa[0] + wa * (ta[0] - sa[0]), sa[1] + wa * (ta[1] - sa[1])]); }
}
return pa.length >= 3 && Math.abs(t(pa)) > 1e-12 ? pa : null;
}
function Z(ia, ja) { return (t(ia) > 0) === ja ? ia : ia.slice().reverse(); }
function _(ia) {
var ja = ia.filter(function (ka) { return ka && ka.length >= 3; });
return ja.length ? [Z(ja[0], true)].concat(ja.slice(1).map(function (ka) { return Z(ka, false); })) : [];
}
function $(ia, ja) {
if (!ja.length || !x(ia, ja[0])) return false;
for (var ka = 1; ka < ja.length; ka++) if (x(ia, ja[ka])) return false;
return true;
}
var aa = 1e-5;
function ba(ia, ja, ka) {
for (var la = 0; la < ka.length; la++) for (var ma = 0, na = ka[la], oa = na.length; ma < oa; ma++) {
var pa = na[ma], qa = na[(ma + 1) % oa];
if (v(ia, pa, qa) <= aa) { var ra = s(qa, pa); return ra[0] * ja[0] + ra[1] * ja[1] > 0 ? 1 : -1; }
}
return 0;
}
function ca(ia, ja, ka) {
var la = s(ja, ia), ma = Math.sqrt(la[0] * la[0] + la[1] * la[1]), na = [0, 1];
ka.forEach(function (oa) {
for (var pa = 0, qa = oa.length; pa < qa; pa++) {
var ra = oa[pa], sa = s(oa[(pa + 1) % qa], ra), ta = Math.sqrt(sa[0] * sa[0] + sa[1] * sa[1]); if (!(ta > 1e-12)) continue;
var ua = r(la, sa), va = s(ra, ia), wa = aa / ta;
if (Math.abs(ua) > 1e-12 * ma * ta) {
var xa = r(va, sa) / ua, ya = r(va, la) / ua;
if (xa > 0 && xa < 1 && ya >= -wa && ya <= 1 + wa) na.push(xa);
} else if (Math.abs(r(va, la)) / ma < aa) {
[ra, oa[(pa + 1) % qa]].forEach(function (Aa) { var Ba = ((Aa[0] - ia[0]) * la[0] + (Aa[1] - ia[1]) * la[1]) / (ma * ma); if (Ba > 0 && Ba < 1) na.push(Ba); });
}
if (v(ra, ia, ja) <= aa) { var za = ((ra[0] - ia[0]) * la[0] + (ra[1] - ia[1]) * la[1]) / (ma * ma); if (za > 0 && za < 1) na.push(za); }
}
});
return na.sort(function (oa, pa) { return oa - pa; });
}
function da(ia, ja) {
var ka = { area: 0, sx: 0, sz: 0 };
function la(na, oa) { var pa = na[0] * oa[1] - oa[0] * na[1]; ka.area += pa / 2; ka.sx += (na[0] + oa[0]) * pa / 6; ka.sz += (na[1] + oa[1]) * pa / 6; }
function ma(na, oa, pa) {
na.forEach(function (qa) {
for (var ra = 0, sa = qa.length; ra < sa; ra++) {
var ta = qa[ra], ua = qa[(ra + 1) % sa], va = s(ua, ta), wa = ca(ta, ua, oa);
for (var xa = 0; xa + 1 < wa.length; xa++) {
if (wa[xa + 1] - wa[xa] < 1e-12) continue;
var ya = [ta[0] + va[0] * wa[xa], ta[1] + va[1] * wa[xa]], za = [ta[0] + va[0] * wa[xa + 1], ta[1] + va[1] * wa[xa + 1]], Aa = [(ya[0] + za[0]) / 2, (ya[1] + za[1]) / 2];
var Ba = ba(Aa, va, oa);
if (Ba !== 0) { if (Ba > 0 && pa) la(ya, za); continue; }
if ($(Aa, oa)) la(ya, za);
}
}
});
}
ma(ia, ja, true); ma(ja, ia, false);
return ka;
}
function ea(ia, ja, ka, la) {
var ma = g(ia && ia.forros).filter(function (qa) { return qa && qa.ok !== false && qa.delimitaAmbiente !== false && g(qa.contorno).length >= 3; });
if (!ma.length) return;
var na = b("BimForro", "./bimforro.js"); if (!na || !na.ambienteDoForro) return;
var oa = ja.map(function (qa) { return { id: qa.id, nivelId: qa.nivelId, calc: ka[qa.id] }; });
var pa = {};
ma.forEach(function (qa) {
var ra = na.ambienteDoForro(qa, oa); if (!ra) return;
var sa = ka[ra.id], ta = la[ra.id];
if (!sa || sa.estado !== "delimitado" || sa.altura == null || !ta) return;
var ua = _([g(qa.contorno).map(function (Ga) { return [c(Ga.x, NaN), c(Ga.z, NaN)]; })].concat(g(qa.furos).map(function (Ga) { return g(Ga && Ga.pts).map(function (Ha) { return [c(Ha.x, NaN), c(Ha.z, NaN)]; }); })));
if (!ua.length || ua.some(function (Ga) { return Ga.some(function (Ha) { return !d(Ha[0]) || !d(Ha[1]); }); })) return;
var va = c(qa.inclinacao, 0) * Math.PI / 180, wa = c(qa.cota, NaN) - sa.base, xa = 0, ya = 0;
if (va > 0) {
var za = c(qa.dirInclinacao, 0) * Math.PI / 180, Aa = Math.tan(va);
xa = Math.cos(za) * Aa; ya = Math.sin(za) * Aa; wa -= c(qa.projMin, 0) * Aa;
}
if (!d(wa)) return;
var Ba = ua;
if (va > 0) {
Ba = [];
for (var Ca = 0; Ca < ua.length; Ca++) {
var Da = Y(ua[Ca], wa, xa, ya, 1e-6, false); Da = Da && Y(Da, wa, xa, ya, sa.altura - 1e-9, true);
if (Da) Ba.push(Da); else if (Ca === 0) return;
}
} else if (!(wa > 1e-6) || !(wa < sa.altura - 1e-9)) return;
var Ea = da(_(ta), Ba); if (!(Ea.area > 1e-9)) return;
var Fa = wa * Ea.area + xa * Ea.sx + ya * Ea.sz;
if (!(Fa > 0)) return;
(pa[ra.id] = pa[ra.id] || []).push({ id: String(qa.id), area: Ea.area, altura: Fa / Ea.area });
});
Object.keys(pa).forEach(function (qa) {
var ra = ka[qa], sa = c(ra.areaFace, 0), ta = sa, ua = 0, va = [];
pa[qa].sort(function (wa, xa) { return wa.altura - xa.altura; }).forEach(function (wa) {
var xa = Math.min(wa.area, ta); if (!(xa > 1e-9)) return;
ua += xa * wa.altura; ta -= xa; va.push({ id: wa.id, area: f(xa), altura: e(wa.altura) });
});
if (!va.length) return;
ua += Math.max(0, ta) * ra.altura;
ra.volume = f(ua); ra.alturaVolume = sa > 0 ? e(ua / sa) : ra.altura; ra.forrosVolume = va;
});
}
function fa(ia, ja, ka, la) {
var ma = B(ia, ja == null ? "" : String(ja), ka, !!la), na = K(ma.segs), oa = [], pa = [];
na.ciclos.forEach(function (ta) { if (ta.area > 1e-9) oa.push(ta); else if (ta.area < -1e-9) pa.push(ta); });
function qa(ta) {
var ua = 0, va = -1;
for (var wa = 0; wa < ta.pts.length; wa++) { var xa = ta.pts[wa], ya = ta.pts[(wa + 1) % ta.pts.length], za = Math.sqrt((ya[0] - xa[0]) * (ya[0] - xa[0]) + (ya[1] - xa[1]) * (ya[1] - xa[1])); if (za > va) { va = za; ua = wa; } }
return ua;
}
function ra(ta) {
var ua = qa(ta), va = ta.pts[ua], wa = ta.pts[(ua + 1) % ta.pts.length], xa = wa[0] - va[0], ya = wa[1] - va[1], za = Math.sqrt(xa * xa + ya * ya);
if (!(za > 1e-9)) return true;
var Aa = [(va[0] + wa[0]) / 2 - ya / za * 2e-3, (va[1] + wa[1]) / 2 + xa / za * 2e-3];
return ma.pegadas.some(function (Ba) { return !w(Aa, Ba.pts, 1e-9) && x(Aa, Ba.pts); });
}
var sa = [];
oa.forEach(function (ta) {
if (ra(ta)) return;
var ua = pa.filter(function (xa) { return x(xa.pts[0], ta.pts) && !w(xa.pts[0], ta.pts, 1e-7); });
var va = ua.filter(function (xa) { return !ua.some(function (ya) { return ya !== xa && Math.abs(ya.area) > Math.abs(xa.area) && x(xa.pts[0], ya.pts); }); });
var wa = ta.area; va.forEach(function (xa) { wa -= Math.abs(xa.area); });
sa.push({ pts: ta.pts, furos: va.map(function (xa) { return xa.pts; }), area: wa, areaBruta: ta.area, tags: ta.tags });
});
return { regioes: sa, pegadas: ma.pegadas, separadores: ma.separadores };
}
var ga = { ambiente: 1, ajustarAmbiente: 1, separador: 1, delimitar: 1, ambienteRegra: 1 };
var ha = {
REGRAS: k, REGRA_PADRAO: l, PADRAO: m, ESTADOS: n, OPS: ga,
ehOp: function (ia) { return !!ga[ia]; },
aplicarOp: function (ia, ja) {
if (!ia || !ja) return false;
var ka = ja.amb;
if (ia.op === "mover" || ia.op === "apagar") {
if (!ka || ia.id == null) return false;
if (ka.ambs[ia.id]) {
if (ia.op === "apagar") { delete ka.ambs[ia.id]; ka.ordem.splice(ka.ordem.indexOf(ia.id), 1); return true; }
var la = ka.ambs[ia.id], ma = la.ponto || { x: 0, z: 0 };
if (d(ia.dx) || d(ia.dz)) la.ponto = { x: e(ma.x + c(ia.dx, 0)), z: e(ma.z + c(ia.dz, 0)) };
else la.ponto = { x: e(c(ia.cx, ma.x)), z: e(c(ia.cz, ma.z)) };
return true;
}
if (ka.seps[ia.id]) {
if (ia.op === "apagar") { delete ka.seps[ia.id]; ka.ordemS.splice(ka.ordemS.indexOf(ia.id), 1); return true; }
var na = ka.seps[ia.id], oa, pa;
if (d(ia.dx) || d(ia.dz)) { oa = c(ia.dx, 0); pa = c(ia.dz, 0); }
else { oa = c(ia.cx, 0) - (na.x0 + na.x1) / 2; pa = c(ia.cz, 0) - (na.z0 + na.z1) / 2; }
na.x0 = e(na.x0 + oa); na.x1 = e(na.x1 + oa); na.z0 = e(na.z0 + pa); na.z1 = e(na.z1 + pa);
return true;
}
return false;
}
if (!ga[ia.op]) return false;
var qa = b("BimEdit", "./bimedit.js");
if (qa && qa.opAmbienteValida && !qa.opAmbienteValida(ia)) return false;
if (ia.op === "delimitar") {
var ra = ja.caixas && ja.caixas[ia.id];
if (!ra || (ra.tipo !== "parede" && ra.tipo !== "pilar")) return false;
if (ia.delimita === false) ra.delimitaAmbiente = false; else delete ra.delimitaAmbiente;
return true;
}
ka = ja.amb || (ja.amb = { ambs: {}, ordem: [], seps: {}, ordemS: [], regra: null });
if (ia.op === "ambienteRegra") { ka.regra = ia.regra; return true; }
if (ia.op === "ambiente") {
var sa = { id: ia.id }, ta = {};
Object.keys(ia).forEach(function (ua) { if (ua !== "op" && ua !== "id") ta[ua] = ia[ua]; });
q(sa, ta);
if (!sa.ponto) return false;
ka.ambs[ia.id] = sa; if (ka.ordem.indexOf(ia.id) < 0) ka.ordem.push(ia.id);
return true;
}
if (ia.op === "ajustarAmbiente") {
if (!ka.ambs[ia.id]) return false;
q(ka.ambs[ia.id], ia.campos);
return true;
}
if (ia.op === "separador") {
ka.seps[ia.id] = { id: ia.id, x0: e(ia.x0), z0: e(ia.z0), x1: e(ia.x1), z1: e(ia.z1) };
if (ia.nivelId != null && ia.nivelId !== "") ka.seps[ia.id].nivelId = String(ia.nivelId);
if (ia.acompanhar === false) ka.seps[ia.id].acompanhar = false;
if (ka.ordemS.indexOf(ia.id) < 0) ka.ordemS.push(ia.id);
return true;
}
return false;
},
fim: function (ia, ja, ka) {
if (!ia || !ia.amb || !ja) return;
var la = ia.amb;
ja.ambientes = la.ordem.map(function (na) { return i(la.ambs[na]); });
ja.separadores = la.ordemS.map(function (na) { return i(la.seps[na]); });
ja.ambienteRegra = la.regra || l;
var ma = X(ja, { regra: ja.ambienteRegra, niveis: ka });
ja.ambientes.forEach(function (na) { na.calc = ma.porId[na.id]; });
ja.separadores.forEach(function (na) {
var oa = ma.separadores[na.id]; if (!oa) return;
na.clicado = { x0: na.x0, z0: na.z0, x1: na.x1, z1: na.z1 };
na.x0 = oa.x0; na.z0 = oa.z0; na.x1 = oa.x1; na.z1 = oa.z1;
});
if (ma.avisos.length) ja.ambientesAvisos = ma.avisos;
},
calcular: X,
medir: function (ia, ja, ka, la) { return X(ia, { regra: ka, niveis: la }).porId[ja] || null; },
lados: function (ia, ja, ka) { var la = X(ia, { regra: "face", niveis: ka }).porId[ja]; return la ? la.lados : []; },
numero: function (ia) { return ia ? (ia.numero ? h(ia.numero) : (ia.calc && ia.calc.numeroAuto) || null) : null; },
estadoTexto: function (ia) { return ia && ia.calc ? n[ia.calc.estado] || "" : ""; },
novoId: function (ia, ja) {
var ka = {};
["caixas", "familias", "coberturas", "volumes", "ambientes", "separadores", "eixos", "anotacoes"].forEach(function (na) { g(ia && ia[na]).forEach(function (oa) { if (oa && oa.id != null) ka[String(oa.id)] = 1; }); });
var la = ja || "amb", ma = 1; while (ka[la + ma]) ma++;
return la + ma;
},
opAmbiente: function (ia, ja, ka, la) {
if (!ja || !d(Number(ja.x)) || !d(Number(ja.z))) return { ok: false, motivo: "Clique dentro da região do ambiente." };
var ma = { op: "ambiente", id: ha.novoId(ia, "amb"), ponto: { x: e(Number(ja.x)), z: e(Number(ja.z)) } };
if (ka != null && ka !== "") ma.nivelId = String(ka);
Object.keys(la || {}).forEach(function (oa) { if (oa !== "ponto" && oa !== "nivelId" && la[oa] != null) ma[oa] = la[oa]; });
var na = b("BimEdit", "./bimedit.js");
if (na && na.opAmbienteValida && !na.opAmbienteValida(ma)) return { ok: false, motivo: "Campo do ambiente com formato inválido." };
return { ok: true, op: ma };
},
arranjo: K, offsetsParede: y, deslocar: Q, regioes: fa,
intersecao: function (ia, ja) { return da(_(ia), _(ja)); }
};
a.BimAmbiente = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
