/*RA:f4aec0374688b104b1f6d9fa48fd94f8:1db0dd8d395e093d595e3f0737d8805c*/
(function (a) {
"use strict";
function b() { return a.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null); }
function c(fa) { return Array.isArray(fa) ? fa : []; }
function d(fa) { return typeof fa === "number" && isFinite(fa); }
function e(fa, ga) { if (fa == null || fa === "") return ga; var ha = Number(fa); return isFinite(ha) ? ha : ga; }
function f(fa) { return Math.round(fa * 1e6) / 1e6; }
function g(fa, ga) { return Math.round(fa * 1000) + "|" + Math.round(ga * 1000); }
function h(fa) { return Array.isArray(fa) ? { x: Number(fa[0]), z: Number(fa[1]), y: fa.length > 2 ? Number(fa[2]) : NaN } : { x: Number(fa && fa.x), z: Number(fa && fa.z), y: (fa && fa.y != null && fa.y !== "") ? Number(fa.y) : NaN }; }
var i = { crista: "Crista", pe: "Pé", meiofio: "Meio-fio", agua: "Borda d'água", diagonal: "Diagonal fixa", outra: "Outra" };
var j = 0.01;
function k(fa) { return fa % 3 === 2 ? fa - 2 : fa + 1; }
function l(fa) { return fa % 3 === 0 ? fa + 2 : fa - 1; }
function m(fa, ga, ha, ia) { return (fa[ha][0] - fa[ga][0]) * (fa[ia][1] - fa[ga][1]) - (fa[ha][1] - fa[ga][1]) * (fa[ia][0] - fa[ga][0]); }
function n(fa, ga, ha, ia, ja) {
var ka = fa[ga][0] - fa[ja][0], la = fa[ga][1] - fa[ja][1], ma = fa[ha][0] - fa[ja][0], na = fa[ha][1] - fa[ja][1], oa = fa[ia][0] - fa[ja][0], pa = fa[ia][1] - fa[ja][1];
return (ka * ka + la * la) * (ma * pa - oa * na) - (ma * ma + na * na) * (ka * pa - oa * la) + (oa * oa + pa * pa) * (ka * na - ma * la);
}
function o(fa, ga, ha) { return ga < ha ? ga * fa.n + ha : ha * fa.n + ga; }
function p(fa, ga) {
var ha = ga.length, ia = { Q: fa, n: fa.length, tri: new Array(3 * ha), he: new Array(3 * ha), vh: new Array(fa.length), fixo: {}, cont: {}, erros: 0 }, ja = {}, ka, la;
for (la = 0; la < fa.length; la++) ia.vh[la] = -1;
for (ka = 0; ka < ha; ka++) {
var ma = ga[ka]; if (m(fa, ma[0], ma[1], ma[2]) < 0) ma = [ma[0], ma[2], ma[1]];
ia.tri[3 * ka] = ma[0]; ia.tri[3 * ka + 1] = ma[1]; ia.tri[3 * ka + 2] = ma[2];
}
for (la = 0; la < 3 * ha; la++) {
ia.he[la] = -1; ia.vh[ia.tri[la]] = la;
var na = ia.tri[la], oa = ia.tri[k(la)], pa = o(ia, na, oa), qa = ja[pa];
if (qa === undefined) ja[pa] = la; else { ia.he[la] = qa; ia.he[qa] = la; }
}
return ia;
}
function q(fa, ga) {
var ha = fa.vh[ga]; if (ha < 0) return [];
var ia = [ha], ja = ha, ka = 0, la;
while (ka++ < 100000) { la = fa.he[l(ja)]; if (la === -1) break; ja = la; if (ja === ha) return ia; ia.push(ja); }
ja = ha;
while (ka++ < 200000) { la = fa.he[ja]; if (la === -1) break; ja = k(la); ia.push(ja); }
return ia;
}
function r(fa, ga, ha) {
var ia = q(fa, ga);
for (var ja = 0; ja < ia.length; ja++) if (fa.tri[k(ia[ja])] === ha) return ia[ja];
return -1;
}
function s(fa, ga, ha) { fa.he[ga] = ha; if (ha !== -1) fa.he[ha] = ga; }
function t(fa, ga) {
var ha = fa.he[ga]; if (ha === -1) return null;
var ia = fa.tri, ja = fa.he, ka = fa.Q;
var la = ia[ga], ma = ia[k(ga)], na = ia[l(ga)], oa = ia[l(ha)];
if (!(m(ka, la, oa, na) > 1e-15 && m(ka, oa, ma, na) > 1e-15)) return null;
var pa = k(ga), qa = k(ha), ra = l(ha), sa = l(ga);
var ta = ja[qa], ua = ja[ra], va = ja[pa];
ia[pa] = oa; ia[ha] = oa; ia[qa] = ma; ia[ra] = na;
s(fa, ga, ta); s(fa, pa, ra); s(fa, ha, ua); s(fa, qa, va);
fa.vh[la] = ga; fa.vh[oa] = ha; fa.vh[ma] = qa; fa.vh[na] = sa;
return [na, oa];
}
function u(fa) {
var ga = [], ha = fa.tri.length, ia, ja = 0, ka = 400 * (ha / 3) + 1000;
for (ia = 0; ia < ha; ia++) ga.push(ia);
while (ga.length && ja++ < ka) {
var la = ga.pop(), ma = fa.he[la]; if (ma === -1) continue;
var na = fa.tri[la], oa = fa.tri[k(la)];
if (fa.fixo[o(fa, na, oa)]) continue;
var pa = fa.tri[l(la)], qa = fa.tri[l(ma)];
if (!(n(fa.Q, na, oa, pa, qa) > 1e-13)) continue;
var ra = l(la), sa = k(ma);
if (!t(fa, la)) continue;
ga.push(la, ma, sa, ra);
}
return ja < ka;
}
function v(fa, ga, ha, ia, ja) {
if (ga === ia || ga === ja || ha === ia || ha === ja) return false;
var ka = m(fa, ga, ha, ia), la = m(fa, ga, ha, ja), ma = m(fa, ia, ja, ga), na = m(fa, ia, ja, ha);
return ((ka > 0 && la < 0) || (ka < 0 && la > 0)) && ((ma > 0 && na < 0) || (ma < 0 && na > 0));
}
function w(fa, ga, ha, ia) {
var ja = fa[ha][0] - fa[ga][0], ka = fa[ha][1] - fa[ga][1], la = Math.sqrt(ja * ja + ka * ka); if (!(la > 0)) return null;
var ma = Math.abs(m(fa, ga, ha, ia)) / la, na = ((fa[ia][0] - fa[ga][0]) * ja + (fa[ia][1] - fa[ga][1]) * ka) / (la * la);
return { dist: ma, t: na };
}
function x(fa, ga, ha, ia) {
var ja = [], ka = 0;
function la(Ma, Na) { fa.fixo[o(fa, Ma, Na)] = 1; ja.push([Ma, Na]); }
while (ga !== ha && ka++ < 100000) {
if (r(fa, ga, ha) >= 0) { la(ga, ha); ga = ha; break; }
var ma = q(fa, ga), na = -1, oa, pa = -1;
for (oa = 0; oa < ma.length && na < 0 && pa < 0; oa++) {
var qa = ma[oa], ra = fa.tri[k(qa)], sa = fa.tri[l(qa)];
var ta = w(fa.Q, ga, ha, ra), ua = w(fa.Q, ga, ha, sa);
if (ta && ta.dist < fa.tol && ta.t > 0 && ta.t < 1) { pa = ra; break; }
if (ua && ua.dist < fa.tol && ua.t > 0 && ua.t < 1) { pa = sa; break; }
if (m(fa.Q, ga, ra, ha) >= 0 && m(fa.Q, ga, ha, sa) >= 0) na = qa;
}
if (pa >= 0) { la(ga, pa); ga = pa; continue; }
if (na < 0) { ia.push("Uma aresta fixa saiu da malha (fora do levantamento) e foi ignorada."); fa.erros++; return ja.length ? ja : null; }
var va = [], wa = k(na), xa = ha, ya = true, za = 0;
while (za++ < 1000000) {
var Aa = fa.tri[wa], Ba = fa.tri[k(wa)];
if (fa.fixo[o(fa, Aa, Ba)]) { ia.push("Uma aresta fixa cruza outra aresta fixa fora de um vértice; a segunda foi ignorada."); fa.erros++; ya = false; break; }
va.push([Aa, Ba]);
var Ca = fa.he[wa]; if (Ca === -1) { ia.push("Uma aresta fixa sai do levantamento e foi ignorada."); fa.erros++; ya = false; break; }
var Da = fa.tri[l(Ca)];
if (Da === ha) break;
var Ea = w(fa.Q, ga, ha, Da);
if (Ea && Ea.dist < fa.tol && Ea.t > 0 && Ea.t < 1) { xa = Da; break; }
var Fa = m(fa.Q, ga, ha, Da);
wa = Fa > 0 ? k(Ca) : l(Ca);
}
if (!ya) return ja.length ? ja : null;
var Ga = va.slice(), Ha = 0, Ia = 20 * (va.length + 5) * (va.length + 5);
while (Ga.length && Ha++ < Ia) {
var Ja = Ga.shift(), Ka = r(fa, Ja[0], Ja[1]); if (Ka < 0) continue;
var La = t(fa, Ka);
if (!La) { Ga.push(Ja); continue; }
if (v(fa.Q, ga, xa, La[0], La[1])) Ga.push(La);
}
if (Ga.length) { ia.push("Não foi possível inserir uma aresta fixa (geometria degenerada); ela foi ignorada."); fa.erros++; return ja.length ? ja : null; }
la(ga, xa); ga = xa;
}
return ja;
}
function y(fa) {
var ga = b(), ha = {}, ia = [], ja = 0, ka = 0, la = [];
c(fa).forEach(function (na) {
var oa = h(na);
if (!d(oa.x) || !d(oa.z) || !d(oa.y)) { ka++; return; }
var pa = g(oa.x, oa.z); if (ha[pa]) { ja++; return; }
ha[pa] = 1; ia.push([oa.x, oa.z, oa.y]);
});
if (ja) la.push(ja + " ponto(s) repetido(s) na planta (mesmo x, z): ficou o primeiro.");
if (ka) la.push(ka + " ponto(s) sem coordenada ou sem cota foram ignorados.");
if (ia.length < 3) return { ok: false, motivo: "O terreno precisa de 3 pontos cotados ou mais (distintos na planta).", P: ia, T: [], avisos: la };
var ma = C(ia.map(function (na) { return [na[0], na[1]]; }));
if (!ma.length) return { ok: false, motivo: "Os pontos estão alinhados: não formam terreno.", P: ia, T: [], avisos: la };
return ga.montar(ia, ma, la);
}
function z(fa, ga) {
var ha = b(); ga = ga || {};
var ia = c(ga.quebras).filter(function (Mb) { return Mb && c(Mb.pts).length >= 2; });
var ja = c(ga.limite).length >= 3 ? c(ga.limite) : null;
var ka = c(ga.ilhas).map(function (Mb) { return Array.isArray(Mb) ? Mb : c(Mb && Mb.pts); }).filter(function (Mb) { return Mb.length >= 3; });
if (!ia.length && !ja && !ka.length) {
if (c(fa).length < A) return ha.superficie(fa);
return y(fa);
}
var la = [], ma = [], na = {}, oa = 0, pa = 0;
var qa = {};
function ra(Mb, Nb) { return Math.floor(Mb / j) + "|" + Math.floor(Nb / j); }
function sa(Mb, Nb) {
var Ob = Math.floor(Mb / j), Pb = Math.floor(Nb / j), Qb = -1, Rb = j * j;
for (var Sb = -1; Sb <= 1; Sb++) for (var Tb = -1; Tb <= 1; Tb++) {
var Ub = qa[(Ob + Sb) + "|" + (Pb + Tb)]; if (!Ub) continue;
for (var Vb = 0; Vb < Ub.length; Vb++) { var Wb = ma[Ub[Vb]], Xb = (Wb[0] - Mb) * (Wb[0] - Mb) + (Wb[1] - Nb) * (Wb[1] - Nb); if (Xb <= Rb) { Rb = Xb; Qb = Ub[Vb]; } }
}
return Qb;
}
function ta(Mb, Nb, Ob, Pb, Qb) {
var Rb = g(Mb, Nb), Sb = na[Rb];
if (Sb === undefined && Qb) Sb = sa(Mb, Nb) < 0 ? undefined : sa(Mb, Nb);
if (Sb !== undefined) { if (Pb && d(Ob)) ma[Sb][2] = Ob; return Sb; }
na[Rb] = ma.length; ma.push([Mb, Nb, Ob]); (qa[ra(Mb, Nb)] = qa[ra(Mb, Nb)] || []).push(ma.length - 1); return ma.length - 1;
}
c(fa).forEach(function (Mb) {
var Nb = h(Mb);
if (!d(Nb.x) || !d(Nb.z) || !d(Nb.y)) { pa++; return; }
var Ob = g(Nb.x, Nb.z); if (na[Ob] !== undefined) { oa++; return; }
ta(Nb.x, Nb.z, Nb.y, false);
});
if (oa) la.push(oa + " ponto(s) repetido(s) na planta (mesmo x, z): ficou o primeiro.");
if (pa) la.push(pa + " ponto(s) sem coordenada ou sem cota foram ignorados.");
var ua = [], va = [];
ia.forEach(function (Mb) {
var Nb = c(Mb.pts).map(h).filter(function (Pb) { return d(Pb.x) && d(Pb.z) && d(Pb.y); });
if (Nb.length < c(Mb.pts).length) la.push("Linha de quebra" + (Mb.id != null ? " " + Mb.id : "") + ": vértice sem cota ignorado.");
for (var Ob = 0; Ob + 1 < Nb.length; Ob++) ua.push({ a: [Nb[Ob].x, Nb[Ob].z, Nb[Ob].y], b: [Nb[Ob + 1].x, Nb[Ob + 1].z, Nb[Ob + 1].y], cont: 0, quebra: true });
});
function wa(Mb, Nb) {
var Ob = Mb.map(h).filter(function (Sb) { return d(Sb.x) && d(Sb.z); });
if (Ob.length < 3) return;
for (var Pb = 0; Pb < Ob.length; Pb++) { var Qb = Ob[Pb], Rb = Ob[(Pb + 1) % Ob.length]; ua.push({ a: [Qb.x, Qb.z, Qb.y], b: [Rb.x, Rb.z, Rb.y], cont: 1, nome: Nb }); }
}
if (ja) wa(ja, "contorno");
ka.forEach(function (Mb) { wa(Mb, "ilha"); });
var xa = 1e-9, ya = 0, za = 0;
function Aa(Mb, Nb) { return [Mb.a[0] + Nb * (Mb.b[0] - Mb.a[0]), Mb.a[1] + Nb * (Mb.b[1] - Mb.a[1]), (d(Mb.a[2]) && d(Mb.b[2])) ? Mb.a[2] + Nb * (Mb.b[2] - Mb.a[2]) : NaN]; }
var Ba = ua.map(function () { return []; });
var Ca = ua.length, Da, Ea;
for (Da = 0; Da < Ca; Da++) for (Ea = Da + 1; Ea < Ca; Ea++) {
var Fa = ua[Da], Ga = ua[Ea];
if (Math.max(Fa.a[0], Fa.b[0]) < Math.min(Ga.a[0], Ga.b[0]) - 1e-3 || Math.max(Ga.a[0], Ga.b[0]) < Math.min(Fa.a[0], Fa.b[0]) - 1e-3 ||
Math.max(Fa.a[1], Fa.b[1]) < Math.min(Ga.a[1], Ga.b[1]) - 1e-3 || Math.max(Ga.a[1], Ga.b[1]) < Math.min(Fa.a[1], Fa.b[1]) - 1e-3) continue;
var Ha = Fa.b[0] - Fa.a[0], Ia = Fa.b[1] - Fa.a[1], Ja = Ga.b[0] - Ga.a[0], Ka = Ga.b[1] - Ga.a[1], La = Ha * Ka - Ia * Ja;
if (Math.abs(La) > 1e-12) {
var Ma = ((Ga.a[0] - Fa.a[0]) * Ka - (Ga.a[1] - Fa.a[1]) * Ja) / La, Na = ((Ga.a[0] - Fa.a[0]) * Ia - (Ga.a[1] - Fa.a[1]) * Ha) / La;
var Oa = 1e-3 / Math.sqrt(Ha * Ha + Ia * Ia), Pa = 1e-3 / Math.sqrt(Ja * Ja + Ka * Ka);
if (Ma > -Oa && Ma < 1 + Oa && Na > -Pa && Na < 1 + Pa) {
var Qa = Aa(Fa, Math.max(0, Math.min(1, Ma))), Ra = Aa(Ga, Math.max(0, Math.min(1, Na)));
var Sa = Ma > Oa && Ma < 1 - Oa, Ta = Na > Pa && Na < 1 - Pa;
if (Sa && Ta) {
var Ua = d(Qa[2]) && d(Ra[2]) ? (Qa[2] + Ra[2]) / 2 : (d(Qa[2]) ? Qa[2] : Ra[2]);
if (d(Qa[2]) && d(Ra[2]) && Math.abs(Qa[2] - Ra[2]) > 0.01) za++;
var Va = [Qa[0], Qa[1], Ua];
Ba[Da].push({ t: Ma, pt: Va }); Ba[Ea].push({ t: Na, pt: Va });
} else if (Sa) Ba[Da].push({ t: Ma, pt: [Ra[0], Ra[1], d(Ra[2]) ? Ra[2] : Qa[2]] });
else if (Ta) Ba[Ea].push({ t: Na, pt: [Qa[0], Qa[1], d(Qa[2]) ? Qa[2] : Ra[2]] });
}
}
}
if (za) la.push(za + " cruzamento(s) de linhas de quebra com cotas diferentes (mais de 1 cm): ficou a média.");
var Wa = [];
ua.forEach(function (Mb, Nb) {
var Ob = Ba[Nb].sort(function (Rb, Sb) { return Rb.t - Sb.t; }), Pb = Mb.a, Qb = Mb;
Ob.forEach(function (Rb) { Wa.push({ a: Pb, b: Rb.pt, cont: Mb.cont, quebra: Mb.quebra }); Pb = Rb.pt; ya++; });
Wa.push({ a: Pb, b: Mb.b, cont: Mb.cont, quebra: Mb.quebra });
});
var Xa = {};
Wa.forEach(function (Mb) {
["a", "b"].forEach(function (Nb) {
var Ob = Mb[Nb], Pb = g(Ob[0], Ob[1]), Qb = na[Pb] !== undefined;
if (Mb.quebra) { Mb[Nb + "i"] = ta(Ob[0], Ob[1], Ob[2], true, true); }
else if (d(Ob[2])) { Mb[Nb + "i"] = ta(Ob[0], Ob[1], Ob[2], false, true); }
else { var Rb = ta(Ob[0], Ob[1], NaN, false, true); Mb[Nb + "i"] = Rb; if (!Qb && !d(ma[Rb][2])) Xa[Rb] = 1; }
});
});
var Ya = ma.map(function (Mb) { return [Mb[0], Mb[1]]; });
var Za = C(Ya);
if (!Za.length) return { ok: false, motivo: "Os pontos estão alinhados: não formam terreno.", P: ma, T: [], avisos: la };
var _a = Object.keys(Xa).map(Number);
var $a = false;
if (_a.length) {
var ab = ha.superficie(ma.filter(function (Mb) { return d(Mb[2]); }));
_a.forEach(function (Mb) {
var Nb = ha.cota(ab, ma[Mb][0], ma[Mb][1]);
if (Nb == null) $a = true; else ma[Mb][2] = Nb;
});
if ($a) {
la.push("O contorno tem vértice fora do levantamento e sem cota: o contorno (e as ilhas) foram descartados. Informe a cota (y) do vértice.");
var bb = z(fa, { quebras: ia });
bb.avisos = la.concat(bb.avisos || []);
return bb;
}
}
var cb = Ya.reduce(function (Mb, Nb) { return [Math.min(Mb[0], Nb[0]), Math.min(Mb[1], Nb[1]), Math.max(Mb[2], Nb[0]), Math.max(Mb[3], Nb[1])]; }, [Infinity, Infinity, -Infinity, -Infinity]);
var db = (cb[0] + cb[2]) / 2, eb = (cb[1] + cb[3]) / 2, fb = Math.max(cb[2] - cb[0], cb[3] - cb[1]) || 1;
var gb = Ya.map(function (Mb) { return [(Mb[0] - db) / fb, (Mb[1] - eb) / fb]; });
var hb = p(gb, Za), ib = 0; hb.tol = j / fb;
Wa.forEach(function (Mb) {
if (Mb.ai === Mb.bi) return;
var Nb = x(hb, Mb.ai, Mb.bi, la);
if (!Nb) return;
Nb.forEach(function (Ob) {
ib++; if (Mb.cont) hb.cont[o(hb, Ob[0], Ob[1])] = 1;
if (Mb.quebra) [Ob[0], Ob[1]].forEach(function (Pb) {
if (Pb === Mb.ai || Pb === Mb.bi) return;
var Qb = Mb.b[0] - Mb.a[0], Rb = Mb.b[1] - Mb.a[1], Sb = Qb * Qb + Rb * Rb;
if (Sb > 0 && d(Mb.a[2]) && d(Mb.b[2])) ma[Pb][2] = Mb.a[2] + ((ma[Pb][0] - Mb.a[0]) * Qb + (ma[Pb][1] - Mb.a[1]) * Rb) / Sb * (Mb.b[2] - Mb.a[2]);
});
});
});
u(hb);
var jb = hb.tri.length / 3, kb = null, lb = Wa.some(function (Mb) { return Mb.cont; });
if (lb) {
var mb = new Array(jb), nb = [], ob, pb;
for (ob = 0; ob < jb; ob++) mb[ob] = -1;
for (ob = 0; ob < 3 * jb; ob++) if (hb.he[ob] === -1) {
var qb = Math.floor(ob / 3), rb = hb.cont[o(hb, hb.tri[ob], hb.tri[k(ob)])] ? 1 : 0;
if (mb[qb] < 0) { mb[qb] = rb; nb.push(qb); }
}
var sb = 0;
while (sb < nb.length) {
var tb = nb[sb++];
for (var ub = 0; ub < 3; ub++) {
var vb = 3 * tb + ub, wb = hb.he[vb]; if (wb === -1) continue;
var Na = Math.floor(wb / 3); if (mb[Na] >= 0) continue;
var xb = hb.cont[o(hb, hb.tri[vb], hb.tri[k(vb)])] ? 1 : 0;
mb[Na] = mb[tb] ^ xb; nb.push(Na);
}
}
var yb = ja ? 1 : 0;
kb = new Array(jb);
for (ob = 0; ob < jb; ob++) kb[ob] = mb[ob] === yb;
if (!ja && ka.length) { }
}
var zb = {}, Ab = [], Bb = [];
for (var Cb = 0; Cb < jb; Cb++) {
if (kb && !kb[Cb]) continue;
var Db = [hb.tri[3 * Cb], hb.tri[3 * Cb + 1], hb.tri[3 * Cb + 2]], Eb = [];
for (var Fb = 0; Fb < 3; Fb++) { var Gb = Db[Fb]; if (zb[Gb] === undefined) { zb[Gb] = Ab.length; Ab.push(ma[Gb]); } Eb.push(zb[Gb]); }
var Hb = Ab[Eb[0]], Ib = Ab[Eb[1]], Jb = Ab[Eb[2]];
if (Math.abs((Ib[0] - Hb[0]) * (Jb[1] - Hb[1]) - (Ib[1] - Hb[1]) * (Jb[0] - Hb[0])) < 1e-12) continue;
Bb.push(Eb);
}
if (!Bb.length) return { ok: false, motivo: "Depois do contorno e das ilhas não sobrou terreno (o contorno está fora do levantamento?).", P: Ab, T: [], avisos: la };
var Kb = ha.montar(Ab, Bb, la, true);
var Lb = [];
Object.keys(hb.fixo).forEach(function (Mb) { var Nb = hb.n, Ob = Math.floor(Number(Mb) / Nb), Pb = Number(Mb) - Ob * Nb; if (zb[Ob] !== undefined && zb[Pb] !== undefined) Lb.push([zb[Ob], zb[Pb]]); });
Object.defineProperty(Kb, "fixas", { value: Lb, enumerable: false, configurable: true });
Object.defineProperty(Kb, "restricao", { value: { quebras: ia.length, contorno: !!ja, ilhas: ka.length, arestasFixas: Lb.length, divididas: ya, erros: hb.erros }, enumerable: false, configurable: true });
return Kb;
}
var A = 20000;
function B(fa) {
var ga = a.Delaunator || (typeof require === "function" ? (function () { try { return require("./vendor/delaunator.js"); } catch (va) { return null; } })() : null);
if (!ga || !fa.length) return null;
var ha = fa.length, ia = new Float64Array(2 * ha), ja;
for (ja = 0; ja < ha; ja++) { ia[2 * ja] = fa[ja][0]; ia[2 * ja + 1] = fa[ja][1]; }
var ka; try { ka = new ga(ia); } catch (va) { return null; }
var la = ka.triangles, ma = [], na = new Uint8Array(ha), oa = 0;
for (ja = 0; ja + 2 < la.length; ja += 3) {
var pa = la[ja], qa = la[ja + 1], ra = la[ja + 2], sa = (ia[2 * qa] - ia[2 * pa]) * (ia[2 * ra + 1] - ia[2 * pa + 1]) - (ia[2 * qa + 1] - ia[2 * pa + 1]) * (ia[2 * ra] - ia[2 * pa]);
if (Math.abs(sa) < 1e-12) continue;
ma.push(sa > 0 ? [pa, qa, ra] : [pa, ra, qa]); na[pa] = na[qa] = na[ra] = 1; oa += Math.abs(sa) / 2;
}
for (ja = 0; ja < ha; ja++) if (!na[ja]) return null;
var ta = b().casco(fa), ua = Math.abs(b().areaSinal(ta));
if (Math.abs(ua - oa) > 1e-6 * Math.max(1, ua)) return null;
return ma;
}
function C(fa) {
if (fa.length >= A) { var ga = B(fa); if (ga) return ga; }
return b().delaunay(fa);
}
var D = 0.25;
function E(fa, ga) {
if (!fa || !fa.ok || !ga || ga.length < 2) return ga;
var ha = {}, ia = [];
fa.T.forEach(function (Fa) { for (var Ga = 0; Ga < 3; Ga++) { var Ha = Fa[Ga], Ia = Fa[(Ga + 1) % 3], Ja = Ha < Ia ? Ha + "|" + Ia : Ia + "|" + Ha; if (!ha[Ja]) { ha[Ja] = 1; ia.push([Ha, Ia]); } } });
var ja = [ga[0]];
for (var ka = 0; ka + 1 < ga.length; ka++) {
var la = ga[ka], ma = ga[ka + 1], na = ma.x - la.x, oa = ma.z - la.z, pa = Math.sqrt(na * na + oa * oa), qa = [];
for (var ra = 0; ra < ia.length; ra++) {
var sa = fa.P[ia[ra][0]], ta = fa.P[ia[ra][1]], ua = ta[0] - sa[0], va = ta[1] - sa[1], wa = na * va - oa * ua;
if (Math.abs(wa) < 1e-12) continue;
var xa = ((sa[0] - la.x) * va - (sa[1] - la.z) * ua) / wa, ya = ((sa[0] - la.x) * oa - (sa[1] - la.z) * na) / wa;
if (xa <= 1e-6 || xa >= 1 - 1e-6 || ya < -1e-9 || ya > 1 + 1e-9) continue;
if (xa * pa < j || (1 - xa) * pa < j) continue;
var za = la.x + xa * na, Aa = la.z + xa * oa, Ba = b().cota(fa, za, Aa);
var Ca = Math.sqrt((sa[0] - za) * (sa[0] - za) + (sa[1] - Aa) * (sa[1] - Aa)), Da = Math.sqrt((ta[0] - za) * (ta[0] - za) + (ta[1] - Aa) * (ta[1] - Aa)), Ea = Ca <= Da ? sa : ta;
if (Math.min(Ca, Da) < D) { za = Ea[0]; Aa = Ea[1]; Ba = Ea[2]; xa = ((za - la.x) * na + (Aa - la.z) * oa) / (pa * pa); if (xa <= 1e-6 || xa >= 1 - 1e-6) continue; }
if (Ba != null && isFinite(Ba)) qa.push({ t: xa, x: Math.round(za * 1e4) / 1e4, z: Math.round(Aa * 1e4) / 1e4, y: Math.round(Ba * 1e4) / 1e4 });
}
qa.sort(function (Fa, Ga) { return Fa.t - Ga.t; });
qa.forEach(function (Fa, Ga) { if (!Ga || Fa.t - qa[Ga - 1].t > 2 * j / pa) ja.push({ x: Fa.x, z: Fa.z, y: Fa.y }); });
ja.push(ma);
}
return ja;
}
var F = {
densificarQuebra: E,
LIMITE_RAPIDO: A, delaunayRapido: B, delaunayAuto: C,
TIPOS_QUEBRA: i,
triangular: z
};
var G = { existente: "Existente", projeto: "Projeto", final: "Final", camada: "Camada" };
function H(fa) {
var ga = [], ha = c(fa && fa.topos), ia = (fa && fa._sup) || [];
ha.forEach(function (ja, ka) {
var la = ia[ka]; if (!la || !la.ok) return;
ga.push({ id: ja.id, nome: ja.nome || ("Superfície " + ja.id), papel: G[ja.papel] ? ja.papel : "existente", S: la, el: ja });
});
return ga;
}
function I(fa, ga) { return b().plano(fa, ga); }
function J(fa, ga) { var ha = fa.T[ga]; return [[fa.P[ha[0]][0], fa.P[ha[0]][1]], [fa.P[ha[1]][0], fa.P[ha[1]][1]], [fa.P[ha[2]][0], fa.P[ha[2]][1]]]; }
function K(fa, ga, ha, ia) {
var ja = fa._g, ka = [], la = Math.floor((ga[0] - ja.x0) / ja.cx), ma = Math.floor((ga[2] - ja.x0) / ja.cx), na = Math.floor((ga[1] - ja.z0) / ja.cz), oa = Math.floor((ga[3] - ja.z0) / ja.cz);
var pa = Math.max(1, Math.round((ja.caixa[2] - ja.x0) / ja.cx)), qa = Math.max(1, Math.round((ja.caixa[3] - ja.z0) / ja.cz));
if (ma < 0 || oa < 0 || la > pa || na > qa) return ka;
la = Math.max(0, la); na = Math.max(0, na); ma = Math.min(pa, ma); oa = Math.min(qa, oa);
for (var ra = la; ra <= ma; ra++) for (var sa = na; sa <= oa; sa++) {
var ta = ja.g[ra + "|" + sa]; if (!ta) continue;
for (var ua = 0; ua < ta.length; ua++) { var va = ta[ua]; if (ha[va] === ia) continue; ha[va] = ia; ka.push(va); }
}
return ka;
}
function L(fa, ga, ha) {
var ia = b(), ja = new Array(ga.T.length), ka = 0, la;
for (la = 0; la < ja.length; la++) ja[la] = -1;
for (var ma = 0; ma < fa.T.length; ma++) {
var na = J(fa, ma), oa = [Math.min(na[0][0], na[1][0], na[2][0]), Math.min(na[0][1], na[1][1], na[2][1]), Math.max(na[0][0], na[1][0], na[2][0]), Math.max(na[0][1], na[1][1], na[2][1])];
var pa = K(ga, oa, ja, ++ka), qa = null;
for (var ra = 0; ra < pa.length; ra++) {
var sa = pa[ra], ta = J(ga, sa), ua = ia.cortarConvexo(na, ta);
if (ua.length < 3) continue;
var va = ia.momentos(ua); if (!(va.a > 1e-12)) continue;
if (!qa) qa = ia.plano(fa, ma);
ha(ua, va, qa, ia.plano(ga, sa), ma, sa);
}
}
}
function M(fa, ga) {
var ha = b(), ia = { corte: 0, aterro: 0, liquido: 0, areaComum: 0, areaCorte: 0, areaAterro: 0, areaSoA: 0, areaSoB: 0, areaA: 0, areaB: 0, ok: false };
if (!fa || !fa.ok || !ga || !ga.ok) return ia;
ia.areaA = fa.areaProjetada; ia.areaB = ga.areaProjetada;
L(fa, ga, function (ja, ka, la, ma) {
var na = la.a - ma.a, oa = la.b - ma.b, pa = la.c - ma.c;
function qa(va) { return na + oa * va[0] + pa * va[1]; }
var ra = ha.cortarSemiplano(ja, qa), sa = ha.cortarSemiplano(ja, function (va) { return -qa(va); });
var ta = ra.length >= 3 ? ha.momentos(ra) : { a: 0 }, ua = sa.length >= 3 ? ha.momentos(sa) : { a: 0 };
if (ta.a > 0) { ia.corte += ta.a * Math.max(0, qa([ta.cx, ta.cz])); ia.areaCorte += ta.a; }
if (ua.a > 0) { ia.aterro += ua.a * Math.max(0, -qa([ua.cx, ua.cz])); ia.areaAterro += ua.a; }
ia.areaComum += ka.a;
});
ia.areaSoA = Math.max(0, ia.areaA - ia.areaComum); ia.areaSoB = Math.max(0, ia.areaB - ia.areaComum);
if (ia.areaSoA < 1e-9 * Math.max(1, ia.areaA)) ia.areaSoA = 0; if (ia.areaSoB < 1e-9 * Math.max(1, ia.areaB)) ia.areaSoB = 0;
ia.liquido = ia.corte - ia.aterro; ia.ok = true;
return ia;
}
var N = [
{ lo: -Infinity, hi: -2, cor: "#1d4e89", rotulo: "aterro acima de 2 m" }, { lo: -2, hi: -1, cor: "#3a7bc8", rotulo: "aterro de 1 a 2 m" },
{ lo: -1, hi: -0.5, cor: "#6aa6e0", rotulo: "aterro de 0,5 a 1 m" }, { lo: -0.5, hi: -0.1, cor: "#a9cdee", rotulo: "aterro de 0,1 a 0,5 m" },
{ lo: -0.1, hi: 0.1, cor: "#d9d9d4", rotulo: "sem alteração (até 0,1 m)" },
{ lo: 0.1, hi: 0.5, cor: "#f3c58b", rotulo: "corte de 0,1 a 0,5 m" }, { lo: 0.5, hi: 1, cor: "#ee9a52", rotulo: "corte de 0,5 a 1 m" },
{ lo: 1, hi: 2, cor: "#d9622b", rotulo: "corte de 1 a 2 m" }, { lo: 2, hi: Infinity, cor: "#a8321a", rotulo: "corte acima de 2 m" }
];
function O(fa, ga, ha) {
var ia = b(); ha = ha || N;
var ja = { faixas: ha.map(function (ka) { return { lo: ka.lo, hi: ka.hi, cor: ka.cor, rotulo: ka.rotulo, area: 0, vol: 0 }; }), pecas: [], total: { corte: 0, aterro: 0, area: 0 } };
if (!fa || !fa.ok || !ga || !ga.ok) return ja;
L(fa, ga, function (ka, la, ma, na) {
var oa = ma.a - na.a, pa = ma.b - na.b, qa = ma.c - na.c;
function ra(Aa) { return oa + pa * Aa[0] + qa * Aa[1]; }
ja.total.area += la.a;
for (var sa = 0; sa < ha.length; sa++) {
var ta = (ha[sa].lo < 0 && ha[sa].hi > 0) ? [[ha[sa].lo, 0], [0, ha[sa].hi]] : [[ha[sa].lo, ha[sa].hi]];
for (var ua = 0; ua < ta.length; ua++) {
var va = ta[ua][0], wa = ta[ua][1], xa = ka;
if (va > -Infinity) xa = ia.cortarSemiplano(xa, function (Aa) { return ra(Aa) - va; });
if (xa.length >= 3 && wa < Infinity) xa = ia.cortarSemiplano(xa, function (Aa) { return wa - ra(Aa); });
if (xa.length < 3) continue;
var ya = ia.momentos(xa); if (!(ya.a > 1e-12)) continue;
var za = ra([ya.cx, ya.cz]);
ja.faixas[sa].area += ya.a; ja.faixas[sa].vol += ya.a * za;
if (wa <= 0 ? true : (va >= 0 ? false : za < 0)) ja.total.aterro += -ya.a * za; else ja.total.corte += ya.a * za;
ja.pecas.push({ poly: xa, f: sa, dm: za });
}
}
});
return ja;
}
F.PAPEIS = G; F.listar = H; F.volumeEntre = M; F.mapaCalor = O; F.FAIXAS_CALOR = N;
F.paraCadaSobreposicao = L;
function P(fa, ga) { var ha = I(fa, ga); return { b: ha.b, c: ha.c, pct: 100 * Math.sqrt(ha.b * ha.b + ha.c * ha.c) }; }
var Q = [3, 8, 15, 30, 45];
var R = ["#cfe8c4", "#9fd18b", "#f2e285", "#f0a94e", "#d9534f", "#8e1b2b"];
function S(fa, ga) {
var ha = (c(ga).length ? c(ga) : Q).map(Number).filter(d).sort(function (oa, pa) { return oa - pa; });
var ia = [], ja;
for (ja = 0; ja <= ha.length; ja++) {
var ka = ja === 0 ? 0 : ha[ja - 1], la = ja === ha.length ? Infinity : ha[ja];
ia.push({ lo: ka, hi: la, cor: R[Math.min(ja, R.length - 1)], n: 0, areaProj: 0, areaSup: 0, pct: 0,
rotulo: ja === 0 ? ("até " + ha[0] + "%") : (ja === ha.length ? ("a partir de " + ha[ja - 1] + "%") : (ha[ja - 1] + " a " + ha[ja] + "%")), loteamento: ka === 30 });
}
var ma = { faixas: ia, tri: new Array(fa && fa.ok ? fa.T.length : 0), pct: new Array(fa && fa.ok ? fa.T.length : 0), areaProj: 0, areaSup: 0, maxPct: 0, mediaPct: 0 };
if (!fa || !fa.ok) return ma;
var na = 0;
fa.T.forEach(function (oa, pa) {
var qa = P(fa, pa), ra = fa.P[oa[0]], sa = fa.P[oa[1]], ta = fa.P[oa[2]];
var ua = Math.abs((sa[0] - ra[0]) * (ta[1] - ra[1]) - (sa[1] - ra[1]) * (ta[0] - ra[0])) / 2, va = 0;
while (va < ha.length && qa.pct >= ha[va] - 1e-9) va++;
ma.tri[pa] = va; ma.pct[pa] = qa.pct;
ia[va].n++; ia[va].areaProj += ua; ia[va].areaSup += ua * Math.sqrt(1 + (qa.pct / 100) * (qa.pct / 100));
ma.areaProj += ua; ma.areaSup += ua * Math.sqrt(1 + (qa.pct / 100) * (qa.pct / 100)); na += qa.pct * ua; if (qa.pct > ma.maxPct) ma.maxPct = qa.pct;
});
ia.forEach(function (oa) { oa.pct = ma.areaProj > 0 ? 100 * oa.areaProj / ma.areaProj : 0; });
ma.mediaPct = ma.areaProj > 0 ? na / ma.areaProj : 0;
return ma;
}
function T(fa) {
var ga = [[86, 140, 78], [196, 204, 110], [226, 184, 96], [170, 120, 80], [245, 240, 232]], ha = Math.max(0, Math.min(1, fa)) * (ga.length - 1), ia = Math.min(ga.length - 2, Math.floor(ha)), ja = ha - ia;
function ka(la) { la = Math.round(la); return (la < 16 ? "0" : "") + la.toString(16); }
return "#" + [0, 1, 2].map(function (la) { return ka(ga[ia][la] + ja * (ga[ia + 1][la] - ga[ia][la])); }).join("");
}
function U(fa, ga) {
ga = ga || {};
var ha = b(), ia = { faixas: [], pecas: [] };
if (!fa || !fa.ok) return ia;
var ja = e(ga.passo, 0), ka, la;
if (!(ja > 0)) { la = Math.max(2, Math.round(e(ga.n, 8))); ja = (fa.zmax - fa.zmin) / la || 1; ka = fa.zmin; }
else { ka = Math.floor(fa.zmin / ja + 1e-9) * ja; la = Math.max(1, Math.ceil((fa.zmax - ka) / ja - 1e-9)); }
if (la > 200) { la = 200; ja = (fa.zmax - ka) / la; }
for (var ma = 0; ma < la; ma++) ia.faixas.push({ lo: ka + ma * ja, hi: ka + (ma + 1) * ja, cor: T(la > 1 ? ma / (la - 1) : 0), area: 0 });
fa.T.forEach(function (na, oa) {
var pa = fa.P[na[0]], qa = fa.P[na[1]], ra = fa.P[na[2]], sa = Math.min(pa[2], qa[2], ra[2]), ta = Math.max(pa[2], qa[2], ra[2]), ua = I(fa, oa);
var va = [[pa[0], pa[1]], [qa[0], qa[1]], [ra[0], ra[1]]];
var wa = Math.max(0, Math.floor((sa - ka) / ja - 1e-9)), xa = Math.min(la - 1, Math.floor((ta - ka) / ja - 1e-9));
for (var ya = wa; ya <= xa; ya++) {
var za = ia.faixas[ya].lo, Aa = ia.faixas[ya].hi;
var Ba = ha.cortarSemiplano(va, function (Da) { return ua.a + ua.b * Da[0] + ua.c * Da[1] - za; });
if (Ba.length >= 3) Ba = ha.cortarSemiplano(Ba, function (Da) { return Aa - (ua.a + ua.b * Da[0] + ua.c * Da[1]); });
if (Ba.length < 3) continue;
var Ca = ha.momentos(Ba); if (!(Ca.a > 1e-12)) continue;
ia.faixas[ya].area += Ca.a; ia.pecas.push({ poly: Ba, f: ya });
}
});
return ia;
}
function V(fa) {
var ga = [];
if (!fa || !fa.ok) return ga;
fa.T.forEach(function (ha, ia) {
var ja = fa.P[ha[0]], ka = fa.P[ha[1]], la = fa.P[ha[2]], ma = P(fa, ia), na = Math.sqrt(ma.b * ma.b + ma.c * ma.c);
ga.push({ k: ia, cx: (ja[0] + ka[0] + la[0]) / 3, cz: (ja[1] + ka[1] + la[1]) / 3, dx: na > 1e-9 ? -ma.b / na : 0, dz: na > 1e-9 ? -ma.c / na : 0, pct: ma.pct, plano: !(na > 1e-9) });
});
return ga;
}
function W(fa) {
var ga = {}, ha = fa.T.map(function () { return [-1, -1, -1]; });
fa.T.forEach(function (ia, ja) {
for (var ka = 0; ka < 3; ka++) {
var la = ia[ka], ma = ia[(ka + 1) % 3], na = la < ma ? la + "_" + ma : ma + "_" + la, oa = ga[na];
if (oa === undefined) ga[na] = [ja, ka]; else { ha[ja][ka] = oa[0]; ha[oa[0]][oa[1]] = ja; }
}
});
return ha;
}
function X(fa) {
var ga = { arestas: [], linhas: [], comprimento: 0 };
if (!fa || !fa.ok) return ga;
var ha = W(fa), ia = V(fa);
fa.T.forEach(function (na, oa) {
for (var pa = 0; pa < 3; pa++) {
var qa = ha[oa][pa]; if (qa < oa) continue;
var ra = fa.P[na[pa]], sa = fa.P[na[(pa + 1) % 3]], ta = fa.P[na[(pa + 2) % 3]];
var ua = sa[0] - ra[0], va = sa[1] - ra[1], wa = va, xa = -ua;
var ya = Math.sqrt(wa * wa + xa * xa); wa /= ya; xa /= ya;
if ((ta[0] - ra[0]) * wa + (ta[1] - ra[1]) * xa > 0) { wa = -wa; xa = -xa; }
var za = ia[oa], Aa = ia[qa];
if (za.plano || Aa.plano) continue;
if (za.dx * wa + za.dz * xa > 1e-9 && Aa.dx * -wa + Aa.dz * -xa > 1e-9) ga.arestas.push([na[pa], na[(pa + 1) % 3]]);
}
});
var ja = {};
ga.arestas.forEach(function (na, oa) { (ja[na[0]] = ja[na[0]] || []).push(oa); (ja[na[1]] = ja[na[1]] || []).push(oa); });
var ka = {};
function la(na) {
var oa = [], pa = na, qa = 0; oa.push(pa);
while (qa++ < 1e6) {
var ra = (ja[pa] || []).filter(function (ta) { return !ka[ta]; }); if (!ra.length) break;
var sa = ra[0]; ka[sa] = 1; pa = ga.arestas[sa][0] === pa ? ga.arestas[sa][1] : ga.arestas[sa][0]; oa.push(pa);
}
return oa;
}
var ma = Object.keys(ja).map(Number).sort(function (na, oa) { return fa.P[oa][2] - fa.P[na][2]; });
ma.filter(function (na) { return ja[na].length !== 2; }).concat(ma).forEach(function (na) {
if (!(ja[na] || []).some(function (ta) { return !ka[ta]; })) return;
var oa = la(na); if (oa.length < 2) return;
if (fa.P[oa[0]][2] < fa.P[oa[oa.length - 1]][2]) oa.reverse();
var pa = 0; for (var qa = 0; qa + 1 < oa.length; qa++) { var ra = fa.P[oa[qa]], sa = fa.P[oa[qa + 1]]; pa += Math.sqrt((sa[0] - ra[0]) * (sa[0] - ra[0]) + (sa[1] - ra[1]) * (sa[1] - ra[1])); }
ga.linhas.push({ pts: oa.map(function (ta) { return [fa.P[ta][0], fa.P[ta][1], fa.P[ta][2]]; }), comprimento: pa }); ga.comprimento += pa;
});
return ga;
}
function Y(fa) {
var ga = fa.P.map(function () { return []; }), ha = {};
fa.T.forEach(function (ja) { for (var ka = 0; ka < 3; ka++) { var la = ja[ka], ma = ja[(ka + 1) % 3], na = la < ma ? la + "_" + ma : ma + "_" + la; if (ha[na]) continue; ha[na] = 1; ga[la].push(ma); ga[ma].push(la); } });
var ia = fa.P.map(function (ja, ka) {
var la = -1, ma = 1e-12;
ga[ka].forEach(function (na) {
var oa = fa.P[na], pa = oa[0] - ja[0], qa = oa[1] - ja[1], ra = ja[2] - oa[2]; if (!(ra > 1e-12)) return;
var sa = ra / Math.sqrt(pa * pa + qa * qa); if (sa > ma + 1e-15 || (Math.abs(sa - ma) <= 1e-15 && la >= 0 && na < la)) { ma = sa; la = na; }
});
return la;
});
return { para: ia, viz: ga };
}
function Z(fa, ga, ha) {
var ia = -1, ja = Infinity;
for (var ka = 0; ka < fa.P.length; ka++) { var la = fa.P[ka][0] - ga, ma = fa.P[ka][1] - ha, na = la * la + ma * ma; if (na < ja) { ja = na; ia = ka; } }
return ia;
}
function _(fa, ga, ha) {
var ia = { pts: [], comprimento: 0, triangulos: [], fim: null };
if (!fa || !fa.ok) return ia;
var ja = fa._drn || (Object.defineProperty(fa, "_drn", { value: Y(fa), enumerable: false, configurable: true }), fa._drn);
var ka = b().cota(fa, ga, ha); if (ka == null) return ia;
ia.pts.push([ga, ha, ka]);
var la = -1, ma = fa._g.g[Math.floor((ga - fa._g.x0) / fa._g.cx) + "|" + Math.floor((ha - fa._g.z0) / fa._g.cz)] || [], na;
for (var oa = 0; oa < ma.length; oa++) {
var pa = fa.T[ma[oa]], qa = fa.P[pa[0]], ra = fa.P[pa[1]], sa = fa.P[pa[2]], ta = (ra[1] - sa[1]) * (qa[0] - sa[0]) + (sa[0] - ra[0]) * (qa[1] - sa[1]); if (Math.abs(ta) < 1e-14) continue;
var ua = ((ra[1] - sa[1]) * (ga - sa[0]) + (sa[0] - ra[0]) * (ha - sa[1])) / ta, va = ((sa[1] - qa[1]) * (ga - sa[0]) + (qa[0] - sa[0]) * (ha - sa[1])) / ta, wa = 1 - ua - va;
if (ua >= -1e-9 && va >= -1e-9 && wa >= -1e-9) { na = ma[oa]; la = pa[0]; if (fa.P[pa[1]][2] < fa.P[la][2]) la = pa[1]; if (fa.P[pa[2]][2] < fa.P[la][2]) la = pa[2]; break; }
}
if (la < 0) return ia;
ia.triangulos.push(na);
var xa = 0, ya = ia.pts[0];
while (la >= 0 && xa++ < fa.P.length + 5) {
var za = fa.P[la]; ia.pts.push([za[0], za[1], za[2]]);
ia.comprimento += Math.sqrt((za[0] - ya[0]) * (za[0] - ya[0]) + (za[1] - ya[1]) * (za[1] - ya[1])); ya = za;
la = ja.para[la];
}
ia.fim = ia.pts[ia.pts.length - 1];
return ia;
}
function $(fa, ga, ha) {
var ia = { exutorio: null, vertices: 0, triangulos: [], area: 0, borda: [] };
if (!fa || !fa.ok) return ia;
var ja = fa._drn || (Object.defineProperty(fa, "_drn", { value: Y(fa), enumerable: false, configurable: true }), fa._drn);
var ka = Z(fa, ga, ha); ia.exutorio = [fa.P[ka][0], fa.P[ka][1], fa.P[ka][2]];
var la = fa.P.map(function () { return []; });
ja.para.forEach(function (qa, ra) { if (qa >= 0) la[qa].push(ra); });
var ma = {}, na = [ka]; ma[ka] = 1;
while (na.length) { var oa = na.pop(); la[oa].forEach(function (qa) { if (!ma[qa]) { ma[qa] = 1; na.push(qa); } }); }
ia.vertices = Object.keys(ma).length;
var pa = {};
fa.T.forEach(function (qa, ra) {
var sa = qa[0]; if (fa.P[qa[1]][2] < fa.P[sa][2]) sa = qa[1]; if (fa.P[qa[2]][2] < fa.P[sa][2]) sa = qa[2];
if (!ma[sa]) return;
ia.triangulos.push(ra);
var ta = fa.P[qa[0]], ua = fa.P[qa[1]], va = fa.P[qa[2]]; ia.area += Math.abs((ua[0] - ta[0]) * (va[1] - ta[1]) - (ua[1] - ta[1]) * (va[0] - ta[0])) / 2;
for (var wa = 0; wa < 3; wa++) { var xa = qa[wa], ya = qa[(wa + 1) % 3], za = xa < ya ? xa + "_" + ya : ya + "_" + xa; (pa[za] = pa[za] || { n: 0, p: xa, q: ya }).n++; }
});
Object.keys(pa).forEach(function (qa) { var ra = pa[qa]; if (ra.n === 1) ia.borda.push([[fa.P[ra.p][0], fa.P[ra.p][1]], [fa.P[ra.q][0], fa.P[ra.q][1]]]); });
return ia;
}
F.declividade = S; F.LIMITES_DECLIVIDADE = Q; F.cotasFaixas = U; F.escoamento = V;
F.talvegues = X; F.caminho = _; F.bacia = $; F.drenagem = Y; F.vizinhos = W;
function aa(fa, ga, ha) {
if (!fa || !fa.ok || !fa._g) return -1;
var ia = fa._g, ja = Math.floor((ga - ia.x0) / ia.cx), ka = Math.floor((ha - ia.z0) / ia.cz), la = ia.g[ja + "|" + ka];
if (!la) {
ja = Math.min(ja, Math.round((ia.caixa[2] - ia.x0) / ia.cx) - 1); ka = Math.min(ka, Math.round((ia.caixa[3] - ia.z0) / ia.cz) - 1);
la = ia.g[ja + "|" + ka]; if (!la) return -1;
}
for (var ma = 0; ma < la.length; ma++) {
var na = fa.T[la[ma]], oa = fa.P[na[0]], pa = fa.P[na[1]], qa = fa.P[na[2]], ra = (pa[1] - qa[1]) * (oa[0] - qa[0]) + (qa[0] - pa[0]) * (oa[1] - qa[1]); if (Math.abs(ra) < 1e-14) continue;
var sa = ((pa[1] - qa[1]) * (ga - qa[0]) + (qa[0] - pa[0]) * (ha - qa[1])) / ra, ta = ((qa[1] - oa[1]) * (ga - qa[0]) + (oa[0] - qa[0]) * (ha - qa[1])) / ra, ua = 1 - sa - ta;
if (sa >= -1e-9 && ta >= -1e-9 && ua >= -1e-9) return la[ma];
}
return -1;
}
function ba(fa, ga, ha, ia) {
var ja = g(ga, ha), ka = false;
var la = c(fa).map(function (ma) {
var na = h(ma);
if (g(na.x, na.z) === ja) { ka = true; return { x: na.x, z: na.z, y: ia }; }
return { x: na.x, z: na.z, y: na.y };
});
return ka ? la : null;
}
function ca(fa, ga, ha) {
var ia = b(); if (!fa || !fa.ok) return { ok: false, motivo: "Sem superfície." };
var ja = [];
fa.T.forEach(function (va, wa) { if (va.indexOf(ga) >= 0 && va.indexOf(ha) >= 0) ja.push(wa); });
if (ja.length !== 2) return { ok: false, motivo: "A aresta está na borda da superfície: não tem outra diagonal." };
var ka = (fa.fixas || []).some(function (va) { return (va[0] === ga && va[1] === ha) || (va[0] === ha && va[1] === ga); });
if (ka) return { ok: false, motivo: "A aresta é uma linha de quebra ou de contorno: não pode ser trocada." };
var la = fa.T[ja[0]], ma = fa.T[ja[1]];
var na = la.filter(function (va) { return va !== ga && va !== ha; })[0], oa = ma.filter(function (va) { return va !== ga && va !== ha; })[0];
function pa(va, wa, xa) { return (fa.P[wa][0] - fa.P[va][0]) * (fa.P[xa][1] - fa.P[va][1]) - (fa.P[wa][1] - fa.P[va][1]) * (fa.P[xa][0] - fa.P[va][0]); }
if (!(pa(ga, ha, na) * pa(ga, ha, oa) < 0 && pa(na, oa, ga) * pa(na, oa, ha) < 0)) return { ok: false, motivo: "O quadrilátero é côncavo: a outra diagonal sairia do terreno." };
var qa = fa.T.map(function (va) { return va.slice(); });
function ra(va, wa, xa) { return pa(va, wa, xa) > 0 ? [va, wa, xa] : [va, xa, wa]; }
qa[ja[0]] = ra(na, oa, ga); qa[ja[1]] = ra(na, oa, ha);
var sa = fa.P.map(function (va) { return va.slice(); }), ta = ia.montar(sa, qa, (fa.avisos || []).slice(), true);
var ua = (fa.fixas || []).map(function (va) { return va.slice(); }); ua.push([na, oa]);
Object.defineProperty(ta, "fixas", { value: ua, enumerable: false, configurable: true });
return { ok: true, S: ta, quebra: { tipo: "diagonal", pts: [{ x: f(fa.P[na][0]), z: f(fa.P[na][1]), y: f(fa.P[na][2]) }, { x: f(fa.P[oa][0]), z: f(fa.P[oa][1]), y: f(fa.P[oa][2]) }] } };
}
function da(fa, ga, ha) {
var ia = b(); ha = ha || {}; ga = e(ga, 0.1);
var ja = [], ka = {};
c(fa).forEach(function (Da) { var Ea = h(Da); if (!d(Ea.x) || !d(Ea.z) || !d(Ea.y)) return; var Fa = g(Ea.x, Ea.z); if (ka[Fa]) return; ka[Fa] = 1; ja.push({ x: Ea.x, z: Ea.z, y: Ea.y }); });
var la = { pontos: ja, antes: ja.length, depois: ja.length, removidos: 0, erroMax: ga, erroReal: 0, rodadas: 0, S: null };
if (ja.length < 4) { la.S = z(ja, ha); return la; }
var ma = {};
var na = ia.casco(ja.map(function (Da) { return [Da.x, Da.z]; }));
na.forEach(function (Da) { ma[g(Da[0], Da[1])] = 1; });
c(ha.quebras).forEach(function (Da) { c(Da.pts).forEach(function (Ea) { ma[g(Number(Ea.x), Number(Ea.z))] = 1; }); });
[c(ha.limite)].concat(c(ha.ilhas).map(function (Da) { return Array.isArray(Da) ? Da : c(Da && Da.pts); })).forEach(function (Da) { Da.forEach(function (Ea) { ma[g(Number(Ea.x), Number(Ea.z))] = 1; }); });
var oa = {}, pa = [];
ja.forEach(function (Da, Ea) { if (ma[g(Da.x, Da.z)]) { oa[Ea] = 1; pa.push(Da); } });
if (pa.length < 3) { ja.slice(0, 3).forEach(function (Da, Ea) { if (!oa[Ea]) { oa[Ea] = 1; pa.push(Da); } }); }
var qa = null, ra = 0, sa = 80;
while (ra++ < sa) {
qa = z(pa, ha);
if (!qa.ok) break;
var ta = {}, ua = 0, va = false;
for (var wa = 0; wa < ja.length; wa++) {
if (oa[wa]) continue;
var xa = ja[wa], ya = aa(qa, xa.x, xa.z); if (ya < 0) continue;
var za = ia.plano(qa, ya), Aa = Math.abs(xa.y - (za.a + za.b * xa.x + za.c * xa.z));
if (Aa > ua) ua = Aa;
if (Aa > ga + 1e-12 && (!ta[ya] || Aa > ta[ya].e)) ta[ya] = { i: wa, e: Aa };
}
var Ba = Object.keys(ta);
if (!Ba.length) { la.erroReal = ua; break; }
Ba.forEach(function (Da) { var Ea = ta[Da].i; oa[Ea] = 1; pa.push(ja[Ea]); va = true; });
if (!va) break;
}
la.rodadas = ra;
if (qa && qa.ok) {
var Ca = 0; ja.forEach(function (Da) { var Ea = ia.cota(qa, Da.x, Da.z); if (Ea != null) Ca = Math.max(Ca, Math.abs(Da.y - Ea)); });
la.erroReal = Ca; la.S = qa;
}
la.pontos = pa; la.depois = pa.length; la.removidos = ja.length - pa.length;
return la;
}
function ea(fa, ga) {
ga = ga || {};
var ha = { ok: true, degenerados: [], agulhas: [], picos: [], duplicados: { mesmaPlanta: 0, conflitantes: 0, lista: [] }, resumo: {}, avisos: [] };
if (!fa || !fa.ok) { ha.ok = false; ha.avisos.push("Sem superfície válida."); return ha; }
var ia = e(ga.areaMin, 1e-6), ja = e(ga.anguloMin, 5), ka = 180, la = 0, ma = 0, na = 0;
fa.T.forEach(function (sa, ta) {
var ua = fa.P[sa[0]], va = fa.P[sa[1]], wa = fa.P[sa[2]];
var xa = Math.abs((va[0] - ua[0]) * (wa[1] - ua[1]) - (va[1] - ua[1]) * (wa[0] - ua[0])) / 2;
var ya = [Math.hypot(va[0] - ua[0], va[1] - ua[1]), Math.hypot(wa[0] - va[0], wa[1] - va[1]), Math.hypot(ua[0] - wa[0], ua[1] - wa[1])];
ya.forEach(function (Fa) { if (Fa > la) la = Fa; });
if (xa < ia) { ha.degenerados.push(ta); return; }
var za = 180;
for (var Aa = 0; Aa < 3; Aa++) { var Ba = ya[Aa], Ca = ya[(Aa + 1) % 3], Da = ya[(Aa + 2) % 3]; var Ea = Math.acos(Math.max(-1, Math.min(1, (Ba * Ba + Ca * Ca - Da * Da) / (2 * Ba * Ca)))) * 180 / Math.PI; if (Ea < za) za = Ea; }
if (za < ka) ka = za;
if (za < ja) ha.agulhas.push({ k: ta, angulo: za });
});
var oa = fa.P.map(function () { return []; }), pa = {};
fa.T.forEach(function (sa) { for (var ta = 0; ta < 3; ta++) { var ua = sa[ta], va = sa[(ta + 1) % 3], wa = ua < va ? ua + "_" + va : va + "_" + ua; if (pa[wa]) continue; pa[wa] = 1; oa[ua].push(va); oa[va].push(ua); ma += Math.abs(fa.P[ua][2] - fa.P[va][2]); na++; } });
var qa = e(ga.dzPico, Math.max(0.3, 4 * (na ? ma / na : 0)));
fa.P.forEach(function (sa, ta) {
var ua = oa[ta]; if (ua.length < 3) return;
var va = -Infinity, wa = Infinity; ua.forEach(function (xa) { var ya = fa.P[xa][2]; if (ya > va) va = ya; if (ya < wa) wa = ya; });
if (sa[2] - va > qa) ha.picos.push({ i: ta, x: sa[0], z: sa[1], y: sa[2], dz: sa[2] - va, tipo: "pico" });
else if (wa - sa[2] > qa) ha.picos.push({ i: ta, x: sa[0], z: sa[1], y: sa[2], dz: wa - sa[2], tipo: "poço" });
});
if (c(ga.pontos).length) {
var ra = {};
c(ga.pontos).forEach(function (sa) {
var ta = h(sa); if (!d(ta.x) || !d(ta.z) || !d(ta.y)) return; var ua = g(ta.x, ta.z);
if (ra[ua] === undefined) { ra[ua] = ta.y; return; }
ha.duplicados.mesmaPlanta++;
if (Math.abs(ra[ua] - ta.y) > 0.01) { ha.duplicados.conflitantes++; ha.duplicados.lista.push({ x: ta.x, z: ta.z, y1: ra[ua], y2: ta.y }); }
});
}
if (ha.degenerados.length) ha.avisos.push(ha.degenerados.length + " triângulo(s) degenerado(s) (área menor que " + ia + " m²).");
if (ha.agulhas.length) ha.avisos.push(ha.agulhas.length + " triângulo(s) em agulha (ângulo menor que " + ja + "°).");
if (ha.picos.length) ha.avisos.push(ha.picos.length + " pico(s)/poço(s) isolado(s) (mais de " + f(qa) + " m acima/abaixo de todos os vizinhos).");
if (ha.duplicados.conflitantes) ha.avisos.push(ha.duplicados.conflitantes + " ponto(s) na mesma posição com cotas diferentes.");
ha.ok = !ha.degenerados.length && !ha.agulhas.length && !ha.picos.length && !ha.duplicados.conflitantes;
ha.resumo = { pontos: fa.P.length, triangulos: fa.T.length, areaProjetada: fa.areaProjetada, menorAngulo: ka, maiorAresta: la, dzPico: qa };
return ha;
}
F.triDe = aa; F.editarCota = ba; F.trocarDiagonal = ca; F.simplificar = da; F.qualidade = ea;
a.InfSuperficie = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
