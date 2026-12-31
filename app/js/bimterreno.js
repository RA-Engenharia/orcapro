/*RA:07cfc6befa29556b4a7a5111e19af700:f0efeaa33e01353e02ec851ed0d4da13*/
(function (a) {
"use strict";
function b(sa, ta) {
if (a[sa]) return a[sa];
if (typeof require === "function") { try { return require(ta); } catch (ua) {} }
return null;
}
function c(sa, ta) { if (sa == null || sa === "") return ta; var ua = Number(sa); return isFinite(ua) ? ua : ta; }
function d(sa) { return typeof sa === "number" && isFinite(sa); }
function e(sa) { return Array.isArray(sa) ? sa : []; }
function f(sa) { return sa == null ? "" : String(sa); }
function g(sa) { return Math.round(sa * 10000) / 10000; }
function h(sa) { return Math.round(sa * 1e6) / 1e6; }
function i(sa) { return sa == null ? sa : JSON.parse(JSON.stringify(sa)); }
function j(sa, ta) { return !!sa && Object.prototype.hasOwnProperty.call(sa, ta); }
var k = { pontos: 5000, contorno: 500, coord: 1e6, cota: 1e4, espessura: { min: 0.05, max: 100 }, passo: { min: 0.05, max: 50 },
desloc: 1000, niveisCurva: 400, texto: 80 };
var l = 1.0;
var m = 1.0;
var n = 5;
var o = "Terra";
var p = {
arvore: { rotulo: "Árvore", altura: 5.0, raio: 2.0 }, arbusto: { rotulo: "Arbusto", altura: 1.2, raio: 0.7 },
poste: { rotulo: "Poste de iluminação", altura: 6.0, raio: 0.1 }, banco: { rotulo: "Banco", altura: 0.45, raio: 0.9 },
carro: { rotulo: "Carro (vaga)", altura: 1.5, raio: 2.3 }, lixeira: { rotulo: "Lixeira", altura: 0.9, raio: 0.25 }
};
var q = {
corte: { rotulo: "Corte (escavação)", unidade: "M3", grupos: ["Escavação Horizontal", "Escavação Vertical a Céu Aberto", "Escavação em Material de 3ª Categoria"], re: /^ESCAVA[ÇC][ÃA]O\b/ },
aterro: { rotulo: "Aterro (preenchimento)", unidade: "M3", grupos: ["Aterro e Reaterro de Valas"], re: /^(ATERRO|REATERRO)/ },
areaLimpeza: { rotulo: "Limpeza do terreno (dentro do pé do talude)", unidade: "M2", grupos: [], re: /^LIMPEZA MECANIZADA DE CAMADA VEGETAL/ },
areaTalude: { rotulo: "Proteção do talude", unidade: "M2", grupos: [], re: /^(PLANTIO DE GRAMA [^.]*EM PLACAS|REVESTIMENTO VEGETAL)/ },
vegetal: { rotulo: "Camada vegetal removida", unidade: "M3", grupos: [], re: /^(?!)/ },
transporteVol: { rotulo: "Escavação com carga e transporte (DMT até 200 m)", unidade: "M3", grupos: [], re: /^ESCAVA[ÇC][ÃA]O HORIZONTAL, INCLUINDO.*DMT AT[ÉE] 200 ?M/ },
transporteMomento: { rotulo: "Transporte com caminhão basculante (m³·km)", unidade: "M3XKM", grupos: [], re: /^TRANSPORTE COM CAMINH[ÃA]O BASCULANTE/ }
};
function r(sa) { return Array.isArray(sa) ? [Number(sa[0]), Number(sa[1])] : (sa ? [Number(sa.x), Number(sa.z)] : [NaN, NaN]); }
function s(sa) { var ta = 0; for (var ua = 0, va = sa.length; ua < va; ua++) { var wa = sa[ua], xa = sa[(ua + 1) % va]; ta += wa[0] * xa[1] - xa[0] * wa[1]; } return ta / 2; }
function t(sa, ta) {
var ua = 0, va = sa.length;
for (var wa = 0; wa < (ta === false ? va - 1 : va); wa++) { var xa = sa[wa], ya = sa[(wa + 1) % va]; ua += Math.sqrt((ya[0] - xa[0]) * (ya[0] - xa[0]) + (ya[1] - xa[1]) * (ya[1] - xa[1])); }
return ua;
}
function u(sa) { return s(sa) < 0 ? sa.slice().reverse() : sa.slice(); }
function v(sa) {
var ta = 0, ua = 0, va = 0;
for (var wa = 0, xa = sa.length; wa < xa; wa++) {
var ya = sa[wa], za = sa[(wa + 1) % xa], Aa = ya[0] * za[1] - za[0] * ya[1];
ta += Aa; ua += (ya[0] + za[0]) * Aa; va += (ya[1] + za[1]) * Aa;
}
ta /= 2;
if (Math.abs(ta) < 1e-14) return { a: 0, cx: 0, cz: 0 };
return { a: ta, cx: ua / (6 * ta), cz: va / (6 * ta) };
}
function w(sa, ta) {
var ua = [], va = sa.length; if (!va) return ua;
var wa = sa[va - 1], xa = ta(wa);
for (var ya = 0; ya < va; ya++) {
var za = sa[ya], Aa = ta(za);
if (Aa >= 0) {
if (xa < 0) { var Ba = xa / (xa - Aa); ua.push([wa[0] + Ba * (za[0] - wa[0]), wa[1] + Ba * (za[1] - wa[1])]); }
ua.push(za);
} else if (xa >= 0) { var Ca = xa / (xa - Aa); ua.push([wa[0] + Ca * (za[0] - wa[0]), wa[1] + Ca * (za[1] - wa[1])]); }
wa = za; xa = Aa;
}
return ua;
}
function x(sa, ta) {
var ua = sa;
for (var va = 0; va < ta.length && ua.length; va++) {
var wa = ta[va], xa = ta[(va + 1) % ta.length], ya = xa[0] - wa[0], za = xa[1] - wa[1];
ua = w(ua, function (Aa) { return ya * (Aa[1] - wa[1]) - za * (Aa[0] - wa[0]); });
}
return ua;
}
function y(sa, ta, ua) {
var va = ua[0] - ta[0], wa = ua[1] - ta[1], xa = va * va + wa * wa, ya = xa > 0 ? ((sa[0] - ta[0]) * va + (sa[1] - ta[1]) * wa) / xa : 0;
ya = Math.max(0, Math.min(1, ya));
var za = ta[0] + ya * va - sa[0], Aa = ta[1] + ya * wa - sa[1];
return Math.sqrt(za * za + Aa * Aa);
}
function z(sa, ta) {
var ua = sa[0], va = sa[1], wa = false;
for (var xa = 0, ya = ta.length - 1; xa < ta.length; ya = xa++) {
var za = ta[xa], Aa = ta[ya];
if (y(sa, za, Aa) < 1e-9) return true;
if (((za[1] > va) !== (Aa[1] > va)) && (ua < (Aa[0] - za[0]) * (va - za[1]) / (Aa[1] - za[1]) + za[0])) wa = !wa;
}
return wa;
}
function A(sa, ta, ua, va) {
function wa(Ba, Ca, Da) { var Ea = (Ca[0] - Ba[0]) * (Da[1] - Ba[1]) - (Ca[1] - Ba[1]) * (Da[0] - Ba[0]); return Math.abs(Ea) < 1e-12 ? 0 : (Ea > 0 ? 1 : -1); }
var xa = wa(sa, ta, ua), ya = wa(sa, ta, va), za = wa(ua, va, sa), Aa = wa(ua, va, ta);
return xa !== ya && za !== Aa && xa !== 0 && ya !== 0 && za !== 0 && Aa !== 0;
}
function B(sa) {
var ta = e(sa).map(r);
if (ta.length < 3) return { ok: false, motivo: "O contorno precisa de 3 pontos ou mais." };
if (ta.length > k.contorno) return { ok: false, motivo: "Contorno com pontos demais (máximo " + k.contorno + ")." };
if (ta.some(function (ya) { return !d(ya[0]) || !d(ya[1]) || Math.abs(ya[0]) > k.coord || Math.abs(ya[1]) > k.coord; })) return { ok: false, motivo: "Ponto inválido no contorno." };
var ua = [];
ta.forEach(function (ya) { var za = ua[ua.length - 1]; if (!za || Math.abs(za[0] - ya[0]) > 1e-6 || Math.abs(za[1] - ya[1]) > 1e-6) ua.push(ya); });
if (ua.length > 3 && Math.abs(ua[0][0] - ua[ua.length - 1][0]) < 1e-6 && Math.abs(ua[0][1] - ua[ua.length - 1][1]) < 1e-6) ua.pop();
if (ua.length < 3) return { ok: false, motivo: "O contorno precisa de 3 pontos diferentes." };
var va = Math.abs(s(ua));
if (!(va > 1e-6)) return { ok: false, motivo: "O contorno não tem área: os pontos estão alinhados ou os lados se cruzam." };
for (var wa = 0; wa < ua.length; wa++) for (var xa = wa + 1; xa < ua.length; xa++) {
if (xa === wa + 1 || (wa === 0 && xa === ua.length - 1)) continue;
if (A(ua[wa], ua[(wa + 1) % ua.length], ua[xa], ua[(xa + 1) % ua.length])) return { ok: false, motivo: "O contorno se cruza: desenhe sem lados cruzados." };
}
return { ok: true, pts: u(ua), area: va };
}
function C(sa) {
var ta = sa.length, ua = 1e-6, va = false;
function wa(Ra, Sa) {
var Ta = 0;
for (var Ua = 0; Ua < ta; Ua++) {
var Va = sa[Ua], Wa = sa[(Ua + 1) % ta], Xa = (Wa[0] - Va[0]) * (Sa - Va[1]) - (Ra - Va[0]) * (Wa[1] - Va[1]);
if (Va[1] <= Sa) { if (Wa[1] > Sa && Xa > 0) Ta++; } else if (Wa[1] <= Sa && Xa < 0) Ta--;
}
return Ta;
}
for (var xa = 0; xa < ta; xa++) {
var ya = sa[xa], za = sa[(xa + 1) % ta], Aa = za[0] - ya[0], Ba = za[1] - ya[1], Ca = Math.sqrt(Aa * Aa + Ba * Ba), Da = [0, 1];
for (var Ea = 0; Ea < ta; Ea++) {
var Fa = sa[Ea], Ga = sa[(Ea + 1) % ta];
if (Ea !== xa && Ea !== (xa + 1) % ta && y(Fa, ya, za) < ua) Da.push(((Fa[0] - ya[0]) * Aa + (Fa[1] - ya[1]) * Ba) / (Ca * Ca));
if (Ea !== xa && A(ya, za, Fa, Ga)) return "cruza";
}
Da.sort(function (Ra, Sa) { return Ra - Sa; });
for (var Ha = 0; Ha + 1 < Da.length; Ha++) {
var Ia = (Da[Ha + 1] - Da[Ha]) * Ca; if (Ia < ua * 10) continue;
var Ja = (Da[Ha] + Da[Ha + 1]) / 2, Ka = Math.min(1e-4, Ia / 100), La = ya[0] + Ja * Aa, Ma = ya[1] + Ja * Ba, Na = -Ba / Ca * Ka, Oa = Aa / Ca * Ka;
var Pa = wa(La + Na, Ma + Oa), Qa = wa(La - Na, Ma - Oa);
if (Pa < 0 || Pa > 1 || Qa < 0 || Qa > 1) return "cruza";
if (Pa === Qa) va = true;
}
}
return va ? "volta" : null;
}
function D(sa) {
var ta = v(sa), ua = [ta.cx, ta.cz], va = sa.length;
function wa(Fa) { var Ga = Infinity; for (var Ha = 0; Ha < va; Ha++) Ga = Math.min(Ga, y(Fa, sa[Ha], sa[(Ha + 1) % va])); return Ga; }
var xa = S(sa), ya = 24, za = null, Aa = -1;
if (z(ua, sa) && wa(ua) > 0.1 * Math.min(xa[2] - xa[0], xa[3] - xa[1])) return ua;
for (var Ba = 0; Ba < ya; Ba++) for (var Ca = 0; Ca < ya; Ca++) {
var Da = [xa[0] + (Ba + 0.5) / ya * (xa[2] - xa[0]), xa[1] + (Ca + 0.5) / ya * (xa[3] - xa[1])];
if (!z(Da, sa)) continue;
var Ea = wa(Da); if (Ea > Aa + 1e-9) { Aa = Ea; za = Da; }
}
return za || ua;
}
function E(sa) {
var ta = sa.length; if (ta < 3) return [];
var ua = Infinity, va = Infinity, wa = -Infinity, xa = -Infinity;
sa.forEach(function (Ya) { if (Ya[0] < ua) ua = Ya[0]; if (Ya[0] > wa) wa = Ya[0]; if (Ya[1] < va) va = Ya[1]; if (Ya[1] > xa) xa = Ya[1]; });
var ya = (ua + wa) / 2, za = (va + xa) / 2, Aa = Math.max(wa - ua, xa - va) || 1;
var Ba = new Array(ta);
for (var Ca = 0; Ca < ta; Ca++) Ba[Ca] = [(sa[Ca][0] - ya) / Aa, (sa[Ca][1] - za) / Aa];
var Da = 1e-14;
var Ea = []; for (Ca = 0; Ca < ta; Ca++) Ea.push(Ca);
Ea.sort(function (Ya, Za) { return Ba[Ya][0] - Ba[Za][0] || Ba[Ya][1] - Ba[Za][1]; });
var Fa = 2;
while (Fa < ta && Math.abs(F(Ba, Ea[0], Ea[1], Ea[Fa])) <= Da) Fa++;
if (Fa >= ta) return [];
var Ga = [], Ha = Ea.slice(0, Fa), Ia = Ea[Fa], Ja = F(Ba, Ea[0], Ea[1], Ia);
for (Ca = 0; Ca + 1 < Ha.length; Ca++) Ga.push(Ja > 0 ? [Ha[Ca], Ha[Ca + 1], Ia] : [Ha[Ca + 1], Ha[Ca], Ia]);
var Ka = Ja > 0 ? Ha.concat([Ia]) : [Ha[0], Ia].concat(Ha.slice(1).reverse());
for (var La = Fa + 1; La < ta; La++) {
var Ma = Ea[La], Na = Ka.length, Oa = [];
for (Ca = 0; Ca < Na; Ca++) Oa.push(F(Ba, Ka[Ca], Ka[(Ca + 1) % Na], Ma) < -Da);
var Pa = -1;
for (Ca = 0; Ca < Na; Ca++) if (Oa[Ca] && !Oa[(Ca - 1 + Na) % Na]) { Pa = Ca; break; }
if (Pa < 0) { if (Oa[0]) Pa = 0; else continue; }
var Qa = Pa, Ra = 0;
while (Oa[Qa % Na] && Ra < Na) { var Sa = Ka[Qa % Na], Ta = Ka[(Qa + 1) % Na]; Ga.push([Ta, Sa, Ma]); Qa++; Ra++; }
var Ua = [], Va = Pa % Na, Wa = Qa % Na;
Ua.push(Ka[Va]); Ua.push(Ma);
for (Ca = Wa; Ca !== Va; Ca = (Ca + 1) % Na) Ua.push(Ka[Ca]);
Ka = Ua;
}
H(Ba, Ga);
var Xa = [];
Ga.forEach(function (Ya) {
var Za = Ya[0], _a = Ya[1], $a = Ya[2];
var ab = (sa[_a][0] - sa[Za][0]) * (sa[$a][1] - sa[Za][1]) - (sa[_a][1] - sa[Za][1]) * (sa[$a][0] - sa[Za][0]);
if (Math.abs(ab) < 1e-12) return;
Xa.push(ab > 0 ? [Za, _a, $a] : [Za, $a, _a]);
});
return Xa;
}
function F(sa, ta, ua, va) { return (sa[ua][0] - sa[ta][0]) * (sa[va][1] - sa[ta][1]) - (sa[ua][1] - sa[ta][1]) * (sa[va][0] - sa[ta][0]); }
function G(sa, ta, ua, va, wa) {
var xa = sa[ta][0] - sa[wa][0], ya = sa[ta][1] - sa[wa][1], za = sa[ua][0] - sa[wa][0], Aa = sa[ua][1] - sa[wa][1], Ba = sa[va][0] - sa[wa][0], Ca = sa[va][1] - sa[wa][1];
return (xa * xa + ya * ya) * (za * Ca - Ba * Aa) - (za * za + Aa * Aa) * (xa * Ca - Ba * ya) + (Ba * Ba + Ca * Ca) * (xa * Aa - za * ya);
}
function H(sa, ta) {
var ua = ta.length, va = new Array(3 * ua), wa = new Array(3 * ua), xa = {}, ya = sa.length;
function za(Za) { return Za % 3 === 2 ? Za - 2 : Za + 1; }
function Aa(Za) { return Za % 3 === 0 ? Za + 2 : Za - 1; }
for (var Ba = 0; Ba < ua; Ba++) {
var Ca = ta[Ba]; if (F(sa, Ca[0], Ca[1], Ca[2]) < 0) Ca = [Ca[0], Ca[2], Ca[1]];
va[3 * Ba] = Ca[0]; va[3 * Ba + 1] = Ca[1]; va[3 * Ba + 2] = Ca[2];
}
for (var Da = 0; Da < 3 * ua; Da++) {
wa[Da] = -1;
var Ea = va[Da], Fa = va[za(Da)], Ga = Ea < Fa ? Ea * ya + Fa : Fa * ya + Ea, Ha = xa[Ga];
if (Ha === undefined) xa[Ga] = Da; else { wa[Da] = Ha; wa[Ha] = Da; }
}
function Ia(Za, _a) { wa[Za] = _a; if (_a !== -1) wa[_a] = Za; }
var Ja = []; for (Da = 0; Da < 3 * ua; Da++) Ja.push(Da);
var Ka = 0, La = 400 * ua + 1000;
while (Ja.length && Ka++ < La) {
var Ma = Ja.pop(), Na = wa[Ma]; if (Na === -1) continue;
var Oa = va[Ma], Pa = va[za(Ma)], Qa = va[Aa(Ma)], Ra = va[Aa(Na)];
if (!(G(sa, Oa, Pa, Qa, Ra) > 1e-13)) continue;
if (!(F(sa, Oa, Ra, Qa) > I && F(sa, Ra, Pa, Qa) > I)) continue;
var Sa = za(Ma), Ta = za(Na), Ua = Aa(Na), Va = Aa(Ma);
var Wa = wa[Ta], Xa = wa[Ua], Ya = wa[Sa];
va[Sa] = Ra; va[Na] = Ra; va[Ta] = Pa; va[Ua] = Qa;
Ia(Ma, Wa); Ia(Sa, Ua); Ia(Na, Xa); Ia(Ta, Ya);
Ja.push(Ma, Na, Ta, Va);
}
for (Ba = 0; Ba < ua; Ba++) ta[Ba] = [va[3 * Ba], va[3 * Ba + 1], va[3 * Ba + 2]];
}
var I = 1e-15;
function J(sa) {
var ta = sa.slice().sort(function (za, Aa) { return za[0] - Aa[0] || za[1] - Aa[1]; });
if (ta.length < 3) return ta;
function ua(za, Aa, Ba) { return (Aa[0] - za[0]) * (Ba[1] - za[1]) - (Aa[1] - za[1]) * (Ba[0] - za[0]); }
var va = [], wa = [];
ta.forEach(function (za) { while (va.length >= 2 && ua(va[va.length - 2], va[va.length - 1], za) <= 0) va.pop(); va.push(za); });
for (var xa = ta.length - 1; xa >= 0; xa--) { var ya = ta[xa]; while (wa.length >= 2 && ua(wa[wa.length - 2], wa[wa.length - 1], ya) <= 0) wa.pop(); wa.push(ya); }
va.pop(); wa.pop();
return va.concat(wa);
}
function K(sa) {
var ta = {}, ua = [], va = 0, wa = 0;
e(sa).forEach(function (za) {
var Aa = Number(za && (za.x != null ? za.x : za[0])), Ba = Number(za && (za.z != null ? za.z : za[1])), Ca = Number(za && (za.y != null ? za.y : za[2]));
if (!d(Aa) || !d(Ba) || !d(Ca)) { wa++; return; }
var Da = Math.round(Aa * 1000) + "|" + Math.round(Ba * 1000);
if (ta[Da]) { va++; return; }
ta[Da] = 1; ua.push([Aa, Ba, Ca]);
});
var xa = [];
if (va) xa.push(va + " ponto(s) repetido(s) na planta (mesmo x, z): ficou o primeiro.");
if (wa) xa.push(wa + " ponto(s) sem coordenada ou sem cota foram ignorados.");
if (ua.length < 3) return { ok: false, motivo: "O terreno precisa de 3 pontos cotados ou mais (distintos na planta).", P: ua, T: [], avisos: xa };
var ya = E(ua.map(function (za) { return [za[0], za[1]]; }));
if (!ya.length) return { ok: false, motivo: "Os pontos estão alinhados: não formam terreno.", P: ua, T: [], avisos: xa };
return L(ua, ya, xa);
}
function L(sa, ta, ua, va) {
ua = ua || [];
var wa = 0, xa = 0, ya = Infinity, za = -Infinity;
sa.forEach(function (Da) { if (Da[2] < ya) ya = Da[2]; if (Da[2] > za) za = Da[2]; });
ta.forEach(function (Da) {
var Ea = sa[Da[0]], Fa = sa[Da[1]], Ga = sa[Da[2]];
var Ha = Fa[0] - Ea[0], Ia = Fa[1] - Ea[1], Ja = Fa[2] - Ea[2], Ka = Ga[0] - Ea[0], La = Ga[1] - Ea[1], Ma = Ga[2] - Ea[2];
wa += Math.abs(Ha * La - Ia * Ka) / 2;
var Na = Ja * La - Ia * Ma, Oa = Ia * Ka - Ha * La, Pa = Ha * Ma - Ja * Ka;
xa += Math.sqrt(Na * Na + Oa * Oa + Pa * Pa) / 2;
});
var Aa = J(sa.map(function (Da) { return [Da[0], Da[1]]; })), Ba = Math.abs(s(Aa));
if (!va && Ba > 0 && Math.abs(Ba - wa) > 1e-6 * Math.max(1, Ba)) ua.push("A triangulação cobriu " + g(wa) + " m² do casco de " + g(Ba) + " m² (pontos quase alinhados na borda).");
var Ca = { ok: true, P: sa, T: ta, areaProjetada: wa, areaSuperficie: xa, zmin: ya, zmax: za, avisos: ua };
Object.defineProperty(Ca, "borda", { get: function () { var Da = M(Ca); Object.defineProperty(Ca, "borda", { value: Da, enumerable: true, configurable: true, writable: true }); return Da; }, set: function (Da) { Object.defineProperty(Ca, "borda", { value: Da, enumerable: true, configurable: true, writable: true }); }, enumerable: true, configurable: true });
N(Ca);
return Ca;
}
function M(sa) {
var ta = {}, ua = {};
sa.T.forEach(function (Aa) { for (var Ba = 0; Ba < 3; Ba++) { var Ca = Aa[Ba], Da = Aa[(Ba + 1) % 3], Ea = Ca < Da ? Ca + "_" + Da : Da + "_" + Ca; ta[Ea] = (ta[Ea] || 0) + 1; } });
sa.T.forEach(function (Aa) { for (var Ba = 0; Ba < 3; Ba++) { var Ca = Aa[Ba], Da = Aa[(Ba + 1) % 3], Ea = Ca < Da ? Ca + "_" + Da : Da + "_" + Ca; if (ta[Ea] === 1) ua[Ca] = Da; } });
var va = Object.keys(ua); if (!va.length) return [];
var wa = Number(va[0]), xa = [wa], ya = ua[wa], za = 0;
while (ya !== wa && ya != null && za++ < 100000) { xa.push(ya); ya = ua[ya]; }
return xa;
}
function N(sa) {
Object.defineProperty(sa, "_g", { get: function () { var ta = O(sa); Object.defineProperty(sa, "_g", { value: ta, enumerable: false, configurable: true, writable: true }); return ta; }, set: function (ta) { Object.defineProperty(sa, "_g", { value: ta, enumerable: false, configurable: true, writable: true }); }, enumerable: false, configurable: true });
}
function O(sa) {
var ta = Infinity, ua = Infinity, va = -Infinity, wa = -Infinity;
sa.P.forEach(function (Ba) { if (Ba[0] < ta) ta = Ba[0]; if (Ba[0] > va) va = Ba[0]; if (Ba[1] < ua) ua = Ba[1]; if (Ba[1] > wa) wa = Ba[1]; });
var xa = Math.max(1, Math.round(Math.sqrt(sa.T.length / 2))), ya = (va - ta) / xa || 1, za = (wa - ua) / xa || 1, Aa = {};
sa.T.forEach(function (Ba, Ca) {
var Da = sa.P[Ba[0]], Ea = sa.P[Ba[1]], Fa = sa.P[Ba[2]];
var Ga = Math.floor((Math.min(Da[0], Ea[0], Fa[0]) - ta) / ya), Ha = Math.floor((Math.max(Da[0], Ea[0], Fa[0]) - ta) / ya);
var Ia = Math.floor((Math.min(Da[1], Ea[1], Fa[1]) - ua) / za), Ja = Math.floor((Math.max(Da[1], Ea[1], Fa[1]) - ua) / za);
for (var Ka = Ga; Ka <= Ha; Ka++) for (var La = Ia; La <= Ja; La++) { var Ma = Ka + "|" + La; (Aa[Ma] = Aa[Ma] || []).push(Ca); }
});
return { g: Aa, x0: ta, z0: ua, cx: ya, cz: za, caixa: [ta, ua, va, wa] };
}
function P(sa, ta) {
var ua = sa.T[ta], va = sa.P[ua[0]], wa = sa.P[ua[1]], xa = sa.P[ua[2]];
var ya = (wa[0] - va[0]) * (xa[1] - va[1]) - (xa[0] - va[0]) * (wa[1] - va[1]);
var za = ((wa[2] - va[2]) * (xa[1] - va[1]) - (xa[2] - va[2]) * (wa[1] - va[1])) / ya;
var Aa = ((xa[2] - va[2]) * (wa[0] - va[0]) - (wa[2] - va[2]) * (xa[0] - va[0])) / ya;
return { a: va[2] - za * va[0] - Aa * va[1], b: za, c: Aa };
}
function Q(sa, ta, ua) {
if (!sa || !sa.ok || !sa._g) return null;
var va = sa._g, wa = va.g[Math.floor((ta - va.x0) / va.cx) + "|" + Math.floor((ua - va.z0) / va.cz)];
if (!wa) {
var xa = Math.min(Math.floor((ta - va.x0) / va.cx), Math.round((va.caixa[2] - va.x0) / va.cx) - 1), ya = Math.min(Math.floor((ua - va.z0) / va.cz), Math.round((va.caixa[3] - va.z0) / va.cz) - 1);
wa = va.g[xa + "|" + ya]; if (!wa) return null;
}
for (var za = 0; za < wa.length; za++) {
var Aa = sa.T[wa[za]], Ba = sa.P[Aa[0]], Ca = sa.P[Aa[1]], Da = sa.P[Aa[2]];
var Ea = (Ca[1] - Da[1]) * (Ba[0] - Da[0]) + (Da[0] - Ca[0]) * (Ba[1] - Da[1]); if (Math.abs(Ea) < 1e-14) continue;
var Fa = ((Ca[1] - Da[1]) * (ta - Da[0]) + (Da[0] - Ca[0]) * (ua - Da[1])) / Ea, Ga = ((Da[1] - Ba[1]) * (ta - Da[0]) + (Ba[0] - Da[0]) * (ua - Da[1])) / Ea, Ha = 1 - Fa - Ga;
if (Fa >= -1e-9 && Ga >= -1e-9 && Ha >= -1e-9) return Fa * Ba[2] + Ga * Ca[2] + Ha * Da[2];
}
return null;
}
function R(sa, ta) {
var ua = [];
sa.T.forEach(function (va, wa) {
var xa = sa.P[va[0]], ya = sa.P[va[1]], za = sa.P[va[2]];
if (Math.max(xa[0], ya[0], za[0]) < ta[0] || Math.min(xa[0], ya[0], za[0]) > ta[2] || Math.max(xa[1], ya[1], za[1]) < ta[1] || Math.min(xa[1], ya[1], za[1]) > ta[3]) return;
ua.push(wa);
});
return ua;
}
function S(sa) {
var ta = Infinity, ua = Infinity, va = -Infinity, wa = -Infinity;
sa.forEach(function (xa) { if (xa[0] < ta) ta = xa[0]; if (xa[0] > va) va = xa[0]; if (xa[1] < ua) ua = xa[1]; if (xa[1] > wa) wa = xa[1]; });
return [ta, ua, va, wa];
}
function T(sa, ta, ua) {
var va = u(ta.map(r)), wa = Math.abs(s(va));
var xa = { corte: 0, aterro: 0, liquido: 0, areaCorte: 0, areaAterro: 0, areaDentro: 0, areaFora: wa, areaProjetada: wa, triangulos: 0 };
if (!sa || !sa.ok) return xa;
R(sa, S(va)).forEach(function (ya) {
var za = sa.T[ya], Aa = [sa.P[za[0]], sa.P[za[1]], sa.P[za[2]]].map(function (Ja) { return [Ja[0], Ja[1]]; });
var Ba = x(va, Aa); if (Ba.length < 3) return;
var Ca = v(Ba); if (!(Ca.a > 1e-12)) return;
var Da = P(sa, ya);
function Ea(Ja) { return Da.a + Da.b * Ja[0] + Da.c * Ja[1] - ua; }
var Fa = w(Ba, Ea), Ga = w(Ba, function (Ja) { return -Ea(Ja); });
var Ha = Fa.length >= 3 ? v(Fa) : { a: 0 }, Ia = Ga.length >= 3 ? v(Ga) : { a: 0 };
if (Ha.a > 0) { xa.corte += Ha.a * Math.max(0, Ea([Ha.cx, Ha.cz])); xa.areaCorte += Ha.a; }
if (Ia.a > 0) { xa.aterro += Ia.a * Math.max(0, -Ea([Ia.cx, Ia.cz])); xa.areaAterro += Ia.a; }
xa.areaDentro += Ca.a; xa.triangulos++;
});
xa.areaFora = Math.max(0, wa - xa.areaDentro); if (xa.areaFora < 1e-9 * Math.max(1, wa)) xa.areaFora = 0;
xa.liquido = xa.corte - xa.aterro;
return xa;
}
function U(sa, ta) {
var ua = u(ta.map(r)), va = Math.abs(s(ua)), wa = 0, xa = 0;
if (sa && sa.ok) R(sa, S(ua)).forEach(function (ya) {
var za = sa.T[ya], Aa = [sa.P[za[0]], sa.P[za[1]], sa.P[za[2]]].map(function (Ea) { return [Ea[0], Ea[1]]; });
var Ba = x(ua, Aa); if (Ba.length < 3) return;
var Ca = v(Ba).a; if (!(Ca > 0)) return;
var Da = P(sa, ya);
wa += Ca; xa += Ca * Math.sqrt(1 + Da.b * Da.b + Da.c * Da.c);
});
return { projetada: wa, superficie: xa, fora: Math.max(0, va - wa), contorno: va };
}
function V(sa, ta) {
var ua = 0;
sa.T.forEach(function (va) {
var wa = sa.P[va[0]], xa = sa.P[va[1]], ya = sa.P[va[2]];
ua += Math.abs((xa[0] - wa[0]) * (ya[1] - wa[1]) - (ya[0] - wa[0]) * (xa[1] - wa[1])) / 2 * ((wa[2] + xa[2] + ya[2]) / 3 - ta);
});
return ua;
}
function W(sa, ta, ua) {
ta = c(ta, m); if (!(ta >= k.passo.min)) ta = m;
ua = ua || n;
var va = []; if (!sa || !sa.ok) return va;
var wa = Math.ceil(sa.zmin / ta - 1e-9), xa = Math.floor(sa.zmax / ta + 1e-9);
if (xa - wa + 1 > k.niveisCurva) { wa = xa - k.niveisCurva + 1; }
for (var ya = wa; ya <= xa; ya++) {
var za = ya * ta, Aa = za + 1e-9, Ba = [];
sa.T.forEach(function (Ca) {
var Da = [sa.P[Ca[0]], sa.P[Ca[1]], sa.P[Ca[2]]], Ea = [];
for (var Fa = 0; Fa < 3; Fa++) {
var Ga = Da[Fa], Ha = Da[(Fa + 1) % 3];
if ((Ga[2] - Aa) * (Ha[2] - Aa) < 0) { var Ia = (Aa - Ga[2]) / (Ha[2] - Ga[2]); Ea.push([Ga[0] + Ia * (Ha[0] - Ga[0]), Ga[1] + Ia * (Ha[1] - Ga[1])]); }
}
if (Ea.length === 2 && Math.abs(Ea[0][0] - Ea[1][0]) + Math.abs(Ea[0][1] - Ea[1][1]) > 1e-7) Ba.push(Ea);
});
X(Ba).forEach(function (Ca) { va.push({ y: h(za), mestra: ya % ua === 0, pts: Ca.pts, fechada: Ca.fechada }); });
}
return va;
}
function X(sa) {
function ta(ya) { return Math.round(ya[0] * 1e5) + "|" + Math.round(ya[1] * 1e5); }
var ua = {}, va = [];
sa.forEach(function (ya, za) { [0, 1].forEach(function (Aa) { var Ba = ta(ya[Aa]); (ua[Ba] = ua[Ba] || []).push(za); }); });
function wa(ya, za) { var Aa = ua[ya] || []; for (var Ba = 0; Ba < Aa.length; Ba++) if (!va[Aa[Ba]] && Aa[Ba] !== za) return Aa[Ba]; return -1; }
var xa = [];
sa.forEach(function (ya, za) {
if (va[za]) return;
va[za] = true;
var Aa = [ya[0], ya[1]];
var Ba = ya[1], Ca;
while ((Ca = wa(ta(Ba), -1)) >= 0) { va[Ca] = true; var Da = sa[Ca], Ea = ta(Da[0]) === ta(Ba) ? Da[1] : Da[0]; Aa.push(Ea); Ba = Ea; }
var Fa = ya[0];
while ((Ca = wa(ta(Fa), -1)) >= 0) { va[Ca] = true; var Ga = sa[Ca], Ha = ta(Ga[0]) === ta(Fa) ? Ga[1] : Ga[0]; Aa.unshift(Ha); Fa = Ha; }
var Ia = Aa.length > 3 && ta(Aa[0]) === ta(Aa[Aa.length - 1]);
if (Ia) Aa.pop();
xa.push({ pts: Aa, fechada: Ia });
});
return xa;
}
function Y(sa) { return (Math.round(sa * 100) / 100).toFixed(2).replace(".", ","); }
function Z(sa, ta, ua) {
var va = r(ta), wa = r(ua), xa = [];
sa.forEach(function (ya) {
var za = ya.pts, Aa = za.length, Ba = ya.fechada ? Aa : Aa - 1;
for (var Ca = 0; Ca < Ba; Ca++) {
var Da = za[Ca], Ea = za[(Ca + 1) % Aa], Fa = (wa[0] - va[0]) * (Ea[1] - Da[1]) - (wa[1] - va[1]) * (Ea[0] - Da[0]);
if (Math.abs(Fa) < 1e-14) continue;
var Ga = ((Da[0] - va[0]) * (Ea[1] - Da[1]) - (Da[1] - va[1]) * (Ea[0] - Da[0])) / Fa, Ha = ((Da[0] - va[0]) * (wa[1] - va[1]) - (Da[1] - va[1]) * (wa[0] - va[0])) / Fa;
if (Ga < 0 || Ga > 1 || Ha < 0 || Ha > 1 || (Ha >= 1 - 1e-12 && (ya.fechada || Ca < Ba - 1))) continue;
xa.push({ x: h(va[0] + Ga * (wa[0] - va[0])), z: h(va[1] + Ga * (wa[1] - va[1])), y: ya.y, texto: Y(ya.y), ang: Math.atan2(Ea[1] - Da[1], Ea[0] - Da[0]), mestra: ya.mestra });
}
});
return xa;
}
function _(sa) {
var ta = [];
sa.forEach(function (ua) {
if (!ua.mestra || ua.pts.length < 2) return;
var va = ua.pts, wa = t(va, ua.fechada), xa = wa / 2, ya = 0;
for (var za = 0; za < (ua.fechada ? va.length : va.length - 1); za++) {
var Aa = va[za], Ba = va[(za + 1) % va.length], Ca = Math.sqrt((Ba[0] - Aa[0]) * (Ba[0] - Aa[0]) + (Ba[1] - Aa[1]) * (Ba[1] - Aa[1]));
if (ya + Ca >= xa && Ca > 0) { var Da = (xa - ya) / Ca; ta.push({ x: h(Aa[0] + Da * (Ba[0] - Aa[0])), z: h(Aa[1] + Da * (Ba[1] - Aa[1])), y: ua.y, texto: Y(ua.y), ang: Math.atan2(Ba[1] - Aa[1], Ba[0] - Aa[0]), mestra: true }); return; }
ya += Ca;
}
});
return ta;
}
function $(sa, ta) {
ta = ta || {};
var ua = e(ta.layers), va = ua.length ? function (Ia) { return ua.indexOf(Ia) >= 0; } : function () { return true; };
var wa = c(ta.zRef, 0), xa = c(ta.espacamento, 0), ya = [];
var za = [], Aa = 0, Ba = {};
e(sa && sa.segmentos).forEach(function (Ia) {
if (!va(Ia.layer || "0")) return;
if (!d(Ia.z1) || !d(Ia.z2)) { Aa++; return; }
Ba[Ia.layer || "0"] = (Ba[Ia.layer || "0"] || 0) + 1;
za.push([Ia.x1, Ia.y1, Ia.z1]); za.push([Ia.x2, Ia.y2, Ia.z2]);
if (xa > 0) {
var Ja = Math.sqrt((Ia.x2 - Ia.x1) * (Ia.x2 - Ia.x1) + (Ia.y2 - Ia.y1) * (Ia.y2 - Ia.y1)), Ka = Math.floor(Ja / xa);
for (var La = 1; La < Ka; La++) { var Ma = La / Ka; za.push([Ia.x1 + Ma * (Ia.x2 - Ia.x1), Ia.y1 + Ma * (Ia.y2 - Ia.y1), Ia.z1 + Ma * (Ia.z2 - Ia.z1)]); }
}
});
e(sa && sa.pontos).forEach(function (Ia) { if (!va(Ia.layer || "0")) return; if (!d(Ia.z)) { Aa++; return; } za.push([Ia.x, Ia.y, Ia.z]); Ba[Ia.layer || "0"] = (Ba[Ia.layer || "0"] || 0) + 1; });
if (Aa) ya.push(Aa + " linha(s)/ponto(s) do DXF sem cota (z) ficaram de fora — o terreno usa só o que tem z.");
var Ca = ta.origem && d(Number(ta.origem.x)) && d(Number(ta.origem.y)) ? { x: Number(ta.origem.x), y: Number(ta.origem.y) } : null;
if (!Ca && za.length) {
var Da = S(za);
if (Math.max(Math.abs(Da[0]), Math.abs(Da[1]), Math.abs(Da[2]), Math.abs(Da[3])) > 1e5) {
Ca = { x: Math.floor(Da[0]), y: Math.floor(Da[1]) };
ya.push("Coordenadas de levantamento (UTM?): a origem do modelo foi para X " + Ca.x + ", Y " + Ca.y + " do DXF.");
}
}
var Ea = Ca ? Ca.x : 0, Fa = Ca ? Ca.y : 0;
var Ga = za.map(function (Ia) { return { x: h(Ia[0] - Ea), z: h(-(Ia[1] - Fa)), y: h(Ia[2] - wa) }; });
var Ha = ba(aa(Ga), k.pontos);
if (Ha.rareados) ya.push("Pontos demais: o terreno ficou com " + Ha.pts.length + " (1 por célula de uma grade), o teto do modelador.");
return { pontos: Ha.pts, origem: Ca, layers: Ba, semCota: Aa, avisos: ya };
}
function aa(sa) {
var ta = {}, ua = [];
sa.forEach(function (va) { var wa = Math.round(va.x * 100) + "|" + Math.round(va.z * 100); if (!ta[wa]) { ta[wa] = 1; ua.push(va); } });
return ua;
}
function ba(sa, ta) {
if (sa.length <= ta) return { pts: sa, rareados: false };
var ua = S(sa.map(function (ya) { return [ya.x, ya.z]; })), va = Math.sqrt((ua[2] - ua[0]) * (ua[3] - ua[1]) / ta) || 1, wa = {}, xa = [];
while (true) {
wa = {}; xa = [];
sa.forEach(function (ya) { var za = Math.floor((ya.x - ua[0]) / va) + "|" + Math.floor((ya.z - ua[1]) / va); if (!wa[za]) { wa[za] = 1; xa.push(ya); } });
if (xa.length <= ta) break;
va *= 1.1;
}
return { pts: xa, rareados: true };
}
function ca(sa, ta) {
ta = ta || {};
var ua = b("IcarRelevo", "./icarrelevo.js");
if (!ua || !ua.lerPontos) return { ok: false, motivo: "O leitor de levantamento (js/icarrelevo.js) não carregou." };
var va = ua.lerPontos(sa, ta.ordem);
if (!va.ok) return { ok: false, motivo: va.motivo };
var wa = va.pontos.map(function (ya) { return [ya.e, ya.n, ya.z]; });
var xa = $({ pontos: wa.map(function (ya) { return { x: ya[0], y: ya[1], z: ya[2], layer: "0" }; }) }, { zRef: ta.zRef, origem: ta.origem });
xa.ok = xa.pontos.length >= 3; xa.ordem = va.ordem; if (va.ignoradas) xa.avisos.push(va.ignoradas + " linha(s) do arquivo não eram ponto (P N E Z).");
if (!xa.ok) xa.motivo = "Menos de 3 pontos legíveis.";
return xa;
}
function da(sa, ta, ua) {
var va = Math.atan2(sa, -ta) * 180 / Math.PI;
var wa = va + c(ua, 0);
wa = wa % 360; if (wa < 0) wa += 360;
return wa;
}
function ea(sa, ta) {
var ua = sa < 0 ? -1 : 1; sa = Math.abs(sa);
var va = Math.floor(sa), wa = (sa - va) * 60, xa = Math.floor(wa), ya = (wa - xa) * 60;
ya = Math.round(ya * Math.pow(10, ta || 0)) / Math.pow(10, ta || 0);
if (ya >= 60) { ya = 0; xa++; } if (xa >= 60) { xa = 0; va++; }
return { s: ua, d: va, m: xa, seg: ya };
}
function fa(sa) {
var ta, ua;
if (sa <= 90) { ta = ["N", "E"]; ua = sa; } else if (sa <= 180) { ta = ["S", "E"]; ua = 180 - sa; }
else if (sa <= 270) { ta = ["S", "W"]; ua = sa - 180; } else { ta = ["N", "W"]; ua = 360 - sa; }
var va = ea(ua, 0);
return ta[0] + " " + va.d + "°" + (va.m < 10 ? "0" : "") + va.m + "'" + (va.seg < 10 ? "0" : "") + va.seg + "\" " + ta[1];
}
function ga(sa, ta) {
var ua = B(sa);
if (!ua.ok) return { ok: false, motivo: ua.motivo };
if (C(ua.pts) === "cruza") return { ok: false, motivo: "O contorno se cruza: desenhe sem lados cruzados." };
var va = ua.pts, wa = [];
for (var xa = 0; xa < va.length; xa++) {
var ya = va[xa], za = va[(xa + 1) % va.length], Aa = za[0] - ya[0], Ba = za[1] - ya[1], Ca = Math.sqrt(Aa * Aa + Ba * Ba), Da = da(Aa, Ba, ta);
wa.push({ de: xa + 1, para: (xa + 1) % va.length + 1, distancia: g(Ca), azimute: h(Da), rumo: fa(Da) });
}
return { ok: true, contorno: va, area: ua.area, perimetro: t(va), segmentos: wa };
}
function ha(sa, ta, ua, va, wa) {
function xa(Pa) { return T(sa, ta, Pa).corte + (typeof wa === "function" ? wa(Pa) : 0); }
var ya = b("Sondagem", "./sondagem.js"), za = { furo: null, camadas: [], avisos: [] };
if (!sa || !sa.ok || !va) return za;
var Aa = ya && ya.normalizar ? ya.normalizar(va) : va;
var Ba = e(Aa.furos).filter(function (Pa) { return Pa && Pa.posicao && d(Pa.posicao.x) && d(Pa.posicao.y) && d(Pa.posicao.zBoca); });
if (!Ba.length) { if (e(Aa.furos).length) za.avisos.push("A sondagem não tem a posição dos furos no modelo (x, y, cota da boca): o corte não foi repartido pelas camadas."); return za; }
var Ca = v(u(ta.map(r))), Da = Ca.cx, Ea = Ca.cz, Fa = null, Ga = Infinity;
Ba.forEach(function (Pa) { var Qa = Pa.posicao.x - Da, Ra = -Pa.posicao.y - Ea, Sa = Qa * Qa + Ra * Ra; if (Sa < Ga) { Ga = Sa; Fa = Pa; } });
var Ha = Fa, Ia = Ha.posicao.zBoca;
za.furo = { id: Ha.id, distancia: g(Math.sqrt(Ga)), zBoca: Ia, na: d(Ha.na) ? g(Ia - Ha.na) : null };
var Ja = Q(sa, Ha.posicao.x, -Ha.posicao.y);
if (Ja != null && Math.abs(Ja - Ia) > 0.3) za.avisos.push("A boca do furo " + Ha.id + " (" + Y(Ia) + ") difere " + Y(Math.abs(Ja - Ia)) + " m do terreno ali (" + Y(Ja) + "): confira a referência de nível da sondagem.");
var Ka = sa.zmax, La = e(Ha.camadas);
La.forEach(function (Pa, Qa) {
var Ra = Qa === 0 ? Infinity : Ia - Pa.de, Sa = Ia - Pa.ate;
var Ta = Math.max(ua, Sa), Ua = Math.max(ua, Ra);
if (Ua <= Ta || Ta >= Ka) return;
var Va = xa(Ta) - (Ua === Infinity ? 0 : xa(Ua));
var Wa = ya && ya.TIPOS ? ya.TIPOS[Pa.tipo] : null;
if (Va > 1e-9) za.camadas.push({ tipo: Pa.tipo, nome: (Wa && Wa.nome) || Pa.tipo, descricao: Pa.descricao || "", de: Pa.de, ate: Pa.ate, cotaTopo: g(Ia - Pa.de), cotaBase: g(Sa), volume: Va });
});
if (La.length) {
var Ma = Ia - La[La.length - 1].ate;
if (ua < Ma) {
var Na = xa(ua) - xa(Ma);
if (Na > 1e-9) { za.camadas.push({ tipo: null, nome: "Abaixo do fim do furo", descricao: "", de: La[La.length - 1].ate, ate: null, cotaTopo: g(Ma), cotaBase: g(ua), volume: Na }); za.avisos.push("Corte abaixo do fim do furo " + Ha.id + ": " + g(Na).toString().replace(".", ",") + " m³ sem sondagem."); }
}
}
if (za.furo.na != null && ua < za.furo.na) {
var Oa = xa(ua) - xa(za.furo.na);
if (Oa > 1e-6) za.avisos.push("Corte abaixo do nível d'água do furo " + Ha.id + " (cota " + Y(za.furo.na) + "): " + g(Oa).toString().replace(".", ",") + " m³ — esgotamento ou rebaixamento é serviço à parte.");
}
return za;
}
var ia = ["topossolido", "subregiao", "plataforma", "divisa", "implantacao", "compTerreno", "rotuloCurvas"];
var ja = {
topossolido: ["pontos", "nome", "espessura", "material", "passoCurvas", "rotularMestras", "origem", "quebras", "limite", "ilhas", "papel", "geo"],
subregiao: ["topoId", "contorno", "material", "nome"],
plataforma: ["topoId", "contorno", "nivelId", "base", "deslocNivel", "nome", "talude", "fh", "espessuraVegetal", "passoSecao", "dmtBotaFora", "dmtEmprestimo"],
divisa: ["contorno", "nome"],
implantacao: ["anguloNorte", "lat", "lon", "elevacao", "local"],
compTerreno: ["tipoComp", "x", "z", "rotY", "altura"],
rotuloCurvas: ["topoId", "a", "b"]
};
var ka = { topossolido: ["pontos"], subregiao: ["contorno"], plataforma: ["contorno"], divisa: ["contorno"], implantacao: [], compTerreno: ["x", "z"], rotuloCurvas: ["a", "b"] };
var la = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", implantacao: "implantacao", compTerreno: "compTerreno", rotuloCurvas: "rotuloCurvas" };
function ma(sa) { return ia.indexOf(sa) >= 0; }
function na(sa) {
var ta = b("BimEdit", "./bimedit.js");
if (ta && ta.opTerrenoValida) return ta.opTerrenoValida(sa);
return !!sa && ma(sa.op) && sa.id != null;
}
function oa(sa) {
var ta = {};
e(sa).forEach(function (ua) { if (ua && ua.id != null && ua.elevacao != null && ua.elevacao !== "" && d(Number(ua.elevacao))) ta[String(ua.id)] = { elev: Number(ua.elevacao), nome: f(ua.nome) }; });
return ta;
}
function pa(sa) {
var ta = i(sa); ta.tipo = "topossolido"; ta.ifc = "IFCGEOGRAPHICELEMENT";
ta.espessura = d(Number(sa.espessura)) && sa.espessura !== null ? Number(sa.espessura) : l;
ta.passoCurvas = d(Number(sa.passoCurvas)) && sa.passoCurvas !== null ? Number(sa.passoCurvas) : m;
ta.material = f(sa.material) || o;
var ua = (e(sa.quebras).length || e(sa.limite).length || e(sa.ilhas).length) ? b("InfSuperficie", "./infsuperficie.js") : null;
var va = ua ? ua.triangular(sa.pontos, { quebras: sa.quebras, limite: sa.limite, ilhas: sa.ilhas }) : K(sa.pontos);
if (!ua && (e(sa.quebras).length || e(sa.limite).length || e(sa.ilhas).length)) va.avisos.push("Este terreno tem linhas de quebra/contorno que esta tela não carregou o motor para aplicar (js/infsuperficie.js): a malha saiu sem elas.");
ta.ok = !!va.ok; ta.avisos = va.avisos.slice();
ta.nPontos = e(sa.pontos).length;
if (!va.ok) { ta.avisos.unshift(va.motivo); ta.areaProjetada = 0; ta.areaSuperficie = 0; ta.volume = 0; return { el: ta, S: va }; }
ta.nTriangulos = va.T.length;
ta.areaProjetada = va.areaProjetada; ta.areaSuperficie = va.areaSuperficie;
ta.cotaMin = va.zmin; ta.cotaMax = va.zmax; ta.cotaFundo = va.zmin - ta.espessura;
ta.volume = V(va, ta.cotaFundo);
var wa = S(va.P); ta.cx = h((wa[0] + wa[2]) / 2); ta.cz = h((wa[1] + wa[3]) / 2); ta.comprimento = h(wa[2] - wa[0]); ta.largura = h(wa[3] - wa[1]);
if (!ta.avisos.length) delete ta.avisos;
return { el: ta, S: va };
}
function qa(sa, ta, ua, va) {
if (ua != null) { for (var wa = 0; wa < sa.length; wa++) if (String(sa[wa].id) === String(ua)) return wa; return -1; }
var xa = v(u(va)), ya = [xa.cx, xa.cz];
for (var za = 0; za < sa.length; za++) if (ta[za] && ta[za].ok && Q(ta[za], ya[0], ya[1]) != null) return za;
for (za = 0; za < sa.length; za++) if (ta[za] && ta[za].ok) return za;
return -1;
}
var ra = {
LIM: k, ESPESSURA_PADRAO: l, PASSO_PADRAO: m, MESTRA_CADA: n, MATERIAL_PADRAO: o,
TIPOS_COMP: p, MOV_TERRA: q, OPS: ia, CAMPOS: ja, OBRIG: ka,
delaunay: E, casco: J, superficie: K, montar: L, bordaDe: M, grade: N, cota: Q, plano: P,
corteAterro: T, areaRegiao: U, volumeAte: V,
curvas: W, rotularLinha: Z, rotulosMestras: _, fmtCota: Y,
validarContorno: B, defeitoContorno: C, pontoDentro: D, cortarConvexo: x, cortarSemiplano: w, momentos: v, areaSinal: s,
dxfParaPontos: $, csvParaPontos: ca,
azimute: da, rumo: fa, dms: ea, divisaCalc: ga,
sondagemSob: ha,
ehOp: ma, opValida: na,
candidatos: function (sa, ta) {
var ua = q[ta]; if (!ua) return [];
return e(sa).filter(function (va) {
if (!va || String(va.unidade || "").toUpperCase().replace("³", "3") !== ua.unidade) return false;
return ua.grupos.indexOf(va.grupo) >= 0 || ua.re.test(String(va.descricao || ""));
}).map(function (va) { return { codigo: String(va.codigo), descricao: f(va.descricao), unidade: f(va.unidade), grupo: f(va.grupo) }; })
.sort(function (va, wa) { var xa = ua.grupos.indexOf(va.grupo), ya = ua.grupos.indexOf(wa.grupo); if (xa < 0) xa = 99; if (ya < 0) ya = 99; return xa - ya || Number(va.codigo) - Number(wa.codigo); });
},
op: function (sa, ta, ua) {
ua = ua || {};
if (!ma(sa)) return null;
var va = { op: sa, id: ta };
ja[sa].forEach(function (wa) {
if (!j(ua, wa) || ua[wa] === undefined) return;
var xa = ua[wa];
if (wa === "pontos") xa = e(xa).map(function (za) { var Aa = { x: h(Number(za.x != null ? za.x : za[0])), z: h(Number(za.z != null ? za.z : za[1])), y: h(Number(za.y != null ? za.y : za[2])) }; if (za.o === "r" || za.o === "l") Aa.o = za.o; if (za.e === 1) Aa.e = 1; return Aa; });
else if (wa === "limite") xa = e(xa).map(function (za) { var Aa = r(za); return { x: h(Aa[0]), z: h(Aa[1]) }; });
else if (wa === "quebras") xa = e(xa).map(function (za) { return { id: za.id, tipo: za.tipo, pts: e(za.pts).map(function (Aa) { return { x: h(Number(Aa.x != null ? Aa.x : Aa[0])), z: h(Number(Aa.z != null ? Aa.z : Aa[1])), y: h(Number(Aa.y != null ? Aa.y : Aa[2])) }; }) }; });
else if (wa === "ilhas") xa = e(xa).map(function (za) { return { nome: za.nome, pts: e(za.pts).map(function (Aa) { var Ba = r(Aa); return { x: h(Ba[0]), z: h(Ba[1]) }; }) }; });
else if (wa === "contorno") xa = e(xa).map(function (za) { var Aa = r(za); return { x: h(Aa[0]), z: h(Aa[1]) }; });
else if (wa === "a" || wa === "b") { var ya = r(xa); xa = { x: h(ya[0]), z: h(ya[1]) }; }
else if (xa !== null && typeof xa === "number") xa = h(xa);
va[wa] = xa;
});
return na(va) ? va : null;
},
aplicarOp: function (sa, ta) {
if (!sa || !ta) return false;
var ua = ta.p11;
if (ma(sa.op)) {
if (!na(sa)) return false;
ua = ta.p11 || (ta.p11 = { el: {}, ordem: [] });
var va = ua.el[sa.id], wa = !va;
if (va && va.tipo !== la[sa.op]) return false;
if (wa && ka[sa.op].some(function (Ca) { return sa[Ca] == null; })) return false;
if (wa) { va = ua.el[sa.id] = { id: sa.id, tipo: la[sa.op] }; ua.ordem.push(sa.id); }
ja[sa.op].forEach(function (Ca) {
if (!j(sa, Ca)) return;
if (sa[Ca] === null) { if (ka[sa.op].indexOf(Ca) < 0) delete va[Ca]; return; }
va[Ca] = i(sa[Ca]);
});
return true;
}
if (!ua || !ua.el[sa.id]) return false;
var xa = ua.el[sa.id];
if (sa.op === "apagar") { delete ua.el[sa.id]; ua.ordem.splice(ua.ordem.indexOf(sa.id), 1); return true; }
if (sa.op === "orcar") { var ya = b("BimEdit", "./bimedit.js"); xa.servicos = ya && ya.limparServicos ? ya.limparServicos(sa.servicos) : []; return true; }
if (sa.op === "mover") {
var za = c(sa.dx, NaN), Aa = c(sa.dz, NaN);
if (!d(za) && !d(Aa)) {
if (!(d(Number(sa.cx)) && d(Number(sa.cz)))) return false;
var Ba = ra.centro(xa); if (!Ba) return false;
za = Number(sa.cx) - Ba[0]; Aa = Number(sa.cz) - Ba[1];
}
za = d(za) ? za : 0; Aa = d(Aa) ? Aa : 0;
function mv(Ca) { return { x: h(Ca.x + za), z: h(Ca.z + Aa) }; }
if (xa.pontos) xa.pontos = xa.pontos.map(function (Ca) { var Da = { x: h(Ca.x + za), z: h(Ca.z + Aa), y: Ca.y }; if (Ca.o) Da.o = Ca.o; return Da; });
if (xa.contorno) xa.contorno = xa.contorno.map(mv);
if (xa.a) xa.a = mv(xa.a); if (xa.b) xa.b = mv(xa.b);
if (d(xa.x)) xa.x = h(xa.x + za); if (d(xa.z)) xa.z = h(xa.z + Aa);
return true;
}
if (sa.op === "marcar" || sa.op === "ajustarTipo") return false;
return false;
},
centro: function (sa) {
var ta = sa.pontos ? sa.pontos.map(function (va) { return [va.x, va.z]; }) : (sa.contorno ? sa.contorno.map(r) : (sa.a && sa.b ? [r(sa.a), r(sa.b)] : (d(sa.x) ? [[sa.x, sa.z]] : [])));
if (!ta.length) return null;
var ua = S(ta); return [(ua[0] + ua[2]) / 2, (ua[1] + ua[3]) / 2];
},
_fonteSondagem: null,
fonteSondagem: function (sa) { ra._fonteSondagem = typeof sa === "function" ? sa : null; return true; },
fim: function (sa, ta, ua) {
if (!sa || !sa.p11 || !ta) return ta;
var va = sa.p11, wa = oa(ua), xa = { topos: [], subregioes: [], plataformas: [], divisas: [], componentes: [], rotulos: [], implantacao: null };
var ya = va.ordem.map(function (Da) { return va.el[Da]; });
var za = [];
ya.forEach(function (Da) { if (Da.tipo === "topossolido") { var Ea = pa(Da); xa.topos.push(Ea.el); za.push(Ea.S); } });
Object.defineProperty(xa, "_sup", { value: za, enumerable: false, configurable: true });
var Aa = ya.filter(function (Da) { return Da.tipo === "implantacao"; })[0];
if (Aa) {
xa.implantacao = i(Aa);
xa.implantacao.anguloNorte = d(Number(Aa.anguloNorte)) ? Number(Aa.anguloNorte) : 0;
}
var Ba = xa.implantacao ? xa.implantacao.anguloNorte : 0;
var Ca = null;
if (ra._fonteSondagem) { try { Ca = ra._fonteSondagem(); } catch (Da) { Ca = null; } }
if (sa.sondagemP11) Ca = sa.sondagemP11;
ya.forEach(function (Da) {
if (Da.tipo === "subregiao") {
var Ea = i(Da), Fa = B(Da.contorno), Ga = Fa.ok ? qa(xa.topos, za, Da.topoId, Fa.pts) : -1;
Ea.material = f(Da.material) || "Grama";
Ea.ok = Fa.ok && Ga >= 0;
if (!Fa.ok) Ea.avisos = [Fa.motivo]; else if (Ga < 0) Ea.avisos = ["Não há topossólido sob a sub-região."];
if (Ea.ok) {
var Ha = U(za[Ga], Fa.pts);
Ea.topoHost = String(xa.topos[Ga].id); Ea.contorno = Fa.pts.map(function (_a) { return { x: h(_a[0]), z: h(_a[1]) }; });
Ea.areaProjetada = Ha.projetada; Ea.areaSuperficie = Ha.superficie; Ea.areaFora = Ha.fora;
if (Ha.fora > 1e-6) Ea.avisos = ["Parte da sub-região está fora do terreno: " + g(Ha.fora) + " m² não entram."];
} else { Ea.areaProjetada = 0; Ea.areaSuperficie = 0; }
xa.subregioes.push(Ea);
} else if (Da.tipo === "plataforma") {
var Ia = i(Da), Ja = B(Da.contorno);
var Ka = Da.nivelId != null && wa[String(Da.nivelId)] ? wa[String(Da.nivelId)] : null;
var La = Ka ? Ka.elev : c(Da.base, 0);
Ia.deslocNivelEf = d(Number(Da.deslocNivel)) ? Number(Da.deslocNivel) : 0;
Ia.cota = La + Ia.deslocNivelEf; Ia.elevNivel = La; Ia.nivelNome = Ka ? Ka.nome : null;
if (Da.nivelId != null && !Ka && e(ua).length) (Ia.avisos = Ia.avisos || []).push("O nível da plataforma não existe mais na obra: ficou na cota em que nasceu.");
var Ma = Ja.ok ? qa(xa.topos, za, Da.topoId, Ja.pts) : -1;
Ia.ok = Ja.ok && Ma >= 0;
if (!Ja.ok) (Ia.avisos = Ia.avisos || []).push(Ja.motivo); else if (Ma < 0) (Ia.avisos = Ia.avisos || []).push("Não há topossólido sob a plataforma: sem corte nem aterro.");
if (Ja.ok) {
Ia.contorno = Ja.pts.map(function (_a) { return { x: h(_a[0]), z: h(_a[1]) }; });
Ia.areaProjetada = Ja.area; Ia.perimetro = t(Ja.pts);
} else { Ia.areaProjetada = 0; Ia.perimetro = 0; }
if (Ia.ok) {
var Na = T(za[Ma], Ja.pts, Ia.cota);
Ia.topoHost = String(xa.topos[Ma].id);
Ia.corte = Na.corte; Ia.aterro = Na.aterro; Ia.liquido = Na.liquido;
Ia.areaCorte = Na.areaCorte; Ia.areaAterro = Na.areaAterro; Ia.areaFora = Na.areaFora;
var Oa = b("InfTerraplenagem", "./infterraplenagem.js"), Pa = Da.talude;
if (Oa && Pa && Pa.ativo === true) {
try {
var Qa = Oa.calcular(za[Ma], Ja.pts, Ia.cota, Pa, { fh: Da.fh, espessuraVegetal: Da.espessuraVegetal, pecas: true });
if (Qa.ok) {
Ia.corteGrade = Na.corte; Ia.aterroGrade = Na.aterro; Ia.corteTalude = Qa.taludeVol.corte; Ia.aterroTalude = Qa.taludeVol.aterro;
Ia.corte = Qa.corte; Ia.aterro = Qa.aterro; Ia.liquido = Qa.liquido;
Ia.areaCorte = Na.areaCorte + Qa.taludeVol.areaCorte; Ia.areaAterro = Na.areaAterro + Qa.taludeVol.areaAterro;
Ia.areaTalude = Qa.areaTalude; Ia.areaLimpeza = Qa.areaLimpeza; Ia.alturaTaludeMax = Qa.alturaMax; Ia.comprimentoCrista = Qa.comprimentoCrista; Ia.comprimentoPe = Qa.comprimentoPe;
Ia.vegetal = Qa.vegetal; Ia.pendencias = Qa.pendencias.slice();
Qa.avisos.forEach(function (_a) { (Ia.avisos = Ia.avisos || []).push(_a); });
var Ra = b("InfTerraBruckner", "./infterrabruckner.js");
if (Ra && Qa.pecas) { var Sa = Ra.area(Qa.pecas, Qa.fh); if (Sa && Sa.ok) { Ia.transporte = Ra.resumo(Sa, { dmtBotaFora: Da.dmtBotaFora, dmtEmprestimo: Da.dmtEmprestimo }); } }
var Ta = Oa.equilibrio(za[Ma], Ja.pts, Pa, { fh: Da.fh });
Ia.equilibrio = Ta.ok ? Ta.h : null;
Object.defineProperty(Ia, "_talude", { value: Qa, enumerable: false, configurable: true });
} else (Ia.avisos = Ia.avisos || []).push("Talude: " + (e(Qa.avisos)[0] || "sem resultado") );
} catch (_a) { (Ia.avisos = Ia.avisos || []).push("Talude: " + (_a && _a.message)); }
}
if (Na.areaFora > 1e-6) (Ia.avisos = Ia.avisos || []).push("Parte da plataforma está fora do terreno: " + g(Na.areaFora).toString().replace(".", ",") + " m² sem corte/aterro (sem terreno medido ali).");
if (Ca) {
try {
var Ua = Ia._talude, Va = Ua && Ua._m && Oa && Oa.corteAcima ? function (_a) { return Oa.corteAcima(za[Ma], Ua, _a); } : null;
var Wa = ha(za[Ma], Ja.pts, Ia.cota, Ca, Va);
if (Wa.furo) Ia.solo = { furo: Wa.furo, camadas: Wa.camadas };
if (Wa.furo && Ia.talude && Ia.talude.ativo === true && !Va) (Ia.avisos = Ia.avisos || []).push("Camadas da sondagem: o talude não foi calculado, então só o corte da plataforma foi repartido.");
Wa.avisos.forEach(function (_a) { (Ia.avisos = Ia.avisos || []).push(_a); });
} catch (_a) { (Ia.avisos = Ia.avisos || []).push("Sondagem: " + (_a && _a.message)); }
}
} else { Ia.corte = 0; Ia.aterro = 0; Ia.liquido = 0; Ia.areaCorte = 0; Ia.areaAterro = 0; }
var Xa = Ja.ok ? S(Ja.pts) : null;
if (Xa) { Ia.cx = h((Xa[0] + Xa[2]) / 2); Ia.cz = h((Xa[1] + Xa[3]) / 2); }
xa.plataformas.push(Ia);
} else if (Da.tipo === "divisa") {
var Ya = i(Da), Za = ga(Da.contorno, Ba);
Ya.ok = Za.ok;
if (Za.ok) { Ya.contorno = Za.contorno.map(function (_a) { return { x: h(_a[0]), z: h(_a[1]) }; }); Ya.area = Za.area; Ya.perimetro = Za.perimetro; Ya.segmentos = Za.segmentos; }
else { Ya.avisos = [Za.motivo]; Ya.area = 0; Ya.perimetro = 0; Ya.segmentos = []; }
xa.divisas.push(Ya);
} else if (Da.tipo === "compTerreno") {
xa.componentes.push(i(Da));
} else if (Da.tipo === "rotuloCurvas") {
xa.rotulos.push(i(Da));
}
});
xa.componentes = xa.componentes.map(function (Da) {
Da.tipoComp = p[f(Da.tipoComp)] ? String(Da.tipoComp) : "arvore";
var Ea = p[Da.tipoComp];
Da.alturaEf = d(Number(Da.altura)) && Number(Da.altura) > 0 ? Number(Da.altura) : Ea.altura;
Da.rotulo = Ea.rotulo;
var Fa = null, Ga = -1;
for (var Ha = 0; Ha < za.length; Ha++) { var Ia = za[Ha] && za[Ha].ok ? Q(za[Ha], c(Da.x, 0), c(Da.z, 0)) : null; if (Ia != null) { Fa = Ia; Ga = Ha; break; } }
Da.y = Fa != null ? Fa : 0; Da.noTerreno = Fa != null; if (Ga >= 0) Da.topoHost = String(xa.topos[Ga].id);
if (Fa == null) Da.avisos = ["Fora do terreno: pousado na cota 0,00."];
return Da;
});
ta.terreno = xa;
return ta;
},
taludeDe: function (sa, ta) {
var ua = sa && sa.terreno, va = b("InfTerraplenagem", "./infterraplenagem.js"); if (!ua || !va) return null;
for (var wa = 0; wa < ua.plataformas.length; wa++) {
var xa = ua.plataformas[wa]; if (String(xa.id) !== String(ta)) continue;
if (xa._talude) return xa._talude;
var ya = xa.topoHost != null ? ra.superficieDe(sa, xa.topoHost) : null;
if (!ya || !ya.ok || !xa.talude || xa.talude.ativo !== true || !e(xa.contorno).length) return null;
return va.calcular(ya, xa.contorno.map(function (za) { return [za.x, za.z]; }), xa.cota, xa.talude, { fh: xa.fh, espessuraVegetal: xa.espessuraVegetal });
}
return null;
},
superficieDe: function (sa, ta) {
var ua = sa && sa.terreno; if (!ua) return null;
for (var va = 0; va < ua.topos.length; va++) if (String(ua.topos[va].id) === String(ta)) {
if (ua._sup && ua._sup[va]) return ua._sup[va];
return K(ua.topos[va].pontos);
}
return null;
},
pecas: function (sa) {
var ta = sa && sa.terreno; if (!ta) return [];
return e(ta.topos).concat(e(ta.subregioes), e(ta.plataformas), e(ta.divisas), e(ta.componentes));
},
rotulos: function (sa, ta) {
var ua = sa && sa.terreno; if (!ua) return [];
var va = [];
ua.topos.forEach(function (wa) {
if (ta != null && String(wa.id) !== String(ta)) return;
var xa = ra.superficieDe(sa, wa.id); if (!xa || !xa.ok) return;
var ya = W(xa, wa.passoCurvas);
if (wa.rotularMestras) va = va.concat(_(ya).map(function (za) { za.topoId = String(wa.id); return za; }));
ua.rotulos.forEach(function (za) {
if (za.topoId != null && String(za.topoId) !== String(wa.id)) return;
va = va.concat(Z(ya, za.a, za.b).map(function (Aa) { Aa.topoId = String(wa.id); Aa.linha = String(za.id); return Aa; }));
});
});
return va;
},
medidas: function (sa) {
if (!sa) return {};
if (sa.tipo === "plataforma") {
var ta = { un: 1, areaProjecao: c(sa.areaProjetada, 0), comprimento: c(sa.perimetro, 0), corte: c(sa.corte, 0), aterro: c(sa.aterro, 0) };
if (sa.areaTalude != null) { ta.areaTalude = c(sa.areaTalude, 0); ta.areaLimpeza = c(sa.areaLimpeza, 0); ta.vegetal = sa.vegetal ? c(sa.vegetal.volume, 0) : 0; }
if (sa.transporte && sa.transporte.quantidade != null) { if (sa.transporte.unidade === "m3") ta.transporteVol = c(sa.transporte.quantidade, 0); else ta.transporteMomento = c(sa.transporte.quantidade, 0); }
return ta;
}
if (sa.tipo === "topossolido") return { un: 1, areaProjecao: c(sa.areaProjetada, 0), area: c(sa.areaSuperficie, 0), volume: c(sa.volume, 0) };
if (sa.tipo === "subregiao") return { un: 1, areaProjecao: c(sa.areaProjetada, 0), area: c(sa.areaSuperficie, 0) };
if (sa.tipo === "divisa") return { un: 1, area: c(sa.area, 0), comprimento: c(sa.perimetro, 0) };
return { un: 1 };
},
registrar: function () {
var sa = b("BimEdit", "./bimedit.js");
if (!sa || typeof sa.estender !== "function") return false;
return sa.estender({
nome: "p11-terreno",
aplicar: function (ta, ua) { return ra.aplicarOp(ta, ua); },
fim: function (ta, ua, va) {
var wa = Array.isArray(va) ? va : null;
if (!wa) { try { wa = sa.niveisAtuais ? sa.niveisAtuais() : null; } catch (xa) { wa = null; } }
if (ta && ta.niveisP11) wa = ta.niveisP11;
ra.fim(ta, ua, wa);
},
valida: function (ta) { return ta && ma(ta.op) ? na(ta) : undefined; }
});
}
};
a.BimTerreno = ra;
if (typeof module !== "undefined" && module.exports) module.exports = ra;
ra.registrar();
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
