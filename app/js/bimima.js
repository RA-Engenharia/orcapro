/*RA:f468f214010e4a02772aef017949a376:c68ed8e343df4cf1c52ad942c93cef9b*/
(function (a) {
"use strict";
function b(ca, da) {
if (a[ca]) return a[ca];
if (typeof require === "function") { try { return require(da); } catch (ea) {} }
return null;
}
function c() { return b("BimContorno", "./bimcontorno.js"); }
function d() { return b("BimMetal", "./metalpeca.js"); }
function e(ca) { return typeof ca === "number" && isFinite(ca); }
function f(ca, da) { if (ca == null || ca === "") return da; var ea = Number(ca); return isFinite(ea) ? ea : da; }
function g(ca) { return Array.isArray(ca) ? ca : []; }
function h(ca) { return Math.round(ca * 1e6) / 1e6; }
function i(ca) { return Math.round(ca * 1e4) / 1e4; }
function j(ca) { return ca == null ? ca : JSON.parse(JSON.stringify(ca)); }
function k(ca, da) { return ca[0] * da[0] + ca[1] * da[1]; }
function l(ca, da) { var ea = Math.cos(da), fa = Math.sin(da); return [ca[0] * ea + ca[2] * fa, ca[1], -ca[0] * fa + ca[2] * ea]; }
function m(ca, da) { return [ca[0] + da[0], ca[1] + da[1], ca[2] + da[2]]; }
function n(ca, da) { return [ca[0] - da[0], ca[1] - da[1], ca[2] - da[2]]; }
function o(ca, da) { return [ca[0] * da, ca[1] * da, ca[2] * da]; }
function p(ca) { return [h(ca[0]), h(ca[1]), h(ca[2])]; }
var q = 0.30;
var r = 0.15;
var s = 0.25;
var t = { externa: 1, eixo: 1, interna: 1 };
function u(ca) { var da = d(); return da && da.quadro ? da.quadro(ca) : null; }
function v(ca) {
if (!ca) return null;
if (ca.cob != null) return null;
if (ca.tipo === "viga") return "barra";
if (ca.tipo === "pilar") return "pilar";
if (ca.tipo === "metal" && ca.metal) {
var da = ca.metal, ea = u(ca);
if (!ea) return null;
if (da.kind === "chapa") return Math.abs(ea.Z[1]) >= 0.999 ? "chapa" : null;
if (da.kind === "perfil") {
if (da.curva || da.bocas) return null;
if (Math.abs(ea.X[1]) >= 0.95) return "pilar";
return Math.abs(ea.X[1]) <= 0.35 ? "barra" : null;
}
}
return null;
}
function w(ca) {
var da = ca && ca.ima; if (!da || typeof da !== "object") return false;
return !!(da.a || da.b || da.eixo || da.p1 || da.p2 || (Array.isArray(da.arestas) && da.arestas.some(function (ea) { return ea && ea.pr != null && ea.pr !== ""; })));
}
function x(ca) { return !!ca && ca.pr != null && ca.pr !== ""; }
function y(ca) {
var da = ca && ca.ima; if (!da) return 0;
if (ca.tipo === "metal" && ca.metal && ca.metal.kind === "chapa") return g(da.arestas).filter(x).length;
return (x(da.a) ? 1 : 0) + (x(da.b) ? 1 : 0) + (x(da.eixo) ? 1 : 0) + (x(da.p1) ? 1 : 0) + (x(da.p2) ? 1 : 0);
}
function z(ca) {
if (ca.tipo === "metal") {
var da = u(ca), ea = f(ca.metal.L, 0); if (!da || !(ea > 0)) return null;
return { A: da.O, B: m(da.O, o(da.X, ea)), X: da.X, L: ea, c: Math.sqrt(da.X[0] * da.X[0] + da.X[2] * da.X[2]) };
}
if (ca.tipo === "viga") {
var fa = f(ca.rotY, 0), ga = [Math.cos(fa), -Math.sin(fa)], ha = f(ca.comprimento, 0);
if (!(ha > 0)) return null;
var ia = -(ha / 2 - f(ca.recuoIni, 0) + f(ca.extIni, 0)), ja = ha / 2 - f(ca.recuoFim, 0) + f(ca.extFim, 0), ka = f(ca.cy, 0);
var la = [f(ca.cx, 0) + ga[0] * ia, ka, f(ca.cz, 0) + ga[1] * ia], ma = [f(ca.cx, 0) + ga[0] * ja, ka, f(ca.cz, 0) + ga[1] * ja];
return { A: la, B: ma, X: [ga[0], 0, ga[1]], L: ja - ia, c: 1 };
}
return null;
}
function A(ca) {
var da = z(ca); if (!da) return null;
var ea = da.B[0] - da.A[0], fa = da.B[2] - da.A[2], ga = Math.sqrt(ea * ea + fa * fa); if (!(ga > 0.01)) return null;
return { tipo: "parede", id: String(ca.id), cx: (da.A[0] + da.B[0]) / 2, cz: (da.A[2] + da.B[2]) / 2, rotY: Math.atan2(-fa / ga, ea / ga), comprimento: ga, espessura: Math.max(0.01, f(ca.espessura, 0.1)), cy: (da.A[1] + da.B[1]) / 2, altura: Math.max(0.01, f(ca.altura, 0.1)) };
}
function B(ca) { var da = c(); return da && da._paredeReta ? da._paredeReta(ca) : null; }
function C(ca, da, ea, fa) { return c()._retaDaFace(ca, da, ea, fa); }
function D(ca, da) { var ea = k(ca.n, da) >= 0 ? 1 : -1; return [ca.n[0] * ea, ca.n[1] * ea]; }
function E(ca, da) {
var ea = f(ca.altura, 0), fa = f(ca.cy, 0);
return da >= fa - ea / 2 - 0.3 && da <= fa + ea / 2 + 0.3;
}
function F(ca, da, ea, fa, ga) {
var ha = [fa.A[0] + ga[0], fa.A[1], fa.A[2] + ga[1]], ia = ea - da;
if (ca.tipo === "metal") {
var ja = m(ha, o(fa.X, da)), ka = ca.metal;
var la = ka.cria, ma = n(ja, fa.A), na = m(n(ha, fa.A), o(fa.X, ea - fa.L));
ka.L = h(ia);
var oa = f(ca.rotY, 0), pa = [f(ca.cx, 0), f(ca.cy, 0), f(ca.cz, 0)];
if (la && g(la.a).length === 3 && g(la.b).length === 3) {
var qa = m(pa, l(la.a, oa)), ra = m(pa, l(la.b, oa));
G(ca, ja);
var sa = [ca.cx, ca.cy, ca.cz];
la.a = p(l(n(m(qa, ma), sa), -oa)); la.b = p(l(n(m(ra, na), sa), -oa));
} else G(ca, ja);
return;
}
if (ca.tipo === "viga") {
var ta = f(ca.rotY, 0), ua = [Math.cos(ta), -Math.sin(ta)];
var va = f(ca.recuoIni, 0), wa = f(ca.recuoFim, 0), xa = f(ca.extIni, 0), ya = f(ca.extFim, 0);
var za = [ha[0] + ua[0] * da, ha[2] + ua[1] * da], Aa = ia + va + wa - xa - ya;
var Ba = Aa / 2 - va + xa;
ca.cx = i(za[0] + ua[0] * Ba); ca.cz = i(za[1] + ua[1] * Ba); ca.comprimento = i(Aa);
}
}
function G(ca, da) {
var ea = d(), fa = ca.metal, ga = f(ca.rotY, 0);
ca.cx = da[0]; ca.cy = da[1]; ca.cz = da[2]; fa.o = { x: 0, y: 0, z: 0 };
var ha = [], ia = [Infinity, Infinity, Infinity], ja = [-Infinity, -Infinity, -Infinity];
ea.solidos(ca).forEach(function (ma) { ma.poli.forEach(function (na) { ha.push(ma.ponto(na[0], na[1], ma.z0)); ha.push(ma.ponto(na[0], na[1], ma.z1)); }); });
ha.forEach(function (ma) { var na = l(n(ma, da), -ga); for (var oa = 0; oa < 3; oa++) { if (na[oa] < ia[oa]) ia[oa] = na[oa]; if (na[oa] > ja[oa]) ja[oa] = na[oa]; } });
if (!ha.length) return;
var ka = [(ia[0] + ja[0]) / 2, (ia[1] + ja[1]) / 2, (ia[2] + ja[2]) / 2], la = m(da, l(ka, ga));
fa.o = { x: h(-ka[0]), y: h(-ka[1]), z: h(-ka[2]) };
ca.cx = h(la[0]); ca.cy = h(la[1]); ca.cz = h(la[2]);
ca.comprimento = h(Math.max(0.001, ja[0] - ia[0])); ca.altura = h(Math.max(0.001, ja[1] - ia[1])); ca.espessura = h(Math.max(0.001, ja[2] - ia[2]));
ea.recalc(ca);
}
function H(ca, da, ea) {
var fa = ca.ima, ga = { mudou: false, ligadas: 0, avisos: [], problemas: [] }, ha = z(ca);
if (!ha || !(ha.c > 0.2)) return ga;
var ia = [ha.X[0], ha.X[2]], ja = [0, 0], ka = 0, la = ha.L, ma = ea;
var na = Math.sqrt(ia[0] * ia[0] + ia[1] * ia[1]), oa = [ia[0] / na, ia[1] / na];
function pa(Ba, Ca) { ga.avisos.push(ma + ": " + Ba + " Ficou como estava gravado."); ga.problemas.push({ motivo: ma + ": " + Ba, corrigir: Ca || "Use \"Ajustar às paredes agora\" para ligar a outra parede, ou \"Seguir as paredes: Não\" para soltar." }); }
if (x(fa.eixo)) {
var qa = da[String(fa.eixo.pr)];
if (!qa) { pa("a parede do eixo não existe mais."); return ga; }
if (Math.abs(k(qa.u, oa)) < 0.99) { pa("a parede do eixo girou em relação à barra."); return ga; }
var ra = fa.eixo.s === -1 ? -1 : 1, sa = [qa.n[0] * ra, qa.n[1] * ra], ta = C(qa, sa, t[fa.eixo.pf] ? fa.eixo.pf : "eixo", fa.eixo.po);
var ua = (ta.p[0] - ha.A[0]) * sa[0] + (ta.p[1] - ha.A[2]) * sa[1];
if (Math.abs(ua) > 50) { pa("a parede do eixo ficaria a mais de 50 m."); return ga; }
ja = [sa[0] * ua, sa[1] * ua]; ga.ligadas++;
}
var va = [ha.A[0] + ja[0], ha.A[2] + ja[1]];
function wa(Ba, Ca, Da) {
var Ea = da[String(Ba.pr)];
if (!Ea) { pa("a parede da ponta " + Da + " não existe mais."); return null; }
var Fa = D(Ea, Ca), Ga = k(ia, Fa);
if (Math.abs(k(oa, Fa)) < 0.7) { pa("a parede da ponta " + Da + " girou mais de 45° em relação à barra."); return null; }
var Ha = C(Ea, Ca, t[Ba.pf] ? Ba.pf : "interna", Ba.po), Ia = ((Ha.p[0] - va[0]) * Fa[0] + (Ha.p[1] - va[1]) * Fa[1]) / Ga;
if (!e(Ia) || Math.abs(Ia) > 200) { pa("a ponta " + Da + " não encontra a parede."); return null; }
ga.ligadas++; return Ia;
}
var xa = x(fa.a), ya = x(fa.b);
if (xa) { var za = wa(fa.a, [-oa[0], -oa[1]], "inicial"); if (za == null) return { mudou: false, ligadas: 0, avisos: ga.avisos, problemas: ga.problemas }; ka = za; }
if (ya) { var Aa = wa(fa.b, [oa[0], oa[1]], "final"); if (Aa == null) return { mudou: false, ligadas: 0, avisos: ga.avisos, problemas: ga.problemas }; la = Aa; }
if (!(la - ka > 0.05)) { ga.avisos = []; ga.problemas = []; ga.ligadas = 0; pa("a barra ficaria com menos de 5 cm."); return ga; }
if (Math.abs(ka) < 1e-6 && Math.abs(la - ha.L) < 1e-6 && Math.abs(ja[0]) < 1e-6 && Math.abs(ja[1]) < 1e-6) return ga;
F(ca, ka, la, ha, ja);
ga.mudou = true;
return ga;
}
function I(ca) {
if (ca.tipo === "metal") { var da = u(ca); return da ? [da.O[0], da.O[2]] : null; }
return [f(ca.cx, 0), f(ca.cz, 0)];
}
function J(ca, da, ea) {
var fa = ca.ima, ga = { mudou: false, ligadas: 0, avisos: [], problemas: [] };
if (!x(fa.p1) || !x(fa.p2)) return ga;
function ha(sa) { ga.avisos.push(ea + ": " + sa + " Ficou como estava gravado."); ga.problemas.push({ motivo: ea + ": " + sa, corrigir: "Use \"Ajustar às paredes agora\" para ligar o pilar ao canto, ou \"Seguir as paredes: Não\" para soltar." }); ga.ligadas = 0; return ga; }
var ia = da[String(fa.p1.pr)], ja = da[String(fa.p2.pr)];
if (!ia || !ja) return ha("uma das paredes do canto não existe mais.");
var ka = fa.p1.s === -1 ? -1 : 1, la = fa.p2.s === -1 ? -1 : 1;
var ma = C(ia, [ia.n[0] * ka, ia.n[1] * ka], t[fa.p1.pf] ? fa.p1.pf : "eixo", fa.p1.po), na = C(ja, [ja.n[0] * la, ja.n[1] * la], t[fa.p2.pf] ? fa.p2.pf : "eixo", fa.p2.po);
var oa = c()._interReta(ma.p, ma.d, na.p, na.d);
if (!oa) return ha("as duas paredes do canto ficaram paralelas.");
var pa = I(ca); if (!pa) return ga;
var qa = [oa[0] - pa[0], oa[1] - pa[1]];
if (Math.sqrt(qa[0] * qa[0] + qa[1] * qa[1]) > 50) return ha("o canto ficaria a mais de 50 m do desenho.");
ga.ligadas = 2;
if (Math.abs(qa[0]) < 1e-6 && Math.abs(qa[1]) < 1e-6) return ga;
if (ca.tipo === "metal") { var ra = u(ca); G(ca, [ra.O[0] + qa[0], ra.O[1], ra.O[2] + qa[1]]); }
else { ca.cx = i(f(ca.cx, 0) + qa[0]); ca.cz = i(f(ca.cz, 0) + qa[1]); }
ga.mudou = true;
return ga;
}
function K(ca, da, ea) {
var fa = ca.ima, ga = ca.metal, ha = { mudou: false, ligadas: 0, avisos: [], problemas: [] }, ia = c(), ja = u(ca);
var ka = g(ga.contorno), la = g(fa.arestas);
if (!ja || ka.length < 3 || la.length !== ka.length) {
if (ka.length >= 3 && la.length !== ka.length) { ha.avisos.push(ea + ": o contorno mudou de forma e os vínculos não valem mais. Ficou como estava gravado."); ha.problemas.push({ motivo: ea + ": o número de cantos mudou.", corrigir: "Use \"Ajustar às paredes agora\" para ligar de novo." }); }
return ha;
}
var ma = ka.map(function (ra, sa) {
var ta = la[sa] || {}, ua = m(ja.O, m(o(ja.X, f(ra.u, 0)), o(ja.Y, f(ra.v, 0)))), va = { x: ua[0], z: ua[2] };
if (x(ta)) { va.pr = ta.pr; va.pf = ta.pf; va.po = ta.po; }
return va;
});
var na = ia.resolverVinculos(da, ma, { de: "da chapa", rot: "A chapa" });
na.avisos.forEach(function (ra) { ha.avisos.push(ra); });
na.problemas.forEach(function (ra) { ha.problemas.push(ra); });
if (na.usouGravado) return ha;
ha.ligadas = na.ligadas;
if (!na.mudou) return ha;
var oa = na.contorno.map(function (ra) { var sa = [ra.x - ja.O[0], ra.z - ja.O[2]]; return { u: h(sa[0] * ja.X[0] + sa[1] * ja.X[2]), v: h(sa[0] * ja.Y[0] + sa[1] * ja.Y[2]) }; });
var pa = oa.map(function (ra, sa) { return [ra.u - f(ka[sa].u, 0), ra.v - f(ka[sa].v, 0)]; });
function qa(ra, sa) { var ta = 0, ua = Infinity; ka.forEach(function (va, wa) { var xa = Math.pow(f(va.u, 0) - ra, 2) + Math.pow(f(va.v, 0) - sa, 2); if (xa < ua) { ua = xa; ta = wa; } }); return ta; }
g(ga.furos).forEach(function (ra) { var sa = qa(f(ra.u, 0), f(ra.v, 0)); ra.u = h(f(ra.u, 0) + pa[sa][0]); ra.v = h(f(ra.v, 0) + pa[sa][1]); });
g(ga.recortes).forEach(function (ra) {
var sa = g(ra.pts); if (!sa.length) return;
var ta = 0, ua = 0; sa.forEach(function (wa) { ta += f(wa.u, 0); ua += f(wa.v, 0); }); ta /= sa.length; ua /= sa.length;
var va = qa(ta, ua); sa.forEach(function (wa) { wa.u = h(f(wa.u, 0) + pa[va][0]); wa.v = h(f(wa.v, 0) + pa[va][1]); });
});
ga.contorno = oa;
G(ca, ja.O);
ha.mudou = true;
return ha;
}
function L(ca) {
if (!ca) return ca;
var da = g(ca.caixas), ea = {}, fa = [];
da.forEach(function (ra) { if (ra && ra.id != null) ea[String(ra.id)] = ra; if (w(ra)) fa.push(ra); });
if (!fa.length) return ca;
var ga = c(); if (!ga || !ga.resolverVinculos) return ca;
var ha = {};
da.forEach(function (ra) { if (ra && ra.tipo === "parede") { var sa = B(ra); if (sa) ha[sa.id] = sa; } });
function ia(ra) {
var sa = ra.ima, ta = [];
function ua(va) { if (x(va)) ta.push(String(va.pr)); }
ua(sa.a); ua(sa.b); ua(sa.eixo); ua(sa.p1); ua(sa.p2); g(sa.arestas).forEach(ua);
return ta.filter(function (va) { return !ha[va]; });
}
var ja = {}, ka = {}, la = [], ma = fa.slice(), na = true;
fa.forEach(function (ra) { ka[String(ra.id)] = 1; });
while (ma.length && na) {
na = false;
ma = ma.filter(function (ra) {
var sa = ia(ra).some(function (ta) { return ka[ta] && !ja[ta] && ta !== String(ra.id); });
if (sa) return true;
ja[String(ra.id)] = 1; la.push(ra); na = true; return false;
});
}
var oa = {};
function pa(ra, sa) {
ra.segueParedes = { ligadas: sa.ligadas, total: Math.max(sa.ligadas, y(ra)), mudou: !!sa.mudou, avisos: sa.avisos.slice(), problemas: sa.problemas.slice() };
}
function qa(ra) {
var sa = [];
Object.keys(ha).forEach(function (ta) { sa.push(ea[ta]); });
ia(ra).forEach(function (ta) { var ua = ea[ta]; if (ua) { var va = A(ua); if (va) sa.push(va); } });
return sa;
}
la.forEach(function (ra) {
var sa = v(ra), ta = (sa === "chapa" ? "A chapa " : (sa === "pilar" ? "O pilar " : "A barra ")) + ra.id, ua = { mudou: false, ligadas: 0, avisos: [], problemas: [] };
if (ra.fixo) { ua.avisos.push(ta + " está fixada e não segue as paredes."); ua.problemas.push({ motivo: ta + " está fixada.", corrigir: "Solte a fixação da peça para ela seguir as paredes." }); pa(ra, ua); return; }
if (!sa) { ua.avisos.push(ta + " tem forma que não segue as paredes (curva, boca de lobo ou inclinada demais)."); pa(ra, ua); return; }
var va = {}; Object.keys(ha).forEach(function (wa) { va[wa] = ha[wa]; });
ia(ra).forEach(function (wa) { var xa = ea[wa]; if (xa) { var ya = A(xa); if (ya) { var za = B(ya); if (za) va[wa] = za; } } });
if (sa === "barra") ua = H(ra, va, ta);
else if (sa === "pilar") ua = J(ra, va, ta);
else ua = K(ra, qa(ra), ta);
pa(ra, ua);
});
ma.forEach(function (ra) {
var sa = { mudou: false, ligadas: 0, avisos: ["A peça " + ra.id + " depende de outra que depende dela (laço): ficou como estava gravado."], problemas: [{ motivo: "Vínculos em laço entre a peça " + ra.id + " e as peças em que ela apoia.", corrigir: "Solte uma das ligações (\"Seguir as paredes: Não\" numa das peças) e ligue de novo." }] };
pa(ra, sa);
});
return ca;
}
function M(ca) {
if (!ca) return ca;
g(ca.caixas).forEach(function (da) {
if (!da || !da.segueParedes || !da.ima) return;
var ea = da.segueParedes;
if (g(ea.avisos).length) da.avisos = g(da.avisos).concat(ea.avisos);
if (g(ea.problemas).length) da.problemas = g(da.problemas).concat(ea.problemas);
delete ea.avisos; delete ea.problemas;
});
return ca;
}
function N(ca, da) {
var ea = [];
g(ca).forEach(function (fa) {
if (!fa || fa.tipo !== "parede" || fa.delimitaAmbiente === false) return;
if (e(da) && !E(fa, da)) return;
var ga = B(fa); if (ga) ea.push(ga);
});
return ea;
}
function O(ca, da, ea, fa) {
var ga = z(da); if (!ga || !(ga.c > 0.2)) return null;
var ha = [ga.X[0], ga.X[2]], ia = Math.sqrt(k(ha, ha)), ja = [ha[0] / ia, ha[1] / ia];
var ka = ea === "a" ? ga.A : ga.B, la = ea === "a" ? [-ja[0], -ja[1]] : [ja[0], ja[1]], ma = null;
N(ca, ka[1]).forEach(function (na) {
var oa = D(na, la);
if (Math.abs(k(ja, oa)) < 0.7) return;
var pa = (ka[0] - na.c[0]) * na.u[0] + (ka[2] - na.c[1]) * na.u[1];
if (Math.abs(pa) > na.L + 0.05) return;
["interna", "externa"].forEach(function (qa) {
var ra = C(na, la, qa, 0), sa = (ka[0] - ra.p[0]) * oa[0] + (ka[2] - ra.p[1]) * oa[1];
if (Math.abs(sa) > fa + 1e-9) return;
if (!ma || Math.abs(sa) < Math.abs(ma.po) - 1e-9) ma = { pr: na.id, pf: qa, po: h(sa) };
});
});
return ma;
}
function P(ca, da, ea) {
var fa = z(da); if (!fa || !(fa.c > 0.2)) return null;
var ga = [fa.X[0], fa.X[2]], ha = Math.sqrt(k(ga, ga)), ia = [ga[0] / ha, ga[1] / ha], ja = [(fa.A[0] + fa.B[0]) / 2, (fa.A[2] + fa.B[2]) / 2], ka = null;
N(ca, fa.A[1]).forEach(function (la) {
if (Math.abs(k(la.u, ia)) < 0.996) return;
var ma = k([ja[0] - la.c[0], ja[1] - la.c[1]], la.n) >= 0 ? 1 : -1, na = [la.n[0] * ma, la.n[1] * ma];
var oa = (ja[0] - la.c[0]) * la.u[0] + (ja[1] - la.c[1]) * la.u[1];
if (Math.abs(oa) > la.L + ha / 2) return;
["externa", "interna"].forEach(function (pa) {
var qa = C(la, na, pa, 0), ra = (ja[0] - qa.p[0]) * na[0] + (ja[1] - qa.p[1]) * na[1];
if (Math.abs(ra) > ea + 1e-9) return;
if (!ka || Math.abs(ra) < Math.abs(ka.po) - 1e-9) ka = { pr: la.id, pf: pa, po: h(ra), s: ma };
});
});
return ka;
}
function Q(ca, da, ea) {
var fa = I(da); if (!fa) return null;
var ga = da.tipo === "metal" ? u(da).O[1] : f(da.cy, 0), ha = [];
N(ca, ga).forEach(function (na) {
var oa = (fa[0] - na.c[0]) * na.u[0] + (fa[1] - na.c[1]) * na.u[1];
if (Math.abs(oa) > na.L + ea) return;
var pa = k([fa[0] - na.c[0], fa[1] - na.c[1]], na.n) >= 0 ? 1 : -1, qa = [na.n[0] * pa, na.n[1] * pa], ra = null;
["externa", "interna", "eixo"].forEach(function (sa) {
var ta = C(na, qa, sa, 0), ua = (fa[0] - ta.p[0]) * qa[0] + (fa[1] - ta.p[1]) * qa[1];
if (Math.abs(ua) > ea + 1e-9) return;
if (!ra || Math.abs(ua) < Math.abs(ra.po) - 1e-9) ra = { pr: na.id, pf: sa, po: h(ua), s: pa, w: na };
});
if (ra) ha.push(ra);
});
var ia = null;
for (var ja = 0; ja < ha.length; ja++) for (var ka = ja + 1; ka < ha.length; ka++) {
if (Math.abs(k(ha[ja].w.u, ha[ka].w.u)) > 0.7) continue;
var la = Math.abs(ha[ja].po) + Math.abs(ha[ka].po);
if (!ia || la < ia.sc - 1e-9) ia = { a: ha[ja], b: ha[ka], sc: la };
}
if (!ia) return null;
function ma(na) { return { pr: na.pr, pf: na.pf, po: na.po, s: na.s }; }
return { p1: ma(ia.a), p2: ma(ia.b) };
}
function R(ca, da, ea) {
var fa = u(da), ga = c(), ha = g(da.metal.contorno); if (!fa || ha.length < 3) return null;
var ia = ha.map(function (na) { var oa = m(fa.O, m(o(fa.X, f(na.u, 0)), o(fa.Y, f(na.v, 0)))); return [oa[0], oa[2]]; });
var ja = ga._normaisFora(ia), ka = N(ca, fa.O[1]), la = [], ma = 0;
if (!ka.length) return null;
ia.forEach(function (na, oa) {
var pa = ga._acharFace(ka, ia, ja, oa, "auto", ea);
if (pa) { la.push({ pr: pa.w.id, pf: pa.pf, po: h(pa.s) }); ma++; } else la.push({});
});
return ma ? la : null;
}
function S(ca, da, ea) {
ea = ea || {};
var fa = v(da), ga = {}; if (!fa) return null;
g(ca).forEach(function (va) { if (va && va.id != null) ga[String(va.id)] = va; });
function ha(va) { return x(va) && ga[String(va.pr)]; }
var ia = da.ima && typeof da.ima === "object" ? j(da.ima) : {}, ja = { v: 1 }, ka = 0, la = 0;
if (fa === "barra") {
var ma = e(ea.tol) ? ea.tol : q;
la = 2;
["a", "b"].forEach(function (va) {
var wa = ha(ia[va]) ? ia[va] : O(ca, da, va, ma);
if (wa) { ja[va] = wa; ka++; }
});
if (ea.eixo || ia.eixo) {
var na = ha(ia.eixo) ? ia.eixo : (ea.eixo ? P(ca, da, ma) : null);
if (na) { ja.eixo = na; ka++; }
}
} else if (fa === "pilar") {
la = 2;
var oa = ha(ia.p1) && ha(ia.p2) ? { p1: ia.p1, p2: ia.p2 } : Q(ca, da, e(ea.tol) ? ea.tol : s);
if (oa) { ja.p1 = oa.p1; ja.p2 = oa.p2; ka = 2; }
} else if (fa === "chapa") {
var pa = g(da.metal.contorno).length; la = pa;
var qa = R(ca, da, e(ea.tol) ? ea.tol : r);
var ra = [];
for (var sa = 0; sa < pa; sa++) {
var ta = g(ia.arestas)[sa];
var ua = ha(ta) ? ta : (qa && qa[sa] && x(qa[sa]) ? qa[sa] : {});
ra.push(ua); if (x(ua)) ka++;
}
if (ka) ja.arestas = ra;
}
if (!ka) return { ima: null, ligadas: 0, possiveis: la, tipo: fa };
return { ima: ja, ligadas: ka, possiveis: la, tipo: fa };
}
function T(ca, da) {
da = da || {};
var ea = g(ca && ca.caixas), fa = [], ga = [], ha = 0, ia = 0, ja = 0, ka = [];
ea.forEach(function (la) {
if (!la || (la.tipo !== "metal" && la.tipo !== "viga" && la.tipo !== "pilar")) return;
if (da.nivelId != null && la.nivelId != null && String(la.nivelId) !== String(da.nivelId)) return;
var ma = v(la); if (!ma) return;
var na = (ma === "chapa" ? "Chapa " : (ma === "pilar" ? "Pilar " : "Barra ")) + la.id;
var oa = S(ea, la, { tol: da.tol, eixo: da.eixo });
if (!oa) return;
ja += oa.possiveis;
var pa = { tipo: "estrutura-" + ma, id: la.id, rotulo: na, total: oa.possiveis, ligadas: oa.ligadas, naoLigadas: [] };
if (!oa.ima) { ga.push(pa); return; }
ia += oa.ligadas; ha++;
if (JSON.stringify(oa.ima) !== JSON.stringify(la.ima || null)) { fa.push({ op: "ima", id: la.id, ima: oa.ima }); pa.mudou = true; }
ga.push(pa);
});
return { ok: true, ops: fa, pecas: ga, nPecas: ha, nLigadas: ia, nPossiveis: ja, naoLigou: ka };
}
function U(ca, da, ea) {
var fa = g(ca && ca.caixas).filter(function (ia) { return ia && String(ia.id) === String(da); })[0];
if (!fa) return { ok: false, motivo: "Peça não encontrada.", corrigir: "Selecione a peça de novo." };
var ga = v(fa);
if (!ga) return { ok: false, motivo: "Esta peça não segue paredes (curva, inclinada demais ou de outro tipo).", corrigir: "Só viga, perfil reto, chapa horizontal e pilar seguem as paredes." };
var ha = S(ca.caixas, fa, ea);
if (!ha || !ha.ima) return { ok: false, motivo: "Não há parede perto o bastante para ligar " + (ga === "chapa" ? "a chapa" : (ga === "pilar" ? "o pilar" : "a barra")) + ".", corrigir: "Aproxime a peça da parede (até " + String(ga === "chapa" ? r : (ga === "pilar" ? s : q)).replace(".", ",") + " m) e tente de novo." };
return { ok: true, op: { op: "ima", id: fa.id, ima: ha.ima }, ligadas: ha.ligadas, possiveis: ha.possiveis, resumo: ha.ligadas + " de " + ha.possiveis + (ga === "chapa" ? " arestas" : (ga === "pilar" ? " paredes do canto" : " pontas")) + " seguem as paredes." };
}
function V(ca) { return w(ca) || (ca && ca.ima) ? { op: "ima", id: ca.id, ima: null } : null; }
function W(ca, da) {
if (!ca || !ca.ima) return null;
var ea = j(ca.ima);
if (typeof da === "number") { if (g(ea.arestas)[da]) ea.arestas[da] = {}; }
else if (da === "canto") { delete ea.p1; delete ea.p2; }
else delete ea[da];
return { op: "ima", id: ca.id, ima: w({ ima: ea }) ? ea : null };
}
function X(ca) {
var da = v(ca), ea = ca && ca.ima, fa = [];
if (!da) return fa;
ea = ea || {};
if (da === "barra") {
var ga = z(ca); if (!ga) return fa;
fa.push({ parte: "a", x: ga.A[0], y: ga.A[1], z: ga.A[2], ligada: x(ea.a), rotulo: "ponta inicial" });
fa.push({ parte: "b", x: ga.B[0], y: ga.B[1], z: ga.B[2], ligada: x(ea.b), rotulo: "ponta final" });
if (x(ea.eixo)) fa.push({ parte: "eixo", x: (ga.A[0] + ga.B[0]) / 2, y: (ga.A[1] + ga.B[1]) / 2 + 0.12, z: (ga.A[2] + ga.B[2]) / 2, ligada: true, rotulo: "eixo (lado)" });
} else if (da === "chapa") {
var ha = u(ca), ia = g(ca.metal.contorno); if (!ha) return fa;
var ja = ia.map(function (ma) { return m(ha.O, m(o(ha.X, f(ma.u, 0)), o(ha.Y, f(ma.v, 0)))); });
ja.forEach(function (ma, na) { var oa = ja[(na + 1) % ja.length]; fa.push({ parte: na, x: (ma[0] + oa[0]) / 2, y: (ma[1] + oa[1]) / 2, z: (ma[2] + oa[2]) / 2, ligada: x(g(ea.arestas)[na]), rotulo: "aresta " + (na + 1) }); });
} else if (da === "pilar") {
var ka = I(ca), la = ca.tipo === "metal" ? u(ca).O[1] + f(ca.metal.L, 1) / 2 : f(ca.cy, 0);
if (ka) fa.push({ parte: "canto", x: ka[0], y: la, z: ka[1], ligada: x(ea.p1) && x(ea.p2), rotulo: "canto" });
}
return fa;
}
function Y(ca, da) {
if (!ca || !ca.ima) return null;
var ea = { id: ca.id, ima: j(ca.ima) }, fa = null;
g(da).forEach(function (ga) {
if (!ea.ima) return;
var ha = W(ea, ga); if (!ha) return;
fa = ha; ea.ima = ha.ima;
});
return fa;
}
function Z(ca) {
var da = ca && ca.ima, ea = v(ca);
if (!da) return { seguindo: false, ligadas: 0, total: ea === "chapa" ? g(ca && ca.metal && ca.metal.contorno).length : 2 };
return { seguindo: w(ca), ligadas: y(ca), total: ea === "chapa" ? g(da.arestas).length : 2 };
}
function _(ca) {
if (ca == null) return true;
if (typeof ca !== "object" || Array.isArray(ca)) return false;
var da = true;
function ea(fa) { if (fa == null) return; if (typeof fa !== "object" || Array.isArray(fa)) { da = false; return; } if (fa.pr != null && (typeof fa.pr !== "string" && typeof fa.pr !== "number")) da = false; if (fa.pf != null && !t[fa.pf]) da = false; if (fa.po != null && !e(Number(fa.po))) da = false; }
["a", "b", "eixo", "p1", "p2"].forEach(function (fa) { ea(ca[fa]); });
if (ca.arestas != null) { if (!Array.isArray(ca.arestas)) da = false; else ca.arestas.forEach(ea); }
return da;
}
var $ = {
nome: "ima",
valida: function (ca) {
if (!ca || ca.op !== "ima") return undefined;
return ca.id != null && _(ca.ima);
},
aplicar: function (ca, da) {
if (!ca || ca.op !== "ima" || !da) return false;
var ea = da.caixas[ca.id]; if (!ea) return false;
if (ca.ima == null || !w({ ima: ca.ima })) { delete ea.ima; return true; }
ea.ima = j(ca.ima);
return true;
}
};
var aa = {
TOL_PONTA: q, TOL_ARESTA: r, TOL_CANTO: s,
tipoDe: v, temIma: w, antes: L, depois: M,
ligarPeca: S, ajustarTudo: T, ajustarPeca: U, soltar: V, soltarParte: W, soltarPartes: Y, alcas: X, resumo: Z,
ligarPonta: O, ligarEixo: P, ligarCanto: Q, ligarArestas: R,
barraDe: z, extensao: $
};
var ba = b("BimEdit", "./bimedit.js"); if (ba && ba.estender) ba.estender($);
a.BimIma = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
