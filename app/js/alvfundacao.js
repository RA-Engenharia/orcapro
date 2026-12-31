/*RA:6b127c06fb312be5062453b00884746f:785c390f7a5e76dcc89b1ca5011840d3*/
(function (a) {
"use strict";
function b(ha, ia) { if (a[ha]) return a[ha]; if (typeof require === "function") { try { return require(ia); } catch (ja) {} } return null; }
function c() { return b("ConcViga", "./concviga.js"); }
function d() { return b("ConcLaje", "./conclaje.js"); }
function e() { return b("PlacaElastica", "./placaelastica.js"); }
function f(ha, ia) { if (ha == null || ha === "") return ia; var ja = Number(ha); return isFinite(ja) ? ja : ia; }
function g(ha) { return Array.isArray(ha) ? ha : []; }
function h(ha) { return Math.round(ha * 100) / 100; }
function i(ha) { return Math.round(ha * 1000) / 1000; }
function j(ha, ia) { return Number(ha).toFixed(ia == null ? 2 : ia).replace(".", ","); }
function k(ha, ia) { return i(Math.ceil(ha / ia - 1e-6) * ia); }
function l(ha) { return g(ha).reduce(function (ia, ja) { return Math.max(ia, Math.abs(ja)); }, 0); }
function m(ha) { return Math.PI * ha * ha / 400; }
var n = 1.05, o = 1.15, p = 1.4, q = 1e8, r = 25;
var s = ["ABNT NBR 6118 (concreto) e ABNT NBR 6122:2022 (fundações)", "BASTOS, P. S. S. Sapatas de fundação. UNESP, Bauru", "BASTOS, P. S. S. Blocos de fundação. UNESP, Bauru, 2023"];
function t(ha, ia) {
var ja = {}, ka = [];
g(ia && ia.trechos).filter(function (la) { return la.pav === 0; }).forEach(function (la) {
var ma = ja[la.parede], na = la.b.x - la.a.x, oa = la.b.z - la.a.z, pa = Math.sqrt(na * na + oa * oa) || 1;
if (!ma) { ma = ja[la.parede] = { id: la.parede, nome: la.nome, t: la.t, dir: [na / pa, oa / pa], o: [la.a.x - na / pa * la.s0, la.a.z - oa / pa * la.s0], L: 0, trechos: [] }; ka.push(ma); }
ma.L = Math.max(ma.L, la.s1); ma.trechos.push({ s0: la.s0, s1: la.s1, G: la.G, Q: la.Q, Ga: f(la.Ga, 0), Mw: g(la.Mw).slice(), Md: g(la.Mdes).slice(), Vw: g(la.Vw).slice(), Vd: g(la.Vdes).slice() });
});
g(ha && ha.paredes).forEach(function (la) { var ma = ja[la.id]; if (ma && la.a && la.b) ma.L = Math.max(ma.L, i(Math.sqrt(Math.pow(la.b.x - la.a.x, 2) + Math.pow(la.b.z - la.a.z, 2)))); });
ka.forEach(function (la) { la.trechos.sort(function (ma, na) { return ma.s0 - na.s0; }); });
return { paredes: ka, lajes: g(ha && ha.lajes).filter(function (la) { return !la.pav; }).map(function (la) { return g(la.contorno).map(function (ma) { return [ma.x, ma.z]; }); }).filter(function (la) { return la.length > 2; }), gama: ia && ia.gama, vedacao: g(ha && ha.vedacaoTerreo) };
}
function u(ha, ia) { return [ha.o[0] + ha.dir[0] * ia, ha.o[1] + ha.dir[1] * ia]; }
function v(ha) { var ia = 0; ha.forEach(function (ja) { ja.trechos.forEach(function (ka) { ia = Math.max(ia, g(ka.M).length); }); }); return ia; }
function w(ha, ia, ja) { var ka = ha.s1 - ha.s0, la = 6 * ja / (ka * ka); return [ia / ka - la, ia / ka + la]; }
function x(ha) { var ia = 1e9, ja = -1e9, ka = 1e9, la = -1e9; ha.forEach(function (ma) { [0, ma.L].forEach(function (na) { var oa = u(ma, na); ia = Math.min(ia, oa[0]); ja = Math.max(ja, oa[0]); ka = Math.min(ka, oa[1]); la = Math.max(la, oa[1]); }); }); return { x0: ia, x1: ja, z0: ka, z1: la }; }
function y(ha) { return c().material(f(ha.fck, 25), 500); }
function z(ha, ia, ja) { var ka = d().escolherBarras(ha, ia, ja ? { secundaria: true } : {}); return ka.ok ? { ok: true, phi: ka.phi, s: ka.s, As: ka.AsEf, texto: "Ø " + j(ka.phi, ka.phi % 1 ? 1 : 0) + " a cada " + j(ka.s, ka.s % 1 ? 1 : 0) + " cm", Req: ha } : { ok: false, motivo: ka.motivo, Req: ha }; }
function A(ha, ia, ja, ka, la) { if (!(ka > 0)) return { ok: true, As: 0 }; var ma = c().flexao({ bw: ha, h: ia, d: ja, dl: Math.max(ia - ja, 3) }, ka, la); return ma.ok && !ma.dupla ? { ok: true, As: ma.As } : { ok: false, motivo: ma.motivo || "falta altura" }; }
function B(ha, ia, ja) {
var ka = 0, la = 0, ma = v([ha]) > 0; ha.trechos.forEach(function (na) { var oa = na.s1 - na.s0, pa = (na.G + na.Q) / oa, qa = 6 * l(na.M) / (oa * oa); ka = Math.max(ka, pa); la = Math.max(la, pa + qa); });
return { n: ka, nVento: la, comVento: ma, req: ka / ia * n };
}
function C(ha, ia, ja, ka, la, ma) {
var na = f(la.cob, 4), oa = ka * 100 - na - 1, pa = { A: ia, h: ka, d: oa / 100, rigida: ka >= (ia - ja) / 3 - 1e-9, bielaOk: oa / 100 >= (ia - ja) / 4 - 1e-9 };
pa.T = ha * (ia - ja) / (8 * oa / 100); pa.AsCalc = p * pa.T / ma.fyd; pa.AsMin = 0.001 * 100 * oa; pa.As = Math.max(pa.AsCalc, pa.AsMin);
pa.tau = p * ha / (2 * 100 * oa); pa.tauMax = 0.27 * (1 - ma.fck / 250) * ma.fcd;
pa.ok = pa.rigida && pa.bielaOk && pa.tau <= pa.tauMax;
return pa;
}
function D(ha, ia, ja) { return (ha.G - (ja ? 0 : f(ha.Ga, 0))) * ia + ha.Q * ja; }
function E(ha) { var ia = [{ nome: "G + Q", g: 1, q: 1, c: -1 }], ja; for (ja = 0; ja < ha; ja++) ia.push({ nome: "vento " + (ja + 1), g: 1, q: 1, c: ja }, { nome: "vento " + (ja + 1) + ", só G", g: 1, q: 0, c: ja }); return ia; }
function F(ha) { return ha * ha / (ha * ha - 1); }
function G(ha, ia) {
var ja = [], ka = 6; ha.trechos.forEach(function (la) { var ma = w(la, D(la, ia.g, ia.q), ia.c < 0 ? 0 : f(g(la.M)[ia.c], 0) * F(ka)), na = la.s1 - la.s0; for (var oa = 0; oa < ka; oa++) ja.push({ x0: la.s0 + na * oa / ka, x1: la.s0 + na * (oa + 1) / ka, q: ma[0] + (ma[1] - ma[0]) * (oa + 0.5) / ka }); });
return ja;
}
function H(ha, ia, ja, ka, la, ma) {
return e().grelha({
passo: Math.max(0.2, ha.reduce(function (na, oa) { return na + oa.L; }, 0) / 320),
vigas: ha.map(function (na, oa) {
var pa = []; ia.forEach(function (ra) { var sa = ra.ws.filter(function (xa) { return xa.w === na; })[0]; if (!sa || ra.ws.length < 2) return; function ta(xa) { return xa.s > 0.35 && xa.s < xa.w.L - 0.35; }
var ua = ra.ws.filter(ta).length, va = ta(sa) ? 1 / ua : (ua ? 0 : Math.min(1, 2 / ra.ws.length)), wa = 0; ra.ws.forEach(function (xa) { if (xa.w !== na) wa = Math.max(wa, ja[ha.indexOf(xa.w)] / 2); }); pa.push({ s: sa.s, b: wa, f: va }); });
var qa = []; na.trechos.forEach(function (ra) { qa.push(ra.s0, ra.s1); }); pa.forEach(function (ra) { qa.push(ra.s, ra.s - ra.b, ra.s + ra.b); });
return { L: na.L, EI: ma.Ecs * 1e4 * ja[oa] * Math.pow(ka[oa], 3) / 12, xs: qa, p: function (ra) { return u(na, ra); }, k: function (ra) { var sa = 1; pa.forEach(function (ta) { if (Math.abs(ra - ta.s) < ta.b) sa = Math.min(sa, ta.f); }); return la * ja[oa] * sa; } };
}),
lig: ia.filter(function (na) { return na.ws.length > 1; }).map(function (na) { return na.ws.map(function (oa) { return { v: ha.indexOf(oa.w), x: oa.s }; }); })
});
}
function I(ha, ia) {
var ja = { ok: true, tipo: "corrida", nome: "Sapata corrida", erros: [], avisos: [], pecas: [], fonte: s }, ka = f(ia.sigAdm, 0), la = f(ia.kv, 0), ma = y(ia), na = f(ia.larguraMin, 0.4), oa = ha.paredes, pa = f(ia.hBase, 0), qa = ha.kW, ra = 3;
if (!ma.ok) { ja.ok = false; ja.erros.push(ma.motivo); return ja; }
var sa = 1, ta = v(oa), ua, va, wa, xa, ya = R(oa), za = E(ta), Aa, Ba, Ca = oa.map(function (Ja) { return B(Ja, ka, qa); });
for (ua = 0; ua < 12; ua++) {
va = oa.map(function (Ja, Ka) { return k(Math.max(na, Ja.t + 0.1, Ca[Ka].req * sa), 0.05); });
var Da = oa.reduce(function (Ja, Ka) { return Ja + Ka.trechos.reduce(function (La, Ma) { return La + Ma.G + Ma.Q; }, 0); }, 0); wa = L(oa, va); xa = Da * n / wa.area;
if (xa <= ka * 1.0001) break; sa *= Math.max(1.03, xa / ka);
}
function Ea(Ja) { var Ka = va[Ja], La = oa[Ja].t; return k(Math.max(0.2, (Ka - La) / 3, (Ka - La) / 4 + (f(ia.cob, 4) + 1) / 100), 0.05); }
Aa = oa.map(function (Ja, Ka) { return pa || Ea(Ka); });
function Fa() {
var Ja = H(oa, ya, va, Aa, la, ma), Ka = { ok: true, solto: 0, por: oa.map(function () { return { p: 0, pw: 0, lista: [], solto: 0 }; }) };
za.forEach(function (La) {
if (!Ka.ok) return; var Ma = Ja.resolver(oa.map(function (Na) { return G(Na, La); })); if (!Ma.ok) { Ka.ok = false; Ka.motivo = Ma.motivo; return; }
if (La.c >= 0) Ka.solto = Math.max(Ka.solto, Ma.solto);
Ma.vigas.forEach(function (Na, Oa) { var Pa = Ka.por[Oa], Qa = la * Na.wmax * n; if (La.c < 0) Pa.p = Qa; else { Pa.pw = Math.max(Pa.pw, Qa); Pa.solto = Math.max(Pa.solto, Na.solto / oa[Oa].L); } Pa.lista.push({ combo: La, r: Na }); });
});
return Ka;
}
var Ga = [];
for (ua = 0; ua < 40; ua++) {
Ba = Fa(); if (!Ba.ok) break; var Ha = false; Ga = [];
oa.forEach(function (Ja, Ka) {
var La = Ba.por[Ka], Ma = Math.max(La.p / ka, La.pw / (qa * ka)), Na, Oa, Pa = va[Ka], Qa = Aa[Ka];
if (Ma > 1.0001 && Pa < ra - 1e-9) { va[Ka] = Math.min(ra, k(Math.max(Pa + 0.05, Pa * Math.min(1.5, 1 + (Ma - 1) * 0.7)), 0.05)); if (!pa) Aa[Ka] = Math.max(Aa[Ka], Ea(Ka)); Ha = true; return; }
var Ra = Math.max(Ca[Ka].n, La.p * Pa / n, La.pw * Pa / n); Na = C(Ra, Pa, Ja.t, Qa, ia, ma); Oa = J(La.lista, Pa, Qa, ia, ma, Math.max(Na.As / 5, 0.9) * Pa); Ga[Ka] = { s: Na, b: Oa, N: Ra };
if (!(Na.ok && Oa.ok) && !pa && Qa < 1.5) { Aa[Ka] = i(Qa + 0.05); Ha = true; }
});
if (!Ha) break;
}
if (!Ba.ok) { ja.ok = false; ja.erros.push("Com as sapatas trabalhando juntas, " + Ba.motivo + ". Use radier, ou aumente as paredes que seguram o vento."); return ja; }
wa = L(oa, va); xa = Da * n / wa.area;
ja.area = h(wa.area); ja.areaEdificio = h(wa.casca); ja.tensaoMedia = h(xa); ja.ocupacao = wa.casca ? wa.area / wa.casca : 0; ja.solto = i(Ba.solto);
oa.forEach(function (Ja, Ka) {
var La = va[Ka], Ma = Aa[Ka], Na = Ba.por[Ka], Oa = Ga[Ka]; if (!Oa) { var Pa = Math.max(Ca[Ka].n, Na.p * La / n, Na.pw * La / n), Qa = C(Pa, La, Ja.t, Ma, ia, ma); Oa = { s: Qa, N: Pa, b: J(Na.lista, La, Ma, ia, ma, Math.max(Qa.As / 5, 0.9) * La) }; }
var Ra = Oa.s, Sa = Oa.b, Ta = { id: Ja.id, nome: Ja.nome, tipo: "corrida", t: Ja.t, L: Ja.L, A: La, h: Ma, d: Ra.d, N: h(Math.max(Ca[Ka].n, Na.p * La / n)), Nvento: h(Na.pw * La / n), Nsec: h(Oa.N), tensao: h(Math.max(Ca[Ka].n * n / La, Na.p)), tensaoVento: Ca[Ka].comVento ? h(Na.pw) : null, principal: z(Ra.As, Ma * 100), sec: Ra, longo: Sa, wmax: Sa.w, solto: i(Na.solto) };
Ta.a = u(Ja, 0); Ta.b = u(Ja, Ja.L);
Ta.uso = Math.max(Ta.tensao / ka, Ta.tensaoVento != null ? Ta.tensaoVento / (qa * ka) : 0);
if (Ta.uso > 1.0005) ja.erros.push("Parede " + Ja.nome + ": mesmo com sapata de " + j(La, 2) + " m a pressão no solo passa do admissível (" + j(Math.max(Ta.tensao, Ta.tensaoVento || 0), 0) + " kPa). Use radier ou estacas.");
if (!Ra.ok) ja.erros.push("Parede " + Ja.nome + ": com " + j(Ma, 2) + " m de altura a sapata de " + j(La, 2) + " m " + (!Ra.rigida || !Ra.bielaOk ? "não é rígida; use pelo menos " + j(k(Math.max((La - Ja.t) / 3, (La - Ja.t) / 4 + 0.05), 0.05), 2) + " m." : "esmaga a biela de concreto; aumente a altura."));
if (!Sa.ok) ja.erros.push("Parede " + Ja.nome + ": " + Sa.motivo);
if (!Ta.principal.ok) ja.erros.push("Parede " + Ja.nome + ": " + Ta.principal.motivo);
ja.pecas.push(Ta);
});
if (Ba.solto > 1 / 3) ja.erros.push("Com vento, " + Math.round(Ba.solto * 100) + "% das sapatas levantam do solo; a NBR 6122 (7.6.2) pede pelo menos 2/3 comprimidos. Use radier, ou aumente as paredes que seguram o vento.");
if (ja.ocupacao > 0.6) ja.avisos.push("As sapatas ocupam " + Math.round(ja.ocupacao * 100) + "% da área da casa: compare com o radier.");
if (sa > 1.001) ja.avisos.push("As sapatas foram alargadas em " + Math.round((sa - 1) * 100) + "% porque nos cantos e encontros elas dividem o mesmo solo.");
var Ia = ja.pecas.filter(function (Ja) { return Ja.solto > 1 / 3; });
if (Ia.length) ja.avisos.push("Com vento, mais de 1/3 da sapata de " + Ia.map(function (Ja) { return Ja.nome; }).join(", ") + " perde o contato com o solo. O conjunto das sapatas segura e o ferro corrido já conta com isso: não interromper esse ferro nos cantos.");
return ja;
}
function J(ha, ia, ja, ka, la, ma) {
var na = { ok: true, Mi: 0, Ms: 0, V: 0, w: 0, wmin: 1e9, combo: "" }, oa = ja * 100, pa = oa - f(ka.cob, 4) - 1.5, qa = ia * 100;
ha.forEach(function (wa) { if (!wa.r.ok) { na.ok = false; na.motivo = wa.r.motivo; return; } if (wa.r.Mmax > na.Mi) na.Mi = wa.r.Mmax; if (-wa.r.Mmin > na.Ms) { na.Ms = -wa.r.Mmin; na.combo = wa.combo.nome; } na.V = Math.max(na.V, wa.r.Vmax); if (wa.combo.c < 0) { na.w = wa.r.wmax; na.wmin = wa.r.wmin; } if (wa.r.wmin < 0) na.levanta = wa.combo.nome; });
if (!na.ok) return na;
var ra = A(qa, oa, pa, p * na.Mi * 100, la), sa = A(qa, oa, pa, p * na.Ms * 100, la); if (!ra.ok || !sa.ok) { na.ok = false; na.motivo = "a sapata precisa de mais altura para vencer os vãos das portas."; return na; }
var ta = c().asMin({ bw: qa, h: oa, d: pa, dl: 5 }, la, { mesaComprimida: false }).As;
function ua(wa) { return wa > 0.05 ? Math.max(wa, Math.min(ta, wa * 2)) : 0; }
na.AsInf = Math.max(ua(ra.As), ma);
na.AsSup = Math.max(ua(sa.As), 2 * m(8)); na.sup = K(na.AsSup, qa, ka); na.inf = K(na.AsInf, qa, ka);
var va = d().cortante(na.V / ia, p, 1, na.AsInf / ia, pa, la, {}); na.cortante = h(va.razao); if (!va.ok) { na.ok = false; na.motivo = "a sapata precisa de mais altura para o cortante ao lado das portas."; }
return na;
}
function K(ha, ia, ja) {
var ka = ia - 2 * f(ja && ja.cob, 4), la = Math.max(2, Math.ceil(ka / 25 - 1e-6)), ma = null;
[8, 10, 12.5, 16].forEach(function (na) { var oa = Math.max(la, Math.ceil(ha / m(na) - 1e-9)); if ((oa - 1) * 7 > ka && oa > 2) return; var pa = oa * m(na); if (!ma || pa < ma.As - 1e-9) ma = { n: oa, phi: na, As: pa }; });
if (!ma) return { ok: false, texto: "não cabe" }; ma.ok = true; ma.texto = ma.n + " Ø " + j(ma.phi, ma.phi % 1 ? 1 : 0); return ma;
}
function L(ha, ia) {
var ja = x(ha), ka = Math.max.apply(null, ia) / 2, la = ja.x0 - ka, ma = ja.z0 - ka, na = ja.x1 + ka - la, oa = ja.z1 + ka - ma, pa = Math.max(0.05, Math.sqrt(na * oa / 60000)), qa = Math.ceil(na / pa), ra = Math.ceil(oa / pa), sa = new Uint8Array(qa * ra), ta, ua, va = 0;
ha.forEach(function (ya, za) { var Aa = ia[za] / 2, Ba = u(ya, 0), Ca = u(ya, ya.L), Da = Math.min(Ba[0], Ca[0]) - Aa, Ea = Math.max(Ba[0], Ca[0]) + Aa, Fa = Math.min(Ba[1], Ca[1]) - Aa, Ga = Math.max(Ba[1], Ca[1]) + Aa;
for (ta = Math.max(0, Math.floor((Da - la) / pa)); ta < Math.min(qa, Math.ceil((Ea - la) / pa)); ta++) for (ua = Math.max(0, Math.floor((Fa - ma) / pa)); ua < Math.min(ra, Math.ceil((Ga - ma) / pa)); ua++) {
var Ha = la + (ta + 0.5) * pa - Ba[0], Ia = ma + (ua + 0.5) * pa - Ba[1], Ja = Ha * ya.dir[0] + Ia * ya.dir[1], Ka = Math.abs(-Ha * ya.dir[1] + Ia * ya.dir[0]); if (Ka <= Aa && Ja >= -ya.t / 2 && Ja <= ya.L + ya.t / 2) sa[ta * ra + ua] = 1; } });
for (ta = 0; ta < sa.length; ta++) va += sa[ta];
var wa = M(sa, qa, ra), xa = 0; for (ta = 0; ta < wa.length; ta++) if (!wa[ta]) xa++;
return { area: va * pa * pa, casca: xa * pa * pa };
}
function M(ha, ia, ja) {
var ka = new Uint8Array(ia * ja), la = [], ma, na; function oa(qa, ra) { var sa = qa * ja + ra; if (qa >= 0 && ra >= 0 && qa < ia && ra < ja && !ha[sa] && !ka[sa]) { ka[sa] = 1; la.push(sa); } }
for (ma = 0; ma < ia; ma++) { oa(ma, 0); oa(ma, ja - 1); } for (na = 0; na < ja; na++) { oa(0, na); oa(ia - 1, na); }
while (la.length) { var pa = la.pop(); ma = pa / ja | 0; na = pa % ja; oa(ma + 1, na); oa(ma - 1, na); oa(ma, na + 1); oa(ma, na - 1); }
return ka;
}
function N(ha, ia, ja) {
var ka = ha.paredes, la = x(ka), ma = Math.max.apply(null, ka.map(function (Oa) { return Oa.t; })) / 2 + ia, na = la.x0 - ma, oa = la.z0 - ma, pa = la.x1 + ma - na, qa = la.z1 + ma - oa, ra, sa, ta, ua, va;
function wa(Oa, Pa, Qa, Ra) {
var Sa = [], Ta = [], Ua = [0, Qa], Va = []; ka.forEach(function (Wa) { [0, Wa.L].forEach(function (Xa) { var Ya = u(Wa, Xa)[Oa] - Pa; Sa.push(Ya); Ta.push(Ya - Wa.t / 2 - ia, Ya + Wa.t / 2 + ia); }); });
Sa.concat(Ta).forEach(function (Wa) { if (Wa > 0.045 && Wa < Qa - 0.045 && !Ua.some(function (Xa) { return Math.abs(Xa - Wa) < 0.045; })) Ua.push(Wa); }); Ua.sort(function (Wa, Xa) { return Wa - Xa; });
Ua.forEach(function (Wa, Xa) { if (!Xa) { Va.push(Wa); return; } var Ya = Ua[Xa - 1], Za = Math.max(1, Math.ceil((Wa - Ya) / Ra - 1e-6)); for (var _a = 1; _a <= Za; _a++) Va.push(Ya + (Wa - Ya) * _a / Za); }); return Va;
}
for (ta = 0.25; ta < 3; ta *= 1.12) { ua = wa(0, na, pa, ta); va = wa(1, oa, qa, ta); if (ua.length * va.length <= ja) break; }
var xa = ua.length - 1, ya = va.length - 1;
var za = 4, Aa = xa * za, Ba = ya * za, Ca = new Uint8Array(Aa * Ba);
function Da(Oa, Pa) { var Qa = Pa / za | 0; return Oa[Qa] + (Oa[Qa + 1] - Oa[Qa]) * (Pa % za + 0.5) / za; }
for (ra = 0; ra < Aa; ra++) for (sa = 0; sa < Ba; sa++) {
var Ea = na + Da(ua, ra), Fa = oa + Da(va, sa), Ga = false;
ka.some(function (Oa) { var Pa = Ea - Oa.o[0], Qa = Fa - Oa.o[1], Ra = Pa * Oa.dir[0] + Qa * Oa.dir[1], Sa = Math.abs(-Pa * Oa.dir[1] + Qa * Oa.dir[0]), Ta = Oa.t / 2 + ia; return (Ga = Sa <= Ta + 1e-6 && Ra >= -Ta - 1e-6 && Ra <= Oa.L + Ta + 1e-6); });
if (Ga) Ca[ra * Ba + sa] = 1;
}
var Ha = M(Ca, Aa, Ba), Ia = new Uint8Array(xa * ya);
for (ra = 0; ra < xa; ra++) for (sa = 0; sa < ya; sa++) { var Ja = 0; for (var Ka = 0; Ka < za; Ka++) for (var La = 0; La < za; La++) if (!Ha[(ra * za + Ka) * Ba + sa * za + La]) Ja++; Ia[ra * ya + sa] = Ja >= za * za / 2 ? 1 : 0; }
function Ma(Oa, Pa) { return !!Ia[Oa * ya + Pa]; }
function Na(Oa, Pa) { Oa -= na; Pa -= oa; if (Oa < 0 || Pa < 0 || Oa > pa || Pa > qa) return false; var Qa = 0, Ra = 0; while (Qa < xa - 1 && Oa > ua[Qa + 1]) Qa++; while (Ra < ya - 1 && Pa > va[Ra + 1]) Ra++; return Ma(Qa, Ra); }
return { x0: na, z0: oa, nx: xa, nz: ya, xs: ua, zs: va, passo: ta, ativa: Ma, tem: Na };
}
function O(ha, ia, ja, ka) {
var la = { ok: true, tipo: "radier", nome: "Radier", erros: [], avisos: [], pecas: [], fonte: s }, ma = f(ia.sigAdm, 0), na = f(ia.kv, 0), oa = y(ia), pa = e(), qa = v(ha.paredes), ra = ha.kW, sa = N(ha, f(ia.borda, 0.3), qa ? 1700 : 4000), ta = qa ? N(ha, f(ia.borda, 0.3), 700) : sa, ua = f(ia.hBase, 0) || Math.max(0.12, ka || 0), va, wa;
if (!oa.ok) { la.ok = false; la.erros.push(oa.motivo); return la; }
var xa = {}, ya = 0.02, za = null;
for (va = 0; va < 40; va++) {
wa = Aa(ua, ta, za); if (f(ia.hBase, 0) || wa.semSaida) break;
if (wa.ok) { if (za) { za = null; if (ya > 0.03) { ua = i(ua - 0.02); ya = 0.02; } continue; } break; }
za = qa && wa.quais ? wa : null; ya = qa && ya > 0.03 || (qa && wa.cort && wa.cort.uso > 1.2 && !va) ? (wa.cort && wa.cort.uso > 1.2 ? 0.04 : 0.02) : 0.02; ua = i(ua + ya); if (ua > 0.6) break;
}
if (qa && wa.pl && !ja) for (; va < 26; va++) { wa = Aa(ua, sa, wa); if (wa.ok || f(ia.hBase, 0) || wa.semSaida || !wa.quais) break; ua = i(ua + 0.02); }
function Aa(Ba, Ca, Da) {
var Ea = { ok: true, motivos: [] }, Fa = pa.placa({ xs: Ca.xs, zs: Ca.zs, ativa: Ca.ativa, E: oa.Ecs * 1e4, nu: 0.2, h: Ba, kv: na }), Ga = 0;
function Ha(Wa, Xa, Ya, Za) {
var _a = Fa.novaCarga(); Fa.nos.forEach(function ($a, ab) { _a[ab] = (Za * (r * Ba) + Xa * f(ia.cargaPiso, 2.5)) * $a.area; });
ha.paredes.forEach(function ($a) { $a.trechos.forEach(function (ab) {
var bb = ab.s1 - ab.s0, cb = Math.max(4, Math.ceil(bb / 0.1)), db = bb / cb, eb = w(ab, D(ab, Wa, Xa), Ya < 0 ? 0 : f(g(ab.M)[Ya], 0) * F(cb));
for (var fb = 0; fb < cb; fb++) { var gb = (fb + 0.5) / cb, hb = (eb[0] + (eb[1] - eb[0]) * gb) * db, ib = u($a, ab.s0 + bb * gb); if (!Fa.carga(_a, ib[0] - Ca.x0, ib[1] - Ca.z0, hb)) Ga += hb; }
}); });
g(ha.vedacao).forEach(function ($a) { var ab = Math.sqrt(Math.pow($a.b.x - $a.a.x, 2) + Math.pow($a.b.z - $a.a.z, 2)), bb = Math.max(2, Math.ceil(ab / 0.1)); for (var cb = 0; cb < bb; cb++) { var db = (cb + 0.5) / bb, eb = $a.a.x + ($a.b.x - $a.a.x) * db, fb = $a.a.z + ($a.b.z - $a.a.z) * db; if (Ca.tem(eb, fb)) Fa.carga(_a, eb - Ca.x0, fb - Ca.z0, $a.g * ab / bb); else Ea.vedFora = true; } });
return _a;
}
var Ia = Fa.nos.length, Ja = { ix: new Float64Array(Ia), iz: new Float64Array(Ia), sx: new Float64Array(Ia), sz: new Float64Array(Ia) }, Ka = [{ g: 1, q: 1, c: -1 }], La, Ma = null;
for (La = 0; La < qa; La++) Ka.push({ g: 1, q: 1, c: La }, { g: 1, q: 0, c: La });
Ea.pmax = 0; Ea.pventoMax = 0; Ea.solto = 0; Ea.quais = Da && Da.quais || null; var Na = {}, Oa = {}; function Pa(Wa, Xa, Ya) { if (!(Xa <= Oa[Wa])) { Oa[Wa] = Xa; Na[Wa] = Ya; } }
Ka.forEach(function (Wa, Xa) {
if (Ea.quais && Xa && Ea.quais.indexOf(Xa) < 0) return;
var Ya = Fa.resolver(Ha(Wa.g, Wa.q, Wa.c, 1), Ca === ta ? xa[Xa] : null); if (Ca === ta) xa[Xa] = Ya.solto; if (!Ya.ok) { Ea.ok = false; Ea.semSaida = true; Ea.motivos.push(Ya.motivo); return; }
var Za = Math.max.apply(null, Ya.p); if (Wa.c < 0) { Ea.pmax = Za; Ma = Ya; } else { Ea.pventoMax = Math.max(Ea.pventoMax, Za); Ea.solto = Math.max(Ea.solto, Ya.soltos / Ia); }
for (var _a = 0; _a < Ia; _a++) { var $a = Math.abs(Ya.Mxz[_a]); Ja.ix[_a] = Math.max(Ja.ix[_a], Ya.Mx[_a] + $a); Ja.iz[_a] = Math.max(Ja.iz[_a], Ya.Mz[_a] + $a); Ja.sx[_a] = Math.max(Ja.sx[_a], $a - Ya.Mx[_a]); Ja.sz[_a] = Math.max(Ja.sz[_a], $a - Ya.Mz[_a]); if (!Ea.quais) { Pa("ix", Ya.Mx[_a] + $a, Xa); Pa("iz", Ya.Mz[_a] + $a, Xa); Pa("sx", $a - Ya.Mx[_a], Xa); Pa("sz", $a - Ya.Mz[_a], Xa); } }
if (!Ea.quais && Xa) { Pa("p", Za, Xa); Pa("solto", Ya.soltos, Xa); }
});
if (!Ea.ok) return Ea;
if (!Ea.quais) { Ea.quais = [0]; Object.keys(Na).forEach(function (Wa) { if (Ea.quais.indexOf(Na[Wa]) < 0) Ea.quais.push(Na[Wa]); }); }
Ea.pl = Fa; Ea.serv = Ma; Ea.env = Ja; Ea.wmax = Math.max.apply(null, Ma.w); Ea.wmin = Math.min.apply(null, Ma.w); Ea.carga = Ma.reacao;
if (Ga > 0.01 * Ma.reacao) { Ea.ok = false; Ea.semSaida = true; Ea.motivos.push("Parte das paredes ficou fora do radier (" + j(Ga, 1) + " kN)."); }
if (Ea.pmax > ma * 1.0001) { Ea.ok = false; Ea.motivos.push("A pressão no solo chega a " + j(Ea.pmax, 0) + " kPa e o admissível é " + j(ma, 0) + "."); }
if (Ea.pventoMax > ra * ma * 1.0001) { Ea.ok = false; Ea.motivos.push("Com vento a pressão chega a " + j(Ea.pventoMax, 0) + " kPa; o limite é " + j(ra * ma, 0) + "."); }
var Qa = Ba * 100, Ra = f(ia.cob, 4), Sa = Qa - Ra - 1; Ea.d = Sa / 100; Ea.ferro = {};
[["ix", "Embaixo, na horizontal da planta"], ["iz", "Embaixo, na vertical da planta"], ["sx", "Em cima, na horizontal da planta"], ["sz", "Em cima, na vertical da planta"]].forEach(function (Wa) {
var Xa = Math.max.apply(null, Ja[Wa[0]]) * f(ia.majora, 1), Ya = A(100, Qa, Sa - (Wa[0].charAt(1) === "z" ? 1 : 0), p * Xa * 100, oa), Za = c().asMin({ bw: 100, h: Qa, d: 0.8 * Qa, dl: 4 }, oa, { mesaComprimida: false }).As, _a;
if (!Ya.ok) { Ea.ok = false; Ea.motivos.push("Falta altura para o momento de " + j(Xa, 1) + " kN·m/m."); return; }
_a = z(Math.max(Ya.As, Za), Qa); _a.M = h(Xa); _a.AsCalc = h(Ya.As); _a.AsMin = h(Za); _a.nome = Wa[1]; Ea.ferro[Wa[0]] = _a; if (!_a.ok) { Ea.ok = false; Ea.motivos.push(_a.motivo); }
});
var Ta = 0, Ua = ""; ha.paredes.forEach(function (Wa) { var Xa = B(Wa, ma, ra), Ya = f(ia.borda, 0.3), Za = Ea.serv.reacao / Fa.nos.reduce(function (ab, bb) { return ab + bb.area; }, 0); var _a = P(Ca, Wa, Ya), $a = _a ? Xa.nVento - Za * (Math.min(Ya, Sa / 100) + Wa.t + Sa / 100) : (Xa.nVento - Za * (Wa.t + 2 * Sa / 100)) / 2; if ($a > Ta) { Ta = $a; Ua = Wa.nome; } });
var Va = d().cortante(Ta, p, 1, Ea.ferro.ix && Ea.ferro.ix.ok ? Math.min(Ea.ferro.ix.As, Ea.ferro.iz && Ea.ferro.iz.ok ? Ea.ferro.iz.As : 1e9) : 1.5, Sa, oa, {}); Ea.cort = { V: h(Ta), uso: h(Va.razao), parede: Ua }; if (!Va.ok) { Ea.ok = false; Ea.motivos.push("Falta altura para o cortante ao lado da parede " + Ua + "."); }
return Ea;
}
if (ja) return { h: ua, pecas: [] };
la.h = ua; la.malha = sa; if (!wa.pl) { la.ok = false; la.erros = wa.motivos; return la; }
la.area = h(wa.pl.nos.reduce(function (Ba, Ca) { return Ba + Ca.area; }, 0)); la.contorno = Q(sa); la.d = wa.d;
la.ferro = wa.ferro; la.pressao = h(wa.pmax); la.pressaoVento = qa ? h(wa.pventoMax) : null; la.wmax = wa.wmax; la.wmin = wa.wmin; la.cortante = wa.cort; la.carga = h(wa.carga); la.uso = Math.max(wa.pmax / ma, wa.pventoMax / (ra * ma));
la.campo = { x0: sa.x0, z0: sa.z0, nos: wa.pl.nos, con: wa.pl.con, w: wa.serv.w, p: wa.serv.p, Mx: wa.serv.Mx, Mz: wa.serv.Mz, ix: wa.env.ix, iz: wa.env.iz, sx: wa.env.sx, sz: wa.env.sz };
la.ok = wa.ok; if (!wa.ok) la.erros = wa.motivos;
if (wa.vedFora) la.avisos.push("Há parede de vedação no térreo fora do radier: ela precisa de fundação própria.");
if (wa.solto > 0.02) la.avisos.push("Com vento, " + Math.round(wa.solto * 100) + "% do radier perde o contato com o solo; o cálculo já conta só com a parte apoiada" + (wa.solto > 1 / 3 ? ", mas a NBR 6122 (7.6.2) pede pelo menos 2/3 comprimidos." : "."));
if (wa.solto > 1 / 3) { la.ok = false; la.erros.push("Com vento, mais de 1/3 do radier levanta do solo."); }
if ((wa.wmax - wa.wmin) > 0.01) la.avisos.push("O recalque varia " + j((wa.wmax - wa.wmin) * 1000, 0) + " mm de um ponto a outro do radier: conferir a fissuração das paredes.");
return la;
}
function P(ha, ia, ja) { var ka = ia.t / 2 + ja + 0.15; return [0.1, 0.3, 0.5, 0.7, 0.9].some(function (la) { var ma = u(ia, ia.L * la); return !ha.tem(ma[0] - ia.dir[1] * ka, ma[1] + ia.dir[0] * ka) || !ha.tem(ma[0] + ia.dir[1] * ka, ma[1] - ia.dir[0] * ka); }); }
function Q(ha) {
var ia = {}, ja, ka, la = null; function ma(ua, va) { return ua >= 0 && va >= 0 && ua < ha.nx && va < ha.nz && ha.ativa(ua, va); }
function na(ua, va) { ia[ua.join()] = (ia[ua.join()] || []).concat([va]); if (!la || ua[0] < la[0] || (ua[0] === la[0] && ua[1] < la[1])) la = ua; }
for (ja = 0; ja < ha.nx; ja++) for (ka = 0; ka < ha.nz; ka++) if (ma(ja, ka)) { if (!ma(ja, ka - 1)) na([ja, ka], [ja + 1, ka]); if (!ma(ja + 1, ka)) na([ja + 1, ka], [ja + 1, ka + 1]); if (!ma(ja, ka + 1)) na([ja + 1, ka + 1], [ja, ka + 1]); if (!ma(ja - 1, ka)) na([ja, ka + 1], [ja, ka]); }
if (!la) return []; var oa = [la], pa = la, qa = 0, ra = null;
do { var sa = ia[pa.join()], ta = sa[0]; if (sa.length > 1 && ra) { ta = sa.filter(function (ua) { return (ua[0] - pa[0]) * ra[1] - (ua[1] - pa[1]) * ra[0] < 0; })[0] || sa[0]; } ra = [ta[0] - pa[0], ta[1] - pa[1]]; pa = ta; oa.push(pa); } while (pa.join() !== la.join() && qa++ < 20000);
oa.pop(); oa = oa.filter(function (ua, va) { var wa = oa[(va + oa.length - 1) % oa.length], xa = oa[(va + 1) % oa.length]; return (ua[0] - wa[0]) * (xa[1] - ua[1]) !== (ua[1] - wa[1]) * (xa[0] - ua[0]); });
return oa.map(function (ua) { return [i(ha.x0 + ha.xs[ua[0]]), i(ha.z0 + ha.zs[ua[1]])]; });
}
function R(ha) {
var ia = [];
function ja(la) { var ma = ia.filter(function (na) { return Math.abs(na.p[0] - la[0]) < 0.3 && Math.abs(na.p[1] - la[1]) < 0.3; })[0]; if (ma) ma.desv = Math.max(ma.desv || 0, Math.abs(ma.p[0] - la[0]), Math.abs(ma.p[1] - la[1])); if (!ma) { ma = { p: [i(la[0]), i(la[1])], ws: [] }; ia.push(ma); } return ma; }
function ka(la, ma, na) { if (!la.ws.some(function (oa) { return oa.w === ma; })) la.ws.push({ w: ma, s: Math.min(ma.L, Math.max(0, na)) }); }
ha.forEach(function (la, ma) { ha.forEach(function (na, oa) { if (oa <= ma) return; var pa = la.dir[0] * na.dir[1] - la.dir[1] * na.dir[0], qa = na.o[0] - la.o[0], ra = na.o[1] - la.o[1]; if (Math.abs(pa) < 0.02) return;
var sa = (qa * na.dir[1] - ra * na.dir[0]) / pa, ta = (qa * la.dir[1] - ra * la.dir[0]) / pa, ua = na.t / 2 + 0.12, va = la.t / 2 + 0.12; if (sa < -ua || sa > la.L + ua || ta < -va || ta > na.L + va) return; var wa = ja(u(la, sa)); ka(wa, la, sa); ka(wa, na, ta); }); });
ha.forEach(function (la) { [0, la.L].forEach(function (ma) { if (ia.some(function (na) { return na.ws.some(function (oa) { return oa.w === la && Math.abs(oa.s - ma) < 0.35; }); })) return; ka(ja(u(la, ma)), la, ma); }); });
ia.forEach(function (la) { la.fixo = true; });
return ia;
}
function S(ha, ia) {
var ja = { ok: true, tipo: "baldrame", nome: "Viga baldrame com blocos sobre estacas", erros: [], avisos: [], pecas: [], blocos: [], fonte: s }, ka = y(ia), la = ha.paredes, ma = v(la), na = ia.estaca || {}, oa = f(na.d, 0.3), pa = f(na.carga, 0), qa = f(na.cargaMax, 1e9), ra = ha.kW, sa = ia._hs || {}, ta = f(ia.vigaB, 0) || k(Math.max.apply(null, la.map(function (Ka) { return Math.max(Ka.t, 0.15); })), 0.05), ua = e(), va = f(ia.cob, 4);
if (!ka.ok) { ja.ok = false; ja.erros.push(ka.motivo); return ja; }
var wa = Math.max(pa, Math.min(ra * pa, qa));
if (!(pa > 0)) { ja.ok = false; ja.erros.push("Informe a carga admissível da estaca, ou escolha um furo de sondagem."); return ja; }
var xa = R(la), ya = f(ia.vaoMax, 3), za = Math.max(3 * oa, 0.6), Aa, Ba, Ca = [];
la.forEach(function (Ka) { var La = xa.map(function (Na) { var Oa = Na.ws.filter(function (Pa) { return Pa.w === Ka; })[0]; return Oa ? { s: Oa.s, n: Na } : null; }).filter(Boolean).sort(function (Na, Oa) { return Na.s - Oa.s; }); Ka._nos = La; for (var Ma = 1; Ma < La.length; Ma++) if (La[Ma].s - La[Ma - 1].s > 0.4) Ca.push({ w: Ka, a: La[Ma - 1], b: La[Ma], n: Math.max(0, Math.ceil((La[Ma].s - La[Ma - 1].s) / ya - 1e-6) - 1) }); });
for (Aa = 0; Aa < 40; Aa++) {
var Da = xa.slice(); Ca.forEach(function (Ka) { Ka.meio = []; for (var La = 1; La <= Ka.n; La++) { var Ma = Ka.a.s + (Ka.b.s - Ka.a.s) * La / (Ka.n + 1), Na = { p: u(Ka.w, Ma).map(i), ws: [{ w: Ka.w, s: Ma }], seg: Ka }; Ka.meio.push(Na); Da.push(Na); } });
Ba = Ga(Da); var Ea = Da.filter(function (Ka) { return Ka.precisa > 2; }), Fa = false;
if (!Ea.length) break;
Ea.forEach(function (Ka) { var La = Ka.seg ? [Ka.seg] : Ca.filter(function (Ma) { return Ma.a.n === Ka || Ma.b.n === Ka; }); La.sort(function (Ma, Na) { return (Na.b.s - Na.a.s) / (Na.n + 1) - (Ma.b.s - Ma.a.s) / (Ma.n + 1); }); La.some(function (Ma) { if ((Ma.b.s - Ma.a.s) / (Ma.n + 2) < Math.max(2 * za, 1)) return false; if (Ma._v === Aa) return true; Ma._v = Aa; Ma.n++; Fa = true; return true; }); });
if (!Fa) break;
}
function Ga(Ka) {
var La = {}, Ma = []; Ka.forEach(function (Na) { Na.R = 0; Na.Rw = []; Na.Rmin = []; for (var Oa = 0; Oa < ma; Oa++) { Na.Rw.push(0); Na.Rmin.push(0); } });
la.forEach(function (Na) {
var Oa = []; Ka.forEach(function (ab) { ab.ws.forEach(function (bb) { if (bb.w === Na) Oa.push({ x: bb.s, k: q, n: ab }); }); }); Oa.sort(function (ab, bb) { return ab.x - bb.x; });
var Pa = 0; for (var Qa = 1; Qa < Oa.length; Qa++) Pa = Math.max(Pa, Oa[Qa].x - Oa[Qa - 1].x);
var Ra = f(ia.vigaB, 0) || k(Math.max(Na.t, 0.15), 0.05), Sa = f(ia.vigaH, 0) || Math.max(0.3, k(Pa / 10, 0.05), sa[Na.id] || 0), Ta = ka.Ecs * 1e4 * Ra * Sa * Sa * Sa / 12, Ua = r * Ra * Sa;
function Va(ab, bb, cb) { var db = G(Na, { g: ab, q: bb, c: cb }); db.push({ x0: 0, x1: Na.L, q: Ua });
if (Oa.length === 1) { var eb = 0, fb = 0, gb = 0; db.forEach(function (hb) { var ib = hb.q * (hb.x1 - hb.x0), jb = (hb.x0 + hb.x1) / 2 - Oa[0].x; eb += ib; fb += Math.abs(ib * jb); gb += Math.abs(ib); }); return { ok: true, Mmax: 0, Mmin: -fb, Vmax: gb, wmax: 0, reacoes: [{ x: Oa[0].x, R: eb }] }; }
return ua.viga({ L: Na.L, EI: Ta, n: 80, q: db, apoios: Oa }); }
var Wa = { w: Na, b: Ra, h: Sa, vao: Pa, Mi: 0, Ms: 0, V: 0, fl: 0, aps: Oa, casos: [] }, Xa = Va(1, 1, -1); if (!Xa.ok) { Wa.erro = Xa.motivo; Ma.push(Wa); return; }
function Ya(ab, bb) { Wa.Mi = Math.max(Wa.Mi, ab.Mmax); Wa.Ms = Math.max(Wa.Ms, -ab.Mmin); Wa.V = Math.max(Wa.V, ab.Vmax); if (bb) { Wa.fl = ab.wmax; Wa.MiS = ab.Mmax; } }
Ya(Xa, true); Xa.reacoes.forEach(function (ab, bb) { Oa[bb].n.R += ab.R; });
for (var Za = 0; Za < ma; Za++) { var _a = Va(1, 1, Za), $a = Va(1, 0, Za); Ya(_a); Ya($a); _a.reacoes.forEach(function (ab, bb) { Oa[bb].n.Rw[Za] += ab.R; }); $a.reacoes.forEach(function (ab, bb) { Oa[bb].n.Rmin[Za] += ab.R; }); }
Ma.push(Wa);
});
Ka.forEach(function (Na) { var Oa = Math.max.apply(null, Na.Rw.concat([0])), Pa = 1; for (; Pa < 9; Pa++) { var Qa = V(Pa, oa, na, ta), Ra = r * Qa.A * Qa.B * Qa.h; if ((Na.R + Ra) / Pa <= pa * 1.0001 && (Oa + Ra) / Pa <= wa * 1.0001) break; } Na.precisa = Pa; Na.RwMax = Oa; Na.Rmenor = Math.min.apply(null, Na.Rmin.concat([Na.R])); });
La.vigas = Ma; La.nos = Ka; return La;
}
Ba.vigas.forEach(function (Ka) {
var La = Ka.w, Ma, Na = Ka.b * 100, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa, Ya; if (Ka.erro) { ja.erros.push("Parede " + La.nome + ": " + Ka.erro); return; }
var Za = Ka.h, _a = 1.3, $a = 6.3; for (Ua = 0; Ua < 30; Ua++) {
Oa = Ka.h * 100; Pa = Oa - va - _a; Qa = A(Na, Oa, Pa, p * Ka.Mi * 100, ka); Ra = A(Na, Oa, Pa, p * Ka.Ms * 100, ka); Sa = c().cisalhamento({ bw: Na, h: Oa, d: Pa }, p * Ka.V, ka, {});
var ab = c().asMin({ bw: Na, h: Oa, d: Pa, dl: 4 }, ka, { mesaComprimida: false }).As; Ya = Qa.ok && Ra.ok && Sa.ok;
if (Ya) { Wa = c().escolherBarras(Math.max(Qa.As, ab), Na, va, $a, 19, { phiMin: 8, phiMax: 20 }); Xa = c().escolherBarras(Math.max(Ra.As, ab), Na, va, $a, 19, { phiMin: 8, phiMax: 20 }); Ta = c().escolherEstribo(Sa.AswS, Na, Sa.smax, { aco: "CA60" }); Ya = Wa.ok && Xa.ok && Ta.ok && Wa.nCamadas < 3;
if (Ya) { var bb = Math.max(Wa.acg, Xa.acg) - va; if (bb > _a + 0.02 || Ta.phi > $a + 0.01) { _a = Math.max(_a, bb); $a = Math.max($a, Ta.phi); Ya = false; continue; } } }
if (Ya && Ka.vao > 0) { Va = c().flecha({ bw: Na, h: Oa, d: Pa, dl: 4 }, Wa.AsEf, Xa.AsEf, Math.max(Ka.MiS, 0.01) * 100, ka, { aElastica: Ka.fl * 100, L: Ka.vao * 100, limite: "alvenaria" }); Ya = Va.ok && Va.razao <= 1.0001; }
if (Ya || f(ia.vigaH, 0)) break; Ka.fl *= Math.pow(Ka.h / (Ka.h + 0.05), 3); Ka.h = i(Ka.h + 0.05); _a = 1.3; $a = 6.3; Ya = false;
}
Ma = { id: La.id, nome: La.nome, tipo: "baldrame", t: La.t, L: La.L, b: Ka.b, h: Ka.h, d: Pa / 100, vao: h(Ka.vao), Mi: h(Ka.Mi), Ms: h(Ka.Ms), V: h(Ka.V), inf: Wa && Wa.ok ? { ok: true, n: Wa.n, phi: Wa.phi, As: Wa.AsEf, texto: Wa.n + " Ø " + j(Wa.phi, Wa.phi % 1 ? 1 : 0) } : null, sup: Xa && Xa.ok ? { ok: true, n: Xa.n, phi: Xa.phi, As: Xa.AsEf, texto: Xa.n + " Ø " + j(Xa.phi, Xa.phi % 1 ? 1 : 0) } : null, estribo: Ta && Ta.ok ? { phi: Ta.phi, s: Ta.s, texto: "Ø " + j(Ta.phi, Ta.phi % 1 ? 1 : 0) + " a cada " + j(Ta.s, Ta.s % 1 ? 1 : 0) + " cm" } : null, flecha: Va && Va.ok ? h(Va.at * 10) : null, flechaLim: Va && Va.ok ? h(Va.limite * 10) : null, a: u(La, 0), b1: u(La, La.L), apoios: Ka.aps.map(function (cb) { return i(cb.x); }) };
Ma.hIni = Za; sa[La.id] = Ka.h; Ma.uso = Va && Va.ok ? Va.razao : (Ya ? 0 : 1); if (!Ya) ja.erros.push("Viga da parede " + La.nome + ": " + j(Ka.b * 100, 0) + " x " + j(Ka.h * 100, 0) + " cm não passa no vão de " + j(Ka.vao, 2) + " m. Diminua a distância entre blocos ou aumente a viga."); ja.pecas.push(Ma);
});
var Ha = Math.max.apply(null, Ba.vigas.map(function (Ka) { return Ka.b; }));
Ba.nos.forEach(function (Ka, La) {
var Ma = Ka.precisa, Na, Oa;
if (Ma > 2) { ja.erros.push("O bloco em " + Ka.ws.map(function (Qa) { return Qa.w.nome; }).join(" e ") + " recebe " + j(Ka.R, 0) + " kN: passa de duas estacas de " + j(pa, 0) + " kN mesmo com os blocos mais próximos. Use estaca de maior carga."); Ma = 2; }
Na = V(Ma, oa, na, Ha); var Pa = Math.max(Ka.R, Ka.RwMax) + r * Na.A * Na.B * Na.h; Oa = W(Ma, Pa, Na, oa, Ha, ka); Oa.n = La + 1; Oa.nome = "B" + (La + 1); Oa.p = Ka.p; Oa.estacas = Ma; Oa.R = h(Ka.R); Oa.Rvento = ma ? h(Ka.RwMax) : null; Oa.porEstaca = h((Ka.R + r * Na.A * Na.B * Na.h) / Ma); Oa.uso = Math.max(Oa.porEstaca / pa, ma ? (Ka.RwMax + r * Na.A * Na.B * Na.h) / Ma / wa : 0); Oa.nMax = h((Math.max(Ka.R, ma ? Ka.RwMax : 0) + r * Na.A * Na.B * Na.h) / Ma); Oa.dir = Ka.ws[0].w.dir; Oa.paredes = Ka.ws.map(function (Qa) { return Qa.w.nome; });
if (Oa.uso > 1.0005 && Ka.precisa <= 2) ja.erros.push("Bloco " + Oa.nome + ": a estaca recebe " + j(Oa.uso * 100, 0) + "% do que pode. Aproxime os blocos ou use estaca de maior carga.");
if (!Oa.ok) ja.erros.push("Bloco " + Oa.nome + ": " + Oa.motivo); if (Oa.esmaga) ja.esmaga = true;
if (Ka.Rmenor < 0) ja.erros.push("Bloco " + Oa.nome + " (" + Oa.paredes.join(" e ") + "): com vento ele é puxado para cima com " + j(-Ka.Rmenor, 0) + " kN. A estaca precisa ser calculada para arrancamento, o que este cálculo não faz.");
ja.blocos.push(Oa);
});
ja.nEstacas = ja.blocos.reduce(function (Ka, La) { return Ka + La.estacas; }, 0); ja.estaca = { d: oa, carga: pa };
ja.estaca.ferro = T(na, oa, Math.max.apply(null, ja.blocos.map(function (Ka) { return Ka.nMax; }).concat([0])));
if (ja.estaca.ferro && !ja.estaca.ferro.ok) ja.erros.push(ja.estaca.ferro.motivo);
if (ja.estaca.ferro && ja.estaca.ferro.passoMax) ja.avisos.push("O passo do estribo da estaca ficou em " + ja.estaca.ferro.passoMax + " cm, o máximo permitido para ela.");
if (ja.estaca.ferro && ja.estaca.ferro.ok && !(f(na.L, 0) > 0) && (ja.estaca.ferro.inteira || String(na.armar) === "inteira")) ja.avisos.push("Informe o comprimento da estaca: sem ele o ferro da estaca inteira não entra no desenho nem na lista.");
if (ja.estaca.ferro && ja.estaca.ferro.curta) ja.avisos.push("A estaca tem menos de " + j(ja.estaca.ferro.Lmin, 1) + " m, o comprimento mínimo do ferro na NBR 6122, Tabela 4: o arranque sai do tamanho dela."); ja.carga = h(Ba.nos.reduce(function (Ka, La) { return Ka + La.R; }, 0)); ja.uso = Math.max.apply(null, ja.blocos.map(function (Ka) { return Ka.uso; }).concat([0]));
var Ia = {}; ja.pecas.forEach(function (Ka) { Ia[j(Ka.b * 100, 0) + " x " + j(Ka.h * 100, 0)] = 1; }); if (Object.keys(Ia).length > 2) ja.avisos.push("As vigas saíram com " + Object.keys(Ia).length + " seções diferentes. Para facilitar a fôrma, fixe a altura da viga.");
var Ja = ja.blocos.filter(function (Ka, La) { return Ba.nos[La].desv > 0.1; }); if (Ja.length) ja.avisos.push("No bloco " + Ja.map(function (Ka) { return Ka.nome; }).join(", ") + " chegam vigas com eixos afastados até 30 cm: conferir a excentricidade no detalhamento do bloco.");
if (ja.blocos.some(function (Ka) { return Ka.estacas === 1; })) ja.avisos.push("Bloco de uma estaca só tem travamento pelas vigas: manter vigas nas duas direções em todo bloco, ou prever estaca com armadura para o desvio de execução (NBR 6122, 8.5.6).");
ja.hs = sa; ja.ok = !ja.erros.length; return ja;
}
function T(ha, ia, ja) {
var ka = String((ha && ha.tipo) || "escavada"); if (ka === "cravada" || !(ia > 0)) return null;
var la = ka === "helice", ma = { ok: true, tipo: la ? "helice" : "escavada", Lmin: la ? 4 : 2, sigLim: la ? 6 : 5, fck: la ? 30 : 25, gc: la ? 2.7 : 3.1, cob: 5, N: h(ja) }, na = b("EstacaGaiola", "./estacagaiola.js"), oa = na.tipo(ha && ha.gaiola), pa = f(ha && ha.passo, 0), qa = Math.PI * ia * ia / 4 * 1e4, ra = f(ha && ha.L, 0);
ma.sig = h(ja / qa * 10); ma.exige = ja / qa * 10 > ma.sigLim + 1e-9; ma.inteira = ma.exige || (String(ha && ha.armar) === "inteira" && ra > 0); if (ma.inteira && oa === "soltas") oa = "aneis"; ma.gaiola = oa; ma.AsMin = h(0.004 * qa); ma.As = 0.004 * qa;
if (ma.exige) { var sa = 0.85 * ma.fck / 10 / ma.gc; ma.As = Math.max(ma.As, (p * ja - sa * qa) / (42 - sa)); }
var ta = null, ua = oa === "hexagonal"; (ua ? [10, 12.5, 16, 20, 25] : [10, 12.5, 16, 20]).forEach(function (wa) {
var xa = Math.max(ma.inteira || ua ? 6 : 4, Math.ceil(ma.As / m(wa) - 1e-9)), ya = na.raioBarra(oa, ia * 100, ma.cob, 6.3, wa); if ((ua && xa > 6) || !(ya > 0) || 2 * ya * Math.sin(Math.PI / xa) < wa / 10 + Math.max(2, wa / 10)) return;
if (!ta || xa * m(wa) < ta.As - 1e-9) ta = { n: xa, phi: wa, As: xa * m(wa), raio: ya };
});
if (!ta || ma.As > 0.04 * qa) { ma.ok = false; ma.motivo = ua && ma.As <= 0.04 * qa ? "A gaiola hexagonal tem 6 barras e elas não bastam na estaca de Ø " + j(ia * 100, 0) + " cm. Use a gaiola em espiral ou de estribos circulares, ou uma estaca de diâmetro maior." : "A estaca de Ø " + j(ia * 100, 0) + " cm recebe " + j(ja, 0) + " kN (" + j(ma.sig, 1) + " MPa) e o ferro necessário não cabe nela. Use estaca de diâmetro maior ou aproxime os blocos."; return ma; }
ma.n = ta.n; ma.phi = ta.phi; ma.AsEf = h(ta.As); ma.raio = ta.raio; ma.As = h(ma.As);
var va = Math.floor(ma.exige ? Math.min(20, ia * 100, 1.2 * ta.phi) : 30); if (oa !== "soltas") { ma.estribo = { phi: 6.3, s: pa > 0 ? Math.max(5, Math.min(va, pa)) : Math.min(va, 20, Math.floor(ia * 100)) }; if (pa > va) ma.passoMax = va; }
ma.L = ma.inteira ? (ra > 0 ? ra : null) : ma.Lmin; if (!ma.inteira && ra > 0 && ra < ma.Lmin) ma.curta = true;
ma.texto = ta.n + " Ø " + j(ta.phi, ta.phi % 1 ? 1 : 0) + (ma.inteira ? " na estaca inteira" : ", arranque de " + j(ma.Lmin, 2) + " m") + (ma.estribo ? ", " + na.NOMES[oa] + " Ø 6,3 " + (oa === "espiral" ? "com passo de " : "a cada ") + j(ma.estribo.s, ma.estribo.s % 1 ? 1 : 0) + " cm" : ""); return ma;
}
function U(ha, ia, ja, ka) { if (!ha || !ha.ok) return 0; var la = b("EstacaGaiola", "./estacagaiola.js"), ma = b("ConcDetalhe", "./concdetalhe.js"), na = ha.inteira ? f(ia, 0) - 0.1 + ja : Math.min(ha.Lmin, ia > 0 ? ia - 0.1 + ja : ha.Lmin), oa = ha.estribo && na > ja ? la.medida(ha.gaiola, ka * 100, ha.cob, ha.estribo.phi, ha.estribo.s, (na - ja) * 100, ma ? ma.ganchoEstribo(ha.estribo.phi, 135) : 8) : null; return 0.785 * (ha.n * m(ha.phi) * Math.max(0, na) + (oa ? m(ha.estribo.phi) * oa.qtd * oa.C / 100 : 0)); }
function V(ha, ia, ja, ka) {
var la = f(ja && ja.folga, 0.1), ma = ha > 1 ? k(Math.max(f(ja && ja.espacamento, 0), 3 * ia), 0.05) : 0, na = k(Math.max(ia + 2 * la, ka + 0.05), 0.05), oa = Math.sqrt(Math.PI) / 2 * ia, pa = Math.max(0.05, oa / 5), qa, ra;
if (ha === 1) { qa = 1.2 * ia; ra = k(Math.max(0.3, qa + 0.05), 0.05); return { A: na, B: na, h: ra, d: ra - 0.05, e: 0 }; }
qa = 0.55 * (ma - ka / 2); ra = k(qa + pa, 0.05); return { A: k(ma + ia + 2 * Math.max(la, 0.15), 0.05), B: na, h: ra, d: ra - pa, e: ma };
}
function W(ha, ia, ja, ka, la, ma) {
var na = p * ia, oa = { ok: true, A: ja.A, B: ja.B, h: ja.h, d: ja.d, e: ja.e, N: h(ia) };
if (ha === 1) { oa.Td = 0.25 * na; oa.As = oa.Td / ma.fyd; var pa = Math.max(3, Math.ceil(oa.As / (2 * m(6.3)) - 1e-9)); oa.ferro = pa + " estribos Ø 6,3 deitados, mais estribos em pé Ø 6,3 nas duas direções"; oa.nEst = pa; return oa; }
var qa = Math.atan(ja.d / (ja.e / 2 - la / 4)), ra = qa * 180 / Math.PI, sa = la * la * 1e4, ta = Math.PI * ka * ka / 4 * 1e4, ua = Math.pow(Math.sin(qa), 2), va = 1.4 * 0.95 * ma.fcd;
oa.angulo = h(ra); oa.sigPilar = na / (sa * ua); oa.sigEstaca = na / (2 * ta * ua); oa.limite = va; oa.As = 1.15 * na * (2 * ja.e - la) / (8 * ja.d * ma.fyd); oa.AsSup = 0.2 * oa.As; oa.AsPele = 0.075 * ja.B * 100;
if (ra < 40 || ra > 57) { oa.ok = false; oa.motivo = "biela a " + j(ra, 0) + " graus, fora de 40 a 55."; } if (oa.sigPilar > va || oa.sigEstaca > va) { oa.ok = false; oa.esmaga = true; oa.motivo = "a biela de concreto esmaga. Aumente o fck ou a largura da viga."; }
var wa = null; [10, 12.5, 16, 20].forEach(function (Aa) { var Ba = Math.max(3, Math.ceil(oa.As / m(Aa) - 1e-9)); if ((Ba - 1) * (Aa / 10 + 3) + Aa / 10 > ka * 100 + 10) return; if (!wa || Ba * m(Aa) < wa.As - 1e-9) wa = { n: Ba, phi: Aa, As: Ba * m(Aa) }; }); if (!wa) { oa.ok = false; oa.motivo = oa.motivo || "o ferro principal não cabe sobre as estacas."; return oa; }
oa.principal = { n: wa.n, phi: wa.phi, As: wa.As, texto: wa.n + " Ø " + j(wa.phi, wa.phi % 1 ? 1 : 0) }; oa.superior = K(oa.AsSup, ja.B * 100, {}); var xa = Math.min(20, ja.d * 100 / 3), ya = [6.3, 8, 10].filter(function (Aa) { return m(Aa) * 100 / oa.AsPele >= 8; })[0] || 10, za = Math.floor(Math.min(xa, m(ya) * 100 / oa.AsPele)); oa.pele = { phi: ya, s: za, texto: "Ø " + j(ya, ya % 1 ? 1 : 0) + " a cada " + za + " cm" };
oa.ferro = oa.principal.texto + " embaixo, " + oa.superior.texto + " em cima, " + oa.pele.texto + " nas laterais e nos estribos"; return oa;
}
function X(ha, ia, ja) {
var ka = false, la = { gama: ha.gama, lajes: ha.lajes, vedacao: ha.vedacao };
la.paredes = ha.paredes.map(function (ma) {
var na = {}, oa, pa = ma.trechos.reduce(function (qa, ra) { return qa + ra.s1 - ra.s0; }, 0); for (oa in ma) na[oa] = ma[oa];
na.trechos = ma.trechos.map(function (qa) {
var ra = [], sa = Math.max(g(qa.Mw).length, g(qa.Md).length), ta, ua = { s0: qa.s0, s1: qa.s1, G: qa.G, Q: qa.Q, Ga: f(qa.Ga, 0), Mw: qa.Mw, Md: qa.Md };
if (ia > 0) ua.G += ia * ma.t * r * (qa.s1 - qa.s0) * (pa > 0 ? Math.max(1, ma.L / pa) : 1);
for (ta = 0; ta < sa; ta++) { var va = f(g(qa.Mw)[ta], 0), wa = Math.abs(va) + Math.abs(f(g(qa.Md)[ta], 0)) + (Math.abs(f(g(qa.Vw)[ta], 0)) + Math.abs(f(g(qa.Vd)[ta], 0))) * (ia + ja); if (Math.abs(va) > 1e-9) ka = true; ra.push((va < 0 ? -1 : (va > 0 ? 1 : (f(g(qa.Md)[ta], 0) < 0 ? -1 : 1))) * wa); }
ua.M = ra.concat(ra.map(function (xa) { return -xa; })); return ua;
});
return na;
});
if (!la.paredes.some(function (ma) { return ma.trechos.some(function (na) { return l(na.M) > 1e-9; }); })) la.paredes.forEach(function (ma) { ma.trechos.forEach(function (na) { na.M = []; }); });
la.kW = ka ? o : 1; return la;
}
var Y = 1.3;
function Z(ha) {
var ia = ha.map(function (la) { var ma = Math.atan2(la.dir[1], la.dir[0]) * 180 / Math.PI; ma = ((ma + 45) % 90 + 90) % 90 - 45; return { a: ma, L: la.L }; }), ja = null;
function ka(la, ma) { var na = Math.abs(la - ma) % 90; return Math.min(na, 90 - na); }
ia.forEach(function (la) { var ma = ia.reduce(function (na, oa) { return na + (ka(oa.a, la.a) < 0.5 ? oa.L : 0); }, 0); if (!ja || ma > ja.s + 1e-6) ja = { a: la.a, s: ma }; });
return { giro: Math.abs(ja.a) < 0.3 ? 0 : ja.a, fora: ia.filter(function (la) { return ka(la.a, ja.a) > 2; }).length };
}
function _(ha) { var ia = Math.cos(ha * Math.PI / 180), ja = Math.sin(ha * Math.PI / 180); return function (ka) { return [ka[0] * ia - ka[1] * ja, ka[0] * ja + ka[1] * ia]; }; }
function $(ha, ia, ja) {
var ka = _(-ja), la = _(ja), ma, na = {}; for (ma in ha) na[ma] = ha[ma];
function oa(ua) { var va = ka([ua.x, ua.z]); return { x: va[0], z: va[1] }; } function pa(ua) { var va = {}, wa; for (wa in ua) va[wa] = ua[wa]; return va; }
na.paredes = ha.paredes.map(function (ua) { ua = pa(ua); ua.o = ka(ua.o); ua.dir = ka(ua.dir); return ua; });
na.lajes = g(ha.lajes).map(function (ua) { return ua.map(ka); }); na.vedacao = g(ha.vedacao).map(function (ua) { ua = pa(ua); ua.a = oa(ua.a); ua.b = oa(ua.b); return ua; });
var qa = ba(na, ia), ra = qa.campo; if (!qa.paredes) return qa; qa.giro = h(ja);
qa.paredes = qa.paredes.map(function (ua) { ua = pa(ua); ua.o = la(ua.o); ua.dir = la(ua.dir); return ua; });
if (qa.contorno) qa.contorno = qa.contorno.map(function (ua) { ua = la(ua); return [i(ua[0]), i(ua[1])]; });
if (ra) { ra.nos = ra.nos.map(function (ua) { var va = la([ra.x0 + ua.x, ra.z0 + ua.z]); ua = pa(ua); ua.x = va[0]; ua.z = va[1]; return ua; }); ra.x0 = ra.z0 = 0; }
var sa = na.paredes.slice().sort(function (ua, va) { return va.L - ua.L; }).filter(function (ua) { return Math.abs(ua.dir[1]) < 0.02; })[0], ta = sa || na.paredes.slice().sort(function (ua, va) { return va.L - ua.L; }).filter(function (ua) { return Math.abs(ua.dir[0]) < 0.02; })[0];
qa.sentidos = { x: (sa ? "ao longo" : "atravessado") + " da parede " + ta.nome, z: (sa ? "atravessado" : "ao longo") + " da parede " + ta.nome };
qa.sentidos.x = qa.sentidos.x.replace("atravessado da", "atravessado à"); qa.sentidos.z = qa.sentidos.z.replace("atravessado da", "atravessado à");
for (ma in qa.ferro) qa.ferro[ma].nome = (ma.charAt(0) === "i" ? "Embaixo, " : "Em cima, ") + qa.sentidos[ma.charAt(1)];
return qa;
}
function aa(ha, ia) {
if (!ia || ia.tipo !== "radier" || !ha || !g(ha.paredes).length) return ba(ha, ia);
var ja = Z(ha.paredes), ka, la = {}, ma; for (ka in ia) la[ka] = ia[ka]; la.majora = ja.fora ? Y : 1;
ma = ja.giro ? $(ha, la, ja.giro) : ba(ha, la);
if (ja.fora) ma.avisos.push("Há " + ja.fora + (ja.fora > 1 ? " paredes" : " parede") + " em diagonal com as outras: os momentos do radier foram aumentados em " + Math.round((Y - 1) * 100) + "% para cobrir a malha do cálculo.");
return ma;
}
function ba(ha, ia) {
ia = ia || {}; var ja = [], ka = ia.tipo; if (!ha || !g(ha.paredes).length) ja.push("Não há parede estrutural calculada no pavimento de baixo.");
if (ka !== "corrida" && ka !== "radier" && ka !== "baldrame") ja.push("Escolha o tipo de fundação."); if (ka !== "baldrame" && !(f(ia.sigAdm, 0) > 0)) ja.push("Informe a tensão admissível do solo, escolha o solo pelo nome ou use uma sondagem.");
if (ka !== "baldrame" && !(f(ia.kv, 0) > 0)) ja.push("Falta a mola do solo (kv)."); if (!c() || !d() || !e()) ja.push("O cálculo de concreto não carregou. Recarregue a página.");
if (ja.length) return { ok: false, tipo: ka, erros: ja, avisos: [], pecas: [], fonte: s };
var la = ka === "radier" ? 0 : Math.max(0, f(ia.prof, 0)), ma = ha, na = f(ka === "baldrame" ? ia.vigaH : ia.hBase, 0) || (ka === "radier" ? 0.2 : (ka === "corrida" ? 0.2 : 0.3)), oa, pa = f(ia.vigaB, 0), qa, ra, sa, ta, ua = 0;
for (sa = 0; sa < 5; sa++) {
ha = X(ma, la, na); oa = va(ha, ia, ka === "radier" && v(ha.paredes) > 0); ua = oa.h || 0; ta = oa.h || Math.max.apply(null, oa.pecas.map(function (wa) { return wa.h; }).concat([0]));
if (!(ta > na + 1e-6) || v(ha.paredes) === 0) break; na = ta;
}
if (ka === "radier" && v(ha.paredes) > 0) { oa = va(ha, ia); if (oa.h > na + 1e-6) { ha = X(ma, la, oa.h); oa = va(ha, ia); } }
function va(wa, xa, ya) { if (ka === "corrida") return I(wa, xa); if (ka === "radier") return O(wa, xa, ya, ua); var za = {}, Aa, Ba, Ca, Da, Ea; for (Aa in xa) za[Aa] = xa[Aa]; for (Da = 0; Da < 6; Da++) { Ea = za._hs || {}; Ba = {}; for (Aa in Ea) Ba[Aa] = Ea[Aa]; za._hs = Ba; Ca = S(wa, za); if (!Ca.hs || !Ca.pecas.some(function (Fa) { return Fa.h > Fa.hIni + 1e-6; })) break; za._hs = Ca.hs; } return Ca; }
if (ka === "baldrame" && !pa) for (pa = oa.pecas.length ? Math.max.apply(null, oa.pecas.map(function (wa) { return wa.b; })) : 1; oa.esmaga && pa < 0.3 - 1e-6;) { pa = i(pa + 0.05); qa = {}; for (ra in ia) qa[ra] = ia[ra]; qa.vigaB = pa; oa = va(ha, qa); oa.alargou = pa; }
if (oa.alargou) oa.avisos.push("As vigas foram alargadas para " + j(oa.alargou * 100, 0) + " cm para o concreto dos blocos de duas estacas resistir."); oa.op = ia; oa.ok = oa.ok && !oa.erros.length; oa.nParedes = ha.paredes.length; oa.prof = la; oa.kW = ha.kW; oa.paredes = ha.paredes; ca(oa, ha.paredes); ea(oa, ia);
if (ka !== "radier" && g(ha.vedacao).length) oa.avisos.push("Há " + ha.vedacao.length + (ha.vedacao.length > 1 ? " paredes" : " parede") + " de vedação no térreo sem fundação neste cálculo: apoiar no contrapiso armado ou em baldrame próprio.");
return oa;
}
function ca(ha, ia) {
if (ha.tipo === "radier") return; var ja = {}; ha.pecas.forEach(function (la) { ja[la.id] = la; la.e0 = la.e1 = la.t / 2; });
function ka(la) { return la.A || la.b; }
R(ia).forEach(function (la) {
var ma = la.ws.map(function (oa) { var pa = ja[oa.w.id]; return pa ? { p: pa, w: oa.w, fim: oa.s < 0.35 ? "e0" : (oa.s > oa.w.L - 0.35 ? "e1" : ""), sobra: oa.s < 0.35 ? oa.s : (oa.s > oa.w.L - 0.35 ? oa.w.L - oa.s : 0) } : null; }).filter(Boolean); if (ma.length < 2) return;
var na = ma.filter(function (oa) { return !oa.fim; })[0] || ma.slice().sort(function (oa, pa) { return ka(pa.p) - ka(oa.p); })[0];
ma.forEach(function (oa) { if (!oa.fim) return; if (oa === na) { var pa = ma.filter(function (qa) { return qa !== oa; })[0]; oa.p[oa.fim] = ka(pa.p) / 2 - oa.sobra; } else if (Math.abs(oa.w.dir[0] * na.w.dir[1] - oa.w.dir[1] * na.w.dir[0]) > 0.5) oa.p[oa.fim] = -ka(na.p) / 2 - oa.sobra; });
});
}
function da(ha) { var ia = ha.b1 || ha.b, ja = ha.a, ka = Math.sqrt(Math.pow(ia[0] - ja[0], 2) + Math.pow(ia[1] - ja[1], 2)) || 1, la = [(ia[0] - ja[0]) / ka, (ia[1] - ja[1]) / ka]; return { a: [i(ja[0] - la[0] * ha.e0), i(ja[1] - la[1] * ha.e0)], b: [i(ia[0] + la[0] * ha.e1), i(ia[1] + la[1] * ha.e1)], L: ka + ha.e0 + ha.e1 }; }
function ea(ha, ia) {
var ja = { concreto: 0, lastro: 0, forma: 0, estacas: 0, aco: 0 }, ka = 0.05, la = 0.785, ma = f(ia.cob, 4) / 100;
function na(sa) { return sa * la * 1.1; }
if (ha.tipo === "corrida") ha.pecas.forEach(function (sa) { var ta = da(sa).L; ja.concreto += sa.A * sa.h * ta; ja.lastro += sa.A * ka * ta; ja.forma += 2 * sa.h * ta; ja.aco += sa.aco = na((sa.principal.ok ? sa.principal.As : 0) * (sa.A - 2 * ma + 2 * Math.min(0.1, sa.h - 2 * ma))) * ta + na((sa.longo.inf && sa.longo.inf.ok ? sa.longo.inf.As : 0) + (sa.longo.sup && sa.longo.sup.ok ? sa.longo.sup.As : 0)) * ta; sa.taxaAco = sa.aco / (sa.A * sa.h * ta); });
else if (ha.tipo === "radier" && ha.contorno) { var oa = ha.contorno, pa = 0, qa = 0, ra = 0; oa.forEach(function (sa, ta) { var ua = oa[(ta + 1) % oa.length]; pa += sa[0] * ua[1] - ua[0] * sa[1]; qa += Math.sqrt(Math.pow(sa[0] - ua[0], 2) + Math.pow(sa[1] - ua[1], 2)); }); pa = Math.abs(pa) / 2; ja.concreto = pa * ha.h; ja.lastro = pa * ka; ja.forma = qa * ha.h; for (ra in ha.ferro) if (ha.ferro[ra].ok) ja.aco += na(ha.ferro[ra].As) * pa; ha.taxaAco = ja.aco / ja.concreto; }
else {
ha.pecas.forEach(function (sa) { var ta = da(sa).L; ja.concreto += sa.b * sa.h * ta; ja.lastro += sa.b * ka * ta; ja.forma += 2 * sa.h * ta; sa.aco = na((sa.inf ? sa.inf.As : 0) + (sa.sup ? sa.sup.As : 0)) * ta + (sa.estribo ? na(m(sa.estribo.phi)) * 2 * (sa.b + sa.h - 4 * ma + 0.1) * ta / (sa.estribo.s / 100) : 0); ja.aco += sa.aco; sa.taxaAco = sa.aco / (sa.b * sa.h * ta); });
g(ha.blocos).forEach(function (sa) { var ta = sa.A * sa.B * sa.h; ja.concreto += ta; ja.lastro += sa.A * sa.B * ka; ja.forma += 2 * (sa.A + sa.B) * sa.h; ja.estacas += sa.estacas;
sa.aco = sa.estacas === 1 ? na(m(6.3)) * (sa.nEst * 2 * (sa.A + sa.B - 4 * ma) + 2 * (Math.ceil((sa.A - 2 * ma) / 0.15 - 1e-9) + 1) * 2 * (sa.B + sa.h - 4 * ma)) : na((sa.principal ? sa.principal.As : 0) + (sa.superior && sa.superior.ok ? sa.superior.As : 0)) * (sa.A + 2 * sa.h) + (sa.pele ? na(m(sa.pele.phi)) * (Math.ceil(sa.h * 100 / sa.pele.s) * 2 * (sa.A + sa.B - 4 * ma) + Math.ceil(sa.A * 100 / sa.pele.s) * 2 * (sa.B + sa.h - 4 * ma)) : 0);
ja.aco += sa.aco; sa.taxaAco = sa.aco / ta; var ua = 1.1 * U(ha.estaca.ferro, f((ia.estaca || {}).L, 0), sa.h - ma - 0.03, ha.estaca.d); ja.aco += ua * sa.estacas; ha.estaca.kg = h(ua); });
}
Object.keys(ja).forEach(function (sa) { ja[sa] = h(ja[sa]); }); ha.quant = ja;
}
function fa(ha, ia) {
ia = ia || {}; if (!ha || !ha.quant) return { ok: false, motivo: "Calcule a fundação primeiro.", ops: [] }; var ja = [], ka = {}, la = ia.det && ia.det.ok ? ia.det : null, ma = [], na = ia.nivelId != null ? {} : null, oa = f(ia.y0, 0), pa = ia.nivelId != null ? f(ia.elev, oa) : oa;
var qa = (ha.op || {}).estaca || {}, ra = 0; if (ha.tipo === "baldrame" && !(f(qa.L, 0) >= 0.3)) return { ok: false, motivo: "Informe o comprimento da estaca para desenhar.", ops: [] };
function sa(va, wa, xa) { var ya, za = { op: "fundacao", id: "alvfu-" + va, x: null, z: null, x1: null, z1: null, giro: null, contorno: null, largura: null, comprimento: null, altura: null, alturaBase: null, larguraTopo: null, comprimentoTopo: null, nEstacas: null, diametro: null, comprimentoEstaca: null, espacamento: null, taxaAcoEstaca: null, lastro: 0.05, fck: f((ha.op || {}).fck, 25) }; if (na) za.nivelId = String(ia.nivelId); else { za.nivelId = null; za.base = i(oa); } for (ya in wa) za[ya] = wa[ya]; za.deslocTopo = i(f(wa.deslocTopo, 0) + oa - pa); if (za.taxaAco != null) za.taxaAco = Math.round(za.taxaAco * 10) / 10; ka[za.id] = 1; ja.push(za); ta(za, xa); }
function ta(va, wa) {
var xa = a.BimArmadura || (typeof require === "function" ? require("./bimarmadura.js") : null), ya, za = {}, Aa; if (!xa) return;
if (wa && wa.arm) { for (Aa in va) za[Aa] = va[Aa]; za.tipo = "fundacao"; ya = xa.op(va.id, wa.arm, xa.medidas(za)); if (xa.validaOp(ya) === true) { ma.push(ya); return; } }
if (g(ia.antigas).indexOf(va.id) >= 0) ma.push(xa.op(va.id, null));
}
if (ha.tipo === "radier") sa("r1", { tipoFundacao: "radier", contorno: ha.contorno.map(function (va) { return { x: va[0], z: va[1] }; }), altura: ha.h, taxaAco: ha.taxaAco }, la && la.radier);
else ha.pecas.forEach(function (va, wa) { var xa = da(va); if (xa.L < 0.1) return; ra = Math.max(ra, va.h); sa("p" + (wa + 1), { tipoFundacao: ha.tipo, x: xa.a[0], z: xa.a[1], x1: xa.b[0], z1: xa.b[1], largura: va.A || va.b, altura: va.h, deslocTopo: -ha.prof, taxaAco: va.taxaAco }, la && la.porPeca[wa]); });
g(ha.blocos).forEach(function (va, wa) { sa("b" + (wa + 1), { tipoFundacao: "bloco", x: va.p[0], z: va.p[1], giro: Math.round(Math.atan2(va.dir[1], va.dir[0]) * 18000 / Math.PI) / 100, largura: va.A, comprimento: va.B, altura: va.h, nEstacas: va.estacas, diametro: ha.estaca.d, comprimentoEstaca: f(qa.L, 0), taxaAcoEstaca: ha.estaca.kg ? Math.round(ha.estaca.kg / (Math.PI * ha.estaca.d * ha.estaca.d / 4 * f(qa.L, 1)) * 10) / 10 : null, espacamento: va.e || null, deslocTopo: -ha.prof - Math.max(0, i(ra + 0.1 - va.h)), taxaAco: va.taxaAco }, la && la.porBloco[wa]); });
var ua = g(ia.antigas).filter(function (va) { return /^alvfu-/.test(String(va)) && !ka[va]; }).map(function (va) { return { op: "apagar", id: va }; });
return { ok: true, ops: ua.concat(ja, ma), armadas: ma.filter(function (va) { return va.arm; }).length, novas: ja.length, apagadas: ua.length };
}
var ga = { doCalculo: t, calcular: aa, preparar: X, secaoCorrida: C, blocoGeo: V, blocoFerro: W, estacaFerro: T, ops: fa, eixo: da, nosDe: R, FONTE: s, K_VENTO: o };
a.AlvFundacao = ga;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
