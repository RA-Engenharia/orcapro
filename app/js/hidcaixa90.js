/*RA:f079b94fbdfa753939d3603250958aae:2cc08ef9146d3b2f1d88c73000c6f013*/
(function (a) {
"use strict";
function b(wa, xa) { if (a[wa]) return a[wa]; if (typeof require === "function") { try { return require(xa); } catch (ya) {} } return null; }
function c(wa) { return Array.isArray(wa) ? wa : []; }
function d(wa) { return wa == null ? "" : String(wa); }
function e(wa, xa) { if (wa === null || wa === undefined || wa === "") return xa; var ya = Number(wa); return isFinite(ya) ? ya : xa; }
var f = 10000;
function g(wa) { return Math.round(wa * f) / f; }
function h(wa) { return Math.floor(wa * f + 1e-6) / f; }
function i(wa) { return JSON.parse(JSON.stringify(wa)); }
function j(wa) { return { x: e(wa.x, 0), y: e(wa.y, 0), z: e(wa.z, 0) }; }
function k(wa, xa) { return Math.sqrt((wa.x - xa.x) * (wa.x - xa.x) + (wa.z - xa.z) * (wa.z - xa.z)); }
function l(wa, xa) { return Math.sqrt((wa.x - xa.x) * (wa.x - xa.x) + (wa.y - xa.y) * (wa.y - xa.y) + (wa.z - xa.z) * (wa.z - xa.z)); }
function m(wa) { return (Math.round(wa * 100) / 100).toFixed(2).replace(".", ","); }
function n(wa) { return String(Math.round(wa * 100)).replace(".", ","); }
function o(wa) { return wa * 180 / Math.PI; }
var p = 1e-6;
var q = {
desvioMin: 67.5,
desvioCurva: 20,
entreCurvas: 0.60,
dnMin: 100,
no: 0.02,
captura: 0.28,
caixaPega: 0.35,
raio: 0.30,
parede: 0.15,
raioTigre: 0.20,
bocaTigre: 0.23,
raioGordura: 0.20,
folgaParede: 0.10,
retaMin: 0.10,
quedaTigre: 0.02,
boca: 0.02,
meio: 0.002
};
var r = ["kit", "kitParte", "kitAss", "kitTipo", "amb", "ambInfo"];
function s(wa) { var xa = k(wa.p1, wa.p2); return xa > 0.01 && Math.abs(e(wa.p1.y, 0) - e(wa.p2.y, 0)) < xa * 0.5; }
function t(wa) { return wa === "p1" ? "p2" : "p1"; }
function u(wa, xa) { var ya = k(wa, xa) || 1; return { x: (xa.x - wa.x) / ya, z: (xa.z - wa.z) / ya }; }
function v(wa, xa) { return o(Math.atan2(wa.x * xa.z - wa.z * xa.x, wa.x * xa.x + wa.z * xa.z)); }
function w(wa, xa) {
var ya = wa.p2.x - wa.p1.x, za = wa.p2.z - wa.p1.z, Aa = xa.p2.x - xa.p1.x, Ba = xa.p2.z - xa.p1.z, Ca = ya * Ba - za * Aa;
if (Math.abs(Ca) < 1e-3 * k(wa.p1, wa.p2) * k(xa.p1, xa.p2)) return null;
var Da = ((xa.p1.x - wa.p1.x) * Ba - (xa.p1.z - wa.p1.z) * Aa) / Ca;
return { x: wa.p1.x + ya * Da, z: wa.p1.z + za * Da };
}
function x(wa, xa) {
var ya = k(wa.p1, wa.p2) || 1, za = u(wa.p1, wa.p2), Aa = (xa.x - wa.p1.x) * za.x + (xa.z - wa.p1.z) * za.z;
return { s: Aa, L: ya, lado: Math.abs((xa.x - wa.p1.x) * za.z - (xa.z - wa.p1.z) * za.x), y: wa.p1.y + (wa.p2.y - wa.p1.y) * Aa / ya, x: wa.p1.x + za.x * Aa, z: wa.p1.z + za.z * Aa };
}
function y(wa) { return !!(wa && wa.faseDemolida && String(wa.faseDemolida) !== "Nenhum"); }
function z(wa, xa) {
var ya = (xa && xa.parametros) || {}, za = b("HidRede", "./hidrede.js"), Aa = b("HidImplantacao", "./hidimplantacao.js"), Ba = b("HidCaixas", "./hidcaixas.js"), Ca = null, Da = [];
try { Ca = za && za.terrenoDe ? za.terrenoDe(wa, ya) : null; } catch (Ea) { Ca = null; }
try { Da = Aa && Aa._int && Aa._int.paredes ? c(Aa._int.paredes(wa, { parametros: ya })) : []; } catch (Ea) { Da = []; }
return { estado: wa, par: ya, HR: za, HI: Aa, paredes: Da, yRef: Ca ? Ca.y : 0, temCasa: Da.length > 0 || c(wa && wa.ambientes).length > 0, caixas: Ba && Ba.listar ? Ba.listar(wa) : [] };
}
function A(wa, xa) { var ya = b("HidNivel", "./hidnivel.js"); try { return ya ? e(ya.em(wa.estado, { x: xa.x, z: xa.z }, wa.yRef, wa.par).y, wa.yRef) : wa.yRef; } catch (za) { return wa.yRef; } }
function B(wa, xa) { try { return wa.HI && wa.HI.dentro ? wa.HI.dentro(wa.estado, { x: xa.x, z: xa.z }, { parametros: wa.par }) : { dentro: false }; } catch (ya) { return { dentro: false }; } }
function C(wa, xa, ya, za) { return ya + e(za, 0) / 2000 < A(wa, xa) - p; }
function D(wa, xa) { var ya = b("BimInst", "./biminst.js"); try { return e(ya.declMinDn(wa, e(xa, 0)), 1) / 100; } catch (za) { return 0.01; } }
function E() {
var wa = b("HidNormas", "./hidnormas.js"), xa = null; try { xa = wa && wa.tabela ? wa.tabela("es8160.declividade_maxima") : null; } catch (ya) { xa = null; }
return xa && xa.linhas && xa.linhas[0] ? e(xa.linhas[0].valor, 5) / 100 : 0.05;
}
function F(wa, xa) {
xa = xa || {};
var ya = xa.sistema || "esgoto", za = xa.base || z(wa, xa), Aa = e(xa.dnMin, q.dnMin);
var Ba = c(wa && wa.instalacoes && wa.instalacoes.trechos).filter(function (La) { return La && La.sistema === ya && e(La.dn, 0) >= Aa && !y(La) && s(La); });
var Ca = []; Ba.forEach(function (La) { Ca.push({ t: La, k: "p1" }, { t: La, k: "p2" }); });
var Da = {}, Ea = 0.5;
Ca.forEach(function (La) { var Ma = La.t[La.k], Na = Math.floor(Ma.x / Ea) + "|" + Math.floor(Ma.z / Ea); (Da[Na] = Da[Na] || []).push(La); });
function Fa(La, Ma) {
var Na = [], Oa = Math.floor(La.x / Ea), Pa = Math.floor(La.z / Ea);
for (var Qa = Oa - 1; Qa <= Oa + 1; Qa++) for (var Ra = Pa - 1; Ra <= Pa + 1; Ra++) c(Da[Qa + "|" + Ra]).forEach(function (Sa) { if (Sa.t !== Ma && l(Sa.t[Sa.k], La) <= q.no) Na.push(Sa); });
return Na;
}
function Ga(La) { return za.caixas.some(function (Ma) { return k(Ma, La) <= (Ma.tipo === "CG" ? q.raioGordura + q.no : q.caixaPega); }); }
var Ha = [], Ia = {};
function Ja(La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = Na[Oa]; if (Ga(Sa)) return;
Fa(Sa, Na).forEach(function (Ta) {
var Ua = Ta.t; if (Ua === La || Qa.indexOf(Ua) >= 0) return;
var Va = v(u(Na[t(Oa)], Sa), u(Sa, Ua[t(Ta.k)]));
if (Math.abs(Va) < q.desvioCurva || (Pa && Va * Pa < 0)) return;
var Wa = Pa + Va, Xa = Ra.concat([j(Sa)]);
if (Math.abs(Wa) >= q.desvioMin) {
var Ya = [d(La.id)].concat(Qa.map(function (ab) { return d(ab.id); })).concat([d(Ua.id)]), Za = Ya.slice().sort().join("|");
if (Ia[Za]) return; Ia[Za] = 1;
var _a = Ma === "p2", $a = Ta.k === "p2"; if (_a === $a) return;
Ha.push(Ka(_a ? { t: La, k: Ma } : { t: Ua, k: Ta.k }, _a ? { t: Ua, k: Ta.k } : { t: La, k: Ma }, Qa, Xa, Math.abs(Wa)));
return;
}
if (k(Ua.p1, Ua.p2) <= q.entreCurvas) Ja(La, Ma, Ua, t(Ta.k), Wa, Qa.concat([Ua]), Xa);
});
}
function Ka(La, Ma, Na, Oa, Pa) {
var Qa = w(La.t, Ma.t) || { x: (Oa[0].x + Oa[Oa.length - 1].x) / 2, z: (Oa[0].z + Oa[Oa.length - 1].z) / 2 }, Ra = La.t[La.k].y, Sa = Math.max(e(La.t.dn, 0), e(Ma.t.dn, 0));
var Ta = [Qa].concat(Oa).map(function (Ua) { return B(za, Ua); }).filter(function (Ua) { return Ua.dentro; })[0] || null;
return { a: d(La.t.id), b: d(Ma.t.id), meio: Na.map(function (Ua) { return d(Ua.id); }), nos: Oa, desvio: Math.round(Pa * 10) / 10, ponto: { x: g(Qa.x), z: g(Qa.z) }, y: Ra, dn: Sa, sistema: ya,
ids: [d(La.t.id)].concat(Na.map(function (Ua) { return d(Ua.id); })).concat([d(Ma.t.id)]), fora: !Ta, motivoDentro: Ta ? Ta.motivo : null, enterrado: C(za, Qa, Ra, Sa), temCasa: za.temCasa };
}
Ba.forEach(function (La) { ["p1", "p2"].forEach(function (Ma) { Ja(La, Ma, La, Ma, 0, [], []); }); });
return Ha;
}
function G(wa) { return wa.fora && wa.enterrado && wa.temCasa; }
function H(wa, xa, ya, za) {
var Aa = {}; c(ya).forEach(function (Ca) { Aa[d(Ca)] = 1; });
var Ba = { sistema: za, nos: xa, some: c(ya).map(d), pontas: [], passa: [] };
c(wa && wa.instalacoes && wa.instalacoes.trechos).forEach(function (Ca) {
if (Ca.sistema !== za || Aa[d(Ca.id)] || y(Ca)) return;
var Da = false;
["p1", "p2"].forEach(function (Ea) { if (!Da && xa.some(function (Fa) { return l(Fa, Ca[Ea]) <= q.no; })) { Ba.pontas.push({ id: d(Ca.id), k: Ea }); Da = true; } });
if (!Da && s(Ca) && xa.some(function (Ea) { var Fa = x(Ca, Ea); return Fa.s > q.no && Fa.s < Fa.L - q.no && Fa.lado <= q.no && Math.abs(Fa.y - Ea.y) <= q.no; })) Ba.passa.push(d(Ca.id));
});
return Ba;
}
function I(wa, xa) { var ya = H(wa, xa.nos, xa.meio, xa.sistema); ya.canto = xa; ya.principal = xa.a; return ya; }
function J(wa, xa, ya, za) {
var Aa = b("BimInst", "./biminst.js"), Ba = za || (Aa ? Aa.rede(wa, xa) : null), Ca = {}, Da = {};
c(ya).forEach(function (Ra) { Ca[d(Ra).replace(/^edit:/, "")] = 1; });
c(Ba && Ba.trechos).forEach(function (Ra) { Da[d(Ra.id)] = Ra; });
var Ea = c(Ba && Ba.conexoes).filter(function (Ra) { return !Ra.soQto && Ra.tipo !== "reducao" && c(Ra.ramos).length > 0; }), Fa = Ea.filter(function (Ra) { return Ca[d(Ra.id)]; });
if (!Fa.length) Fa = Ea.filter(function (Ra) { return Ra.ramos.length > 1 && Ra.ramos.every(function (Sa) { return Ca[d(Sa)]; }); });
var Ga = 0, Ha = [];
Fa.forEach(function (Ra) {
var Sa = Da[d(Ra.ramos[0])], Ta = Sa && Sa.sistema; if (Ta !== "esgoto" && Ta !== "pluvial") { Ga++; return; }
var Ua = Ha.filter(function (Va) { return Va.sistema === Ta && l(Va.p, Ra) <= q.no; })[0];
if (!Ua) { Ua = { sistema: Ta, p: j(Ra), ramos: {}, g: Ha.length }; Ha.push(Ua); }
Ra.ramos.forEach(function (Va) { Ua.ramos[d(Va)] = 1; });
});
var Ia = {};
function Ja(Ra) { var Sa = Da[Ra]; return Sa && s(Sa) && k(Sa.p1, Sa.p2) <= q.entreCurvas; }
for (var Ka = 0; Ka < Ha.length; Ka++) for (var La = Ka + 1; La < Ha.length; La++) {
if (Ha[Ka].sistema !== Ha[La].sistema) continue;
var Ma = Object.keys(Ha[Ka].ramos).filter(function (Ra) { return Ha[La].ramos[Ra] && Ja(Ra) && [Da[Ra].p1, Da[Ra].p2].every(function (Sa) { return l(Sa, Ha[Ka].p) <= q.no || l(Sa, Ha[La].p) <= q.no; }); });
if (!Ma.length) continue;
Ma.forEach(function (Ra) { Ia[Ra] = 1; });
var Na = Ha[La].g, Oa = Ha[Ka].g; Ha.forEach(function (Ra) { if (Ra.g === Na) Ra.g = Oa; });
}
var Pa = {}, Qa = [];
Ha.forEach(function (Ra) { if (!Pa[Ra.g]) { Pa[Ra.g] = []; Qa.push(Ra.g); } Pa[Ra.g].push(Ra); });
return { ignoradas: Ga, lista: Qa.map(function (Ra) {
var Sa = Pa[Ra], Ta = {}; Sa.forEach(function (Ua) { Object.keys(Ua.ramos).forEach(function (Va) { if (Ia[Va]) Ta[Va] = 1; }); });
return H(wa, Sa.map(function (Ua) { return Ua.p; }), Object.keys(Ta), Sa[0].sistema);
}) };
}
function K(wa, xa, ya, za) {
var Aa = b("BimInst", "./biminst.js"), Ba = b("HidKit", "./hidkit.js"), Ca = za || (Aa ? Aa.rede(wa, xa) : { ligacoes: [], trechos: [] }), Da = c(Ca.trechos), Ea = {}, Fa = c(ya).map(d), Ga = {}, Ha = {}, Ia = {}, Ja = {};
c(wa && wa.familias).forEach(function (Qa) { Ha[d(Qa.id)] = Qa; });
c(Ca.ligacoes).forEach(function (Qa) { if (Qa.famInst != null) (Ia[d(Qa.trecho)] = Ia[d(Qa.trecho)] || []).push(d(Qa.famInst)); else if (Qa.tipo === "peca") (Ja[d(Qa.alvo)] = Ja[d(Qa.alvo)] || []).push(Qa); });
var Ka = {}; Da.forEach(function (Qa) { Ka[d(Qa.id)] = Qa; });
function La(Qa) { return s(Qa) ? Qa.p2 : (Qa.p1.y >= Qa.p2.y ? Qa.p2 : Qa.p1); }
function Ma(Qa) { return s(Qa) ? Qa.p1 : (Qa.p1.y >= Qa.p2.y ? Qa.p1 : Qa.p2); }
while (Fa.length) {
var Na = Fa.shift(), Oa = Ka[Na]; if (!Oa || Ea[Na]) continue; Ea[Na] = 1;
c(Ia[Na]).forEach(function (Qa) { Ga[Qa] = 1; });
Da.forEach(function (Qa) {
if (Qa === Oa || Ea[d(Qa.id)] || Qa.sistema !== Oa.sistema) return;
var Ra = La(Qa); if (l(Ra, Ma(Oa)) <= q.no) { Fa.push(d(Qa.id)); return; }
if (s(Oa)) { var Sa = x(Oa, Ra); if (Sa.s > -q.no && Sa.s < Sa.L - q.no && Sa.lado <= q.no && Math.abs(Sa.y - Ra.y) <= q.no) Fa.push(d(Qa.id)); }
});
Object.keys(Ja).forEach(function (Qa) {
var Ra = Ja[Qa]; if (!Ra.some(function (Sa) { return d(Sa.trecho) === Na && l(Sa, Ma(Oa)) <= q.no; })) return;
Ra.forEach(function (Sa) { var Ta = Ka[d(Sa.trecho)]; if (Ta && !Ea[d(Ta.id)] && l(Sa, La(Ta)) <= q.no) Fa.push(d(Ta.id)); });
});
}
var Pa = {}; Object.keys(Ga).forEach(function (Qa) { var Ra = Ha[Qa], Sa = Ra && Ba && Ba.tipoDaFamilia ? Ba.tipoDaFamilia(Ra.famId, Ra.tipoId) : null; if (Sa) Pa[Sa] = 1; });
return { aparelhos: Object.keys(Ga), tipos: Pa, bacia: Object.keys(Pa).some(function (Qa) { return /bacia|mictorio|bide/.test(Qa); }), pia: Object.keys(Pa).some(function (Qa) { return /pia|lava_?louca|cozinha/.test(Qa); }) };
}
function L(wa, xa) {
var ya = wa.estado, za = (ya && ya.instalacoes) || {}, Aa = { b: (xa && xa.base) || z(ya, xa), o: xa || {}, T: {}, G0: {}, K: {}, F: c(ya && ya.familias), mudou: {}, some: {}, kMudou: {}, novasPecas: [], novasFam: [], novosTr: [] };
c(za.trechos).forEach(function (Da) { if (y(Da)) return; var Ea = i(Da); Aa.T[d(Da.id)] = Ea; Aa.G0[d(Da.id)] = { p1: j(Da.p1), p2: j(Da.p2) }; });
c(za.pecas).forEach(function (Da) { Aa.K[d(Da.id)] = i(Da); });
var Ba = {}; c(za.acessorios).forEach(function (Da) { if (Da && Da.trecho != null) Ba[d(Da.trecho)] = 1; if (Da && Da.novoId != null) Ba[d(Da.novoId)] = 1; });
var Ca = ["T", "K", "mudou", "some", "kMudou", "novasPecas", "novasFam", "novosTr"];
Aa.foto = function () { var Da = {}; Ca.forEach(function (Ea) { Da[Ea] = Aa[Ea]; }); return JSON.stringify(Da); };
Aa.volta = function (Da) { var Ea = JSON.parse(Da); Ca.forEach(function (Fa) { Aa[Fa] = Ea[Fa]; }); };
Aa.lista = function () { return Object.keys(Aa.T).map(function (Da) { return Aa.T[Da]; }); };
Aa.temAcessorio = function (Da) { return !!Ba[d(Da)]; };
Aa.livreId = function (Da) {
if (!Aa._usados) { Aa._usados = {}; var Ea = Aa._usados; (function Ha(Ia) { c(Ia).forEach(function (Ja) { if (!Ja) return; if (Ja.op === "lote") Ha(Ja.ops); if (Ja.id != null) Ea[d(Ja.id)] = 1; if (Ja.novoId != null) Ea[d(Ja.novoId)] = 1; }); })(wa.ops); [za.trechos, za.pecas, za.acessorios, ya && ya.familias, ya && ya.caixas].forEach(function (Ha) { c(Ha).forEach(function (Ia) { if (Ia && Ia.id != null) Ea[d(Ia.id)] = 1; }); }); }
var Fa = Da, Ga = 1; while (Aa._usados[Fa]) Fa = Da + (++Ga); Aa._usados[Fa] = 1; return Fa;
};
Aa.caixas = function () {
return Aa.b.caixas.filter(function (Da) { return Da.fonte === "familia" || Aa.K[Da.id]; }).map(function (Da) { var Ea = Aa.K[Da.id]; return Ea ? { id: Da.id, x: Ea.x, y: Ea.y, z: Ea.z, tipo: Da.tipo, fonte: "peca", sistema: Ea.sistema } : Da; })
.concat(Aa.novasPecas.filter(function (Da) { return Da.peca === "caixa_inspecao"; }).map(function (Da) { return { id: Da.id, x: Da.x, y: Da.y, z: Da.z, tipo: "CI", fonte: "peca", sistema: Da.sistema, nova: true }; }))
.concat(Aa.novasFam.map(function (Da) { return { id: Da.id, x: Da.x, y: Da.y, z: Da.z, tipo: "CG", fonte: "familia", sistema: "esgoto", nova: true }; }));
};
Aa.peca = function (Da) { return Aa.K[Da] || Aa.novasPecas.filter(function (Ea) { return Ea.id === Da; })[0] || null; };
return Aa;
}
function M(wa, xa, ya) { var za = null; wa.caixas().forEach(function (Aa) { if (Aa.sistema !== ya) return; var Ba = k(Aa, xa); if (Ba <= q.captura + p && (!za || Ba < za.d)) za = { c: Aa, d: Ba }; }); return za ? za.c : null; }
function N(wa, xa, ya, za) {
var Aa = wa.T[xa]; if (!Aa) return "tubo " + xa + " não encontrado";
if (za > 60) return "a rede a jusante dá a volta nela mesma";
if (wa.temAcessorio(xa)) return "o tubo " + xa + " tem uma peça montada nele (registro, válvula): mude a caixa de lugar ou tire a peça antes";
wa.mudou[xa] = 1;
if (!s(Aa)) { Aa.p1.y = g(ya); return Aa.p2.y < ya - 0.01 ? null : "a descida " + xa + " ficaria sem altura"; }
var Ba = k(Aa.p1, Aa.p2), Ca = (Aa.p1.y - Aa.p2.y) / Ba, Da = wa.o.manterCaimento ? Math.max(Ca, 0) : Math.min(D(Aa.sistema, Aa.dn), Math.max(Ca, 0)), Ea = ya - Da * Ba;
if (Aa.p2.y <= Ea + 5e-5) { Aa.p1.y = g(ya); return null; }
var Fa = Aa.p2.y, Ga = j(Aa.p2), Ha = h(Ea); Aa.p1.y = g(ya); Aa.p2.y = Ha;
var Ia = M(wa, Aa.p2, Aa.sistema);
if (Ia) {
if (Ia.fonte === "familia") return Fa - Ha <= q.boca ? null : "a caixa " + Ia.id + " recebe o tubo " + n(Fa - Ha) + " cm mais baixo do que a boca dela: aprofunde a caixa ou suba o ramal";
wa.kMudou[Ia.id] = 1;
var Ja = null;
wa.lista().forEach(function (Ma) { if (Ja || Ma === Aa || Ma.sistema !== Aa.sistema || k(Ma.p1, Ia) > q.captura || k(Ma.p2, Ia) <= q.captura) return; if (Ma.p1.y > Ha + p) Ja = N(wa, d(Ma.id), Ha, za + 1); });
return Ja;
}
var Ka = null, La = false;
wa.lista().forEach(function (Ma) {
if (Ka || Ma === Aa || Ma.sistema !== Aa.sistema) return;
if (l(Ma.p1, Ga) <= q.no) { La = true; if (Ma.p1.y > Ha) Ka = N(wa, d(Ma.id), Ha, za + 1); return; }
if (l(Ma.p2, Ga) <= q.no) { La = true; if (!wa.temAcessorio(Ma.id)) { Ma.p2.y = Ha; wa.mudou[d(Ma.id)] = 1; } return; }
if (s(Ma)) { var Na = x(Ma, Ga); if (Na.s > q.no && Na.s < Na.L - q.no && Na.lado <= q.no && Math.abs(Na.y - Fa) <= q.no) { La = true; if (Fa - Ha > q.meio) Ka = "o tubo chega no meio do trecho " + Ma.id + " e não há desnível para descer " + n(Fa - Ha) + " cm"; else Aa.p2.y = Fa - Ha > p ? Ha : Fa; } }
});
if (Ka) return Ka;
if (!La && Fa - Ha > q.boca && O(wa, Ga, Aa.sistema)) return "o ponto em que o tubo " + xa + " chega é fixo e não há desnível para descer " + n(Fa - Ha) + " cm";
return null;
}
function O(wa, xa, ya) {
var za = b("BimInst", "./biminst.js"); if (wa._con === undefined) { try { wa._con = za.conectoresDoEstado(wa.b.estado, wa.aval); } catch (Aa) { wa._con = []; } }
return c(wa._con).some(function (Aa) { return Aa.sistema === ya && l(Aa, xa) <= q.boca + p; });
}
function P(wa) {
var xa = null, ya = wa.lista();
Object.keys(wa.mudou).forEach(function (za) {
var Aa = wa.T[za], Ba = wa.G0[za]; if (xa || !Aa || !Ba || wa.some[za] || !s(Aa)) return;
ya.forEach(function (Ca) {
if (Ca === Aa || xa || wa.some[d(Ca.id)] || (Ca.sistema !== Aa.sistema && Ca.sistema !== "ventilacao")) return;
["p1", "p2"].forEach(function (Da) {
var Ea = wa.G0[d(Ca.id)] ? wa.G0[d(Ca.id)][Da] : null; if (!Ea || xa) return;
var Fa = x(Ba, Ea); if (!(Fa.s > q.no && Fa.s < Fa.L - q.no && Fa.lado <= q.no && Math.abs(Fa.y - Ea.y) <= q.no)) return;
var Ga = x(Aa, Ea), Ha = Ga.y - Fa.y;
if (Ga.s < -p || Ga.s > Ga.L + p) { xa = "o tubo " + Ca.id + " sai do meio do trecho " + za + ", no pedaço que muda de lugar"; return; }
if (Math.abs(Ha) < 5e-5) return;
if (wa.temAcessorio(Ca.id)) { xa = "o tubo " + Ca.id + ", ligado no trecho " + za + ", tem uma peça montada nele"; return; }
Ca[Da].y = g(Ea.y + Ha); wa.mudou[d(Ca.id)] = 1;
});
});
});
return xa;
}
function Q(wa, xa, ya) {
var za = { entradas: 0, dns: [], desvio: 0, cotas: [], dn: 0 }, Aa = [];
wa.lista().forEach(function (Ba) {
if (Ba.sistema !== ya) return; var Ca = k(Ba.p2, xa) <= q.captura + p, Da = k(Ba.p1, xa) <= q.captura + p; if (Ca === Da) return;
if (Ca) za.entradas++; za.dns.push(e(Ba.dn, 0)); za.dn = Math.max(za.dn, e(Ba.dn, 0)); za.cotas.push(Ca ? Ba.p2.y : Ba.p1.y);
if (s(Ba)) Aa.push(o(Math.atan2(Ba.p2.z - Ba.p1.z, Ba.p2.x - Ba.p1.x))); else za.desvio = 90;
});
Aa.slice(1).forEach(function (Ba) { var Ca = Math.abs(Ba - Aa[0]) % 90; za.desvio = Math.max(za.desvio, Math.min(Ca, 90 - Ca)); });
return za;
}
function R(wa, xa, ya) {
var za = Q(wa, xa, xa.sistema); if (!za.cotas.length || !wa.b.HR || !wa.b.HR.fichaCaixa) return null;
var Aa = wa.b.HR.fichaCaixa({ tipoCaixa: ya, cotas: za.cotas, tampaY: xa.y, dn: za.dn, tubos: za, parametros: wa.b.par });
xa.tipoCaixa = Aa.tipoCaixa; xa.prof = Aa.prof; xa.tampa = Aa.tipoCaixa === "tigre" || Aa.tipoCaixa === "pvc300" ? "pvc" : (wa.b.par.tampa === "ferro" ? "ferro" : "concreto");
return { naoTigre: Aa.naoTigre, tubos: za };
}
function S(wa) { return wa === "tigre" || wa === "pvc300"; }
function T(wa) { return wa === "CG" ? { r: q.raioGordura, fora: q.raioGordura } : S(wa) ? { r: q.raioTigre, fora: q.raioTigre } : { r: q.raio, fora: q.raio + q.parede }; }
function U(wa, xa) { if (xa.tipo === "CG") return "CG"; var ya = xa.fonte === "peca" ? wa.peca(xa.id) : null; return ya ? ya.tipoCaixa || "alvenaria" : "alvenaria"; }
function V(wa, xa, ya, za) {
var Aa = wa.b.par.tipoCaixa || "tigre", Ba = b("HidCI", "./hidcigeo.js"); if (xa === "pluvial") return "alvenaria"; if (Aa !== "tigre" || !Ba || !Ba.porqueNaoTigre) return Aa;
var Ca = ya[0] && za[0] ? Y(ya[0], za[0]) % 90 : 0;
return Ba.porqueNaoTigre({ entradas: ya.length, dns: ya.concat(za).map(function (Da) { return e(Da.t.dn, 0); }), prof: 0.5, desnivel: 0, desvio: Math.min(Ca, 90 - Ca) }) ? "alvenaria" : "tigre";
}
function W(wa, xa, ya, za) {
var Aa = T(za);
var Ba = B(wa.b, xa); if (Ba.dentro) return { motivo: "o ponto fica dentro da edificação (" + Ba.motivo + "), e caixa de inspeção é da área externa", dentro: true };
var Ca = wa.b.paredes.map(function (Ea) { var Fa = Math.pow(Ea.p2.x - Ea.p1.x, 2) + Math.pow(Ea.p2.z - Ea.p1.z, 2) || 1, Ga = Math.max(0, Math.min(1, ((xa.x - Ea.p1.x) * (Ea.p2.x - Ea.p1.x) + (xa.z - Ea.p1.z) * (Ea.p2.z - Ea.p1.z)) / Fa)); return { q: Ea, falta: Ea.esp / 2 + Aa.r + q.folgaParede - k(xa, { x: Ea.p1.x + (Ea.p2.x - Ea.p1.x) * Ga, z: Ea.p1.z + (Ea.p2.z - Ea.p1.z) * Ga }) }; })
.sort(function (Ea, Fa) { return Fa.falta - Ea.falta; })[0];
if (Ca && Ca.falta > 0.005) return { motivo: "a caixa encostaria na parede " + Ca.q.id + " (faltam " + n(Ca.falta) + " cm de folga)", parede: Ca.q.id, falta: Ca.falta };
var Da = wa.caixas().filter(function (Ea) { return Ea.id !== ya; }).map(function (Ea) { var Fa = T(U(wa, Ea)); return { c: Ea, d: k(Ea, xa), min: Aa.fora + Fa.fora, minR: Aa.r + Fa.r }; }).sort(function (Ea, Fa) { return (Ea.d - Ea.min) - (Fa.d - Fa.min); })[0];
if (Da && Da.d < Da.min - 0.005) return { motivo: "já há a caixa " + (Da.c.nome || Da.c.id) + " a " + n(Da.d) + " cm", caixa: Da.c, d: Da.d, encosta: Da.d >= Da.minR - 0.005 };
return null;
}
function X(wa, xa) {
var ya = { entram: [], saem: [], emPe: [] };
xa.passa.forEach(function (za) {
var Aa = wa.T[za]; if (!Aa) return; var Ba = xa.nos.map(function (Ea) { return x(Aa, Ea); }).filter(function (Ea) { return Ea.s > q.no && Ea.s < Ea.L - q.no && Ea.lado <= q.no; })[0]; if (!Ba) return;
var Ca = i(Aa), Da = wa.livreId(za + "-cx"); Ca.id = Da; Ca.p1 = { x: g(Ba.x), y: g(Ba.y), z: g(Ba.z) }; Aa.p2 = i(Ca.p1);
if (Ca.continua === "p1") delete Ca.continua; else if (Ca.continua === "ambos") Ca.continua = "p2";
if (Aa.continua === "p2") delete Aa.continua; else if (Aa.continua === "ambos") Aa.continua = "p1";
delete Ca.pecaIni; delete Aa.pecaFim; wa.T[Da] = Ca; wa.novosTr.push(Da); Ca._de = za; wa.mudou[za] = 1; wa.mudou[Da] = 1;
ya.entram.push({ t: Aa, k: "p2" }); ya.saem.push({ t: Ca, k: "p1" }); ya.partiu = za;
});
xa.pontas.forEach(function (za) { var Aa = wa.T[za.id]; if (!Aa || wa.some[za.id]) return; if (!s(Aa)) { ya.emPe.push({ t: Aa, k: za.k }); return; } (za.k === "p2" ? ya.entram : ya.saem).push({ t: Aa, k: za.k }); });
return ya;
}
function Y(wa, xa) { return Math.abs(v(u(wa.t.p1, wa.t.p2), u(xa.t.p1, xa.t.p2))); }
function Z(wa, xa) {
var ya = { x: g(xa.C.x), z: g(xa.C.z) }, za = xa.sistema, Aa = A(wa.b, ya), Ba = xa.tipoCaixa || wa.b.par.tipoCaixa || "tigre", Ca = [], Da = null, Ea = xa.tipoCaixa || V(wa, za, xa.entram, xa.saem), Fa = S(Ea) ? q.bocaTigre : q.raio;
if (za === "pluvial") Ba = "alvenaria";
if (xa.saem.length > 1) return { ok: false, motivo: "o esgoto sai por " + xa.saem.length + " tubos (" + xa.saem.map(function (Ra) { return Ra.t.id; }).join(", ") + "): a caixa tem uma saída só — confira o sentido dos tubos" };
if (!xa.entram.length) return { ok: false, motivo: "nenhum tubo chega neste ponto no sentido do escoamento" };
xa.entram.concat(xa.saem).forEach(function (Ra) {
if (Da) return; var Sa = Ra.t;
if (wa.temAcessorio(Sa.id)) { Da = "o tubo " + Sa.id + " tem uma peça montada nele (registro, válvula)"; return; }
var Ta = k(Sa.p1, Sa.p2), Ua = (Sa.p1.y - Sa.p2.y) / Ta, Va = x(Sa, ya), Wa = Va.lado <= 0.01 ? ya : { x: g(Va.x), z: g(Va.z) }, Xa = e(Sa.dn, 0) / 2000, Ya = Sa[t(Ra.k)];
if (Va.lado > 0.01 && Va.lado + Xa > q.captura) { Da = "o eixo do tubo " + Sa.id + " passa a " + n(Va.lado) + " cm do centro da caixa"; return; }
var Za = u(Sa.p1, Sa.p2), _a = Ra.k === "p2" ? (Wa.x - Sa.p1.x) * Za.x + (Wa.z - Sa.p1.z) * Za.z : (Sa.p2.x - Wa.x) * Za.x + (Sa.p2.z - Wa.z) * Za.z;
if (_a < Fa + q.retaMin) { Da = "o tubo " + Sa.id + " ficaria com " + n(Math.max(0, _a - Fa)) + " cm fora da caixa"; return; }
if (Ua < -p) { Da = "o tubo " + Sa.id + " sobe no sentido do escoamento: corrija o sentido dele antes"; return; }
Ra.L = _a; Ra.i0 = Ua; Ra.y = Ra.k === "p2" ? Sa.p1.y - Ua * _a : Sa.p2.y + Ua * _a; Ra.F = Wa; Ra.fixo = Ya;
});
if (Da) return { ok: false, motivo: Da };
var Ga = xa.saem[0] || null, Ha = Ga ? Math.min(D(za, Ga.t.dn), Math.max(Ga.i0, 0)) : 0, Ia = Ga ? Ga.t.p2.y + Ha * Ga.L : -Infinity, Ja = E();
xa.entram.forEach(function (Ra) {
if (Da) return;
var Sa = wa.b.HR && wa.b.HR.yMaxEntrada ? wa.b.HR.yMaxEntrada(wa.b.par, e(Ra.t.dn, 0), Aa, { tipoCaixa: Ba }) : Infinity, Ta = Ra.y;
if (Ta > Sa + p) {
var Ua = (Ra.t.p1.y - Sa) / Ra.L;
if (Ua > Ja + p) { Da = "o tubo " + Ra.t.id + " chega a " + n(Math.max(0, Aa - Ta)) + " cm do piso, e a caixa pede " + n(Aa - Sa) + " cm para passar sob a tampa: rebaixe o ramal antes"; return; }
Ca.push("o tubo " + Ra.t.id + " passa a ter " + m(Ua * 100) + "% de caimento para entrar abaixo da tampa"); Ta = Sa;
} else if (Ta < Ia) Ta = Math.max(Ta, Math.min(Ia, Sa, Ra.t.p1.y - Math.min(D(za, Ra.t.dn), Ra.i0) * Ra.L));
Ra.y = h(Ta);
});
if (Da) return { ok: false, motivo: Da };
var Ka = Math.min.apply(null, xa.entram.map(function (Ra) { return Ra.y; }));
if (Ga) { var La = Ga.t.p2.y + Ga.i0 * Ga.L; if (Ka - La > q.quedaTigre) Ka = h(La); }
xa.entram.forEach(function (Ra) { Ra.t.p2 = { x: Ra.F.x, y: Ra.y, z: Ra.F.z }; _(Ra.t, "p2"); wa.mudou[d(Ra.t.id)] = 1; });
if (Ga) {
Ga.t.p1 = { x: Ga.F.x, y: Ga.t.p1.y, z: Ga.F.z }; _(Ga.t, "p1"); wa.mudou[d(Ga.t.id)] = 1;
Ga.t.p1.y = g(Ga.t.p2.y + Ga.i0 * Ga.L);
var Ma = N(wa, d(Ga.t.id), Ka, 0); if (Ma) return { ok: false, motivo: Ma };
}
var Na = xa.caixa || { id: xa.id, peca: "caixa_inspecao", sistema: za, nova: true }; Na.x = ya.x; Na.y = g(Aa); Na.z = ya.z;
if (!xa.caixa) wa.novasPecas.push(Na); else wa.kMudou[d(Na.id)] = 2;
var Oa = R(wa, Na, Ba); if (!Oa) return { ok: false, motivo: "o motor da caixa (js/hidrede.js) não está carregado" };
if (S(Ea) && !S(Na.tipoCaixa)) {
var Pa = W(wa, ya, Na.id, Na.tipoCaixa), Qa = xa.entram.concat(xa.saem).filter(function (Ra) { return Ra.L < q.raio + q.retaMin; })[0];
if (Pa || Qa) return { ok: false, motivo: "ali a caixa tem de ser a de 0,60 m (" + Oa.naoTigre + "), e " + (Pa ? Pa.motivo : "o tubo " + Qa.t.id + " ficaria curto demais ao lado dela") };
}
return { ok: true, caixa: Na, naoTigre: Oa.naoTigre, avisos: Ca };
}
function _(wa, xa) {
if (wa.continua === xa) delete wa.continua; else if (wa.continua === "ambos") wa.continua = t(xa);
if (xa === "p2") delete wa.pecaFim; else delete wa.pecaIni;
}
function $(wa, xa) {
if (xa.passa.some(function (Ia) { return wa.temAcessorio(Ia); })) return { ok: false, motivo: "o tubo " + xa.passa[0] + " tem uma peça montada nele (registro, válvula)" };
var ya = X(wa, xa), za;
if (ya.emPe.length) return { ok: false, motivo: "um tubo em pé (" + ya.emPe.map(function (Ia) { return Ia.t.id; }).join(", ") + ") desce neste ponto: a caixa vai no pé dele, do lado de fora" };
if (!ya.saem.length) return { ok: false, motivo: ya.entram.length ? "o esgoto não sai deste ponto: ligue o tubo de saída antes" : "não há tubo deitado neste ponto" };
if (!ya.entram.length) return { ok: false, motivo: "nenhum tubo chega neste ponto no sentido do escoamento" };
var Aa = ya.entram.slice().sort(function (Ia, Ja) { return ya.saem.length ? Y(Ja, ya.saem[0]) - Y(Ia, ya.saem[0]) : 0; })[0], Ba = null;
if (Y(Aa, ya.saem[0]) >= q.desvioCurva) Ba = w(Aa.t, ya.saem[0].t);
if (!Ba) { var Ca = xa.nos.reduce(function (Ia, Ja) { return { x: Ia.x + Ja.x / xa.nos.length, z: Ia.z + Ja.z / xa.nos.length }; }, { x: 0, z: 0 }), Da = x(ya.saem[0].t, Ca); Ba = { x: Da.x, z: Da.z }; }
za = A(wa.b, Ba); if (!C(wa.b, Ba, Aa.t.p2.y, Aa.t.dn)) return { ok: false, motivo: "o tubo não está enterrado neste ponto (eixo na cota " + m(Aa.t.p2.y) + " m, piso em " + m(za) + " m)" };
xa.some.forEach(function (Ia) { wa.some[Ia] = 1; delete wa.T[Ia]; });
var Ea = V(wa, xa.sistema, ya.entram, ya.saem), Fa = W(wa, Ba, null, Ea), Ga = wa.foto();
if (!Fa) return aa(Z(wa, { entram: ya.entram, saem: ya.saem, C: Ba, sistema: xa.sistema, id: ba(wa, xa, Aa) }), "nova");
if (Fa.caixa) return da(wa, xa, Fa, Ba, Aa, Ga) || { ok: false, motivo: Fa.motivo };
if (Fa.parede) {
var Ha = ea(wa, xa, Ba, Aa, Ga, Ea); if (Ha) return Ha;
}
return { ok: false, motivo: Fa.motivo };
}
function aa(wa, xa) { if (wa.ok) wa.como = xa; return wa; }
function ba(wa, xa, ya) { return wa.o.auto ? d(ya.t.id) + "-ci" : wa.livreId("ci90-" + d(ya.t.id)); }
function ca(wa, xa) { return X(wa, { nos: xa.nos, passa: [], pontas: xa.pontas.concat(xa.passa.map(function (ya) { return { id: ya, k: "p2" }; })).concat(wa.novosTr.filter(function (ya) { return xa.passa.indexOf(wa.T[ya] && wa.T[ya]._de) >= 0; }).map(function (ya) { return { id: ya, k: "p1" }; })), some: [] }); }
function da(wa, xa, ya, za, Aa, Ba) {
var Ca = ya.caixa, Da = Ca.fonte === "peca" ? wa.peca(Ca.id) : null, Ea = null, Fa;
if (Da && !Da.nova && (wa.o.moverCaixa ? wa.o.moverCaixa(Ca.id) : true)) {
Fa = ca(wa, xa); Da = wa.peca(Ca.id);
var Ga = [], Ha = true;
wa.lista().forEach(function (Ya) { if (Ya.sistema !== Da.sistema || !s(Ya)) return; var Za = k(Ya.p2, Da) <= q.captura, _a = k(Ya.p1, Da) <= q.captura; if (Za === _a) return; if (Fa.saem[0] && Ya === Fa.saem[0].t) return; if (x(Ya, za).lado + e(Ya.dn, 0) / 2000 > q.captura) Ha = false; Ga.push({ t: Ya, k: Za ? "p2" : "p1" }); });
var Ia = Fa.entram.concat(Ga.filter(function (Ya) { return Ya.k === "p2"; })), Ja = Ga.filter(function (Ya) { return Ya.k === "p1"; }), Ka = Fa.saem[0] && k(Fa.saem[0].t.p2, Da) <= q.captura;
if (Ha && Ka && Ja.length <= 1 && !W(wa, za, Ca.id, V(wa, xa.sistema, Ia, Ja))) {
var La = d(Fa.saem[0].t.id); wa.some[La] = 1; delete wa.T[La];
Ea = Z(wa, { entram: Ia, saem: Ja, C: za, sistema: xa.sistema, caixa: Da, tipoCaixa: Da.tipoCaixa === "alvenaria" || Da.tipoCaixa === "premoldado" ? Da.tipoCaixa : null });
if (Ea.ok) return aa(Ea, "movida");
}
wa.volta(Ba);
}
Fa = ca(wa, xa); Da = Da ? wa.peca(Ca.id) : null; Aa = Fa.entram.filter(function (Ya) { return d(Ya.t.id) === d(Aa.t.id); })[0];
if (Da && Fa.entram.length === 1 && Fa.saem[0] && k(Fa.saem[0].t.p2, Da) <= q.captura) {
var Ma = u(Aa.t.p1, Aa.t.p2), Na = k(za, Da), Oa = Aa.t, Pa = (za.x - Oa.p1.x) * Ma.x + (za.z - Oa.p1.z) * Ma.z - Na, Qa = k(Oa.p1, Oa.p2), Ra = Math.max(D(Oa.sistema, Oa.dn), (Oa.p1.y - Oa.p2.y) / Qa), Sa = Fa.saem[0].t;
if (Pa > q.retaMin && !wa.temAcessorio(Oa.id) && !wa.temAcessorio(Sa.id)) {
var Ta = { x: g(Oa.p1.x + Ma.x * Pa), z: g(Oa.p1.z + Ma.z * Pa) }, Ua = h(Oa.p1.y - Ra * Pa), Va = Math.min(Sa.p2.y, h(Ua - Ra * Na * Math.SQRT2));
Oa.p2 = { x: Ta.x, y: Ua, z: Ta.z }; _(Oa, "p2"); Sa.p1 = { x: Ta.x, y: Ua, z: Ta.z }; _(Sa, "p1"); wa.mudou[d(Oa.id)] = 1; wa.mudou[d(Sa.id)] = 1; Sa.p2.y = Math.max(Va, Sa.p2.y);
var Wa = N(wa, d(Sa.id), Ua, 0);
if (!Wa && !B(wa.b, Ta).dentro) { wa.kMudou[d(Da.id)] = 1; var Xa = R(wa, Da, Da.tipoCaixa); return { ok: true, caixa: Da, como: "entra45", naoTigre: Xa && Xa.naoTigre, avisos: [] }; }
}
wa.volta(Ba);
}
if (ya.encosta) { Fa = ca(wa, xa); Ea = Z(wa, { entram: Fa.entram, saem: Fa.saem, C: za, sistema: xa.sistema, id: ba(wa, xa, Aa) }); if (Ea.ok) { Ea.avisos.push("ficou a " + n(ya.d) + " cm da caixa " + (Ca.nome || Ca.id)); return aa(Ea, "nova"); } wa.volta(Ba); }
return null;
}
function ea(wa, xa, ya, za, Aa, Ba) {
var Ca = u(za.t.p1, za.t.p2), Da = 0.05, Ea = 0.80;
for (var Fa = Da; Fa <= Ea + p; Fa += Da) {
var Ga = { x: g(ya.x + Ca.x * Fa), z: g(ya.z + Ca.z * Fa) }; if (W(wa, Ga, null, Ba)) continue;
var Ha = ca(wa, xa), Ia = Ha.saem[0].t, Ja = M(wa, Ia.p2, Ia.sistema), Ka = { x: g(Ia.p2.x + Ca.x * Fa), z: g(Ia.p2.z + Ca.z * Fa) };
var La = !Ja && !wa.lista().some(function (Na) { return Na !== Ia && Na.sistema === Ia.sistema && (l(Na.p1, Ia.p2) <= q.no || l(Na.p2, Ia.p2) <= q.no); }) && !O(wa, Ia.p2, Ia.sistema);
if (Ja && (Ja.fonte !== "peca" || k(Ka, Ja) + e(Ia.dn, 0) / 2000 > q.captura)) break;
if (!Ja && !La) break;
if (wa.temAcessorio(Ia.id)) break;
Ia.p1.x = g(Ia.p1.x + Ca.x * Fa); Ia.p1.z = g(Ia.p1.z + Ca.z * Fa); Ia.p2.x = Ka.x; Ia.p2.z = Ka.z;
var Ma = Z(wa, { entram: Ha.entram, saem: Ha.saem, C: Ga, sistema: xa.sistema, id: ba(wa, xa, Ha.entram[0]) });
if (Ma.ok) { if (Ja) wa.kMudou[Ja.id] = 1; Ma.avisos.push("a caixa ficou " + n(Fa) + " cm além do canto, para não encostar na parede"); return aa(Ma, "nova"); }
wa.volta(Aa); break;
}
return null;
}
function fa(wa, xa) {
if (xa.passa.some(function (La) { return wa.temAcessorio(La); })) return { ok: false, motivo: "o tubo " + xa.passa[0] + " tem uma peça montada nele" };
var ya = X(wa, xa), za = b("BimInst", "./biminst.js"), Aa = za && za.PECAS ? za.PECAS.caixa_sifonada : null; if (!Aa) return { ok: false, motivo: "a caixa sifonada não está no catálogo carregado" };
if (ya.saem.length !== 1) return { ok: false, motivo: ya.saem.length ? "o esgoto sai por mais de um tubo" : "o esgoto não sai deste ponto: ligue o tubo de saída antes" };
if (!ya.entram.length && !ya.emPe.length) return { ok: false, motivo: "nenhum tubo chega neste ponto no sentido do escoamento" };
var Ba = ya.entram.slice().sort(function (La, Ma) { return Y(Ma, ya.saem[0]) - Y(La, ya.saem[0]); })[0], Ca = Ba && Y(Ba, ya.saem[0]) >= q.desvioCurva ? w(Ba.t, ya.saem[0].t) : null;
if (!Ca) Ca = { x: xa.nos[0].x, z: xa.nos[0].z };
var Da = ya.saem[0].t.p1.y, Ea = ga(wa, Ca, Da), Fa = e(Aa.prof, 0); if (Ea == null) return { ok: false, motivo: "não achei o piso acima deste ponto para a grelha da caixa" };
if (Ea - Da > Fa) return { ok: false, motivo: "o tubo está " + n(Ea - Da) + " cm abaixo do piso, e a caixa sifonada com prolongador chega a " + n(Fa) + " cm" };
if (Ea - Da < 0.10) return { ok: false, motivo: "o tubo está a " + n(Ea - Da) + " cm do piso: não há altura para a caixa sifonada" };
xa.some.forEach(function (La) { wa.some[La] = 1; delete wa.T[La]; });
Ca = { x: g(Ca.x), z: g(Ca.z) }; var Ga = null;
ya.entram.concat(ya.saem).forEach(function (La) {
var Ma = La.t, Na = x(Ma, Ca), Oa = k(Ma.p1, Ma.p2), Pa = (Ma.p1.y - Ma.p2.y) / Oa, Qa; if (Ga) return;
if (wa.temAcessorio(Ma.id)) { Ga = "o tubo " + Ma.id + " tem uma peça montada nele"; return; }
if (Na.lado > 0.01) { Ga = "o eixo do tubo " + Ma.id + " passa a " + n(Na.lado) + " cm do centro da caixa"; return; }
Qa = La.k === "p2" ? Na.s : Na.L - Na.s; if (Qa < e(Aa.captura, 0) + 0.05) { Ga = "o tubo " + Ma.id + " ficaria curto demais ao lado da caixa"; return; }
if (La.k === "p2") Ma.p2 = { x: Ca.x, y: h(Ma.p1.y - Pa * Qa), z: Ca.z }; else Ma.p1 = { x: Ca.x, y: g(Ma.p2.y + Pa * Qa), z: Ca.z };
_(Ma, La.k); wa.mudou[d(Ma.id)] = 1;
});
if (Ga) return { ok: false, motivo: Ga };
var Ha = ya.entram.map(function (La) { return La.t.p2.y; }), Ia = Ha.length ? N(wa, d(ya.saem[0].t.id), Math.min(ya.saem[0].t.p1.y, Math.min.apply(null, Ha)), 0) : null; if (Ia) return { ok: false, motivo: Ia };
var Ja = e(ya.saem[0].t.dn, 0), Ka = { id: wa.livreId("cs-" + d(ya.saem[0].t.id)), peca: "caixa_sifonada", sistema: "esgoto", dn: Ja > 50 || ya.entram.length > 2 ? "150x185x75" : "100x100x50", x: Ca.x, y: g(Ea), z: Ca.z, nova: true };
wa.novasPecas.push(Ka); return { ok: true, caixa: Ka, como: "nova", avisos: [] };
}
function ga(wa, xa, ya) {
var za = b("HidNivel", "./hidnivel.js"), Aa = [wa.b.yRef]; c(wa.b.estado && wa.b.estado.familias).forEach(function (Ca) { Aa.push(e(Ca.y, 0)); });
var Ba = Aa.filter(function (Ca) { return Ca > ya; }).sort(function (Ca, Da) { return Ca - Da; })[0]; if (Ba == null) return null;
try { return za ? e(za.em(wa.b.estado, xa, wa.b.yRef > ya && Math.abs(wa.b.yRef - Ba) < 0.6 ? wa.b.yRef : Ba, wa.b.par).y, Ba) : Ba; } catch (Ca) { return Ba; }
}
function ha(wa, xa) {
var ya = X(wa, xa); if (ya.saem.length !== 1) return { ok: false, motivo: ya.saem.length ? "o esgoto sai por mais de um tubo" : "o esgoto não sai deste ponto: ligue o tubo de saída antes" };
var za = b("HidFamilias", "./hidfamilias.js"), Aa = b("Familia", "./familia.js"), Ba = za && za.porId ? za.porId("hid-caixa-gordura") : null, Ca = ya.saem[0].t; if (!Ba || !wa.aval) return { ok: false, motivo: "a caixa de gordura não está no catálogo carregado" };
var Da = c(Ba.tipos)[0], Ea = wa.aval("hid-caixa-gordura", Da.id, {}), Fa = c(Ea && Ea.conectores), Ga = Fa.filter(function (fb) { return fb.id === "entrada"; })[0], Ha = Fa.filter(function (fb) { return fb.id === "saida"; })[0];
if (!Ga || !Ha) return { ok: false, motivo: "a caixa de gordura do catálogo não tem as bocas marcadas" };
if (wa.temAcessorio(Ca.id)) return { ok: false, motivo: "o tubo " + Ca.id + " tem uma peça montada nele" };
var Ia = e(Ga.dn, 0), Ja = ya.entram.concat(ya.saem).filter(function (fb) { return fb.k === "p2" ? e(fb.t.dn, 0) > Ia : false; })[0]; if (Ia && Ja) return { ok: false, motivo: "o tubo " + Ja.t.id + " é DN " + Ja.t.dn + " e a boca de entrada dela é DN " + Ia };
var Ka = u(Ca.p1, Ca.p2), La = k(Ca.p1, Ca.p2), Ma = (Ca.p1.y - Ca.p2.y) / La, Na = e(Ha.x, 0) - e(Ga.x, 0), Oa = 0.20, Pa = Math.abs(e(Ga.x, 0));
if (Ma < -p) return { ok: false, motivo: "o tubo " + Ca.id + " sobe no sentido do escoamento: corrija o sentido dele antes" };
if (La < Oa + Na + Oa) return { ok: false, motivo: "o tubo " + Ca.id + " tem " + m(La) + " m, e a caixa com as duas ligações pede " + m(Oa + Na + Oa) + " m" };
var Qa = null, Ra; for (Ra = Oa + Pa; Ra <= La - Oa - (Na - Pa) + p; Ra += 0.05) { var Sa = { x: g(Ca.p1.x + Ka.x * Ra), z: g(Ca.p1.z + Ka.z * Ra) }; if (!ia(wa, Sa)) { Qa = Sa; break; } }
if (!Qa) return { ok: false, motivo: ia(wa, { x: Ca.p1.x + Ka.x * (Oa + Pa), z: Ca.p1.z + Ka.z * (Oa + Pa) }) || "não há lugar no tubo " + Ca.id };
var Ta = A(wa.b, Qa), Ua = { x: g(Qa.x - Ka.x * Pa), z: g(Qa.z - Ka.z * Pa) }, Va = { x: g(Qa.x + Ka.x * (Na - Pa)), z: g(Qa.z + Ka.z * (Na - Pa)) }, Wa = g(Ca.p1.y - Ma * k(Ca.p1, Ua)), Xa = g(Ta + e(Ga.y, 0) - Wa), Ya = e(Ga.y, 0) - e(Ha.y, 0);
if (Xa < -0.005) return { ok: false, motivo: "o tubo chega a " + n(Ta - Wa) + " cm do piso, e a boca da caixa fica a " + n(-e(Ga.y, 0)) + " cm: rebaixe o ramal antes" };
Xa = Math.max(0, Xa); var Za = wa.aval("hid-caixa-gordura", Da.id, { Prolongador: Xa }), _a = c(Za && Za.conectores).filter(function (fb) { return fb.id === "entrada"; })[0];
if (Xa > 0.005 && !(_a && Math.abs(e(Ga.y, 0) - e(_a.y, 0) - Xa) < 1e-3)) return { ok: false, motivo: "este modelo de caixa de gordura não tem prolongador para descer " + n(Xa) + " cm" };
var $a = wa.livreId("cg-" + d(Ca.id)), ab = i(Ca), bb = wa.livreId(d(Ca.id) + "-cg"); ab.id = bb; ab._de = d(Ca.id); ab.p1 = { x: Va.x, y: g(Wa - Ya), z: Va.z }; delete ab.pecaIni; if (ab.continua === "p1") delete ab.continua; else if (ab.continua === "ambos") ab.continua = "p2";
Ca.p2 = { x: Ua.x, y: Wa, z: Ua.z }; _(Ca, "p2"); wa.T[bb] = ab; wa.novosTr.push(bb); wa.mudou[d(Ca.id)] = 1; wa.mudou[bb] = 1;
var cb = e(Ha.dn, 0); if (cb && e(ab.dn, 0) < cb) { ab.dn = cb; }
var db = ab.p1.y; ab.p1.y = g(ab.p2.y + Math.max(Ma, D("esgoto", ab.dn)) * k(ab.p1, ab.p2)); var eb = N(wa, bb, db, 0); if (eb) return { ok: false, motivo: eb };
wa.novasFam.push({ id: $a, famId: "hid-caixa-gordura", tipoId: Da.id, x: Qa.x, y: g(Ta), z: Qa.z, rotY: g(Math.atan2(-Ka.z, Ka.x)), inst: Xa > 0.005 ? { Prolongador: Xa } : {} });
return { ok: true, caixa: { id: $a, x: Qa.x, y: Ta, z: Qa.z, familia: true, prolongador: Xa }, como: "nova", avisos: (cb && e(Ca.dn, 0) < cb ? ["o tubo que sai dela passa a DN " + cb + " (a boca de saída)"] : []).concat(ya.entram.length && Y(ya.entram[0], { t: Ca }) >= q.desvioCurva ? ["as bocas dela são em linha: a curva fica antes da caixa"] : []) };
}
function ia(wa, xa) {
var ya = W(wa, xa, null, "CG"); if (!ya) return null; if (ya.dentro) return ya.motivo.replace("caixa de inspeção é", "caixa de gordura é");
return ya.motivo;
}
var ja = {
inspecao: { nome: "Caixa de inspeção", curto: "caixa de inspeção", plural: "caixas de inspeção", sistemas: { esgoto: 1 }, fazer: $ },
gordura: { nome: "Caixa de gordura", curto: "caixa de gordura", plural: "caixas de gordura", sistemas: { esgoto: 1 }, fazer: ha },
sifonada: { nome: "Caixa sifonada", curto: "caixa sifonada", plural: "caixas sifonadas", sistemas: { esgoto: 1 }, fazer: fa },
areia: { nome: "Caixa de areia (pluvial)", curto: "caixa de areia", plural: "caixas de areia", sistemas: { pluvial: 1 }, fazer: $ }
};
var ka = ["inspecao", "gordura", "sifonada", "areia"];
function la(wa, xa, ya, za, Aa) {
var Ba = ja[za], Ca = ya.nos[0]; if (!Ba.sistemas[ya.sistema]) return za === "areia" ? "a caixa de areia é da rede de água pluvial" : (ya.sistema === "pluvial" ? "a rede é de água pluvial: ali vai a caixa de areia" : "não é da rede de " + ya.sistema);
var Da = B(xa.b, Ca), Ea = ya.pontas.reduce(function (Ga, Ha) { var Ia = xa.T[Ha.id]; return Ia && Ha.k === "p2" ? Math.max(Ga, e(Ia.dn, 0)) : Ga; }, 0), Fa;
if (za === "sifonada") {
if (!Da.dentro && xa.b.temCasa) return "a caixa sifonada é do piso do cômodo, e este ponto fica fora da edificação";
Fa = K(wa.estado, wa.avaliarFam, ya.pontas.filter(function (Ga) { return Ga.k === "p2"; }).map(function (Ga) { return Ga.id; }), Aa);
if (Fa.bacia) return "recebe a bacia sanitária: o esgoto dela vai direto ao tubo de queda ou à caixa de inspeção";
if (Ea > 50) return "o tubo que chega é DN " + Ea + ", e as entradas dela são para ramal de descarga até DN 50";
return null;
}
if (Da.dentro) return "o ponto fica dentro da edificação: " + Ba.curto + " é da área externa";
if (za === "gordura") {
Fa = K(wa.estado, wa.avaliarFam, ya.pontas.filter(function (Ga) { return Ga.k === "p2"; }).map(function (Ga) { return Ga.id; }).concat(ya.passa), Aa);
if (Fa.bacia) return "o ramal traz a bacia sanitária: a caixa de gordura recebe só a cozinha (NBR 8160:1999, 5.1.5.1)";
if (Fa.aparelhos.length && !Fa.pia) return "o ramal não traz a pia da cozinha: a caixa de gordura é só para ela (NBR 8160:1999, 5.1.5.1)";
}
return null;
}
function ma(wa, xa, ya, za) {
za = za || {}; var Aa = ja[ya]; if (!Aa) return { ok: false, motivo: "tipo de caixa desconhecido" };
var Ba = L(wa, za); Ba.aval = wa.avaliarFam; var Ca = b("BimInst", "./biminst.js"), Da = za.rede || null, Ea = [], Fa = [];
if (!Da && !za.auto) { try { Da = Ca.rede(wa.estado, wa.avaliarFam); } catch (Ha) { Da = null; } }
c(xa).forEach(function (Ha) {
var Ia = Ba.foto(), Ja = la(wa, Ba, Ha, ya, Da), Ka = Ja ? { ok: false, motivo: Ja } : null;
if (!Ka) { try { Ka = Aa.fazer(Ba, Ha); } catch (Ma) { Ka = { ok: false, motivo: "não consegui montar a caixa (" + (Ma && Ma.message ? Ma.message : Ma) + ")" }; } }
if (Ka.ok) { var La = P(Ba); if (La) Ka = { ok: false, motivo: La }; }
if (Ka.ok) Ea.push({ id: d(Ka.caixa.id), como: Ka.como, vertice: Ha, avisos: c(Ka.avisos), naoTigre: Ka.naoTigre || null });
else { Ba.volta(Ia); Fa.push({ vertice: Ha, ponto: Ha.nos[0], motivo: Ka.motivo }); }
});
if (!Ea.length) return { ok: false, motivo: Fa.length ? Fa[0].motivo : "nenhuma conexão da seleção pode virar caixa", recusas: Fa, caixas: [], ops: [] };
Object.keys(Ba.kMudou).forEach(function (Ha) {
var Ia = Ba.K[Ha]; if (!Ia || Ia.peca !== "caixa_inspecao") return; var Ja = e(Ia.prof, 0), Ka = Ia.tipoCaixa;
if (R(Ba, Ia, Ka === "tigre" ? "tigre" : Ka) && Ba.kMudou[Ha] !== 2) Ia.prof = Math.max(Ja, Ia.prof);
});
var Ga = oa(wa, Ba, za); pa(wa, Ba, Ga.ops);
return { ok: true, ops: Ga.ops, caixas: Ea.map(function (Ha) { var Ia = Ba.peca(Ha.id), Ja = Ba.novasFam.filter(function (Ka) { return Ka.id === Ha.id; })[0]; Ha.peca = Ia ? i(Ia) : null; Ha.familia = Ja ? i(Ja) : null; return Ha; }), recusas: Fa, mudados: Ga.mudados, apagados: Ga.apagados, desceram: Ga.desceram, texto: na(ya, Ea, Fa, Ga) };
}
function na(wa, xa, ya, za) {
var Aa = ja[wa], Ba = xa.filter(function (Fa) { return Fa.como === "nova"; }).length, Ca = xa.filter(function (Fa) { return Fa.como === "movida"; }).length, Da = xa.filter(function (Fa) { return Fa.como === "entra45"; }).length, Ea = [];
if (Ba) Ea.push(Ba + " " + (Ba === 1 ? Aa.curto + " no lugar da conexão" : Aa.plural + " no lugar das conexões"));
if (Ca) Ea.push(Ca === 1 ? "a caixa que já estava perto foi para o canto" : Ca + " caixas que já estavam perto foram para o canto");
if (Da) Ea.push(Da === 1 ? "o ramal passa a entrar a 45° na caixa que já estava perto" : Da + " ramais passam a entrar a 45° nas caixas que já estavam perto");
if (za.desceram.length) Ea.push("a rede depois dela desce até " + String(Math.max(1, Math.round(Math.max.apply(null, za.desceram.map(function (Fa) { return Fa.mm; }))))) + " mm para manter o caimento");
xa.forEach(function (Fa) { Fa.avisos.forEach(function (Ga) { Ea.push(Ga); }); });
if (ya.length) Ea.push((ya.length === 1 ? "1 ponto fica como está: " : ya.length + " pontos ficam como estão: ") + ya[0].motivo);
return Ea.join("; ");
}
function oa(wa, xa, ya) {
var za = b("BimInst", "./biminst.js"), Aa = {}, Ba = [], Ca = [], Da = [], Ea = [];
(function Fa(Ga) { c(Ga).forEach(function (Ha) { if (!Ha) return; if (Ha.op === "lote") Fa(Ha.ops); else if (Ha.op === "trecho") Aa[d(Ha.id)] = Ha; else if (Ha.op === "acessorio" && Ha.novoId != null) delete Aa[d(Ha.novoId)]; }); })(wa.ops);
Object.keys(xa.some).forEach(function (Fa) { Ba.push({ op: "apagar", id: Fa }); Da.push(Fa); });
Object.keys(xa.mudou).forEach(function (Fa) {
var Ga = xa.T[Fa], Ha = xa.G0[Fa]; if (!Ga || xa.some[Fa]) return;
if (Ha && !Ha.inv && l(Ha.p1, Ga.p1) < 1e-6 && l(Ha.p2, Ga.p2) < 1e-6) return;
var Ia = Aa[Ga._de || Fa], Ja = Ia ? i(Ia) : (za && za.opDoTrecho ? za.opDoTrecho(Ga) : { op: "trecho", sistema: Ga.sistema, material: Ga.material, dn: Ga.dn });
Ja.op = "trecho"; Ja.id = Fa; Ja.dn = Ga.dn; Ja.p1 = { x: g(Ga.p1.x), y: g(Ga.p1.y), z: g(Ga.p1.z) }; Ja.p2 = { x: g(Ga.p2.x), y: g(Ga.p2.y), z: g(Ga.p2.z) };
["continua", "pecaIni", "pecaFim"].forEach(function (Ka) { if (Ga[Ka] != null) Ja[Ka] = Ga[Ka]; else delete Ja[Ka]; });
if (!ya.auto) r.forEach(function (Ka) { delete Ja[Ka]; });
Ba.push(Ja); Ca.push(Fa);
if (Ha && Ha.p2.y - Ga.p2.y > 5e-5 && k(Ha.p2, Ga.p2) < 1e-6) Ea.push({ id: Fa, mm: (Ha.p2.y - Ga.p2.y) * 1000 });
});
Object.keys(xa.kMudou).forEach(function (Fa) {
var Ga = xa.K[Fa], Ha = c(xa.b.estado.instalacoes && xa.b.estado.instalacoes.pecas).filter(function (Ka) { return d(Ka.id) === Fa; })[0]; if (!Ga || !Ha) return;
if (xa.kMudou[Fa] === 2) Ba.push({ op: "mover", id: Fa, cx: Ga.x, cz: Ga.z });
var Ia = { op: "instAlterar", id: Fa }, Ja = false; if (Math.abs(e(Ha.prof, 0) - e(Ga.prof, 0)) > 5e-5) { Ia.prof = Ga.prof; Ja = true; } if (Ha.tipoCaixa !== Ga.tipoCaixa) { Ia.tipoCaixa = Ga.tipoCaixa; Ia.tampa = Ga.tampa; Ja = true; }
if (Ja) Ba.push(Ia); if (Ja || xa.kMudou[Fa] === 2) Ca.push(Fa);
});
xa.novasPecas.forEach(function (Fa) {
var Ga = { op: "peca", id: Fa.id, peca: Fa.peca, sistema: Fa.sistema, x: Fa.x, y: Fa.y, z: Fa.z }; if (Fa.dn) Ga.dn = Fa.dn; if (Fa.prof != null) Ga.prof = Fa.prof; if (Fa.tipoCaixa) Ga.tipoCaixa = Fa.tipoCaixa; if (Fa.tampa && Fa.tampa !== "pvc") Ga.tampa = Fa.tampa;
Ba.push(Ga);
});
xa.novasFam.forEach(function (Fa) { Ba.push({ op: "familia", id: Fa.id, famId: Fa.famId, tipoId: Fa.tipoId, x: Fa.x, y: Fa.y, z: Fa.z, rotY: Fa.rotY, inst: Fa.inst }); });
return { ops: Ba, mudados: Ca, apagados: Da, desceram: Ea };
}
function pa(wa, xa, ya) {
var za = {}; xa.b.caixas.forEach(function (Aa) { var Ba = /^(CI|CG|CP)-(\d+)/.exec(d(Aa.nome)); if (Ba) za[Ba[1]] = Math.max(za[Ba[1]] || 0, Number(Ba[2])); });
ya.forEach(function (Aa) { if (Aa.op !== "peca" || Aa.peca !== "caixa_inspecao") return; var Ba = Aa.sistema === "pluvial" ? "CP" : "CI", Ca = (za[Ba] || 0) + 1; za[Ba] = Ca; Aa.nome = Ba + "-" + (Ca < 10 ? "0" : "") + Ca; });
}
function qa(wa, xa, ya) {
return ka.map(function (za) {
var Aa = ja[za], Ba = c(xa).length ? ma(wa, xa, za, ya) : { ok: false, motivo: "nenhuma conexão de esgoto ou pluvial na seleção" };
return { id: za, nome: Aa.nome, cabe: !!Ba.ok, motivo: Ba.ok ? (Ba.recusas.length ? Ba.texto : null) : Ba.motivo, n: Ba.ok ? Ba.caixas.length : 0, proposta: Ba };
});
}
var ra = "ABNT NBR 8160:1999, 4.2.6.2";
function sa(wa, xa) {
return F(wa.estado, xa).filter(G).map(function (ya) {
return { canto: ya, ids: ya.ids, ponto: { x: ya.ponto.x, y: ya.y, z: ya.ponto.z }, titulo: "Canto de 90° enterrado sem caixa de inspeção", fonte: ra,
texto: "O esgoto DN " + ya.dn + " vira " + Math.round(ya.desvio) + "° na horizontal, enterrado e fora da casa (" + ya.ids.join(", ") + "), só com " + (ya.meio.length ? "as curvas" : "o joelho") + ".",
porque: "Na rede enterrada a mudança de direção é feita em caixa de inspeção: sem ela não há por onde desentupir o canto." };
});
}
function ta(wa, xa, ya) { return ma(wa, [I(wa.estado, xa)], "inspecao", ya); }
function ua(wa) {
var xa = { feitos: [], recusas: [], manuais: [] }, ya = {}, za = {}, Aa = b("BimEdit", "./bimedit.js"), Ba = wa.aplicar || (Aa ? function (La) { return Aa.aplicar(La); } : null); if (!Ba) return xa;
function Ca(La, Ma) { c(La).forEach(function (Na) { if (!Na) return; if (Na.op === "lote") Ca(Na.ops, Ma); else Ma(Na, La); }); }
function Da() { ya = {}; Ca(wa.ops, function (La, Ma) { if (La.id == null) return; if (La.op === "trecho" || La.op === "peca") ya[d(La.id)] = { op: La, L: Ma }; else if (La.op === "apagar") delete ya[d(La.id)]; }); }
Ca(wa.opsModelo, function (La) { if (La.op === "trecho" && La.id != null) za[d(La.id)] = La; });
Da();
function Ea(La) { var Ma = (ya[La] && ya[La].op) || za[La]; return !!ya[La] || !!(Ma && (Ma.amb != null || Ma.rede != null || Ma.kit != null || Ma.predio != null)); }
function Fa(La) { return Ba(c(wa.opsModelo).concat([{ op: "lote", id: "previa-caixa90", ops: La }])); }
var Ga = Fa(wa.ops), Ha = { parametros: wa.parametros, auto: true, moverCaixa: function (La) { return !!ya[La]; } }, Ia = F(Ga, Ha).filter(G);
Ia = Ia.filter(function (La) { var Ma = La.ids.filter(function (Na) { return !Ea(Na); }); if (Ma.length) xa.manuais.push({ canto: La, ids: Ma }); return !Ma.length; });
if (!Ia.length) return xa;
Ia.forEach(function (La) {
var Ma = F(Ga, Ha).filter(function (Sa) { return Sa.ids.join("|") === La.ids.join("|"); })[0]; if (!Ma) return;
var Na = { estado: Ga, avaliarFam: wa.avaliarFam, ops: c(wa.opsModelo).concat([{ op: "lote", id: "plano", ops: wa.ops }]) }, Oa = ta(Na, Ma, Ha);
if (!Oa.ok) { xa.recusas.push({ canto: Ma, motivo: Oa.motivo }); return; }
var Pa = Oa.mudados.filter(function (Sa) { return !Ea(Sa) && !ya[Sa] && !(Ga.instalacoes.pecas || []).some(function (Ta) { return d(Ta.id) === Sa; }); })[0];
if (Pa) { xa.recusas.push({ canto: Ma, motivo: "a caixa mudaria a cota do tubo " + Pa + ", desenhado à mão" }); return; }
Ja(Oa.ops, Ma);
var Qa = Fa(c(wa.ops).concat(Oa.ops)), Ra = wa.conferir ? wa.conferir(Ga, Qa) : null; if (Ra) { xa.recusas.push({ canto: Ma, motivo: Ra }); return; }
Ka(Oa.ops); Da(); Ga = Fa(wa.ops);
xa.feitos.push({ canto: Ma, caixas: Oa.caixas, texto: Oa.texto });
});
return xa;
function Ja(La, Ma) {
var Na = Ma.ids.map(function (Ra) { return (ya[Ra] && ya[Ra].op) || za[Ra]; }).filter(Boolean), Oa = Na.filter(function (Ra) { return Ra.rede != null; })[0], Pa = Na.filter(function (Ra) { return Ra.amb != null; })[0], Qa = Na.filter(function (Ra) { return Ra.predio != null; })[0];
La.forEach(function (Ra) { if (Ra.op !== "peca") return; if (Oa) { Ra.rede = Oa.rede; Ra.redeParte = "caixa90"; } else if (Pa) { Ra.amb = Pa.amb; Ra.ambParte = "caixa90"; } if (Qa && !Oa) { Ra.predio = Qa.predio; Ra.predioParte = "caixa90"; } });
}
function Ka(La) {
var Ma = {}; Ca(wa.opsModelo, function (Na) { if (Na.id != null) Ma[d(Na.id)] = Na.op !== "apagar"; });
La.forEach(function (Na) {
var Oa = ya[d(Na.id)];
if (Na.op === "trecho" && Oa && Oa.op.op === "trecho") { Oa.op.p1 = Na.p1; Oa.op.p2 = Na.p2; ["continua", "pecaIni", "pecaFim"].forEach(function (Qa) { if (Na[Qa] != null) Oa.op[Qa] = Na[Qa]; else delete Oa.op[Qa]; }); return; }
if (Na.op === "apagar" && Oa) { var Pa = Oa.L.indexOf(Oa.op); if (Pa >= 0) Oa.L.splice(Pa, 1); if (!Ma[d(Na.id)]) return; }
if (Na.op === "instAlterar" && Oa && Oa.op.op === "peca") { if (Na.prof != null) Oa.op.prof = Na.prof; if (Na.tipoCaixa) { Oa.op.tipoCaixa = Na.tipoCaixa; if (Na.tampa && Na.tampa !== "pvc") Oa.op.tampa = Na.tampa; else delete Oa.op.tampa; } return; }
if (Na.op === "mover" && Oa && Oa.op.op === "peca") { Oa.op.x = Na.cx; Oa.op.z = Na.cz; return; }
wa.ops.push(Na);
});
}
}
var va = { VERSAO: 1, GEO: q, TIPOS: ja, ORDEM: ka, FONTE: ra, cantos: F, cobra: G, vertices: J, verticeDoCanto: I, montante: K, opcoes: qa, propor: ma, proporCanto: ta, achados: sa, automatico: ua,
_int: { base: z, oficina: L, ligarNaCaixa: Z, comecaEm: N, assentar: P, acertarCaixa: R, tubosDa: Q, semLugar: W, emOps: oa, tampaEm: A, dentro: B, noEixo: x, cruza: w, deitado: s, verticeDe: H, caixaEm: M, bocaFixa: O, partes: X, tirarFim: _, imin: D, iMaxima: E } };
a.HidCaixa90 = va;
if (typeof module !== "undefined" && module.exports) module.exports = va;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
