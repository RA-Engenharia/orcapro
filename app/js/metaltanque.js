/*RA:c77baba46ea3630b821a00fa05fb1d90:5e0e01d24d31d29a68540a06539fb35d*/
(function (a) {
"use strict";
function b(ua, va) {
if (a[ua]) return a[ua];
if (typeof require === "function") { try { return require(va); } catch (wa) {} }
return null;
}
function c() { return b("AcoTanque", "./acotanque.js"); }
function d() { return b("BimMetal", "./metalpeca.js"); }
function e() { return b("MetalCriar", "./metalcriar.js"); }
function f() { return b("PerfisAco", "./perfisaco.js"); }
function g(ua, va) { if (ua == null || ua === "") return va; var wa = Number(String(ua).replace(",", ".")); return isFinite(wa) ? wa : va; }
function h(ua) { return ua == null ? ua : JSON.parse(JSON.stringify(ua)); }
function i(ua) { return Array.isArray(ua) ? ua : []; }
function j(ua) { return Math.round(ua * 100) / 100; }
function k(ua) { return Math.round(ua * 1e4) / 1e4; }
function l(ua, va) { va = va == null ? 2 : va; return (Math.round(g(ua, 0) * Math.pow(10, va)) / Math.pow(10, va)).toFixed(va).replace(".", ","); }
function m(ua, va) { return [ua[0] + va[0], ua[1] + va[1], ua[2] + va[2]]; }
function n(ua, va) { return [ua[0] - va[0], ua[1] - va[1], ua[2] - va[2]]; }
function o(ua, va) { return [ua[0] * va, ua[1] * va, ua[2] * va]; }
function p(ua, va) { return ua[0] * va[0] + ua[1] * va[1] + ua[2] * va[2]; }
function q(ua, va) { return [ua[1] * va[2] - ua[2] * va[1], ua[2] * va[0] - ua[0] * va[2], ua[0] * va[1] - ua[1] * va[0]]; }
function r(ua) { return Math.sqrt(p(ua, ua)); }
function s(ua) { var va = r(ua); return va > 1e-12 ? o(ua, 1 / va) : [1, 0, 0]; }
function t(ua, va) { var wa = Math.cos(va), xa = Math.sin(va); return [ua[0] * wa + ua[2] * xa, ua[1], -ua[0] * xa + ua[2] * wa]; }
function u(ua, va, wa) { var xa = []; for (var ya = 0; ya < va; ya++) { var za = (wa || 0) + 2 * Math.PI * ya / va; xa.push([ua * Math.cos(za), ua * Math.sin(za)]); } return xa; }
function v(ua, va, wa) { var xa = va * Math.PI / 180; return [ua * Math.cos(xa), wa, -ua * Math.sin(xa)]; }
function w(ua) { var va = ua * Math.PI / 180; return [Math.cos(va), 0, -Math.sin(va)]; }
function x(ua) { var va = ua * Math.PI / 180; return [-Math.sin(va), 0, -Math.cos(va)]; }
var y = [0, 1, 0], z = Math.PI / 180;
function A(ua, va, wa, xa) {
var ya = g(wa, 0) * z, za = { ops: [], pecas: [], cont: {}, avisos: [], lig: "tq-" + xa };
za.W = function (Aa) { return m(va, t(Aa, ya)); };
za.D = function (Aa) { return t(Aa, ya); };
za.nova = function (Aa, Ba, Ca) {
if (!Aa || Aa.erro) { za.avisos.push((Ba || "peça") + ": " + (Aa ? Aa.erro : "falhou")); return null; }
Aa.id = String(ua()); za.pecas.push(Aa); za.ops.push({ op: "criar", id: Aa.id, caixa: Aa });
if (Ca) za.cont[Ca] = (za.cont[Ca] || 0) + 1;
return Aa;
};
za.tubo = function (Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha) {
return za.nova(d().perfil({ origem: za.W(Aa), ex: za.D(Ba), ey: za.D(Ca), perfil: { forma: "tubo-circ", D: k(Da), t: Math.max(0.0015, Ea) }, L: Fa, papel: Ga.papel, ifc: Ga.ifc || "IFCPLATE", aco: Ga.aco || "ASTM A36", lig: Ga.semLig ? null : za.lig, nome: Ga.nome }), Ga.nome, Ha);
};
za.coroa = function (Aa, Ba, Ca, Da, Ea, Fa, Ga) {
var Ha = u(Ba, Ga || 72), Ia = Ca > 0 ? [u(Ca, Ga || 72).reverse()] : [];
return za.nova(d().chapa({ origem: za.W([0, Aa, 0]), ex: za.D([1, 0, 0]), ey: za.D([0, 0, 1]), t: Da, contorno: Ha, recortes: Ia, papel: Ea.papel, aco: Ea.aco || "ASTM A36", lig: za.lig, nome: Ea.nome }), Ea.nome, Fa);
};
za.plana = function (Aa, Ba, Ca, Da, Ea) {
var Fa = Aa[0], Ga = s(n(Aa[1], Fa)), Ha = null;
for (var Ia = 2; Ia < Aa.length && !Ha; Ia++) { var Ja = q(n(Aa[1], Fa), n(Aa[Ia], Fa)); if (r(Ja) > 1e-9) Ha = s(Ja); }
if (!Ha) return null;
if (Ca && p(Ha, Ca) < 0) Ha = o(Ha, -1);
var Ka = q(Ha, Ga), La = Aa.map(function (Ma) { var Na = n(Ma, Fa); return [p(Na, Ga), p(Na, Ka)]; });
return za.nova(d().chapa({ origem: za.W(Fa), ex: za.D(Ga), ey: za.D(Ka), t: Ba, contorno: La, papel: Da.papel, aco: Da.aco || "ASTM A36", lig: Da.semLig ? null : za.lig, nome: Da.nome, furos: Da.furos }), Da.nome, Ea);
};
za.barraEixo = function (Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = s(n(Ba, Aa)), Ha = n(Da, o(Ga, p(Da, Ga))); if (r(Ha) < 1e-6) Ha = Math.abs(Ga[1]) < 0.9 ? y : [1, 0, 0]; Ha = s(Ha);
return za.nova(d().perfil({ origem: za.W(Aa), ex: za.D(Ga), ey: za.D(Ha), perfil: Ca.forma ? Ca : null, cat: Ca.forma ? null : Ca, L: r(n(Ba, Aa)), papel: Ea.papel, ifc: Ea.ifc || "IFCMEMBER", aco: Ea.aco || "ASTM A36", lig: Ea.semLig ? null : za.lig, nome: Ea.nome }), Ea.nome, Fa);
};
za.barraLinha = function (Aa, Ba, Ca, Da) {
var Ea = e(); if (!Ea) return null;
var Fa = Ea.barra(za.W(Aa), za.W(Ba), Ca); return za.nova(Fa, Ca.nome || Ca.papel, Da);
};
return za;
}
function B(ua) { var va = f(); if (!va) return null; var wa = e(); var xa = wa && wa.perfilCat ? (wa.perfilCat(ua) || ua) : ua; return va.paraPerfil(xa) ? xa : null; }
function C(ua, va, wa) {
var xa = (c().acessosRef() || {}).guardaCorpo || { altura: 1.1, intermediario: 0.7, rodape: 0.2 }, ya = { forma: "tubo-circ", D: 0.0483, t: 0.0037 }, za = ua.pecas.length, Aa = [];
for (var Ba = 0; Ba + 1 < va.length; Ba++) {
var Ca = va[Ba], Da = va[Ba + 1], Ea = r(n(Da, Ca)); if (!(Ea > 0.05)) continue;
var Fa = Math.max(1, Math.ceil(Ea / (wa.espac || 1.5) - 1e-9));
for (var Ga = 0; Ga <= Fa; Ga++) { if (Ga === 0 && Ba > 0) continue; Aa.push(m(Ca, o(n(Da, Ca), Ga / Fa))); }
}
Aa.forEach(function (La, Ma) { ua.barraEixo(La, m(La, [0, xa.altura, 0]), ya, [1, 0, 0], { papel: "Montante do guarda-corpo", nome: (wa.nome || "Guarda-corpo") + " — montante " + (Ma + 1) }, "guarda"); });
[xa.altura, xa.intermediario].forEach(function (La, Ma) {
for (var Na = 0; Na + 1 < va.length; Na++) { var Oa = m(va[Na], [0, La, 0]), Pa = m(va[Na + 1], [0, La, 0]); if (r(n(Pa, Oa)) > 0.05) ua.barraEixo(Oa, Pa, ya, y, { papel: Ma ? "Travessa intermediária" : "Travessa superior do guarda-corpo", ifc: "IFCRAILING", nome: (wa.nome || "Guarda-corpo") + (Ma ? " — intermediária" : " — superior") + " " + (Na + 1) }, "guarda"); }
});
if (wa.rodape !== false) for (var Ha = 0; Ha + 1 < va.length; Ha++) {
var Ia = va[Ha], Ja = va[Ha + 1]; if (r(n(Ja, Ia)) < 0.05) continue;
ua.plana([Ia, Ja, m(Ja, [0, xa.rodape, 0]), m(Ia, [0, xa.rodape, 0])], 0.003, wa.fora ? wa.fora(Ha) : null, { papel: "Rodapé", nome: (wa.nome || "Guarda-corpo") + " — rodapé " + (Ha + 1) }, "guarda");
}
for (var Ka = za; Ka < ua.pecas.length; Ka++) ua.pecas[Ka].metal.acessorio = "guarda-corpo";
return ua.pecas.length - za;
}
function D(ua, va, wa, xa) {
var ya = va.D, za = ya / 2, Aa = wa.costado.aneis, Ba = wa.teto, Ca = wa.fundo, Da = va.aco;
ua.coroa(xa, Ca.Dext / 2, Ca.anular ? za - Ca.anular.interna + 0.05 : 0, Ca.t / 1000, { papel: "Fundo do tanque", aco: Da, nome: "Fundo #" + l(Ca.t, 1) + " mm" }, "fundo");
if (Ca.anular) ua.coroa(xa + 0.0005, za + Ca.projecao + Aa[0].t / 2000, za - Ca.anular.interna, Ca.anular.t / 1000, { papel: "Anel anular do fundo", aco: Da, nome: "Anel anular #" + l(Ca.anular.t, 1) + " mm" }, "fundo");
Aa.forEach(function (ob) { var pb = ob.t / 1000; ua.tubo([0, xa + ob.z0, 0], y, [1, 0, 0], ya + pb, pb, ob.largura, { papel: "Costado — anel " + ob.i, aco: Da, nome: "Costado anel " + ob.i + " #" + l(ob.t, 1) + " mm" }, "costado"); });
var Ea = Aa[Aa.length - 1].t / 1000, Fa = za + Ea / 2, Ga = xa + va.H;
var Ha = f() ? f().obter(Ba.cantoneira.cat) : null, Ia = Ha ? Ha.b / 1000 : 0.05, Ja = Ha ? Ha.t / 1000 : 0.005;
if (va.teto !== "aberto") {
ua.tubo([0, Ga - Ia, 0], y, [1, 0, 0], 2 * (Fa + Ja), Ja, Ia, { papel: "Cantoneira de topo (aba vertical)", nome: "Cantoneira de topo " + Ba.cantoneira.nome }, "cantoneira");
ua.coroa(Ga, Fa + Ia, Fa + Ja, Ja, { papel: "Cantoneira de topo (aba horizontal)", nome: "Cantoneira de topo " + Ba.cantoneira.nome }, "cantoneira");
}
i(wa.contraventamento && wa.contraventamento.aneis).forEach(function (ob, pb) { ua.coroa(xa + ob.cota, Fa + ob.secao.b / 1000, Fa, ob.secao.t / 1000, { papel: "Anel de contraventamento", nome: "Anel de contraventamento " + (ob.tipo === "topo" ? "de topo" : (pb + 1)) + " — " + ob.secao.nome }, "aneis"); });
var Ka = Ba.t / 1000, La = ya > 10 ? 36 : 24;
if (va.teto === "conico-autoportante" || va.teto === "conico-suportado") {
var Ma = [0, Ga + Ba.flecha, 0];
for (var Na = 0; Na < La; Na++) { var Oa = 360 * Na / La, Pa = 360 * (Na + 1) / La; ua.plana([v(Fa, Oa, Ga), v(Fa, Pa, Ga), Ma], Ka, y, { papel: "Teto (chapa)", nome: "Teto — setor " + (Na + 1) + " #" + l(Ba.t, 1) + " mm" }, "teto"); }
} else if (va.teto === "domo") {
var Qa = Ba.Rd, Ra = 4, Sa = Math.asin(Math.min(1, Fa / Qa)), Ta = Ga + Ba.flecha - Qa;
for (var Ua = 0; Ua < Ra; Ua++) {
var Va = Sa * (Ra - Ua) / Ra, Wa = Sa * (Ra - Ua - 1) / Ra, Xa = Qa * Math.sin(Va), Ya = Qa * Math.sin(Wa), Za = Ta + Qa * Math.cos(Va), _a = Ta + Qa * Math.cos(Wa);
for (var $a = 0; $a < La; $a++) {
var ab = 360 * $a / La, bb = 360 * ($a + 1) / La;
var cb = Ya > 1e-4 ? [v(Xa, ab, Za), v(Xa, bb, Za), v(Ya, bb, _a), v(Ya, ab, _a)] : [v(Xa, ab, Za), v(Xa, bb, Za), [0, _a, 0]];
ua.plana(cb, Ka, y, { papel: "Teto em domo (chapa)", nome: "Domo — faixa " + (Ua + 1) + " setor " + ($a + 1) }, "teto");
}
}
}
if (va.teto === "conico-suportado" && Ba.caibros && Ba.caibros.perfil) {
var db = f().obter(Ba.caibros.perfil), eb = db.d / 1000, fb = Math.atan2(Ba.flecha, za), gb = 0.35, hb = Ba.caibros.n;
var ib = (Ba.coluna && Ba.coluna.perfil) ? f().obter(Ba.coluna.perfil) : null;
for (var jb = 0; jb < hb; jb++) {
var kb = 360 * jb / hb, lb = Ga + (Fa - gb) * Math.tan(fb) - Ka - eb / 2 / Math.cos(fb), mb = Ga - Ka - eb / 2 / Math.cos(fb) + 0.03 * Math.tan(fb);
ua.barraEixo(v(gb, kb, lb), v(Fa - 0.03, kb, mb), Ba.caibros.perfil, y, { papel: "Caibro do teto", ifc: "IFCBEAM", aco: Ba.caibros.aco, nome: "Caibro " + (jb + 1) + " " + Ba.caibros.perfil }, "caibros");
}
if (ib) {
var nb = Ga + (Fa - gb) * Math.tan(fb) - Ka - eb / Math.cos(fb) - 0.02;
ua.barraEixo([0, xa, 0], [0, nb, 0], Ba.coluna.perfil, [1, 0, 0], { papel: "Coluna central do teto", ifc: "IFCCOLUMN", nome: "Coluna central " + Ba.coluna.perfil }, "coluna");
ua.coroa(nb + 0.025, gb + 0.1, 0, 0.025, { papel: "Capitel da coluna", nome: "Capitel da coluna central" }, "coluna", 36);
ua.coroa(xa + 0.02, 0.3, 0, 0.0125, { papel: "Base da coluna", nome: "Base da coluna central" }, "coluna", 36);
}
}
return { Rext: Fa, yTop: Ga, tS: Ea };
}
function E(ua, va, wa, xa, ya, za) {
var Aa = wa.acessorios.itens.filter(function (Za) { return /helicoidal/.test(Za.nome); })[0]; if (!Aa) return 0;
var Ba = Aa.largura, Ca = Aa.espelho, Da = Aa.piso, Ea = Aa.degraus, Fa = va.H, Ga = ya + 0.05, Ha = Ga + Ba / 2, Ia = Ga + Ba, Ja = (c().acessosRef() || {}).escada || { patamarCada: 3 };
var Ka = za, La = xa, Ma = 0, Na = 0, Oa = xa, Pa = [], Qa = [];
var Ra = B("C200X17.1") || B("C150X12.2");
function Sa(Za) { return Za / Ha * 180 / Math.PI; }
Pa.push(v(Ga, Ka, xa)); Qa.push(v(Ia, Ka, xa));
while (Ma < Ea && La < xa + Fa - 1e-6) {
var Ta = Math.min(La + Ca, xa + Fa), Ua = Ka + Sa(Da);
ua.plana([v(Ga, Ka, Ta), v(Ia, Ka, Ta), v(Ia, Ua, Ta), v(Ga, Ua, Ta)], 0.00635, y, { papel: "Degrau em chapa xadrez", nome: "Escada helicoidal — degrau " + (Ma + 1) }, "degraus");
La = Ta; Ka = Ua; Ma++;
Pa.push(v(Ga, Ka, La)); Qa.push(v(Ia, Ka, La));
if (La - Oa >= Ja.patamarCada - 1e-6 && La < xa + Fa - 0.3) {
var Va = Ka + Sa(0.8);
ua.plana([v(Ga, Ka, La), v(Ia, Ka, La), v(Ia, Va, La), v(Ga, Va, La)], 0.00635, y, { papel: "Patamar de descanso", nome: "Escada helicoidal — patamar " + (Na + 1) }, "patamares");
Ka = Va; Oa = La; Na++;
Pa.push(v(Ga, Ka, La)); Qa.push(v(Ia, Ka, La));
}
}
function Wa(Za, _a) {
for (var $a = 0; $a + 1 < Za.length; $a += 3) {
var ab = Math.min($a + 3, Za.length - 1), bb = m(Za[$a], [0, -0.1, 0]), cb = m(Za[ab], [0, -0.1, 0]);
if (Ra) ua.barraEixo(bb, cb, Ra, y, { papel: "Longarina da escada", nome: _a + " " + (Math.floor($a / 3) + 1) }, "longarinas");
}
}
Wa(Pa, "Longarina interna"); Wa(Qa, "Longarina externa");
var Xa = []; for (var Ya = 0; Ya < Qa.length; Ya += 3) Xa.push(Qa[Ya]); if (Xa[Xa.length - 1] !== Qa[Qa.length - 1]) Xa.push(Qa[Qa.length - 1]);
C(ua, Xa, { nome: "Guarda-corpo da escada", espac: 2.0, rodape: false });
return { angFim: Ka, degraus: Ma, patamares: Na };
}
function F(ua, va, wa, xa, ya, za, Aa, Ba) {
var Ca = wa.acessorios.itens.filter(function (eb) { return /marinheiro/.test(eb.nome); })[0]; if (!Ca) return 0;
var Da = (c().acessosRef() || {}).marinheiro || {}, Ea = ya + (Ca.afastamento || 0.2), Fa = Ca.largura || 0.45, Ga = w(za), Ha = x(za), Ia = Aa + (Ca.prolongamento || 1.1);
var Ja = { forma: "ret", b: 0.0127, h: 0.0635 }, Ka = { forma: "circ", d: 0.025 };
[-1, 1].forEach(function (eb) { var fb = m(o(Ga, Ea), o(Ha, eb * Fa / 2)); ua.barraEixo([fb[0], xa, fb[2]], [fb[0], xa + Ia, fb[2]], Ja, Ha, { papel: "Montante da escada de marinheiro", nome: (Ba || "Escada de marinheiro") + " — montante " + (eb < 0 ? "esq." : "dir.") }, "marinheiro"); });
var La = Math.floor(Aa / 0.30);
for (var Ma = 1; Ma <= La; Ma++) { var Na = xa + Ma * 0.30, Oa = m(o(Ga, Ea), o(Ha, -Fa / 2)), Pa = m(o(Ga, Ea), o(Ha, Fa / 2)); ua.barraEixo([Oa[0], Na, Oa[2]], [Pa[0], Na, Pa[2]], Ka, y, { papel: "Degrau da escada de marinheiro", nome: (Ba || "Escada de marinheiro") + " — degrau " + Ma }, "marinheiro"); }
if (Ca.gaiola) {
var Qa = (Ca.diamGaiola || 0.7) / 2, Ra = o(Ga, Ea + Qa), Sa = xa + (Da.gaiolaDesde || 2.0), Ta = Ca.arcos || 1.2, Ua = Math.max(2, Math.ceil((xa + Ia - Sa) / Ta - 1e-9) + 1);
var Va = 75, Wa = function (eb) { var fb = [], gb, hb; for (gb = 0; gb <= 20; gb++) { hb = (za + 180 + Va) + (360 - 2 * Va) * gb / 20; fb.push(m(Ra, v(Qa + 0.05, hb, 0))); } for (gb = 20; gb >= 0; gb--) { hb = (za + 180 + Va) + (360 - 2 * Va) * gb / 20; fb.push(m(Ra, v(Qa, hb, 0))); } return fb.map(function (ib) { return [ib[0], eb, ib[2]]; }); };
for (var Xa = 0; Xa < Ua; Xa++) { var Ya = Math.min(Sa + Xa * Ta, xa + Ia); ua.plana(Wa(Ya), 0.0064, y, { papel: "Arco da gaiola", nome: (Ba || "Escada de marinheiro") + " — arco " + (Xa + 1) }, "gaiola"); }
var Za = 6; for (var _a = 0; _a < Za; _a++) { var $a = (za + 180 + Va + 8) + (360 - 2 * Va - 16) * _a / (Za - 1), ab = m(Ra, v(Qa + 0.025, $a, 0)); ua.barraEixo([ab[0], Sa, ab[2]], [ab[0], xa + Ia, ab[2]], { forma: "ret", b: 0.0127, h: 0.050 }, x($a), { papel: "Barra vertical da gaiola", nome: (Ba || "Escada de marinheiro") + " — barra da gaiola " + (_a + 1) }, "gaiola"); }
}
for (var bb = 1; bb < (Ca.lances || 1); bb++) { var cb = xa + Aa * bb / Ca.lances, db = o(Ga, Ea - 0.1); ua.plana([m([db[0], cb, db[2]], o(Ha, -0.45)), m([db[0], cb, db[2]], o(Ha, 0.45)), m(m([db[0], cb, db[2]], o(Ha, 0.45)), o(Ga, 0.8)), m(m([db[0], cb, db[2]], o(Ha, -0.45)), o(Ga, 0.8))], 0.025, y, { papel: "Plataforma de descanso (grade)", nome: (Ba || "Escada de marinheiro") + " — plataforma de descanso " + bb }, "plataformas"); }
return La;
}
function G(ua, va, wa, xa, ya, za) {
var Aa = wa.acessorios.itens.filter(function (Oa) { return /Passarela em volta/.test(Oa.nome); })[0]; if (!Aa) return 0;
var Ba = Aa.largura, Ca = xa + 0.05, Da = Ca + Ba, Ea = Math.max(16, Math.ceil(2 * Math.PI * Da / 1.5)), Fa = B("L76X76X6.4"), Ga = 0.9 / Da * 180 / Math.PI;
for (var Ha = 0; Ha < Ea; Ha++) {
var Ia = 360 * Ha / Ea, Ja = 360 * (Ha + 1) / Ea;
ua.plana([v(Ca, Ia, ya), v(Da, Ia, ya), v(Da, Ja, ya), v(Ca, Ja, ya)], 0.025, y, { papel: "Passarela em volta (grade)", nome: "Passarela em volta — setor " + (Ha + 1) }, "passarela");
if (Fa) ua.barraEixo(v(Ca, Ia, ya - 0.06), v(Da - 0.05, Ia, ya - 0.06), Fa, y, { papel: "Console da passarela", nome: "Console da passarela " + (Ha + 1) }, "passarela");
}
var Ka = [], La = Math.max(12, Ea);
for (var Ma = 0; Ma <= La; Ma++) { var Na = za + Ga / 2 + (360 - Ga) * Ma / La; Ka.push(v(Da - 0.03, Na, ya)); }
C(ua, Ka, { nome: "Guarda-corpo da passarela", espac: 1.5 });
return Ea;
}
function H(ua, va, wa, xa, ya) {
var za = w(ya), Aa = x(ya), Ba = 1.5, Ca = 0.9, Da = wa + 0.05;
var Ea = [m(o(za, Da), o(Aa, -Ba / 2)), m(o(za, Da), o(Aa, Ba / 2)), m(o(za, Da + Ca), o(Aa, Ba / 2)), m(o(za, Da + Ca), o(Aa, -Ba / 2))].map(function (Ga) { return [Ga[0], xa, Ga[2]]; });
ua.plana(Ea, 0.025, y, { papel: "Plataforma de topo (grade)", nome: "Plataforma de topo" }, "plataforma");
var Fa = B("L76X76X6.4");
if (Fa) [-1, 1].forEach(function (Ga) { var Ha = m(o(za, Da), o(Aa, Ga * (Ba / 2 - 0.05))), Ia = m(o(za, Da + Ca - 0.05), o(Aa, Ga * (Ba / 2 - 0.05))); ua.barraEixo([Ha[0], xa - 0.06, Ha[2]], [Ia[0], xa - 0.06, Ia[2]], Fa, y, { papel: "Console da plataforma", nome: "Console da plataforma " + (Ga < 0 ? "1" : "2") }, "plataforma"); });
C(ua, [Ea[1], Ea[2], Ea[3], Ea[0]], { nome: "Guarda-corpo da plataforma", espac: 1.2 });
}
function I(ua, va, wa, xa, ya, za) {
var Aa = wa.acessorios.itens.filter(function (Ja) { return /Guarda-corpo no teto/.test(Ja.nome); })[0]; if (!Aa) return;
var Ba = Aa.arco, Ca = xa - 0.15, Da = Ba / Ca * 180 / Math.PI, Ea = Math.max(2, Math.ceil(Ba / 1.5)), Fa = [];
var Ga = wa.teto.flecha > 0 ? Math.atan2(wa.teto.flecha, va.D / 2) : 0;
for (var Ha = 0; Ha <= Ea; Ha++) { var Ia = za - Da / 2 + Da * Ha / Ea; Fa.push(v(Ca, Ia, ya + (xa - Ca) * Math.tan(Ga))); }
C(ua, Fa, { nome: "Guarda-corpo do teto", espac: 1.5, rodape: false });
}
function J(ua, va, wa, xa, ya, za) {
var Aa = i(wa.acessorios.bocais), Ba = 0;
Aa.forEach(function (Ca) {
var Da = g(Ca.dn, 100) / 1000, Ea = Da + 0.012, Fa = Da + 0.15;
if (Ca.onde === "teto" && va.teto !== "aberto") {
var Ga = Math.max(0.2, (Ca.raio || 0.25) * va.D / 2), Ha = Math.atan2(wa.teto.flecha || 0, va.D / 2), Ia = za + (va.D / 2 - Ga) * Math.tan(Ha), Ja = v(Ga, Ca.ang || 0, Ia);
ua.tubo(Ja, y, [1, 0, 0], Ea, 0.006, 0.25, { papel: "Bocal " + Ca.nome, nome: "Bocal " + Ca.nome + " DN " + Ca.dn }, "bocais");
var Ka = d().flange({ origem: ua.W(m(Ja, [0, 0.25 + 0.02, 0])), ex: ua.D([1, 0, 0]), ey: ua.D([0, 0, 1]), D: Fa, d: Da, Dc: Da + 0.075, n: 4, db: 16, t: 0.02, lig: ua.lig }); if (Ka && !Ka.erro) { Ka.metal.papel = "Flange do bocal"; ua.nova(Ka, "flange", "bocais"); }
Ba++; return;
}
if (Ca.onde === "costado" || !Ca.onde) {
var La = Ca.ang || 0, Ma = w(La), Na = xa + Math.max(0.1, g(Ca.cota, 0.3)), Oa = m(o(Ma, ya - 0.02), [0, Na, 0]);
ua.tubo(Oa, Ma, y, Ea, 0.006, 0.25, { papel: "Bocal " + Ca.nome, nome: "Bocal " + Ca.nome + " DN " + Ca.dn }, "bocais");
var Pa = d().flange({ origem: ua.W(m(Oa, o(Ma, 0.25))), ex: ua.D(y), ey: ua.D(x(La)), D: Fa, d: Da, Dc: Da + 0.075, n: 4, db: 16, t: 0.02, lig: ua.lig }); if (Pa && !Pa.erro) { Pa.metal.papel = "Flange do bocal"; ua.nova(Pa, "flange", "bocais"); }
Ba++;
}
});
return Ba;
}
function K(ua, va, wa, xa, ya) {
var za = 0;
i(wa.aberturas && wa.aberturas.lista).forEach(function (Aa) {
if (Aa.onde !== "costado" || !Aa.reforco) return;
var Ba = Aa.reforco.t / 1000, Ca = w(Aa.ang), Da = m(o(Ca, ya + Ba), [0, xa + Aa.cota, 0]);
var Ea = d().chapa({ origem: ua.W(Da), ex: ua.D(y), ey: ua.D(x(Aa.ang)), t: Ba, contorno: u(Aa.reforco.Do / 2000, 48), recortes: [u(Aa.furo / 2000, 48).reverse()], papel: "Chapa de reforço", aco: va.aco, lig: ua.lig, nome: "Chapa de reforço — " + Aa.nome + " Ø " + Math.round(Aa.reforco.Do) + " × " + Aa.reforco.t + " mm" });
if (ua.nova(Ea, "reforço", "reforcos")) za++;
});
return za;
}
function L(ua, va, wa, xa, ya, za) {
ua.tubo(va, wa, xa, 0.61, 0.008, 0.3, { papel: "Pescoço da boca de visita", nome: ya + " — pescoço DN 600" }, za);
var Aa = m(va, o(wa, 0.3)), Ba = q(wa, xa);
var Ca = d().flange({ origem: ua.W(Aa), ex: ua.D(xa), ey: ua.D(Ba), D: 0.8, d: 0.6, Dc: 0.72, n: 20, db: 20, t: 0.02, lig: ua.lig }); if (Ca && !Ca.erro) { Ca.metal.papel = "Flange da boca de visita"; ua.nova(Ca, "flange", za); }
var Da = d().flange({ origem: ua.W(m(Aa, o(wa, 0.022))), ex: ua.D(xa), ey: ua.D(Ba), D: 0.8, d: 0, Dc: 0.72, n: 20, db: 20, t: 0.02, lig: ua.lig }); if (Da && !Da.erro) { Da.metal.papel = "Tampa cega da boca de visita"; ua.nova(Da, "tampa", za); }
}
function M(ua, va, wa, xa, ya, za) {
var Aa = w(ya), Ba = m(o(Aa, xa + 0.25), [0, wa + 0.3, 0]);
ua.tubo(Ba, y, [1, 0, 0], 0.0603, 0.0039, Math.max(0.5, za - 0.6), { papel: "Indicador de nível (tubo-guia)", nome: "Indicador de nível — tubo-guia DN 50" }, "nivel");
[0.3, za - 0.3].forEach(function (Ca, Da) { ua.tubo(m(o(Aa, xa - 0.02), [0, wa + Ca, 0]), Aa, y, 0.0603, 0.0039, 0.27, { papel: "Indicador de nível (tomada)", nome: "Indicador de nível — tomada " + (Da + 1) }, "nivel"); });
}
function N(ua, va, wa, xa) {
var ya = wa.estabilidade && wa.estabilidade.chumbadores; if (!ya) return 0;
var za = ya.d <= 26 ? "1\"" : "1.1/4\"", Aa = 0.025;
for (var Ba = 0; Ba < ya.n; Ba++) {
var Ca = 360 * (Ba + 0.5) / ya.n, Da = v(ya.dc / 2, Ca, xa + 0.3), Ea = w(Ca), Fa = x(Ca);
var Ga = m(m(Da, o(Ea, -0.1)), o(Fa, -0.1));
ua.plana([Ga, m(Ga, o(Ea, 0.2)), m(m(Ga, o(Ea, 0.2)), o(Fa, 0.2)), m(Ga, o(Fa, 0.2))], Aa, y, { papel: "Cadeira de ancoragem (chapa de topo)", nome: "Cadeira de ancoragem " + (Ba + 1), furos: [{ u: 0.1, v: 0.1, db: 25 }] }, "ancoragem");
var Ha = d().parafuso({ origem: ua.W(m(Da, [0, Aa, 0])), eixo: [0, -1, 0], aperto: Aa + 0.3, id: za, chumbador: { ancoragem: 0.6 }, lig: ua.lig }); if (Ha && !Ha.erro) { Ha.metal.nome = "Chumbador " + (Ba + 1) + " " + ya.nome; ua.nova(Ha, "chumbador", "ancoragem"); }
}
return ya.n;
}
function O(ua, va, wa, xa) {
var ya = D(ua, va, wa, xa), za = wa.acessorios.escada, Aa = 200, Ba = va.acessorios || {}, Ca = Aa;
if (za === "helicoidal") { var Da = E(ua, va, wa, xa, ya.Rext, Aa); Ca = Da.angFim + 360 * 0.02; }
else if (za === "marinheiro") { F(ua, va, wa, xa, ya.Rext, Aa, va.H, "Escada de marinheiro"); Ca = Aa; }
if (Ba.passarelaAnel) G(ua, va, wa, ya.Rext, g(Ba.cotaPassarela, 0) > 0 ? g(Ba.cotaPassarela, 0) : ya.yTop, Ca);
else if (Ba.plataforma !== false && za !== "nenhuma") H(ua, va, ya.Rext, ya.yTop, Ca + (za === "helicoidal" ? 5 : 0));
if (Ba.guardaCorpoTeto !== false && va.teto !== "aberto") I(ua, va, wa, ya.Rext, ya.yTop, Ca);
J(ua, va, wa, xa, ya.Rext, ya.yTop);
var Ea = i(wa.aberturas && wa.aberturas.lista).filter(function (Ka) { return Ka.id === "visita-costado"; })[0], Fa = Ea ? Ea.ang : 330, Ga = Ea ? Ea.cota : 0.75;
if (Ba.bocaVisitaCostado && va.tipo === "vertical") L(ua, [Math.cos(Fa * z) * (ya.Rext - 0.02), xa + Ga, -Math.sin(Fa * z) * (ya.Rext - 0.02)], w(Fa), y, "Boca de visita do costado", "visitas");
K(ua, va, wa, xa, ya.Rext);
if (Ba.bocaVisitaTeto && va.teto !== "aberto") { var Ha = Math.atan2(wa.teto.flecha || 0, va.D / 2), Ia = Math.min(va.D / 2 - 0.8, Math.max(0.6, va.D * 0.3)), Ja = ya.yTop + (va.D / 2 - Ia) * Math.tan(Ha); L(ua, v(Ia, Ca, Ja), y, [1, 0, 0], "Boca de visita do teto", "visitas"); }
if (Ba.indicadorNivel) M(ua, va, xa, ya.Rext, 260, va.H);
if (va.tipo === "vertical") N(ua, va, wa, xa);
return ya;
}
function P(ua, va, wa) {
var xa = wa.torre, ya = va.alturaTorre, za = xa.pilares, Aa = xa.raioTopo, Ba = xa.raioBase, Ca = xa.hPainel, Da = xa.viga ? f().obter(xa.viga) : null, Ea = Da ? Da.d / 1000 : 0.3;
var Fa = 45, Ga = [], Ha = [];
for (var Ia = 0; Ia < za; Ia++) { var Ja = Fa + 360 * Ia / za; Ga.push(v(Aa, Ja, ya - Ea)); Ha.push(v(Ba, Ja, 0)); }
function Ka(rb, sb) { var tb = sb / (ya - Ea); return m(Ha[rb], o(n(Ga[rb], Ha[rb]), tb)); }
var La = xa.pilar ? (B(xa.pilar) || xa.pilar) : null, Ma = xa.diagonal ? (B(xa.diagonal) || xa.diagonal) : null, Na = B(xa.travessa || "L76X76X6.4") || Ma;
for (var Oa = 0; Oa < za; Oa++) if (La) ua.barraLinha(Ha[Oa], Ga[Oa], { ferr: "pilar", cat: La, papel: "Pilar da torre", ifc: "IFCCOLUMN", aco: "ASTM A36", nome: "Pilar da torre " + (Oa + 1) }, "pilares");
for (var Pa = 0; Pa < xa.paineis; Pa++) {
var Qa = Pa * Ca, Ra = Math.min((Pa + 1) * Ca, ya - Ea);
for (var Sa = 0; Sa < za; Sa++) {
var Ta = (Sa + 1) % za, Ua = Ka(Sa, Qa), Va = Ka(Ta, Qa), Wa = Ka(Sa, Ra), Xa = Ka(Ta, Ra);
if (Ma) { ua.barraLinha(Ua, Xa, { ferr: "diagonal", cat: Ma, papel: "Diagonal da torre", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Diagonal — painel " + (Pa + 1) + " face " + (Sa + 1) + " a" }, "diagonais"); ua.barraLinha(Va, Wa, { ferr: "diagonal", cat: Ma, papel: "Diagonal da torre", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Diagonal — painel " + (Pa + 1) + " face " + (Sa + 1) + " b" }, "diagonais"); }
if (Na && Pa + 1 < xa.paineis) ua.barraLinha(Wa, Xa, { ferr: "viga", cat: Na, papel: "Travessa da torre", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Travessa — nível " + (Pa + 1) + " face " + (Sa + 1) }, "travessas");
}
}
if (xa.viga) {
for (var Ya = 0; Ya < za; Ya++) ua.barraLinha(m(Ga[Ya], [0, Ea / 2, 0]), m(Ga[(Ya + 1) % za], [0, Ea / 2, 0]), { ferr: "viga", cat: xa.viga, just: "topo", papel: "Viga da grelha", ifc: "IFCBEAM", aco: "ASTM A36", nome: "Viga da grelha " + (Ya + 1) }, "grelha");
var Za = xa.grelha;
if (Za && Za.nb && Za.vigaInterna) { var _a = f().obter(Za.vigaInterna), $a = _a ? _a.d / 1000 : 0.3, ab = va.D / 2; for (var bb = 1; bb <= Za.nb; bb++) { var cb = -ab + bb * Za.s; ua.barraLinha([cb, ya - $a / 2, -ab], [cb, ya - $a / 2, ab], { ferr: "viga", cat: Za.vigaInterna, just: "topo", papel: "Viga interna da grelha", ifc: "IFCBEAM", aco: "ASTM A36", nome: "Viga interna da grelha " + bb }, "grelha"); } }
}
var db = D(ua, va, wa, ya);
var eb = va.acessorios || {};
F(ua, va, wa, 0, Math.max(db.Rext, Ba) + 0.05, Fa + 180 / za, ya + va.H, "Escada de marinheiro da torre");
if (eb.passarelaAnel) G(ua, va, wa, db.Rext, g(eb.cotaPassarela, 0) > 0 ? ya + g(eb.cotaPassarela, 0) : db.yTop, Fa + 180 / za);
else if (eb.plataforma !== false) H(ua, va, db.Rext, db.yTop, Fa + 180 / za);
if (eb.guardaCorpoTeto !== false && va.teto !== "aberto") I(ua, va, wa, db.Rext, db.yTop, Fa + 180 / za);
J(ua, va, wa, ya, db.Rext, db.yTop);
K(ua, va, wa, ya, db.Rext);
if (eb.bocaVisitaTeto && va.teto !== "aberto") { var fb = Math.atan2(wa.teto.flecha || 0, va.D / 2), gb = Math.max(0.6, va.D * 0.3); L(ua, v(Math.min(gb, va.D / 2 - 0.7), Fa + 180 / za + 20, db.yTop + (va.D / 2 - Math.min(gb, va.D / 2 - 0.7)) * Math.tan(fb)), y, [1, 0, 0], "Boca de visita do teto", "visitas"); }
if (eb.indicadorNivel) M(ua, va, ya, db.Rext, Fa + 180 / za + 90, va.H);
var hb = xa.ligacoes && xa.ligacoes.placaBase && xa.ligacoes.placaBase.dimensoes ? xa.ligacoes.placaBase.dimensoes : null;
var ib = hb ? hb.B / 1000 : 0.4, jb = hb ? hb.L / 1000 : 0.4, kb = hb ? hb.t / 1000 : 0.025, lb = hb && hb.chumbadores ? hb.chumbadores : null, mb = lb ? lb.borda / 1000 : 0.05;
var nb = lb && /^(1\/2|5\/8|3\/4|7\/8|1|1\.1\/8|1\.1\/4)"$/.test(lb.id) ? lb.id : "3/4\"";
for (var ob = 0; ob < za; ob++) {
var pb = Ha[ob], qb = [[mb, mb], [ib - mb, mb], [ib - mb, jb - mb], [mb, jb - mb]];
ua.nova(d().chapa({ origem: ua.W([pb[0] - ib / 2, kb, pb[2] - jb / 2]), ex: ua.D([1, 0, 0]), ey: ua.D([0, 0, 1]), t: kb, ret: { L: ib, B: jb }, papel: "Placa de base", aco: "ASTM A36", lig: ua.lig, nome: "Placa de base " + (ob + 1) + (hb ? " " + hb.B + " × " + hb.L + " × " + hb.t + " mm" : ""),
furos: qb.map(function (rb) { return { u: rb[0], v: rb[1], db: lb ? lb.d : 19 }; }) }), "placa de base", "bases");
qb.forEach(function (rb, sb) { var tb = d().parafuso({ origem: ua.W([pb[0] - ib / 2 + rb[0], kb, pb[2] - jb / 2 + rb[1]]), eixo: [0, -1, 0], aperto: kb + 0.025, id: nb, chumbador: { ancoragem: lb ? lb.ancoragem / 1000 : 0.3 }, lig: ua.lig }); if (tb && !tb.erro) { tb.metal.nome = "Chumbador " + (ob + 1) + "." + (sb + 1); ua.nova(tb, "chumbador", "bases"); } });
}
return db;
}
function Q(ua, va, wa) {
var xa = va.D, ya = xa / 2, za = va.L, Aa = va.alturaSela, Ba = Aa + ya, Ca = wa.costado.aneis[0].t / 1000, Da = va.larguraChapa, Ea = Math.max(1, Math.ceil(za / Da - 1e-9)), Fa = -za / 2;
for (var Ga = 0; Ga < Ea; Ga++) { var Ha = Math.min(Da, za - Ga * Da); ua.tubo([Fa + Ga * Da, Ba, 0], [1, 0, 0], y, xa + Ca, Ca, Ha, { papel: "Costado — anel " + (Ga + 1), aco: va.aco, nome: "Costado anel " + (Ga + 1) + " #" + l(wa.costado.aneis[0].t, 1) + " mm" }, "costado"); }
var Ia = wa.costado.tampo / 1000;
[Fa, -Fa + Ia].forEach(function (Ya, Za) { var _a = u(ya + Ca / 2, 72).map(function ($a) { return [$a[0], $a[1]]; }); ua.nova(d().chapa({ origem: ua.W([Ya, Ba, 0]), ex: ua.D([0, 1, 0]), ey: ua.D([0, 0, 1]), t: Ia, contorno: _a, papel: "Tampo plano", aco: va.aco, lig: ua.lig, nome: "Tampo " + (Za + 1) + " #" + l(wa.costado.tampo, 1) + " mm" }), "tampo", "tampos"); });
var Ja = wa.selas.A, Ka = wa.selas.angulo * z, La = wa.selas.b, Ma = 2 * (ya + Ca) * Math.sin(Ka / 2) + 0.1;
[Fa + Ja, -Fa - Ja].forEach(function (Ya, Za) {
var _a = 16;
var $a = [[Ya, 0.016, Ma / 2], [Ya, 0.016, -Ma / 2]];
var ab = []; for (var bb = 0; bb <= _a; bb++) { var cb = -Ka / 2 + Ka * bb / _a; ab.push([Ya, Ba - (ya + Ca) * Math.cos(cb), -(ya + Ca) * Math.sin(cb)]); }
$a = $a.concat(ab.filter(function (db) { return db[1] > 0.05; }));
ua.plana($a, 0.0125, [1, 0, 0], { papel: "Alma da sela", nome: "Sela " + (Za + 1) + " — alma" }, "selas");
ua.plana([[Ya - La / 2, 0.016, -Ma / 2], [Ya + La / 2, 0.016, -Ma / 2], [Ya + La / 2, 0.016, Ma / 2], [Ya - La / 2, 0.016, Ma / 2]], 0.016, [0, -1, 0], { papel: "Base da sela", nome: "Sela " + (Za + 1) + " — base", furos: [{ u: La / 2, v: 0.1, db: 20 }, { u: La / 2, v: Ma - 0.1, db: 20 }] }, "selas");
});
var Na = va.acessorios || {}, Oa = Aa + xa;
var Pa = wa.acessorios.itens.filter(function (Ya) { return /marinheiro/.test(Ya.nome); })[0];
if (Pa) {
var Qa = Fa - 0.2, Ra = 0.45, Sa = { forma: "ret", b: 0.0127, h: 0.0635 };
[-1, 1].forEach(function (Ya) { ua.barraEixo([Qa, 0, Ya * Ra / 2], [Qa, Oa + 1.1, Ya * Ra / 2], Sa, [0, 0, 1], { papel: "Montante da escada de marinheiro", nome: "Escada de marinheiro — montante " + (Ya < 0 ? "esq." : "dir.") }, "marinheiro"); });
for (var Ta = 1; Ta <= Math.floor(Oa / 0.3); Ta++) ua.barraEixo([Qa, Ta * 0.3, -Ra / 2], [Qa, Ta * 0.3, Ra / 2], { forma: "circ", d: 0.025 }, y, { papel: "Degrau da escada de marinheiro", nome: "Escada de marinheiro — degrau " + Ta }, "marinheiro");
}
if (Na.plataforma !== false) {
var Ua = Math.min(2.0, za * 0.5), Va = [[Fa + 0.1, Oa + 0.05, -0.45], [Fa + 0.1 + Ua, Oa + 0.05, -0.45], [Fa + 0.1 + Ua, Oa + 0.05, 0.45], [Fa + 0.1, Oa + 0.05, 0.45]];
ua.plana(Va, 0.025, y, { papel: "Plataforma de topo (grade)", nome: "Plataforma de topo" }, "plataforma");
C(ua, [Va[0], Va[1], Va[2], Va[3]], { nome: "Guarda-corpo da plataforma", espac: 1.2 });
}
var Wa = i(wa.acessorios.bocais), Xa = [];
Wa.forEach(function (Ya, Za) { Xa.push(Fa + za * (0.35 + 0.12 * Za)); });
Wa.forEach(function (Ya, Za) {
var _a = g(Ya.dn, 50) / 1000, $a = /saida|dreno/.test(Ya.id), ab = Math.min(-Fa - 0.3, Xa[Za]);
var bb = $a ? [ab, Ba - ya + 0.02, 0] : [ab, Ba + ya - 0.02, 0], cb = $a ? [0, -1, 0] : y;
ua.tubo(bb, cb, [1, 0, 0], _a + 0.012, 0.006, $a ? Math.min(0.25, Aa - 0.1) : 0.25, { papel: "Bocal " + Ya.nome, nome: "Bocal " + Ya.nome + " DN " + Ya.dn }, "bocais");
});
if (Na.bocaVisitaTeto) L(ua, [Fa + za * 0.75, Ba + ya - 0.02, 0], y, [1, 0, 0], "Boca de visita", "visitas");
return { yTop: Oa };
}
function R(ua, va) {
var wa = c(); if (!wa || !d() || !f()) return { ok: false, motivo: "Os motores do tanque (js/acotanque.js, js/metalpeca.js, js/perfisaco.js) não carregaram." };
if (typeof va !== "function") return { ok: false, motivo: "Sem gerador de id." };
var xa = wa.calcular(ua); if (!xa.ok) return { ok: false, motivo: xa.motivo };
return S(xa, va);
}
function S(ua, va) {
var wa = c(); if (!wa || !d() || !f() || !ua || !ua.ok) return { ok: false, motivo: "Sem resultado de cálculo ou sem os motores." };
var xa = ua.par, ya = "g" + String(va()), za = A(va, [g(xa.x0, 0), g(xa.y0, 0), g(xa.z0, 0)], xa.giro, ya);
if (xa.tipo === "horizontal") Q(za, xa, ua);
else if (xa.tipo === "elevado") { if (!e()) return { ok: false, motivo: "O criador de barras (js/metalcriar.js) não carregou." }; P(za, xa, ua); }
else O(za, xa, ua, 0);
if (!za.pecas.length) return { ok: false, motivo: "Nenhuma peça foi criada." + (za.avisos.length ? " " + za.avisos.join("; ") : "") };
var Aa = 0, Ba = {}; za.pecas.forEach(function (Ca) { Aa += g(Ca.massa, 0); Ba[Ca.id] = Ca; });
return { ok: true, tipo: xa.tipo, op: { op: "lote", id: String(va()), origem: "metal-tanque", pedido: wa.TIPOS[xa.tipo].rotulo, ops: za.ops }, pecas: za.pecas, finais: Ba, contagem: za.cont, avisos: za.avisos,
resultado: ua, par: xa, massa: j(Aa), linhas: Z(xa, ua), resumo: ua.resumo + " — " + za.pecas.length + " peças no modelo (" + l(Aa, 0) + " kg)." };
}
var T = [["costado", /^Costado/], ["fundo", /^Fundo do tanque|^Anel anular/], ["teto", /^Teto/], ["estruturaTeto", /^Caibro do teto|^Coluna central|^Capitel|^Base da coluna/],
["cantoneira", /^Cantoneira de topo/], ["aneisVento", /^Anel de contraventamento/], ["reforcos", /^Chapa de reforço/],
["torre", /^Pilar da torre|^Diagonal da torre|^Travessa da torre|^Viga da grelha|^Viga interna da grelha|^Placa de base/], ["tampos", /^Tampo plano/], ["selas", /sela/i],
["chumbadores", /^Cadeira de ancoragem|^Chumbador/]];
function U(ua) {
var va = { acessorios: 0 }, wa = 0;
i(ua).forEach(function (xa) {
var ya = xa && xa.metal ? String(xa.metal.papel || "") : "", za = g(xa && xa.massa, 0), Aa = "acessorios";
for (var Ba = 0; Ba < T.length; Ba++) if (T[Ba][1].test(ya)) { Aa = T[Ba][0]; break; }
va[Aa] = (va[Aa] || 0) + za; wa += za;
});
Object.keys(va).forEach(function (xa) { va[xa] = V(va[xa]); });
va.total = V(wa);
return va;
}
function V(ua) { return Math.round(ua * 10) / 10; }
function W(ua, va, wa, xa) {
if (!ua || !ua.ok) return ua;
var ya = null;
ua.op.ops.forEach(function (Aa) { if (Aa.op === "criar" && Aa.caixa) { Aa.caixa.tanque = va; if (!ya && Aa.caixa.metal && Aa.caixa.metal.kind !== "parafuso") ya = Aa; } });
var za = h(wa || {}); za.id = va;
if (ya) { za.ref = { id: ya.id, cx: ya.caixa.cx, cy: ya.caixa.cy, cz: ya.caixa.cz }; ya.caixa.tanqueInfo = za; }
if (xa && i(xa.pecas).length) { ua.op.ops = xa.pecas.map(function (Aa) { return { op: "apagar", id: Aa }; }).concat(ua.op.ops); ua.op.pedido = "Atualizar tanque (" + xa.pecas.length + " peças refeitas)"; }
ua.tanqueId = va; ua.atualizou = !!xa;
return ua;
}
function X(ua) {
var va = {}, wa = [];
i(ua).forEach(function (xa) {
if (!xa || !xa.tanque) return; var ya = String(xa.tanque);
if (!va[ya]) { va[ya] = { id: ya, pecas: [], info: null }; wa.push(ya); }
va[ya].pecas.push(String(xa.id)); if (xa.tanqueInfo) { va[ya].info = xa.tanqueInfo; va[ya].refAgora = { cx: xa.cx, cy: xa.cy, cz: xa.cz }; }
});
return wa.map(function (xa) { var ya = va[xa]; ya.n = ya.pecas.length; return ya; });
}
function Y(ua) {
if (!ua || !ua.info || !ua.info.par) return null;
var va = h(ua.info.par), wa = ua.info.ref, xa = ua.refAgora;
if (wa && xa) { va.x0 = k(g(va.x0, 0) + g(xa.cx, 0) - g(wa.cx, 0)); va.y0 = k(g(va.y0, 0) + g(xa.cy, 0) - g(wa.cy, 0)); va.z0 = k(g(va.z0, 0) + g(xa.cz, 0) - g(wa.cz, 0)); }
return va;
}
function Z(ua, va) {
var wa = va ? va.par : (c() ? c().normalizar(ua) : ua), xa = [], ya = [g(wa.x0, 0), g(wa.y0, 0), g(wa.z0, 0)], za = g(wa.giro, 0) * z, Aa = function (Ia) { return m(ya, t(Ia, za)); };
function Ba(Ia, Ja, Ka) { for (var La = 0; La < Ka; La++) { var Ma = 360 * La / Ka, Na = 360 * (La + 1) / Ka; xa.push({ a: Aa(v(Ia, Ma, Ja)), b: Aa(v(Ia, Na, Ja)), p: "costado" }); } }
if (wa.tipo === "horizontal") {
var Ca = wa.D / 2, Da = wa.alturaSela + Ca, Ea = -wa.L / 2;
[Ea, -Ea].forEach(function (Ia) { for (var Ja = 0; Ja < 24; Ja++) { var Ka = 2 * Math.PI * Ja / 24, La = 2 * Math.PI * (Ja + 1) / 24; xa.push({ a: Aa([Ia, Da + Ca * Math.cos(Ka), Ca * Math.sin(Ka)]), b: Aa([Ia, Da + Ca * Math.cos(La), Ca * Math.sin(La)]), p: "costado" }); } });
[0, 90, 180, 270].forEach(function (Ia) { var Ja = Ia * z; xa.push({ a: Aa([Ea, Da + Ca * Math.cos(Ja), Ca * Math.sin(Ja)]), b: Aa([-Ea, Da + Ca * Math.cos(Ja), Ca * Math.sin(Ja)]), p: "costado" }); });
return xa;
}
var Fa = wa.tipo === "elevado" ? g(wa.alturaTorre, 0) : 0, Ga = wa.D / 2, Ha = va && va.teto ? (va.teto.flecha || 0) : 0;
Ba(Ga, Fa, 36); Ba(Ga, Fa + wa.H, 36);
[0, 90, 180, 270].forEach(function (Ia) { xa.push({ a: Aa(v(Ga, Ia, Fa)), b: Aa(v(Ga, Ia, Fa + wa.H)), p: "costado" }); if (Ha > 0) xa.push({ a: Aa(v(Ga, Ia, Fa + wa.H)), b: Aa([0, Fa + wa.H + Ha, 0]), p: "teto" }); });
if (wa.tipo === "elevado") [45, 135, 225, 315].forEach(function (Ia) { xa.push({ a: Aa(v(Ga * 0.85, Ia, 0)), b: Aa(v(Ga * 0.85, Ia, Fa)), p: "torre" }); });
return xa;
}
function _(ua) {
if (!ua || !ua.ok) return "";
var va = ua.par, wa = '<svg viewBox="0 0 340 200" class="mtq-esq" role="img" aria-label="Prévia do tanque">';
function xa(gb, hb, ib, jb, kb) { return '<text x="' + j(gb) + '" y="' + j(hb) + '" class="' + (kb || "mtq-esq-rot") + '" text-anchor="' + (jb || "middle") + '">' + ib + "</text>"; }
if (va.tipo === "horizontal") {
var ya = Math.min(200 / va.L, 110 / (va.D + va.alturaSela)), za = va.L * ya, Aa = va.D * ya, Ba = 20 + (210 - za) / 2, Ca = 180, Da = Ca - va.alturaSela * ya - Aa / 2;
wa += '<rect x="' + j(Ba) + '" y="' + j(Da - Aa / 2) + '" width="' + j(za) + '" height="' + j(Aa) + '" rx="' + j(Aa * 0.08) + '" class="mtq-esq-anel"/>';
[ua.selas.A, va.L - ua.selas.A].forEach(function (gb) { wa += '<rect x="' + j(Ba + gb * ya - 6) + '" y="' + j(Da + Aa / 2 - 4) + '" width="12" height="' + j(Ca - Da - Aa / 2 + 4) + '" class="mtq-esq-sela"/>'; });
wa += '<line x1="10" y1="' + Ca + '" x2="230" y2="' + Ca + '" class="mtq-esq-chao"/>';
wa += xa(Ba + za / 2, Da + 4, "#" + l(ua.costado.aneis[0].t, 1) + " mm");
wa += xa(Ba + za / 2, Da - Aa / 2 - 6, "Ø " + l(va.D, 2) + " × " + l(va.L, 2) + " m");
var Ea = 290, Fa = 100, Ga = 34; wa += '<circle cx="' + Ea + '" cy="' + Fa + '" r="' + Ga + '" class="mtq-esq-anel"/>' + xa(Ea, Fa + Ga + 16, "seção") + xa(Ea, Fa + 4, l(ua.quantitativo.volumeUtil, 1) + " m³");
return wa + "</svg>";
}
var Ha = va.tipo === "elevado" ? va.alturaTorre : 0, Ia = Ha + va.H + (ua.teto.flecha || 0), Ja = Math.min(150 / Ia, 170 / va.D), Ka = va.D * Ja, La = 20 + (200 - Ka) / 2, Ma = 185, Na = Ma - (Ha + va.H) * Ja;
if (va.tipo === "elevado") { var Oa = (ua.torre ? ua.torre.raioBase : va.D / 2) * Ja, Pa = (ua.torre ? ua.torre.raioTopo : va.D / 2) * Ja, Qa = La + Ka / 2, Ra = Ma - Ha * Ja; wa += '<line x1="' + j(Qa - Oa) + '" y1="' + Ma + '" x2="' + j(Qa - Pa) + '" y2="' + j(Ra) + '" class="mtq-esq-torre"/><line x1="' + j(Qa + Oa) + '" y1="' + Ma + '" x2="' + j(Qa + Pa) + '" y2="' + j(Ra) + '" class="mtq-esq-torre"/>'; var Sa = ua.torre ? ua.torre.paineis : 3; for (var Ta = 0; Ta < Sa; Ta++) { var Ua = Ma - Ta * (Ha * Ja) / Sa, Va = Ma - (Ta + 1) * (Ha * Ja) / Sa, Wa = Oa + (Pa - Oa) * Ta / Sa, Xa = Oa + (Pa - Oa) * (Ta + 1) / Sa; wa += '<line x1="' + j(Qa - Wa) + '" y1="' + j(Ua) + '" x2="' + j(Qa + Xa) + '" y2="' + j(Va) + '" class="mtq-esq-torre"/><line x1="' + j(Qa + Wa) + '" y1="' + j(Ua) + '" x2="' + j(Qa - Xa) + '" y2="' + j(Va) + '" class="mtq-esq-torre"/>'; } }
var Ya = Ma - Ha * Ja, Za = 0; ua.costado.aneis.forEach(function (gb) { Za = Math.max(Za, gb.t); });
ua.costado.aneis.forEach(function (gb) { var hb = Ya - (gb.z0 + gb.largura) * Ja, ib = gb.largura * Ja, jb = 0.25 + 0.65 * gb.t / Za; wa += '<rect x="' + j(La) + '" y="' + j(hb) + '" width="' + j(Ka) + '" height="' + j(ib) + '" class="mtq-esq-anel" fill-opacity="' + j(jb) + '"/>'; if (ib > 9) wa += xa(La + Ka / 2, hb + ib / 2 + 3.5, "#" + l(gb.t, 1), "middle", "mtq-esq-t"); });
var _a = (ua.teto.flecha || 0) * Ja;
if (va.teto === "domo") wa += '<path d="M' + j(La) + "," + j(Ya - va.H * Ja) + " Q" + j(La + Ka / 2) + "," + j(Ya - va.H * Ja - 2 * _a) + " " + j(La + Ka) + "," + j(Ya - va.H * Ja) + '" class="mtq-esq-teto"/>';
else if (_a > 0) wa += '<polyline points="' + j(La) + "," + j(Ya - va.H * Ja) + " " + j(La + Ka / 2) + "," + j(Ya - va.H * Ja - _a) + " " + j(La + Ka) + "," + j(Ya - va.H * Ja) + '" class="mtq-esq-teto"/>';
i(ua.contraventamento && ua.contraventamento.aneis).forEach(function (gb) { var hb = Ya - gb.cota * Ja; wa += '<line x1="' + j(La - 6) + '" y1="' + j(hb) + '" x2="' + j(La + Ka + 6) + '" y2="' + j(hb) + '" class="mtq-esq-vento"/>'; });
var $a = Ya - ua.geometria.nivel * Ja; wa += '<line x1="' + j(La + 2) + '" y1="' + j($a) + '" x2="' + j(La + Ka - 2) + '" y2="' + j($a) + '" class="mtq-esq-nivel"/>';
wa += '<line x1="10" y1="' + Ma + '" x2="230" y2="' + Ma + '" class="mtq-esq-chao"/>';
wa += xa(La + Ka / 2, Math.max(10, Ya - va.H * Ja - _a - 5), "Ø " + l(va.D, 2) + " × " + l(va.H, 2) + " m");
var ab = 290, bb = 92, cb = 36; wa += '<circle cx="' + ab + '" cy="' + bb + '" r="' + cb + '" class="mtq-esq-anel" fill-opacity="0.25"/>';
if (ua.estabilidade && ua.estabilidade.chumbadores) { var db = ua.estabilidade.chumbadores.n; for (var eb = 0; eb < db; eb++) { var fb = 2 * Math.PI * (eb + 0.5) / db; wa += '<circle cx="' + j(ab + (cb + 4) * Math.cos(fb)) + '" cy="' + j(bb - (cb + 4) * Math.sin(fb)) + '" r="1.6" class="mtq-esq-chumb"/>'; } }
wa += xa(ab, bb + 4, l(ua.quantitativo.volumeUtil, 0) + " m³") + xa(ab, bb + cb + 18, "planta");
return wa + "</svg>";
}
var $ = "#1d2733", aa = "#c5d0dc", ba = "#4f6275", ca = "#e9a23b", da = "#a86a10";
function ea(ua, va, wa, xa) { return '<text x="' + ua + '" y="' + va + '" font-size="11" font-family="sans-serif" fill="' + $ + '" text-anchor="' + (xa || "middle") + '">' + wa + "</text>"; }
function fa(ua) { return '<svg viewBox="0 0 320 200" width="320" height="200" role="img">' + ua + "</svg>"; }
function ga(ua, va, wa, xa, ya) {
var za = "", Aa = 4; for (var Ba = 0; Ba < Aa; Ba++) za += '<rect x="' + ua + '" y="' + (va + xa * Ba / Aa) + '" width="' + wa + '" height="' + (xa / Aa) + '" fill="' + aa + '" fill-opacity="' + (0.5 + 0.12 * Ba) + '" stroke="' + ba + '" stroke-width="1.5"/>';
if (ya) za += '<polygon points="' + ua + "," + va + " " + (ua + wa / 2) + "," + (va - ya) + " " + (ua + wa) + "," + va + '" fill="' + aa + '" stroke="' + ba + '" stroke-width="1.5"/>';
return za;
}
function ha(ua) {
var va = "";
if (ua === "novo") { va += ga(100, 60, 120, 110, 22) + '<line x1="40" y1="170" x2="280" y2="170" stroke="' + $ + '" stroke-width="2"/>'; va += '<path d="M220,170 A30,30 0 0 0 220,60" fill="none" stroke="' + ca + '" stroke-width="3" stroke-dasharray="5 3"/>' + ea(160, 190, "volume → D e H econômicos, anéis por norma") + ea(255, 120, "escada", "start"); }
else if (ua === "modelos") { va += ga(30, 90, 60, 70, 12) + ga(115, 60, 90, 100, 16) + '<rect x="225" y="105" width="80" height="40" rx="18" fill="' + aa + '" stroke="' + ba + '" stroke-width="1.5"/><rect x="240" y="145" width="8" height="15" fill="' + ca + '"/><rect x="282" y="145" width="8" height="15" fill="' + ca + '"/>' + ea(160, 190, "água · diesel · óleo · elevado"); }
else if (ua === "editar") { va += ga(110, 60, 100, 110, 20) + '<rect x="104" y="54" width="112" height="122" fill="none" stroke="' + ca + '" stroke-width="2.5" stroke-dasharray="6 4"/>' + ea(160, 190, "selecione uma peça do tanque"); }
else { va += ga(40, 70, 90, 100, 16); va += '<rect x="160" y="40" width="130" height="130" rx="6" fill="#fff" stroke="' + ba + '"/>'; for (var wa = 0; wa < 6; wa++) va += '<line x1="172" y1="' + (62 + wa * 18) + '" x2="' + (270 - (wa % 3) * 20) + '" y2="' + (62 + wa * 18) + '" stroke="' + (wa === 0 ? da : ia) + '" stroke-width="' + (wa === 0 ? 3 : 2) + '"/>'; va += ea(225, 190, "memorial passo a passo"); }
return fa(va);
}
var ia = "#8a94a3";
var ja = {
novo: { titulo: "Novo tanque", oQueE: "Tanque metálico calculado: vertical de fundo plano, horizontal sobre selas ou elevado em torre — costado por anéis, fundo, teto, vento, ancoragem e acessórios.", ondeUsa: "Reservatório de água, tanque de diesel e óleo, produto industrial.", dica: "Digite o volume e clique em Dimensionar: o sistema escolhe D e H de menor peso e explica. Depois posicione com um clique." },
modelos: { titulo: "Modelos de tanque", oQueE: "Tanques típicos já dimensionados (água 5 a 1.000 m³, diesel horizontal, óleo, elevado) e os seus modelos salvos.", ondeUsa: "Começar rápido e ajustar.", dica: "Salve o tanque do diálogo como seu modelo: ele aparece aqui da próxima vez." },
editar: { titulo: "Editar tanque", oQueE: "Abre o tanque selecionado com os dados dele e refaz no lugar (um Ctrl+Z volta).", ondeUsa: "Mudar altura, teto, produto ou acessórios depois de posicionado.", dica: "Selecione qualquer peça do tanque (anel, teto, escada) antes." },
calcular: { titulo: "Calcular e memorial", oQueE: "As verificações passo a passo (API 650, NBR 6123, NR-12), as decisões do sistema, as cargas na fundação, o quantitativo e o memorial para imprimir.", ondeUsa: "Entregar o cálculo do tanque.", dica: "Com um tanque selecionado, mostra o dele; sem seleção, o último calculado." }
};
function ka(ua) { var va = ja[ua]; if (!va) return null; var wa = h(va); wa.svg = ha(ua); return wa; }
var la = Math.PI, ma = [10, 20, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000];
function na(ua, va) { for (var wa = 0; wa < ma.length; wa++) { var xa = true; for (var ya = 0; ya < ua.length; ya++) if (ua[ya] / ma[wa] > va[ya]) xa = false; if (xa) return ma[wa]; } return ma[ma.length - 1]; }
function oa(ua, va, wa) { this.D = ua; this.AP = wa; this.x = va.coluna.x + 3; this.w = va.coluna.w - 6; this.y = va.coluna.y + 4; this.yMax = va.carimbo.y - 3; }
oa.prototype.titulo = function (ua) { var va = this.D.E.T; if (this.y + va.tabelaCab * 2 > this.yMax) return false; this.D.texto(this.x, this.y + va.tabelaCab * 0.76, ua, va.tabelaCab, { peso: 0.12 }); this.y += va.tabelaCab * 1.5 + 1; return true; };
oa.prototype.tabela = function (ua, va, wa) {
var xa = this.D, ya = xa.E.T, za = Math.max(4.4, ya.tabela * 1.85), Aa = ya.tabelaCab * 1.3 + 2.4, Ba = Math.floor((this.yMax - this.y - Aa - 4) / za); if (Ba < 1) return null;
var Ca = Math.min(Ba, wa || 999), Da = va.length > Ca ? va.slice(0, Math.max(0, Ca - 1)).concat([{ titulo: "... mais " + (va.length - Ca + 1) + " linha(s) - ver o memorial" }]) : va;
var Ea = 0; ua.forEach(function (Ha) { Ea += Ha.w; }); var Fa = this.w / Ea;
var Ga = xa.tabela(this.x, this.y, ua.map(function (Ha) { return { t: Ha.t, w: Ha.w * Fa, al: Ha.al }; }), Da); this.y += Ga.h + 4; return Ga;
};
oa.prototype.notas = function (ua) {
var va = this.D, wa = va.E.T, xa = this; if (!this.titulo("NOTAS")) return;
ua.forEach(function (ya, za) {
var Aa = typeof ya === "object" ? ya : { t: ya }, Ba = (za + 1) + "- ", Ca = xa.AP.largTexto(Ba, wa.nota), Da = xa.AP.quebrar(Aa.t, wa.nota, xa.w - Ca);
if (xa.y + Da.length * wa.nota * 1.42 > xa.yMax) return;
va.texto(xa.x, xa.y + wa.nota * 0.76, Ba, wa.nota, { cor: Aa.cor });
Da.forEach(function (Ea) { va.texto(xa.x + Ca, xa.y + wa.nota * 0.76, Ea, wa.nota, { cor: Aa.cor }); xa.y += wa.nota * 1.42; });
xa.y += 0.6;
});
};
function pa(ua) { var va = 0, wa = 0, xa = {}; i(ua.aberturas && ua.aberturas.lista).forEach(function (ya) { xa[ya.id] = /visita/.test(ya.id) ? "BV" + (++wa) : "N" + (++va); }); return xa; }
function qa(ua, va) {
va = va || {};
var wa = b("BimMetalFabDes", "./metalfabdes.js"), xa = b("AcoPranchas", "./acopranchas.js");
if (!ua || !ua.ok || !ua.par) return { ok: false, motivo: "A folha sai de um cálculo de tanque que fechou.", folhas: [] };
if (!wa || !wa.montar || !xa) return { ok: false, motivo: "Os motores de desenho (js/metalfabdes.js, js/acopranchas.js) não carregaram.", folhas: [] };
var ya = ua.par, za = ua.quantitativo || {}, Aa = pa(ua), Ba = i(ua.aberturas && ua.aberturas.lista);
var Ca = (ya.tipo === "horizontal" ? "TANQUE HORIZONTAL" : (ya.tipo === "elevado" ? "RESERVATÓRIO ELEVADO" : "TANQUE")) + " Ø " + l(ya.D * 1000, 0) + (ya.tipo === "horizontal" ? " × " + l(ya.L * 1000, 0) : " × " + l(ya.H * 1000, 0)) + " mm";
var Da = { id: "tanque", titulo: Ca, desenhar: function (Fa, Ga) {
var Ha = Fa.E.T, Ia = Ga.area, Ja = null, Ka, La, Ma = Ia.y + Ia.h * 0.62;
if (ya.tipo !== "horizontal") {
var Na = ya.D * 1000, Oa = ya.H * 1000, Pa = la * Na, Qa = za.planoChapas, Ra = ua.costado.aneis;
var Sa = na([Pa, Oa], [Ia.w - 30, Ia.h * 0.42]); Ja = Sa;
var Ta = xa.tituloVista(Fa, Ia.x + 2, Ia.y + 2, "COSTADO PLANIFICADO (VISTO DE FORA) - CHAPAS, JUNTAS E ABERTURAS", "ESCALA 1:" + Sa);
Ka = Ia.x + 18; La = Ia.y + 2 + Ta + 4;
var Ua = function (Qb) { return La + (Oa - Qb) / Sa; }, Va = function (Qb) { return Ka + (((Qb % 360) + 360) % 360) / 360 * Pa / Sa; };
Ra.forEach(function (Qb, Rb) {
var Sb = Qb.z0 * 1000, Tb = (Qb.z0 + Qb.largura) * 1000;
Fa.ret(Ka, Ua(Tb), Pa / Sa, (Tb - Sb) / Sa, "MET-PERFIL");
if (Qa && Qa.aneis[Rb]) Qa.aneis[Rb].juntas.forEach(function (Ub) { Fa.linha(Va(Ub), Ua(Tb), Va(Ub), Ua(Sb), "MET-PERFIL"); });
Fa.texto(Ka - 2, (Ua(Sb) + Ua(Tb)) / 2, "A" + Qb.i + " #" + l(Qb.t, 1).replace(",0", ""), Ha.minimo, { al: "D", meio: true });
Fa.cota(Ka + Pa / Sa, Ua(Sb), Ka + Pa / Sa, Ua(Tb), 4, String(Math.round(Tb - Sb)));
});
Ba.filter(function (Qb) { return Qb.onde === "costado"; }).forEach(function (Qb) {
var Rb = Va(Qb.ang), Sb = Ua(Qb.cota * 1000);
if (Qb.reforco) Fa.circ(Rb, Sb, Math.max(0.5, Qb.reforco.Do / 2 / Sa), "MET-FINA");
Fa.circ(Rb, Sb, Math.max(0.4, (Qb.OD || Qb.furo) / 2 / Sa), "MET-PRINCIPAL");
Fa.texto(Rb, Sb - Math.max(1.6, (Qb.reforco ? Qb.reforco.Do : Qb.furo) / 2 / Sa) - 1, Aa[Qb.id], Ha.minimo, { al: "C" });
});
Fa.cota(Ka, Ua(0), Ka + Pa / Sa, Ua(0), -5, String(Math.round(Pa)));
[0, 90, 180, 270].forEach(function (Qb) { Fa.texto(Va(Qb), Ua(0) + 9.5, Qb + "°", Ha.minimo, { al: "C" }); });
var Wa = (ua.teto && ua.teto.flecha ? ua.teto.flecha : 0) * 1000, Xa = ya.tipo === "elevado" ? ya.alturaTorre * 1000 : 0, Ya = Xa + Oa + Wa;
var Za = Ua(0) + 16, _a = (Ia.y + Ia.h - Za - 4) * 0.58, $a = na([Na, Ya], [Ia.w * 0.45 - 30, _a - 14]); Ma = Za + _a + 6;
var ab = xa.tituloVista(Fa, Ia.x + 2, Za, "ELEVAÇÃO", "ESCALA 1:" + $a), bb = Ia.x + 20, cb = Za + ab + 4 + Wa / $a, db = function (Qb) { return cb + (Xa + Oa - Qb) / $a; };
Ra.forEach(function (Qb) { Fa.ret(bb, db(Xa + (Qb.z0 + Qb.largura) * 1000), Na / $a, Qb.largura * 1000 / $a, "MET-PERFIL"); });
if (ya.teto === "domo" || /conico/.test(ya.teto)) { var eb = bb + Na / $a / 2, fb = db(Xa + Oa); if (ya.teto === "domo") { var gb = []; for (var hb = 0; hb <= 16; hb++) { var ib = -1 + 2 * hb / 16; gb.push([eb + ib * Na / $a / 2, fb - Wa / $a * (1 - ib * ib)]); } Fa.poli(gb, "MET-PERFIL"); } else Fa.poli([[bb, fb], [eb, fb - Wa / $a], [bb + Na / $a, fb]], "MET-PERFIL"); }
i(ua.contraventamento && ua.contraventamento.aneis).forEach(function (Qb) { var Rb = db(Xa + Qb.cota * 1000); Fa.linha(bb - Qb.secao.b / $a, Rb, bb + Na / $a + Qb.secao.b / $a, Rb, "MET-PRINCIPAL"); });
if (ya.tipo === "elevado" && ua.torre) { var jb = ua.torre.raioBase * 1000 / $a, kb = ua.torre.raioTopo * 1000 / $a, lb = bb + Na / $a / 2; Fa.linha(lb - jb, db(0), lb - kb, db(Xa), "MET-PERFIL"); Fa.linha(lb + jb, db(0), lb + kb, db(Xa), "MET-PERFIL"); for (var mb = 0; mb < ua.torre.paineis; mb++) { var nb = Xa * mb / ua.torre.paineis, ob = Xa * (mb + 1) / ua.torre.paineis, pb = jb + (kb - jb) * mb / ua.torre.paineis, qb = jb + (kb - jb) * (mb + 1) / ua.torre.paineis; Fa.linha(lb - pb, db(nb), lb + qb, db(ob), "MET-SECUNDARIO"); Fa.linha(lb + pb, db(nb), lb - qb, db(ob), "MET-SECUNDARIO"); } Fa.cota(bb - 8, db(0), bb - 8, db(Xa), 0, String(Math.round(Xa))); }
Fa.linha(bb - 10, db(0), bb + Na / $a + 10, db(0), "MET-FINA");
Fa.cota(bb, db(0) + 0.1, bb + Na / $a, db(0) + 0.1, -5, String(Math.round(Na)));
Fa.cota(bb + Na / $a, db(Xa), bb + Na / $a, db(Xa + Oa), 6, String(Math.round(Oa)));
var rb = db(Xa + ua.geometria.nivel * 1000); Fa.linha(bb + 1, rb, bb + Na / $a - 1, rb, "MET-OCULTA"); Fa.texto(bb + Na / $a / 2, rb - 1, "NÍVEL DE PROJETO " + l(ua.geometria.nivel, 2) + " m", Ha.minimo, { al: "C" });
var sb = Ia.x + Ia.w * 0.5, tb = na([Na * 1.25, Na * 1.25], [Ia.w * 0.5 - 12, _a - 14]);
var ub = xa.tituloVista(Fa, sb, Za, "PLANTA", "ESCALA 1:" + tb), vb = sb + Ia.w * 0.25, wb = Za + ub + 6 + Na * 0.62 / tb, xb = Na / 2 / tb;
Fa.circ(vb, wb, xb, "MET-PERFIL"); Fa.circ(vb, wb, xb + (ua.fundo ? ua.fundo.projecao * 1000 / tb : 0.5), "MET-FINA");
Fa.linha(vb - xb - 4, wb, vb + xb + 4, wb, "MET-EIXO"); Fa.linha(vb, wb - xb - 4, vb, wb + xb + 4, "MET-EIXO");
Fa.texto(vb + xb + 5, wb, "0°", Ha.minimo, { al: "E", meio: true }); Fa.texto(vb, wb - xb - 5, "90°", Ha.minimo, { al: "C" });
var yb = 0;
Ba.forEach(function (Qb) {
var Rb = Qb.onde === "teto" ? 45 + 90 * (yb++) : Qb.ang, Sb = Qb.onde === "teto" ? xb * 0.45 : xb, Tb = Math.cos(Rb * la / 180), Ub = Math.sin(Rb * la / 180), Vb = vb + Sb * Tb, Wb = wb - Sb * Ub;
Fa.circ(Vb, Wb, Math.max(0.6, (Qb.OD || Qb.furo) / 2 / tb), "MET-PRINCIPAL");
Fa.texto(vb + (Sb + 5) * Tb, wb - (Sb + 5) * Ub, Aa[Qb.id], Ha.minimo, { al: "C", meio: true });
});
if (ua.estabilidade && ua.estabilidade.chumbadores) { var zb = ua.estabilidade.chumbadores; for (var Ab = 0; Ab < zb.n; Ab++) { var Bb = 2 * la * (Ab + 0.5) / zb.n; Fa.circ(vb + zb.dc * 500 / tb * Math.cos(Bb), wb - zb.dc * 500 / tb * Math.sin(Bb), 0.5, "MET-PRINCIPAL"); } }
} else {
var Cb = ya.L * 1000, Db = ya.D * 1000, Eb = ya.alturaSela * 1000, Fb = na([Cb, Db + Eb], [Ia.w * 0.6, Ia.h * 0.6]); Ja = Fb;
var Gb = xa.tituloVista(Fa, Ia.x + 2, Ia.y + 2, "ELEVAÇÃO LATERAL", "ESCALA 1:" + Fb), Hb = Ia.x + 20, Ib = Ia.y + 2 + Gb + 6, Jb = Ib + Db / 2 / Fb;
Fa.ret(Hb, Ib, Cb / Fb, Db / Fb, "MET-PERFIL");
[ua.selas.A * 1000, Cb - ua.selas.A * 1000].forEach(function (Qb) { Fa.ret(Hb + Qb / Fb - ua.selas.b * 500 / Fb, Ib + Db / Fb, ua.selas.b * 1000 / Fb, Eb / Fb, "MET-PRINCIPAL"); });
Fa.linha(Hb - 10, Ib + (Db + Eb) / Fb, Hb + Cb / Fb + 10, Ib + (Db + Eb) / Fb, "MET-FINA");
Fa.cota(Hb, Ib + (Db + Eb) / Fb, Hb + Cb / Fb, Ib + (Db + Eb) / Fb, -6, String(Math.round(Cb)));
Fa.cota(Hb + Cb / Fb, Ib, Hb + Cb / Fb, Ib + Db / Fb, 6, String(Math.round(Db)));
Fa.cota(Hb, Ib + Db / Fb + 0.1, Hb + ua.selas.A * 1000 / Fb, Ib + Db / Fb + 0.1, -12, String(Math.round(ua.selas.A * 1000)));
Fa.texto(Hb + Cb / Fb / 2, Jb, "COSTADO #" + l(ua.costado.aneis[0].t, 1) + " - TAMPOS #" + l(ua.costado.tampo, 1), Ha.minimo, { al: "C", meio: true });
}
var Kb = { coluna: { x: Ia.x + 2, y: Ma, w: Ia.w * 0.5 - 6 }, carimbo: { y: Ia.y + Ia.h - 2 } }, Lb = { coluna: { x: Ia.x + Ia.w * 0.5 + 2, y: Ma, w: Ia.w * 0.5 - 6 }, carimbo: { y: Ia.y + Ia.h - 2 } };
var Mb = new oa(Fa, Kb, xa), Nb = new oa(Fa, Lb, xa);
Mb.titulo("LISTA DE MATERIAIS");
Mb.tabela([{ t: "ITEM", w: 46, al: "E" }, { t: ["ESP.", "(mm)"], w: 12 }, { t: "QTD", w: 10 }, { t: ["MASSA", "(kg)"], w: 16 }], i(za.chapas).map(function (Qb) { return [ra(Qb.item).replace(/ — /g, " - "), l(Qb.t, 1), String(Qb.qtd), l(Qb.massa, 0)]; }).concat([{ total: ["TOTAL DO TANQUE (AÇO)", "", "", l(za.pesos ? za.pesos.total : 0, 0)] }]), 14);
if (za.mapaSoldas) { Nb.titulo("SOLDAS"); Nb.tabela([{ t: "TIPO DE JUNTA", w: 52, al: "E" }, { t: ["COMPR.", "(m)"], w: 16 }], za.mapaSoldas.tipos.map(function (Qb) { return [Qb.tipo, l(Qb.m, 1)]; }).concat([{ total: ["TOTAL", l(za.mapaSoldas.total, 1)] }]), 9); }
var Ob = new oa(Fa, Ga, xa);
if (ya.tipo !== "horizontal") {
Ob.titulo("ANÉIS DO COSTADO");
Ob.tabela([{ t: "ANEL", w: 12 }, { t: ["ESP.", "(mm)"], w: 14 }, { t: ["ALT.", "(mm)"], w: 16 }, { t: "CHAPAS", w: 16 }, { t: ["COMPR.", "(mm)"], w: 18 }, { t: ["MASSA", "(kg)"], w: 18 }],
ua.costado.aneis.map(function (Qb, Rb) { var Sb = za.planoChapas ? za.planoChapas.aneis[Rb] : null; return [String(Qb.i), l(Qb.t, 1), String(Math.round(Qb.largura * 1000)), Sb ? String(Sb.n) : "-", Sb ? String(Math.round(Sb.comprimento * 1000)) : "-", l(Qb.massa, 0)]; }), 10);
}
if (Ba.length) { Ob.titulo("ABERTURAS"); Ob.tabela([{ t: "MARCA", w: 14 }, { t: "DN", w: 12 }, { t: ["COTA", "(mm)"], w: 16 }, { t: "ÂNG.", w: 12 }, { t: ["REFORÇO", "(mm)"], w: 30 }], Ba.map(function (Qb) { return [Aa[Qb.id], String(Qb.dn), Qb.onde === "teto" ? "TETO" : String(Math.round(Qb.cota * 1000)), Qb.onde === "teto" ? "-" : String(Math.round(Qb.ang)) + "°", Qb.reforco ? "Ø" + Math.round(Qb.reforco.Do) + " #" + l(Qb.reforco.t, 1) : "-"]; }), 12); }
if (ua.torre && ua.torre.ligacoes) { var Pb = ua.torre.ligacoes; Ob.titulo("TORRE"); Ob.tabela([{ t: "ITEM", w: 26, al: "E" }, { t: "ESPECIFICAÇÃO", w: 60, al: "E" }], [["Pilares", ua.torre.pilares + " × " + ua.torre.pilar], ["Diagonais", ra(ua.torre.diagonal)], ["Placa de base", Pb.placaBase && Pb.placaBase.dimensoes ? Pb.placaBase.dimensoes.B + "×" + Pb.placaBase.dimensoes.L + "×" + Pb.placaBase.dimensoes.t + " mm, " + Pb.placaBase.dimensoes.chumbadores.n + " chumb. " + Pb.placaBase.dimensoes.chumbadores.id : "-"], ["Lig. diagonal", Pb.diagonal ? Pb.diagonal.parafusos + " × A325 " + Pb.diagonal.d + ", gusset #" + l(Pb.diagonal.gusset.t, 1) : "-"]], 6); }
Ob.notas([ua.resumo, "Cálculo: API 650 (costado, fundo, teto, aberturas 5.7), NBR 6123 (vento), NR-12 (acessos) - ver o memorial de cálculo.",
"Juntas verticais do costado de topo com penetração total, defasadas no mínimo 5·t entre anéis (API 650, 5.1.5.2).", "Cotas em mm. Ângulos no sentido anti-horário a partir de 0° (planta).",
{ t: i(ua.naoVerificado).length + " item(ns) não verificado(s) neste cálculo - ver o memorial [PENDENTE].", cor: xa.VERMELHO }].concat(ua.incompleto ? [{ t: "INCOMPLETO: " + ua.incompleto + " [PENDENTE].", cor: xa.VERMELHO }] : []).concat(ua.aConfirmar ? [{ t: "A CONFIRMAR: ancoragem dos chumbadores " + (ya.tipo === "elevado" ? "da torre" : "do tanque") + " sem o fck do concreto da fundação - informe o fck [PENDENTE].", cor: xa.VERMELHO }] : []));
return { escala: Ja ? "1:" + Ja : "INDICADA" };
} };
var Ea = wa.montar([Da], { codigo: va.codigo || "TQ-01", obra: va.obra || "", revisao: va.revisao || "R00", empresa: va.empresa, responsavel: va.responsavel, registro: va.registro, descricaoRevisao: "EMISSÃO INICIAL - TANQUE", logo: va.logo });
if (Ea && ua.incompleto) Ea.avisos = i(Ea.avisos).concat(["INCOMPLETO — " + ua.incompleto + ": não calculadas neste cálculo — detalhe antes de emitir."]);
if (Ea && ua.aConfirmar) Ea.avisos = i(Ea.avisos).concat(["A CONFIRMAR: " + (ua.par && ua.par.tipo === "elevado" ? "placa de base da torre" : "chumbadores do tanque") + " sem o fck do concreto da fundação (ancoragem do chumbador não verificada) — informe o fck da fundação antes de emitir."]);
return Ea;
}
function ra(ua) { return ua == null ? "" : String(ua); }
function sa(ua, va) { var wa = b("BimMetalFabDes", "./metalfabdes.js"); return wa && wa.pdf && ua && ua.ok ? wa.pdf(ua.folhas, va || "Tanque") : null; }
var ta = { folha: qa, pdfFolha: sa, gerar: R, gerarResultado: S, massasPorParte: U, identidade: W, tanques: X, parParaRefazer: Y, contorno: Z, esquema: _, desenho: ha, dica: ka, DICAS: ja };
a.MetalTanque = ta;
if (typeof module !== "undefined" && module.exports) module.exports = ta;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
