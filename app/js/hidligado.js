/*RA:ce7f77083fb57337b1615b1c161d63eb:23eb527652318dc1bc78864b28033417*/
(function (a) {
"use strict";
function b(U, V) { if (a[U]) return a[U]; if (typeof require === "function") { try { return require(V); } catch (W) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimInstArr", "./biminstarr.js"); }
function e() { return b("HidCaixa90", "./hidcaixa90.js"); }
function f(U) { return Array.isArray(U) ? U : []; }
function g(U, V) { if (U === null || U === undefined || U === "") return V; var W = Number(U); return isFinite(W) ? W : V; }
function h(U) { return U == null ? "" : String(U); }
function i(U) { return Math.round(U * 1e4) / 1e4; }
function j(U) { return JSON.parse(JSON.stringify(U)); }
function k(U, V) { return Math.sqrt((U.x - V.x) * (U.x - V.x) + (U.z - V.z) * (U.z - V.z)); }
function l(U, V) { return Math.sqrt((U.x - V.x) * (U.x - V.x) + (U.y - V.y) * (U.y - V.y) + (U.z - V.z) * (U.z - V.z)); }
function m(U) { return U === "p1" ? "p2" : "p1"; }
function n(U) { return String(Math.round(Math.abs(U) * 1000) / 10).replace(".", ","); }
function o(U, V, W) { return U + " " + (U === 1 ? V : W); }
var p = {
andou: 0.0005,
jaFoi: 0.01,
vertical: 0.02,
minimo: 0.05,
folgaTampa: 0.005
};
var q = { "": 1, modificar: 1, elevar: 1, "arrastar-y": 1, setas: 1, girar90: 1, trava: 1, apoiar: 1 };
var r = ["kit", "kitParte", "amb", "rede", "predio"];
var s = /^hid-caixa-(inspecao|gordura|areia)/;
function t(U) { return !!U && U !== "eletrica" && U !== "bandeja"; }
function u(U, V) { V = V || []; if (U && U.op === "lote") f(U.ops).forEach(function (W) { u(W, V); }); else if (U) V.push(U); return V; }
function v(U) { var V = f(U.ids).map(h); if (U.id != null) V.push(h(U.id)); return V; }
function w(U) {
var V = U.op, W = U.estado && U.estado.instalacoes; if (!V || !W || !f(W.trechos).length) return false;
if (V.op === "lote" && !q[h(V.origem)]) return false;
var X = u(V), Y = {}, Z = {}, _ = {}, $ = false;
if (X.some(function (aa) { return r.some(function (ba) { return aa[ba] != null; }); })) return false;
f(U.estado.familias).forEach(function (aa) { if (aa && aa.famId) Y[h(aa.id)] = aa; });
f(W.pecas).forEach(function (aa) { Z[h(aa.id)] = aa; }); f(W.trechos).forEach(function (aa) { _[h(aa.id)] = aa; });
X.forEach(function (aa) {
if ($ || aa.copia || aa.op === "apagar") return;
if (!/^(mover|transformar|elevar|instancia|familia|peca|trecho|instAlterar)$/.test(h(aa.op))) return;
$ = v(aa).some(function (ba) {
if (_[ba]) return t(_[ba].sistema) && (aa.op !== "instAlterar" || aa.dy != null || aa.p1 != null || aa.p2 != null);
if (Z[ba]) return t(Z[ba].sistema);
var ca = Y[ba]; if (!ca) return false;
var da = null; try { da = U.avaliar(ca.famId, ca.tipoId, ca.inst || {}); } catch (ea) { da = null; }
return !!da && f(da.conectores).some(function (ea) { return t(ea.sistema); });
});
});
return $;
}
function x(U, V) { var W = {}; f(c().conectoresDoEstado(U, V)).forEach(function (X) { W[h(X.id)] = X; }); return W; }
function y(U) { var V = {}; f(U).forEach(function (W) { if (W && W.id != null) V[h(W.id)] = W; }); return V; }
function z(U, V) {
return Math.abs(g(U.x, 0) - g(V.x, 0)) > 1e-6 || Math.abs(g(U.y, 0) - g(V.y, 0)) > 1e-6 || Math.abs(g(U.z, 0) - g(V.z, 0)) > 1e-6 ||
Math.abs(Math.sin((g(U.rotY, 0) - g(V.rotY, 0)) / 2)) > 1e-6 || U.tipoId !== V.tipoId || U.famId !== V.famId || JSON.stringify(U.inst || {}) !== JSON.stringify(V.inst || {});
}
function A(U, V, W, X, Y) {
var Z = U.instalacoes || {}, _ = V.instalacoes || {}, $ = y(U.familias), aa = y(V.familias), ba = y(Z.pecas), ca = y(_.pecas), da = y(Z.trechos), ea = y(_.trechos);
var fa = { D: {}, familias: {}, pecas: {}, trechos: {}, falta: false, R0: X, T0: da, T1: ea, F0: $, F1: aa, K1: ca, perdidas: [] }, ga = null, ha = null;
function ia(na, oa, pa) { fa.D[na.id + "|" + oa] = { t: na, k: oa, d: pa }; }
var ja = {}; f(X.ligacoes).forEach(function (na) { var oa = da[h(na.trecho)]; if (oa) ja[oa.id + "|" + (l(oa.p1, na) <= l(oa.p2, na) ? "p1" : "p2")] = 1; });
function ka(na, oa) {
if (ja[na.id + "|" + oa]) return true; var pa = c().TOL, qa = d()._interior;
return f(Z.trechos).some(function (ra) { return ra.id !== na.id && (ra.sistema === na.sistema || (ra.sistema === "ventilacao" && na.sistema === "esgoto") || (ra.sistema === "esgoto" && na.sistema === "ventilacao")) && !ma(na, ra) && (l(ra.p1, na[oa]) <= pa || l(ra.p2, na[oa]) <= pa || qa(na[oa], ra.p1, ra.p2, pa) != null); });
}
function la(na, oa) { var pa = da[na], qa = ea[na]; return { x: qa[oa].x - pa[oa].x, y: qa[oa].y - pa[oa].y, z: qa[oa].z - pa[oa].z }; }
function ma(na, oa) { return !!ea[oa.id] && Math.max(l(la(oa.id, "p1"), la(na.id, "p1")), l(la(oa.id, "p2"), la(na.id, "p2"))) <= p.andou; }
Object.keys($).forEach(function (na) { if (aa[na] && !Y[na] && z($[na], aa[na])) fa.familias[na] = aa[na]; });
Object.keys(ba).forEach(function (na) { var oa = ba[na], pa = ca[na]; if (pa && t(oa.sistema) && Math.abs(oa.x - pa.x) + Math.abs(oa.y - pa.y) + Math.abs(oa.z - pa.z) > 1e-6) fa.pecas[na] = pa; });
Object.keys(da).forEach(function (na) {
var oa = da[na], pa = ea[na]; if (!pa || !t(oa.sistema)) return;
var qa = ["p1", "p2"].map(function (ta) { return { x: pa[ta].x - oa[ta].x, y: pa[ta].y - oa[ta].y, z: pa[ta].z - oa[ta].z }; });
if (Math.max(l(oa.p1, pa.p1), l(oa.p2, pa.p2)) <= p.andou) return;
fa.trechos[na] = 1;
var ra = k(oa.p1, oa.p2), sa = ra > p.vertical && l(qa[0], qa[1]) <= p.andou ? { x: (oa.p2.x - oa.p1.x) / ra, z: (oa.p2.z - oa.p1.z) / ra } : null;
["p1", "p2"].forEach(function (ta, ua) { var va = qa[ua], wa; if (sa && ka(oa, ta)) { wa = va.x * sa.x + va.z * sa.z; if (Math.abs(wa) > p.andou) fa.soEixo = Math.abs(va.x * sa.z - va.z * sa.x) <= p.andou ? na : fa.soEixo; va = { x: va.x - wa * sa.x, y: va.y, z: va.z - wa * sa.z }; } ia(oa, ta, va); });
});
f(X.ligacoes).forEach(function (na) {
var oa = da[h(na.trecho)], pa = null, qa, ra, sa; if (!oa || !t(oa.sistema) || !ea[h(na.trecho)]) return;
var ta = l(oa.p1, na) <= l(oa.p2, na) ? "p1" : "p2";
if (na.famInst != null) {
qa = h(na.famInst); if (!fa.familias[qa]) return;
if (!ga) { ga = x(U, W); ha = x(V, W); }
ra = ga[h(na.alvo)]; sa = ha[h(na.alvo)]; if (!ra) return;
var ua = Object.keys(ha).filter(function (ya) { return h(ha[ya].famInst) === qa && ha[ya].sistema === ra.sistema && k(ha[ya], ra) <= p.jaFoi && Math.abs(ha[ya].y - ra.y) <= p.jaFoi; })[0];
if (ua && (!sa || l(sa, ra) > p.jaFoi)) pa = { x: 0, y: 0, z: 0 };
else if (sa) pa = { x: sa.x - ra.x, y: sa.y - ra.y, z: sa.z - ra.z };
if (ua && pa && !pa.x && !pa.z && ha[ua].papel && ra.papel && ha[ua].papel !== ra.papel) fa.papel = { trecho: oa.id, familia: qa, de: ra.papel, para: ha[ua].papel };
if (pa) { }
else { fa.perdidas.push({ trecho: oa.id, familia: qa }); return; }
} else if (na.tipo === "peca") {
qa = h(na.alvo); if (!fa.pecas[qa]) return;
pa = { x: ca[qa].x - ba[qa].x, y: ca[qa].y - ba[qa].y, z: ca[qa].z - ba[qa].z };
} else return;
var va = fa.D[oa.id + "|" + ta], wa = va ? va.d : { x: 0, y: 0, z: 0 }, xa = l(wa, pa);
if (xa > (va ? p.jaFoi : p.andou)) { fa.falta = true; if (fa.trechos[oa.id]) fa.boca = fa.boca || {}; }
if (!va || xa > p.jaFoi) ia(oa, ta, pa);
});
return fa;
}
function B(U, V, W) { var X = {}; f(c().conectividade(U, V, W).soltas).forEach(function (Y) { X[h(Y.trecho)] = (X[h(Y.trecho)] || 0) + 1; }); return X; }
function C(U, V) { return Object.keys(V).filter(function (W) { return V[W] > (U[W] || 0); }); }
var D = null;
function E(U, V, W) {
if (D && W && D.R0 === W && D.caixas === U.caixas && D.paredes === U.paredes && D.ambientes === U.ambientes) return D.W;
var X = null; try { X = e()._int.oficina({ estado: U, avaliarFam: V, ops: [] }, {}); } catch (Y) { X = null; }
D = { R0: W, caixas: U.caixas, paredes: U.paredes, ambientes: U.ambientes, W: X }; return X;
}
function F(U, V, W) {
var X = {}, Y = y(U.familias), Z = W && W.b; if (!e()) return X;
f(Z && Z.caixas).forEach(function (_) {
var $ = h(_.id); if (V.familias[$] || V.pecas[$] || !/^(CI|CG|CP)$/.test(h(_.tipo))) return;
if (_.fonte === "familia" ? !Y[$] || Y[$].fixo || !s.test(h(Y[$].famId)) : false) return;
X[$] = { peca: _.fonte !== "familia", tipo: _.tipo, nome: _.nome || $, d: null };
});
return X;
}
function G(U, V, W) {
var X = e(); if (!X || !U) return null;
try {
var Y = U.b.caixas.filter(function (ba) { return h(ba.id) === V; })[0]; if (!Y) return null;
var Z = U.peca(V), _ = Y.tipo === "CG" ? "CG" : (Z ? Z.tipoCaixa || "alvenaria" : "tigre");
var $ = X._int.semLugar(U, { x: Y.x, z: Y.z }, V, _), aa = X._int.semLugar(U, { x: Y.x + W.x, z: Y.z + W.z }, V, _); if (!aa) return null;
if ($ && $.dentro === aa.dentro && $.parede === aa.parede && g(aa.falta, 0) <= g($.falta, 0) + p.folgaTampa && ($.caixa ? !!aa.caixa && aa.d >= $.d - p.folgaTampa : !aa.caixa)) return null;
return aa.motivo;
} catch (ba) { return null; }
}
function H(U, V) {
V = f(V).filter(function (X) { var Y = X.op === "trecho" ? U.T0[X.id] : null; return !Y || U.trechos[X.id] || l(Y.p1, X.p1) + l(Y.p2, X.p2) > 1e-6; });
var W = {}; f(V).forEach(function (X) { if (X.op === "trecho") W[X.id] = 1; });
return Object.keys(U.trechos).filter(function (X) { return !W[X]; }).map(function (X) { var Y = U.T0[X]; return d()._opTrecho(c(), Y, Y.p1, Y.p2); }).concat(V);
}
function I(U, V, W, X) {
var Y = b("HidSeguirParede", "./hidseguirparede.js"); if (!Y) return { erro: "o motor da rede (js/hidseguirparede.js) não carregou" };
var Z = Object.keys(V.D), _ = { x: 0, z: 0 };
Z.forEach(function (ma) { var na = V.D[ma].d; if (Math.abs(na.x) + Math.abs(na.z) > Math.abs(_.x) + Math.abs(_.z)) _ = na; });
if (Math.abs(_.x) + Math.abs(_.z) <= p.andou) return { ops: H(V, []), andaram: {} };
var $ = E(U, W, V.R0), aa = F(U, V, $), ba = {}, ca = {}, da = { familias: Object.keys(V.familias), pecas: Object.keys(V.pecas), trechos: Object.keys(V.trechos), vazio: false };
Object.keys(V.familias).forEach(function (ma) { var na = j(V.familias[ma]); na.y = V.F0[ma].y; ba[ma] = na; });
Object.keys(V.pecas).forEach(function (ma) { ca[ma] = V.pecas[ma]; });
var ea = { famNova: ba, pecaNova: ca, moveis: aa, aprofunda: {}, desloc: null };
Object.keys(aa).forEach(function (ma) { if (aa[ma].peca) ea.aprofunda[ma] = 1; });
if (V.puxa) ea.puxa = function (ma) { return ma.pontas.some(function (na) { return na.t.id + "|" + na.k === V.puxa; }); };
ea.doTubo = function (ma, na) { var oa = V.D[ma.id + "|" + na]; return oa ? { x: oa.d.x, z: oa.d.z } : { x: 0, z: 0 }; };
ea.desloc = function (ma) {
for (var na = 0; na < ma.pontas.length; na++) {
var oa = V.D[ma.pontas[na].t.id + "|" + ma.pontas[na].k]; if (oa) return { x: oa.d.x, z: oa.d.z };
}
for (var pa = 0; pa < Z.length; pa++) { var qa = V.D[Z[pa]]; if (l(qa.t[qa.k], ma.P) <= c().TOL && ma.sis[qa.t.sistema]) return { x: qa.d.x, z: qa.d.z }; }
return { x: 0, z: 0 };
};
var fa = null, ga = [];
for (var ha = 0; ha < 12; ha++) {
ea.perto = false; fa = Y.seguir(U, W, [], { x: _.x, z: _.z }, { presos: da, ligado: ea });
if (!fa.ok || fa.pernas > 1) {
Object.keys(aa).forEach(function (ma) { aa[ma].d = null; }); ea.perto = true;
var ia = Y.seguir(U, W, [], { x: _.x, z: _.z }, { presos: da, ligado: ea });
if (ia.ok && (!fa.ok || ia.pernas < fa.pernas)) fa = ia;
}
if (!fa.ok) break;
var ja = null, ka = null;
[fa.andaram.familias, fa.andaram.pecas].forEach(function (ma) { Object.keys(ma || {}).forEach(function (na) { if (ja) return; var oa = G($, na, ma[na]); if (oa) { ja = na; ka = oa; } }); });
if (!ja) break;
ga.push("a caixa " + aa[ja].nome + " ficou no lugar (" + ka + ")"); delete aa[ja];
}
if (!fa.ok) return { erro: fa.erro };
ga.forEach(function (ma) { X.push(ma); });
f(fa.avisos).forEach(function (ma) { if (!/^nasce/.test(ma)) X.push(ma); });
var la = {}; [fa.andaram.familias, fa.andaram.pecas].forEach(function (ma) { Object.keys(ma || {}).forEach(function (na) { la[na] = { d: ma[na], nome: aa[na] ? aa[na].nome : na }; }); });
return { ops: H(V, fa.ops), andaram: la, pernas: fa.pernas, novas: f(fa.novas), prof: fa.prof || {}, curtos: fa.curtos, estado1: fa.estado1 };
}
function J(U, V, W, X) {
var Y = c(), Z = Y.rede(U, V), _ = U.instalacoes || {}, $ = f(_.trechos).filter(function (wa) { return t(wa.sistema); }), aa = y($), ba = y(_.pecas), ca = y(U.familias);
var da = {}, ea = null, fa = [], ga = [], ha = {}, ia = {}, ja = {}, ka = {}, la = Math.max(Y.TOL, 0.01), ma = d()._interior;
$.forEach(function (wa) { da[wa.id] = { p1: null, p2: null }; });
f(Z.ligacoes).forEach(function (wa) { var xa = aa[h(wa.trecho)]; if (!xa) return; ka[xa.id + "|" + (l(xa.p1, wa) <= l(xa.p2, wa) ? "p1" : "p2")] = wa; });
var na = {}; f(Z.continuacoes).forEach(function (wa) { if (aa[h(wa.trecho)]) na[wa.trecho + "|" + wa.ponta] = 1; });
var oa = {}; W.forEach(function (wa) { oa[wa.t.id + "|" + wa.k] = 1; });
function pa(wa) { return k(wa.p1, wa.p2) <= p.vertical; }
function qa(wa, xa) { return wa === xa || (wa === "ventilacao" && xa === "esgoto") || (wa === "esgoto" && xa === "ventilacao"); }
function ra(wa) { if (!ea) ea = wa; }
function sa(wa, xa, ya) {
if (ea) return; var za = da[wa.id];
if (za[xa] != null) { if (Math.abs(za[xa] - ya) > 1e-3) ra("o tubo " + wa.id + " teria de ficar em duas alturas"); return; }
za[xa] = ya;
if (pa(wa)) {
var Aa = m(xa), Ba = wa[xa].y - wa[Aa].y, Ca = Ba + ya - (za[Aa] || 0), Da = Math.min(p.minimo, Math.abs(Ba) * 0.5);
if (Ca * Ba > 0 && Math.abs(Ca) >= Da) return;
if (za[Aa] == null) { za[Aa] = ya; ta(wa, Aa, ya); }
return;
}
var Ea = m(xa); if (za[Ea] == null) { za[Ea] = ya; ta(wa, Ea, ya); } else if (Math.abs(za[Ea] - ya) > 1e-3) ra("o tubo " + wa.id + " teria de ficar em duas alturas");
$.forEach(function (Fa) { if (Fa === wa || !qa(Fa.sistema, wa.sistema)) return; ["p1", "p2"].forEach(function (Ga) { if (ma(Fa[Ga], wa.p1, wa.p2, la) != null) { sa(Fa, Ga, ya); } }); });
}
function ta(wa, xa, ya) {
if (ea) return; var za = wa.id + "|" + xa, Aa = ka[za], Ba = wa[xa], Ca = Ba.y + ya;
if (oa[za]) return;
if (Aa && Aa.tipo === "peca") {
var Da = ba[h(Aa.alvo)]; if (!Da || !Da.hub) return;
if (X[Da.id]) { ra("o tubo " + wa.id + " liga duas bocas que andaram diferente"); return; }
if (Ca > Da.hub.yTop + 1e-6) { ra("o tubo " + wa.id + " passaria da tampa da caixa " + (Da.nome || Da.id)); return; }
if (Ca < Da.hub.yBot - 1e-6) {
if (Da.prof == null || Da.fixo) { ra("o tubo " + wa.id + " chegaria abaixo da peça " + (Da.nome || Da.id)); return; }
ha[Da.id] = Math.max(ha[Da.id] || 0, Da.hub.yBot - Ca);
}
if (xa === "p2") $.forEach(function (Fa) {
var Ga = ka[Fa.id + "|p1"]; if (!Ga || Ga.tipo !== "peca" || h(Ga.alvo) !== h(Da.id) || pa(Fa)) return;
var Ha = Fa.p1.y + (da[Fa.id].p1 || 0); if (Ha > Ca + 1e-4 && Fa.p1.y <= Ba.y + 1e-3) sa(Fa, "p1", i(Ca - Fa.p1.y));
});
return;
}
if (Aa && Aa.famInst != null) {
var Ea = ca[h(Aa.famInst)]; if (!Ea) return;
if (X[Ea.id]) { ra("o tubo " + wa.id + " liga duas bocas que andaram diferente"); return; }
if (!s.test(h(Ea.famId))) { ra("o tubo " + wa.id + " chega na " + (h(Aa.nome) || "boca") + " de " + Ea.id + ", que não muda de altura"); return; }
if (Ea.fixo) { ra("a caixa " + (Ea.nome || Ea.id) + " está fixada"); return; }
if (ia[Ea.id] != null) return;
ia[Ea.id] = ya;
Object.keys(ka).forEach(function (Fa) { var Ga = ka[Fa], Ha = Fa.lastIndexOf("|"), Ia = aa[Fa.slice(0, Ha)], Ja = Fa.slice(Ha + 1); if (Ga.famInst == null || h(Ga.famInst) !== h(Ea.id) || !Ia || Fa === za) return; sa(Ia, Ja, ya); });
return;
}
if (na[za]) { ra("o tubo " + wa.id + " continua fora do modelo numa cota fixa"); return; }
ua(Ba, wa, ya);
}
function ua(wa, xa, ya) {
f(_.acessorios).forEach(function (za) {
if (!za || ja[za.id] != null || !za.a || !za.b || (l(za.a, wa) > la && l(za.b, wa) > la)) return;
ja[za.id] = ya; [za.a, za.b].forEach(function (Aa) { if (l(Aa, wa) > la) ua(Aa, xa, ya); });
});
$.forEach(function (za) {
if (za === xa || !qa(za.sistema, xa.sistema)) return;
var Aa = l(za.p1, wa) <= la ? "p1" : (l(za.p2, wa) <= la ? "p2" : null);
if (Aa) { sa(za, Aa, ya); return; }
if (ma(wa, za.p1, za.p2, la) == null) return;
if (pa(za)) { var Ba = Math.min(za.p1.y, za.p2.y), Ca = Math.max(za.p1.y, za.p2.y); if (wa.y + ya < Ba + p.vertical || wa.y + ya > Ca - p.vertical) ra("a ligação sairia do tubo em pé " + za.id); return; }
sa(za, "p1", ya);
});
}
W.forEach(function (wa) { sa(wa.t, wa.k, wa.dy); });
if (ea) return { erro: ea };
var va = d();
Object.keys(da).forEach(function (wa) { var xa = da[wa], ya = aa[wa]; if (!xa.p1 && !xa.p2) return; ga.push(va._opTrecho(Y, ya, { x: ya.p1.x, y: ya.p1.y + (xa.p1 || 0), z: ya.p1.z }, { x: ya.p2.x, y: ya.p2.y + (xa.p2 || 0), z: ya.p2.z })); });
Object.keys(ja).forEach(function (wa) { ga.push({ op: "instAlterar", id: wa, dy: ja[wa] }); });
Object.keys(ha).forEach(function (wa) { ga.push({ op: "instAlterar", id: wa, prof: i(g(ba[wa].prof, 0) + ha[wa]) }); });
Object.keys(ia).forEach(function (wa) { ga.push({ op: "elevar", ids: [wa], dy: i(ia[wa]) }); });
return { ops: ga, prof: ha, famDy: ia };
}
function K(U) {
var V = {}, W = U.kitLigado ? b("HidKit", "./hidkit.js") : null; if (!W || !W.kitsDoModelo) return V;
try { var X = W.kitsDoModelo(U.ops); Object.keys(X).forEach(function (Y) { if (f(X[Y].vivos).length) V[Y] = 1; }); } catch (Y) {}
return V;
}
function L(U) {
var V = b("BimEdit", "./bimedit.js"), W = c(); if (!U || !V || !W || !d() || typeof U.avaliar !== "function" || !w(U)) return null;
var X = K(U), Y = {}; u(U.op).forEach(function (wa) { v(wa).forEach(function (xa) { Y[xa] = 1; }); });
if (Object.keys(Y).length && Object.keys(Y).every(function (wa) { return X[wa]; })) return null;
function Z(wa) { return V.aplicar(j(f(U.ops).concat(wa))); }
var _ = U.estado, $; try { $ = Z([U.op]); } catch (wa) { return null; }
var aa = W.rede(_, U.avaliar), ba = A(_, $, U.avaliar, aa, X), ca = null, da = null;
if (!ba.falta) {
if (!Object.keys(ba.trechos).length) return null;
da = W.rede($, U.avaliar); ca = B(_, U.avaliar, aa); if (!C(ca, B($, U.avaliar, da)).length) return null;
}
if (!ca) ca = B(_, U.avaliar, aa);
var ea = [], fa = I(_, ba, U.avaliar, ea), ga = [];
if (fa.erro) return S(U, fa.erro);
ga = ga.concat(fa.ops);
var ha = Object.keys(ba.D).filter(function (wa) { return Math.abs(ba.D[wa].d.y) > p.andou; }), ia = null;
if (ha.length) {
var ja = Z([R(U, ga)]), ka = [], la = f(ja.instalacoes && ja.instalacoes.trechos), ma = {}, na = {};
Object.keys(ba.familias).forEach(function (wa) { na[wa] = 1; }); Object.keys(ba.pecas).forEach(function (wa) { na[wa] = 1; });
ha.forEach(function (wa) {
var xa = ba.D[wa], ya = { x: xa.t[xa.k].x + xa.d.x, y: xa.t[xa.k].y, z: xa.t[xa.k].z + xa.d.z };
la.forEach(function (za) { if (za.sistema !== xa.t.sistema) return; ["p1", "p2"].forEach(function (Aa) { if (ma[za.id + "|" + Aa] || l(za[Aa], ya) > 2e-3) return; ma[za.id + "|" + Aa] = 1; ka.push({ t: za, k: Aa, dy: i(xa.d.y) }); }); });
});
if (ka.length) { ia = J(ja, U.avaliar, ka, na); if (ia.erro) return S(U, ia.erro); ga = ga.concat(ia.ops); }
}
if (!ga.length) return null;
var oa = R(U, ga), pa; try { pa = Z([oa]); } catch (wa) { return S(U, "a rede não fechou"); }
var qa = C(ca, B(pa, U.avaliar, null)); if (qa.length) return S(U, "a ponta do tubo " + qa[0] + " não fecharia");
var ra = ga.filter(function (wa) { return wa.op === "trecho" && !ba.trechos[wa.id] && ba.T0[wa.id]; }).length, sa = [], ta = fa.andaram || {};
if (ra) sa.push(o(ra, "tubo ajustado", "tubos ajustados"));
Object.keys(ta).forEach(function (wa) { sa.push("a caixa " + ta[wa].nome + " andou " + n(Math.sqrt(ta[wa].d.x * ta[wa].d.x + ta[wa].d.z * ta[wa].d.z)) + " cm junto"); });
if (fa.pernas) sa.push(fa.pernas === 1 ? "nasceu um desvio curto para o eixo continuar na boca" : "nasceram " + fa.pernas + " desvios curtos para os eixos continuarem nas bocas");
var ua = {}; [fa.prof, ia && ia.prof].forEach(function (wa) { Object.keys(wa || {}).forEach(function (xa) { ua[xa] = Math.max(ua[xa] || 0, wa[xa]); }); });
Object.keys(ua).forEach(function (wa) { sa.push("a caixa " + ((ba.K1[wa] || {}).nome || wa) + " ficou " + n(ua[wa]) + " cm mais funda"); });
if (ba.papel) ea.push("o tubo " + ba.papel.trecho + " estava na " + N(ba.papel.de) + " de " + ba.papel.familia + " e agora está na " + N(ba.papel.para) + ": confira o sentido");
if (ba.soEixo) ea.push("ao longo do próprio eixo o tubo " + ba.soEixo + " não anda: ele está ligado (arraste a ponta ou a peça)");
ba.perdidas.forEach(function (wa) { ea.push("o tipo novo de " + wa.familia + " não tem a boca do tubo " + wa.trecho + ": confira"); });
var va = "A rede acompanhou: " + (sa.join("; ") || "ligada") + "." + (ea.length ? " " + Q(ea.join(". ")) : "") + " Ctrl+Z desfaz tudo.";
return { op: oa, avisos: [va], texto: va, ajustados: ra, andaram: ta, pernas: fa.pernas || 0, ok: true };
}
function M(U, V, W, X, Y) {
var Z = b("BimEdit", "./bimedit.js"), _ = U.estado, $ = y(_ && _.instalacoes && _.instalacoes.trechos), aa = $[h(V)]; if (!Z || !aa || !d()) return { ok: false, motivo: "não achei o tubo" };
var ba = { x: X.x - aa[W].x, y: X.y - aa[W].y, z: X.z - aa[W].z }, ca = [], da = { D: {}, familias: {}, pecas: {}, trechos: {}, T0: $, F0: y(_.familias), K1: y(_.instalacoes.pecas), perdidas: [] }, ea = [], fa = null, ga = {};
da.D[aa.id + "|" + W] = { t: aa, k: W, d: ba }; da.puxa = aa.id + "|" + W; if (Y) ga[Y] = 1;
var ha = I(_, da, U.avaliar, ca); if (ha.erro) return { ok: false, motivo: ha.erro }; ea = ha.ops;
if (Math.abs(ba.y) > p.andou) {
var ia = Z.aplicar(j(f(U.ops).concat([{ op: "lote", id: "puxa", ops: ea }]))), ja = { x: X.x, y: aa[W].y, z: X.z }, ka = [];
f(ia.instalacoes.trechos).forEach(function (na) { if (na.sistema !== aa.sistema) return; ["p1", "p2"].forEach(function (oa) { if (l(na[oa], ja) <= 2e-3) ka.push({ t: na, k: oa, dy: i(ba.y) }); }); });
if (!ka.length) return { ok: false, motivo: "a ponta não chegou na boca" };
fa = J(ia, U.avaliar, ka, ga); if (fa.erro) return { ok: false, motivo: fa.erro }; ea = ea.concat(fa.ops);
}
var la = ea.filter(function (na) { return na.op === "trecho" && $[na.id] && h(na.id) !== h(aa.id); }).length, ma = "o tubo " + aa.id + " andou " + n(Math.sqrt(ba.x * ba.x + ba.y * ba.y + ba.z * ba.z)) + " cm até a boca" + (la ? " e levou " + o(la, "tubo", "tubos") : "");
Object.keys(ha.andaram || {}).forEach(function (na) { ma += "; a caixa " + ha.andaram[na].nome + " andou junto"; });
if (ha.pernas) ma += ha.pernas === 1 ? "; nasceu um desvio curto" : "; nasceram " + ha.pernas + " desvios curtos";
return { ok: true, ops: ea, texto: ma, avisos: ca };
}
function N(U) { return U === "saida" ? "saída" : (U === "entrada" ? "entrada" : U); }
function O(U, V, W, X) {
var Y = f(W).map(function (ma) { return h(ma).replace(/^edit:/, ""); }), Z = c(), _ = U && U.instalacoes, $ = y(U && U.familias), aa = y(_ && _.pecas); if (!Y.length || !_ || !d()) return null;
if (!Y.every(function (ma) { return ($[ma] && s.test(h($[ma].famId))) || (aa[ma] && aa[ma].peca === "caixa_inspecao"); })) return null;
var ba = d()._redeDe(U, V), ca = y(_.trechos), da = Math.sqrt(X.x * X.x + X.z * X.z), ea = f(ba.ligacoes).some(function (ma) {
var na = ca[h(ma.trecho)]; if (!na || Y.indexOf(h(ma.famInst != null ? ma.famInst : ma.alvo)) < 0) return false; var oa = k(na.p1, na.p2);
return oa > p.vertical && Math.abs(X.x * (na.p2.z - na.p1.z) - X.z * (na.p2.x - na.p1.x)) / oa > 0.01 * da + p.andou;
}); if (!ea) return null;
var fa = {}, ga = {}; Object.keys(U).forEach(function (ma) { fa[ma] = U[ma]; }); Object.keys(_).forEach(function (ma) { ga[ma] = _[ma]; }); fa.instalacoes = ga;
fa.familias = f(U.familias).map(function (ma) { if (!ma || Y.indexOf(h(ma.id)) < 0) return ma; var na = {}; Object.keys(ma).forEach(function (oa) { na[oa] = ma[oa]; }); na.x = i(g(ma.x, 0) + X.x); na.z = i(g(ma.z, 0) + X.z); return na; });
ga.pecas = f(_.pecas).map(function (ma) { if (Y.indexOf(h(ma.id)) < 0) return ma; var na = d()._opPeca(ma, ma.y); na.x = i(ma.x + X.x); na.z = i(ma.z + X.z); return Z.normPeca(na) || ma; });
var ha = A(U, fa, V, ba, {}), ia = [], ja = I(U, ha, V, ia); if (ja.erro || !ja.estado1) return null;
var ka = Y.map(function (ma) { var na = $[ma] || aa[ma]; return { op: "mover", id: ma, cx: i(na.x + X.x), cz: i(na.z + X.z) }; });
Object.keys(ja.andaram).forEach(function (ma) { ia.push("a caixa " + ja.andaram[ma].nome + " anda junto"); });
if (ja.pernas) ia.push(ja.pernas === 1 ? "nasce um desvio curto" : "nascem " + ja.pernas + " desvios curtos");
var la = ja.ops.filter(function (ma) { return ma.op === "trecho"; }).map(function (ma) { return ma.id; });
return { ok: true, erro: "", ops: ka.concat(ja.ops), avisos: ia, conflitos: [], corrigir: [], confirmar: false, curtos: f(ja.curtos), quebras: [], trocas: [], angulos: [], mudaram: la.filter(function (ma) { return !!ca[ma]; }), pontes: la.filter(function (ma) { return !ca[ma]; }), d: { x: i(X.x), y: 0, z: i(X.z) }, modo: "manter", estado1: ja.estado1, ligado: true };
}
function P(U, V, W, X) {
var Y = f(W).map(function (ja) { return h(ja).replace(/^edit:/, ""); }), Z = c(), _ = U && U.instalacoes, $ = y(_ && _.trechos); if (!Y.length || !_ || !d() || Math.abs(X.y) > p.andou) return null;
if (!Y.every(function (ja) { return $[ja] && t($[ja].sistema); })) return null;
var aa = {}, ba = {}; Object.keys(U).forEach(function (ja) { aa[ja] = U[ja]; }); Object.keys(_).forEach(function (ja) { ba[ja] = _[ja]; }); aa.instalacoes = ba;
ba.trechos = f(_.trechos).map(function (ja) { if (Y.indexOf(h(ja.id)) < 0) return ja; var ka = {}; Object.keys(ja).forEach(function (la) { ka[la] = ja[la]; }); ["p1", "p2"].forEach(function (la) { ka[la] = { x: i(ja[la].x + X.x), y: ja[la].y, z: i(ja[la].z + X.z) }; }); return ka; });
var ca = d()._redeDe(U, V); if (f(ca.continuacoes).some(function (ja) { return Y.indexOf(h(ja.trecho)) >= 0; })) return null;
var da = A(U, aa, V, ca, {}), ea = [], fa = I(U, da, V, ea); if (fa.erro || !fa.estado1) return null;
var ga = {}; fa.ops.forEach(function (ja) { if (ja.op === "trecho") ga[ja.id] = ja; });
if (!Y.every(function (ja) { var ka = ga[ja]; return ka && Math.max(k(ka.p1, $[ja].p1), k(ka.p2, $[ja].p2)) > p.andou; })) return null;
if (C(B(U, V, ca), B(fa.estado1, V, null)).length) return null;
var ha = Object.keys(fa.andaram).map(function (ja) { ea.push("a caixa " + fa.andaram[ja].nome + " anda junto"); return ja; });
if (fa.pernas) ea.push(fa.pernas === 1 ? "nasce um desvio curto" : "nascem " + fa.pernas + " desvios curtos");
var ia = Object.keys(ga);
return { ok: true, erro: "", ops: fa.ops, avisos: ea, conflitos: [], corrigir: [], confirmar: false, curtos: f(fa.curtos), quebras: [], trocas: [], angulos: [], mudaram: ia.filter(function (ja) { return !!$[ja]; }), pontes: ia.filter(function (ja) { return !$[ja]; }), caixas: ha, d: { x: i(X.x), y: 0, z: i(X.z) }, modo: "manter", estado1: fa.estado1, ligado: true };
}
function Q(U) { return U.charAt(0).toUpperCase() + U.slice(1) + "."; }
function R(U, V) {
if (!V.length) return U.op;
if (U.op.op === "lote") { var W = {}; Object.keys(U.op).forEach(function (X) { W[X] = U.op[X]; }); W.ops = f(U.op.ops).concat(V); return W; }
return { op: "lote", id: "ligado-" + h(U.op.id || f(U.op.ids)[0]) + "-" + f(U.ops).length, origem: "modificar", pedido: "Mover com o que está ligado", ops: [U.op].concat(V) };
}
function S(U, V) { var W = "A rede ligada não acompanhou: " + h(V).replace(/\.$/, "") + ". Há ponta solta (marcada no desenho): Ctrl+Z desfaz, ou use Ligar pontas soltas."; return { op: U.op, avisos: [W], texto: W, ajustados: 0, andaram: {}, pernas: 0, ok: false, motivo: V }; }
var T = { VERSAO: 1, GEO: p, acompanhar: L, arrastarCaixa: O, arrastarTubo: P, puxarPonta: M, ultimo: null, _int: { interessa: w, leitura: A, nivelar: J, naPlanta: I, soltasDe: B, novasSoltas: C } };
a.HidLigado = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
