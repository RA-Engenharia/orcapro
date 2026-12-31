/*RA:8b9a2f5ac25d4e55edbc599a763a146d:ea4b0c798685af79b8fa252b4881f667*/
(function (a) {
"use strict";
function b(na, oa) {
if (a[na]) return a[na];
if (typeof require === "function") { try { return require(oa); } catch (pa) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalNorma", "./metalnorma.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f() { return b("BimPeso", "./bimpeso.js"); }
function g() { return b("BimMetalPlanif", "./metalplanif.js"); }
function h() { return b("BimMetalCorte", "./metalcorte.js"); }
function i() { return b("BimMetalAcab", "./metalacab.js"); }
function j(na, oa) { if (na == null || na === "") return oa; var pa = Number(na); return isFinite(pa) ? pa : oa; }
function k(na) { return Array.isArray(na) ? na : []; }
function l(na) { return Math.round(na * 10) / 10; }
function m(na) { return Math.round(na * 100) / 100; }
function n(na) { return Math.round(na * 1000) / 1000; }
function o(na) { return Math.round(j(na, 0) * 10000) / 10; }
function p(na) { return (Math.round(j(na, 0) * 100) / 100).toFixed(2); }
function q(na) { return na == null ? "" : String(na); }
function r(na, oa) { return (Math.round(j(na, 0) * Math.pow(10, oa == null ? 2 : oa)) / Math.pow(10, oa == null ? 2 : oa)).toFixed(oa == null ? 2 : oa).replace(".", ","); }
var s = { I: "I", U: "U", L: "L", "tubo-ret": "M", "tubo-circ": "RO", ret: "B", circ: "RU" };
function t(na) { return (na.tipo === "viga" || na.tipo === "pilar") && na.perfil && (na.material === "aco" || /^(I|U|L|tubo-ret|tubo-circ)$/.test(na.perfil.forma)); }
function u(na) { var oa = {}; ["almaIni", "almaFim", "abaIni", "abaFim"].forEach(function (pa) { oa[pa] = m(j(na.cortes && na.cortes[pa], 0)); }); return oa; }
function v(na) {
var oa = c().membro(na); if (!oa) return null;
var pa = oa.perfil, qa = pa.cat && e() ? e().obter(pa.cat) : null, ra = oa.s, sa = oa.xOff;
var ta = c().furosDe(na).map(function (xa) {
var ya = { face: xa.face, x: o(j(xa.x, 0) - sa), y: o(xa.y), d: j(xa.d, j(xa.db, 0) + 1.5), l: j(xa.l, j(xa.d, 0)), db: j(xa.db, 0), tipo: xa.tipo || "padrao" };
if (xa.ang != null) ya.ang = j(xa.ang, 0);
return ya;
}).filter(function (xa) { return xa.x >= -0.5 && xa.x <= o(oa.L) + 0.5; });
var ua = na.tipo === "metal" ? j(na.massa, 0) : j(na.massa, ra.area * oa.L * 7850);
ta.sort(function (xa, ya) { return xa.face < ya.face ? -1 : xa.face > ya.face ? 1 : (xa.x - ya.x) || (xa.y - ya.y); });
var va = function (xa) { return o(pa[xa]); };
var wa = pa.forma === "I" || pa.forma === "U" ? { h: va("d"), b: va("bf"), tf: va("tf"), tw: va("tw"), r: va("r") }
: pa.forma === "L" ? { h: va("a"), b: va("b"), tf: va("t"), tw: va("t"), r: va("r") }
: pa.forma === "tubo-ret" ? { h: va("h"), b: va("b"), tf: va("t"), tw: va("t"), r: va("ro") }
: pa.forma === "tubo-circ" ? { h: va("D"), b: va("D"), tf: va("t"), tw: va("t"), r: 0 }
: pa.forma === "ret" ? { h: va("h"), b: va("b"), tf: va("b"), tw: va("b"), r: 0 }
: { h: o(ra.alt), b: o(ra.larg), tf: o(ra.larg), tw: o(ra.larg), r: 0 };
return { id: na.id, kind: "perfil", papel: na.tipo === "metal" ? na.metal.papel : (na.tipo === "pilar" ? "Pilar" : "Viga"), perfil: pa, nomePerfil: pa.cat || ra.rotulo, codigo: s[pa.forma] || "SO",
L: o(oa.L), cortes: u(oa), furos: ta, dims: wa, kgm: qa && qa.massa ? qa.massa : n(ra.area * 7850), m2m: qa && qa.per ? qa.per : n(ra.perimetro),
aco: na.tipo === "metal" ? na.metal.aco : (na.aco || "ASTM A572 Gr.50"), massa: ua, area: j(na.area, ra.perimetro * oa.L), soldadaEm: na.metal ? na.metal.soldadaEm || null : null,
solda: na.metal ? na.metal.solda || null : null, ifc: na.ifc, marcaAtual: na.marca || "", nome: na.metal ? c().nome(na) : (na.tipo === "pilar" ? "Pilar " : "Viga ") + na.id,
fab: na.metal && na.metal.fab ? JSON.parse(JSON.stringify(na.metal.fab)) : null, curva: na.metal && na.metal.curva ? JSON.parse(JSON.stringify(na.metal.curva)) : null, bocas: !!(na.metal && na.metal.bocas) };
}
function w(na) {
var oa = na.metal, pa = c().pol.uv(oa.contorno).map(function (ua) { return [o(ua[0]), o(ua[1])]; });
var qa = k(oa.furos).map(function (ua) { var va = { x: o(ua.u), y: o(ua.v), d: j(ua.d, 0), l: j(ua.l, j(ua.d, 0)), db: j(ua.db, 0), tipo: ua.tipo || "padrao" }; if (ua.ang != null) va.ang = j(ua.ang, 0); return va; });
qa.sort(function (ua, va) { return (ua.x - va.x) || (ua.y - va.y); });
var ra = k(oa.recortes).map(function (ua) { return c().pol.uv(ua.pts).map(function (va) { return [o(va[0]), o(va[1])]; }); });
var sa = pa.map(function (ua) { return ua[0]; }), ta = pa.map(function (ua) { return ua[1]; });
return { id: na.id, kind: "chapa", papel: oa.papel, t: o(oa.t), contorno: pa, furos: qa, recortes: ra, aco: oa.aco, massa: j(na.massa, 0), area: j(na.area, 0),
L: l(Math.max.apply(null, sa) - Math.min.apply(null, sa)), B: l(Math.max.apply(null, ta) - Math.min.apply(null, ta)), areaLiq: j(oa.dim && oa.dim.areaLiq, 0),
soldadaEm: oa.soldadaEm || null, solda: oa.solda || null, ifc: na.ifc, marcaAtual: na.marca || "", nome: c().nome(na), borda: oa.borda || "laminada" };
}
function x(na) {
var oa = g(), pa = na.metal; if (!oa) return null;
var qa = oa.planificar(pa.perfil, pa.L, oa.config); if (!qa.ok) return null;
var ra = qa.Ld, sa = qa.Lpeca;
return { id: na.id, kind: "chapa", papel: pa.papel, t: qa.t, contorno: [[0, 0], [ra, 0], [ra, sa], [0, sa]], furos: [], recortes: [], aco: pa.aco, massa: j(na.massa, 0), area: j(na.area, 0),
L: l(ra), B: l(sa), areaLiq: n(ra * sa / 1e6), soldadaEm: pa.soldadaEm || null, solda: pa.solda || null, ifc: na.ifc, marcaAtual: na.marca || "", nome: c().nome(na), borda: "laminada",
dobras: qa.dobras, dobrada: { pts: qa.pts, t: qa.t, ri: qa.ri, K: qa.K, kModo: qa.kModo, fonteK: qa.fonteK, conferir: qa.conferir, rot: pa.perfil.rot || "", Ld: ra, abas: qa.abas, avisos: qa.avisos } };
}
function y(na) {
var oa = [], pa = [], qa = [];
k(na && na.caixas).forEach(function (ra) {
if (!ra) return;
if (ra.andaime) return;
var sa = oa.length;
z(ra, oa, pa, qa);
if (ra.acab && i() && i().ehPecaMetal(ra)) { var ta = i().normalizar(ra.acab, i().acoDe(ra)); if (ta) for (var ua = sa; ua < oa.length; ua++) oa[ua].acab = ta; }
});
return { pecas: oa, parafusos: pa, avisos: qa };
}
function z(na, oa, pa, qa) {
{
if (na.tipo === "metal" && na.metal) {
var ra = na.metal.kind;
if (ra === "chapa") oa.push(w(na));
else if (ra === "perfil" && na.metal.perfil && na.metal.perfil.forma === "dobrada") { var sa = x(na); if (sa) oa.push(sa); }
else if (ra === "perfil") { var ta = v(na); if (ta) oa.push(ta); else qa.push("peça " + na.id + " (" + q(na.metal.papel) + "): perfil não reconhecido — ficou de fora da fabricação (sem marca, sem .nc1)"); }
else if (ra === "parafuso") pa.push({ id: na.id, papel: na.metal.papel, idP: na.metal.id, Lmm: na.metal.Lmm, classe: na.metal.classe, sistema: na.metal.sistema, arruelas: j(na.metal.arrCabeca, 0) + j(na.metal.arrPorca, 0), porcas: na.metal.soPorca ? j(na.metal.soPorca, 1) : 1 + j(na.metal.porcaNivel, 0), qtd: na.metal.soPorca ? 0 : 1, massa: j(na.massa, 0), lig: na.metal.lig || na.metal.ligMont || "", el: na.elemMetal ? na.elemMetal.el : "", slot: na.elemMetal ? na.elemMetal.slot : "", marcaEl: na.elemMetal ? na.elemMetal.tipo : "" });
else if (ra === "mecanica") oa.push({ id: na.id, kind: "mec", papel: na.metal.papel, tipoMec: na.metal.tipoMec, D: o(na.metal.D), d: o(na.metal.d), L: o(na.metal.L), aco: na.metal.aco, massa: j(na.massa, 0), area: j(na.area, 0), soldadaEm: na.metal.soldadaEm || null, ifc: na.ifc, marcaAtual: na.marca || "", nome: c().nome(na) });
} else if (t(na)) { var ua = v(na); if (ua) oa.push(ua); else qa.push("peça " + na.id + " (" + (na.tipo === "pilar" ? "pilar" : "viga") + " de aço): perfil não reconhecido — ficou de fora da fabricação (sem marca, sem .nc1)"); }
}
}
function A(na) { return Math.round(j(na, 0) * 2) / 2; }
function B(na) {
var oa = na.perfil.forma, pa = na.dims.h, qa = na.dims.b, ra = na.L, sa = [{ x: false, face: {}, y: {}, ct: [0, 1, 2, 3], sg: [1, 1, 1, 1] }];
var ta = { x: true, face: { o: "u", u: "o" }, y: { v: pa }, ct: [1, 0, 3, 2], sg: [1, 1, -1, -1] };
var ua = oa === "tubo-ret", va = { x: true, face: ua ? { v: "h", h: "v" } : {}, y: { o: qa, u: qa }, ct: [1, 0, 3, 2], sg: [-1, -1, 1, 1] };
var wa = { x: false, face: ua ? { o: "u", u: "o", v: "h", h: "v" } : { o: "u", u: "o" }, y: { o: qa, u: qa, v: pa, h: pa }, ct: [0, 1, 2, 3], sg: [-1, -1, -1, -1] };
if (oa === "I" || oa === "tubo-ret" || oa === "ret" || oa === "circ" || oa === "tubo-circ") return sa.concat([ta, va, wa]);
if (oa === "U") return sa.concat([ta]);
if (oa === "L" && Math.abs(pa - qa) < 0.05) return sa.concat([{ x: true, face: { v: "u", u: "v" }, y: {}, ct: [1, 0, 3, 2], sg: [1, 1, 1, 1], troca: true }]);
return sa;
}
function C(na, oa) {
var pa = na.L, qa = na.cortes, ra = [qa.almaIni, qa.almaFim, qa.abaIni, qa.abaFim];
var sa = na.furos.map(function (wa) {
var xa = oa.x ? pa - wa.x : wa.x, ya = oa.face[wa.face] || wa.face, za = oa.y[wa.face] != null ? oa.y[wa.face] - wa.y : wa.y;
return ya + A(xa) + "," + A(za) + "," + A(wa.d) + "," + A(wa.l);
}).sort();
var ta = oa.ct.map(function (wa, xa) { var ya = ra[oa.troca ? (wa < 2 ? wa + 2 : wa - 2) : wa] * oa.sg[xa]; return Math.round(ya * 10) / 10; });
var ua = na.fab ? [A(na.fab.externo), A(na.fab.interno), [q(na.fab.ini), q(na.fab.fim)].sort().join("/")].join(",") : "";
var va = na.curva ? "C" + A(j(na.curva.R, 0) * 1000) + "/" + A(na.curva.ang) : "";
return ["P", na.nomePerfil, A(pa), ta.join("/"), na.aco, sa.join(";")].join("|") + (ua || va ? "|" + ua + va : "");
}
function D(na, oa, pa) {
var qa = null;
for (var ra = 0; ra < 2; ra++) for (var sa = 0; sa < 4; sa++) {
var ta = function (Da) { var Ea = ra ? -Da[0] : Da[0], Fa = Da[1]; for (var Ga = 0; Ga < sa; Ga++) { var Ha = Ea; Ea = -Fa; Fa = Ha; } return [Ea, Fa]; };
var ua = na.map(ta), va = ua.map(function (Da) { return Da[0]; }), wa = ua.map(function (Da) { return Da[1]; }), xa = Math.min.apply(null, va), ya = Math.min.apply(null, wa);
var za = ua.map(function (Da) { return A(Da[0] - xa) + "," + A(Da[1] - ya); }).sort();
var Aa = oa.map(function (Da) { var Ea = ta([Da.x, Da.y]); return A(Ea[0] - xa) + "," + A(Ea[1] - ya) + "," + A(Da.d) + "," + A(Da.l); }).sort();
var Ba = pa.map(function (Da) { return Da.map(function (Ea) { var Fa = ta(Ea); return A(Fa[0] - xa) + "," + A(Fa[1] - ya); }).sort().join(" "); }).sort();
var Ca = za.join(" ") + "#" + Aa.join(";") + "#" + Ba.join("/");
if (qa === null || Ca < qa) qa = Ca;
}
return qa;
}
function E(na) {
var oa = 0; na.forEach(function (qa) { oa = Math.max(oa, qa.fim); });
var pa = [];
[false, true].forEach(function (qa) { [false, true].forEach(function (ra) {
var sa = (qa ? na.slice().reverse() : na).map(function (ta) { var ua = (ta.sentido === "cima") !== ra ? "c" : "b"; return A(qa ? oa - ta.x : ta.x) + "/" + A(ta.ang) + ua + "/" + A(ta.ri); }).join(";");
pa.push(sa);
}); });
return pa.sort()[0];
}
function F(na) {
var oa = G(na);
return na.acab && i() ? oa + "|AC:" + i().chave(na.acab) : oa;
}
function G(na) {
if (na.kind === "perfil") return B(na).map(function (oa) { return C(na, oa); }).sort()[0];
if (na.kind === "chapa") return ["CH", A(na.t), na.aco, D(na.contorno, na.furos, na.recortes)].join("|") + (na.dobras ? "|D" + E(na.dobras) : "");
return ["M", na.tipoMec, A(na.D), A(na.d), A(na.L), na.aco].join("|");
}
var H = { perfil: "P", chapa: "CH", mec: "M" };
function I(na, oa) {
oa = oa || {};
var pa = y(na), qa = {}, ra = [];
pa.pecas.forEach(function (Ea) { var Fa = F(Ea); Ea.assin = Fa; if (!qa[Fa]) { qa[Fa] = { assin: Fa, kind: Ea.kind, ids: [], rep: Ea }; ra.push(Fa); } qa[Fa].ids.push(Ea.id); });
var sa = { perfil: 0, chapa: 1, mec: 2 };
ra.sort(function (Ea, Fa) {
var Ga = qa[Ea], Ha = qa[Fa];
if (sa[Ga.kind] !== sa[Ha.kind]) return sa[Ga.kind] - sa[Ha.kind];
var Ia = Ga.kind === "perfil" ? Ga.rep.nomePerfil : (Ga.kind === "chapa" ? ("000000" + Math.round(Ga.rep.t * 10)).slice(-6) : Ga.rep.tipoMec), Ja = Ha.kind === "perfil" ? Ha.rep.nomePerfil : (Ha.kind === "chapa" ? ("000000" + Math.round(Ha.rep.t * 10)).slice(-6) : Ha.rep.tipoMec);
if (Ia !== Ja) return Ia < Ja ? -1 : 1;
var Ka = j(Ga.rep.L, 0) * (Ga.rep.B || 1), La = j(Ha.rep.L, 0) * (Ha.rep.B || 1);
if (Ka !== La) return La - Ka;
return Ea < Fa ? -1 : Ea > Fa ? 1 : 0;
});
var ta = { perfil: 0, chapa: 0, mec: 0 }, ua = {}, va = [];
ra.forEach(function (Ea) {
var Fa = qa[Ea]; ta[Fa.kind]++; Fa.marca = (oa.prefixos && oa.prefixos[Fa.kind] || H[Fa.kind]) + ta[Fa.kind];
Fa.ids.forEach(function (Ga) { ua[Ga] = Fa.marca; });
va.push(Fa);
});
var wa = {}; pa.pecas.forEach(function (Ea) { wa[Ea.id] = Ea; });
function xa(Ea, Fa) { if (!Ea || Fa > 20) return Ea; var Ga = Ea.soldadaEm; return Ga != null && wa[Ga] ? xa(wa[Ga], Fa + 1) : Ea; }
var ya = {}, za = [];
pa.pecas.forEach(function (Ea) { var Fa = xa(Ea, 0); if (!ya[Fa.id]) { ya[Fa.id] = { principal: Fa.id, ids: [] }; za.push(Fa.id); } ya[Fa.id].ids.push(Ea.id); });
var Aa = {}, Ba = [];
za.forEach(function (Ea) {
var Fa = ya[Ea], Ga = Fa.ids.filter(function (Ja) { return Ja !== Ea; }).map(function (Ja) { return ua[Ja]; }).sort();
var Ha = ua[Ea] + "<" + Ga.join(",");
if (!Aa[Ha]) { Aa[Ha] = { assin: Ha, principal: ua[Ea], partes: Ga, conjuntos: [], massa: 0 }; Ba.push(Ha); }
var Ia = 0; Fa.ids.forEach(function (Ja) { Ia += j(wa[Ja].massa, 0); });
Aa[Ha].massa = Ia; Aa[Ha].conjuntos.push({ principal: Ea, ids: Fa.ids });
});
Ba.sort(function (Ea, Fa) { return Ea < Fa ? -1 : Ea > Fa ? 1 : 0; });
var Ca = {}, Da = [];
Ba.forEach(function (Ea, Fa) {
var Ga = Aa[Ea]; Ga.marca = "A" + (Fa + 1);
Ga.conjuntos.forEach(function (Ha) { Ha.ids.forEach(function (Ia) { Ca[Ia] = Ga.marca; }); });
Da.push(Ga);
});
return { grupos: va, marcaDe: ua, conjuntos: Da, conjuntoDe: Ca, pecas: pa.pecas, parafusos: pa.parafusos, avisos: pa.avisos };
}
function J(na) {
var oa = I(na), pa = {};
Object.keys(oa.marcaDe).forEach(function (qa) { pa[qa] = oa.marcaDe[qa]; });
return Object.keys(pa).length ? { op: "marcar", marcas: pa } : null;
}
function K(na) { return "  " + na; }
function L(na) { var oa = p(na); while (oa.length < 10) oa = " " + oa; return oa; }
function M(na, oa, pa, qa) { return "  " + na + L(oa) + " " + L(pa) + (qa || ""); }
function N(na, oa) {
oa = oa || {};
var pa = [], qa = oa.marca || na.marcaAtual || ("ID" + na.id), ra = Math.max(1, Math.round(j(oa.qtd, 1)));
pa.push("ST");
pa.push("** " + qa + ".nc1 — NativBIM (DSTV NC1, 7ª ed. jul/1998)".replace(/[^\x20-\x7e]/g, function (ya) { return { "ç": "c", "Ç": "C", "—": "-", "ª": "a" }[ya] || "?"; }));
pa.push(K(oa.pedido || "1")); pa.push(K(oa.desenho || qa)); pa.push(K(oa.fase || "1")); pa.push(K(qa));
pa.push(K(O(na.aco || "")));
pa.push(K(ra));
if (na.kind === "chapa") {
pa.push(K("PL" + l(na.t) + "*" + Math.round(na.B))); pa.push(K("B"));
[na.L, na.B, na.t, na.t, na.t, 0].forEach(function (ya) { pa.push(K(p(ya))); });
pa.push(K(p(7850 * na.t / 1000 * na.B / 1000))); pa.push(K(p(2 * (na.B + na.t) / 1000)));
[0, 0, 0, 0].forEach(function (ya) { pa.push(K(p(ya))); });
} else {
var sa = na.dims, ta = na.cortes;
pa.push(K(O(na.nomePerfil))); pa.push(K(na.codigo));
[na.L, sa.h, sa.b, sa.tf, sa.tw, sa.r].forEach(function (ya) { pa.push(K(p(ya))); });
pa.push(K(p(na.kgm))); pa.push(K(p(na.m2m)));
[ta.almaIni, ta.almaFim, ta.abaIni, ta.abaFim].forEach(function (ya) { pa.push(K(p(ya))); });
}
pa.push(K(O(oa.texto1 || na.papel || ""))); pa.push(K(O(oa.texto2 || ""))); pa.push(K(O(oa.texto3 || ""))); pa.push(K(O(oa.texto4 || "")));
var ua = na.kind === "chapa" ? [{ face: "v", poli: na.contorno }] : Q(na);
if (ua.length) {
pa.push("AK");
ua.forEach(function (ya) {
var za = P(ya.poli);
za.concat([za[0]]).forEach(function (Aa) { pa.push(M(ya.face, Aa[0], Aa[1], " " + L(0))); });
});
}
if (na.kind === "chapa" && na.recortes.length) {
pa.push("IK");
na.recortes.forEach(function (ya) { var za = P(ya); za.concat([za[0]]).forEach(function (Aa) { pa.push(M("v", Aa[0], Aa[1], " " + L(0))); }); });
}
var va = na.kind === "chapa" ? na.furos.map(function (ya) { var za = JSON.parse(JSON.stringify(ya)); za.face = "v"; return za; }) : na.furos;
if (va.length) {
pa.push("BO");
va.forEach(function (ya) {
var za = " " + L(ya.d) + " " + L(0);
if (j(ya.l, ya.d) > j(ya.d, 0) + 0.05) za += "l" + L(j(ya.l, 0) - j(ya.d, 0)) + " " + L(0) + " " + L(j(ya.ang, 0));
pa.push(M(ya.face, ya.x, ya.y, za));
});
}
pa.push("SI");
var wa = na.kind === "chapa" ? Math.min(30, na.L / 4) : Math.min(100, na.L / 4), xa = na.kind === "chapa" ? Math.min(20, na.B / 4) : (na.dims ? na.dims.h / 2 : 20);
pa.push(M("v", wa, xa, " " + L(0) + " 10 " + O(qa)));
pa.push("EN");
return pa.join("\r\n") + "\r\n";
}
function O(na) { return q(na).normalize ? q(na).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\x20-\x7e]/g, "?") : q(na).replace(/[^\x20-\x7e]/g, "?"); }
function P(na) {
var oa = [];
na.forEach(function (pa) { var qa = [m(pa[0]), m(pa[1])]; if (!oa.length || Math.abs(oa[oa.length - 1][0] - qa[0]) > 0.005 || Math.abs(oa[oa.length - 1][1] - qa[1]) > 0.005) oa.push(qa); });
while (oa.length > 1 && Math.abs(oa[0][0] - oa[oa.length - 1][0]) < 0.005 && Math.abs(oa[0][1] - oa[oa.length - 1][1]) < 0.005) oa.pop();
return oa;
}
function Q(na) {
var oa = na.dims, pa = na.cortes, qa = function (ua) { return Math.tan(j(ua, 0) * Math.PI / 180); }, ra = na.L, sa = [];
var ta = c().faces(na.perfil);
ta.forEach(function (ua) {
var va = o(ua.larg), wa = o(ua.y0), xa = o(ua.meio);
function ya(za, Aa) {
var Ba = ua.eixoY === "b" ? { a: xa, b: za + wa } : { a: za + wa, b: xa };
return (Aa ? ra + qa(pa.almaFim) * Ba.b + qa(pa.abaFim) * Ba.a : qa(pa.almaIni) * Ba.b + qa(pa.abaIni) * Ba.a);
}
sa.push({ face: ua.face, poli: [[ya(0, false), 0], [ya(0, true), 0], [ya(va, true), va], [ya(va, false), va]] });
});
void oa;
return sa;
}
var R = ["pedido", "desenho", "fase", "peca", "aco", "quantidade", "perfil", "codigo", "comprimento", "altura", "larguraAba", "espAba", "espAlma", "raio", "kgm", "m2m",
"corteAlmaIni", "corteAlmaFim", "corteAbaIni", "corteAbaFim", "texto1", "texto2", "texto3", "texto4"];
function S(na) {
var oa = q(na).split(/\r?\n/), pa = null, qa = [], ra = {}, sa = [], ta = [];
oa.forEach(function (va, wa) {
if (/^\*\*/.test(va)) return;
if (pa === "ST" && /^\s/.test(va)) { qa.push(va.trim()); return; }
if (!va.trim()) return;
var xa = /^([A-Z]{2})\s*$/.exec(va);
if (xa) { pa = xa[1]; if (pa !== "ST" && pa !== "EN") { ra[pa] = ra[pa] || []; ta.push(pa); } return; }
if (!/^\s/.test(va)) { sa.push("linha " + (wa + 1) + ": fora de bloco: " + va); return; }
if (pa === "ST") { qa.push(va.trim()); return; }
if (!pa || pa === "EN") { sa.push("linha " + (wa + 1) + ": dado depois do EN"); return; }
var ya = va.trim().split(/\s+/), za = ya.shift();
if (!/^[ouvh]$/.test(za)) { sa.push("linha " + (wa + 1) + ": face inválida " + za); return; }
var Aa = [], Ba = [];
ya.forEach(function (Da) { var Ea = /^(-?\d+(?:\.\d+)?)([a-z]?)$/.exec(Da); if (Ea) { Aa.push(Number(Ea[1])); Ba.push(Ea[2]); } else Aa.push(Da); });
var Ca = { face: za, x: Aa[0], y: Aa[1] };
if (pa === "BO") { Ca.d = Aa[2]; Ca.prof = Aa[3]; if (Ba[3] === "l") { Ca.oblongo = { ext: Aa[4], larg: Aa[5], ang: Aa[6] }; } }
else if (pa === "AK" || pa === "IK") Ca.raio = Aa[2];
else if (pa === "SI") { Ca.ang = Aa[2]; Ca.alt = Aa[3]; Ca.texto = ya.slice(4).join(" "); }
ra[pa].push(Ca);
});
var ua = {};
R.forEach(function (va, wa) { var xa = qa[wa]; ua[va] = xa == null ? null : (/^(comprimento|altura|larguraAba|espAba|espAlma|raio|kgm|m2m|corte)/.test(va) || va === "quantidade" ? Number(xa) : xa); });
if (qa.length < 24) sa.push("cabeçalho ST com " + qa.length + " linhas (são 24)");
if (!/\bEN\s*$/m.test(q(na))) sa.push("sem o bloco EN");
["AK", "IK"].forEach(function (va) {
var wa = {}; k(ra[va]).forEach(function (xa) { (wa[xa.face] = wa[xa.face] || []).push(xa); });
Object.keys(wa).forEach(function (xa) {
var ya = wa[xa]; if (ya.length < 4) { sa.push(va + " face " + xa + ": contorno com menos de 3 pontos"); return; }
});
});
return { ok: !sa.length, cabecalho: ua, blocos: ra, ordem: ta, erros: sa };
}
var T = { I: 1, U: 1, L: 1, M: 1, RO: 1, RU: 1, B: 1 };
function U(na) { return typeof na === "number" && isFinite(na) && na > 0; }
function V(na, oa) {
oa = oa || {};
var pa = oa.marca || na.marcaAtual || ("ID" + na.id), qa = [], ra = "marca " + pa + ": ";
function sa(Fa) { qa.push(ra + Fa + " — .nc1 NÃO gerado"); return { ok: false, texto: null, avisos: qa, marca: pa }; }
if (!na || (na.kind !== "perfil" && na.kind !== "chapa")) return sa("peça sem forma de perfil ou chapa");
if (!U(na.L)) return sa("comprimento ausente ou inválido");
var ta, ua = {}; Object.keys(na).forEach(function (Fa) { ua[Fa] = na[Fa]; });
if (na.kind === "perfil") {
var va = na.dims || {};
if (!T[na.codigo]) return sa("perfil \"" + q(na.nomePerfil) + "\" sem código DSTV reconhecido (I, U, L, M, RO, RU ou B)");
if (!q(na.nomePerfil).trim()) return sa("perfil sem nome");
var wa = na.codigo === "I" || na.codigo === "U" || na.codigo === "L" || na.codigo === "M" ? ["h", "b", "tf", "tw"] : (na.codigo === "RO" ? ["h", "tf"] : (na.codigo === "RU" ? ["h"] : ["h", "b"]));
var xa = wa.filter(function (Fa) { return !U(va[Fa]); });
if (xa.length) return sa("perfil \"" + q(na.nomePerfil) + "\" sem a dimensão da seção (" + xa.join(", ") + ")");
if (!U(na.kgm)) return sa("perfil \"" + q(na.nomePerfil) + "\" sem massa por metro");
ta = { x0: -0.5, x1: na.L + 0.5, y0: -0.5, y1: Math.max(va.h || 0, va.b || 0) + 0.5 };
} else {
var ya = k(na.contorno);
if (ya.length < 3 || P(ya).length < 3) return sa("contorno da chapa com menos de 3 pontos");
if (!U(na.t)) return sa("chapa sem espessura");
if (!U(na.B)) return sa("chapa sem largura");
var za = ya.map(function (Fa) { return Fa[0]; }), Aa = ya.map(function (Fa) { return Fa[1]; });
ta = { x0: Math.min.apply(null, za) - 0.5, x1: Math.max.apply(null, za) + 0.5, y0: Math.min.apply(null, Aa) - 0.5, y1: Math.max.apply(null, Aa) + 0.5 };
for (var Ba = 0; Ba < ya.length; Ba++) if (!isFinite(ya[Ba][0]) || !isFinite(ya[Ba][1])) return sa("contorno com coordenada inválida");
}
var Ca = [];
k(na.furos).forEach(function (Fa, Ga) {
var Ha = Ga + 1;
if (!U(Fa.d)) { qa.push(ra + "furo " + Ha + " sem diâmetro — fora do BO"); return; }
if (!isFinite(Fa.x) || !isFinite(Fa.y)) { qa.push(ra + "furo " + Ha + " sem posição — fora do BO"); return; }
if (Fa.x < ta.x0 || Fa.x > ta.x1 || (na.kind === "chapa" && (Fa.y < ta.y0 || Fa.y > ta.y1))) { qa.push(ra + "furo " + Ha + " (x " + p(Fa.x) + ", y " + p(Fa.y) + ") fora da peça — fora do BO"); return; }
Ca.push(Fa);
});
ua.furos = Ca;
if (Ca.some(function (Fa) { return j(Fa.l, Fa.d) > j(Fa.d, 0) + 0.05; })) qa.push(ra + "furo oblongo gravado em BO com \"l\" (valor de partida; conferir no pós-processador)");
var Da = N(ua, oa), Ea = S(Da);
if (!Ea.ok) return sa("o arquivo escrito não passou na releitura (" + Ea.erros[0] + ")");
if (Ea.cabecalho.codigo !== (na.kind === "chapa" ? "B" : na.codigo) || (Ea.blocos.BO || []).length !== Ca.length || (na.kind === "chapa" && (Ea.blocos.IK || []).length !== k(na.recortes).reduce(function (Fa, Ga) { return Fa + P(Ga).length + 1; }, 0))) return sa("releitura divergente do que foi pedido");
return { ok: true, texto: Da, avisos: qa, marca: pa };
}
function W(na) { var oa = Math.round(j(na, 0) * 1e4) / 1e4; return String(Math.abs(oa) < 1e-9 ? 0 : oa); }
function X() { this.e = []; this.ext = [Infinity, Infinity, -Infinity, -Infinity]; }
X.prototype.pt = function (na, oa) { if (na < this.ext[0]) this.ext[0] = na; if (oa < this.ext[1]) this.ext[1] = oa; if (na > this.ext[2]) this.ext[2] = na; if (oa > this.ext[3]) this.ext[3] = oa; };
X.prototype.poli = function (na, oa, pa) {
var qa = this, ra = ["0", "POLYLINE", "8", na, "66", "1", "10", "0", "20", "0", "30", "0", "70", "1"];
oa.forEach(function (sa, ta) { qa.pt(sa[0], sa[1]); ra.push("0", "VERTEX", "8", na, "10", W(sa[0]), "20", W(sa[1]), "30", "0"); if (pa && pa[ta]) ra.push("42", W(pa[ta])); });
ra.push("0", "SEQEND", "8", na);
this.e.push(ra.join("\n"));
};
X.prototype.linha = function (na, oa, pa) { this.pt(oa[0], oa[1]); this.pt(pa[0], pa[1]); this.e.push(["0", "LINE", "8", na, "10", W(oa[0]), "20", W(oa[1]), "30", "0", "11", W(pa[0]), "21", W(pa[1]), "31", "0"].join("\n")); };
X.prototype.circulo = function (na, oa, pa, qa) { this.pt(oa - qa, pa - qa); this.pt(oa + qa, pa + qa); this.e.push(["0", "CIRCLE", "8", na, "10", W(oa), "20", W(pa), "30", "0", "40", W(qa)].join("\n")); };
X.prototype.texto = function (na, oa, pa, qa, ra) { this.e.push(["0", "TEXT", "8", na, "10", W(oa), "20", W(pa), "30", "0", "40", W(qa), "1", O(ra)].join("\n")); };
X.prototype.escrever = function (na) {
var oa = this.ext[0] === Infinity ? [0, 0, 0, 0] : this.ext;
var pa = ["0", "SECTION", "2", "HEADER", "9", "$ACADVER", "1", "AC1009", "9", "$INSBASE", "10", "0", "20", "0", "30", "0",
"9", "$EXTMIN", "10", W(oa[0]), "20", W(oa[1]), "30", "0", "9", "$EXTMAX", "10", W(oa[2]), "20", W(oa[3]), "30", "0", "0", "ENDSEC"];
var qa = ["0", "SECTION", "2", "TABLES", "0", "TABLE", "2", "LAYER", "70", String(na.length)];
na.forEach(function (ra) { qa.push("0", "LAYER", "2", ra[0], "70", "0", "62", String(ra[1]), "6", "CONTINUOUS"); });
qa.push("0", "ENDTAB", "0", "ENDSEC");
return pa.concat(qa).concat(["0", "SECTION", "2", "ENTITIES"]).join("\n") + "\n" + this.e.join("\n") + "\n0\nENDSEC\n0\nEOF\n";
};
var Y = [["CUT_OUTSIDE", 7], ["CUT_INSIDE", 1], ["ETCH", 3], ["CHAPA_PADRAO", 8], ["BEND", 5], ["BEND_TEXT", 3]];
function Z(na) {
var oa = j(na.d, 0), pa = j(na.l, oa), qa = oa / 2, ra = (pa - oa) / 2, sa = j(na.ang, 0) * Math.PI / 180, ta = Math.cos(sa), ua = Math.sin(sa);
var va = [[ra, -qa], [ra, qa], [-ra, qa], [-ra, -qa]].map(function (wa) { return [na.x + wa[0] * ta - wa[1] * ua, na.y + wa[0] * ua + wa[1] * ta]; });
return { pts: va, bulges: [1, 0, 1, 0] };
}
function _(na, oa, pa, qa, ra, sa) {
function ta(va) { var wa = va[0], xa = va[1]; if (ra) { var ya = wa; wa = -xa; xa = ya; } return [wa + pa, xa + qa]; }
na.poli("CUT_OUTSIDE", P(oa.contorno).map(ta));
oa.furos.forEach(function (va) {
if (j(va.l, va.d) > j(va.d, 0) + 0.05) { var wa = Z(va); na.poli("CUT_INSIDE", wa.pts.map(ta), wa.bulges); }
else { var xa = ta([va.x, va.y]); na.circulo("CUT_INSIDE", xa[0], xa[1], j(va.d, 0) / 2); }
});
oa.recortes.forEach(function (va) { na.poli("CUT_INSIDE", P(va).map(ta)); });
if (oa.dobras && oa.dobras.length && g()) g().dxfDobras(na, { dobras: oa.dobras }, ta, oa.B);
var ua = ta([Math.min(15, oa.L / 5), Math.min(10, oa.B / 5)]);
na.texto("ETCH", ua[0], ua[1], Math.max(4, Math.min(10, Math.min(oa.L, oa.B) / 8)), sa || oa.marcaAtual || ("ID" + oa.id));
}
function $(na, oa) { var pa = new X(); _(pa, na, 0, 0, false, oa); return pa.escrever(na.dobras && na.dobras.length ? Y.slice(0, 3).concat(Y.slice(4)) : Y.slice(0, 3)); }
function aa(na, oa) {
oa = oa || {};
var pa = h(); if (!pa) return { chapas: 0, pecas: 0, fora: na.map(function (Da) { return Da.marca; }), aproveitamento: 0, chapaPadrao: [0, 0], texto: "", compra: [] };
var qa = { chapas: oa.chapas || (oa.L || oa.B ? [[j(oa.B, 1200), j(oa.L, 3000)]] : null), folga: oa.folga, borda: oa.borda };
var ra = {};
var sa = na.map(function (Da) { var Ea = Da.p; ra[Da.marca] = Ea; return { marca: Da.marca, w: Ea.L, h: Ea.B, qtd: Da.qtd, area: j(Ea.areaLiq, 0) > 0 ? Ea.areaLiq * 1e6 : Ea.L * Ea.B, t: Ea.t, aco: Ea.aco }; });
var ta = pa.nestingChapas(sa, qa), ua = new X(), va = 0, wa = 0, xa = 0, ya = [], za = 0, Aa = 0, Ba = [];
ta.grupos.forEach(function (Da) {
Da.chapas.forEach(function (Ea) {
ua.poli("CHAPA_PADRAO", [[va, 0], [va + Ea.W, 0], [va + Ea.W, Ea.H], [va, Ea.H]]);
Ea.pecas.forEach(function (Fa) {
var Ga = ra[Fa.marca], Ha = Ga.contorno.map(function (La) { return La[0]; }), Ia = Ga.contorno.map(function (La) { return La[1]; }), Ja = Math.min.apply(null, Ha), Ka = Math.min.apply(null, Ia);
if (Fa.girada) _(ua, Ga, va + Fa.x + Math.max.apply(null, Ia), Fa.y - Ja, true, Fa.marca);
else _(ua, Ga, va + Fa.x - Ja, Fa.y - Ka, false, Fa.marca);
xa++;
});
va += Ea.W + 200; wa++;
});
ya = ya.concat(Da.fora.map(function (Ea) { return Ea.marca; }));
za += Da.areaChapasM2; Aa += Da.areaPecasM2; Ba = Ba.concat(Da.compra);
});
var Ca = ta.config.chapas[0];
return { chapas: wa, pecas: xa, fora: ya, aproveitamento: za ? l(100 * Aa / za) : 0, chapaPadrao: [Ca[1], Ca[0]], compra: Ba, detalhe: ta, texto: ua.escrever(Y) };
}
function ba(na) {
if (na.kind === "perfil") return na.nomePerfil + " × " + Math.round(na.L) + " mm";
if (na.kind === "chapa" && na.dobras) return "Chapa dobrada #" + r(na.t, 1) + (na.dobrada && na.dobrada.rot ? " " + na.dobrada.rot : "") + " — planificada " + Math.round(na.L) + " × " + Math.round(na.B) + " mm (" + na.dobras.length + " dobra" + (na.dobras.length > 1 ? "s" : "") + ")";
if (na.kind === "chapa") return "Chapa #" + r(na.t, 1) + " × " + Math.round(na.L) + " × " + Math.round(na.B) + " mm";
return na.papel + " Ø" + r(na.D, 1) + (na.d ? "/Ø" + r(na.d, 1) : "") + " × " + Math.round(na.L) + " mm";
}
function ca(na, oa) {
var pa = oa || I(na), qa = {}; pa.pecas.forEach(function (Da) { qa[Da.id] = Da; });
var ra = f();
function sa(Da) {
if (ra && ra.pesoDe) { var Ea = ra.pesoDe({ tipo: Da.ifc || "IFCPLATE", nome: Da.nome, qto: { massa: Da.massa } }, {}); if (Ea && Ea.ok) return Ea.kg; }
return j(Da.massa, 0);
}
var ta = pa.grupos.map(function (Da) {
var Ea = Da.rep, Fa = sa(Ea), Ga = j(Ea.area, 0);
return { marca: Da.marca, tipo: Ea.kind === "perfil" ? "Perfil" : (Ea.kind === "chapa" ? "Chapa" : "Mecânica"), papel: Ea.papel, descricao: ba(Ea), perfil: Ea.kind === "perfil" ? Ea.nomePerfil : (Ea.kind === "chapa" ? "Chapa " + r(Ea.t, 1) + " mm" : Ea.tipoMec),
comprimento: Math.round(j(Ea.L, 0)), quantidade: Da.ids.length, aco: Ea.aco, pesoUnit: m(Fa), pesoTotal: m(Fa * Da.ids.length), pinturaUnit: n(Ga), pinturaTotal: n(Ga * Da.ids.length), furos: k(Ea.furos).length, conjunto: pa.conjuntoDe[Da.ids[0]] || "",
acabamento: Ea.acab && i() ? i().tipoNome(Ea.acab.tipo) : "", cor: Ea.acab && i() ? i().corCodigo(Ea.acab) : "" };
});
var ua = pa.conjuntos.map(function (Da) {
var Ea = Da.conjuntos[0], Fa = 0, Ga = 0;
Ea.ids.forEach(function (Ia) { Fa += sa(qa[Ia]); Ga += j(qa[Ia].area, 0); });
var Ha = {}; Da.partes.forEach(function (Ia) { Ha[Ia] = (Ha[Ia] || 0) + 1; });
return { marca: Da.marca, principal: Da.principal, descricao: ba(qa[Ea.principal]), partes: Object.keys(Ha).sort().map(function (Ia) { return Ha[Ia] + "× " + Ia; }).join(", "), quantidade: Da.conjuntos.length,
pesoUnit: m(Fa), pesoTotal: m(Fa * Da.conjuntos.length), pinturaTotal: n(Ga * Da.conjuntos.length), ids: Da.conjuntos.map(function (Ia) { return Ia.principal; }) };
});
var va = {};
pa.parafusos.forEach(function (Da) {
var Ea = Da.papel + "|" + Da.idP + "|" + Da.Lmm + "|" + Da.classe;
if (!va[Ea]) va[Ea] = { tipo: Da.papel, diametro: Da.idP, comprimento: Da.Lmm, classe: Da.classe, norma: ((d() && d().CLASSES[Da.classe]) || {}).norma || Da.classe, quantidade: 0, porcas: 0, arruelas: 0, pesoTotal: 0 };
va[Ea].quantidade += Da.qtd == null ? 1 : Da.qtd; va[Ea].porcas += Da.porcas; va[Ea].arruelas += Da.arruelas; va[Ea].pesoTotal += Da.massa;
});
pa.pecas.filter(function (Da) { return Da.papel === "Tirante"; }).forEach(function (Da) {
var Ea = Math.round(Da.dims.h * 10) / 10, Fa = "Tirante|" + Ea;
if (!va[Fa]) va[Fa] = { tipo: "Porca e arruela do tirante", diametro: "Ø" + r(Ea, 1) + " mm", comprimento: "", classe: "", norma: "2 porcas e 2 arruelas por ponta (valor de partida)", quantidade: 0, porcas: 0, arruelas: 0, pesoTotal: 0 };
va[Fa].porcas += 4; va[Fa].arruelas += 4;
});
var wa = Object.keys(va).sort().map(function (Da) { var Ea = va[Da]; Ea.pesoTotal = m(Ea.pesoTotal); return Ea; });
var xa = {};
pa.pecas.filter(function (Da) { return Da.kind === "chapa"; }).forEach(function (Da) {
var Ea = ("000000" + Math.round(Da.t * 10)).slice(-6) + "|" + Da.aco;
if (!xa[Ea]) xa[Ea] = { espessura: Da.t, aco: Da.aco, pecas: 0, area: 0, peso: 0, marcas: [] };
xa[Ea].pecas++; xa[Ea].area += j(Da.areaLiq, 0) > 0 ? Da.areaLiq : Da.L * Da.B / 1e6; xa[Ea].peso += sa(Da);
var Fa = pa.marcaDe[Da.id]; if (xa[Ea].marcas.indexOf(Fa) < 0) xa[Ea].marcas.push(Fa);
});
var ya = Object.keys(xa).sort().map(function (Da) { var Ea = xa[Da]; Ea.area = n(Ea.area); Ea.peso = m(Ea.peso); Ea.marcas = Ea.marcas.sort().join(", "); return Ea; });
var za = {};
pa.pecas.forEach(function (Da) { var Ea = (Da.kind === "perfil" ? "Perfis" : (Da.kind === "chapa" ? "Chapas" : "Peças mecânicas")) + " — " + Da.aco; za[Ea] = za[Ea] || { material: Ea, peso: 0, pecas: 0, pintura: 0 }; za[Ea].peso += sa(Da); za[Ea].pecas++; za[Ea].pintura += j(Da.area, 0); });
var Aa = 0; pa.parafusos.forEach(function (Da) { Aa += Da.massa; });
if (pa.parafusos.length) za.par = { material: "Parafusos, porcas e arruelas (massa pela geometria — estimada)", peso: Aa, pecas: pa.parafusos.length, pintura: 0 };
var Ba = Object.keys(za).sort().map(function (Da) { var Ea = za[Da]; Ea.peso = m(Ea.peso); Ea.pintura = n(Ea.pintura); return Ea; });
var Ca = { peso: 0, pecas: 0, pintura: 0, parafusos: pa.parafusos.length };
Ba.forEach(function (Da) { Ca.peso += Da.peso; Ca.pintura += Da.pintura; if (Da !== za.par) Ca.pecas += Da.pecas; });
Ca.peso = m(Ca.peso); Ca.pintura = n(Ca.pintura); Ca.kN = m(Ca.peso * 9.80665 / 1000);
return { pecas: ta, conjuntos: ua, parafusos: wa, chapas: ya, resumo: Ba, totais: Ca, numeracao: pa };
}
function da(na, oa, pa) {
pa = pa || {};
var qa = new oa.Workbook(); qa.creator = "OrçaPRO"; qa.created = pa.data ? new Date(pa.data) : new Date(0);
function ra(ua, va, wa, xa) {
var ya = qa.addWorksheet(ua);
ya.columns = va.map(function (Aa) { return { header: Aa[1], key: Aa[0], width: Aa[2] || 14 }; });
wa.forEach(function (Aa) { ya.addRow(Aa); });
ya.getRow(1).font = { bold: true }; ya.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDDE5EE" } };
ya.views = [{ state: "frozen", ySplit: 1 }];
if (xa) { var za = ya.addRow(xa); za.font = { bold: true }; }
va.forEach(function (Aa, Ba) { if (Aa[3]) ya.getColumn(Ba + 1).numFmt = Aa[3]; });
return ya;
}
var sa = 0; na.pecas.forEach(function (ua) { sa += ua.pesoTotal; });
ra("Peças", [["marca", "Marca", 8], ["tipo", "Tipo", 10], ["papel", "Função", 24], ["perfil", "Perfil / chapa", 22], ["comprimento", "Comprimento (mm)", 16, "0"], ["quantidade", "Qtd", 6, "0"], ["aco", "Aço", 18],
["pesoUnit", "Peso unit. (kg)", 14, "#,##0.00"], ["pesoTotal", "Peso total (kg)", 14, "#,##0.00"], ["pinturaUnit", "Pintura unit. (m²)", 16, "#,##0.000"], ["pinturaTotal", "Pintura total (m²)", 16, "#,##0.000"], ["furos", "Furos", 7], ["conjunto", "Conjunto", 10], ["acabamento", "Acabamento", 24], ["cor", "Cor (RAL)", 14]],
na.pecas, { marca: "TOTAL", pesoTotal: m(sa), pinturaTotal: n(na.pecas.reduce(function (ua, va) { return ua + va.pinturaTotal; }, 0)) });
ra("Conjuntos", [["marca", "Conjunto", 10], ["principal", "Peça principal", 14], ["descricao", "Descrição", 30], ["partes", "Partes soldadas", 34], ["quantidade", "Qtd", 6, "0"], ["pesoUnit", "Peso unit. (kg)", 14, "#,##0.00"], ["pesoTotal", "Peso total (kg)", 14, "#,##0.00"], ["pinturaTotal", "Pintura (m²)", 14, "#,##0.000"]],
na.conjuntos.map(function (ua) { var va = {}; Object.keys(ua).forEach(function (wa) { if (wa !== "ids") va[wa] = ua[wa]; }); return va; }), { marca: "TOTAL", pesoTotal: m(na.conjuntos.reduce(function (ua, va) { return ua + va.pesoTotal; }, 0)) });
ra("Parafusos", [["tipo", "Tipo", 22], ["diametro", "Diâmetro", 10], ["comprimento", "Comprimento (mm)", 16], ["classe", "Classe", 10], ["norma", "Norma", 36], ["quantidade", "Qtd", 7, "0"], ["porcas", "Porcas", 8, "0"], ["arruelas", "Arruelas", 9, "0"], ["pesoTotal", "Peso (kg, estimado)", 16, "#,##0.00"]],
na.parafusos, { tipo: "TOTAL", quantidade: na.parafusos.reduce(function (ua, va) { return ua + va.quantidade; }, 0), porcas: na.parafusos.reduce(function (ua, va) { return ua + va.porcas; }, 0), arruelas: na.parafusos.reduce(function (ua, va) { return ua + va.arruelas; }, 0) });
ra("Chapas", [["espessura", "Espessura (mm)", 14, "0.0"], ["aco", "Aço", 16], ["pecas", "Peças", 8, "0"], ["area", "Área líquida (m²)", 16, "#,##0.000"], ["peso", "Peso (kg)", 12, "#,##0.00"], ["marcas", "Marcas", 40]], na.chapas,
{ aco: "TOTAL", pecas: na.chapas.reduce(function (ua, va) { return ua + va.pecas; }, 0), area: n(na.chapas.reduce(function (ua, va) { return ua + va.area; }, 0)), peso: m(na.chapas.reduce(function (ua, va) { return ua + va.peso; }, 0)) });
ra("Resumo", [["material", "Material", 50], ["pecas", "Peças", 8, "0"], ["peso", "Peso (kg)", 14, "#,##0.00"], ["pintura", "Pintura (m²)", 14, "#,##0.000"]], na.resumo, { material: "TOTAL (" + r(na.totais.kN) + " kN)", pecas: na.totais.pecas, peso: na.totais.peso, pintura: na.totais.pintura });
var ta = qa.addWorksheet("Leia-me");
["NativBIM — Metálica & Mecânica: listas de fabricação.", "Modelagem, detalhamento e fabricação — NÃO é cálculo estrutural: perfis, parafusos e chapas de partida devem ser conferidos pelo projeto estrutural.",
"Peso das peças = geometria modelada × 7 850 kg/m³ (furos descontados). Parafusos: massa estimada pela geometria.",
"Distâncias de furo conferidas pela ABNT NBR 8800:2008 (6.3.9 a 6.3.12); valores marcados \"de partida\" estão na tela \"De onde vem cada número\"."].forEach(function (ua) { ta.addRow([ua]); });
ta.getColumn(1).width = 140;
return qa;
}
function ea(na) { return q(na).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function fa(na, oa, pa, qa) { var ra = Math.max(na / pa, oa / qa); var sa = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200]; for (var ta = 0; ta < sa.length; ta++) if (sa[ta] >= ra) return sa[ta]; return Math.ceil(ra / 100) * 100; }
function ga(na, oa, pa) {
var qa = 260, ra = 150, sa = fa(na.L, na.B, qa - 40, ra - 50), ta = 30, ua = 25 + na.B / sa, va = [];
function wa(Aa) { return ta + Aa / sa; } function xa(Aa) { return ua - Aa / sa; }
va.push('<polygon points="' + na.contorno.map(function (Aa) { return wa(Aa[0]).toFixed(2) + "," + xa(Aa[1]).toFixed(2); }).join(" ") + '" fill="#eef2f6" stroke="#111" stroke-width="0.5"/>');
na.recortes.forEach(function (Aa) { va.push('<polygon points="' + Aa.map(function (Ba) { return wa(Ba[0]).toFixed(2) + "," + xa(Ba[1]).toFixed(2); }).join(" ") + '" fill="#fff" stroke="#111" stroke-width="0.35"/>'); });
na.furos.forEach(function (Aa, Ba) {
var Ca = j(Aa.d, 0) / 2 / sa;
if (j(Aa.l, Aa.d) > j(Aa.d, 0) + 0.05) va.push('<rect x="' + (wa(Aa.x) - j(Aa.l, 0) / 2 / sa).toFixed(2) + '" y="' + (xa(Aa.y) - Ca).toFixed(2) + '" width="' + (j(Aa.l, 0) / sa).toFixed(2) + '" height="' + (2 * Ca).toFixed(2) + '" rx="' + Ca.toFixed(2) + '" fill="#fff" stroke="#111" stroke-width="0.35" transform="rotate(' + (-j(Aa.ang, 0)) + ' ' + wa(Aa.x).toFixed(2) + ' ' + xa(Aa.y).toFixed(2) + ')"/>');
else va.push('<circle cx="' + wa(Aa.x).toFixed(2) + '" cy="' + xa(Aa.y).toFixed(2) + '" r="' + Math.max(0.4, Ca).toFixed(2) + '" fill="#fff" stroke="#111" stroke-width="0.35"/>');
va.push('<text x="' + (wa(Aa.x) + Ca + 0.6).toFixed(2) + '" y="' + (xa(Aa.y) - Ca - 0.4).toFixed(2) + '" font-size="2.2" fill="#b3261e">' + (Ba + 1) + '</text>');
});
ia(va, na.furos.map(function (Aa) { return Aa.x; }), wa, xa(0) + 6, "x", na.L, wa(0));
ia(va, na.furos.map(function (Aa) { return Aa.y; }), xa, wa(0) - 6, "y", na.B, xa(0));
var ya = { cabecalho: ["Furo", "x (mm)", "y (mm)", "Ø (mm)", "Tipo"], linhas: na.furos.map(function (Aa, Ba) { return [String(Ba + 1), r(Aa.x, 1), r(Aa.y, 1), r(Aa.d, 1) + (j(Aa.l, Aa.d) > j(Aa.d, 0) + 0.05 ? " × " + r(Aa.l, 1) : ""), Aa.tipo]; }) };
var za = (oa || "") + " — " + na.papel + " · chapa #" + r(na.t, 1) + " mm · " + Math.round(na.L) + " × " + Math.round(na.B) + " mm · " + na.aco + " · " + r(na.massa, 2) + " kg" + (pa ? " · " + pa + " peça(s)" : "");
return ja(va, qa, ra, sa, za, ya);
}
function ha(na, oa, pa) {
var qa = 280, ra = 170, sa = Q(na), ta = fa(na.L, (na.dims.h + na.dims.b) * 1.6, qa - 50, ra - 60), ua = [], va = 34, wa = 22, xa = 10;
var ya = wa;
sa.forEach(function (Da) {
var Ea = Math.max.apply(null, Da.poli.map(function (Ja) { return Ja[1]; }));
var Fa = ya + Ea / ta;
function Ga(Ja) { return va + Ja / ta; } function Ha(Ja) { return Fa - Ja / ta; }
ua.push('<polygon points="' + Da.poli.map(function (Ja) { return Ga(Ja[0]).toFixed(2) + "," + Ha(Ja[1]).toFixed(2); }).join(" ") + '" fill="#eef2f6" stroke="#111" stroke-width="0.45"/>');
ua.push('<text x="' + (va - 12) + '" y="' + (Fa - Ea / ta / 2 + 1).toFixed(2) + '" font-size="3" fill="#333">face ' + Da.face + '</text>');
var Ia = na.furos.filter(function (Ja) { return Ja.face === Da.face; });
Ia.forEach(function (Ja) { ua.push('<circle cx="' + Ga(Ja.x).toFixed(2) + '" cy="' + Ha(Ja.y).toFixed(2) + '" r="' + Math.max(0.4, Ja.d / 2 / ta).toFixed(2) + '" fill="#fff" stroke="#111" stroke-width="0.3"/>'); });
if (Ia.length) ia(ua, Ia.map(function (Ja) { return Ja.x; }), Ga, Fa + 4, "x", na.L, Ga(0));
ya = Fa + xa;
});
var za = na.cortes, Aa = [za.almaIni, za.almaFim, za.abaIni, za.abaFim].some(function (Da) { return Math.abs(Da) > 0.01; }) ? " · corte alma " + r(za.almaIni, 1) + "°/" + r(za.almaFim, 1) + "°, aba " + r(za.abaIni, 1) + "°/" + r(za.abaFim, 1) + "°" : " · corte reto";
var Ba = { cabecalho: ["Furo", "Face", "x (mm)", "y (mm)", "Ø (mm)"], linhas: na.furos.map(function (Da, Ea) { return [String(Ea + 1), Da.face, r(Da.x, 1), r(Da.y, 1), r(Da.d, 1)]; }) };
var Ca = (oa || "") + " — " + na.papel + " · " + na.nomePerfil + " × " + Math.round(na.L) + " mm" + Aa + " · " + na.aco + " · " + r(na.massa, 2) + " kg" + (pa ? " · " + pa + " peça(s)" : "");
return ja(ua, qa, Math.max(ra, ya + 30), ta, Ca, Ba);
}
function ia(na, oa, pa, qa, ra, sa, ta) {
var ua = oa.concat([sa]).map(function (va) { return Math.round(va * 10) / 10; }).filter(function (va, wa, xa) { return xa.indexOf(va) === wa; }).sort(function (va, wa) { return va - wa; });
if (ra === "x") {
na.push('<line x1="' + ta.toFixed(2) + '" y1="' + qa.toFixed(2) + '" x2="' + pa(sa).toFixed(2) + '" y2="' + qa.toFixed(2) + '" stroke="#555" stroke-width="0.2"/>');
ua.forEach(function (va) { var wa = pa(va); na.push('<line x1="' + wa.toFixed(2) + '" y1="' + (qa - 1).toFixed(2) + '" x2="' + wa.toFixed(2) + '" y2="' + (qa + 1).toFixed(2) + '" stroke="#555" stroke-width="0.25"/><text x="' + (wa + 0.7).toFixed(2) + '" y="' + (qa + 1.5).toFixed(2) + '" font-size="2" fill="#333" transform="rotate(90 ' + (wa + 0.7).toFixed(2) + ' ' + (qa + 1.5).toFixed(2) + ')">' + r(va, 1) + '</text>'); });
} else {
na.push('<line x1="' + qa.toFixed(2) + '" y1="' + ta.toFixed(2) + '" x2="' + qa.toFixed(2) + '" y2="' + pa(sa).toFixed(2) + '" stroke="#555" stroke-width="0.2"/>');
ua.forEach(function (va) { var wa = pa(va); na.push('<line x1="' + (qa - 1).toFixed(2) + '" y1="' + wa.toFixed(2) + '" x2="' + (qa + 1).toFixed(2) + '" y2="' + wa.toFixed(2) + '" stroke="#555" stroke-width="0.25"/><text x="' + (qa - 1.5).toFixed(2) + '" y="' + (wa + 0.7).toFixed(2) + '" font-size="2" fill="#333" text-anchor="end">' + r(va, 1) + '</text>'); });
}
}
function ja(na, oa, pa, qa, ra, sa) {
var ta = '<svg xmlns="http://www.w3.org/2000/svg" width="' + oa + 'mm" height="' + pa + 'mm" viewBox="0 0 ' + oa + ' ' + pa + '" font-family="Arial, Helvetica, sans-serif">' +
'<rect x="0" y="0" width="' + oa + '" height="' + pa + '" fill="#fff"/>' + na.join("") +
'<text x="4" y="' + (pa - 6) + '" font-size="3.4" font-weight="bold" fill="#111">' + ea(ra) + '</text>' +
'<text x="4" y="' + (pa - 2) + '" font-size="2.4" fill="#555">Escala 1:' + qa + ' · medidas em mm a partir da origem (canto inferior esquerdo) · NativBIM — detalhamento, não é cálculo estrutural</text></svg>';
return { svg: ta, w: oa, h: pa, escala: qa, titulo: ra, tabela: sa };
}
function ka(na, oa, pa) {
pa = pa || I(na);
var qa = {}; pa.pecas.forEach(function (xa) { qa[xa.id] = xa; });
var ra = oa.conjuntos[0], sa = qa[ra.principal];
var ta = sa.kind === "perfil" ? ha(sa, oa.principal) : (sa.kind === "chapa" ? ga(sa, oa.principal) : null);
var ua = {}; ra.ids.forEach(function (xa) { if (xa === ra.principal) return; var ya = pa.marcaDe[xa]; ua[ya] = ua[ya] || { n: 0, p: qa[xa] }; ua[ya].n++; });
var va = { cabecalho: ["Marca", "Qtd", "Descrição", "Solda"], linhas: [[oa.principal, "1", ba(sa), "—"]].concat(Object.keys(ua).sort().map(function (xa) { var ya = ua[xa].p; return [xa, String(ua[xa].n), ba(ya), ya.solda ? d().soldaRotulo(ya.solda) : "—"]; })) };
var wa = oa.marca + " — conjunto: " + ba(sa) + " + " + (Object.keys(ua).length ? Object.keys(ua).map(function (xa) { return ua[xa].n + "× " + xa; }).join(", ") : "sem partes soldadas") + " · " + oa.conjuntos.length + " conjunto(s) · " + r(oa.massa, 2) + " kg cada";
if (!ta) return { svg: "", tabela: va, titulo: wa };
ta.svg = ta.svg.replace(/<text x="4" y="[^"]+" font-size="3.4"[^>]*>[^<]*<\/text>/, '<text x="4" y="' + (ta.h - 6) + '" font-size="3.4" font-weight="bold" fill="#111">' + ea(wa) + '</text>');
ta.titulo = wa; ta.tabela = va;
return ta;
}
function la(na, oa) {
oa = oa || {};
var pa = I(na), qa = ca(na, pa), ra = {}, sa = {}, ta = k(pa.avisos).slice();
pa.grupos.forEach(function (va) {
var wa = va.rep, xa = va.ids.length;
if (wa.kind === "perfil" || wa.kind === "chapa") {
var ya = V(wa, { marca: va.marca, qtd: xa, pedido: oa.pedido, desenho: oa.desenho });
ta = ta.concat(ya.avisos);
if (ya.ok) ra["DSTV/" + va.marca + ".nc1"] = ya.texto;
}
if (wa.kind === "chapa") {
ra["DXF/" + va.marca + ".dxf"] = $(wa, va.marca);
var za = "#" + r(wa.t, 1).replace(",", "_") + "_" + O(wa.aco).replace(/[^A-Za-z0-9]+/g, "-");
(sa[za] = sa[za] || []).push({ p: wa, qtd: xa, marca: va.marca });
}
});
var ua = [];
if (oa.nesting !== false) Object.keys(sa).sort().forEach(function (va) {
var wa = aa(sa[va], oa.chapaPadrao || {});
ra["DXF/nesting_" + va.replace("#", "chapa") + ".dxf"] = wa.texto;
ua.push({ grupo: va, chapas: wa.chapas, aproveitamento: wa.aproveitamento, fora: wa.fora, compra: wa.compra });
});
return { arquivos: ra, numeracao: pa, listas: qa, nesting: ua, avisos: ta };
}
var ma = {
COD_DSTV: s, CAMPOS_ST: R, CAMADAS_DXF: Y,
pecasFab: y, assinatura: F, numerar: I, opNumerar: J,
dstv: N, dstvSeguro: V, lerDstv: S, contornosFaces: Q, dxfChapa: $, nesting: aa,
listas: ca, xlsx: da, desenhoChapa: ga, desenhoPerfil: ha, desenhoConjunto: ka, descricao: ba,
arquivos: la, ascii: O, DxfDoc: X, assinDobras: E
};
a.BimMetalFab = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
