/*RA:b46777fe193aaa4f4cb3071898301178:98f3b555fff6267e7ce92e3fab9738d9*/
(function (a) {
"use strict";
function b(sa) { return Array.isArray(sa) ? sa : []; }
function c(sa, ta) {
if (a[sa]) return a[sa];
if (typeof require === "function") { try { return require(ta); } catch (ua) { } }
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
function o(sa, ta) { return e[sa] ? sa : (e[ta] ? ta : "medio"); }
function p(sa) { return h[sa] || "medio"; }
function q(sa, ta, ua) {
var va = p(ua || (sa && sa.tipo));
if (ta && ta.campos && ta.campos.nivelDetalhe && ta.valores && e[ta.valores.nivelDetalhe]) return ta.valores.nivelDetalhe;
if (sa && e[sa.nivelDetalhe]) return sa.nivelDetalhe;
return va;
}
function r(sa) {
var ta = String(sa || "").toLowerCase();
if (/reduc|bucha/.test(ta) && !/^te/.test(ta)) return "reducao";
if (/^te|juncao|cruzeta|derivac/.test(ta)) return "ramal";
if (/luva|uniao|emenda/.test(ta)) return "nenhum";
if (/tampao|cap$|plug/.test(ta)) return "tampao";
return "vertice";
}
function s(sa) {
var ta = String(sa || "");
return ta === "registro_gaveta" || ta === "registro_esfera" || ta === "registro_pressao" || ta === "valvula_retencao" ? ta : "valvula";
}
function t(sa, ta) {
var ua = o(ta), va = sa && sa.classe;
if (va === "tubo") return ua === "alto" ? { modo: "solido", lod: "perto" } : { modo: "linha" };
if (va === "duto") return ua === "baixo" ? { modo: "linha" } : { modo: "solido", lod: ua === "alto" ? "perto" : "longe" };
if (va === "conexao") return ua === "baixo" ? { modo: "simbolo", simbolo: r(sa.tipo) } : { modo: "solido", lod: ua === "alto" ? "perto" : "longe" };
if (va === "acessorio") return ua === "baixo" ? { modo: "simbolo", simbolo: s(sa.tipo) } : { modo: "solido", lod: ua === "alto" ? "perto" : "longe" };
if (va === "peca") return ua === "baixo" ? { modo: "contorno" } : { modo: "solido", lod: ua === "alto" ? "perto" : "longe" };
if (va === "aparelho" || va === "equipamento") return ua === "baixo" ? { modo: "contorno", louca: va === "aparelho" } : { modo: "solido", famLod: ua === "alto" ? null : 1 };
return { modo: "solido", lod: "perto" };
}
var u = { loucas: "aparelho", equipamento: "equipamento", acessorio_tubo: "acessorio", conexao_tubo: "conexao", conexao_duto: "conexao",
conexao_eletroduto: "conexao", dispositivo_eletrico: "equipamento", luminaria: "equipamento", equipamento_eletrico: "equipamento",
andaime: "andaime" };
function v(sa) { return u[sa] || null; }
function w(sa) {
var ta = i[sa], ua = d(), va = ua && ua.SISTEMAS ? ua.SISTEMAS[sa] : null;
if (ta) return { cor: ta.cor, mm: ta.mm, pena: ta.pena, padrao: ta.padrao, contorno: ta.contorno || null };
return { cor: va && va.cor ? va.cor : "#404040", mm: 0.25, pena: 2, padrao: "continua", contorno: null };
}
function x(sa) {
if (sa.papel === "contorno") return { cor: k.cor, mm: k.mm, pena: k.pena, padrao: "continua", k: "contorno" };
var ta = w(sa.sistema);
if (sa.contorno && ta.contorno && (sa.papel === "simbolo" || sa.papel === "tubo")) return sa.papel === "simbolo" ? { cor: ta.contorno, mm: j.mm, pena: j.pena, padrao: "continua", k: "simboloC:" + sa.sistema }
: { cor: ta.contorno, mm: j.mm, pena: j.pena, padrao: ta.padrao, k: "tuboC:" + sa.sistema };
if (sa.papel === "simbolo") return { cor: ta.cor, mm: j.mm, pena: j.pena, padrao: "continua", k: "simbolo:" + sa.sistema };
if (sa.papel === "forma") return { cor: "#000000", mm: k.mm, pena: 1, padrao: "continua", k: "p4forma" };
if (sa.papel === "grade") return { cor: "#000000", mm: k.mm, pena: 1, padrao: "continua", k: "p4grade" };
return { cor: ta.cor, mm: ta.mm, pena: ta.pena, padrao: ta.padrao, k: "tubo:" + sa.sistema };
}
function y(sa) { return Array.isArray(sa) ? [+sa[0], +sa[1], +sa[2]] : [+sa.x, +sa.y, +sa.z]; }
function z(sa, ta) { return [sa[0] - ta[0], sa[1] - ta[1], sa[2] - ta[2]]; }
function A(sa, ta, ua) { ua = ua == null ? 1 : ua; return [sa[0] + ta[0] * ua, sa[1] + ta[1] * ua, sa[2] + ta[2] * ua]; }
function B(sa) { return Math.sqrt(sa[0] * sa[0] + sa[1] * sa[1] + sa[2] * sa[2]); }
function C(sa) { var ta = B(sa); return ta > 1e-12 ? [sa[0] / ta, sa[1] / ta, sa[2] / ta] : [1, 0, 0]; }
function D(sa, ta) { return sa[0] * ta[0] + sa[1] * ta[1] + sa[2] * ta[2]; }
function E(sa, ta) { return [sa[1] * ta[2] - sa[2] * ta[1], sa[2] * ta[0] - sa[0] * ta[2], sa[0] * ta[1] - sa[1] * ta[0]]; }
function F(sa) {
if (Math.abs(sa[1]) > 0.99) return [1, 0, 0];
return C(E([0, 1, 0], sa));
}
function G(sa) { return Math.round(sa * 1e6) / 1e6; }
function H(sa, ta, ua, va) {
var wa = { a: [G(ta[0]), G(ta[1]), G(ta[2])], b: [G(ua[0]), G(ua[1]), G(ua[2])] };
for (var xa in va) if (Object.prototype.hasOwnProperty.call(va, xa)) wa[xa] = va[xa];
sa.push(wa);
}
function I(sa, ta, ua, va, wa, xa) {
xa = xa || n;
var ya = Math.abs(va[1]) > 0.99 ? [1, 0, 0] : C(E([0, 1, 0], va)), za = E(va, ya), Aa = null;
for (var Ba = 0; Ba <= xa; Ba++) {
var Ca = 2 * Math.PI * Ba / xa, Da = A(A(ta, ya, ua * Math.cos(Ca)), za, ua * Math.sin(Ca));
if (Aa) H(sa, Aa, Da, wa);
Aa = Da;
}
}
function J(sa) { sa = sa || {}; return sa.tamanho > 0 ? +sa.tamanho : l * (sa.escala > 0 ? +sa.escala : m) / 1000; }
function K(sa, ta, ua, va, wa) {
var xa = null, ya = 2;
for (var za = 0; za < ua.length; za++) for (var Aa = za + 1; Aa < ua.length; Aa++) { var Ba = D(ua[za], ua[Aa]); if (Ba < ya) { ya = Ba; xa = [za, Aa]; } }
var Ca = ua.filter(function (Da, Ea) { return !xa || ua.length < 3 || (Ea !== xa[0] && Ea !== xa[1]); });
if (!Ca.length && ua.length) Ca = [ua[ua.length - 1]];
Ca.forEach(function (Da) {
var Ea = F(Da), Fa = A(ta, Da, 0.35 * va);
H(sa, A(Fa, Ea, 0.22 * va), A(Fa, Ea, -0.22 * va), wa);
});
}
function L(sa, ta, ua, va, wa) {
var xa = F(ua), ya = A(ta, ua, -0.25 * va), za = A(ta, ua, 0.25 * va);
var Aa = A(ya, xa, 0.22 * va), Ba = A(ya, xa, -0.22 * va);
H(sa, Aa, Ba, wa); H(sa, Ba, za, wa); H(sa, za, Aa, wa);
}
function M(sa, ta, ua, va, wa) { var xa = F(ua); H(sa, A(ta, xa, 0.25 * va), A(ta, xa, -0.25 * va), wa); }
function N(sa, ta, ua, va, wa, xa, ya) {
var za = F(ua), Aa = Math.max(0.6 * va, 0.16 * wa);
var Ba = A(A(ta, ua, -va), za, Aa), Ca = A(A(ta, ua, -va), za, -Aa), Da = A(A(ta, ua, va), za, Aa), Ea = A(A(ta, ua, va), za, -Aa);
H(sa, Ba, Ca, ya); H(sa, Da, Ea, ya); H(sa, Ba, Ea, ya); H(sa, Ca, Da, ya);
var Fa = za, Ga = A(ta, Fa, Aa + 0.25 * wa);
if (xa === "registro_gaveta" || xa === "registro_pressao") {
H(sa, ta, Ga, ya);
if (xa === "registro_gaveta") H(sa, A(Ga, ua, -0.18 * wa), A(Ga, ua, 0.18 * wa), ya);
else I(sa, A(Ga, Fa, 0.08 * wa), 0.08 * wa, E(ua, Fa), ya, 12);
} else if (xa === "registro_esfera") I(sa, ta, 0.1 * wa, E(ua, za), ya, 12);
else if (xa === "valvula_retencao") { H(sa, A(ta, ua, -va), ta, ya); H(sa, A(A(ta, ua, -va * 0.5), za, Aa * 0.5), A(A(ta, ua, -va * 0.5), za, -Aa * 0.5), ya); }
}
function O(sa, ta, ua) {
var va = o(ta), wa = [], xa = J(ua), ya = d(), za = (ua && ua.pecas) || (ya && ya.PECAS) || {}, Aa = (ya && ya.MATERIAIS) || {};
var Ba = { tubos: 0, simbolos: 0, contornos: 0, solidos: 0 };
sa = sa || {};
var Ca = {}; b(sa.trechos).forEach(function (Da) { Ca[Da.id] = Da; });
b(sa.trechos).forEach(function (Da) {
var Ea = Aa[Da.material] || {}, Fa = t({ classe: Ea.secao === "retangular" ? "duto" : "tubo" }, va);
if (Fa.modo !== "linha") { Ba.solidos++; return; }
var Ga = y(Da.p1), Ha = y(Da.p2); if (!(B(z(Ha, Ga)) > 1e-6)) return;
var Ia = { id: Da.id, papel: "tubo", sistema: Da.sistema, ifc: "IFCPIPESEGMENT" };
H(wa, Ga, Ha, Ia); Ba.tubos++;
if (Math.abs(C(z(Ha, Ga))[1]) > 0.99) {
var Ja = Ga[1] > Ha[1] ? Ga : Ha;
I(wa, Ja, 0.4 * xa, [0, 1, 0], { id: Da.id, papel: "simbolo", sistema: Da.sistema, simbolo: "prumada", ifc: "IFCPIPESEGMENT" }, 16);
}
});
if (va === "baixo") {
b(sa.conexoes).forEach(function (Da) {
var Ea = r(Da.tipo), Fa = y(Da), Ga = { id: Da.id, papel: "simbolo", sistema: Da.sistema, simbolo: Ea, ifc: "IFCPIPEFITTING" };
var Ha = b(Da.ramos).map(function (Na) {
var Oa = Ca[Na]; if (!Oa) return null;
var Pa = y(Oa.p1), Qa = y(Oa.p2), Ra = B(z(Pa, Fa)) < B(z(Qa, Fa)) ? Qa : Pa;
return { u: C(z(Ra, Fa)), dn: +Oa.dn || 0, meio: B(z(Pa, Fa)) > 1e-4 && B(z(Qa, Fa)) > 1e-4 };
}).filter(Boolean);
var Ia = []; Ha.forEach(function (Na) { Ia.push(Na.u); if (Na.meio) Ia.push([-Na.u[0], -Na.u[1], -Na.u[2]]); });
var Ja = wa.length;
if (Ea === "ramal" && Ia.length) K(wa, Fa, Ia, xa, Ga);
else if (Ea === "nenhum" && ua && ua.corContorno && /luva|uniao/.test(String(Da.tipo || "")) && Ia.length) {
var Ka = F(Ia[0]); [-0.12, 0.12].forEach(function (Na) { var Oa = A(Fa, Ia[0], Na * xa); H(wa, A(Oa, Ka, 0.2 * xa), A(Oa, Ka, -0.2 * xa), Ga); });
}
else if (Ea === "reducao" && Ha.length) {
var La = Ha.slice().sort(function (Na, Oa) { return Na.dn - Oa.dn; })[0], Ma = La.u;
if (Ha.length === 1 && Da.dn2 && Math.abs((+La.dn || 0) - (+Da.dn || 0)) < 0.5) Ma = [-Ma[0], -Ma[1], -Ma[2]];
L(wa, Fa, Ma, xa, Ga);
} else if (Ea === "tampao" && Ha.length) M(wa, Fa, Ha[0].u, xa, Ga);
if (wa.length > Ja) Ba.simbolos++;
});
b(sa.acessorios).forEach(function (Da) {
var Ea = y(Da.centro), Fa = C(y(Da.dir || [1, 0, 0])), Ga = Math.max((+Da.comprimento || 0) / 2, 0.2 * xa);
N(wa, Ea, Fa, Ga, xa, s(Da.acessorio), { id: Da.id, papel: "simbolo", sistema: Da.sistema, simbolo: s(Da.acessorio), ifc: "IFCVALVE" });
Ba.simbolos++;
});
b(sa.pecas).forEach(function (Da) {
var Ea = za[Da.peca] || {}, Fa = { id: Da.id, papel: "contorno", sistema: Da.sistema, simbolo: Da.peca, ifc: Ea.ifc || "IFCFLOWTERMINAL" }, Ga = y(Da);
if (Ea.forma === "caixa") {
var Ha = Math.cos(Da.rotY || 0), Ia = Math.sin(Da.rotY || 0), Ja = (Ea.w || 0.1) / 2, Ka = (Ea.d || 0.05) / 2;
var La = [[-Ja, -Ka], [Ja, -Ka], [Ja, Ka], [-Ja, Ka]].map(function (Oa) { return [Ga[0] + Oa[0] * Ha + Oa[1] * Ia, Ga[1], Ga[2] - Oa[0] * Ia + Oa[1] * Ha]; });
for (var Ma = 0; Ma < 4; Ma++) H(wa, La[Ma], La[(Ma + 1) % 4], Fa);
} else {
var Na = Ea.r || 0.05;
I(wa, Ga, Na, [0, 1, 0], Fa);
if (/^caixa_sifonada/.test(Da.peca)) I(wa, Ga, Na * 0.55, [0, 1, 0], Fa);
else if (/^ralo_/.test(Da.peca)) { H(wa, [Ga[0] - Na * 0.7, Ga[1], Ga[2]], [Ga[0] + Na * 0.7, Ga[1], Ga[2]], Fa); H(wa, [Ga[0], Ga[1], Ga[2] - Na * 0.7], [Ga[0], Ga[1], Ga[2] + Na * 0.7], Fa); }
}
Ba.contornos++;
});
} else {
Ba.solidos += b(sa.conexoes).length + b(sa.acessorios).length + b(sa.pecas).length;
}
if (ua && ua.corContorno) wa.forEach(function (Da) { if (Da.papel !== "contorno") Da.contorno = true; });
wa.forEach(function (Da) { Da.k = x(Da).k; });
return { nivel: va, segs: wa, contagem: Ba, tamanho: xa };
}
function P(sa, ta, ua) {
ua = ua || {};
var va = [], wa = sa || {}; if (![wa.x0, wa.x1, wa.y0, wa.y1, wa.z0, wa.z1].every(function (Ma) { return isFinite(Ma); })) return va;
var xa = Math.cos(ta.rotY || 0), ya = Math.sin(ta.rotY || 0);
function za(Ma, Na, Oa) { return [ta.x + Ma * xa + Oa * ya, ta.y + Na, ta.z - Ma * ya + Oa * xa]; }
var Aa = { id: ua.id, papel: "contorno", sistema: ua.sistema || null, simbolo: ua.louca ? "louca" : "equipamento", ifc: ua.ifc || "IFCFLOWTERMINAL", k: "contorno" };
var Ba = [wa.x0, wa.x1], Ca = [wa.y0, wa.y1], Da = [wa.z0, wa.z1];
[0, 1].forEach(function (Ma) { [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]].forEach(function (Na) { H(va, za(Ba[Na[0]], Ca[Ma], Da[Na[1]]), za(Ba[Na[2]], Ca[Ma], Da[Na[3]]), Aa); }); });
[[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (Ma) { H(va, za(Ba[Ma[0]], Ca[0], Da[Ma[1]]), za(Ba[Ma[0]], Ca[1], Da[Ma[1]]), Aa); });
if (ua.louca) {
var Ea = (wa.x0 + wa.x1) / 2, Fa = (wa.z0 + wa.z1) / 2, Ga = (wa.x1 - wa.x0) * 0.36, Ha = (wa.z1 - wa.z0) * 0.36, Ia = null;
for (var Ja = 0; Ja <= 24; Ja++) { var Ka = 2 * Math.PI * Ja / 24, La = za(Ea + Ga * Math.cos(Ka), wa.y1, Fa + Ha * Math.sin(Ka)); if (Ia) H(va, Ia, La, Aa); Ia = La; }
}
return va;
}
function Q(sa, ta) {
var ua = [], va = [], wa = [];
b(sa).forEach(function (xa) {
var ya = y(xa.a), za = y(xa.b), Aa = z(za, ya); if (!(B(Aa) > 1e-7)) return;
var Ba = C(Aa), Ca = F(Ba), Da = E(Ba, Ca), Ea = typeof ta === "function" ? ta(xa) : ta;
var Fa = [A([0, 0, 0], Ca, Ea), A([0, 0, 0], Da, Ea), A([0, 0, 0], Ca, -Ea), A([0, 0, 0], Da, -Ea)];
for (var Ga = 0; Ga < 4; Ga++) {
var Ha = Fa[Ga], Ia = Fa[(Ga + 1) % 4], Ja = C(A(Ha, Ia)), Ka = ua.length / 3;
[A(ya, Ha), A(za, Ha), A(za, Ia), A(ya, Ia)].forEach(function (La) { ua.push(La[0], La[1], La[2]); va.push(Ja[0], Ja[1], Ja[2]); });
wa.push(Ka, Ka + 1, Ka + 2, Ka, Ka + 2, Ka + 3);
}
});
return { pos: ua, nrm: va, idx: wa, tri: wa.length / 3 };
}
function R(sa, ta) { return (+sa || 0.25) * (ta > 0 ? ta : m) / 1000 / 2; }
function S(sa, ta, ua, va, wa) {
var xa = ua(sa), ya = ua(ta), za = 0, Aa = 1, Ba = ya - xa;
if (Math.abs(Ba) < 1e-12) return xa >= va - 1e-9 && xa <= wa + 1e-9 ? [sa, ta] : null;
var Ca = (va - xa) / Ba, Da = (wa - xa) / Ba, Ea = Math.min(Ca, Da), Fa = Math.max(Ca, Da);
za = Math.max(0, Ea); Aa = Math.min(1, Fa);
if (Aa < za - 1e-9) return null;
function Ga(Ha) { return [sa[0] + (ta[0] - sa[0]) * Ha, sa[1] + (ta[1] - sa[1]) * Ha, sa[2] + (ta[2] - sa[2]) * Ha]; }
return [Ga(za), Ga(Aa)];
}
function T(sa, ta, ua) {
var va = z(sa, ua), wa = D(va, ta.u), xa = D(va, ta.l);
return wa > -ta.wb + 1e-6 && wa < ta.L - 1e-6 && Math.abs(xa) < ta.w - 1e-6;
}
function U(sa, ta, ua, va, wa) {
var xa = [0, 1];
ua.forEach(function (Fa, Ga) {
if (Ga === wa || !Fa.l) return;
var Ha = z(ta, sa), Ia = z(sa, va), Ja = [[-D(Ha, Fa.u), D(Ia, Fa.u) + Fa.wb], [D(Ha, Fa.u), Fa.L - D(Ia, Fa.u)], [-D(Ha, Fa.l), D(Ia, Fa.l) + Fa.w], [D(Ha, Fa.l), Fa.w - D(Ia, Fa.l)]];
var Ka = 0, La = 1, Ma = true;
Ja.forEach(function (Na) { if (!Ma) return; var Oa = Na[0], Pa = Na[1]; if (Math.abs(Oa) < 1e-12) { if (Pa <= 1e-9) Ma = false; return; } var Qa = Pa / Oa; if (Oa < 0) { if (Qa > Ka) Ka = Qa; } else if (Qa < La) La = Qa; });
if (Ma && La > Ka + 1e-9) xa.push(Ka, La);
});
var ya = [0], za = [];
xa.forEach(function (Fa) { if (Fa > 0 && Fa < 1) ya.push(Fa); }); ya.push(1); ya.sort(function (Fa, Ga) { return Fa - Ga; });
var Aa = [];
for (var Ba = 0; Ba + 1 < ya.length; Ba++) {
if (ya[Ba + 1] - ya[Ba] < 1e-6) continue;
var Ca = (ya[Ba] + ya[Ba + 1]) / 2, Da = A(sa, z(ta, sa), Ca), Ea = true;
ua.forEach(function (Fa, Ga) { if (Ga !== wa && Fa.l && T(Da, Fa, va)) Ea = false; });
if (Ea) Aa.push([A(sa, z(ta, sa), ya[Ba]), A(sa, z(ta, sa), ya[Ba + 1])]);
}
void za;
return Aa;
}
function V(sa, ta, ua, va) { return [A(sa, ua, va), A(ta, ua, va), A(ta, ua, -va), A(sa, ua, -va)]; }
function W(sa, ta, ua, va) {
va = va || 24;
var wa = Math.abs(ua[1]) > 0.99 ? [1, 0, 0] : C(E([0, 1, 0], ua)), xa = E(ua, wa), ya = [];
for (var za = 0; za < va; za++) { var Aa = 2 * Math.PI * za / va; ya.push(A(A(sa, wa, ta * Math.cos(Aa)), xa, ta * Math.sin(Aa))); }
return ya;
}
var X = [[/^caixa_sifonada/, "CS"], [/^ralo_sifonado/, "RS"], [/^ralo_seco/, "RSE"], [/^espera_maquina/, "EM"], [/gordura/, "CG"], [/inspec/, "CI"], [/^ralo/, "RL"]];
function Y(sa) { for (var ta = 0; ta < X.length; ta++) if (X[ta][0].test(String(sa || ""))) return X[ta][1]; return null; }
function Z(sa) { var ta = Y(sa && sa.peca); if (!ta) return null; var ua = String(sa.dn || "").replace(/\s/g, ""); return ta + (ua && ua !== "-" && ua !== "*" ? " " + ua + "mm" : ""); }
var _ = 32;
function $(sa, ta, ua, va) {
var wa = o(ta), xa = [], ya = [], za = C(ua || [0, -1, 0]), Aa = d(), Ba = (Aa && Aa.MATERIAIS) || {}, Ca = (Aa && Aa.PECAS) || {};
va = va || {}; sa = sa || {};
if (wa === "baixo") return { segs: xa, polys: ya };
var Da = typeof va.cotasCx === "function" ? va.cotasCx : function () { return null; }, Ea = typeof va.cotasTubo === "function" ? va.cotasTubo : function () { return null; };
var Fa = {}, Ga = {};
function Ha(Ja, Ka) { var La = { pts: Ja }; for (var Ma in Ka) if (Object.prototype.hasOwnProperty.call(Ka, Ma)) La[Ma] = Ka[Ma]; ya.push(La); }
b(sa.trechos).forEach(function (Ja) { Fa[Ja.id] = Ja; });
b(sa.conexoes).forEach(function (Ja) {
var Ka = y(Ja), La = [];
b(Ja.ramos).forEach(function (yb) {
var zb = Fa[yb]; if (!zb || (Ba[zb.material] || {}).secao) return;
var Ab = y(zb.p1), Bb = y(zb.p2), Cb = B(z(Ab, Ka)), Db = B(z(Bb, Ka));
if (Cb > 1e-3 && Db > 1e-3) { La.push({ u: C(z(Bb, Ka)), dn: +zb.dn || 0, trecho: null, fy: Bb[1] }); La.push({ u: C(z(Ab, Ka)), dn: +zb.dn || 0, trecho: null, fy: Ab[1] }); return; }
La.push({ u: C(z(Cb < Db ? Bb : Ab, Ka)), dn: +zb.dn || 0, trecho: zb.id, lado: Cb < Db ? 0 : 1, fy: (Cb < Db ? Bb : Ab)[1] });
});
if (!La.length) return;
var Ma = { id: Ja.id, papel: "forma", sistema: Ja.sistema, simbolo: Ja.tipo, ifc: "IFCPIPEFITTING" };
var Na = { id: Ja.id, papel: "peca", sistema: Ja.sistema, simbolo: Ja.tipo, ifc: "IFCPIPEFITTING" };
var Oa = La.filter(function (yb) { yb.l = B(E(za, yb.u)) > 1e-3 ? C(E(za, yb.u)) : null; return !!yb.l; });
var Pa = null, Qa = 2;
for (var Ra = 0; Ra < Oa.length; Ra++) for (var Sa = Ra + 1; Sa < Oa.length; Sa++) { var Ta = D(Oa[Ra].u, Oa[Sa].u); if (Ta < Qa) { Qa = Ta; Pa = [Oa[Ra], Oa[Sa]]; } }
var Ua = Pa && Qa < -0.985 ? Pa : null, Va = Oa.filter(function (yb) { return !Ua || (yb !== Ua[0] && yb !== Ua[1]); });
var Wa = null;
if (Ua) {
var Xa = Ua[0], Ya = Ua[1];
Wa = Math.abs(Xa.fy - Ya.fy) > 1e-4 ? (Xa.fy < Ya.fy ? Xa : Ya) : (Va[0] ? (D(Xa.u, Va[0].u) < D(Ya.u, Va[0].u) ? Xa : Ya) : Ya);
} else if (Oa.length === 2 && Math.abs(Oa[0].fy - Oa[1].fy) > 1e-4) Wa = Oa[0].fy < Oa[1].fy ? Oa[0] : Oa[1];
La.forEach(function (yb) {
var zb = null; try { zb = Da(Ja.material, Ja.tipo, yb.dn); } catch (Gb) { zb = null; }
zb = zb || {};
var Ab = zb.od > 0 ? zb.od : yb.dn * 1.3, Bb = zb.z > 0 ? zb.z : 0, Cb = Ua && Va.indexOf(yb) >= 0;
var Db = Cb ? (zb.zr || Bb) : (yb === Wa ? (zb.zp || Bb) : (zb.zb || Bb));
if (!(Db > 0) && zb.L > 0 && Ua && !Cb) Db = zb.L / 2;
if (!(Db > 0)) Db = Math.max(yb.dn * 1.2, Ab * 0.9);
yb.w = Ab / 2000; yb.L = Db / 1000; yb.pb = zb.pb > 0 && zb.pb < Db ? zb.pb / 1000 : 0; yb.wb = yb.w;
yb.ponta = yb === Wa && zb.ponta > 0 && zb.ponta < Db ? zb.ponta / 1000 : 0;
if (yb.trecho) { var Eb = yb.trecho + ":" + yb.lado, Fb = Ga[Eb]; if (!Fb || yb.L > Fb.L) Ga[Eb] = { L: yb.L, pb: yb.ponta ? 0 : yb.pb }; }
});
La.forEach(function (yb) { if (!yb.l) Ha(W(Ka, yb.w, za, 24), Na); });
if (Ua) {
var Za = Ua[0], _a = Ua[1], $a = A(Ka, Za.u, Za.L), ab = A(Ka, _a.u, _a.L);
Ha([A($a, Za.l, Za.w), A($a, Za.l, -Za.w), A(ab, Za.l, -_a.w), A(ab, Za.l, _a.w)], Na);
} else if (Oa.length === 2) {
var bb = Oa[0], cb = Oa[1], db = D(E(bb.u, cb.u), za) > 0 ? 1 : -1;
var eb = [bb.l[0] * db, bb.l[1] * db, bb.l[2] * db];
if (D(eb, cb.u) < 0) eb = [-eb[0], -eb[1], -eb[2]];
var fb = D(cb.l, bb.u) > 0 ? cb.l : [-cb.l[0], -cb.l[1], -cb.l[2]];
var gb = A(Ka, eb, bb.w), hb = A(Ka, fb, cb.w), ib = z(hb, gb), jb = D(E(bb.u, cb.u), za);
var kb = Math.abs(jb) > 1e-3 ? D(E(ib, cb.u), za) / jb : 0;
if (!(Math.abs(kb) <= bb.L + cb.L + bb.w + cb.w)) kb = 0;
var lb = A(gb, bb.u, kb);
var mb = [], nb = [-eb[0], -eb[1], -eb[2]], ob = [-fb[0], -fb[1], -fb[2]], pb = Math.acos(Math.max(-1, Math.min(1, D(nb, ob))));
for (var qb = 0; qb <= _; qb++) {
var rb = qb / _, sb = Math.sin((1 - rb) * pb), tb = Math.sin(rb * pb), ub = Math.sin(pb) || 1;
var vb = pb > 1e-6 ? A([nb[0] * sb / ub, nb[1] * sb / ub, nb[2] * sb / ub], ob, tb / ub) : nb;
mb.push(A(Ka, C(vb), (bb.w + cb.w) / 2));
}
var wb = A(Ka, bb.u, bb.L), xb = A(Ka, cb.u, cb.L);
Ha([A(wb, eb, bb.w), lb, A(xb, fb, cb.w), A(xb, ob, cb.w)].concat(mb.slice().reverse()).concat([A(wb, nb, bb.w)]), Na);
} else Oa.forEach(function (yb) { Ha(V(A(Ka, yb.u, -yb.wb), A(Ka, yb.u, yb.L), yb.l, yb.w), Na); });
if (Ua) Va.forEach(function (yb) {
if (B(E(yb.u, Ua[0].u)) < 0.2) return;
var zb = Ua[0].w, Ab = B(E(yb.u, Ua[0].u)) || 1, Bb = Math.abs(D(yb.u, Ua[0].u));
var Cb = (zb + yb.w * Bb) / Ab, Db = (zb - yb.w * Bb) / Ab, Eb = 0.002;
var Fb = D(yb.l, Ua[0].u) > 0 ? 1 : -1;
var Gb = Math.max(yb.L, Math.max(Cb, Db) + 2.4 * yb.w);
if (Gb > yb.L && yb.trecho) { var Hb = yb.trecho + ":" + yb.lado; Ga[Hb] = { L: Gb, pb: yb.pb }; }
yb.L = Gb;
var Ib = A(Ka, yb.u, yb.L);
var Jb = A(A(Ka, yb.u, Math.max(0, Cb - Eb)), yb.l, Fb * yb.w), Kb = A(A(Ka, yb.u, Math.max(0, Db - Eb)), yb.l, -Fb * yb.w);
Ha([Jb, A(Ib, yb.l, Fb * yb.w), A(Ib, yb.l, -Fb * yb.w), Kb], Na);
});
La.forEach(function (yb, zb) {
if (!yb.l || wa !== "alto") return;
var Ab = function (Eb, Fb) { U(Eb, Fb, La, Ka, zb).forEach(function (Gb) { H(xa, Gb[0], Gb[1], Ma); }); };
if (yb.ponta) { var Bb = A(Ka, yb.u, yb.L - yb.ponta); Ab(A(Bb, yb.l, yb.w), A(Bb, yb.l, -yb.w)); return; }
if (yb.pb > 0 && yb.L - yb.pb > yb.w * 0.5) { var Cb = A(Ka, yb.u, yb.L - yb.pb); Ab(A(Cb, yb.l, yb.w), A(Cb, yb.l, -yb.w)); }
var Db = A(Ka, yb.u, yb.L - Math.min(0.006, yb.pb * 0.25 || 0.004)); Ab(A(Db, yb.l, yb.w * 0.92), A(Db, yb.l, -yb.w * 0.92));
});
});
var Ia = [];
b(sa.trechos).forEach(function (Ja) {
if ((Ba[Ja.material] || {}).secao) return;
var Ka = null; try { Ka = Ea(Ja.material, Ja.dn); } catch (Za) { Ka = null; }
var La = (Ka && Ka.de > 0 ? Ka.de : (+Ja.dn || 20)) / 2000, Ma = y(Ja.p1), Na = y(Ja.p2), Oa = z(Na, Ma), Pa = B(Oa); if (!(Pa > 1e-6)) return;
var Qa = C(Oa), Ra = E(za, Qa), Sa = { id: Ja.id, papel: "tubo", sistema: Ja.sistema, ifc: "IFCPIPESEGMENT" };
if (B(Ra) < 1e-3) {
var Ta = D(Ma, za) < D(Na, za) ? Ma : Na, Ua = Math.abs(za[1]) > 0.99 ? [1, 0, 0] : C(E([0, 1, 0], za)), Va = E(za, Ua), Wa = { id: Ja.id, papel: "forma", sistema: Ja.sistema, simbolo: "prumada", ifc: "IFCPIPESEGMENT" };
Sa.papel = "prumada"; Ia.push({ pts: W(Ta, La, za, 24), base: Sa });
if (wa === "alto") { H(xa, A(Ta, Ua, -1.45 * La), A(Ta, Ua, 1.45 * La), Wa); H(xa, A(Ta, Va, -1.45 * La), A(Ta, Va, 1.45 * La), Wa); }
return;
}
Ra = C(Ra);
var Ua = Ga[Ja.id + ":0"], Va = Ga[Ja.id + ":1"], Xa = Ua ? Math.max(0, Ua.L - Ua.pb) : 0, Ya = Va ? Math.max(0, Va.L - Va.pb) : 0;
if (Xa + Ya >= Pa - 1e-4) return;
Ha(V(A(Ma, Qa, Xa), A(Na, Qa, -Ya), Ra, La), Sa);
[[0.62, "tuboM"], [0.28, "tuboN"]].forEach(function (Za) { var _a = {}; for (var $a in Sa) if (Object.prototype.hasOwnProperty.call(Sa, $a)) _a[$a] = Sa[$a]; _a.papel = Za[1]; _a.semContorno = true; Ha(V(A(Ma, Qa, Xa), A(Na, Qa, -Ya), Ra, La * Za[0]), _a); });
});
Ia.forEach(function (Ja) { Ha(Ja.pts, Ja.base); });
b(sa.pecas).forEach(function (Ja) {
var Ka = Ca[Ja.peca] || {};
if (/^caixa_4x/.test(Ja.peca) && Ka.forma === "caixa") {
var La = y(Ja), Ma = (Ka.w || 0.1) / 2, Na = (Ka.d || 0.05) / 2, Oa = Math.cos(Ja.rotY || 0), Pa = Math.sin(Ja.rotY || 0);
var Qa = function (kb, lb) { return [La[0] + kb * Oa + lb * Pa, La[1], La[2] - kb * Pa + lb * Oa]; };
Ha([Qa(-Ma, -Na), Qa(Ma, -Na), Qa(Ma, Na), Qa(-Ma, Na)], { id: Ja.id, papel: "caixa", sistema: Ja.sistema, simbolo: Ja.peca, ifc: Ka.ifc || "IFCJUNCTIONBOX" });
var Ra = { id: Ja.id, papel: "grade", sistema: Ja.sistema, ifc: Ka.ifc || "IFCJUNCTIONBOX" }, Sa = Ma * 0.76, Ta = Na * 0.6;
[[-Ma, Na, -Ma, -Na], [-Ma, -Na, Ma, -Na], [Ma, -Na, Ma, Na], [-Sa, Na, -Sa, -Ta], [-Sa, -Ta, Sa, -Ta], [Sa, -Ta, Sa, Na]].forEach(function (kb) { H(xa, Qa(kb[0], kb[1]), Qa(kb[2], kb[3]), Ra); });
return;
}
if (!Y(Ja.peca)) return;
var Ua = y(Ja), Va, Wa;
if (Ka.forma === "caixa") { Va = (Ka.w || 0.1) / 2; Wa = (Ka.d || 0.1) / 2; } else { Va = Wa = Ka.r || 0.05; }
var Xa = Math.cos(Ja.rotY || 0), Ya = Math.sin(Ja.rotY || 0);
var Za = function (kb, lb) { return [Ua[0] + kb * Xa + lb * Ya, Ua[1], Ua[2] - kb * Ya + lb * Xa]; };
var _a = { id: Ja.id, papel: "caixa", sistema: Ja.sistema, simbolo: Ja.peca, ifc: Ka.ifc || "IFCFLOWTERMINAL", rotulo: Z(Ja) };
var $a = 0.72, ab = { id: Ja.id, papel: "grade", sistema: Ja.sistema, ifc: _a.ifc };
if (Ka.forma !== "caixa" && !/^caixa_sifonada/.test(Ja.peca)) {
Ha(W(Ua, Va, [0, 1, 0], 28), _a);
var bb = W(Ua, Va * $a, [0, 1, 0], 24); for (var cb = 0; cb < bb.length; cb++) H(xa, bb[cb], bb[(cb + 1) % bb.length], ab);
for (var db = 1; db < 5; db++) { var eb = -$a + 2 * $a * db / 5, fb = Math.sqrt(Math.max(0, $a * $a - eb * eb)); H(xa, Za(Va * eb, -Wa * fb), Za(Va * eb, Wa * fb), ab); }
return;
}
Ha([Za(-Va, -Wa), Za(Va, -Wa), Za(Va, Wa), Za(-Va, Wa)], _a);
var gb = [Za(-Va * $a, -Wa * $a), Za(Va * $a, -Wa * $a), Za(Va * $a, Wa * $a), Za(-Va * $a, Wa * $a)];
for (var hb = 0; hb < 4; hb++) H(xa, gb[hb], gb[(hb + 1) % 4], ab);
for (var ib = 1; ib < 5; ib++) { var jb = -$a + 2 * $a * ib / 5; H(xa, Za(Va * jb, -Wa * $a), Za(Va * jb, Wa * $a), ab); H(xa, Za(-Va * $a, Wa * jb), Za(Va * $a, Wa * jb), ab); }
});
xa.forEach(function (Ja) { Ja.k = x(Ja).k; });
ya.forEach(function (Ja) { var Ka = ca(Ja); Ja.k = Ka.k; Ja.preenchCor = Ka.preenchCor; });
return { segs: xa, polys: ya, nivel: wa };
}
function aa(sa, ta) {
var ua = String(sa || "#808080").replace("#", ""); if (ua.length === 3) ua = ua.replace(/(.)/g, "$1$1");
return "#" + [0, 2, 4].map(function (va) { var wa = Math.min(255, Math.round(parseInt(ua.substr(va, 2), 16) * ta + (ta > 1 ? 10 * (ta - 1) : 0))); return ("0" + wa.toString(16)).slice(-2); }).join("");
}
var ba = "#ececec";
function ca(sa) {
var ta = w(sa.sistema).cor;
if (sa.papel === "tubo") return { k: "p1tubo:" + sa.sistema, preenchCor: ta };
if (sa.papel === "tuboM") return { k: "p1tuboM:" + sa.sistema, preenchCor: aa(ta, 1.3) };
if (sa.papel === "tuboN") return { k: "p1tuboN:" + sa.sistema, preenchCor: aa(ta, 1.55) };
if (sa.papel === "prumada") return { k: "p3prum:" + sa.sistema, preenchCor: aa(ta, 1.3) };
return { k: "p2peca", preenchCor: ba };
}
function da(sa, ta, ua, va) {
var wa = [-ta[1], ta[0]];
return [[sa[0] - ta[0] * ua - wa[0] * va, sa[1] - ta[1] * ua - wa[1] * va], [sa[0] + ta[0] * ua - wa[0] * va, sa[1] + ta[1] * ua - wa[1] * va],
[sa[0] + ta[0] * ua + wa[0] * va, sa[1] + ta[1] * ua + wa[1] * va], [sa[0] - ta[0] * ua + wa[0] * va, sa[1] - ta[1] * ua + wa[1] * va]];
}
function ea(sa, ta) {
var ua = [sa, ta];
for (var va = 0; va < 2; va++) {
var wa = ua[va];
for (var xa = 0; xa < 4; xa++) {
var ya = wa[xa], za = wa[(xa + 1) % 4], Aa = -(za[1] - ya[1]), Ba = za[0] - ya[0];
var Ca = Infinity, Da = -Infinity, Ea = Infinity, Fa = -Infinity, Ga, Ha;
for (Ga = 0; Ga < 4; Ga++) { Ha = sa[Ga][0] * Aa + sa[Ga][1] * Ba; if (Ha < Ca) Ca = Ha; if (Ha > Da) Da = Ha; }
for (Ga = 0; Ga < 4; Ga++) { Ha = ta[Ga][0] * Aa + ta[Ga][1] * Ba; if (Ha < Ea) Ea = Ha; if (Ha > Fa) Fa = Ha; }
if (Da < Ea || Fa < Ca) return true;
}
}
return false;
}
function fa(sa, ta, ua, va, wa) {
var xa = [-ua[1], ua[0]];
function ya(Ja, Ka) { var La = Ja - ta[0], Ma = Ka - ta[1]; return [La * ua[0] + Ma * ua[1], La * xa[0] + Ma * xa[1]]; }
var za = ya(sa[0], sa[1]), Aa = ya(sa[2], sa[3]), Ba = 0, Ca = 1, Da = [Aa[0] - za[0], Aa[1] - za[1]];
var Ea = [[-Da[0], za[0] + va], [Da[0], va - za[0]], [-Da[1], za[1] + wa], [Da[1], wa - za[1]]];
for (var Fa = 0; Fa < 4; Fa++) {
var Ga = Ea[Fa][0], Ha = Ea[Fa][1];
if (Math.abs(Ga) < 1e-12) { if (Ha < 0) return false; continue; }
var Ia = Ha / Ga;
if (Ga < 0) { if (Ia > Ca) return false; if (Ia > Ba) Ba = Ia; } else { if (Ia < Ba) return false; if (Ia < Ca) Ca = Ia; }
}
return Ba <= Ca;
}
var ga = 200;
var ha = 33554432;
function ia(sa, ta) { return (sa < ha && sa > -ha && ta < ha && ta > -ha) ? sa * 67108864 + ta : sa + "," + ta; }
function ja(sa, ta) {
var ua = new Map(), va = [], wa = [], xa = new Array(sa.length), ya = 0, za = 4 * sa.length + 100000;
for (var Aa = 0; Aa < sa.length; Aa++) {
var Ba = sa[Aa].seg;
var Ca = Math.min(Ba[0], Ba[2]), Da = Math.max(Ba[0], Ba[2]), Ea = Math.min(Ba[1], Ba[3]), Fa = Math.max(Ba[1], Ba[3]);
var Ga = isFinite(Ca) && isFinite(Da) && isFinite(Ea) && isFinite(Fa);
xa[Aa] = [Ca, Da, Ea, Fa, Ga];
if (!(isFinite(Ca) && isFinite(Da) && isFinite(Ea) && isFinite(Fa))) { va.push(Aa); continue; }
var Ha = Math.floor(Ca / ta), Ia = Math.floor(Da / ta), Ja = Math.floor(Ea / ta), Ka = Math.floor(Fa / ta);
if (!(Math.abs(Ha) < 4503599627370496 && Math.abs(Ia) < 4503599627370496 && Math.abs(Ja) < 4503599627370496 && Math.abs(Ka) < 4503599627370496)) { va.push(Aa); continue; }
if ((Ia - Ha + 1) * (Ka - Ja + 1) > 64) {
var La = (Ia - Ha + 1) + (Ka - Ja + 1);
if (La > 4096 || ya + La > za) { va.push(Aa); continue; }
ya += La;
wa.push(Aa);
var Ma = Ba[2] - Ba[0], Na = Ba[3] - Ba[1], Oa = Math.abs(Na) > 1e4 * Math.abs(Ma);
var Pa = ta * 0.01 + (Oa ? 0 : Math.abs(Na / Ma)) * 8 * Number.EPSILON * Math.max(Math.abs(Ca), Math.abs(Da), 1) + 8 * Number.EPSILON * Math.max(Math.abs(Ea), Math.abs(Fa), 1);
for (var Qa = Ha; Qa <= Ia; Qa++) {
var Ra = Ea, Sa = Fa;
if (!Oa) {
var Ta = Math.max(Ca, Qa * ta), Ua = Math.min(Da, (Qa + 1) * ta);
var Va = Ba[1] + (Ta - Ba[0]) * Na / Ma, Wa = Ba[1] + (Ua - Ba[0]) * Na / Ma;
Ra = Math.max(Ea, Math.min(Va, Wa) - Pa); Sa = Math.min(Fa, Math.max(Va, Wa) + Pa);
}
var Xa = Math.max(Ja, Math.floor(Ra / ta)), Ya = Math.min(Ka, Math.floor(Sa / ta));
for (var Za = Xa; Za <= Ya; Za++) { var _a = ia(Qa, Za), $a = ua.get(_a); if ($a) $a.push(Aa); else ua.set(_a, [Aa]); }
}
continue;
}
for (var ab = Ha; ab <= Ia; ab++) for (var bb = Ja; bb <= Ka; bb++) { var cb = ia(ab, bb), db = ua.get(cb); if (db) db.push(Aa); else ua.set(cb, [Aa]); }
}
return { cel: ua, sempre: va, longos: wa, bb: xa, passo: ta, marca: new Float64Array(sa.length), vez: 0 };
}
function ka(sa, ta, ua, va, wa) {
var xa = sa.passo, ya = Math.floor((ua - wa) / xa), za = Math.floor((ua + wa) / xa), Aa = Math.floor((va - wa) / xa), Ba = Math.floor((va + wa) / xa), Ca = [], Da, Ea;
var Fa = !(isFinite(ya) && isFinite(za) && isFinite(Aa) && isFinite(Ba)) || (za - ya + 1) * (Ba - Aa + 1) > 4096;
if (Fa) { for (Da = 0; Da < ta.length; Da++) Ca.push(Da); }
else {
var Ga = ++sa.vez;
for (Ea = 0; Ea < sa.sempre.length; Ea++) { Da = sa.sempre[Ea]; if (sa.marca[Da] !== Ga) { sa.marca[Da] = Ga; Ca.push(Da); } }
for (Ea = 0; Ea < sa.longos.length; Ea++) { Da = sa.longos[Ea]; if (sa.marca[Da] !== Ga) { sa.marca[Da] = Ga; Ca.push(Da); } }
for (var Ha = ya; Ha <= za; Ha++) for (var Ia = Aa; Ia <= Ba; Ia++) {
var Ja = sa.cel.get(ia(Ha, Ia)); if (!Ja) continue;
for (Ea = 0; Ea < Ja.length; Ea++) { Da = Ja[Ea]; if (sa.marca[Da] !== Ga) { sa.marca[Da] = Ga; Ca.push(Da); } }
}
Ca.sort(function (Oa, Pa) { return Oa - Pa; });
}
var Ka = [], La = [];
for (var Ma = 0; Ma < Ca.length; Ma++) {
var Na = sa.bb[Ca[Ma]];
if (!(Na[1] < ua - wa || Na[0] > ua + wa || Na[3] < va - wa || Na[2] > va + wa)) { Ka.push(ta[Ca[Ma]]); La.push(Na); }
}
return { l: Ka, bb: La };
}
function la(sa, ta, ua, va, wa, xa, ya, za, Aa, Ba) {
var Ca = Math.min(ua[0][0], ua[1][0], ua[2][0], ua[3][0]) - 1e-6, Da = Math.max(ua[0][0], ua[1][0], ua[2][0], ua[3][0]) + 1e-6;
var Ea = Math.min(ua[0][1], ua[1][1], ua[2][1], ua[3][1]) - 1e-6, Fa = Math.max(ua[0][1], ua[1][1], ua[2][1], ua[3][1]) + 1e-6;
var Ga = 0, Ha = 0, Ia = ++sa.vez, Ja = sa.passo, Ka, La;
function Ma(Ua) {
if (sa.marca[Ua] === Ia) return; sa.marca[Ua] = Ia;
var Va = sa.bb[Ua];
if (Va[1] < za - Ba || Va[0] > za + Ba || Va[3] < Aa - Ba || Va[2] > Aa + Ba) return;
if (Va[4] && (Va[1] < Ca || Va[0] > Da || Va[3] < Ea || Va[2] > Fa)) return;
var Wa = ta[Ua]; if (fa(Wa.seg, va, wa, xa, ya)) { if ((Wa.peso || 1) >= 10) Ga++; else Ha++; }
}
var Na = Math.floor(Ca / Ja), Oa = Math.floor(Da / Ja), Pa = Math.floor(Ea / Ja), Qa = Math.floor(Fa / Ja);
if (!(isFinite(Na) && isFinite(Oa) && isFinite(Pa) && isFinite(Qa)) || (Oa - Na + 1) * (Qa - Pa + 1) > 4096) { for (Ka = 0; Ka < ta.length; Ka++) Ma(Ka); return [Ga, Ha]; }
for (La = 0; La < sa.sempre.length; La++) Ma(sa.sempre[La]);
for (var Ra = Na; Ra <= Oa; Ra++) for (var Sa = Pa; Sa <= Qa; Sa++) {
var Ta = sa.cel.get(ia(Ra, Sa)); if (!Ta) continue;
for (La = 0; La < Ta.length; La++) Ma(Ta[La]);
}
return [Ga, Ha];
}
function ma(sa, ta, ua, va) {
var wa = [], xa, ya = Infinity, za = -Infinity, Aa = Infinity, Ba = -Infinity, Ca = Math.max(4 * ua, 1e-3), Da = 0;
for (xa = 0; xa < ta.length; xa++) {
var Ea = ta[xa], Fa = Ea.seg || [Ea.x, Ea.y, Ea.x, Ea.y], Ga = String(Ea.t).length * ua * va / 2 + ua * 0.15, Ha = ua * 0.62, Ia = +Ea.raio || 0;
var Ja = 2 * (Ga + Ha + Math.abs(Ia)) + 7 * ua + 1e-4 + Ca;
if (!(isFinite(Fa[0]) && isFinite(Fa[1]) && isFinite(Fa[2]) && isFinite(Fa[3]) && isFinite(Ja) && isFinite(+Ea.rot || 0))) return sa;
var Ka = Math.sqrt((Fa[2] - Fa[0]) * (Fa[2] - Fa[0]) + (Fa[3] - Fa[1]) * (Fa[3] - Fa[1])), La = Math.max(1, Math.ceil(Ka / Ca)), Ma = Math.floor(2 * Ja / Ca) + 2;
if (La > 100000) return sa;
Da += (La + 1) * Ma * Ma;
wa.push([Fa, Ja, La]);
ya = Math.min(ya, Fa[0] - Ja, Fa[2] - Ja); za = Math.max(za, Fa[0] + Ja, Fa[2] + Ja); Aa = Math.min(Aa, Fa[1] - Ja, Fa[3] - Ja); Ba = Math.max(Ba, Fa[1] + Ja, Fa[3] + Ja);
}
if (!wa.length) return sa;
if (Da > 40 * sa.length) return sa;
var Na = Math.floor(ya / Ca), Oa = Math.floor(Aa / Ca), Pa = Math.floor(za / Ca) - Na + 1, Qa = Math.floor(Ba / Ca) - Oa + 1;
if (!(Pa > 0 && Qa > 0) || Pa * Qa > 4000000) return sa;
var Ra = new Uint8Array(Pa * Qa), Sa, Ta, Ua, Va, Wa, Xa;
for (xa = 0; xa < wa.length; xa++) {
var Ya = wa[xa][0], Za = wa[xa][1], _a = wa[xa][2];
for (var $a = 0; $a <= _a; $a++) {
var ab = Ya[0] + (Ya[2] - Ya[0]) * $a / _a, bb = Ya[1] + (Ya[3] - Ya[1]) * $a / _a;
Sa = Math.floor((ab - Za) / Ca) - Na; Ta = Math.floor((ab + Za) / Ca) - Na; Ua = Math.floor((bb - Za) / Ca) - Oa; Va = Math.floor((bb + Za) / Ca) - Oa;
for (Wa = Sa; Wa <= Ta; Wa++) for (Xa = Ua; Xa <= Va; Xa++) Ra[Wa * Qa + Xa] = 1;
}
}
var cb = [];
for (xa = 0; xa < sa.length; xa++) {
var db = sa[xa], eb = db && db.seg;
if (!eb) { cb.push(db); continue; }
var fb = Math.min(eb[0], eb[2]), gb = Math.max(eb[0], eb[2]), hb = Math.min(eb[1], eb[3]), ib = Math.max(eb[1], eb[3]);
if (!(isFinite(fb) && isFinite(gb) && isFinite(hb) && isFinite(ib))) { cb.push(db); continue; }
if (gb < ya || fb > za || ib < Aa || hb > Ba) continue;
Sa = Math.max(Math.floor(fb / Ca) - Na, 0); Ta = Math.min(Math.floor(gb / Ca) - Na, Pa - 1);
Ua = Math.max(Math.floor(hb / Ca) - Oa, 0); Va = Math.min(Math.floor(ib / Ca) - Oa, Qa - 1);
if ((Ta - Sa + 1) * (Va - Ua + 1) > 1024) { cb.push(db); continue; }
var jb = false;
for (Wa = Sa; Wa <= Ta && !jb; Wa++) for (Xa = Ua; Xa <= Va; Xa++) if (Ra[Wa * Qa + Xa]) { jb = true; break; }
if (jb) cb.push(db);
}
return cb;
}
function na(sa, ta, ua) {
ua = ua || {};
var va = ua.h > 0 ? ua.h : 0.1, wa = ua.larg > 0 ? ua.larg : 0.58, xa = [], ya = [];
var za = b(ta), Aa = null, Ba = ua.semGrade !== true && za.length > ga;
if (Ba && ua.semFiltroPerto !== true) { var Ca = za.length; za = ma(za, b(sa), va, wa); if (ua.estat) { ua.estat.obst = Ca; ua.estat.perto = za.length; } }
var Da = Ba ? { cel: new Map(), sempre: [], bb: [], passo: Math.max(6 * va, 1e-3), marca: [], vez: 0 } : null;
function Ea(Ia) {
var Ja = Math.min(Ia[0][0], Ia[1][0], Ia[2][0], Ia[3][0]), Ka = Math.max(Ia[0][0], Ia[1][0], Ia[2][0], Ia[3][0]);
var La = Math.min(Ia[0][1], Ia[1][1], Ia[2][1], Ia[3][1]), Ma = Math.max(Ia[0][1], Ia[1][1], Ia[2][1], Ia[3][1]);
return [Ja - 1e-6, Ka + 1e-6, La - 1e-6, Ma + 1e-6, isFinite(Ja) && isFinite(Ka) && isFinite(La) && isFinite(Ma)];
}
function Fa(Ia) {
var Ja = xa.length; xa.push(Ia);
if (!Da) return;
var Ka = Ea(Ia); Da.bb[Ja] = Ka;
if (!Ka[4]) { Da.sempre.push(Ja); return; }
var La = Da.passo, Ma = Math.floor(Ka[0] / La), Na = Math.floor(Ka[1] / La), Oa = Math.floor(Ka[2] / La), Pa = Math.floor(Ka[3] / La);
if ((Na - Ma + 1) * (Pa - Oa + 1) > 256) { Da.sempre.push(Ja); return; }
for (var Qa = Ma; Qa <= Na; Qa++) for (var Ra = Oa; Ra <= Pa; Ra++) { var Sa = ia(Qa, Ra), Ta = Da.cel.get(Sa); if (Ta) Ta.push(Ja); else Da.cel.set(Sa, [Ja]); }
}
function Ga(Ia) {
var Ja;
if (!Da) { for (Ja = 0; Ja < xa.length; Ja++) if (!ea(Ia, xa[Ja])) return false; return true; }
var Ka = Ea(Ia);
if (!Ka[4]) { for (Ja = 0; Ja < xa.length; Ja++) if (!ea(Ia, xa[Ja])) return false; return true; }
var La = Da.passo, Ma = Math.floor(Ka[0] / La), Na = Math.floor(Ka[1] / La), Oa = Math.floor(Ka[2] / La), Pa = Math.floor(Ka[3] / La), Qa = ++Da.vez;
var Ra = function (Va) {
if (Da.marca[Va] === Qa) return true; Da.marca[Va] = Qa;
var Wa = Da.bb[Va]; if (Wa[4] && (Wa[1] < Ka[0] || Wa[0] > Ka[1] || Wa[3] < Ka[2] || Wa[2] > Ka[3])) return true;
return ea(Ia, xa[Va]);
};
for (Ja = 0; Ja < Da.sempre.length; Ja++) if (!Ra(Da.sempre[Ja])) return false;
for (var Sa = Ma; Sa <= Na; Sa++) for (var Ta = Oa; Ta <= Pa; Ta++) {
var Ua = Da.cel.get(ia(Sa, Ta)); if (!Ua) continue;
for (Ja = 0; Ja < Ua.length; Ja++) if (!Ra(Ua[Ja])) return false;
}
return true;
}
var Ha = b(sa).map(function (Ia, Ja) {
var Ka = Ia.seg, La = Ka ? Math.sqrt((Ka[2] - Ka[0]) * (Ka[2] - Ka[0]) + (Ka[3] - Ka[1]) * (Ka[3] - Ka[1])) : 0;
return { r: Ia, i: Ja, L: La };
});
Ha.sort(function (Ia, Ja) { return Ja.L - Ia.L; });
Ha.forEach(function (Ia) {
var Ja = Ia.r, Ka = (+Ja.rot || 0) * Math.PI / 180, La = [Math.cos(Ka), Math.sin(Ka)], Ma = [-La[1], La[0]];
var Na = String(Ja.t).length * va * wa / 2 + va * 0.15, Oa = va * 0.62;
var Pa = Ja.seg || [Ja.x, Ja.y, Ja.x, Ja.y], Qa = [Pa[0], Pa[1]], Ra = [Pa[2], Pa[3]];
var Sa = Math.max(Ia.L, 0) / 2 + 6 * va + Na, Ta = (Qa[0] + Ra[0]) / 2, Ua = (Qa[1] + Ra[1]) / 2;
var Va, Wa = null, Xa = false;
if (Ba) {
if (!Aa) Aa = ja(za, Math.max(6 * va, 1e-3));
if (ua.semPorCandidato) { var Ya = ka(Aa, za, Ta, Ua, Sa); Va = Ya.l; Wa = Ya.bb; } else Xa = true;
} else Va = za.filter(function (Hb) {
var Ib = Hb.seg; return !(Math.max(Ib[0], Ib[2]) < Ta - Sa || Math.min(Ib[0], Ib[2]) > Ta + Sa || Math.max(Ib[1], Ib[3]) < Ua - Sa || Math.min(Ib[1], Ib[3]) > Ua + Sa);
});
var Za = null, _a = Ia.L > 4 * Na ? [0.5, 0.35, 0.65, 0.2, 0.8] : [0.5];
var $a = Ja.peca ? [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]] : null, ab = +Ja.raio || 0;
for (var bb = 0; bb < 8; bb++) {
var cb = Oa + va * (0.25 + 0.9 * bb);
var db = [];
if ($a) $a.forEach(function (Hb) { var Ib = Math.sqrt(Hb[0] * Hb[0] + Hb[1] * Hb[1]); db.push([Qa[0] + Hb[0] / Ib * (Math.abs(Hb[0]) / Ib * (Na + ab) + Math.abs(Hb[1]) / Ib * (Oa + ab) + va * (0.25 + 0.9 * bb)), Qa[1] + Hb[1] / Ib * (Math.abs(Hb[0]) / Ib * (Na + ab) + Math.abs(Hb[1]) / Ib * (Oa + ab) + va * (0.25 + 0.9 * bb)), 0.5, 1]); });
else for (var eb = 0; eb < _a.length; eb++) for (var fb = -1; fb <= 1; fb += 2) db.push([Qa[0] + (Ra[0] - Qa[0]) * _a[eb] + Ma[0] * fb * cb, Qa[1] + (Ra[1] - Qa[1]) * _a[eb] + Ma[1] * fb * cb, _a[eb], fb]);
for (var gb = 0; gb < db.length; gb++) {
var hb = [db[gb][0], db[gb][1]], ib = 0, jb = db[gb][3]; _a = _a.length ? _a : [0.5]; var kb = db[gb][2];
var lb = da(hb, La, Na, Oa), mb = true;
if (Da) mb = Ga(lb);
else for (var nb = 0; nb < xa.length && mb; nb++) if (!ea(lb, xa[nb])) mb = false;
if (!mb) continue;
var ob = 0, pb = 0;
if (Xa) {
var qb = la(Aa, za, lb, hb, La, Na, Oa, Ta, Ua, Sa); pb = qb[0]; ob = qb[1];
} else if (Wa) {
var rb = Math.min(lb[0][0], lb[1][0], lb[2][0], lb[3][0]) - 1e-6, sb = Math.max(lb[0][0], lb[1][0], lb[2][0], lb[3][0]) + 1e-6;
var tb = Math.min(lb[0][1], lb[1][1], lb[2][1], lb[3][1]) - 1e-6, ub = Math.max(lb[0][1], lb[1][1], lb[2][1], lb[3][1]) + 1e-6;
for (var vb = 0; vb < Va.length; vb++) {
var wb = Wa[vb];
if (wb[4] && (wb[1] < rb || wb[0] > sb || wb[3] < tb || wb[2] > ub)) continue;
var xb = Va[vb]; if (fa(xb.seg, hb, La, Na, Oa)) { if ((xb.peso || 1) >= 10) pb++; else ob++; }
}
} else Va.forEach(function (Hb) { if (fa(Hb.seg, hb, La, Na, Oa)) { if ((Hb.peso || 1) >= 10) pb++; else ob++; } });
var yb = pb * 1000 + Math.min(ob, 30) * 12 + bb * 40 + Math.abs(kb - 0.5) * 2 + (jb > 0 ? 0.1 : 0) + gb * 0.01;
ob = pb * 10 + ob;
if (!Za || yb < Za.custo) Za = { custo: yb, c: hb, bx: lb, cr: ob };
}
if (Za && Za.cr === 0) break;
if (Za && Za.cr < 10 && bb >= 3) break;
}
var zb = {}; for (var Ab in Ja) if (Object.prototype.hasOwnProperty.call(Ja, Ab)) zb[Ab] = Ja[Ab];
if (!Za) { zb.semLugar = true; ya[Ia.i] = zb; return; }
Fa(Za.bx);
zb.x = Za.c[0]; zb.y = Za.c[1]; zb.cruza = Za.cr; zb.caixa = Za.bx;
var Bb = (Qa[0] + Ra[0]) / 2, Cb = (Qa[1] + Ra[1]) / 2, Db = Za.c[0] - Bb, Eb = Za.c[1] - Cb, Fb = Math.sqrt(Db * Db + Eb * Eb);
var Va = Ja.peca ? (Na + ab + va * 1.3) : (Oa + va * 1.3);
if (Fb > Va && Fb > 1e-9) { var Gb = Math.min(Fb * 0.92, Math.abs(Db / Fb) * Na + Math.abs(Eb / Fb) * Oa); zb.chamada = [Bb + Db / Fb * (Ja.peca ? ab : 0), Cb + Eb / Fb * (Ja.peca ? ab : 0), Za.c[0] - Db / Fb * Gb, Za.c[1] - Eb / Fb * Gb]; }
ya[Ia.i] = zb;
});
return ya;
}
var oa = { "ra-clim-condensadora": "condensadora", "ra-clim-condensadora-multi": "condensadora" };
function pa(sa, ta, ua, va) {
var wa = ta;
if (!wa || !(isFinite(wa.x0) && isFinite(wa.x1) && isFinite(wa.y0) && isFinite(wa.y1) && isFinite(wa.z0) && isFinite(wa.z1))) return null;
if (!Object.prototype.hasOwnProperty.call(oa, sa)) {
var xa = a.EleSimbolos;
if (!xa && typeof require === "function") { try { xa = require("./elesimbolos.js"); } catch (Aa) { xa = null; } }
return xa ? xa.familia(sa, wa, ua, va) : null;
}
var ya = [];
function za(Aa, Ba, Ca, Da) { ya.push(Aa, Ba, Ca, Da); }
if (!(wa.x1 - wa.x0 > 1e-4 && wa.z1 - wa.z0 > 1e-4)) return null;
za(wa.x0, wa.z0, wa.x1, wa.z0); za(wa.x1, wa.z0, wa.x1, wa.z1); za(wa.x1, wa.z1, wa.x0, wa.z1); za(wa.x0, wa.z1, wa.x0, wa.z0);
za(wa.x0, wa.z0, wa.x1, wa.z1); za(wa.x0, wa.z1, wa.x1, wa.z0);
return ya;
}
function qa(sa, ta) {
var ua = Math.cos(ta.rotY || 0), va = Math.sin(ta.rotY || 0), wa = [];
for (var xa = 0; xa + 3 < sa.length; xa += 4) wa.push(ta.x + sa[xa] * ua + sa[xa + 1] * va, ta.z - sa[xa] * va + sa[xa + 1] * ua, ta.x + sa[xa + 2] * ua + sa[xa + 3] * va, ta.z - sa[xa + 2] * va + sa[xa + 3] * ua);
return wa;
}
var ra = {
NIVEIS: e, ORDEM: f, DICAS: g, PADRAO_VISTA: h, ESTILO_SIS: i, PENA_SIMBOLO: j, PENA_CONTORNO: k,
SIMBOLO_MM: l, ESCALA_PADRAO: m,
norm: o, padraoVista: p, daVista: q, representacao: t, classeDaCategoria: v,
simboloConexao: r, simboloAcessorio: s, estiloSistema: w, estiloSeg: x,
unifilar: O, contornoFamilia: P, malhaLinhas: Q, raioPena: R, recortar: S, tamanho: J,
formas: $, estiloPoly: ca, brilho: aa, COR_CONEXAO: ba, siglaPeca: Y, rotuloPeca: Z, rotular: na, simboloFamilia: pa, simboloNoMundo: qa, _sepEixo: ea, _segCruzaCaixa: fa, caixaRot: da
};
a.BimInstNivel = ra;
if (typeof module !== "undefined" && module.exports) module.exports = ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
