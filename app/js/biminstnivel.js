/*RA:2cce8ae911abf225b8b2d01f83aa588e:0a62ef1fe9a11ed07a984c115b61ddc8*/
(function (a) {
"use strict";
function b(ta) { return Array.isArray(ta) ? ta : []; }
function c(ta, ua) {
if (a[ta]) return a[ta];
if (typeof require === "function") { try { return require(ua); } catch (va) { } }
return null;
}
function d() { return c("BimInst", "./biminst.js"); }
var e = { baixo: "Baixo", medio: "Médio", alto: "Alto" };
var f = ["baixo", "medio", "alto"];
var g = {
baixo: "Tubo em linha única; conexão, registro e louça em símbolo",
medio: "Tubo em linha única; conexão, registro e louça no modelo",
alto: "Tudo em 3D: tubo com diâmetro real e bolsa"
};
var h = { "3d": "alto", planta: "alto", forro: "medio", estrutural: "medio", corte: "alto", elevacao: "alto",
isometrico: "baixo", desenho: "alto", chamada: "alto" };
var i = {
agua_fria: { cor: "#0080FF", mm: 0.35, pena: 3, padrao: "continua" },
agua_quente: { cor: "#FF0000", mm: 0.35, pena: 3, padrao: "continua" },
esgoto: { cor: "#008000", mm: 0.50, pena: 4, padrao: "continua" },
ventilacao: { cor: "#808080", mm: 0.25, pena: 2, padrao: "continua" },
pluvial: { cor: "#8080C0", mm: 0.35, pena: 3, padrao: "continua" },
incendio: { cor: "#C62828", mm: 0.35, pena: 3, padrao: "continua" },
industrial: { cor: "#6D4C41", mm: 0.35, pena: 3, padrao: "continua" },
gas: { cor: "#C9A400", mm: 0.35, pena: 3, padrao: "continua" },
dreno: { cor: "#5DADE2", mm: 0.25, pena: 2, padrao: "oculta" },
eletrica: { cor: "#F2B600", mm: 0.25, pena: 2, padrao: "continua" }
};
var j = { mm: 0.25, pena: 2 }, k = { mm: 0.18, pena: 1, cor: "#3c4046" };
var l = 2.5, m = 50, n = 20;
function o(ta, ua) { return e[ta] ? ta : (e[ua] ? ua : "medio"); }
function p(ta) { return h[ta] || "medio"; }
function q(ta, ua, va) {
var wa = p(va || (ta && ta.tipo));
if (ua && ua.campos && ua.campos.nivelDetalhe && ua.valores && e[ua.valores.nivelDetalhe]) return ua.valores.nivelDetalhe;
if (ta && e[ta.nivelDetalhe]) return ta.nivelDetalhe;
return wa;
}
function r(ta) {
var ua = String(ta || "").toLowerCase();
if (/reduc|bucha/.test(ua) && !/^te/.test(ua)) return "reducao";
if (/^te|juncao|cruzeta|derivac/.test(ua)) return "ramal";
if (/luva|uniao|emenda/.test(ua)) return "nenhum";
if (/tampao|cap$|plug/.test(ua)) return "tampao";
return "vertice";
}
function s(ta) {
var ua = String(ta || "");
return ua === "registro_gaveta" || ua === "registro_esfera" || ua === "registro_pressao" || ua === "valvula_retencao" ? ua : "valvula";
}
function t(ta, ua) {
var va = o(ua), wa = ta && ta.classe;
if (wa === "tubo") return va === "alto" ? { modo: "solido", lod: "perto" } : { modo: "linha" };
if (wa === "duto") return va === "baixo" ? { modo: "linha" } : { modo: "solido", lod: va === "alto" ? "perto" : "longe" };
if (wa === "conexao") return va === "baixo" ? { modo: "simbolo", simbolo: r(ta.tipo) } : { modo: "solido", lod: va === "alto" ? "perto" : "longe" };
if (wa === "acessorio") return va === "baixo" ? { modo: "simbolo", simbolo: s(ta.tipo) } : { modo: "solido", lod: va === "alto" ? "perto" : "longe" };
if (wa === "peca") return va === "baixo" ? { modo: "contorno" } : { modo: "solido", lod: va === "alto" ? "perto" : "longe" };
if (wa === "aparelho" || wa === "equipamento") return va === "baixo" ? { modo: "contorno", louca: wa === "aparelho" } : { modo: "solido", famLod: va === "alto" ? null : 1 };
return { modo: "solido", lod: "perto" };
}
var u = { loucas: "aparelho", equipamento: "equipamento", acessorio_tubo: "acessorio", conexao_tubo: "conexao", conexao_duto: "conexao",
conexao_eletroduto: "conexao", dispositivo_eletrico: "equipamento", luminaria: "equipamento", equipamento_eletrico: "equipamento",
andaime: "andaime" };
function v(ta) { return u[ta] || null; }
function w(ta) {
var ua = i[ta], va = d(), wa = va && va.SISTEMAS ? va.SISTEMAS[ta] : null;
if (ua) return { cor: ua.cor, mm: ua.mm, pena: ua.pena, padrao: ua.padrao, contorno: ua.contorno || null };
return { cor: wa && wa.cor ? wa.cor : "#404040", mm: 0.25, pena: 2, padrao: "continua", contorno: null };
}
function x(ta) {
if (ta.papel === "contorno") return { cor: k.cor, mm: k.mm, pena: k.pena, padrao: "continua", k: "contorno" };
var ua = w(ta.sistema);
if (ta.contorno && ua.contorno && (ta.papel === "simbolo" || ta.papel === "tubo")) return ta.papel === "simbolo" ? { cor: ua.contorno, mm: j.mm, pena: j.pena, padrao: "continua", k: "simboloC:" + ta.sistema }
: { cor: ua.contorno, mm: j.mm, pena: j.pena, padrao: ua.padrao, k: "tuboC:" + ta.sistema };
if (ta.papel === "simbolo") return { cor: ua.cor, mm: j.mm, pena: j.pena, padrao: "continua", k: "simbolo:" + ta.sistema };
if (ta.papel === "forma") return { cor: "#000000", mm: k.mm, pena: 1, padrao: "continua", k: "p4forma" };
if (ta.papel === "grade") return { cor: "#000000", mm: k.mm, pena: 1, padrao: "continua", k: "p4grade" };
return { cor: ua.cor, mm: ua.mm, pena: ua.pena, padrao: ua.padrao, k: "tubo:" + ta.sistema };
}
function y(ta) { return Array.isArray(ta) ? [+ta[0], +ta[1], +ta[2]] : [+ta.x, +ta.y, +ta.z]; }
function z(ta, ua) { return [ta[0] - ua[0], ta[1] - ua[1], ta[2] - ua[2]]; }
function A(ta, ua, va) { va = va == null ? 1 : va; return [ta[0] + ua[0] * va, ta[1] + ua[1] * va, ta[2] + ua[2] * va]; }
function B(ta) { return Math.sqrt(ta[0] * ta[0] + ta[1] * ta[1] + ta[2] * ta[2]); }
function C(ta) { var ua = B(ta); return ua > 1e-12 ? [ta[0] / ua, ta[1] / ua, ta[2] / ua] : [1, 0, 0]; }
function D(ta, ua) { return ta[0] * ua[0] + ta[1] * ua[1] + ta[2] * ua[2]; }
function E(ta, ua) { return [ta[1] * ua[2] - ta[2] * ua[1], ta[2] * ua[0] - ta[0] * ua[2], ta[0] * ua[1] - ta[1] * ua[0]]; }
function F(ta) {
if (Math.abs(ta[1]) > 0.99) return [1, 0, 0];
return C(E([0, 1, 0], ta));
}
function G(ta) { return Math.round(ta * 1e6) / 1e6; }
function H(ta, ua, va, wa) {
var xa = { a: [G(ua[0]), G(ua[1]), G(ua[2])], b: [G(va[0]), G(va[1]), G(va[2])] };
for (var ya in wa) if (Object.prototype.hasOwnProperty.call(wa, ya)) xa[ya] = wa[ya];
ta.push(xa);
}
function I(ta, ua, va, wa, xa, ya) {
ya = ya || n;
var za = Math.abs(wa[1]) > 0.99 ? [1, 0, 0] : C(E([0, 1, 0], wa)), Aa = E(wa, za), Ba = null;
for (var Ca = 0; Ca <= ya; Ca++) {
var Da = 2 * Math.PI * Ca / ya, Ea = A(A(ua, za, va * Math.cos(Da)), Aa, va * Math.sin(Da));
if (Ba) H(ta, Ba, Ea, xa);
Ba = Ea;
}
}
function J(ta) { ta = ta || {}; return ta.tamanho > 0 ? +ta.tamanho : l * (ta.escala > 0 ? +ta.escala : m) / 1000; }
function K(ta, ua, va, wa, xa) {
var ya = null, za = 2;
for (var Aa = 0; Aa < va.length; Aa++) for (var Ba = Aa + 1; Ba < va.length; Ba++) { var Ca = D(va[Aa], va[Ba]); if (Ca < za) { za = Ca; ya = [Aa, Ba]; } }
var Da = va.filter(function (Ea, Fa) { return !ya || va.length < 3 || (Fa !== ya[0] && Fa !== ya[1]); });
if (!Da.length && va.length) Da = [va[va.length - 1]];
Da.forEach(function (Ea) {
var Fa = F(Ea), Ga = A(ua, Ea, 0.35 * wa);
H(ta, A(Ga, Fa, 0.22 * wa), A(Ga, Fa, -0.22 * wa), xa);
});
}
function L(ta, ua, va, wa, xa) {
var ya = F(va), za = A(ua, va, -0.25 * wa), Aa = A(ua, va, 0.25 * wa);
var Ba = A(za, ya, 0.22 * wa), Ca = A(za, ya, -0.22 * wa);
H(ta, Ba, Ca, xa); H(ta, Ca, Aa, xa); H(ta, Aa, Ba, xa);
}
function M(ta, ua, va, wa, xa) { var ya = F(va); H(ta, A(ua, ya, 0.25 * wa), A(ua, ya, -0.25 * wa), xa); }
function N(ta, ua, va, wa, xa, ya, za) {
var Aa = F(va), Ba = Math.max(0.6 * wa, 0.16 * xa);
var Ca = A(A(ua, va, -wa), Aa, Ba), Da = A(A(ua, va, -wa), Aa, -Ba), Ea = A(A(ua, va, wa), Aa, Ba), Fa = A(A(ua, va, wa), Aa, -Ba);
H(ta, Ca, Da, za); H(ta, Ea, Fa, za); H(ta, Ca, Fa, za); H(ta, Da, Ea, za);
var Ga = Aa, Ha = A(ua, Ga, Ba + 0.25 * xa);
if (ya === "registro_gaveta" || ya === "registro_pressao") {
H(ta, ua, Ha, za);
if (ya === "registro_gaveta") H(ta, A(Ha, va, -0.18 * xa), A(Ha, va, 0.18 * xa), za);
else I(ta, A(Ha, Ga, 0.08 * xa), 0.08 * xa, E(va, Ga), za, 12);
} else if (ya === "registro_esfera") I(ta, ua, 0.1 * xa, E(va, Aa), za, 12);
else if (ya === "valvula_retencao") { H(ta, A(ua, va, -wa), ua, za); H(ta, A(A(ua, va, -wa * 0.5), Aa, Ba * 0.5), A(A(ua, va, -wa * 0.5), Aa, -Ba * 0.5), za); }
}
function O(ta, ua, va) {
var wa = o(ua), xa = [], ya = J(va), za = d(), Aa = (va && va.pecas) || (za && za.PECAS) || {}, Ba = (za && za.MATERIAIS) || {};
var Ca = { tubos: 0, simbolos: 0, contornos: 0, solidos: 0 };
ta = ta || {};
var Da = {}; b(ta.trechos).forEach(function (Ea) { Da[Ea.id] = Ea; });
b(ta.trechos).forEach(function (Ea) {
var Fa = Ba[Ea.material] || {}, Ga = t({ classe: Fa.secao === "retangular" ? "duto" : "tubo" }, wa);
if (Ga.modo !== "linha") { Ca.solidos++; return; }
var Ha = y(Ea.p1), Ia = y(Ea.p2); if (!(B(z(Ia, Ha)) > 1e-6)) return;
var Ja = { id: Ea.id, papel: "tubo", sistema: Ea.sistema, ifc: "IFCPIPESEGMENT" };
H(xa, Ha, Ia, Ja); Ca.tubos++;
if (Math.abs(C(z(Ia, Ha))[1]) > 0.99) {
var Ka = Ha[1] > Ia[1] ? Ha : Ia;
I(xa, Ka, 0.4 * ya, [0, 1, 0], { id: Ea.id, papel: "simbolo", sistema: Ea.sistema, simbolo: "prumada", ifc: "IFCPIPESEGMENT" }, 16);
}
});
if (wa === "baixo") {
b(ta.conexoes).forEach(function (Ea) {
var Fa = r(Ea.tipo), Ga = y(Ea), Ha = { id: Ea.id, papel: "simbolo", sistema: Ea.sistema, simbolo: Fa, ifc: "IFCPIPEFITTING" };
var Ia = b(Ea.ramos).map(function (Oa) {
var Pa = Da[Oa]; if (!Pa) return null;
var Qa = y(Pa.p1), Ra = y(Pa.p2), Sa = B(z(Qa, Ga)) < B(z(Ra, Ga)) ? Ra : Qa;
return { u: C(z(Sa, Ga)), dn: +Pa.dn || 0, meio: B(z(Qa, Ga)) > 1e-4 && B(z(Ra, Ga)) > 1e-4 };
}).filter(Boolean);
var Ja = []; Ia.forEach(function (Oa) { Ja.push(Oa.u); if (Oa.meio) Ja.push([-Oa.u[0], -Oa.u[1], -Oa.u[2]]); });
var Ka = xa.length;
if (Fa === "ramal" && Ja.length) K(xa, Ga, Ja, ya, Ha);
else if (Fa === "nenhum" && va && va.corContorno && /luva|uniao/.test(String(Ea.tipo || "")) && Ja.length) {
var La = F(Ja[0]); [-0.12, 0.12].forEach(function (Oa) { var Pa = A(Ga, Ja[0], Oa * ya); H(xa, A(Pa, La, 0.2 * ya), A(Pa, La, -0.2 * ya), Ha); });
}
else if (Fa === "reducao" && Ia.length) {
var Ma = Ia.slice().sort(function (Oa, Pa) { return Oa.dn - Pa.dn; })[0], Na = Ma.u;
if (Ia.length === 1 && Ea.dn2 && Math.abs((+Ma.dn || 0) - (+Ea.dn || 0)) < 0.5) Na = [-Na[0], -Na[1], -Na[2]];
L(xa, Ga, Na, ya, Ha);
} else if (Fa === "tampao" && Ia.length) M(xa, Ga, Ia[0].u, ya, Ha);
if (xa.length > Ka) Ca.simbolos++;
});
b(ta.acessorios).forEach(function (Ea) {
var Fa = y(Ea.centro), Ga = C(y(Ea.dir || [1, 0, 0])), Ha = Math.max((+Ea.comprimento || 0) / 2, 0.2 * ya);
N(xa, Fa, Ga, Ha, ya, s(Ea.acessorio), { id: Ea.id, papel: "simbolo", sistema: Ea.sistema, simbolo: s(Ea.acessorio), ifc: "IFCVALVE" });
Ca.simbolos++;
});
b(ta.pecas).forEach(function (Ea) {
var Fa = Aa[Ea.peca] || {}, Ga = { id: Ea.id, papel: "contorno", sistema: Ea.sistema, simbolo: Ea.peca, ifc: Fa.ifc || "IFCFLOWTERMINAL" }, Ha = y(Ea);
if (Fa.forma === "caixa") {
var Ia = Math.cos(Ea.rotY || 0), Ja = Math.sin(Ea.rotY || 0), Ka = (Fa.w || 0.1) / 2, La = (Fa.d || 0.05) / 2;
var Ma = [[-Ka, -La], [Ka, -La], [Ka, La], [-Ka, La]].map(function (Pa) { return [Ha[0] + Pa[0] * Ia + Pa[1] * Ja, Ha[1], Ha[2] - Pa[0] * Ja + Pa[1] * Ia]; });
for (var Na = 0; Na < 4; Na++) H(xa, Ma[Na], Ma[(Na + 1) % 4], Ga);
} else {
var Oa = Fa.r || 0.05;
I(xa, Ha, Oa, [0, 1, 0], Ga);
if (/^caixa_sifonada/.test(Ea.peca)) I(xa, Ha, Oa * 0.55, [0, 1, 0], Ga);
else if (/^ralo_/.test(Ea.peca)) { H(xa, [Ha[0] - Oa * 0.7, Ha[1], Ha[2]], [Ha[0] + Oa * 0.7, Ha[1], Ha[2]], Ga); H(xa, [Ha[0], Ha[1], Ha[2] - Oa * 0.7], [Ha[0], Ha[1], Ha[2] + Oa * 0.7], Ga); }
}
Ca.contornos++;
});
} else {
Ca.solidos += b(ta.conexoes).length + b(ta.acessorios).length + b(ta.pecas).length;
}
if (va && va.corContorno) xa.forEach(function (Ea) { if (Ea.papel !== "contorno") Ea.contorno = true; });
xa.forEach(function (Ea) { Ea.k = x(Ea).k; });
return { nivel: wa, segs: xa, contagem: Ca, tamanho: ya };
}
function P(ta, ua, va) {
va = va || {};
var wa = [], xa = ta || {}; if (![xa.x0, xa.x1, xa.y0, xa.y1, xa.z0, xa.z1].every(function (Na) { return isFinite(Na); })) return wa;
var ya = Math.cos(ua.rotY || 0), za = Math.sin(ua.rotY || 0);
function Aa(Na, Oa, Pa) { return [ua.x + Na * ya + Pa * za, ua.y + Oa, ua.z - Na * za + Pa * ya]; }
var Ba = { id: va.id, papel: "contorno", sistema: va.sistema || null, simbolo: va.louca ? "louca" : "equipamento", ifc: va.ifc || "IFCFLOWTERMINAL", k: "contorno" };
var Ca = [xa.x0, xa.x1], Da = [xa.y0, xa.y1], Ea = [xa.z0, xa.z1];
[0, 1].forEach(function (Na) { [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]].forEach(function (Oa) { H(wa, Aa(Ca[Oa[0]], Da[Na], Ea[Oa[1]]), Aa(Ca[Oa[2]], Da[Na], Ea[Oa[3]]), Ba); }); });
[[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (Na) { H(wa, Aa(Ca[Na[0]], Da[0], Ea[Na[1]]), Aa(Ca[Na[0]], Da[1], Ea[Na[1]]), Ba); });
if (va.louca) {
var Fa = (xa.x0 + xa.x1) / 2, Ga = (xa.z0 + xa.z1) / 2, Ha = (xa.x1 - xa.x0) * 0.36, Ia = (xa.z1 - xa.z0) * 0.36, Ja = null;
for (var Ka = 0; Ka <= 24; Ka++) { var La = 2 * Math.PI * Ka / 24, Ma = Aa(Fa + Ha * Math.cos(La), xa.y1, Ga + Ia * Math.sin(La)); if (Ja) H(wa, Ja, Ma, Ba); Ja = Ma; }
}
return wa;
}
function Q(ta, ua) {
var va = null, wa = 0, xa;
for (xa = 0; xa < 4; xa++) {
var ya = ua[xa], za = ua[(xa + 1) % 4], Aa = 0, Ba;
for (Ba = 0; Ba < 12; Ba++) {
var Ca = (Ba + 0.5) / 12, Da = ya[0] + (za[0] - ya[0]) * Ca, Ea = ya[1] + (za[1] - ya[1]) * Ca;
if (ta.some(function (Fa) { var Ga = Fa[2] - Fa[0], Ha = Fa[3] - Fa[1], Ia = Ga * Ga + Ha * Ha, Ja = Ia > 0 ? Math.max(0, Math.min(1, ((Da - Fa[0]) * Ga + (Ea - Fa[1]) * Ha) / Ia)) : 0; return Math.hypot(Da - Fa[0] - Ja * Ga, Ea - Fa[1] - Ja * Ha) < 0.03; })) Aa++;
}
if (Aa <= 5) { wa++; va = [ya[0], ya[1], za[0], za[1]]; } else if (Aa < 9) return null;
}
return wa === 1 ? va : null;
}
function R(ta, ua) {
var va = [], wa = [], xa = [];
b(ta).forEach(function (ya) {
var za = y(ya.a), Aa = y(ya.b), Ba = z(Aa, za); if (!(B(Ba) > 1e-7)) return;
var Ca = C(Ba), Da = F(Ca), Ea = E(Ca, Da), Fa = typeof ua === "function" ? ua(ya) : ua;
var Ga = [A([0, 0, 0], Da, Fa), A([0, 0, 0], Ea, Fa), A([0, 0, 0], Da, -Fa), A([0, 0, 0], Ea, -Fa)];
for (var Ha = 0; Ha < 4; Ha++) {
var Ia = Ga[Ha], Ja = Ga[(Ha + 1) % 4], Ka = C(A(Ia, Ja)), La = va.length / 3;
[A(za, Ia), A(Aa, Ia), A(Aa, Ja), A(za, Ja)].forEach(function (Ma) { va.push(Ma[0], Ma[1], Ma[2]); wa.push(Ka[0], Ka[1], Ka[2]); });
xa.push(La, La + 1, La + 2, La, La + 2, La + 3);
}
});
return { pos: va, nrm: wa, idx: xa, tri: xa.length / 3 };
}
function S(ta, ua) { return (+ta || 0.25) * (ua > 0 ? ua : m) / 1000 / 2; }
function T(ta, ua, va, wa, xa) {
var ya = va(ta), za = va(ua), Aa = 0, Ba = 1, Ca = za - ya;
if (Math.abs(Ca) < 1e-12) return ya >= wa - 1e-9 && ya <= xa + 1e-9 ? [ta, ua] : null;
var Da = (wa - ya) / Ca, Ea = (xa - ya) / Ca, Fa = Math.min(Da, Ea), Ga = Math.max(Da, Ea);
Aa = Math.max(0, Fa); Ba = Math.min(1, Ga);
if (Ba < Aa - 1e-9) return null;
function Ha(Ia) { return [ta[0] + (ua[0] - ta[0]) * Ia, ta[1] + (ua[1] - ta[1]) * Ia, ta[2] + (ua[2] - ta[2]) * Ia]; }
return [Ha(Aa), Ha(Ba)];
}
function U(ta, ua, va) {
var wa = z(ta, va), xa = D(wa, ua.u), ya = D(wa, ua.l);
return xa > -ua.wb + 1e-6 && xa < ua.L - 1e-6 && Math.abs(ya) < ua.w - 1e-6;
}
function V(ta, ua, va, wa, xa) {
var ya = [0, 1];
va.forEach(function (Ga, Ha) {
if (Ha === xa || !Ga.l) return;
var Ia = z(ua, ta), Ja = z(ta, wa), Ka = [[-D(Ia, Ga.u), D(Ja, Ga.u) + Ga.wb], [D(Ia, Ga.u), Ga.L - D(Ja, Ga.u)], [-D(Ia, Ga.l), D(Ja, Ga.l) + Ga.w], [D(Ia, Ga.l), Ga.w - D(Ja, Ga.l)]];
var La = 0, Ma = 1, Na = true;
Ka.forEach(function (Oa) { if (!Na) return; var Pa = Oa[0], Qa = Oa[1]; if (Math.abs(Pa) < 1e-12) { if (Qa <= 1e-9) Na = false; return; } var Ra = Qa / Pa; if (Pa < 0) { if (Ra > La) La = Ra; } else if (Ra < Ma) Ma = Ra; });
if (Na && Ma > La + 1e-9) ya.push(La, Ma);
});
var za = [0], Aa = [];
ya.forEach(function (Ga) { if (Ga > 0 && Ga < 1) za.push(Ga); }); za.push(1); za.sort(function (Ga, Ha) { return Ga - Ha; });
var Ba = [];
for (var Ca = 0; Ca + 1 < za.length; Ca++) {
if (za[Ca + 1] - za[Ca] < 1e-6) continue;
var Da = (za[Ca] + za[Ca + 1]) / 2, Ea = A(ta, z(ua, ta), Da), Fa = true;
va.forEach(function (Ga, Ha) { if (Ha !== xa && Ga.l && U(Ea, Ga, wa)) Fa = false; });
if (Fa) Ba.push([A(ta, z(ua, ta), za[Ca]), A(ta, z(ua, ta), za[Ca + 1])]);
}
void Aa;
return Ba;
}
function W(ta, ua, va, wa) { return [A(ta, va, wa), A(ua, va, wa), A(ua, va, -wa), A(ta, va, -wa)]; }
function X(ta, ua, va, wa) {
wa = wa || 24;
var xa = Math.abs(va[1]) > 0.99 ? [1, 0, 0] : C(E([0, 1, 0], va)), ya = E(va, xa), za = [];
for (var Aa = 0; Aa < wa; Aa++) { var Ba = 2 * Math.PI * Aa / wa; za.push(A(A(ta, xa, ua * Math.cos(Ba)), ya, ua * Math.sin(Ba))); }
return za;
}
var Y = [[/^caixa_sifonada/, "CS"], [/^ralo_sifonado/, "RS"], [/^ralo_seco/, "RSE"], [/^espera_maquina/, "EM"], [/gordura/, "CG"], [/inspec/, "CI"], [/^ralo/, "RL"]];
function Z(ta) { for (var ua = 0; ua < Y.length; ua++) if (Y[ua][0].test(String(ta || ""))) return Y[ua][1]; return null; }
function _(ta) { var ua = Z(ta && ta.peca); if (!ua) return null; var va = String(ta.dn || "").replace(/\s/g, ""); return ua + (va && va !== "-" && va !== "*" ? " " + va + "mm" : ""); }
var $ = 32;
function aa(ta, ua, va, wa) {
var xa = o(ua), ya = [], za = [], Aa = C(va || [0, -1, 0]), Ba = d(), Ca = (Ba && Ba.MATERIAIS) || {}, Da = (Ba && Ba.PECAS) || {};
wa = wa || {}; ta = ta || {};
if (xa === "baixo") return { segs: ya, polys: za };
var Ea = typeof wa.cotasCx === "function" ? wa.cotasCx : function () { return null; }, Fa = typeof wa.cotasTubo === "function" ? wa.cotasTubo : function () { return null; };
var Ga = {}, Ha = {};
function Ia(Ka, La) { var Ma = { pts: Ka }; for (var Na in La) if (Object.prototype.hasOwnProperty.call(La, Na)) Ma[Na] = La[Na]; za.push(Ma); }
b(ta.trechos).forEach(function (Ka) { Ga[Ka.id] = Ka; });
b(ta.conexoes).forEach(function (Ka) {
var La = y(Ka), Ma = [];
b(Ka.ramos).forEach(function (zb) {
var Ab = Ga[zb]; if (!Ab || (Ca[Ab.material] || {}).secao) return;
var Bb = y(Ab.p1), Cb = y(Ab.p2), Db = B(z(Bb, La)), Eb = B(z(Cb, La));
if (Db > 1e-3 && Eb > 1e-3) { Ma.push({ u: C(z(Cb, La)), dn: +Ab.dn || 0, trecho: null, fy: Cb[1] }); Ma.push({ u: C(z(Bb, La)), dn: +Ab.dn || 0, trecho: null, fy: Bb[1] }); return; }
Ma.push({ u: C(z(Db < Eb ? Cb : Bb, La)), dn: +Ab.dn || 0, trecho: Ab.id, lado: Db < Eb ? 0 : 1, fy: (Db < Eb ? Cb : Bb)[1] });
});
if (!Ma.length) return;
var Na = { id: Ka.id, papel: "forma", sistema: Ka.sistema, simbolo: Ka.tipo, ifc: "IFCPIPEFITTING" };
var Oa = { id: Ka.id, papel: "peca", sistema: Ka.sistema, simbolo: Ka.tipo, ifc: "IFCPIPEFITTING" };
var Pa = Ma.filter(function (zb) { zb.l = B(E(Aa, zb.u)) > 1e-3 ? C(E(Aa, zb.u)) : null; return !!zb.l; });
var Qa = null, Ra = 2;
for (var Sa = 0; Sa < Pa.length; Sa++) for (var Ta = Sa + 1; Ta < Pa.length; Ta++) { var Ua = D(Pa[Sa].u, Pa[Ta].u); if (Ua < Ra) { Ra = Ua; Qa = [Pa[Sa], Pa[Ta]]; } }
var Va = Qa && Ra < -0.985 ? Qa : null, Wa = Pa.filter(function (zb) { return !Va || (zb !== Va[0] && zb !== Va[1]); });
var Xa = null;
if (Va) {
var Ya = Va[0], Za = Va[1];
Xa = Math.abs(Ya.fy - Za.fy) > 1e-4 ? (Ya.fy < Za.fy ? Ya : Za) : (Wa[0] ? (D(Ya.u, Wa[0].u) < D(Za.u, Wa[0].u) ? Ya : Za) : Za);
} else if (Pa.length === 2 && Math.abs(Pa[0].fy - Pa[1].fy) > 1e-4) Xa = Pa[0].fy < Pa[1].fy ? Pa[0] : Pa[1];
Ma.forEach(function (zb) {
var Ab = null; try { Ab = Ea(Ka.material, Ka.tipo, zb.dn); } catch (Hb) { Ab = null; }
Ab = Ab || {};
var Bb = Ab.od > 0 ? Ab.od : zb.dn * 1.3, Cb = Ab.z > 0 ? Ab.z : 0, Db = Va && Wa.indexOf(zb) >= 0;
var Eb = Db ? (Ab.zr || Cb) : (zb === Xa ? (Ab.zp || Cb) : (Ab.zb || Cb));
if (!(Eb > 0) && Ab.L > 0 && Va && !Db) Eb = Ab.L / 2;
if (!(Eb > 0)) Eb = Math.max(zb.dn * 1.2, Bb * 0.9);
zb.w = Bb / 2000; zb.L = Eb / 1000; zb.pb = Ab.pb > 0 && Ab.pb < Eb ? Ab.pb / 1000 : 0; zb.wb = zb.w;
zb.ponta = zb === Xa && Ab.ponta > 0 && Ab.ponta < Eb ? Ab.ponta / 1000 : 0;
if (zb.trecho) { var Fb = zb.trecho + ":" + zb.lado, Gb = Ha[Fb]; if (!Gb || zb.L > Gb.L) Ha[Fb] = { L: zb.L, pb: zb.ponta ? 0 : zb.pb }; }
});
Ma.forEach(function (zb) { if (!zb.l) Ia(X(La, zb.w, Aa, 24), Oa); });
if (Va) {
var _a = Va[0], $a = Va[1], ab = A(La, _a.u, _a.L), bb = A(La, $a.u, $a.L);
Ia([A(ab, _a.l, _a.w), A(ab, _a.l, -_a.w), A(bb, _a.l, -$a.w), A(bb, _a.l, $a.w)], Oa);
} else if (Pa.length === 2) {
var cb = Pa[0], db = Pa[1], eb = D(E(cb.u, db.u), Aa) > 0 ? 1 : -1;
var fb = [cb.l[0] * eb, cb.l[1] * eb, cb.l[2] * eb];
if (D(fb, db.u) < 0) fb = [-fb[0], -fb[1], -fb[2]];
var gb = D(db.l, cb.u) > 0 ? db.l : [-db.l[0], -db.l[1], -db.l[2]];
var hb = A(La, fb, cb.w), ib = A(La, gb, db.w), jb = z(ib, hb), kb = D(E(cb.u, db.u), Aa);
var lb = Math.abs(kb) > 1e-3 ? D(E(jb, db.u), Aa) / kb : 0;
if (!(Math.abs(lb) <= cb.L + db.L + cb.w + db.w)) lb = 0;
var mb = A(hb, cb.u, lb);
var nb = [], ob = [-fb[0], -fb[1], -fb[2]], pb = [-gb[0], -gb[1], -gb[2]], qb = Math.acos(Math.max(-1, Math.min(1, D(ob, pb))));
for (var rb = 0; rb <= $; rb++) {
var sb = rb / $, tb = Math.sin((1 - sb) * qb), ub = Math.sin(sb * qb), vb = Math.sin(qb) || 1;
var wb = qb > 1e-6 ? A([ob[0] * tb / vb, ob[1] * tb / vb, ob[2] * tb / vb], pb, ub / vb) : ob;
nb.push(A(La, C(wb), (cb.w + db.w) / 2));
}
var xb = A(La, cb.u, cb.L), yb = A(La, db.u, db.L);
Ia([A(xb, fb, cb.w), mb, A(yb, gb, db.w), A(yb, pb, db.w)].concat(nb.slice().reverse()).concat([A(xb, ob, cb.w)]), Oa);
} else Pa.forEach(function (zb) { Ia(W(A(La, zb.u, -zb.wb), A(La, zb.u, zb.L), zb.l, zb.w), Oa); });
if (Va) Wa.forEach(function (zb) {
if (B(E(zb.u, Va[0].u)) < 0.2) return;
var Ab = Va[0].w, Bb = B(E(zb.u, Va[0].u)) || 1, Cb = Math.abs(D(zb.u, Va[0].u));
var Db = (Ab + zb.w * Cb) / Bb, Eb = (Ab - zb.w * Cb) / Bb, Fb = 0.002;
var Gb = D(zb.l, Va[0].u) > 0 ? 1 : -1;
var Hb = Math.max(zb.L, Math.max(Db, Eb) + 2.4 * zb.w);
if (Hb > zb.L && zb.trecho) { var Ib = zb.trecho + ":" + zb.lado; Ha[Ib] = { L: Hb, pb: zb.pb }; }
zb.L = Hb;
var Jb = A(La, zb.u, zb.L);
var Kb = A(A(La, zb.u, Math.max(0, Db - Fb)), zb.l, Gb * zb.w), Lb = A(A(La, zb.u, Math.max(0, Eb - Fb)), zb.l, -Gb * zb.w);
Ia([Kb, A(Jb, zb.l, Gb * zb.w), A(Jb, zb.l, -Gb * zb.w), Lb], Oa);
});
Ma.forEach(function (zb, Ab) {
if (!zb.l || xa !== "alto") return;
var Bb = function (Fb, Gb) { V(Fb, Gb, Ma, La, Ab).forEach(function (Hb) { H(ya, Hb[0], Hb[1], Na); }); };
if (zb.ponta) { var Cb = A(La, zb.u, zb.L - zb.ponta); Bb(A(Cb, zb.l, zb.w), A(Cb, zb.l, -zb.w)); return; }
if (zb.pb > 0 && zb.L - zb.pb > zb.w * 0.5) { var Db = A(La, zb.u, zb.L - zb.pb); Bb(A(Db, zb.l, zb.w), A(Db, zb.l, -zb.w)); }
var Eb = A(La, zb.u, zb.L - Math.min(0.006, zb.pb * 0.25 || 0.004)); Bb(A(Eb, zb.l, zb.w * 0.92), A(Eb, zb.l, -zb.w * 0.92));
});
});
var Ja = [];
b(ta.trechos).forEach(function (Ka) {
if ((Ca[Ka.material] || {}).secao) return;
var La = null; try { La = Fa(Ka.material, Ka.dn); } catch (_a) { La = null; }
var Ma = (La && La.de > 0 ? La.de : (+Ka.dn || 20)) / 2000, Na = y(Ka.p1), Oa = y(Ka.p2), Pa = z(Oa, Na), Qa = B(Pa); if (!(Qa > 1e-6)) return;
var Ra = C(Pa), Sa = E(Aa, Ra), Ta = { id: Ka.id, papel: "tubo", sistema: Ka.sistema, ifc: "IFCPIPESEGMENT" };
if (B(Sa) < 1e-3) {
var Ua = D(Na, Aa) < D(Oa, Aa) ? Na : Oa, Va = Math.abs(Aa[1]) > 0.99 ? [1, 0, 0] : C(E([0, 1, 0], Aa)), Wa = E(Aa, Va), Xa = { id: Ka.id, papel: "forma", sistema: Ka.sistema, simbolo: "prumada", ifc: "IFCPIPESEGMENT" };
Ta.papel = "prumada"; Ja.push({ pts: X(Ua, Ma, Aa, 24), base: Ta });
if (xa === "alto") { H(ya, A(Ua, Va, -1.45 * Ma), A(Ua, Va, 1.45 * Ma), Xa); H(ya, A(Ua, Wa, -1.45 * Ma), A(Ua, Wa, 1.45 * Ma), Xa); }
return;
}
Sa = C(Sa);
var Va = Ha[Ka.id + ":0"], Wa = Ha[Ka.id + ":1"], Ya = Va ? Math.max(0, Va.L - Va.pb) : 0, Za = Wa ? Math.max(0, Wa.L - Wa.pb) : 0;
if (Ya + Za >= Qa - 1e-4) return;
Ia(W(A(Na, Ra, Ya), A(Oa, Ra, -Za), Sa, Ma), Ta);
[[0.62, "tuboM"], [0.28, "tuboN"]].forEach(function (_a) { var $a = {}; for (var ab in Ta) if (Object.prototype.hasOwnProperty.call(Ta, ab)) $a[ab] = Ta[ab]; $a.papel = _a[1]; $a.semContorno = true; Ia(W(A(Na, Ra, Ya), A(Oa, Ra, -Za), Sa, Ma * _a[0]), $a); });
});
Ja.forEach(function (Ka) { Ia(Ka.pts, Ka.base); });
b(ta.pecas).forEach(function (Ka) {
var La = Da[Ka.peca] || {};
if (/^caixa_4x/.test(Ka.peca) && La.forma === "caixa") {
var Ma = y(Ka), Na = (La.w || 0.1) / 2, Oa = (La.d || 0.05) / 2, Pa = Math.cos(Ka.rotY || 0), Qa = Math.sin(Ka.rotY || 0);
var Ra = function (lb, mb) { return [Ma[0] + lb * Pa + mb * Qa, Ma[1], Ma[2] - lb * Qa + mb * Pa]; };
Ia([Ra(-Na, -Oa), Ra(Na, -Oa), Ra(Na, Oa), Ra(-Na, Oa)], { id: Ka.id, papel: "caixa", sistema: Ka.sistema, simbolo: Ka.peca, ifc: La.ifc || "IFCJUNCTIONBOX" });
var Sa = { id: Ka.id, papel: "grade", sistema: Ka.sistema, ifc: La.ifc || "IFCJUNCTIONBOX" }, Ta = Na * 0.76, Ua = Oa * 0.6;
[[-Na, Oa, -Na, -Oa], [-Na, -Oa, Na, -Oa], [Na, -Oa, Na, Oa], [-Ta, Oa, -Ta, -Ua], [-Ta, -Ua, Ta, -Ua], [Ta, -Ua, Ta, Oa]].forEach(function (lb) { H(ya, Ra(lb[0], lb[1]), Ra(lb[2], lb[3]), Sa); });
return;
}
if (!Z(Ka.peca)) return;
var Va = y(Ka), Wa, Xa;
if (La.forma === "caixa") { Wa = (La.w || 0.1) / 2; Xa = (La.d || 0.1) / 2; } else { Wa = Xa = La.r || 0.05; }
var Ya = Math.cos(Ka.rotY || 0), Za = Math.sin(Ka.rotY || 0);
var _a = function (lb, mb) { return [Va[0] + lb * Ya + mb * Za, Va[1], Va[2] - lb * Za + mb * Ya]; };
var $a = { id: Ka.id, papel: "caixa", sistema: Ka.sistema, simbolo: Ka.peca, ifc: La.ifc || "IFCFLOWTERMINAL", rotulo: _(Ka) };
var ab = 0.72, bb = { id: Ka.id, papel: "grade", sistema: Ka.sistema, ifc: $a.ifc };
if (La.forma !== "caixa" && !/^caixa_sifonada/.test(Ka.peca)) {
Ia(X(Va, Wa, [0, 1, 0], 28), $a);
var cb = X(Va, Wa * ab, [0, 1, 0], 24); for (var db = 0; db < cb.length; db++) H(ya, cb[db], cb[(db + 1) % cb.length], bb);
for (var eb = 1; eb < 5; eb++) { var fb = -ab + 2 * ab * eb / 5, gb = Math.sqrt(Math.max(0, ab * ab - fb * fb)); H(ya, _a(Wa * fb, -Xa * gb), _a(Wa * fb, Xa * gb), bb); }
return;
}
Ia([_a(-Wa, -Xa), _a(Wa, -Xa), _a(Wa, Xa), _a(-Wa, Xa)], $a);
var hb = [_a(-Wa * ab, -Xa * ab), _a(Wa * ab, -Xa * ab), _a(Wa * ab, Xa * ab), _a(-Wa * ab, Xa * ab)];
for (var ib = 0; ib < 4; ib++) H(ya, hb[ib], hb[(ib + 1) % 4], bb);
for (var jb = 1; jb < 5; jb++) { var kb = -ab + 2 * ab * jb / 5; H(ya, _a(Wa * kb, -Xa * ab), _a(Wa * kb, Xa * ab), bb); H(ya, _a(-Wa * ab, Xa * kb), _a(Wa * ab, Xa * kb), bb); }
});
ya.forEach(function (Ka) { Ka.k = x(Ka).k; });
za.forEach(function (Ka) { var La = da(Ka); Ka.k = La.k; Ka.preenchCor = La.preenchCor; });
return { segs: ya, polys: za, nivel: xa };
}
function ba(ta, ua) {
var va = String(ta || "#808080").replace("#", ""); if (va.length === 3) va = va.replace(/(.)/g, "$1$1");
return "#" + [0, 2, 4].map(function (wa) { var xa = Math.min(255, Math.round(parseInt(va.substr(wa, 2), 16) * ua + (ua > 1 ? 10 * (ua - 1) : 0))); return ("0" + xa.toString(16)).slice(-2); }).join("");
}
var ca = "#ececec";
function da(ta) {
var ua = w(ta.sistema).cor;
if (ta.papel === "tubo") return { k: "p1tubo:" + ta.sistema, preenchCor: ua };
if (ta.papel === "tuboM") return { k: "p1tuboM:" + ta.sistema, preenchCor: ba(ua, 1.3) };
if (ta.papel === "tuboN") return { k: "p1tuboN:" + ta.sistema, preenchCor: ba(ua, 1.55) };
if (ta.papel === "prumada") return { k: "p3prum:" + ta.sistema, preenchCor: ba(ua, 1.3) };
return { k: "p2peca", preenchCor: ca };
}
function ea(ta, ua, va, wa) {
var xa = [-ua[1], ua[0]];
return [[ta[0] - ua[0] * va - xa[0] * wa, ta[1] - ua[1] * va - xa[1] * wa], [ta[0] + ua[0] * va - xa[0] * wa, ta[1] + ua[1] * va - xa[1] * wa],
[ta[0] + ua[0] * va + xa[0] * wa, ta[1] + ua[1] * va + xa[1] * wa], [ta[0] - ua[0] * va + xa[0] * wa, ta[1] - ua[1] * va + xa[1] * wa]];
}
function fa(ta, ua) {
var va = [ta, ua];
for (var wa = 0; wa < 2; wa++) {
var xa = va[wa];
for (var ya = 0; ya < 4; ya++) {
var za = xa[ya], Aa = xa[(ya + 1) % 4], Ba = -(Aa[1] - za[1]), Ca = Aa[0] - za[0];
var Da = Infinity, Ea = -Infinity, Fa = Infinity, Ga = -Infinity, Ha, Ia;
for (Ha = 0; Ha < 4; Ha++) { Ia = ta[Ha][0] * Ba + ta[Ha][1] * Ca; if (Ia < Da) Da = Ia; if (Ia > Ea) Ea = Ia; }
for (Ha = 0; Ha < 4; Ha++) { Ia = ua[Ha][0] * Ba + ua[Ha][1] * Ca; if (Ia < Fa) Fa = Ia; if (Ia > Ga) Ga = Ia; }
if (Ea < Fa || Ga < Da) return true;
}
}
return false;
}
function ga(ta, ua, va, wa, xa) {
var ya = [-va[1], va[0]];
function za(Ka, La) { var Ma = Ka - ua[0], Na = La - ua[1]; return [Ma * va[0] + Na * va[1], Ma * ya[0] + Na * ya[1]]; }
var Aa = za(ta[0], ta[1]), Ba = za(ta[2], ta[3]), Ca = 0, Da = 1, Ea = [Ba[0] - Aa[0], Ba[1] - Aa[1]];
var Fa = [[-Ea[0], Aa[0] + wa], [Ea[0], wa - Aa[0]], [-Ea[1], Aa[1] + xa], [Ea[1], xa - Aa[1]]];
for (var Ga = 0; Ga < 4; Ga++) {
var Ha = Fa[Ga][0], Ia = Fa[Ga][1];
if (Math.abs(Ha) < 1e-12) { if (Ia < 0) return false; continue; }
var Ja = Ia / Ha;
if (Ha < 0) { if (Ja > Da) return false; if (Ja > Ca) Ca = Ja; } else { if (Ja < Ca) return false; if (Ja < Da) Da = Ja; }
}
return Ca <= Da;
}
var ha = 200;
var ia = 33554432;
function ja(ta, ua) { return (ta < ia && ta > -ia && ua < ia && ua > -ia) ? ta * 67108864 + ua : ta + "," + ua; }
function ka(ta, ua) {
var va = new Map(), wa = [], xa = [], ya = new Array(ta.length), za = 0, Aa = 4 * ta.length + 100000;
for (var Ba = 0; Ba < ta.length; Ba++) {
var Ca = ta[Ba].seg;
var Da = Math.min(Ca[0], Ca[2]), Ea = Math.max(Ca[0], Ca[2]), Fa = Math.min(Ca[1], Ca[3]), Ga = Math.max(Ca[1], Ca[3]);
var Ha = isFinite(Da) && isFinite(Ea) && isFinite(Fa) && isFinite(Ga);
ya[Ba] = [Da, Ea, Fa, Ga, Ha];
if (!(isFinite(Da) && isFinite(Ea) && isFinite(Fa) && isFinite(Ga))) { wa.push(Ba); continue; }
var Ia = Math.floor(Da / ua), Ja = Math.floor(Ea / ua), Ka = Math.floor(Fa / ua), La = Math.floor(Ga / ua);
if (!(Math.abs(Ia) < 4503599627370496 && Math.abs(Ja) < 4503599627370496 && Math.abs(Ka) < 4503599627370496 && Math.abs(La) < 4503599627370496)) { wa.push(Ba); continue; }
if ((Ja - Ia + 1) * (La - Ka + 1) > 64) {
var Ma = (Ja - Ia + 1) + (La - Ka + 1);
if (Ma > 4096 || za + Ma > Aa) { wa.push(Ba); continue; }
za += Ma;
xa.push(Ba);
var Na = Ca[2] - Ca[0], Oa = Ca[3] - Ca[1], Pa = Math.abs(Oa) > 1e4 * Math.abs(Na);
var Qa = ua * 0.01 + (Pa ? 0 : Math.abs(Oa / Na)) * 8 * Number.EPSILON * Math.max(Math.abs(Da), Math.abs(Ea), 1) + 8 * Number.EPSILON * Math.max(Math.abs(Fa), Math.abs(Ga), 1);
for (var Ra = Ia; Ra <= Ja; Ra++) {
var Sa = Fa, Ta = Ga;
if (!Pa) {
var Ua = Math.max(Da, Ra * ua), Va = Math.min(Ea, (Ra + 1) * ua);
var Wa = Ca[1] + (Ua - Ca[0]) * Oa / Na, Xa = Ca[1] + (Va - Ca[0]) * Oa / Na;
Sa = Math.max(Fa, Math.min(Wa, Xa) - Qa); Ta = Math.min(Ga, Math.max(Wa, Xa) + Qa);
}
var Ya = Math.max(Ka, Math.floor(Sa / ua)), Za = Math.min(La, Math.floor(Ta / ua));
for (var _a = Ya; _a <= Za; _a++) { var $a = ja(Ra, _a), ab = va.get($a); if (ab) ab.push(Ba); else va.set($a, [Ba]); }
}
continue;
}
for (var bb = Ia; bb <= Ja; bb++) for (var cb = Ka; cb <= La; cb++) { var db = ja(bb, cb), eb = va.get(db); if (eb) eb.push(Ba); else va.set(db, [Ba]); }
}
return { cel: va, sempre: wa, longos: xa, bb: ya, passo: ua, marca: new Float64Array(ta.length), vez: 0 };
}
function la(ta, ua, va, wa, xa) {
var ya = ta.passo, za = Math.floor((va - xa) / ya), Aa = Math.floor((va + xa) / ya), Ba = Math.floor((wa - xa) / ya), Ca = Math.floor((wa + xa) / ya), Da = [], Ea, Fa;
var Ga = !(isFinite(za) && isFinite(Aa) && isFinite(Ba) && isFinite(Ca)) || (Aa - za + 1) * (Ca - Ba + 1) > 4096;
if (Ga) { for (Ea = 0; Ea < ua.length; Ea++) Da.push(Ea); }
else {
var Ha = ++ta.vez;
for (Fa = 0; Fa < ta.sempre.length; Fa++) { Ea = ta.sempre[Fa]; if (ta.marca[Ea] !== Ha) { ta.marca[Ea] = Ha; Da.push(Ea); } }
for (Fa = 0; Fa < ta.longos.length; Fa++) { Ea = ta.longos[Fa]; if (ta.marca[Ea] !== Ha) { ta.marca[Ea] = Ha; Da.push(Ea); } }
for (var Ia = za; Ia <= Aa; Ia++) for (var Ja = Ba; Ja <= Ca; Ja++) {
var Ka = ta.cel.get(ja(Ia, Ja)); if (!Ka) continue;
for (Fa = 0; Fa < Ka.length; Fa++) { Ea = Ka[Fa]; if (ta.marca[Ea] !== Ha) { ta.marca[Ea] = Ha; Da.push(Ea); } }
}
Da.sort(function (Pa, Qa) { return Pa - Qa; });
}
var La = [], Ma = [];
for (var Na = 0; Na < Da.length; Na++) {
var Oa = ta.bb[Da[Na]];
if (!(Oa[1] < va - xa || Oa[0] > va + xa || Oa[3] < wa - xa || Oa[2] > wa + xa)) { La.push(ua[Da[Na]]); Ma.push(Oa); }
}
return { l: La, bb: Ma };
}
function ma(ta, ua, va, wa, xa, ya, za, Aa, Ba, Ca) {
var Da = Math.min(va[0][0], va[1][0], va[2][0], va[3][0]) - 1e-6, Ea = Math.max(va[0][0], va[1][0], va[2][0], va[3][0]) + 1e-6;
var Fa = Math.min(va[0][1], va[1][1], va[2][1], va[3][1]) - 1e-6, Ga = Math.max(va[0][1], va[1][1], va[2][1], va[3][1]) + 1e-6;
var Ha = 0, Ia = 0, Ja = ++ta.vez, Ka = ta.passo, La, Ma;
function Na(Va) {
if (ta.marca[Va] === Ja) return; ta.marca[Va] = Ja;
var Wa = ta.bb[Va];
if (Wa[1] < Aa - Ca || Wa[0] > Aa + Ca || Wa[3] < Ba - Ca || Wa[2] > Ba + Ca) return;
if (Wa[4] && (Wa[1] < Da || Wa[0] > Ea || Wa[3] < Fa || Wa[2] > Ga)) return;
var Xa = ua[Va]; if (ga(Xa.seg, wa, xa, ya, za)) { if ((Xa.peso || 1) >= 10) Ha++; else Ia++; }
}
var Oa = Math.floor(Da / Ka), Pa = Math.floor(Ea / Ka), Qa = Math.floor(Fa / Ka), Ra = Math.floor(Ga / Ka);
if (!(isFinite(Oa) && isFinite(Pa) && isFinite(Qa) && isFinite(Ra)) || (Pa - Oa + 1) * (Ra - Qa + 1) > 4096) { for (La = 0; La < ua.length; La++) Na(La); return [Ha, Ia]; }
for (Ma = 0; Ma < ta.sempre.length; Ma++) Na(ta.sempre[Ma]);
for (var Sa = Oa; Sa <= Pa; Sa++) for (var Ta = Qa; Ta <= Ra; Ta++) {
var Ua = ta.cel.get(ja(Sa, Ta)); if (!Ua) continue;
for (Ma = 0; Ma < Ua.length; Ma++) Na(Ua[Ma]);
}
return [Ha, Ia];
}
function na(ta, ua, va, wa) {
var xa = [], ya, za = Infinity, Aa = -Infinity, Ba = Infinity, Ca = -Infinity, Da = Math.max(4 * va, 1e-3), Ea = 0;
for (ya = 0; ya < ua.length; ya++) {
var Fa = ua[ya], Ga = Fa.seg || [Fa.x, Fa.y, Fa.x, Fa.y], Ha = String(Fa.t).length * va * wa / 2 + va * 0.15, Ia = va * 0.62, Ja = +Fa.raio || 0;
var Ka = 2 * (Ha + Ia + Math.abs(Ja)) + 7 * va + 1e-4 + Da;
if (!(isFinite(Ga[0]) && isFinite(Ga[1]) && isFinite(Ga[2]) && isFinite(Ga[3]) && isFinite(Ka) && isFinite(+Fa.rot || 0))) return ta;
var La = Math.sqrt((Ga[2] - Ga[0]) * (Ga[2] - Ga[0]) + (Ga[3] - Ga[1]) * (Ga[3] - Ga[1])), Ma = Math.max(1, Math.ceil(La / Da)), Na = Math.floor(2 * Ka / Da) + 2;
if (Ma > 100000) return ta;
Ea += (Ma + 1) * Na * Na;
xa.push([Ga, Ka, Ma]);
za = Math.min(za, Ga[0] - Ka, Ga[2] - Ka); Aa = Math.max(Aa, Ga[0] + Ka, Ga[2] + Ka); Ba = Math.min(Ba, Ga[1] - Ka, Ga[3] - Ka); Ca = Math.max(Ca, Ga[1] + Ka, Ga[3] + Ka);
}
if (!xa.length) return ta;
if (Ea > 40 * ta.length) return ta;
var Oa = Math.floor(za / Da), Pa = Math.floor(Ba / Da), Qa = Math.floor(Aa / Da) - Oa + 1, Ra = Math.floor(Ca / Da) - Pa + 1;
if (!(Qa > 0 && Ra > 0) || Qa * Ra > 4000000) return ta;
var Sa = new Uint8Array(Qa * Ra), Ta, Ua, Va, Wa, Xa, Ya;
for (ya = 0; ya < xa.length; ya++) {
var Za = xa[ya][0], _a = xa[ya][1], $a = xa[ya][2];
for (var ab = 0; ab <= $a; ab++) {
var bb = Za[0] + (Za[2] - Za[0]) * ab / $a, cb = Za[1] + (Za[3] - Za[1]) * ab / $a;
Ta = Math.floor((bb - _a) / Da) - Oa; Ua = Math.floor((bb + _a) / Da) - Oa; Va = Math.floor((cb - _a) / Da) - Pa; Wa = Math.floor((cb + _a) / Da) - Pa;
for (Xa = Ta; Xa <= Ua; Xa++) for (Ya = Va; Ya <= Wa; Ya++) Sa[Xa * Ra + Ya] = 1;
}
}
var db = [];
for (ya = 0; ya < ta.length; ya++) {
var eb = ta[ya], fb = eb && eb.seg;
if (!fb) { db.push(eb); continue; }
var gb = Math.min(fb[0], fb[2]), hb = Math.max(fb[0], fb[2]), ib = Math.min(fb[1], fb[3]), jb = Math.max(fb[1], fb[3]);
if (!(isFinite(gb) && isFinite(hb) && isFinite(ib) && isFinite(jb))) { db.push(eb); continue; }
if (hb < za || gb > Aa || jb < Ba || ib > Ca) continue;
Ta = Math.max(Math.floor(gb / Da) - Oa, 0); Ua = Math.min(Math.floor(hb / Da) - Oa, Qa - 1);
Va = Math.max(Math.floor(ib / Da) - Pa, 0); Wa = Math.min(Math.floor(jb / Da) - Pa, Ra - 1);
if ((Ua - Ta + 1) * (Wa - Va + 1) > 1024) { db.push(eb); continue; }
var kb = false;
for (Xa = Ta; Xa <= Ua && !kb; Xa++) for (Ya = Va; Ya <= Wa; Ya++) if (Sa[Xa * Ra + Ya]) { kb = true; break; }
if (kb) db.push(eb);
}
return db;
}
function oa(ta, ua, va) {
va = va || {};
var wa = va.h > 0 ? va.h : 0.1, xa = va.larg > 0 ? va.larg : 0.58, ya = [], za = [];
var Aa = b(ua), Ba = null, Ca = va.semGrade !== true && Aa.length > ha;
if (Ca && va.semFiltroPerto !== true) { var Da = Aa.length; Aa = na(Aa, b(ta), wa, xa); if (va.estat) { va.estat.obst = Da; va.estat.perto = Aa.length; } }
var Ea = Ca ? { cel: new Map(), sempre: [], bb: [], passo: Math.max(6 * wa, 1e-3), marca: [], vez: 0 } : null;
function Fa(Ja) {
var Ka = Math.min(Ja[0][0], Ja[1][0], Ja[2][0], Ja[3][0]), La = Math.max(Ja[0][0], Ja[1][0], Ja[2][0], Ja[3][0]);
var Ma = Math.min(Ja[0][1], Ja[1][1], Ja[2][1], Ja[3][1]), Na = Math.max(Ja[0][1], Ja[1][1], Ja[2][1], Ja[3][1]);
return [Ka - 1e-6, La + 1e-6, Ma - 1e-6, Na + 1e-6, isFinite(Ka) && isFinite(La) && isFinite(Ma) && isFinite(Na)];
}
function Ga(Ja) {
var Ka = ya.length; ya.push(Ja);
if (!Ea) return;
var La = Fa(Ja); Ea.bb[Ka] = La;
if (!La[4]) { Ea.sempre.push(Ka); return; }
var Ma = Ea.passo, Na = Math.floor(La[0] / Ma), Oa = Math.floor(La[1] / Ma), Pa = Math.floor(La[2] / Ma), Qa = Math.floor(La[3] / Ma);
if ((Oa - Na + 1) * (Qa - Pa + 1) > 256) { Ea.sempre.push(Ka); return; }
for (var Ra = Na; Ra <= Oa; Ra++) for (var Sa = Pa; Sa <= Qa; Sa++) { var Ta = ja(Ra, Sa), Ua = Ea.cel.get(Ta); if (Ua) Ua.push(Ka); else Ea.cel.set(Ta, [Ka]); }
}
function Ha(Ja) {
var Ka;
if (!Ea) { for (Ka = 0; Ka < ya.length; Ka++) if (!fa(Ja, ya[Ka])) return false; return true; }
var La = Fa(Ja);
if (!La[4]) { for (Ka = 0; Ka < ya.length; Ka++) if (!fa(Ja, ya[Ka])) return false; return true; }
var Ma = Ea.passo, Na = Math.floor(La[0] / Ma), Oa = Math.floor(La[1] / Ma), Pa = Math.floor(La[2] / Ma), Qa = Math.floor(La[3] / Ma), Ra = ++Ea.vez;
var Sa = function (Wa) {
if (Ea.marca[Wa] === Ra) return true; Ea.marca[Wa] = Ra;
var Xa = Ea.bb[Wa]; if (Xa[4] && (Xa[1] < La[0] || Xa[0] > La[1] || Xa[3] < La[2] || Xa[2] > La[3])) return true;
return fa(Ja, ya[Wa]);
};
for (Ka = 0; Ka < Ea.sempre.length; Ka++) if (!Sa(Ea.sempre[Ka])) return false;
for (var Ta = Na; Ta <= Oa; Ta++) for (var Ua = Pa; Ua <= Qa; Ua++) {
var Va = Ea.cel.get(ja(Ta, Ua)); if (!Va) continue;
for (Ka = 0; Ka < Va.length; Ka++) if (!Sa(Va[Ka])) return false;
}
return true;
}
var Ia = b(ta).map(function (Ja, Ka) {
var La = Ja.seg, Ma = La ? Math.sqrt((La[2] - La[0]) * (La[2] - La[0]) + (La[3] - La[1]) * (La[3] - La[1])) : 0;
return { r: Ja, i: Ka, L: Ma };
});
Ia.sort(function (Ja, Ka) { return Ka.L - Ja.L; });
Ia.forEach(function (Ja) {
var Ka = Ja.r, La = (+Ka.rot || 0) * Math.PI / 180, Ma = [Math.cos(La), Math.sin(La)], Na = [-Ma[1], Ma[0]];
var Oa = String(Ka.t).length * wa * xa / 2 + wa * 0.15, Pa = wa * 0.62;
var Qa = Ka.seg || [Ka.x, Ka.y, Ka.x, Ka.y], Ra = [Qa[0], Qa[1]], Sa = [Qa[2], Qa[3]];
var Ta = Math.max(Ja.L, 0) / 2 + 6 * wa + Oa, Ua = (Ra[0] + Sa[0]) / 2, Va = (Ra[1] + Sa[1]) / 2;
var Wa, Xa = null, Ya = false;
if (Ca) {
if (!Ba) Ba = ka(Aa, Math.max(6 * wa, 1e-3));
if (va.semPorCandidato) { var Za = la(Ba, Aa, Ua, Va, Ta); Wa = Za.l; Xa = Za.bb; } else Ya = true;
} else Wa = Aa.filter(function (Ib) {
var Jb = Ib.seg; return !(Math.max(Jb[0], Jb[2]) < Ua - Ta || Math.min(Jb[0], Jb[2]) > Ua + Ta || Math.max(Jb[1], Jb[3]) < Va - Ta || Math.min(Jb[1], Jb[3]) > Va + Ta);
});
var _a = null, $a = Ja.L > 4 * Oa ? [0.5, 0.35, 0.65, 0.2, 0.8] : [0.5];
var ab = Ka.peca ? [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]] : null, bb = +Ka.raio || 0;
for (var cb = 0; cb < 8; cb++) {
var db = Pa + wa * (0.25 + 0.9 * cb);
var eb = [];
if (ab) ab.forEach(function (Ib) { var Jb = Math.sqrt(Ib[0] * Ib[0] + Ib[1] * Ib[1]); eb.push([Ra[0] + Ib[0] / Jb * (Math.abs(Ib[0]) / Jb * (Oa + bb) + Math.abs(Ib[1]) / Jb * (Pa + bb) + wa * (0.25 + 0.9 * cb)), Ra[1] + Ib[1] / Jb * (Math.abs(Ib[0]) / Jb * (Oa + bb) + Math.abs(Ib[1]) / Jb * (Pa + bb) + wa * (0.25 + 0.9 * cb)), 0.5, 1]); });
else for (var fb = 0; fb < $a.length; fb++) for (var gb = -1; gb <= 1; gb += 2) eb.push([Ra[0] + (Sa[0] - Ra[0]) * $a[fb] + Na[0] * gb * db, Ra[1] + (Sa[1] - Ra[1]) * $a[fb] + Na[1] * gb * db, $a[fb], gb]);
for (var hb = 0; hb < eb.length; hb++) {
var ib = [eb[hb][0], eb[hb][1]], jb = 0, kb = eb[hb][3]; $a = $a.length ? $a : [0.5]; var lb = eb[hb][2];
var mb = ea(ib, Ma, Oa, Pa), nb = true;
if (Ea) nb = Ha(mb);
else for (var ob = 0; ob < ya.length && nb; ob++) if (!fa(mb, ya[ob])) nb = false;
if (!nb) continue;
var pb = 0, qb = 0;
if (Ya) {
var rb = ma(Ba, Aa, mb, ib, Ma, Oa, Pa, Ua, Va, Ta); qb = rb[0]; pb = rb[1];
} else if (Xa) {
var sb = Math.min(mb[0][0], mb[1][0], mb[2][0], mb[3][0]) - 1e-6, tb = Math.max(mb[0][0], mb[1][0], mb[2][0], mb[3][0]) + 1e-6;
var ub = Math.min(mb[0][1], mb[1][1], mb[2][1], mb[3][1]) - 1e-6, vb = Math.max(mb[0][1], mb[1][1], mb[2][1], mb[3][1]) + 1e-6;
for (var wb = 0; wb < Wa.length; wb++) {
var xb = Xa[wb];
if (xb[4] && (xb[1] < sb || xb[0] > tb || xb[3] < ub || xb[2] > vb)) continue;
var yb = Wa[wb]; if (ga(yb.seg, ib, Ma, Oa, Pa)) { if ((yb.peso || 1) >= 10) qb++; else pb++; }
}
} else Wa.forEach(function (Ib) { if (ga(Ib.seg, ib, Ma, Oa, Pa)) { if ((Ib.peso || 1) >= 10) qb++; else pb++; } });
var zb = qb * 1000 + Math.min(pb, 30) * 12 + cb * 40 + Math.abs(lb - 0.5) * 2 + (kb > 0 ? 0.1 : 0) + hb * 0.01;
pb = qb * 10 + pb;
if (!_a || zb < _a.custo) _a = { custo: zb, c: ib, bx: mb, cr: pb };
}
if (_a && _a.cr === 0) break;
if (_a && _a.cr < 10 && cb >= 3) break;
}
var Ab = {}; for (var Bb in Ka) if (Object.prototype.hasOwnProperty.call(Ka, Bb)) Ab[Bb] = Ka[Bb];
if (!_a) { Ab.semLugar = true; za[Ja.i] = Ab; return; }
Ga(_a.bx);
Ab.x = _a.c[0]; Ab.y = _a.c[1]; Ab.cruza = _a.cr; Ab.caixa = _a.bx;
var Cb = (Ra[0] + Sa[0]) / 2, Db = (Ra[1] + Sa[1]) / 2, Eb = _a.c[0] - Cb, Fb = _a.c[1] - Db, Gb = Math.sqrt(Eb * Eb + Fb * Fb);
var Wa = Ka.peca ? (Oa + bb + wa * 1.3) : (Pa + wa * 1.3);
if (Gb > Wa && Gb > 1e-9) { var Hb = Math.min(Gb * 0.92, Math.abs(Eb / Gb) * Oa + Math.abs(Fb / Gb) * Pa); Ab.chamada = [Cb + Eb / Gb * (Ka.peca ? bb : 0), Db + Fb / Gb * (Ka.peca ? bb : 0), _a.c[0] - Eb / Gb * Hb, _a.c[1] - Fb / Gb * Hb]; }
za[Ja.i] = Ab;
});
return za;
}
var pa = { "ra-clim-condensadora": "condensadora", "ra-clim-condensadora-multi": "condensadora" };
function qa(ta, ua, va, wa) {
var xa = ua;
if (!xa || !(isFinite(xa.x0) && isFinite(xa.x1) && isFinite(xa.y0) && isFinite(xa.y1) && isFinite(xa.z0) && isFinite(xa.z1))) return null;
if (!Object.prototype.hasOwnProperty.call(pa, ta)) {
var ya = a.EleSimbolos;
if (!ya && typeof require === "function") { try { ya = require("./elesimbolos.js"); } catch (Ba) { ya = null; } }
return ya ? ya.familia(ta, xa, va, wa) : null;
}
var za = [];
function Aa(Ba, Ca, Da, Ea) { za.push(Ba, Ca, Da, Ea); }
if (!(xa.x1 - xa.x0 > 1e-4 && xa.z1 - xa.z0 > 1e-4)) return null;
Aa(xa.x0, xa.z0, xa.x1, xa.z0); Aa(xa.x1, xa.z0, xa.x1, xa.z1); Aa(xa.x1, xa.z1, xa.x0, xa.z1); Aa(xa.x0, xa.z1, xa.x0, xa.z0);
Aa(xa.x0, xa.z0, xa.x1, xa.z1); Aa(xa.x0, xa.z1, xa.x1, xa.z0);
return za;
}
function ra(ta, ua) {
var va = Math.cos(ua.rotY || 0), wa = Math.sin(ua.rotY || 0), xa = [];
for (var ya = 0; ya + 3 < ta.length; ya += 4) xa.push(ua.x + ta[ya] * va + ta[ya + 1] * wa, ua.z - ta[ya] * wa + ta[ya + 1] * va, ua.x + ta[ya + 2] * va + ta[ya + 3] * wa, ua.z - ta[ya + 2] * wa + ta[ya + 3] * va);
return xa;
}
var sa = {
NIVEIS: e, ORDEM: f, DICAS: g, PADRAO_VISTA: h, ESTILO_SIS: i, PENA_SIMBOLO: j, PENA_CONTORNO: k,
SIMBOLO_MM: l, ESCALA_PADRAO: m,
norm: o, padraoVista: p, daVista: q, representacao: t, classeDaCategoria: v,
simboloConexao: r, simboloAcessorio: s, estiloSistema: w, estiloSeg: x,
unifilar: O, contornoFamilia: P, ladoQueFalta: Q, malhaLinhas: R, raioPena: S, recortar: T, tamanho: J,
formas: aa, estiloPoly: da, brilho: ba, COR_CONEXAO: ca, siglaPeca: Z, rotuloPeca: _, rotular: oa, simboloFamilia: qa, simboloNoMundo: ra, _sepEixo: fa, _segCruzaCaixa: ga, caixaRot: ea
};
a.BimInstNivel = sa;
if (typeof module !== "undefined" && module.exports) module.exports = sa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
