/*RA:9057673edaee7becac474312a0818af2:2c82f2ad89f346229e9e4d4ada4ab078*/
(function (a) {
"use strict";
function b(pa, qa) {
if (a[pa]) return a[pa];
if (typeof require === "function") { try { return require(qa); } catch (ra) {} }
return null;
}
function c() { return b("BimArq", "./bimarq.js"); }
function d() { return b("BimMetalNorma", "./metalnorma.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f() { return b("BimEstrut", "./bimestrut.js"); }
function g(pa, qa) { if (pa == null || pa === "") return qa; var ra = Number(pa); return isFinite(ra) ? ra : qa; }
function h(pa) { return typeof pa === "number" && isFinite(pa); }
function i(pa) { return Array.isArray(pa) ? pa : []; }
function j(pa) { return Math.round(pa * 1e6) / 1e6; }
function k(pa) { return Math.round(pa * 1e4) / 1e4; }
function l(pa) { return pa == null ? pa : JSON.parse(JSON.stringify(pa)); }
var m = 7850;
function n(pa, qa) { return [pa[0] + qa[0], pa[1] + qa[1], pa[2] + qa[2]]; }
function o(pa, qa) { return [pa[0] - qa[0], pa[1] - qa[1], pa[2] - qa[2]]; }
function p(pa, qa) { return [pa[0] * qa, pa[1] * qa, pa[2] * qa]; }
function q(pa, qa) { return pa[0] * qa[0] + pa[1] * qa[1] + pa[2] * qa[2]; }
function r(pa, qa) { return [pa[1] * qa[2] - pa[2] * qa[1], pa[2] * qa[0] - pa[0] * qa[2], pa[0] * qa[1] - pa[1] * qa[0]]; }
function s(pa) { return Math.sqrt(q(pa, pa)); }
function t(pa) { var qa = s(pa); return qa > 1e-12 ? p(pa, 1 / qa) : [1, 0, 0]; }
function u(pa) { return Array.isArray(pa) ? [g(pa[0], 0), g(pa[1], 0), g(pa[2], 0)] : (pa ? [g(pa.x, 0), g(pa.y, 0), g(pa.z, 0)] : [0, 0, 0]); }
function v(pa) { return { x: j(pa[0]), y: j(pa[1]), z: j(pa[2]) }; }
function w(pa, qa) { var ra = Math.cos(qa), sa = Math.sin(qa); return [pa[0] * ra + pa[2] * sa, pa[1], -pa[0] * sa + pa[2] * ra]; }
function x(pa, qa) {
var ra = t(u(pa)), sa = u(qa), ta = o(sa, p(ra, q(sa, ra)));
if (s(ta) < 1e-9) ta = Math.abs(ra[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
ta = t(o(ta, p(ra, q(ta, ra))));
return { X: ra, Y: ta, Z: r(ra, ta) };
}
function y(pa) { var qa = 0; for (var ra = 0; ra < pa.length; ra++) { var sa = pa[ra], ta = pa[(ra + 1) % pa.length]; qa += sa[0] * ta[1] - ta[0] * sa[1]; } return qa / 2; }
function z(pa) { var qa = 0; for (var ra = 0; ra < pa.length; ra++) { var sa = pa[ra], ta = pa[(ra + 1) % pa.length]; qa += Math.sqrt(Math.pow(ta[0] - sa[0], 2) + Math.pow(ta[1] - sa[1], 2)); } return qa; }
function A(pa, qa, ra, sa) { var ta = []; sa = sa || 24; for (var ua = 0; ua < sa; ua++) { var va = 2 * Math.PI * ua / sa; ta.push([pa + ra * Math.cos(va), qa + ra * Math.sin(va)]); } return ta; }
function B(pa, qa, ra, sa, ta, ua) {
var va = ra / 2, wa = Math.max(0, (sa - ra) / 2), xa = g(ta, 0) * Math.PI / 180, ya = Math.cos(xa), za = Math.sin(xa), Aa = [];
ua = ua || 12;
for (var Ba = 0; Ba <= ua; Ba++) { var Ca = -Math.PI / 2 + Math.PI * Ba / ua; Aa.push([wa + va * Math.cos(Ca), va * Math.sin(Ca)]); }
for (var Da = 0; Da <= ua; Da++) { var Ea = Math.PI / 2 + Math.PI * Da / ua; Aa.push([-wa + va * Math.cos(Ea), va * Math.sin(Ea)]); }
return Aa.map(function (Fa) { return [pa + Fa[0] * ya - Fa[1] * za, qa + Fa[0] * za + Fa[1] * ya]; });
}
function C(pa) {
var qa = g(pa.d, 0) / 1000, ra = Math.max(qa, g(pa.l, pa.d) / 1000), sa = qa / 2;
return { area: Math.PI * sa * sa + qa * (ra - qa), perim: Math.PI * qa + 2 * (ra - qa) };
}
function D(pa, qa) {
var ra = g(pa.d, 0) / 1000, sa = Math.max(ra, g(pa.l, pa.d) / 1000);
return sa > ra + 1e-9 ? B(g(pa.u, 0), g(pa.v, 0), ra, sa, pa.ang, qa) : A(g(pa.u, 0), g(pa.v, 0), ra / 2, qa || 24);
}
function E(pa, qa, ra) {
var sa = pa.length, ta = pa[qa], ua = pa[(qa - 1 + sa) % sa], va = pa[(qa + 1) % sa];
var wa = Math.sqrt(Math.pow(ua[0] - ta[0], 2) + Math.pow(ua[1] - ta[1], 2)), xa = Math.sqrt(Math.pow(va[0] - ta[0], 2) + Math.pow(va[1] - ta[1], 2));
if (!(ra > 0) || ra >= wa - 1e-6 || ra >= xa - 1e-6) return pa;
var ya = [ta[0] + (ua[0] - ta[0]) * ra / wa, ta[1] + (ua[1] - ta[1]) * ra / wa], za = [ta[0] + (va[0] - ta[0]) * ra / xa, ta[1] + (va[1] - ta[1]) * ra / xa];
return pa.slice(0, qa).concat([ya, za]).concat(pa.slice(qa + 1));
}
function F(pa) { return i(pa).map(function (qa) { return Array.isArray(qa) ? [g(qa[0], 0), g(qa[1], 0)] : [g(qa.u, 0), g(qa.v, 0)]; }); }
function G(pa) { return { u: j(pa[0]), v: j(pa[1]) }; }
function H(pa) {
pa = pa || {};
var qa = g(pa.t, 0); if (!(qa > 0.0005 && qa < 0.3)) return { erro: "Espessura da chapa entre 0,5 mm e 300 mm." };
var ra = pa.ret ? [[0, 0], [g(pa.ret.L, 0), 0], [g(pa.ret.L, 0), g(pa.ret.B, 0)], [0, g(pa.ret.B, 0)]] : F(pa.contorno);
if (ra.length < 3 || Math.abs(y(ra)) < 1e-8) return { erro: "Contorno da chapa com menos de 3 pontos ou sem área." };
if (y(ra) < 0) ra = ra.reverse();
i(pa.chanfros).slice().sort(function (va, wa) { return g(wa.i, 0) - g(va.i, 0); }).forEach(function (va) { var wa = Math.round(g(va.i, -1)); if (wa >= 0 && wa < ra.length) ra = E(ra, wa, g(va.c, 0)); });
var sa = d(), ta = [];
i(pa.furos).forEach(function (va) {
var wa = g(va.db, 0), xa = sa && wa > 0 ? sa.furo(wa, va.tipo || "padrao") : null;
var ya = g(va.d, xa ? xa.d : wa), za = g(va.l, xa ? xa.l : ya);
if (!(ya > 0)) return;
var Aa = { u: j(g(va.u, 0)), v: j(g(va.v, 0)), db: wa, d: ya, l: za, tipo: va.tipo || "padrao" };
if (va.ang != null) Aa.ang = g(va.ang, 0);
if (va.id) Aa.id = String(va.id);
ta.push(Aa);
});
var ua = { v: 1, kind: "chapa", papel: String(pa.papel || "Chapa"), t: j(qa), aco: String(pa.aco || "ASTM A36"),
contorno: ra.map(G), furos: ta, recortes: i(pa.recortes).map(function (va) { var wa = F(va && va.pts ? va.pts : va); return { pts: wa.map(G) }; }).filter(function (va) { return va.pts.length >= 3; }),
ex: null, ey: null, o: null };
if (pa.borda) ua.borda = pa.borda === "serra" ? "serra" : "laminada";
return V(ua, pa, pa.ifc || "IFCPLATE");
}
function I(pa, qa) {
var ra = pa.length, sa = [], ta = [], ua = [], va, wa, xa;
for (va = 0; va + 1 < ra; va++) { wa = [pa[va + 1][0] - pa[va][0], pa[va + 1][1] - pa[va][1]]; xa = Math.sqrt(wa[0] * wa[0] + wa[1] * wa[1]) || 1; sa.push([-wa[1] / xa, wa[0] / xa]); }
for (va = 0; va < ra; va++) {
var ya = pa[va], za = sa[Math.max(0, va - 1)], Aa = sa[Math.min(sa.length - 1, va)], Ba = 1 + za[0] * Aa[0] + za[1] * Aa[1], Ca = (va === 0 || va === ra - 1) ? 1 : 1 / Math.max(Ba, 1e-6);
var Da = (va === 0 || va === ra - 1) ? (va === 0 ? Aa[0] : za[0]) : (za[0] + Aa[0]) * Ca, Ea = (va === 0 || va === ra - 1) ? (va === 0 ? Aa[1] : za[1]) : (za[1] + Aa[1]) * Ca;
ta.push([ya[0] + Da * qa / 2, ya[1] + Ea * qa / 2]); ua.push([ya[0] - Da * qa / 2, ya[1] - Ea * qa / 2]);
}
return ta.concat(ua.reverse());
}
function J(pa) {
var qa = String(pa.tipoFrio || "Ue"), ra = g(pa.bw, 0), sa = g(pa.bf, 0), ta = (qa === "Ue" || qa === "Z90" || qa === "Z" || qa === "Cr") ? g(pa.D, 0) : 0, ua = g(pa.t, 0), va, wa;
if (!(ra > 0 && sa > 0 && ua > 0)) return { ok: false, motivo: "Perfil formado a frio " + qa + ": bw, bf, D e t incoerentes." };
if (qa === "Ue" || qa === "U") {
if (!(2 * ua < ra) || !(ua < sa) || (qa === "Ue" && !(ta > ua && ta < ra / 2))) return { ok: false, motivo: "Perfil formado a frio " + qa + ": bw, bf, D e t incoerentes." };
var xa = -sa / 2, ya = sa / 2, za = -ra / 2, Aa = ra / 2;
if (qa === "Ue") va = [[xa, za], [ya, za], [ya, za + ta], [ya - ua, za + ta], [ya - ua, za + ua], [xa + ua, za + ua], [xa + ua, Aa - ua], [ya - ua, Aa - ua], [ya - ua, Aa - ta], [ya, Aa - ta], [ya, Aa], [xa, Aa]];
else va = [[xa, za], [ya, za], [ya, za + ua], [xa + ua, za + ua], [xa + ua, Aa - ua], [ya, Aa - ua], [ya, Aa], [xa, Aa]];
} else if (qa === "Z90" || qa === "Z") {
var Ba = (ra - ua) / 2, Ca = ta > 0 ? sa - ua : sa - ua / 2, Da = ta - ua / 2;
if (!(2 * ua < ra) || !(ua < sa) || (ta > 0 && !(ta > ua && ta < ra / 2))) return { ok: false, motivo: "Perfil formado a frio " + qa + ": bw, bf, D e t incoerentes." };
wa = ta > 0 ? [[Ca, Ba - Da], [Ca, Ba], [0, Ba], [0, -Ba], [-Ca, -Ba], [-Ca, -Ba + Da]] : [[Ca, Ba], [0, Ba], [0, -Ba], [-Ca, -Ba]];
va = I(wa, ua);
} else if (qa === "L") {
if (!(ua < ra) || !(ua < sa)) return { ok: false, motivo: "Perfil formado a frio L: bw, bf e t incoerentes." };
va = I([[0, ra - ua / 2], [0, 0], [sa - ua / 2, 0]], ua);
} else if (qa === "Cr") {
if (!(2 * ua < ra) || !(2 * ua < sa) || !(ta > ua)) return { ok: false, motivo: "Perfil formado a frio Cr: bw, bf, D e t incoerentes." };
var Ea = (sa - ua) / 2, Fa = ra - ua, Ga = ta - ua / 2;
va = I([[-Ea - Ga, 0], [-Ea, 0], [-Ea, Fa], [Ea, Fa], [Ea, 0], [Ea + Ga, 0]], ua);
} else return { ok: false, motivo: "Perfil formado a frio " + qa + ": o 3D desenha Ue, U, Z, Ze, L e cartola." };
var Ha = Infinity, Ia = -Infinity, Ja = Infinity, Ka = -Infinity, La;
for (La = 0; La < va.length; La++) { if (va[La][0] < Ha) Ha = va[La][0]; if (va[La][0] > Ia) Ia = va[La][0]; if (va[La][1] < Ja) Ja = va[La][1]; if (va[La][1] > Ka) Ka = va[La][1]; }
var Ma = (Ha + Ia) / 2, Na = (Ja + Ka) / 2;
if (qa !== "Ue" && qa !== "U") va = va.map(function (Ua) { return [j(Ua[0] - Ma), j(Ua[1] - Na)]; });
var Oa = 0, Pa = 0;
for (var Qa = 0; Qa < va.length; Qa++) { var Ra = va[Qa], Sa = va[(Qa + 1) % va.length]; Oa += Ra[0] * Sa[1] - Sa[0] * Ra[1]; Pa += Math.sqrt((Sa[0] - Ra[0]) * (Sa[0] - Ra[0]) + (Sa[1] - Ra[1]) * (Sa[1] - Ra[1])); }
if (Oa < 0) va = va.slice().reverse();
var Ta = pa.cat ? String(pa.cat) : (qa === "Z90" || qa === "Z" ? (ta > 0 ? "Ze " : "Z ") : (qa === "Cr" ? "Cartola " : qa + " ")) + Math.round(ra * 1000) + " × " + Math.round(sa * 1000) + (ta ? " × " + Math.round(ta * 1000) : "") + " × " + String(Math.round(ua * 10000) / 10).replace(".", ",");
return { ok: true, forma: "frio", contorno: va, furos: [], area: Math.abs(Oa) / 2, perimetro: Pa, larg: Ia - Ha, alt: Ka - Ja, rotulo: Ta };
}
function K(pa) {
var qa = g(pa.a, 0), ra = g(pa.b, qa), sa = g(pa.t, 0), ta = g(pa.e, 0), ua = 0.0005, va = ta / 2;
if (!(qa > sa && ra > sa && sa > 0 && ta > 0)) return { ok: false, motivo: "Dupla cantoneira: a, b, t e folga incoerentes." };
var wa = [[-va - ra, 0], [va + ra, 0], [va + ra, -sa], [va + sa, -sa], [va + sa, -qa], [va, -qa], [va, -ua], [-va, -ua], [-va, -qa], [-va - sa, -qa], [-va - sa, -sa], [-va - ra, -sa]];
wa = wa.map(function (Ca) { return [j(Ca[0]), j(Ca[1] + qa / 2)]; });
var xa = 0, ya = 0;
for (var za = 0; za < wa.length; za++) { var Aa = wa[za], Ba = wa[(za + 1) % wa.length]; xa += Aa[0] * Ba[1] - Ba[0] * Aa[1]; ya += Math.sqrt((Ba[0] - Aa[0]) * (Ba[0] - Aa[0]) + (Ba[1] - Aa[1]) * (Ba[1] - Aa[1])); }
if (xa < 0) wa = wa.slice().reverse();
return { ok: true, forma: "2L", contorno: wa, furos: [], area: Math.abs(xa) / 2, perimetro: ya, larg: ta + 2 * ra, alt: qa, rotulo: pa.cat ? String(pa.cat) : "2L" };
}
function L(pa) {
if (pa && pa.forma === "frio") return J(pa);
if (pa && pa.forma === "2L") return K(pa);
if (pa && pa.forma === "telha") { var qa = b("BimMetalCatPecas", "./metalcatpecas.js"); return qa ? qa.secao(pa) : { ok: false, motivo: "O motor das telhas (js/metalcatpecas.js) não carregou." }; }
if (pa && pa.forma === "dobrada") { var ra = b("BimMetalPlanif", "./metalplanif.js"); return ra ? ra.secao(pa) : { ok: false, motivo: "O motor da chapa dobrada (js/metalplanif.js) não carregou." }; }
if (pa && pa.forma === "circ" && g(pa.d, 0) > 0.003 && g(pa.d, 0) < 0.02) {
var sa = g(pa.d, 0); return { ok: true, forma: "circ", contorno: A(0, 0, sa / 2, 24), furos: [], area: Math.PI * sa * sa / 4, perimetro: Math.PI * sa, larg: sa, alt: sa, rotulo: "Ø " + Math.round(sa * 10000) / 10 + " mm" };
}
var ta = c(); return ta ? ta.secao(pa) : null;
}
function M(pa) {
if (pa && pa.perfil && pa.perfil.forma) return l(pa.perfil);
var qa = e(); if (qa && pa && pa.cat) return qa.paraPerfil(pa.cat);
return null;
}
function N(pa) {
pa = pa || {};
var qa = M(pa), ra = c(); if (!qa) return { erro: "Perfil não encontrado no catálogo: " + (pa.cat || "?") + "." };
var sa = L(qa); if (!sa || !sa.ok) return { erro: sa ? sa.motivo : "O motor de seções (js/bimarq.js) não carregou." };
var ta = g(pa.L, 0); if (!(ta > 0.01 && ta < 60)) return { erro: "Comprimento da barra entre 1 cm e 60 m." };
var ua = pa.cortes || {}, va = {};
["almaIni", "almaFim", "abaIni", "abaFim"].forEach(function (za) { var Aa = g(ua[za], 0); if (Math.abs(Aa) > 1e-9) va[za] = Math.max(-75, Math.min(75, Aa)); });
var wa = { v: 1, kind: "perfil", papel: String(pa.papel || "Perfil"), perfil: qa, L: j(ta), cortes: va, aco: String(pa.aco || (qa.forma === "I" || qa.forma === "U" ? "ASTM A572 Gr.50" : "ASTM A36")),
furos: i(pa.furos).map(Q).filter(Boolean), ex: null, ey: null, o: null };
if (Math.abs(g(pa.xRef, 0)) > 1e-9) wa.xRef = j(g(pa.xRef, 0));
var xa = O(pa.bocas); if (xa) wa.bocas = xa;
if (pa.curva && g(pa.curva.R, 0) > 0.005 && g(pa.curva.ang, 0) > 0.5) {
var ya = /^-?[yz]$/.test(String(pa.curva.dir)) ? String(pa.curva.dir) : "-y";
wa.curva = { R: j(g(pa.curva.R, 0)), ang: k(Math.min(180, g(pa.curva.ang, 0))), dir: ya };
wa.L = j(wa.curva.R * wa.curva.ang * Math.PI / 180);
wa.cortes = {};
}
return V(wa, pa, pa.ifc || "IFCMEMBER");
}
function O(pa) {
if (!pa || typeof pa !== "object") return null;
var qa = {}, ra = false;
["ini", "fim"].forEach(function (sa) {
var ta = i(Array.isArray(pa[sa]) ? pa[sa] : (pa[sa] ? [pa[sa]] : [])).map(function (ua) {
if (!ua || !(g(ua.R, 0) > 0.001)) return null;
var va = u(ua.e), wa = s(va); if (!(wa > 1e-9)) return null;
return { R: j(g(ua.R, 0)), e: [j(va[0] / wa), j(va[1] / wa), j(va[2] / wa)], c: u(ua.c).map(j) };
}).filter(Boolean);
if (ta.length) { qa[sa] = ta; ra = true; }
});
return ra ? qa : null;
}
function P(pa, qa, ra, sa) {
var ta = null;
pa.forEach(function (ua) {
var va = ua.e, wa = [qa - ua.c[0], ra - ua.c[1], -ua.c[2]], xa = [0, 0, 1];
var ya = q(wa, va), za = q(xa, va), Aa = o(wa, p(va, ya)), Ba = o(xa, p(va, za));
var Ca = q(Ba, Ba), Da = 2 * q(Aa, Ba), Ea = q(Aa, Aa) - ua.R * ua.R; if (Ca < 1e-12) return;
var Fa = Da * Da - 4 * Ca * Ea, Ga = Fa < 0 ? -Da / (2 * Ca) : (sa ? (-Da - Math.sqrt(Fa)) / (2 * Ca) : (-Da + Math.sqrt(Fa)) / (2 * Ca));
if (ta == null || (sa ? Ga < ta : Ga > ta)) ta = Ga;
});
return ta == null ? 0 : ta;
}
function Q(pa) {
if (!pa || !/^[ouvh]$/.test(String(pa.face))) return null;
var qa = d(), ra = g(pa.db, 0), sa = qa && ra > 0 ? qa.furo(ra, pa.tipo || "padrao") : null;
var ta = g(pa.d, sa ? sa.d : ra); if (!(ta > 0)) return null;
var ua = { face: String(pa.face), x: j(g(pa.x, 0)), y: j(g(pa.y, 0)), db: ra, d: ta, l: g(pa.l, sa ? sa.l : ta), tipo: pa.tipo || "padrao" };
if (pa.ang != null) ua.ang = g(pa.ang, 0);
if (pa.lig != null) ua.lig = String(pa.lig);
if (pa.id != null) ua.id = String(pa.id);
return ua;
}
function R(pa) {
pa = pa || {};
var qa = d(); if (!qa) return { erro: "As regras de parafuso (js/metalnorma.js) não carregaram." };
var ra = qa.parafuso(pa.id || "M20"); if (!ra) return { erro: "Parafuso desconhecido: " + pa.id + "." };
var sa = g(pa.aperto, 0); if (!(sa > 0.001 && sa < 1.5)) return { erro: "Aperto do parafuso entre 1 mm e 1,5 m." };
var ta = pa.chumbador && typeof pa.chumbador === "object" ? { ancoragem: Math.max(0, g(pa.chumbador.ancoragem, 0.4)) } : null;
var ua = ta ? 0 : (pa.arrCabeca === 1 || pa.arrCabeca === true ? 1 : 0), va = pa.arrPorca === 0 || pa.arrPorca === false ? 0 : 1;
var wa = ta && (pa.porcaNivel === true || pa.porcaNivel === 1 || (pa.chumbador && pa.chumbador.porcaNivel)) ? 1 : 0, xa = !ta && g(pa.soPorca, 0) > 0 ? Math.round(g(pa.soPorca, 0)) : 0;
var ya = xa ? { L: 0 } : qa.comprimento({ id: ra.id, aperto: sa * 1000 + ua * ra.arr.h + wa * ra.m, arruelas: va, ancoragem: ta ? ta.ancoragem * 1000 : 0 });
var za = qa.CLASSES[pa.classe] ? pa.classe : (ta ? "F1554-36" : (ra.sistema === "POL" ? "A325" : "8.8"));
var Aa = { v: 1, kind: "parafuso", papel: ta ? "Chumbador" : "Parafuso", id: ra.id, db: ra.d, sistema: ra.sistema, classe: za, aperto: j(sa),
arrCabeca: ua, arrPorca: va, Lmm: ya.L, ex: null, ey: null, o: null };
if (ta) Aa.chumbador = ta;
if (wa) Aa.porcaNivel = 1;
if (xa) { Aa.soPorca = xa; Aa.papel = "Porca da barra"; Aa.arrCabeca = 0; }
var Ba = t(u(pa.eixo || [0, -1, 0])), Ca = Math.abs(Ba[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
return V(Aa, { origem: pa.origem, ex: Ba, ey: Ca, lig: pa.lig, soldadaEm: null }, "IFCMECHANICALFASTENER");
}
function S(pa) {
pa = pa || {};
var qa = pa.tipoMec === "bucha" ? "bucha" : "eixo", ra = g(pa.D, 0), sa = g(pa.d, 0), ta = g(pa.L, 0);
if (!(ra > 0.002 && ra < 2)) return { erro: "Diâmetro externo entre 2 mm e 2 m." };
if (!(ta > 0.002 && ta < 20)) return { erro: "Comprimento entre 2 mm e 20 m." };
if (qa === "bucha" && !(sa > 0 && sa < ra - 0.001)) return { erro: "Bucha: o furo tem de ser menor que o diâmetro externo." };
var ua = { v: 1, kind: "mecanica", tipoMec: qa, papel: qa === "bucha" ? "Bucha" : "Eixo", D: j(ra), d: qa === "bucha" ? j(sa) : 0, L: j(ta), aco: String(pa.aco || "SAE 1045"), ex: null, ey: null, o: null };
return V(ua, pa, "IFCMECHANICALFASTENER" === pa.ifc ? pa.ifc : "IFCBUILDINGELEMENTPROXY");
}
function T(pa) {
pa = pa || {};
var qa = g(pa.D, 0), ra = g(pa.d, 0), sa = g(pa.Dc, 0), ta = Math.round(g(pa.n, 4));
if (!(qa > 0.01)) return { erro: "Diâmetro da flange maior que 1 cm." };
if (!(ra >= 0 && ra < qa - 0.005)) return { erro: "O furo central tem de ser menor que a flange." };
if (ta > 0 && !(sa > ra && sa < qa)) return { erro: "O círculo de furação tem de ficar entre o furo central e a borda." };
var ua = [];
for (var va = 0; va < ta; va++) { var wa = 2 * Math.PI * va / ta + Math.PI / Math.max(1, ta); ua.push({ u: sa / 2 * Math.cos(wa), v: sa / 2 * Math.sin(wa), db: g(pa.db, 16) }); }
var xa = ra > 0 ? [A(0, 0, ra / 2, 48)] : [];
return H({ origem: pa.origem, ex: pa.ex, ey: pa.ey, t: pa.t, contorno: A(0, 0, qa / 2, 72), furos: ua, recortes: xa, aco: pa.aco, papel: "Flange", lig: pa.lig, soldadaEm: pa.soldadaEm });
}
function U(pa) {
pa = pa || {};
var qa = g(pa.L, 0.15), ra = g(pa.B, 0.1), sa = g(pa.H, 0.1), ta = g(pa.t, 0.0095), ua = g(pa.db, 12), va = u(pa.origem);
var wa = x(pa.ex || [1, 0, 0], pa.ey || [0, 0, 1]);
var xa = [{ u: qa * 0.25, v: ra * 0.6, db: ua }, { u: qa * 0.75, v: ra * 0.6, db: ua }], ya = [{ u: qa * 0.5, v: sa * 0.6, db: ua }];
var za = H({ origem: va, ex: wa.X, ey: wa.Y, t: ta, ret: { L: qa, B: ra }, furos: xa, papel: "Suporte (base)", aco: pa.aco, lig: pa.lig });
if (za.erro) return za;
var Aa = H({ origem: n(va, p(wa.Z, 0)), ex: wa.X, ey: wa.Z, t: ta, ret: { L: qa, B: sa }, furos: ya, papel: "Suporte (aba)", aco: pa.aco, lig: pa.lig, soldadaEm: "@base" });
if (Aa.erro) return Aa;
Aa.metal.solda = { tipo: "filete", perna: Math.max(5, Math.round(ta * 1000 * 0.7)), lados: "ambos", campo: false };
return [za, Aa];
}
function V(pa, qa, ra) {
var sa = x(qa.ex || [1, 0, 0], qa.ey || [0, 1, 0]), ta = u(qa.origem);
pa.ex = v(sa.X); pa.ey = v(sa.Y); pa.o = v(ta);
if (qa.lig != null) pa.lig = String(qa.lig);
if (qa.soldadaEm != null) pa.soldadaEm = String(qa.soldadaEm);
if (qa.solda) pa.solda = l(qa.solda);
if (qa.nome) pa.nome = String(qa.nome).slice(0, 80);
var ua = { tipo: "metal", ifc: ra, b2: 1, metal: pa, cx: 0, cy: 0, cz: 0, comprimento: 0.01, altura: 0.01, espessura: 0.01, rotY: 0 };
var va = [];
_(ua).forEach(function (za) { za.poli.forEach(function (Aa) { va.push(za.ponto(Aa[0], Aa[1], za.z0)); va.push(za.ponto(Aa[0], Aa[1], za.z1)); }); });
if (!va.length) return { erro: "A peça ficou sem geometria." };
var wa = [Infinity, Infinity, Infinity], xa = [-Infinity, -Infinity, -Infinity];
va.forEach(function (za) { for (var Aa = 0; Aa < 3; Aa++) { if (za[Aa] < wa[Aa]) wa[Aa] = za[Aa]; if (za[Aa] > xa[Aa]) xa[Aa] = za[Aa]; } });
var ya = [(wa[0] + xa[0]) / 2, (wa[1] + xa[1]) / 2, (wa[2] + xa[2]) / 2];
ua.cx = j(ya[0]); ua.cy = j(ya[1]); ua.cz = j(ya[2]);
ua.comprimento = j(Math.max(0.001, xa[0] - wa[0])); ua.altura = j(Math.max(0.001, xa[1] - wa[1])); ua.espessura = j(Math.max(0.001, xa[2] - wa[2]));
pa.o = v(o(ta, ya));
$(ua);
return ua;
}
function W(pa) {
var qa = pa.metal || {}, ra = g(pa.rotY, 0), sa = [g(pa.cx, 0), g(pa.cy, 0), g(pa.cz, 0)];
var ta = w(u(qa.ex || [1, 0, 0]), ra), ua = w(u(qa.ey || [0, 1, 0]), ra), va = x(ta, ua);
return { O: n(sa, w(u(qa.o), ra)), X: va.X, Y: va.Y, Z: va.Z };
}
function X(pa, qa, ra, sa, ta, ua, va, wa, xa, ya) {
var za = { poli: pa, furos: qa || [], z0: ra, z1: sa, O: ta, U: ua, Vv: va, W: wa, cisalha: xa || null };
if (ya) za.bocas = ya;
za.ponto = function (Aa, Ba, Ca) {
var Da = Ca, Ea = Math.abs(Ca - sa) < 1e-12;
if (ya && (Ea ? ya.fim : (Math.abs(Ca - ra) < 1e-12 && ya.ini))) Da = Ca + P(Ea ? ya.fim : ya.ini, Aa, Ba, Ea);
else if (xa) { var Fa = Ea ? xa.fim : xa.ini; Da = Ca + Fa[0] * Aa + Fa[1] * Ba; }
return n(n(n(ta, p(ua, Aa)), p(va, Ba)), p(wa, Da));
};
return za;
}
function Y(pa, qa, ra) { var sa = Math.cos(ra), ta = Math.sin(ra); return n(n(p(pa, sa), p(r(qa, pa), ta)), p(qa, q(qa, pa) * (1 - sa))); }
function Z(pa, qa, ra) {
var sa = qa.curva, ta = g(sa.R, 0), ua = g(sa.ang, 0) * Math.PI / 180, va = [];
var wa = sa.dir === "y" ? ra.Y : (sa.dir === "-y" ? p(ra.Y, -1) : (sa.dir === "z" ? ra.Z : p(ra.Z, -1))), xa = r(ra.X, wa);
var ya = Math.max(3, Math.ceil(ua / (10 * Math.PI / 180) - 1e-9));
function za(Ia) { return n(n(ra.O, p(ra.X, ta * Math.sin(Ia))), p(wa, ta * (1 - Math.cos(Ia)))); }
for (var Aa = 0; Aa < ya; Aa++) {
var Ba = ua * Aa / ya, Ca = ua * (Aa + 1) / ya, Da = (Ba + Ca) / 2, Ea = Y(ra.X, xa, Da), Fa = Y(ra.Z, xa, Da), Ga = Y(ra.Y, xa, Da);
var Ha = function (Ia) { var Ja = Y(ra.X, xa, Ia), Ka = q(Ja, Ea); return [-q(Ja, Fa) / Ka, -q(Ja, Ga) / Ka]; };
va.push(X(pa.contorno, pa.furos, 0, 2 * ta * Math.sin((Ca - Ba) / 2), za(Ba), Fa, Ga, Ea, { ini: Ha(Ba), fim: Ha(Ca) }));
}
return va;
}
function _(pa) {
var qa = pa && pa.metal; if (!qa) return [];
var ra = W(pa), sa = [];
if (qa.kind === "chapa") {
var ta = F(qa.contorno), ua = i(qa.furos).map(function (Sa) { return D(Sa); }).concat(i(qa.recortes).map(function (Sa) { var Ta = F(Sa.pts); return y(Ta) > 0 ? Ta.reverse() : Ta; }));
ua = ua.map(function (Sa) { return y(Sa) > 0 ? Sa.slice().reverse() : Sa; });
sa.push(X(ta, ua, 0, g(qa.t, 0.01), ra.O, ra.X, ra.Y, ra.Z));
} else if (qa.kind === "perfil") {
var va = L(qa.perfil); if (!va || !va.ok) return [];
if (qa.curva) return Z(va, qa, ra);
var wa = qa.cortes || {}, xa = function (Sa) { return Math.tan(g(Sa, 0) * Math.PI / 180); };
var ya = (wa.almaIni || wa.almaFim || wa.abaIni || wa.abaFim) ? { ini: [xa(wa.abaIni), xa(wa.almaIni)], fim: [xa(wa.abaFim), xa(wa.almaFim)] } : null;
sa.push(X(va.contorno, va.furos, 0, g(qa.L, 0), ra.O, ra.Z, ra.Y, ra.X, ya, qa.bocas || null));
} else if (qa.kind === "parafuso") {
var za = d(), Aa = za ? za.parafuso(qa.id) : null; if (!Aa) return [];
var Ba = function (Sa) { return Sa / 1000; }, Ca = ra.X, Da = ra.Y, Ea = ra.Z, Fa = ra.O, Ga = g(qa.aperto, 0);
var Ha = function (Sa) { var Ta = Ba(Sa) / Math.sqrt(3); return A(0, 0, Ta, 6); };
var Ia = qa.arrCabeca ? Ba(Aa.arr.h) : 0, Ja = qa.arrPorca ? Ba(Aa.arr.h) : 0, Ka = Ba(g(qa.Lmm, 0));
var La = function (Sa) { Sa.detalhe = 1; return Sa; };
var Ma = function (Sa, Ta) { var Ua = Ba(2 * Aa.passo), Va = Math.min(6, Math.floor((Ta - Sa) / Ua)); for (var Wa = 0; Wa < Va; Wa++) { var Xa = Sa + (Wa + 0.5) * Ua; sa.push(La(X(A(0, 0, Ba(Aa.d) / 2 + Ba(Aa.passo) * 0.18, 12), [], Xa - Ba(Aa.passo) * 0.25, Xa + Ba(Aa.passo) * 0.25, Fa, Da, Ea, Ca))); } };
if (qa.soPorca) {
var Na = Math.max(1, g(qa.soPorca, 1)), Oa = Ba(Aa.arr.h);
sa.push(La(X(A(0, 0, Ba(Aa.arr.d2) / 2, 24), [A(0, 0, Ba(Aa.arr.d1) / 2, 16).reverse()], 0, Oa, Fa, Da, Ea, Ca)));
for (var Pa = 0; Pa < Na; Pa++) sa.push(X(Ha(Aa.s), [A(0, 0, Ba(Aa.d) / 2, 16).reverse()], Oa + Pa * Ba(Aa.m), Oa + (Pa + 1) * Ba(Aa.m), Fa, Da, Ea, Ca));
var Qa = Oa + Na * Ba(Aa.m);
sa.push(X(A(0, 0, Ba(Aa.d) / 2, 16), [], -0.002, Qa + Ba(3 * Aa.passo), Fa, Da, Ea, Ca));
Ma(Qa, Qa + Ba(3 * Aa.passo));
} else if (qa.chumbador) {
sa.push(X(Ha(Aa.s), [A(0, 0, Ba(Aa.d) / 2, 16).reverse()], -Ja - Ba(Aa.m), -Ja, Fa, Da, Ea, Ca));
if (Ja) sa.push(La(X(A(0, 0, Ba(Aa.arr.d2) / 2, 24), [A(0, 0, Ba(Aa.arr.d1) / 2, 16).reverse()], -Ja, 0, Fa, Da, Ea, Ca)));
if (qa.porcaNivel) sa.push(X(Ha(Aa.s), [A(0, 0, Ba(Aa.d) / 2, 16).reverse()], Ga, Ga + Ba(Aa.m), Fa, Da, Ea, Ca));
sa.push(X(A(0, 0, Ba(Aa.d) / 2, 16), [], -Ja - Ba(Aa.m) - Ba(3 * Aa.passo), -Ja - Ba(Aa.m) - Ba(3 * Aa.passo) + Ka, Fa, Da, Ea, Ca));
Ma(-Ja - Ba(Aa.m) - Ba(3 * Aa.passo), -Ja - Ba(Aa.m));
} else {
sa.push(X(Ha(Aa.s), [], -Ia - Ba(Aa.k), -Ia, Fa, Da, Ea, Ca));
if (Ia) sa.push(La(X(A(0, 0, Ba(Aa.arr.d2) / 2, 24), [A(0, 0, Ba(Aa.arr.d1) / 2, 16).reverse()], -Ia, 0, Fa, Da, Ea, Ca)));
sa.push(X(A(0, 0, Ba(Aa.d) / 2, 16), [], -Ia, -Ia + Ka, Fa, Da, Ea, Ca));
if (Ja) sa.push(La(X(A(0, 0, Ba(Aa.arr.d2) / 2, 24), [A(0, 0, Ba(Aa.arr.d1) / 2, 16).reverse()], Ga, Ga + Ja, Fa, Da, Ea, Ca)));
sa.push(X(Ha(Aa.s), [A(0, 0, Ba(Aa.d) / 2, 16).reverse()], Ga + Ja, Ga + Ja + Ba(Aa.m), Fa, Da, Ea, Ca));
Ma(Ga + Ja + Ba(Aa.m), -Ia + Ka);
}
} else if (qa.kind === "mecanica") {
var Ra = qa.tipoMec === "bucha" ? [A(0, 0, g(qa.d, 0) / 2, 32).reverse()] : [];
sa.push(X(A(0, 0, g(qa.D, 0) / 2, 48), Ra, 0, g(qa.L, 0), ra.O, ra.Y, ra.Z, ra.X));
}
return sa;
}
function $(pa) {
var qa = pa.metal; if (!qa) return pa;
var ra = 0, sa = 0, ta = 0, ua = 0, va = false;
if (qa.kind === "chapa") {
var wa = F(qa.contorno), xa = Math.abs(y(wa)), ya = z(wa);
i(qa.furos).forEach(function (Na) { var Oa = C(Na); xa -= Oa.area; ya += Oa.perim; });
i(qa.recortes).forEach(function (Na) { var Oa = F(Na.pts); xa -= Math.abs(y(Oa)); ya += z(Oa); });
ra = xa * qa.t; sa = 2 * xa + ya * qa.t; ta = 0;
var za = wa.map(function (Na) { return Na[0]; }), Aa = wa.map(function (Na) { return Na[1]; });
qa.dim = { L: j(Math.max.apply(null, za) - Math.min.apply(null, za)), B: j(Math.max.apply(null, Aa) - Math.min.apply(null, Aa)), areaLiq: j(xa) };
} else if (qa.kind === "perfil") {
var Ba = L(qa.perfil);
if (Ba && Ba.ok) {
var Ca = aa(Ba.contorno), Da = qa.cortes || {}, Ea = function (Na) { return Math.tan(g(Na, 0) * Math.PI / 180); };
ra = Ba.area * qa.L + Ba.area * ((Ea(Da.abaFim) - Ea(Da.abaIni)) * Ca[0] + (Ea(Da.almaFim) - Ea(Da.almaIni)) * Ca[1]);
i(qa.furos).forEach(function (Na) { ra -= C(Na).area * da(qa.perfil, Na.face); });
var Fa = qa.perfil.cat && e() ? e().obter(qa.perfil.cat) : null;
sa = (Fa && Fa.per > 0 ? Fa.per : Ba.perimetro) * qa.L;
ta = qa.L;
qa.secaoArea = j(Ba.area); qa.perfilRotulo = Ba.rotulo;
}
} else if (qa.kind === "parafuso") {
var Ga = d(), Ha = Ga ? Ga.parafuso(qa.id) : null;
if (Ha) {
var Ia = function (Na) { return Na / 1000; }, Ja = function (Na) { return Math.sqrt(3) / 2 * Ia(Na) * Ia(Na); };
var Ka = Math.PI / 4 * (Ia(Ha.arr.d2) * Ia(Ha.arr.d2) - Ia(Ha.arr.d1) * Ia(Ha.arr.d1)), La = Math.PI / 4 * Ia(Ha.d) * Ia(Ha.d);
if (qa.soPorca) ra = g(qa.soPorca, 1) * (Ja(Ha.s) - La) * Ia(Ha.m) + Ka * Ia(Ha.arr.h);
else ra = La * Ia(qa.Lmm) + (qa.chumbador ? 0 : Ja(Ha.s) * Ia(Ha.k)) + (1 + g(qa.porcaNivel, 0)) * (Ja(Ha.s) - La) * Ia(Ha.m) + (g(qa.arrCabeca, 0) + g(qa.arrPorca, 0)) * Ka * Ia(Ha.arr.h);
ta = Ia(qa.Lmm); va = true;
}
} else if (qa.kind === "mecanica") {
var Ma = Math.PI / 4 * (qa.D * qa.D - g(qa.d, 0) * g(qa.d, 0));
ra = Ma * qa.L; sa = Math.PI * qa.D * qa.L + 2 * Ma + (qa.d ? Math.PI * qa.d * qa.L : 0); ta = qa.L;
}
ua = ra * (g(qa.rho, 0) > 0 ? g(qa.rho, 0) : m);
pa.volume = j(ra); pa.massa = k(ua); pa.area = j(sa);
pa.medidas = { un: 1, volume: j(ra), area: j(sa), comprimento: j(ta), massa: k(ua) };
if (va) pa.medidas.massaEstimada = 1;
return pa;
}
function aa(pa) {
var qa = 0, ra = 0, sa = 0;
for (var ta = 0; ta < pa.length; ta++) { var ua = pa[ta], va = pa[(ta + 1) % pa.length], wa = ua[0] * va[1] - va[0] * ua[1]; qa += wa; ra += (ua[0] + va[0]) * wa; sa += (ua[1] + va[1]) * wa; }
return Math.abs(qa) > 1e-15 ? [ra / (3 * qa), sa / (3 * qa)] : [0, 0];
}
function ba(pa) {
if (!pa) return null;
var qa = c(), ra, sa, ta, ua, va, wa, xa, ya = {};
if (pa.tipo === "metal" && pa.metal && pa.metal.kind === "perfil") {
var za = W(pa); ra = L(pa.metal.perfil); if (!ra || !ra.ok) return null;
var Aa = g(pa.metal.xRef, 0);
return { id: pa.id, origem: "metal", perfil: pa.metal.perfil, s: ra, P0: za.O, Pref: o(za.O, p(za.X, Aa)), X: za.X, B: za.Y, A: za.Z, L: g(pa.metal.L, 0), xOff: Aa, cortes: l(pa.metal.cortes || {}), aco: pa.metal.aco, caixa: pa };
}
if ((pa.tipo === "viga" || pa.tipo === "pilar") && pa.perfil && qa) {
ra = qa.secao(pa.perfil); if (!ra.ok) return null;
var Ba = f();
if (pa.tipo === "viga") {
var Ca = Ba ? Ba.geomViga(pa, ra) : null;
if (!Ca) {
var Da = Math.cos(g(pa.rotY, 0)), Ea = Math.sin(g(pa.rotY, 0)), Fa = g(pa.comprimento, 0), Ga = pa.topoViga != null ? g(pa.topoViga, 0) : g(pa.cy, 0) + g(pa.altura, 0) / 2;
Ca = { C: [g(pa.cx, 0), Ga - ra.alt / 2, g(pa.cz, 0)], T: [Da, 0, -Ea], N: [0, 1, 0], W: [Ea, 0, Da], s0: -Fa / 2 + g(pa.recuoIni, 0), s1: Fa / 2 - g(pa.recuoFim, 0), Lax: Fa };
}
ta = Ca.T; ua = Ca.N; va = r(ta, ua); sa = n(Ca.C, p(ta, Ca.s0)); xa = n(Ca.C, p(ta, -Ca.Lax / 2)); wa = Ca.s1 - Ca.s0;
} else {
var Ha = Ba && Ba.inclinado(pa) ? Ba.geomPilar(pa, ra) : null, Ia = g(pa.altura, 0), Ja = pa.basePilar != null ? g(pa.basePilar, 0) : g(pa.cy, 0) - Ia / 2;
if (Ha) { ta = Ha.T; va = Ha.U; ua = Ha.V; sa = Ha.B; wa = Ha.Lax; }
else { var Ka = Math.cos(g(pa.rotY, 0)), La = Math.sin(g(pa.rotY, 0)); ta = [0, 1, 0]; va = [Ka, 0, -La]; ua = [La, 0, Ka]; sa = [g(pa.cx, 0), Ja, g(pa.cz, 0)]; wa = Ia; }
xa = sa;
var Ma = r(ta, ua); if (q(Ma, va) < 0) ua = p(ua, -1);
va = r(ta, ua);
}
return { id: pa.id, origem: "arq", perfil: pa.perfil, s: ra, P0: sa, Pref: xa, X: ta, B: ua, A: va, L: wa, xOff: q(o(sa, xa), ta), cortes: ya, aco: pa.aco || "ASTM A572 Gr.50", caixa: pa };
}
return null;
}
function ca(pa, qa, ra, sa) { return n(n(n(pa.Pref, p(pa.X, qa)), p(pa.A, ra)), p(pa.B, sa)); }
function da(pa, qa) {
if (!pa) return 0;
if (pa.forma === "I" || pa.forma === "U") return qa === "v" || qa === "h" ? g(pa.tw, 0) : g(pa.tf, 0);
if (pa.forma === "L" || pa.forma === "tubo-ret" || pa.forma === "tubo-circ") return g(pa.t, 0);
if (pa.forma === "ret") return g(pa.b, 0);
if (pa.forma === "circ") return g(pa.d, 0);
if (pa.forma === "frio" || pa.forma === "dobrada") return g(pa.t, 0);
return 0;
}
function ea(pa) {
var qa = pa && pa.forma, ra = function (Ia) { return g(pa[Ia], 0); }, sa = [];
if (qa === "I" || qa === "U") {
var ta = ra("d"), ua = ra("bf"), va = ra("tw"), wa = ra("tf"), xa = qa === "I" ? 0 : -ua / 2 + va / 2;
sa.push({ face: "v", n: "a", meio: xa, t: va, y0: -ta / 2, eixoY: "b", larg: ta });
sa.push({ face: "o", n: "b", meio: ta / 2 - wa / 2, t: wa, y0: -ua / 2, eixoY: "a", larg: ua });
sa.push({ face: "u", n: "b", meio: -ta / 2 + wa / 2, t: wa, y0: -ua / 2, eixoY: "a", larg: ua });
} else if (qa === "L") {
var ya = ra("a"), za = ra("b"), Aa = ra("t");
sa.push({ face: "v", n: "a", meio: -za / 2 + Aa / 2, t: Aa, y0: -ya / 2, eixoY: "b", larg: ya });
sa.push({ face: "u", n: "b", meio: -ya / 2 + Aa / 2, t: Aa, y0: -za / 2, eixoY: "a", larg: za });
} else if (qa === "tubo-ret") {
var Ba = ra("b"), Ca = ra("h"), Da = ra("t");
sa.push({ face: "v", n: "a", meio: -Ba / 2 + Da / 2, t: Da, y0: -Ca / 2, eixoY: "b", larg: Ca });
sa.push({ face: "h", n: "a", meio: Ba / 2 - Da / 2, t: Da, y0: -Ca / 2, eixoY: "b", larg: Ca });
sa.push({ face: "o", n: "b", meio: Ca / 2 - Da / 2, t: Da, y0: -Ba / 2, eixoY: "a", larg: Ba });
sa.push({ face: "u", n: "b", meio: -Ca / 2 + Da / 2, t: Da, y0: -Ba / 2, eixoY: "a", larg: Ba });
} else if (qa === "ret") {
sa.push({ face: "v", n: "a", meio: 0, t: ra("b"), y0: -ra("h") / 2, eixoY: "b", larg: ra("h") });
} else if (qa === "circ" || qa === "tubo-circ") {
var Ea = qa === "circ" ? ra("d") : ra("D");
sa.push({ face: "v", n: "a", meio: 0, t: Ea, y0: -Ea / 2, eixoY: "b", larg: Ea });
} else if (qa === "frio" && (pa.tipoFrio === "Ue" || pa.tipoFrio === "U")) {
var Fa = ra("bw"), Ga = ra("bf"), Ha = ra("t");
sa.push({ face: "v", n: "a", meio: -Ga / 2 + Ha / 2, t: Ha, y0: -Fa / 2, eixoY: "b", larg: Fa });
sa.push({ face: "o", n: "b", meio: Fa / 2 - Ha / 2, t: Ha, y0: -Ga / 2, eixoY: "a", larg: Ga });
sa.push({ face: "u", n: "b", meio: -Fa / 2 + Ha / 2, t: Ha, y0: -Ga / 2, eixoY: "a", larg: Ga });
}
return sa;
}
function fa(pa, qa) {
var ra = ea(pa.perfil).filter(function (va) { return va.face === qa.face; })[0]; if (!ra) return null;
var sa = ra.y0 + g(qa.y, 0), ta = ra.n === "a" ? ra.meio : sa, ua = ra.n === "b" ? ra.meio : sa;
return { P: ca(pa, g(qa.x, 0), ta, ua), eixo: ra.n === "a" ? pa.A : pa.B, t: ra.t };
}
function ga(pa, qa, ra, sa, ta, ua) {
ua = ua == null ? 0.002 : ua;
var va = [], wa = o(qa, pa.Pref), xa = q(wa, pa.X), ya = q(wa, pa.A), za = q(wa, pa.B), Aa = q(ra, pa.X), Ba = q(ra, pa.A), Ca = q(ra, pa.B);
ea(pa.perfil).forEach(function (Da) {
var Ea = Da.n === "a" ? Ba : Ca; if (Math.abs(Ea) < 0.95) return;
var Fa = ((Da.n === "a" ? Da.meio - ya : Da.meio - za)) / Ea;
if (Fa < sa - Da.t / 2 - ua || Fa > ta + Da.t / 2 + ua) return;
var Ga = xa + Aa * Fa, Ha = ya + Ba * Fa, Ia = za + Ca * Fa, Ja = (Da.eixoY === "a" ? Ha : Ia) - Da.y0;
var Ka = Ga - pa.xOff;
if (Ka < -ua || Ka > pa.L + ua || Ja < -ua || Ja > Da.larg + ua) return;
va.push({ face: Da.face, x: j(Ga), y: j(Ja), s: Fa, t: Da.t });
});
return va;
}
function ha(pa) { return !!pa && typeof pa === "object" && /^[ouvh]$/.test(String(pa.face)) && h(pa.x) && h(pa.y) && h(pa.db) && pa.db > 0 && (pa.d == null || (h(pa.d) && pa.d > 0)); }
var ia = {
nome: "metal",
valida: function (pa) {
if (!pa) return undefined;
if (pa.op === "metalFuros") return pa.id != null && typeof pa.lig === "string" && pa.lig.length > 0 && Array.isArray(pa.furos) && pa.furos.every(ha);
if (pa.op === "metalApagarLig") return typeof pa.lig === "string" && pa.lig.length > 0;
if (pa.op === "metalAjustar") return pa.id != null && ka(pa.caixa);
return undefined;
},
aplicar: function (pa, qa) {
if (!pa || !qa) return false;
if (pa.op === "metalFuros") {
var ra = qa.caixas[pa.id]; if (!ra) return false;
ra.metalFuros = i(ra.metalFuros).filter(function (ua) { return ua.lig !== pa.lig; }).concat(pa.furos.map(function (ua) { var va = Q(ua); if (va) va.lig = pa.lig; return va; }).filter(Boolean));
if (!ra.metalFuros.length) delete ra.metalFuros;
return true;
}
if (pa.op === "metalApagarLig") {
Object.keys(qa.caixas).forEach(function (ua) {
var va = qa.caixas[ua];
if (va && va.metal && va.metal.lig === pa.lig) { delete qa.caixas[ua]; var wa = qa.ordem.indexOf(ua); if (wa < 0) wa = qa.ordem.indexOf(Number(ua)); if (wa >= 0) qa.ordem.splice(wa, 1); return; }
if (va && va.metalFuros) { va.metalFuros = va.metalFuros.filter(function (xa) { return xa.lig !== pa.lig; }); if (!va.metalFuros.length) delete va.metalFuros; }
});
return true;
}
if (pa.op === "metalAjustar") {
var sa = qa.caixas[pa.id]; if (!sa || sa.tipo !== "metal" || sa.fixo || !ka(pa.caixa)) return false;
var ta = l(pa.caixa);
Object.keys(sa).forEach(function (ua) { if (!ja[ua] && !(ua in ta)) ta[ua] = sa[ua]; });
["lig", "soldadaEm", "solda", "nome", "calc"].forEach(function (ua) { if (sa.metal && sa.metal[ua] != null && ta.metal[ua] == null) ta.metal[ua] = sa.metal[ua]; });
ta.id = pa.id; qa.caixas[pa.id] = ta;
return true;
}
return false;
}
};
var ja = { tipo: 1, ifc: 1, b2: 1, metal: 1, cx: 1, cy: 1, cz: 1, comprimento: 1, altura: 1, espessura: 1, rotY: 1, volume: 1, massa: 1, area: 1, medidas: 1 };
function ka(pa) {
if (!pa || typeof pa !== "object" || pa.tipo !== "metal" || !pa.metal || typeof pa.metal !== "object") return false;
if (pa.metal.kind !== "perfil" && pa.metal.kind !== "chapa") return false;
return ["cx", "cy", "cz", "comprimento", "altura", "espessura", "rotY"].every(function (qa) { return h(pa[qa]); }) && pa.comprimento > 0 && pa.altura > 0 && pa.espessura > 0;
}
function la(pa) { return i(pa && pa.metal && pa.metal.furos).concat(i(pa && pa.metalFuros)); }
function ma(pa) {
var qa = pa && pa.metal; if (!qa) return "Peça metálica";
if (qa.nome) return qa.nome;
if (qa.kind === "chapa") return qa.papel + " #" + Math.round(qa.t * 10000) / 10 + " mm";
if (qa.kind === "perfil") return qa.papel + " " + (qa.perfilRotulo || (qa.perfil && (qa.perfil.cat || qa.perfil.forma)) || "");
if (qa.kind === "parafuso") return qa.papel + " " + qa.id + " × " + qa.Lmm + " mm (" + ((d() && d().CLASSES[qa.classe] || {}).nome || qa.classe) + ")";
return qa.papel + " Ø" + Math.round(qa.D * 10000) / 10 + " mm";
}
var na = {
RHO: m,
chapa: H, perfil: N, parafuso: R, mecanica: S, flange: T, suporte: U,
quadro: W, solidos: _, recalc: $, membro: ba, membroPonto: ca, faces: ea, espessuraFace: da,
furoMundo: fa, furosDoEixo: ga, furosDe: la, normFuroFace: Q, furoPoli: D, furoMedidas: C,
nome: ma, extensao: ia, secao: L,
vet: { add: n, sub: o, mul: p, dot: q, cross: r, len: s, unit: t, V: u, O3: v, base: x, rotY: w },
pol: { area: y, perim: z, circ: A, oblongo: B, chanfrar: E, centroide: aa, uv: F }
};
var oa = b("BimEdit", "./bimedit.js"); if (oa && oa.estender) oa.estender(ia);
a.BimMetal = na;
if (typeof module !== "undefined" && module.exports) module.exports = na;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
