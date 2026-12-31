/*RA:03dbe1cea6bfc95894402890e0411cc7:0a7a180879d5a72fc238452b39cfb06b*/
(function (a) {
"use strict";
function b(pa, qa) {
if (a[pa]) return a[pa];
if (typeof require === "function") { try { return require(qa); } catch (ra) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("PerfisAco", "./perfisaco.js"); }
function e(pa, qa) { if (pa == null || pa === "") return qa; var ra = Number(String(pa).replace(",", ".")); return isFinite(ra) ? ra : qa; }
function f(pa) { return typeof pa === "number" && isFinite(pa); }
function g(pa) { return Math.round(pa * 1e6) / 1e6; }
function h(pa) { return pa == null ? pa : JSON.parse(JSON.stringify(pa)); }
function i(pa) { return Array.isArray(pa) ? pa : []; }
function j(pa, qa) { return [pa[0] + qa[0], pa[1] + qa[1], pa[2] + qa[2]]; }
function k(pa, qa) { return [pa[0] - qa[0], pa[1] - qa[1], pa[2] - qa[2]]; }
function l(pa, qa) { return [pa[0] * qa, pa[1] * qa, pa[2] * qa]; }
function m(pa, qa) { return pa[0] * qa[0] + pa[1] * qa[1] + pa[2] * qa[2]; }
function n(pa, qa) { return [pa[1] * qa[2] - pa[2] * qa[1], pa[2] * qa[0] - pa[0] * qa[2], pa[0] * qa[1] - pa[1] * qa[0]]; }
function o(pa) { return Math.sqrt(m(pa, pa)); }
function p(pa) { var qa = o(pa); return qa > 1e-12 ? l(pa, 1 / qa) : null; }
function q(pa) { return Array.isArray(pa) ? [e(pa[0], 0), e(pa[1], 0), e(pa[2], 0)] : (pa ? [e(pa.x, 0), e(pa.y, 0), e(pa.z, 0)] : null); }
function r(pa) { return Array.isArray(pa) && pa.length >= 3 && f(+pa[0]) && f(+pa[1]) && f(+pa[2]); }
function s(pa, qa) { var ra = Math.cos(qa), sa = Math.sin(qa); return [pa[0] * ra + pa[2] * sa, pa[1], -pa[0] * sa + pa[2] * ra]; }
function t(pa) { return Math.atan2(-pa[2], pa[0]); }
var u = [0, 1, 0];
var v = {
pilar: { id: "pilar", rotulo: "Pilar", papel: "Pilar", ifc: "IFCCOLUMN", cliques: 1, perfil: "W250X32.7", just: "centro", lado: "centro", aco: "ASTM A572 Gr.50" },
viga: { id: "viga", rotulo: "Viga", papel: "Viga", ifc: "IFCBEAM", cliques: 2, perfil: "W250X25.3", just: "topo", lado: "centro", aco: "ASTM A572 Gr.50" },
diagonal: { id: "diagonal", rotulo: "Diagonal / contraventamento", papel: "Contraventamento", ifc: "IFCMEMBER", cliques: 2, perfil: "L51X51X4.8", just: "centro", lado: "centro", aco: "ASTM A36" },
terca: { id: "terca", rotulo: "Terça / travessa", papel: "Terça", ifc: "IFCMEMBER", cliques: 2, perfil: "Ue 150 x 60 x 20 x 3,00", just: "base", lado: "centro", aco: "ASTM A36" },
chapa: { id: "chapa", rotulo: "Chapa", papel: "Chapa", ifc: "IFCPLATE", cliques: 2, t: 0.0125, aco: "ASTM A36" }
};
var w = { topo: 1, centro: 0, base: -1 };
var x = { direita: 1, centro: 0, esquerda: -1 };
function y(pa) { var qa = String(pa == null ? "" : pa).toUpperCase(); return typeof qa.normalize === "function" ? qa.normalize("NFD").replace(/[̀-ͯ]/g, "") : qa; }
function z(pa) { return y(pa).replace(/[×*]/g, "X").replace(/,/g, ".").replace(/\s+/g, ""); }
function A(pa) {
var qa = d(); if (!qa) return false;
var ra = qa.paraPerfil(pa); if (!ra) return false;
if (ra.forma === "frio") return /^(Ue|U|Z90|Z|L|Cr)$/.test(String(ra.tipoFrio));
return true;
}
var B = null;
function C() {
if (B) return B;
var pa = d(), qa = [];
if (!pa) return qa;
pa.SERIES.forEach(function (ra) {
pa.listar(ra.id).forEach(function (sa) {
if (!A(sa)) return;
var ta = pa.obter(sa) || {};
qa.push({ nome: sa, serie: ra.id, rotuloSerie: ra.rotulo, fabricante: ta.fabricante || ra.fabricante || "", forma: ra.forma, tipoFrio: ra.tipoFrio || ta.tipoFrio || "",
massa: f(ta.massa) ? ta.massa : null, chave: z(sa), chaveSerie: y(ra.id + " " + ra.rotulo + " " + (ta.fabricante || ra.fabricante || "")) });
});
});
B = qa;
return qa;
}
var D = { TUBO: ["HSS", "TUBO", "TC", "TQ", "TR"], CANTONEIRA: ["L —", "CANTONEIRA"], BARRA: ["BARRA"], VIGA: ["W", "VS", "VE"], COLUNA: ["CS", "CVS", "CE"] };
function E(pa, qa) {
qa = qa || {};
var ra = qa.limite || 40, sa = C(), ta = y(pa).trim();
if (!ta) return sa.slice(0, ra);
var ua = ta.split(/\s+/).filter(Boolean), va = z(pa), wa = [], xa = [];
sa.forEach(function (ya) {
if (qa.forma && ya.forma !== qa.forma) return;
var za = ua.every(function (Aa) {
var Ba = z(Aa);
if (ya.chave.indexOf(Ba) >= 0 || ya.chaveSerie.indexOf(Aa) >= 0) return true;
var Ca = D[Aa]; return !!(Ca && Ca.some(function (Da) { return ya.chaveSerie.indexOf(Da) >= 0; }));
}) || ya.chave.indexOf(va) >= 0;
if (!za) return;
(ya.chave.indexOf(va) === 0 ? wa : xa).push(ya);
});
return wa.concat(xa).slice(0, ra);
}
function F(pa) {
var qa = d(); if (!qa || !pa) return null;
var ra = qa.obter(pa); if (!ra) return null;
return A(ra.nome) ? ra.nome : null;
}
function G(pa) {
var qa = c(), ra = qa && qa.secao ? qa.secao(pa) : null;
if (ra && ra.ok) return { alt: ra.alt, larg: ra.larg, rotulo: ra.rotulo };
return null;
}
function H(pa, qa) {
var ra = c(); if (!ra || !pa || !pa.metal) return pa;
qa = g(e(qa, 0));
if (Math.abs(qa) < 1e-9) return pa;
var sa = pa.metal, ta = [pa.cx, pa.cy, pa.cz], ua = j(ta, q(sa.o)), va = [];
ra.solidos(pa).forEach(function (Ca) { Ca.poli.forEach(function (Da) { va.push(Ca.ponto(Da[0], Da[1], Ca.z0)); va.push(Ca.ponto(Da[0], Da[1], Ca.z1)); }); });
if (!va.length) return pa;
var wa = [Infinity, Infinity, Infinity], xa = [-Infinity, -Infinity, -Infinity];
va.forEach(function (Ca) { var Da = s(k(Ca, ua), -qa); for (var Ea = 0; Ea < 3; Ea++) { if (Da[Ea] < wa[Ea]) wa[Ea] = Da[Ea]; if (Da[Ea] > xa[Ea]) xa[Ea] = Da[Ea]; } });
var ya = [(wa[0] + xa[0]) / 2, (wa[1] + xa[1]) / 2, (wa[2] + xa[2]) / 2], za = j(ua, s(ya, qa));
var Aa = h(pa), Ba = Aa.metal;
Ba.ex = ra.vet.O3(s(q(sa.ex), -qa)); Ba.ey = ra.vet.O3(s(q(sa.ey), -qa)); Ba.o = ra.vet.O3(l(ya, -1));
Aa.rotY = qa; Aa.cx = g(za[0]); Aa.cy = g(za[1]); Aa.cz = g(za[2]);
Aa.comprimento = g(Math.max(0.001, xa[0] - wa[0])); Aa.altura = g(Math.max(0.001, xa[1] - wa[1])); Aa.espessura = g(Math.max(0.001, xa[2] - wa[2]));
return Aa;
}
function I(pa, qa, ra) {
var sa = p(k(qa, pa)); if (!sa) return null;
var ta = Math.abs(m(sa, u)) > 0.999 ? [1, 0, 0] : p(k(u, l(sa, m(u, sa))));
ta = p(k(ta, l(sa, m(ta, sa))));
var ua = n(sa, ta), va = e(ra, 0) * Math.PI / 180;
var wa = p(j(l(ta, Math.cos(va)), l(ua, Math.sin(va)))), xa = n(sa, wa);
return { X: sa, Y: wa, Z: xa, Y0: ta, Z0: ua };
}
function J(pa, qa, ra) {
var sa = I(pa, qa, 0); if (!sa || !ra) return 0;
var ta = Math.atan2(m(ra, sa.Z0), m(ra, sa.Y0)) * 180 / Math.PI;
return Math.round(ta * 1e4) / 1e4;
}
function K(pa, qa, ra) {
ra = ra || {};
var sa = c(), ta = d(); if (!sa || !ta) return { erro: "Os motores da metálica (js/metalpeca.js, js/perfisaco.js) não carregaram." };
pa = q(pa); qa = q(qa);
if (!pa || !qa || !r(pa) || !r(qa)) return { erro: "Pontos inválidos." };
var ua = o(k(qa, pa)); if (!(ua > 0.01)) return { erro: "Os dois pontos são o mesmo: clique o fim da peça mais longe do início." };
if (ua > 60) return { erro: "Peça com mais de 60 m: divida em trechos." };
var va = v[ra.ferr] || v.viga;
var wa = ra.perfil && ra.perfil.forma ? h(ra.perfil) : (ra.cat ? ta.paraPerfil(F(ra.cat) || ra.cat) : null);
if (!wa) return { erro: "Perfil não encontrado no catálogo: " + (ra.cat || "?") + "." };
if (wa.forma === "frio" && !/^(Ue|U|Z90|Z|L|Cr)$/.test(String(wa.tipoFrio))) return { erro: "Perfil formado a frio " + wa.tipoFrio + ": o 3D desenha Ue, U, Z, Ze, L e cartola." };
var xa = G(wa); if (!xa) return { erro: "A seção do perfil " + (wa.cat || wa.forma) + " não fecha." };
var ya = I(pa, qa, ra.giro); if (!ya) return { erro: "Pontos inválidos." };
var za = w[ra.just] != null ? w[ra.just] : w[va.just || "centro"], Aa = x[ra.lado] != null ? x[ra.lado] : 0;
var Ba = M(ra.recuo), Ca = pa, Da = ua;
if (Ba) { Ca = j(pa, l(ya.X, Ba.a)); Da = ua - Ba.a - Ba.b; if (!(Da > 0.01)) return { erro: "O recuo das pontas (" + ja(Ba.a + Ba.b, 3) + " m) não deixa peça: os pilares estão perto demais." }; if (Da > 60) return { erro: "Peça com mais de 60 m: divida em trechos." }; }
var Ea = j(l(ya.Y, -za * xa.alt / 2), l(ya.Z, -Aa * xa.larg / 2));
var Fa = j(Ca, Ea), Ga = ya.X;
if (ra.espelhar) { Fa = j(Fa, l(Ga, Da)); Ga = l(Ga, -1); }
var Ha = sa.perfil({ origem: Fa, ex: Ga, ey: ya.Y, perfil: wa, L: Da, papel: ra.papel || va.papel, ifc: ra.ifc || va.ifc, aco: ra.aco || va.aco, nome: ra.nome });
if (Ha.erro) return Ha;
if (ra.eixoCG) {
var Ia = L(Ha, Ca, Ga);
if (Ia && o(Ia) > 1e-5) { Fa = k(Fa, Ia); Ha = sa.perfil({ origem: Fa, ex: Ga, ey: ya.Y, perfil: wa, L: Da, papel: ra.papel || va.papel, ifc: ra.ifc || va.ifc, aco: ra.aco || va.aco, nome: ra.nome }); if (Ha.erro) return Ha; }
}
var Ja = Math.abs(m(ya.X, u)) > 0.999;
var Ka = Ja ? t(ya.Y) : t(ya.X);
if (Ja && Math.abs(ya.Y[1]) > 0.999) Ka = 0;
Ha = H(Ha, Ka);
var La = ra.livre && (ra.livre.a || ra.livre.b) ? { a: !!ra.livre.a || undefined, b: !!ra.livre.b || undefined } : null;
if (La) { if (!La.a) delete La.a; if (!La.b) delete La.b; }
Ha.metal.cria = O(Ha, ra.ferr || va.id, pa, qa, { eixoCG: ra.eixoCG ? true : null, giro: e(ra.giro, 0), just: ra.just || va.just || "centro", lado: ra.lado || "centro", espelhar: !!ra.espelhar, nivel: ra.nivel || null, recuo: Ba, vp: ra.vp ? h(ra.vp) : null,
livre: La, servico: ra.servico && typeof ra.servico === "object" ? h(ra.servico) : null, balanco: ra.balanco && typeof ra.balanco === "object" ? h(ra.balanco) : null });
if (ra.vp && ra.vp.calc) Ha.metal.calc = h(ra.vp.calc);
return Ha;
}
function L(pa, qa, ra) {
var sa = c(), ta = 0, ua = [0, 0, 0];
try {
sa.solidos(pa).forEach(function (xa) {
var ya = xa.poli.map(function (Ga) { return xa.ponto(Ga[0], Ga[1], xa.z0); }), za = ya[0];
for (var Aa = 1; Aa + 1 < ya.length; Aa++) { var Ba = k(ya[Aa], za), Ca = k(ya[Aa + 1], za), Da = n(Ba, Ca), Ea = m(Da, ra) / 2; ta += Ea; for (var Fa = 0; Fa < 3; Fa++) ua[Fa] += Ea * (za[Fa] + ya[Aa][Fa] + ya[Aa + 1][Fa]) / 3; }
});
} catch (xa) { return null; }
if (!(Math.abs(ta) > 1e-12)) return null;
var va = [ua[0] / ta, ua[1] / ta, ua[2] / ta], wa = k(va, qa);
return k(wa, l(ra, m(wa, ra)));
}
function M(pa) {
if (!pa || typeof pa !== "object") return null;
var qa = { a: g(e(pa.a, 0)), b: g(e(pa.b, 0)) };
return Math.abs(qa.a) > 1e-9 || Math.abs(qa.b) > 1e-9 ? qa : null;
}
function N(pa, qa, ra, sa) {
var ta = Q(pa), ua = c(); if (!ta || !ua || !qa || !qa.metal) return null;
var va = ua.quadro(pa), wa = p(k(ta.b, ta.a)); if (!wa) return null;
var xa = m(k(va.O, ta.a), wa), ya = o(k(ta.b, ta.a));
var za = xa <= ya / 2 ? "a" : "b", Aa = ra === "fim" ? (za === "a" ? "b" : "a") : za;
var Ba = h(ta.cr), Ca = { a: e(Ba.recuo && Ba.recuo.a, 0), b: e(Ba.recuo && Ba.recuo.b, 0) };
Ca[Aa] = g(Ca[Aa] - e(sa, 0)); Ba.recuo = Ca;
var Da = [e(qa.cx, 0), e(qa.cy, 0), e(qa.cz, 0)], Ea = e(qa.rotY, 0);
Ba.a = P(s(k(ta.a, Da), -Ea)); Ba.b = P(s(k(ta.b, Da), -Ea));
return Ba;
}
function O(pa, qa, ra, sa, ta) {
var ua = [pa.cx, pa.cy, pa.cz], va = e(pa.rotY, 0);
var wa = { v: 1, ferr: qa, a: P(s(k(ra, ua), -va)), b: P(s(k(sa, ua), -va)) };
Object.keys(ta || {}).forEach(function (xa) { if (ta[xa] != null) wa[xa] = ta[xa]; });
return wa;
}
function P(pa) { return [g(pa[0]), g(pa[1]), g(pa[2])]; }
function Q(pa) {
var qa = pa && pa.metal && pa.metal.cria; if (!qa || !Array.isArray(qa.a) || !Array.isArray(qa.b)) return null;
var ra = [e(pa.cx, 0), e(pa.cy, 0), e(pa.cz, 0)], sa = e(pa.rotY, 0);
return { a: j(ra, s(q(qa.a), sa)), b: j(ra, s(q(qa.b), sa)), cr: qa };
}
function R(pa, qa) {
qa = qa || {};
pa = q(pa); if (!pa) return { erro: "Ponto inválido." };
var ra = e(qa.base, pa[1]), sa = qa.topo != null ? e(qa.topo, NaN) : ra + e(qa.altura, 3);
if (!f(ra) || !f(sa)) return { erro: "Base e topo do pilar precisam de cota." };
if (!(sa - ra > 0.05)) return { erro: "O topo do pilar tem de ficar acima da base (" + ja(ra) + " m)." };
var ta = {}; Object.keys(qa).forEach(function (ua) { ta[ua] = qa[ua]; }); ta.ferr = "pilar";
return K([pa[0], ra, pa[2]], [pa[0], sa, pa[2]], ta);
}
function S(pa, qa, ra, sa) {
sa = sa || {};
var ta = c(); if (!ta) return { erro: "O motor de peças (js/metalpeca.js) não carregou." };
pa = q(pa); qa = q(qa); if (!pa || !qa) return { erro: "Pontos inválidos." };
var ua = ra && r(ra.o) && r(ra.u) && r(ra.v) ? ra : { o: [0, pa[1], 0], u: [1, 0, 0], v: [0, 0, -1] };
var va = p(q(ua.u)), wa = p(q(ua.v)); if (!va || !wa) return { erro: "Plano de trabalho inválido." };
var xa = q(ua.o), ya = k(pa, xa), za = k(qa, xa);
var Aa = m(ya, va), Ba = m(ya, wa), Ca = m(za, va), Da = m(za, wa);
var Ea = Math.abs(Ca - Aa), Fa = Math.abs(Da - Ba);
if (!(Ea > 0.005) || !(Fa > 0.005)) return { erro: "Chapa: os dois cantos têm de formar um retângulo (mínimo 5 mm de cada lado)." };
var Ga = e(sa.t, v.chapa.t); if (!(Ga > 0.0005 && Ga < 0.3)) return { erro: "Espessura da chapa entre 0,5 mm e 300 mm." };
var Ha = n(va, wa), Ia = sa.lado === "abaixo" ? -Ga : (sa.lado === "centro" ? -Ga / 2 : 0);
var Ja = j(j(j(xa, l(va, Math.min(Aa, Ca))), l(wa, Math.min(Ba, Da))), l(Ha, Ia));
var Ka = m(ya, Ha); Ja = j(Ja, l(Ha, Ka));
var La = ta.chapa({ origem: Ja, ex: va, ey: wa, t: Ga, ret: { L: Ea, B: Fa }, aco: sa.aco || v.chapa.aco, papel: sa.papel || "Chapa", nome: sa.nome });
if (La.erro) return La;
var Ma = Math.abs(va[1]) < 0.999 ? t(va) : t(wa);
La = H(La, Ma);
La.metal.cria = O(La, "chapa", pa, qa, { t: Ga, lado: sa.lado || "acima", nivel: sa.nivel || null });
return La;
}
function T(pa) {
var qa = c(), ra = Q(pa);
if (ra) return { a: ra.a, b: ra.b, giro: e(ra.cr.giro, 0), just: ra.cr.just || "centro", lado: ra.cr.lado || "centro", espelhar: !!ra.cr.espelhar, ferr: ra.cr.ferr, nivel: ra.cr.nivel || null, recuo: M(ra.cr.recuo), vp: ra.cr.vp || null,
livre: ra.cr.livre || null, servico: ra.cr.servico || null, balanco: ra.cr.balanco || null, eixoCG: !!ra.cr.eixoCG };
var sa = qa.quadro(pa), ta = e(pa.metal.L, 0), ua = sa.O, va = j(sa.O, l(sa.X, ta));
return { a: ua, b: va, giro: J(ua, va, sa.Y), just: "centro", lado: "centro", espelhar: false, ferr: null, nivel: null, legado: true };
}
function U(pa, qa) {
qa = qa || {};
var ra = c(); if (!ra || !pa || pa.tipo !== "metal" || !pa.metal) return { erro: "Esta peça não é uma peça metálica criada aqui." };
var sa = pa.metal, ta;
if (sa.kind === "perfil") {
var ua = T(pa), va = ua.a.slice(), wa = ua.b.slice();
if (r(qa.a) && r(qa.b)) { va = q(qa.a); wa = q(qa.b); }
var xa = p(k(wa, va)) || [1, 0, 0];
var ya = ua.recuo ? ua.recuo.a + ua.recuo.b : 0;
if (qa.comprimento != null) { var za = e(qa.comprimento, NaN); if (!(za > 0.01 && za <= 60)) return { erro: "Comprimento entre 1 cm e 60 m." }; wa = j(va, l(xa, za + ya)); }
var Aa = Math.abs(xa[1]) > 0.999;
if (qa.base != null && Aa) { var Ba = e(qa.base, NaN); if (!f(Ba)) return { erro: "Cota da base inválida." }; var Ca = va[1] <= wa[1] ? va : wa; Ca[1] = Ba; }
if (qa.topo != null && Aa) { var Da = e(qa.topo, NaN); if (!f(Da)) return { erro: "Cota do topo inválida." }; var Ea = va[1] <= wa[1] ? wa : va; Ea[1] = Da; }
if (qa.elevacao != null && !Aa) { var Fa = e(qa.elevacao, NaN) - Math.max(va[1], wa[1]); if (!f(Fa)) return { erro: "Elevação inválida." }; va[1] += Fa; wa[1] += Fa; }
var Ga = [e(qa.dx, 0), e(qa.dy, 0), e(qa.dz, 0)]; va = j(va, Ga); wa = j(wa, Ga);
if (Aa && !(Math.abs(wa[1] - va[1]) > 0.05)) return { erro: "O topo do pilar tem de ficar acima da base." };
var Ha = qa.cat != null ? F(qa.cat) : null;
if (qa.cat != null && !Ha) return { erro: "Perfil não encontrado no catálogo: " + qa.cat + "." };
ta = K(va, wa, { ferr: ua.ferr || (Aa ? "pilar" : "viga"), cat: Ha, perfil: Ha ? null : sa.perfil, giro: qa.giro != null ? e(qa.giro, 0) : ua.giro,
just: qa.just || ua.just, lado: qa.lado || ua.lado, espelhar: qa.espelhar != null ? !!qa.espelhar : ua.espelhar, papel: sa.papel, ifc: pa.ifc, aco: qa.aco || sa.aco, nivel: qa.nivel !== undefined ? qa.nivel : ua.nivel,
recuo: ua.recuo, vp: ua.vp, eixoCG: ua.eixoCG, livre: qa.livre !== undefined ? qa.livre : ua.livre, servico: qa.servico !== undefined ? qa.servico : ua.servico, balanco: ua.balanco });
if (ta.erro) return ta;
if (ua.legado) delete ta.metal.cria.ferr;
if (sa.furos && sa.furos.length) ta.metal.furos = h(sa.furos);
if (sa.cortes && Object.keys(sa.cortes).length && qa.comprimento == null) ta.metal.cortes = h(sa.cortes);
if (sa.xRef) ta.metal.xRef = sa.xRef;
if (sa.furos || sa.cortes || sa.xRef) ra.recalc(ta);
} else if (sa.kind === "chapa") {
var Ia = ra.quadro(pa), Ja = sa.contorno || [], Ka = Ja.map(function (Xa) { return Xa.u; }), La = Ja.map(function (Xa) { return Xa.v; });
var Ma = Math.max.apply(null, Ka) - Math.min.apply(null, Ka), Na = Math.max.apply(null, La) - Math.min.apply(null, La);
var Oa = Ja.length === 4 && Math.abs(Math.abs(ra.pol.area(ra.pol.uv(Ja))) - Ma * Na) < 1e-9;
var Pa = qa.L != null ? e(qa.L, NaN) : Ma, Qa = qa.B != null ? e(qa.B, NaN) : Na, Ra = qa.t != null ? e(qa.t, NaN) : sa.t;
if ((qa.L != null || qa.B != null) && !Oa) return { erro: "Só a chapa retangular muda de medida por aqui: use a Chapa paramétrica." };
if (!(Pa > 0.005 && Qa > 0.005)) return { erro: "Medidas da chapa maiores que 5 mm." };
var Sa = j(Ia.O, [e(qa.dx, 0), e(qa.dy, 0), e(qa.dz, 0)]);
var Ta = Oa ? { ret: { L: Pa, B: Qa } } : { contorno: Ja.map(function (Xa) { return [Xa.u, Xa.v]; }) };
ta = ra.chapa({ origem: Sa, ex: Ia.X, ey: Ia.Y, t: Ra, ret: Ta.ret, contorno: Ta.contorno, furos: sa.furos, recortes: (sa.recortes || []).map(function (Xa) { return Xa.pts; }), aco: qa.aco || sa.aco, papel: sa.papel, borda: sa.borda });
if (ta.erro) return ta;
var Ua = Math.abs(Ia.X[1]) < 0.999 ? t(Ia.X) : t(Ia.Y);
ta = H(ta, Ua);
var Va = Q(pa);
if (Va) { var Wa = h(Va.cr); ta.metal.cria = O(ta, "chapa", j(Va.a, [e(qa.dx, 0), e(qa.dy, 0), e(qa.dz, 0)]), j(Va.b, [e(qa.dx, 0), e(qa.dy, 0), e(qa.dz, 0)]), { t: Ra, lado: Wa.lado, nivel: Wa.nivel }); }
} else return { erro: "Esta peça (" + sa.kind + ") não se edita por aqui." };
return { caixa: ta };
}
function V(pa, qa) { return { op: "metalAjustar", id: pa, caixa: qa }; }
function W(pa, qa) {
qa = qa || {};
var ra = c(), sa = [], ta = [], ua = e(qa.y, 0), va = {};
i(qa.excluir).forEach(function (Aa) { va[String(Aa)] = 1; });
i(pa && pa.caixas).forEach(function (Aa) {
if (!Aa || va[String(Aa.id)]) return;
var Ba = null;
if (Aa.tipo === "metal" && Aa.metal) {
if (Aa.metal.kind === "chapa" && ra) {
var Ca = ra.quadro(Aa), Da = i(Aa.metal.contorno);
var Ea = [0, 0, 0];
var Fa = Aa.metal.lig ? true : undefined;
Da.forEach(function (Qa) { var Ra = j(j(Ca.O, l(Ca.X, e(Qa.u, 0))), l(Ca.Y, e(Qa.v, 0))); sa.push({ p: Ra, tipo: "fim", id: Aa.id, lig: Fa }); Ea = j(Ea, Ra); });
if (Da.length) sa.push({ p: l(Ea, 1 / Da.length), tipo: "centro", id: Aa.id, lig: Fa });
return;
}
if (Aa.metal.kind !== "perfil") return;
Ba = ra ? ra.membro(Aa) : null;
} else if ((Aa.tipo === "pilar" || Aa.tipo === "viga") && ra) {
Ba = Aa.perfil ? ra.membro(Aa) : null;
if (!Ba) {
var Ga = e(Aa.altura, 0), Ha;
if (Aa.tipo === "pilar") { Ha = [e(Aa.cx, 0), e(Aa.cy, 0) - Ga / 2, e(Aa.cz, 0)]; Ba = { id: Aa.id, P0: Ha, X: [0, 1, 0], L: Ga }; }
else {
var Ia = Math.cos(e(Aa.rotY, 0)), Ja = Math.sin(e(Aa.rotY, 0)), Ka = e(Aa.comprimento, 0), La = e(Aa.cy, 0) + Ga / 2;
Ba = { id: Aa.id, P0: [e(Aa.cx, 0) - Ka / 2 * Ia, La, e(Aa.cz, 0) + Ka / 2 * Ja], X: [Ia, 0, -Ja], L: Ka };
}
}
}
if (!Ba || !(Ba.L > 0)) return;
var Ma = Ba.P0, Na = j(Ba.P0, l(Ba.X, Ba.L)), Oa = Aa.metal && Aa.metal.lig ? true : undefined;
var Pa = Aa.metal && Aa.metal.cria && M(Aa.metal.cria.recuo) ? Q(Aa) : null;
if (Pa) { Ma = Pa.a; Na = Pa.b; }
sa.push({ p: Ma, tipo: "fim", id: Aa.id, lig: Oa }, { p: Na, tipo: "fim", id: Aa.id, lig: Oa }, { p: l(j(Ma, Na), 0.5), tipo: "meio", id: Aa.id, lig: Oa });
ta.push({ a: Ma, b: Na, id: Aa.id, k: "barra" });
});
var wa = i(pa && pa.eixos);
wa.forEach(function (Aa) {
if (!Aa) return;
var Ba = [e(Aa.x0, 0), ua, e(Aa.z0, 0)], Ca = [e(Aa.x1, 0), ua, e(Aa.z1, 0)];
sa.push({ p: Ba, tipo: "fim", id: Aa.id, eixo: true }, { p: Ca, tipo: "fim", id: Aa.id, eixo: true });
ta.push({ a: Ba, b: Ca, id: Aa.id, k: "eixo" });
});
for (var xa = 0; xa < wa.length; xa++) for (var ya = xa + 1; ya < wa.length; ya++) {
var za = X(wa[xa], wa[ya]); if (za) sa.push({ p: [za[0], ua, za[1]], tipo: "intersecao", id: wa[xa].id + "×" + wa[ya].id, eixo: true, nomes: [wa[xa].nome, wa[ya].nome] });
}
return { pontos: sa, linhas: ta };
}
function X(pa, qa) {
var ra = e(pa.x0, 0), sa = e(pa.z0, 0), ta = e(pa.x1, 0), ua = e(pa.z1, 0), va = e(qa.x0, 0), wa = e(qa.z0, 0), xa = e(qa.x1, 0), ya = e(qa.z1, 0);
var za = ta - ra, Aa = ua - sa, Ba = xa - va, Ca = ya - wa, Da = za * Ca - Aa * Ba;
if (Math.abs(Da) < 1e-10) return null;
var Ea = va - ra, Fa = wa - sa, Ga = (Ea * Ca - Fa * Ba) / Da, Ha = (Ea * Aa - Fa * za) / Da, Ia = 1e-9;
if (Ga < -Ia || Ga > 1 + Ia || Ha < -Ia || Ha > 1 + Ia) return null;
return [g(ra + za * Ga), g(sa + Aa * Ga)];
}
var Y = { fim: 0, intersecao: 0, meio: 0, centro: 0, perpendicular: 1, proximo: 3, grade: 4 };
var Z = { fim: 0, intersecao: 1, meio: 2, centro: 3, perpendicular: 4, proximo: 7, grade: 8 };
function _(pa, qa) {
if (!pa || !pa.length) return null;
function ra(xa) { return Y[xa.tipo] + (xa.lig ? 1 : 0); }
var sa = Infinity; pa.forEach(function (xa) { if (ra(xa) < sa) sa = ra(xa); });
var ta = pa.filter(function (xa) { return ra(xa) === sa; }), ua = Infinity;
ta.forEach(function (xa) { if (xa.d < ua) ua = xa.d; });
var va = 0.3 * e(qa, 14);
var wa = ta.filter(function (xa) { return xa.d <= ua + va + 1e-9; });
wa.sort(function (xa, ya) { return (Z[xa.tipo] - Z[ya.tipo]) || (xa.d - ya.d); });
return wa[0];
}
function $(pa, qa, ra, sa) {
sa = sa || {};
if (!pa || !qa || typeof ra !== "function") return null;
var ta = e(sa.tol, 14), ua = sa.tipos || null, va = [];
function wa(za) { return !ua || ua[za] !== false; }
function xa(za, Aa, Ba) {
if (!wa(Aa)) return;
var Ca = ra(za); if (!Ca || Ca.atras || !f(Ca.x) || !f(Ca.y)) return;
var Da = Math.sqrt((Ca.x - pa.x) * (Ca.x - pa.x) + (Ca.y - pa.y) * (Ca.y - pa.y)); if (Da > ta) return;
var Ea = { p: [g(za[0]), g(za[1]), g(za[2])], tipo: Aa, d: Da };
if (Ba) Object.keys(Ba).forEach(function (Fa) { Ea[Fa] = Ba[Fa]; });
va.push(Ea);
}
i(qa.pontos).forEach(function (za) { xa(za.p, za.tipo, za.lig ? { id: za.id, eixo: !!za.eixo, lig: true } : { id: za.id, eixo: !!za.eixo }); });
var ya = sa.ref && r(sa.ref) ? sa.ref : null;
i(qa.linhas).forEach(function (za) {
var Aa = k(za.b, za.a), Ba = m(Aa, Aa); if (Ba < 1e-12) return;
if (ya) { var Ca = m(k(ya, za.a), Aa) / Ba; if (Ca > 1e-6 && Ca < 1 - 1e-6) { var Da = j(za.a, l(Aa, Ca)); if (o(k(Da, ya)) > 1e-4) xa(Da, "perpendicular", { id: za.id }); } }
var Ea = sa.raio ? aa(sa.raio, za.a, za.b) : ba(pa, za.a, za.b, ra);
if (Ea) xa(Ea, "proximo", { id: za.id });
});
return _(va, ta);
}
function aa(pa, qa, ra) {
var sa = q(pa.origem), ta = p(q(pa.direcao)); if (!sa || !ta) return null;
var ua = k(ra, qa), va = k(qa, sa), wa = m(ua, ua), xa = m(ua, ta), ya = m(ta, ta), za = m(ua, va), Aa = m(ta, va), Ba = wa * ya - xa * xa;
if (wa < 1e-12 || Math.abs(Ba) < 1e-12) return null;
var Ca = (xa * Aa - ya * za) / Ba; Ca = Math.max(0, Math.min(1, Ca));
return j(qa, l(ua, Ca));
}
function ba(pa, qa, ra, sa) {
var ta = sa(qa), ua = sa(ra); if (!ta || !ua || ta.atras || ua.atras) return null;
var va = ua.x - ta.x, wa = ua.y - ta.y, xa = va * va + wa * wa; if (xa < 1e-9) return null;
var ya = Math.max(0, Math.min(1, ((pa.x - ta.x) * va + (pa.y - ta.y) * wa) / xa));
return j(qa, l(k(ra, qa), ya));
}
function ca(pa, qa) {
if (!pa) return qa || null; if (!qa) return pa;
var ra = f(pa.classe) ? pa.classe : (Y[pa.tipo] != null ? Y[pa.tipo] : 9), sa = f(qa.classe) ? qa.classe : (Y[qa.tipo] != null ? Y[qa.tipo] : 9);
if (ra !== sa) return ra < sa ? pa : qa;
return e(pa.d, 0) <= e(qa.d, 0) ? pa : qa;
}
function da(pa, qa, ra, sa, ta) {
pa = q(pa); if (!pa || !(e(ra, 0) > 0)) return null;
var ua = e(ra, 0), va = ta && r(ta.u) && r(ta.v) ? ta : { u: [1, 0, 0], v: [0, 0, -1] };
var wa = p(q(va.u)), xa = p(q(va.v)), ya;
if (sa != null && f(e(sa, NaN))) { var za = e(sa, 0) * Math.PI / 180; ya = j(l(wa, Math.cos(za)), l(xa, Math.sin(za))); }
else if (qa) { var Aa = p(n(wa, xa)) || [0, 1, 0], Ba = k(q(qa), pa); ya = p(k(Ba, l(Aa, m(Ba, Aa)))); }
if (!ya) ya = wa;
return P(j(pa, l(ya, ua)));
}
function ea(pa, qa, ra) {
pa = q(pa); qa = q(qa); if (!pa || !qa) return { dist: 0, graus: 0 };
var sa = ra && r(ra.u) && r(ra.v) ? ra : { u: [1, 0, 0], v: [0, 0, -1] }, ta = k(qa, pa);
var ua = Math.atan2(m(ta, q(sa.v)), m(ta, q(sa.u))) * 180 / Math.PI; if (ua < 0) ua += 360;
return { dist: g(o(ta)), graus: Math.round(ua * 100) / 100 % 360 };
}
function fa(pa) {
var qa = String(pa == null ? "" : pa).trim(); if (!qa) return [];
var ra = [], sa = true;
qa.split(/[;\s]+/).filter(Boolean).forEach(function (ta) {
var ua = /^(\d+)\s*[x×*]\s*(\d+(?:[.,]\d+)?)$/i.exec(ta), va, wa;
if (ua) { va = parseInt(ua[1], 10); wa = e(ua[2], NaN); if (!(va >= 1 && va <= 200 && wa > 0.05)) { sa = false; return; } for (var xa = 0; xa < va; xa++) ra.push(wa); return; }
wa = e(ta, NaN); if (!(wa > 0.05)) { sa = false; return; } ra.push(wa);
});
return sa && ra.length <= 200 ? ra : null;
}
function ga(pa) { var qa = []; for (var ra = 0; ra < 26; ra++) { var sa = String.fromCharCode(65 + ra); if (sa !== "I" && sa !== "O") qa.push(sa); } if (pa < qa.length) return qa[pa]; return qa[Math.floor(pa / qa.length) - 1] + qa[pa % qa.length]; }
function ha(pa) {
pa = pa || {};
var qa = e(pa.x0, 0), ra = e(pa.z0, 0), sa = e(pa.ext, 1.5), ta = [0], ua = [0];
i(pa.espX).forEach(function (Aa) { ta.push(ta[ta.length - 1] + e(Aa, 0)); });
i(pa.espZ).forEach(function (Aa) { ua.push(ua[ua.length - 1] + e(Aa, 0)); });
var va = ta[ta.length - 1], wa = ua[ua.length - 1], xa = [];
if (va <= 0 && wa <= 0) return [];
var ya = Math.max(1, Math.round(e(pa.numero1, 1))), za = Math.max(0, Math.round(e(pa.letra1, 0)));
ta.forEach(function (Aa, Ba) { xa.push({ x0: g(qa + Aa), z0: g(ra - sa), x1: g(qa + Aa), z1: g(ra + wa + sa), nome: String(ya + Ba) }); });
ua.forEach(function (Aa, Ba) { xa.push({ x0: g(qa - sa), z0: g(ra + Aa), x1: g(qa + va + sa), z1: g(ra + Aa), nome: ga(za + Ba) }); });
return xa;
}
function ia(pa, qa) {
qa = qa || {};
var ra = e(qa.afast, 1.0), sa = [];
i(pa).forEach(function (ua) {
var va = [e(ua.x1, 0) - e(ua.x0, 0), e(ua.z1, 0) - e(ua.z0, 0)], wa = Math.sqrt(va[0] * va[0] + va[1] * va[1]); if (wa < 0.05) return;
var xa = [va[0] / wa, va[1] / wa]; if (xa[0] < -1e-9 || (Math.abs(xa[0]) < 1e-9 && xa[1] < 0)) xa = [-xa[0], -xa[1]];
var ya = sa.filter(function (za) { return Math.abs(za.u[0] * xa[1] - za.u[1] * xa[0]) < 1e-3; })[0];
if (!ya) { ya = { u: xa, n: [-xa[1], xa[0]], itens: [] }; sa.push(ya); }
ya.itens.push(ua);
});
var ta = [];
sa.forEach(function (ua) {
if (ua.itens.length < 2) return;
var va = ua.itens.map(function (Aa) {
var Ba = [e(Aa.x0, 0), e(Aa.z0, 0)], Ca = [e(Aa.x1, 0), e(Aa.z1, 0)];
var Da = Ba[0] * ua.n[0] + Ba[1] * ua.n[1], Ea = Ba[0] * ua.u[0] + Ba[1] * ua.u[1], Fa = Ca[0] * ua.u[0] + Ca[1] * ua.u[1];
return { e: Aa, s: Da, t0: Math.min(Ea, Fa) };
}).sort(function (Aa, Ba) { return Aa.s - Ba.s; });
var wa = Math.min.apply(null, va.map(function (Aa) { return Aa.t0; })) - ra;
function xa(Aa, Ba) { return [g(ua.n[0] * Aa + ua.u[0] * Ba), g(ua.n[1] * Aa + ua.u[1] * Ba)]; }
for (var ya = 1; ya < va.length; ya++) {
var za = va[ya].s - va[ya - 1].s; if (za < 1e-4) continue;
ta.push({ a: xa(va[ya - 1].s, wa), b: xa(va[ya].s, wa), valor: g(za), de: va[ya - 1].e.nome, ate: va[ya].e.nome });
}
if (va.length > 2) ta.push({ a: xa(va[0].s, wa - ra * 0.8), b: xa(va[va.length - 1].s, wa - ra * 0.8), valor: g(va[va.length - 1].s - va[0].s), de: va[0].e.nome, ate: va[va.length - 1].e.nome, total: true });
});
return ta;
}
function ja(pa, qa) { return (Math.round(e(pa, 0) * Math.pow(10, qa == null ? 2 : qa)) / Math.pow(10, qa == null ? 2 : qa)).toFixed(qa == null ? 2 : qa).replace(".", ","); }
var ka = { tipo: 1, ifc: 1, b2: 1, metal: 1, cx: 1, cy: 1, cz: 1, comprimento: 1, altura: 1, espessura: 1, rotY: 1, volume: 1, massa: 1, area: 1, medidas: 1 };
function la(pa, qa) {
Object.keys(pa).forEach(function (ra) { if (!ka[ra] && !(ra in qa)) qa[ra] = pa[ra]; });
["lig", "soldadaEm", "solda", "nome"].forEach(function (ra) { if (pa.metal && pa.metal[ra] != null && qa.metal[ra] == null) qa.metal[ra] = pa.metal[ra]; });
qa.id = pa.id;
return qa;
}
function ma(pa, qa) {
if (!Array.isArray(qa) || !qa.length || !Array.isArray(pa)) return 0;
var ra = qa.filter(function (va) { return va && va.id != null && f(Number(va.elevacao)); }).map(function (va) { return { id: String(va.id), elevacao: Number(va.elevacao) }; });
var sa = {}; ra.forEach(function (va) { sa[va.id] = va.elevacao; });
function ta(va) { var wa = sa[String(va)]; if (!f(wa)) return null; return ra.filter(function (xa) { return xa.elevacao > wa + 1e-6; }).sort(function (xa, ya) { return xa.elevacao - ya.elevacao; })[0] || null; }
var ua = 0;
pa.forEach(function (va, wa) {
var xa = va && va.tipo === "metal" && va.metal && va.metal.kind === "perfil" ? va.metal.cria : null;
if (!xa || !xa.nivel || typeof xa.nivel !== "object") return;
var ya = xa.nivel, za = Q(va); if (!za) return;
var Aa = Math.min(za.a[1], za.b[1]), Ba = Math.max(za.a[1], za.b[1]), Ca = null;
if (xa.ferr === "pilar") {
if (ya.base == null || !f(sa[String(ya.base)])) return;
var Da = sa[String(ya.base)] + e(ya.deslBase, 0), Ea = null;
if (ya.topo === "acima") { var Fa = ta(ya.base); if (Fa) Ea = Fa.elevacao + e(ya.deslTopo, 0); }
else if (ya.topo && ya.topo !== "altura" && f(sa[String(ya.topo)])) Ea = sa[String(ya.topo)] + e(ya.deslTopo, 0);
if (Ea == null) Ea = Da + (Ba - Aa);
if (Math.abs(Aa - Da) > 1e-6 || Math.abs(Ba - Ea) > 1e-6) Ca = { base: Da, topo: Ea };
} else if (xa.ferr === "viga" || xa.ferr === "terca") {
if (Math.abs(Ba - Aa) > 1e-6 || ya.nivel == null) return;
var Ga = ya.ref === "acima" ? ta(ya.nivel) : (ya.ref === "atual" || ya.ref == null ? { elevacao: sa[String(ya.nivel)] } : (f(sa[String(ya.ref)]) ? { elevacao: sa[String(ya.ref)] } : null));
if (!Ga || !f(Ga.elevacao)) return;
var Ha = Ga.elevacao + e(ya.desl, 0);
if (Math.abs(Ba - Ha) > 1e-6) Ca = { elevacao: Ha };
}
if (!Ca) return;
var Ia = U(va, Ca); if (Ia.erro) return;
pa[wa] = la(va, Ia.caixa); ua++;
});
return ua;
}
var na = b("BimEdit", "./bimedit.js");
if (na && na.estender) na.estender({ nome: "metalcriar", aplicar: function () { return false; }, valida: function () { return undefined; },
fim: function (pa, qa, ra) { if (qa && qa.caixas) { var sa = ma(qa.caixas, ra); if (sa) qa.metalNiveis = sa; } } });
var oa = {
FERRAMENTAS: v, JUST: w, LADO: x, CLASSE: Y, ORDEM: Z,
catalogo: C, buscarPerfis: E, perfilCat: F, desenhavel: A, dimSecao: G,
eixosBarra: I, giroDe: J, orientar: H,
barra: K, pilar: R, chapa: S, criaMundo: Q, linhaAtual: T, editar: U, opAjustar: V, reancorar: N, recuoDe: M,
pontosNotaveis: W, cruzaSeg2: X, escolher: _, snap3d: $, pertoDoRaio: aa, combinar: ca,
pontoDigitado: da, medidaTraco: ea,
lerEspacamentos: fa, gradeEixos: ha, cotasEixos: ia, letra: ga, fmt: ja,
seguirNiveis: ma, comIdentidade: la,
_zerarCache: function () { B = null; }
};
a.MetalCriar = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
