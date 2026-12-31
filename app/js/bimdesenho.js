/*RA:86690eb701bf249dea6f776d720e262d:84605f11f951ebf9ccd57c3c9f9e98fa*/
(function (a) {
"use strict";
var b = 1e-9, c = 1e-6, d = 2 * Math.PI;
function e(na) { return typeof na === "number" && isFinite(na); }
function f(na, oa) { if (na == null || na === "") return oa; var pa = Number(na); return isFinite(pa) ? pa : oa; }
function g(na) { return Array.isArray(na) ? [Number(na[0]), Number(na[1])] : (na ? [Number(na.x), Number(na.z)] : [NaN, NaN]); }
function h(na) { return { x: na[0], z: na[1] }; }
function i(na) { return e(na[0]) && e(na[1]); }
function j(na, oa) { return [na[0] - oa[0], na[1] - oa[1]]; }
function k(na, oa) { return [na[0] + oa[0], na[1] + oa[1]]; }
function l(na, oa) { return [na[0] * oa, na[1] * oa]; }
function m(na, oa) { return na[0] * oa[0] + na[1] * oa[1]; }
function n(na, oa) { return na[0] * oa[1] - na[1] * oa[0]; }
function o(na) { return Math.sqrt(na[0] * na[0] + na[1] * na[1]); }
function p(na, oa) { return o(j(na, oa)); }
function q(na) { var oa = o(na); return oa > b ? [na[0] / oa, na[1] / oa] : null; }
function r(na) { return [-na[1], na[0]]; }
function s(na) { return Math.atan2(na[1], na[0]); }
function t(na, oa, pa) { return [na[0] + oa * Math.cos(pa), na[1] + oa * Math.sin(pa)]; }
function u(na) { na = na % d; return na < 0 ? na + d : na; }
function v(na) { return String(Math.round(na * 1000) / 10).replace(".", ","); }
function w(na) { return String(Math.round(na * 1000) / 1000).replace(".", ","); }
function x(na) { return { ok: false, motivo: na }; }
function y(na, oa, pa) {
var qa = g(na), ra = g(oa), sa = g(pa);
if (!i(qa) || !i(ra) || !i(sa)) return x("Há ponto inválido no arco.");
if (p(qa, ra) < c) return x("O início e o fim do arco estão no mesmo ponto.");
if (p(qa, sa) < c || p(ra, sa) < c) return x("O ponto do arco coincide com uma das pontas.");
var ta = j(ra, qa), ua = j(sa, qa), va = n(ta, ua);
if (Math.abs(va) / o(ta) < 1e-9 * Math.max(1, o(ta))) return x("Os três pontos estão alinhados: não há arco por eles (o raio seria infinito). Use a linha.");
var wa = 2 * va, xa = m(ta, ta), ya = m(ua, ua);
var za = [qa[0] + (ua[1] * xa - ta[1] * ya) / wa, qa[1] + (ta[0] * ya - ua[0] * xa) / wa];
var Aa = p(za, qa), Ba = s(j(qa, za)), Ca = s(j(ra, za)), Da = s(j(sa, za));
var Ea = u(Ca - Ba), Fa = u(Da - Ba);
if (Ea < b) Ea = d;
var Ga = Fa < Ea ? Ea : Ea - d;
return { ok: true, c: za, r: Aa, a0: Ba, s: Ga, L: Aa * Math.abs(Ga), meio: t(za, Aa, Ba + Ga / 2) };
}
function z(na, oa, pa, qa) {
return { tipo: "arco", a: h(t(na, oa, pa)), b: h(t(na, oa, pa + qa)), m: h(t(na, oa, pa + qa / 2)) };
}
function A(na, oa) { return { tipo: "reta", a: h(g(na)), b: h(g(oa)) }; }
function B(na) { return na && na.tipo === "arco" ? y(na.a, na.b, na.m) : null; }
function C(na) {
if (!na) return 0;
if (na.tipo === "arco") { var oa = B(na); return oa.ok ? oa.L : p(g(na.a), g(na.b)); }
return p(g(na.a), g(na.b));
}
function D(na) {
var oa = 0;
(na || []).forEach(function (pa) {
var qa = g(pa.a), ra = g(pa.b);
if (pa.tipo === "arco") {
var sa = B(pa);
if (sa && sa.ok) { oa += (sa.c[0] * (ra[1] - qa[1]) - sa.c[1] * (ra[0] - qa[0]) + sa.r * sa.r * sa.s) / 2; return; }
}
oa += (qa[0] * ra[1] - ra[0] * qa[1]) / 2;
});
return oa;
}
function E(na) { return (na || []).reduce(function (oa, pa) { return oa + C(pa); }, 0); }
function F(na, oa, pa, qa) {
pa = pa > 0 ? pa : 0.002;
var ra = pa >= na ? Math.PI / 2 : 2 * Math.acos(1 - pa / na);
return Math.max(qa || 2, Math.min(720, Math.ceil(Math.abs(oa) / ra - 1e-9)));
}
function G(na, oa, pa) {
var qa = [];
(na || []).forEach(function (ra, sa) {
var ta = g(ra.a);
if (sa === 0 || p(qa[qa.length - 1], ta) > c) qa.push(ta);
if (ra.tipo === "arco") {
var ua = B(ra);
if (ua && ua.ok) { var va = F(ua.r, ua.s, oa); for (var wa = 1; wa < va; wa++) qa.push(t(ua.c, ua.r, ua.a0 + ua.s * wa / va)); }
}
qa.push(g(ra.b));
});
if (pa && qa.length > 1 && p(qa[0], qa[qa.length - 1]) < c) qa.pop();
return qa;
}
function H(na, oa, pa, qa) {
var ra = n(oa, qa); if (Math.abs(ra) < 1e-12) return null;
var sa = n(j(pa, na), qa) / ra;
return k(na, l(oa, sa));
}
function I(na, oa, pa, qa) {
var ra = q(oa); if (!ra) return [];
var sa = j(na, pa), ta = m(sa, ra), ua = m(sa, sa) - qa * qa, va = ta * ta - ua;
if (va < -1e-12) return [];
if (va < 1e-12) return [k(na, l(ra, -ta))];
var wa = Math.sqrt(va);
return [k(na, l(ra, -ta - wa)), k(na, l(ra, -ta + wa))];
}
function J(na, oa, pa, qa) {
var ra = j(pa, na), sa = o(ra);
if (sa < 1e-12 || sa > oa + qa + 1e-12 || sa < Math.abs(oa - qa) - 1e-12) return [];
var ta = (oa * oa - qa * qa + sa * sa) / (2 * sa), ua = oa * oa - ta * ta, va = l(ra, 1 / sa), wa = k(na, l(va, ta));
if (ua < 1e-12) return [wa];
var xa = Math.sqrt(ua), ya = r(va);
return [k(wa, l(ya, xa)), k(wa, l(ya, -xa))];
}
function K(na) {
if (na.tipo === "arco") { var oa = B(na); if (oa && oa.ok) return { c: oa.c, r: oa.r }; }
var pa = g(na.a), qa = g(na.b); return { reta: true, p: pa, d: j(qa, pa) };
}
function L(na, oa) {
if (na.reta && oa.reta) { var pa = H(na.p, na.d, oa.p, oa.d); return pa ? [pa] : []; }
if (na.reta) return I(na.p, na.d, oa.c, oa.r);
if (oa.reta) return I(oa.p, oa.d, na.c, na.r);
return J(na.c, na.r, oa.c, oa.r);
}
function M(na, oa) {
var pa = null, qa = Infinity;
na.forEach(function (ra) { var sa = p(ra, oa); if (sa < qa) { qa = sa; pa = ra; } });
return pa;
}
function N(na, oa) {
var pa = g(oa.a), qa = g(oa.b);
if (oa.tipo === "arco") {
var ra = B(oa);
if (ra && ra.ok) {
var sa = u(s(j(na, ra.c)) - ra.a0);
var ta = ra.s > 0 ? sa <= ra.s : (sa === 0 || sa >= d + ra.s);
if (ta) return Math.abs(p(na, ra.c) - ra.r);
return Math.min(p(na, pa), p(na, qa));
}
}
var ua = j(qa, pa), va = m(ua, ua), wa = va > 0 ? Math.max(0, Math.min(1, m(j(na, pa), ua) / va)) : 0;
return p(na, k(pa, l(ua, wa)));
}
function O(na, oa) {
var pa = g(na.a), qa = g(na.b);
if (na.tipo === "arco") {
var ra = B(na);
if (ra && ra.ok) { var sa = oa ? qa : pa, ta = l(j(sa, ra.c), 1 / ra.r); return ra.s > 0 ? [-ta[1], ta[0]] : [ta[1], -ta[0]]; }
}
return q(j(qa, pa));
}
function P(na, oa, pa) {
if (!(Math.abs(oa) > b)) return { ok: true, segmentos: na };
var qa = [], ra = na.length;
for (var sa = 0; sa < ra; sa++) {
var ta = na[sa], ua = g(ta.a), va = g(ta.b);
if (ta.tipo === "arco") {
var wa = B(ta); if (!wa || !wa.ok) return x(wa ? wa.motivo : "arco inválido");
var xa = wa.r - (wa.s > 0 ? oa : -oa);
if (!(xa > 1e-6)) return x("O deslocamento de " + w(Math.abs(oa)) + " m passa do centro do arco de raio " + w(wa.r) + " m.");
qa.push({ arco: true, c: wa.c, r: xa, s: wa.s, a: k(wa.c, l(j(ua, wa.c), xa / wa.r)), b: k(wa.c, l(j(va, wa.c), xa / wa.r)), orig: ta });
} else {
var ya = q(j(va, ua)); if (!ya) return x("Há um trecho de comprimento zero.");
var za = l(r(ya), oa);
qa.push({ arco: false, a: k(ua, za), b: k(va, za), u: ya, orig: ta });
}
}
function Aa(Na) { return Na.arco ? { c: Na.c, r: Na.r } : { reta: true, p: Na.a, d: j(Na.b, Na.a) }; }
var Ba = pa ? ra : ra - 1;
for (var Ca = 0; Ca < Ba; Ca++) {
var Da = qa[Ca], Ea = qa[(Ca + 1) % ra];
if (p(Da.b, Ea.a) < c) continue;
var Fa = L(Aa(Da), Aa(Ea));
if (!Fa.length) return x("O deslocamento não fecha o canto entre o trecho " + (Ca + 1) + " e o " + ((Ca + 1) % ra + 1) + ".");
var Ga = M(Fa, l(k(Da.b, Ea.a), 0.5));
Da.b = Ga; Ea.a = Ga;
}
var Ha = [];
for (var Ia = 0; Ia < ra; Ia++) {
var Ja = qa[Ia];
if (Ja.arco) {
var Ka = s(j(Ja.a, Ja.c)), La = s(j(Ja.b, Ja.c)), Ma = Ja.s > 0 ? u(La - Ka) : -u(Ka - La);
if (Math.abs(Ma) < 1e-9 || Math.abs(Ma) > Math.abs(Ja.s) + Math.PI) return x("O deslocamento faz o arco " + (Ia + 1) + " sumir.");
Ha.push({ tipo: "arco", a: h(Ja.a), b: h(Ja.b), m: h(t(Ja.c, Ja.r, Ka + Ma / 2)) });
} else {
if (m(j(Ja.b, Ja.a), Ja.u) <= c) return x("O deslocamento faz o trecho " + (Ia + 1) + " sumir (ou virar do avesso).");
Ha.push({ tipo: "reta", a: h(Ja.a), b: h(Ja.b) });
}
}
return { ok: true, segmentos: Ha };
}
function Q(na, oa, pa) {
oa = f(oa, 0); if (!(Math.abs(oa) > b)) return { ok: true, segmentos: na };
if (pa) { var qa = D(na); return P(na, qa > 0 ? -oa : oa, true); }
return P(na, oa, false);
}
function R(na, oa, pa, qa, ra) {
var sa = q(j(na, oa)), ta = q(j(pa, oa));
if (!sa || !ta) return x("Há um trecho de comprimento zero no canto" + (ra ? " " + ra : "") + ".");
var ua = Math.max(-1, Math.min(1, m(sa, ta))), va = Math.acos(ua);
if (va < 1e-6 || Math.PI - va < 1e-6) return x("Os trechos do canto" + (ra ? " " + ra : "") + " estão alinhados: não há canto para arredondar.");
var wa = qa / Math.tan(va / 2), xa = q(k(sa, ta)), ya = qa / Math.sin(va / 2);
var za = k(oa, l(xa, ya));
return { ok: true, t1: k(oa, l(sa, wa)), t2: k(oa, l(ta, wa)), c: za, m: k(za, l(xa, -qa)), dt: wa, alfa: va };
}
function S(na, oa, pa) {
var qa = na.length, ra = [];
if (!(oa > 0)) {
for (var sa = 0; sa < (pa ? qa : qa - 1); sa++) ra.push(A(na[sa], na[(sa + 1) % qa]));
return { ok: true, segmentos: ra };
}
var ta = [], ua = pa ? 0 : 1, va = pa ? qa : qa - 1;
for (var wa = ua; wa < va; wa++) {
var xa = R(na[(wa - 1 + qa) % qa], na[wa], na[(wa + 1) % qa], oa, wa + 1);
if (!xa.ok) return xa;
ta[wa] = xa;
}
for (var ya = 0; ya < (pa ? qa : qa - 1); ya++) {
var za = (ya + 1) % qa, Aa = p(na[ya], na[za]), Ba = (ta[ya] ? ta[ya].dt : 0) + (ta[za] ? ta[za].dt : 0);
if (Ba > Aa + 1e-9) {
var Ca = ta[ya] ? Math.tan(ta[ya].alfa / 2) : Infinity, Da = ta[za] ? Math.tan(ta[za].alfa / 2) : Infinity;
var Ea = Aa / ((ta[ya] ? 1 / Ca : 0) + (ta[za] ? 1 / Da : 0));
return x("Raio de " + w(oa) + " m grande demais: o lado " + (ya + 1) + " (" + w(Aa) + " m) não comporta as duas concordâncias — cabe até " + w(Math.floor(Ea * 1000 + 1e-6) / 1000) + " m.");
}
}
for (var Fa = 0; Fa < (pa ? qa : qa - 1); Fa++) {
var Ga = (Fa + 1) % qa, Ha = ta[Fa] ? ta[Fa].t2 : na[Fa], Ia = ta[Ga] ? ta[Ga].t1 : na[Ga];
if (p(Ha, Ia) > c) ra.push(A(Ha, Ia));
if (ta[Ga] && (pa || Ga < qa - 1)) ra.push({ tipo: "arco", a: h(ta[Ga].t1), b: h(ta[Ga].t2), m: h(ta[Ga].m) });
}
if (pa && ra.length && ra[0].tipo !== "reta") ra.push(ra.shift());
return { ok: true, segmentos: ra };
}
var T = {
linha: { rotulo: "Linha", pontos: 2, opcoes: ["encadear", "deslocamento", "raio"], dica: "Clique o início e o fim. Com Encadear, cada clique continua do último ponto; com Raio, os cantos do encadeamento saem arredondados." },
retangulo: { rotulo: "Retângulo", pontos: 2, opcoes: ["deslocamento", "raio"], dica: "Clique dois cantos opostos. Com Raio, os quatro cantos saem arredondados." },
poligonoInscrito: { rotulo: "Polígono inscrito", pontos: 2, opcoes: ["lados", "deslocamento", "raio"], dica: "Clique o centro e um VÉRTICE. Três lados = triângulo. O polígono fica dentro do círculo que passa pelos vértices." },
poligonoCircunscrito: { rotulo: "Polígono circunscrito", pontos: 2, opcoes: ["lados", "deslocamento", "raio"], dica: "Clique o centro e o MEIO DE UM LADO. Três lados = triângulo. O polígono fica em volta do círculo que toca os lados." },
circulo: { rotulo: "Círculo", pontos: 2, opcoes: ["deslocamento"], dica: "Clique o centro e um ponto do círculo (o raio)." },
arco3p: { rotulo: "Arco por três pontos", pontos: 3, opcoes: ["deslocamento"], dica: "Clique o início, o fim e um ponto por onde o arco passa." },
arcoCentro: { rotulo: "Arco por centro e pontas", pontos: 3, opcoes: ["deslocamento"], dica: "Clique o centro, o início (define o raio) e a direção do fim. Vai até 180°." },
arcoTangente: { rotulo: "Arco tangente", pontos: 1, requer: "anterior", opcoes: ["deslocamento"], dica: "Continua do fim do último trecho, tangente a ele: clique o ponto final." },
arcoConcordancia: { rotulo: "Arco de concordância", pontos: 1, requer: "segmentos", opcoes: ["raio"], dica: "Escolha dois trechos retos e o raio (ou arraste até o raio): o canto vira um arco tangente aos dois." },
elipse: { rotulo: "Elipse", pontos: 3, opcoes: ["deslocamento"], dica: "Clique o centro, a ponta do primeiro eixo e a largura do segundo eixo." },
elipseParcial: { rotulo: "Elipse parcial", pontos: 3, opcoes: [], dica: "Clique as duas pontas do eixo e a altura da meia elipse." },
spline: { rotulo: "Spline", pontos: "livre", opcoes: [], dica: "Clique os pontos por onde a curva passa; Enter termina." },
selecionarLinhas: { rotulo: "Selecionar linhas", pontos: 1, requer: "linhas", opcoes: ["deslocamento"], dica: "Clique uma linha existente (eixo, linha de detalhe, face de parede, aresta de laje) para copiar a geometria dela." },
selecionarParedes: { rotulo: "Selecionar paredes", pontos: 1, requer: "linhas", opcoes: ["deslocamento", "linhaCentral"], dica: "Clique uma parede: o contorno segue a face dela do lado do clique (ou a linha central)." }
};
var U = ["linha", "retangulo", "poligonoInscrito", "poligonoCircunscrito", "circulo", "arco3p", "arcoCentro", "arcoTangente", "arcoConcordancia", "selecionarLinhas"];
var V = ["linha", "retangulo", "poligonoInscrito", "poligonoCircunscrito", "selecionarLinhas"];
var W = {
parede: U,
laje: U.concat(["selecionarParedes"]),
forro: U.concat(["selecionarParedes"]),
guarda: U,
viga: ["linha", "arco3p", "arcoCentro", "arcoTangente", "arcoConcordancia", "selecionarLinhas"],
telhado: V.concat(["selecionarParedes"]),
furo: V.concat(["selecionarParedes"]),
separador: V,
eixo: ["linha", "selecionarLinhas"],
linhaDetalhe: U.concat(["elipse", "elipseParcial", "spline"]),
regiao: U.concat(["elipse", "elipseParcial", "spline", "selecionarParedes"])
};
var X = { telhado: 1, furo: 1, separador: 1, eixo: 1 };
var Y = { linha: "desLinha", retangulo: "desRetangulo", poligonoInscrito: "desPoligonoInscrito", poligonoCircunscrito: "desPoligonoCircunscrito",
circulo: "desCirculo", arco3p: "desArco3p", arcoCentro: "desArcoCentro", arcoTangente: "desArcoTangente", arcoConcordancia: "desArcoConcordancia",
elipse: "desElipse", elipseParcial: "desElipseParcial", spline: "desSpline", selecionarLinhas: "desSelecionarLinhas", selecionarParedes: "desSelecionarParedes" };
var Z = { retangulo: 1, poligonoInscrito: 1, poligonoCircunscrito: 1, circulo: 1, elipse: 1 };
function _(na) {
var oa = W[na] || [];
return oa.map(function (pa) {
var qa = T[pa], ra = { id: pa, rotulo: qa.rotulo, icone: Y[pa], dica: qa.dica, pontos: qa.pontos, opcoes: qa.opcoes.slice(), fechada: !!Z[pa] };
if (X[na]) ra.opcoes = ra.opcoes.filter(function (sa) { return sa !== "raio"; });
if (qa.requer) ra.requer = qa.requer;
return ra;
});
}
function $(na) {
var oa = na && na.lados != null ? Number(na.lados) : 6;
return (oa === Math.floor(oa) && oa >= 3 && oa <= 64) ? oa : null;
}
function aa(na) {
var oa = (na || []).map(g);
for (var pa = 0; pa < oa.length; pa++) if (!i(oa[pa])) return null;
return oa;
}
function ba(na, oa, pa) {
var qa = f(pa.raio, 0), ra, sa;
if (na === "linha") {
if (oa.length < 2) return x("A linha pede dois pontos.");
var ta = pa.encadear ? oa : oa.slice(0, 2);
for (ra = 0; ra + 1 < ta.length; ra++) if (p(ta[ra], ta[ra + 1]) < c) return x("Dois cliques seguidos no mesmo ponto: o trecho " + (ra + 1) + " não tem comprimento.");
var ua = pa.encadear && ta.length >= 4 && p(ta[0], ta[ta.length - 1]) < c;
if (ua) ta = ta.slice(0, -1);
var va = S(ta, pa.encadear ? qa : 0, ua);
if (!va.ok) return va;
return { ok: true, segmentos: va.segmentos, fechado: !!ua };
}
if (na === "retangulo") {
if (oa.length < 2) return x("O retângulo pede dois cantos opostos.");
var wa = Math.min(oa[0][0], oa[1][0]), xa = Math.max(oa[0][0], oa[1][0]), ya = Math.min(oa[0][1], oa[1][1]), za = Math.max(oa[0][1], oa[1][1]);
if (xa - wa < c || za - ya < c) return x("Os dois cantos estão alinhados: o retângulo não tem " + (xa - wa < c ? "largura" : "altura") + ".");
sa = [[wa, ya], [xa, ya], [xa, za], [wa, za]];
var Aa = S(sa, qa, true); if (!Aa.ok) return Aa;
return { ok: true, segmentos: Aa.segmentos, fechado: true };
}
if (na === "poligonoInscrito" || na === "poligonoCircunscrito") {
if (oa.length < 2) return x("O polígono pede o centro e mais um ponto.");
var Ba = $(pa); if (!Ba) return x("Número de lados entre 3 e 64 (inteiro).");
var Ca = oa[0], Da = p(oa[1], Ca), Ea = s(j(oa[1], Ca));
if (Da < c) return x("O segundo ponto está no centro: o polígono não tem tamanho.");
var Fa = na === "poligonoInscrito" ? Da : Da / Math.cos(Math.PI / Ba), Ga = na === "poligonoInscrito" ? Ea : Ea - Math.PI / Ba;
sa = []; for (ra = 0; ra < Ba; ra++) sa.push(t(Ca, Fa, Ga + d * ra / Ba));
var Ha = S(sa, qa, true); if (!Ha.ok) return Ha;
return { ok: true, segmentos: Ha.segmentos, fechado: true, forma: { tipo: "poligono", centro: h(Ca), lados: Ba, raioVertice: Fa, apotema: Fa * Math.cos(Math.PI / Ba), inscrito: na === "poligonoInscrito" } };
}
if (na === "circulo") {
if (oa.length < 2) return x("O círculo pede o centro e um ponto dele.");
var Ia = oa[0], Ja = p(oa[1], Ia); if (Ja < c) return x("O raio do círculo é zero.");
var Ka = s(j(oa[1], Ia));
return { ok: true, segmentos: [z(Ia, Ja, Ka, Math.PI), z(Ia, Ja, Ka + Math.PI, Math.PI)], fechado: true, forma: { tipo: "circulo", centro: h(Ia), raio: Ja } };
}
if (na === "arco3p") {
if (oa.length < 3) return x("O arco pede três pontos: início, fim e um ponto dele.");
var La = y(oa[0], oa[1], oa[2]); if (!La.ok) return La;
return { ok: true, segmentos: [{ tipo: "arco", a: h(oa[0]), b: h(oa[1]), m: h(La.meio) }], fechado: false, forma: { tipo: "arco", centro: h(La.c), raio: La.r, varredura: La.s } };
}
if (na === "arcoCentro") {
if (oa.length < 3) return x("O arco pede o centro, o início e o fim.");
var Ma = oa[0], Na = p(oa[1], Ma);
if (Na < c) return x("O início está no centro: o raio é zero.");
if (p(oa[2], Ma) < c) return x("O fim está no centro: a direção do fim não existe.");
var Oa = s(j(oa[1], Ma)), Pa = s(j(oa[2], Ma)), Qa = u(Pa - Oa);
if (Qa < 1e-9 || d - Qa < 1e-9) return x("O início e o fim estão na mesma direção a partir do centro: o arco não tem abertura.");
if (Qa > Math.PI) Qa -= d;
if (Math.abs(Math.abs(Qa) - Math.PI) < 1e-9) Qa = (pa.sentido === -1 ? -1 : 1) * Math.PI;
else if (pa.sentido === 1 || pa.sentido === -1) Qa = pa.sentido > 0 ? u(Pa - Oa) : -u(Oa - Pa);
return { ok: true, segmentos: [z(Ma, Na, Oa, Qa)], fechado: false, forma: { tipo: "arco", centro: h(Ma), raio: Na, varredura: Qa } };
}
if (na === "arcoTangente") {
var Ra = pa.anterior;
if (!Ra || !Ra.a || !Ra.b) return x("O arco tangente começa no fim de um trecho já desenhado: desenhe um trecho antes.");
if (oa.length < 1) return x("O arco tangente pede o ponto final.");
var Sa = g(Ra.b), Ta = oa[oa.length - 1], Ua = O(Ra, 1);
if (!Ua) return x("O trecho anterior não tem direção.");
var Va = j(Ta, Sa), Wa = r(Ua), Xa = m(Va, Wa);
if (o(Va) < c) return x("O ponto final está no começo do arco.");
if (Math.abs(Xa) < 1e-9 * Math.max(1, o(Va))) return x("O ponto final está na direção da tangente: não há arco (use a linha).");
var Ya = m(Va, Va) / (2 * Xa), Za = k(Sa, l(Wa, Ya)), _a = Math.abs(Ya);
var $a = s(j(Sa, Za)), ab = s(j(Ta, Za)), bb = Ya > 0 ? u(ab - $a) : -u($a - ab);
return { ok: true, segmentos: [{ tipo: "arco", a: h(Sa), b: h(Ta), m: h(t(Za, _a, $a + bb / 2)) }], fechado: false, forma: { tipo: "arco", centro: h(Za), raio: _a, varredura: bb } };
}
if (na === "arcoConcordancia") return ca(oa, pa);
if (na === "elipse" || na === "elipseParcial") return da(na, oa, pa);
if (na === "spline") return ea(oa, pa);
if (na === "selecionarLinhas" || na === "selecionarParedes") return fa(na, oa, pa);
return x("Ferramenta de desenho desconhecida: " + na + ".");
}
function ca(na, oa) {
var pa = oa.segmentos;
if (!Array.isArray(pa) || pa.length < 2 || !pa[0] || !pa[1]) return x("Escolha os dois trechos que o arco vai concordar.");
if (pa[0].tipo === "arco" || pa[1].tipo === "arco") return x("A concordância é entre dois trechos retos.");
var qa = g(pa[0].a), ra = g(pa[0].b), sa = g(pa[1].a), ta = g(pa[1].b);
var ua = H(qa, j(ra, qa), sa, j(ta, sa));
if (!ua) return x("Os trechos são paralelos: não há canto para concordar.");
var va = p(qa, ua) < p(ra, ua) ? "a" : "b", wa = p(sa, ua) < p(ta, ua) ? "a" : "b";
var xa = va === "a" ? ra : qa, ya = wa === "a" ? ta : sa;
if (p(xa, ua) < c || p(ya, ua) < c) return x("Um dos trechos termina no canto pelo lado de fora: não há o que concordar.");
var za = f(oa.raio, 0);
if (!(za > 0)) {
var Aa = na.length ? na[na.length - 1] : null;
if (!Aa) return x("Informe o raio da concordância (ou arraste até ele).");
var Ba = q(j(xa, ua)), Ca = q(j(ya, ua)), Da = Math.acos(Math.max(-1, Math.min(1, m(Ba, Ca)))), Ea = q(k(Ba, Ca));
if (!Ea || Da < 1e-6) return x("Os trechos estão alinhados: não há canto para concordar.");
var Fa = m(j(Aa, ua), Ea), Ga = 1 / Math.sin(Da / 2) - 1;
if (!(Fa > c)) return x("Arraste para dentro do canto para dar o raio.");
za = Fa / Ga;
}
var Ha = R(xa, ua, ya, za);
if (!Ha.ok) return Ha;
var Ia = Math.min(p(xa, ua), p(ya, ua));
if (Ha.dt > Ia + 1e-9) {
var Ja = Ia * Math.tan(Ha.alfa / 2);
return x("Raio de " + w(za) + " m grande demais: a concordância passaria do fim do trecho — cabe até " + w(Math.floor(Ja * 1000 + 1e-6) / 1000) + " m.");
}
var Ka = va === "a" ? A(Ha.t1, ra) : A(qa, Ha.t1), La = wa === "a" ? A(Ha.t2, ta) : A(sa, Ha.t2);
var Ma = va === "b" ? { tipo: "arco", a: h(Ha.t1), b: h(Ha.t2), m: h(Ha.m) } : { tipo: "arco", a: h(Ha.t2), b: h(Ha.t1), m: h(Ha.m) };
return { ok: true, segmentos: [Ka, Ma, La], fechado: false, substitui: [0, 2], forma: { tipo: "arco", centro: h(Ha.c), raio: za } };
}
function da(na, oa, pa) {
if (oa.length < 3) return x(na === "elipse" ? "A elipse pede o centro, a ponta do primeiro eixo e a largura do segundo." : "A elipse parcial pede as duas pontas do eixo e a altura.");
var qa, ra, sa, ta, ua = 1;
if (na === "elipse") {
qa = oa[0]; ta = q(j(oa[1], qa)); ra = p(oa[1], qa);
if (!ta) return x("A ponta do primeiro eixo está no centro.");
sa = Math.abs(n(ta, j(oa[2], qa)));
} else {
qa = l(k(oa[0], oa[1]), 0.5); ta = q(j(oa[1], oa[0])); ra = p(oa[0], oa[1]) / 2;
if (!ta) return x("As duas pontas do eixo estão no mesmo ponto.");
var va = n(ta, j(oa[2], qa)); sa = Math.abs(va); ua = va >= 0 ? 1 : -1;
}
if (sa < c) return x("O terceiro ponto está sobre o primeiro eixo: a elipse não tem largura.");
var wa = r(ta), xa = f(pa.tolCorda, 0.002), ya = Math.max(ra, sa), za = F(Math.max(ra, sa) * Math.max(ra, sa) / Math.min(ra, sa), d, xa, 8);
var Aa = na === "elipse" ? za : Math.ceil(za / 2), Ba = [], Ca = function (Ga) { return k(qa, k(l(ta, ra * Math.cos(Ga)), l(wa, ua * sa * Math.sin(Ga)))); };
var Da = [];
for (var Ea = 0; Ea <= Aa; Ea++) Da.push(Ca((na === "elipse" ? d : Math.PI) * (na === "elipse" ? Ea / Aa : 1 - Ea / Aa)));
for (var Fa = 0; Fa + 1 < Da.length; Fa++) Ba.push(A(Da[Fa], Da[Fa + 1]));
void ya;
return { ok: true, segmentos: Ba, fechado: na === "elipse", forma: { tipo: na, centro: h(qa), a: ra, b: sa, ang: s(ta) } };
}
function ea(na, oa) {
if (na.length < 2) return x("A spline pede pelo menos dois pontos.");
for (var pa = 0; pa + 1 < na.length; pa++) if (p(na[pa], na[pa + 1]) < c) return x("Dois pontos seguidos no mesmo lugar na spline.");
if (na.length === 2) return { ok: true, segmentos: [A(na[0], na[1])], fechado: false, forma: { tipo: "spline", pontos: na.map(h) } };
var qa = f(oa.tolCorda, 0.002), ra = [j(l(na[0], 2), na[1])].concat(na).concat([j(l(na[na.length - 1], 2), na[na.length - 2])]), sa = [];
function ta(Na, Oa, Pa) { return Na + Math.pow(p(Oa, Pa), 0.5); }
for (var ua = 1; ua + 2 < ra.length; ua++) {
var va = ra[ua - 1], wa = ra[ua], xa = ra[ua + 1], ya = ra[ua + 2];
var za = 0, Aa = ta(za, va, wa), Ba = ta(Aa, wa, xa), Ca = ta(Ba, xa, ya);
var Da = Math.max(4, Math.min(64, Math.ceil(p(wa, xa) / Math.max(0.01, Math.sqrt(8 * qa * Math.max(0.05, p(wa, xa)))))));
var Ea = wa;
for (var Fa = 1; Fa <= Da; Fa++) {
var Ga = Aa + (Ba - Aa) * Fa / Da;
var Ha = k(l(va, (Aa - Ga) / (Aa - za)), l(wa, (Ga - za) / (Aa - za))), Ia = k(l(wa, (Ba - Ga) / (Ba - Aa)), l(xa, (Ga - Aa) / (Ba - Aa))), Ja = k(l(xa, (Ca - Ga) / (Ca - Ba)), l(ya, (Ga - Ba) / (Ca - Ba)));
var Ka = k(l(Ha, (Ba - Ga) / (Ba - za)), l(Ia, (Ga - za) / (Ba - za))), La = k(l(Ia, (Ca - Ga) / (Ca - Aa)), l(Ja, (Ga - Aa) / (Ca - Aa)));
var Ma = Fa === Da ? xa : k(l(Ka, (Ba - Ga) / (Ba - Aa)), l(La, (Ga - Aa) / (Ba - Aa)));
sa.push(A(Ea, Ma)); Ea = Ma;
}
}
return { ok: true, segmentos: sa, fechado: false, forma: { tipo: "spline", pontos: na.map(h) } };
}
function fa(na, oa, pa) {
if (!oa.length) return x("Clique a linha a selecionar.");
var qa = oa[oa.length - 1], ra = f(pa.tolerancia, 0.3), sa = Array.isArray(pa.linhas) ? pa.linhas : [];
if (na === "selecionarParedes") sa = sa.filter(function (Ca) { return Ca && Ca.fonte && Ca.fonte.tipo === "parede" && (pa.linhaCentral ? Ca.fonte.face === "eixo" : Ca.fonte.face !== "eixo"); });
if (!sa.length) return x(na === "selecionarParedes" ? "Não há parede para selecionar." : "Não há linha para selecionar.");
var ta = null, ua = Infinity;
sa.forEach(function (Ca) { if (!Ca || !Ca.a || !Ca.b) return; var Da = N(qa, Ca); if (Da < ua) { ua = Da; ta = Ca; } });
if (!ta || ua > ra) return x("Nenhuma " + (na === "selecionarParedes" ? "parede" : "linha") + " a menos de " + v(ra) + " cm do clique.");
var va = ta.tipo === "arco" ? { tipo: "arco", a: h(g(ta.a)), b: h(g(ta.b)), m: h(g(ta.m)) } : A(ta.a, ta.b);
var wa = f(pa.deslocamento, 0), xa = { ok: true, segmentos: [va], fechado: false };
if (ta.fonte) xa.fonte = ta.fonte;
if (Math.abs(wa) > b) {
var ya = O(va, 0), za = m(j(qa, g(va.a)), r(ya));
if (va.tipo === "arco") { var Aa = B(va); za = (p(qa, Aa.c) < Aa.r ? 1 : -1) * (Aa.s > 0 ? 1 : -1); }
var Ba = P([va], za >= 0 ? Math.abs(wa) : -Math.abs(wa), false);
if (!Ba.ok) return Ba;
xa.segmentos = Ba.segmentos;
}
return xa;
}
function ga(na, oa, pa) {
var qa = pa || {};
if (!T[na]) return x("Ferramenta de desenho desconhecida: " + na + ".");
var ra = aa(oa); if (!ra) return x("Há ponto inválido.");
var sa = ba(na, ra, qa);
if (!sa.ok) return sa;
var ta = f(qa.deslocamento, 0);
if (Math.abs(ta) > b && na !== "selecionarLinhas" && na !== "selecionarParedes" && na !== "arcoConcordancia" && na !== "elipseParcial" && na !== "spline") {
if (na === "elipse") return x("Elipse com deslocamento não é exata (a curva paralela de uma elipse não é elipse): desenhe a elipse já no lugar.");
var ua = Q(sa.segmentos, ta, sa.fechado);
if (!ua.ok) return ua;
sa.segmentos = ua.segmentos;
if (sa.forma && sa.forma.tipo === "circulo") sa.forma.raio += ta;
if (sa.forma && sa.forma.tipo === "arco") delete sa.forma.centro;
}
return sa;
}
function ha(na, oa, pa, qa) {
var ra = qa || {}, sa = T[na];
if (!sa) return x("Ferramenta de desenho desconhecida: " + na + ".");
var ta = aa(oa || []); if (!ta) return x("Há ponto inválido.");
var ua = pa != null ? g(pa) : null;
if (ua && i(ua)) ta = ta.concat([ua]);
var va = sa.pontos === "livre" ? 2 : sa.pontos;
if (na === "linha" && ra.encadear) va = 2;
if (ta.length >= va) {
var wa = (sa.pontos === "livre" || (na === "linha" && ra.encadear)) ? ta : ta.slice(0, va);
var xa = ga(na, wa, ra); xa.provisorio = !!ua; return xa;
}
if (ta.length >= 2 && p(ta[ta.length - 2], ta[ta.length - 1]) > c) return { ok: true, segmentos: [A(ta[ta.length - 2], ta[ta.length - 1])], fechado: false, provisorio: true };
return { ok: true, segmentos: [], fechado: false, provisorio: true };
}
function ia(na) {
var oa = [];
(na || []).forEach(function (ra) { var sa = g(ra.a), ta = { x: sa[0], z: sa[1] }; if (ra.tipo === "arco" && ra.m) ta.m = { x: Number(ra.m.x), z: Number(ra.m.z) }; oa.push(ta); });
if (na && na.length) { var pa = g(na[na.length - 1].b), qa = oa[0]; if (p(pa, [qa.x, qa.z]) > c) oa.push({ x: pa[0], z: pa[1] }); }
return oa;
}
function ja(na, oa) {
var pa = ia(na).map(function (sa) { var ta = { x: sa.x, y: f(oa, 0), z: sa.z }; if (sa.m) ta.m = sa.m; return ta; });
if (na && na.length) { var qa = g(na[na.length - 1].b), ra = pa[pa.length - 1]; if (p(qa, [ra.x, ra.z]) > c) pa.push({ x: qa[0], y: f(oa, 0), z: qa[1] }); }
return pa;
}
function ka(na, oa) {
oa = oa || {};
var pa = a.BimEdit, qa = a.BimArq, ra = a.BimCurva;
if (typeof require === "function") { try { pa = pa || require("./bimedit.js"); qa = qa || require("./bimarq.js"); ra = ra || require("./bimcurva.js"); } catch (za) {} }
if (!pa || !qa) return x("O motor do modelador (js/bimedit.js, js/bimarq.js) não carregou.");
var sa = oa.tipoParede && f(oa.tipoParede.espessura, 0) > 0 ? f(oa.tipoParede.espessura, 0) : f(oa.espessura, 0.15), ta = f(oa.altura, 2.8), ua = f(oa.base, 0), va = [];
for (var wa = 0; wa < (na || []).length; wa++) {
var xa = na[wa], ya;
if (xa.tipo === "arco") {
if (!ra) return x("A parede curva precisa do js/bimcurva.js.");
ya = pa.paredeCurva(xa.a, xa.b, xa.m, sa, ta, ua);
if (!ya) return x("Trecho " + (wa + 1) + ": " + (ra.motivoArco(g(xa.a), g(xa.b), g(xa.m), sa) || "o arco não vira parede."));
} else {
ya = pa.parede(xa.a, xa.b, sa, ta, ua);
if (!ya) return x("Trecho " + (wa + 1) + ": a parede não tem comprimento.");
}
qa.marcarParede(ya, oa);
va.push(ya);
}
return va.length ? { ok: true, caixas: va } : x("Nenhum trecho para virar parede.");
}
function la(na) {
var oa = [], pa = a.BimCurva || (typeof require === "function" ? (function () { try { return require("./bimcurva.js"); } catch (ra) { return null; } })() : null);
((na && na.eixos) || []).forEach(function (ra) {
if (!ra) return;
if (ra.arco && ra.arco.m) oa.push({ tipo: "arco", a: { x: ra.x0, z: ra.z0 }, b: { x: ra.x1, z: ra.z1 }, m: { x: ra.arco.m.x, z: ra.arco.m.z }, fonte: { tipo: "eixo", id: ra.id } });
else oa.push({ tipo: "reta", a: { x: ra.x0, z: ra.z0 }, b: { x: ra.x1, z: ra.z1 }, fonte: { tipo: "eixo", id: ra.id } });
});
((na && na.caixas) || []).forEach(function (ra) {
if (!ra) return;
if (ra.tipo === "parede") {
if (ra.arco && pa && pa.linhasParede) { pa.linhasParede(ra).forEach(function (xa) { oa.push(xa); }); return; }
var sa = Math.cos(f(ra.rotY, 0)), ta = Math.sin(f(ra.rotY, 0)), ua = f(ra.comprimento, 0) / 2, va = f(ra.espessura, 0) / 2;
[["eixo", 0], ["fora", -va], ["dentro", va]].forEach(function (xa) {
var ya = ra.inverterFaces && xa[0] !== "eixo" ? -xa[1] : xa[1];
oa.push({ tipo: "reta", a: { x: ra.cx - ua * sa + ya * ta, z: ra.cz + ua * ta + ya * sa }, b: { x: ra.cx + ua * sa + ya * ta, z: ra.cz - ua * ta + ya * sa }, fonte: { tipo: "parede", id: ra.id, face: xa[0] } });
});
} else if (Array.isArray(ra.contorno) && ra.contorno.length >= 3) {
var wa = ra.contorno;
wa.forEach(function (xa, ya) {
var za = wa[(ya + 1) % wa.length];
if (xa.m) oa.push({ tipo: "arco", a: { x: xa.x, z: xa.z }, b: { x: za.x, z: za.z }, m: { x: xa.m.x, z: xa.m.z }, fonte: { tipo: ra.tipo, id: ra.id, aresta: ya } });
else oa.push({ tipo: "reta", a: { x: xa.x, z: xa.z }, b: { x: za.x, z: za.z }, fonte: { tipo: ra.tipo, id: ra.id, aresta: ya } });
});
}
});
var qa = na && na.anot2d;
((qa && qa.itens) || []).forEach(function (ra) {
if (!ra || ra.tipo !== "linha" || !Array.isArray(ra.pts)) return;
for (var sa = 0; sa + 1 < ra.pts.length; sa++) oa.push({ tipo: "reta", a: { x: ra.pts[sa].x, z: ra.pts[sa].y }, b: { x: ra.pts[sa + 1].x, z: ra.pts[sa + 1].y }, fonte: { tipo: "linhaDetalhe", id: ra.id } });
});
return oa;
}
var ma = {
ferramentas: _, gerar: ga, previa: ha, linhasDoEstado: la,
paraContorno: ia, paraCaminho: ja, paredesDe: ka,
ALVOS: Object.keys(W), FECHADAS: Z,
arco: y, areaContorno: D, perimetro: E, comprimento: C, tesselar: G, nCordas: F,
interRetas: H, interRetaCirculo: I, interCirculos: J, deslocar: Q, concordarCanto: R,
tangente: O, distSeg: N, mod2pi: u
};
a.BimDesenho = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
