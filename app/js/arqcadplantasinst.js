/*RA:61342cdf220cb63a07ddc8aead0713d8:6ed3e3ecc39c8b97ace604288f164136*/
(function (a) {
"use strict";
function b(X, Y) {
if (a[X]) return a[X];
if (typeof require === "function") { try { return require(Y); } catch (Z) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqPlantas", "./arqplantas.js"); }
function e() { return b("ArqQuadros", "./arqquadros.js"); }
function f() { return b("ArqGeo", "./arqgeo.js"); }
function g(X) { return Array.isArray(X) ? X : []; }
function h(X) { return X == null ? "" : String(X); }
function i(X, Y) { var Z = Number(X); return X != null && X !== "" && isFinite(Z) ? Z : Y; }
function j(X) { return (typeof X === "number" && isFinite(X)) ? String(Math.round(X * 1000) / 1000) : "NaN"; }
function k(X, Y) { if (X == null || !isFinite(X)) return "-"; return (Math.round(X * Math.pow(10, Y)) / Math.pow(10, Y)).toFixed(Y).replace(".", ","); }
function l(X) { return h(X).toUpperCase(); }
var m = "#c00000", n = /ar.?condicionado|split|evaporadora|condensadora|cassete|fancoil/i, o = /bacia|lavatorio|lavat[oó]rio|chuveiro|tanque|pia\b|torneira|ducha|vaso|mictorio|bide|cuba/i;
var p = 0.1;
var q = { baixa: 0.4, media: 1.2 };
function r(X, Y) {
var Z = X.E || (X.D && X.D.E), _ = Z && Z.camadas, $ = {}, aa = ["ARQ-MOVEL", "ARQ-LOUCA"];
if (_) aa.forEach(function (ba) { if (_[ba]) { $[ba] = _[ba]; _[ba] = { mm: _[ba].mm, dash: _[ba].dash, cor: "#c9c9c9" }; } });
try { return Y(); } finally { if (_) aa.forEach(function (ba) { if ($[ba]) _[ba] = $[ba]; }); }
}
var s = /terreno|funda|sondag|cobertura|telhado/i, t = 0.5, u = 0.005;
function v(X) {
if (Array.isArray(X)) return X;
var Y = a.BimEdit; try { var Z = Y && Y.niveisAtuais ? Y.niveisAtuais() : null; return Array.isArray(Z) ? Z : []; } catch (_) { return []; }
}
function w(X, Y, Z) {
if (X == null || X === "") return null;
var _ = b("HidPavimentos", "./hidpavimentos.js"), $ = null, aa;
if (_ && _.faixaDoNivel) {
var ba = _.faixaDoNivel(X, Z);
if (!ba || !ba.nivel || /forro/i.test(ba.nivel.nome)) return null;
if (isFinite(Y) && !(Y >= ba.lo - u && Y < ba.hi + t - u)) return null;
return ba.nivel.cota;
}
var ca = null, da = null;
g(Z).forEach(function (ga) { if (ga && ga.id != null && String(ga.id) === String(X) && isFinite(+ga.elevacao) && !s.test(h(ga.nome)) && !/forro/i.test(h(ga.nome))) ca = ga; });
if (!ca) return null;
$ = +ca.elevacao;
g(Z).forEach(function (ga) { if (!ga || !isFinite(+ga.elevacao)) return; var ha = +ga.elevacao; if (ha > $ + 0.01 && (da === null || ha < da)) da = ha; });
var ea = $ - t, fa = da === null ? Infinity : da - t;
if (isFinite(Y) && !(Y >= ea - u && Y < fa + t - u)) return null;
return Math.round($ * 1e6) / 1e6;
}
function x(X, Y, Z) {
var _ = g(X), $ = Y && Y.y != null && Y.y !== "" ? Number(Y.y) : NaN, aa = Y && Y.alturaPiso != null && Y.alturaPiso !== "" && isFinite(Number(Y.alturaPiso)) ? Number(Y.alturaPiso) : null, ba, ca = -1;
if (Y && typeof Y.pav === "number" && _[Y.pav]) return { pav: Y.pav, alt: aa != null ? aa : (isFinite($) ? $ - i(_[Y.pav].cota, 0) : null) };
if (!_.length) return null;
if (Y && Y.nivelId != null && Y.nivelId !== "") {
var da = w(Y.nivelId, $, v(Z)), ea = Infinity;
if (da != null) {
for (ba = 0; ba < _.length; ba++) { var fa = Math.abs(i(_[ba].cota, 0) - da); if (fa <= 0.3 && fa < ea) { ea = fa; ca = ba; } }
if (ca >= 0) return { pav: ca, alt: aa != null ? aa : (isFinite($) ? $ - i(_[ca].cota, 0) : null) };
}
ca = -1;
}
if (!isFinite($)) return null;
var ga = aa != null ? $ - aa : $;
for (ba = 0; ba < _.length; ba++) if (ga >= i(_[ba].cota, 0) - p) ca = ba;
if (ca < 0) ca = 0;
return { pav: ca, alt: aa != null ? aa : $ - i(_[ca].cota, 0) };
}
function y(X, Y) { return g(X).filter(function (Z) { return Z && Z.status !== "demolido" && (Z.pav == null || Z.pav === Y); }); }
function z(X, Y, Z, _) { var $ = f(), aa = null; g(X.depois.ambientes).forEach(function (ba) { if (!aa && ba.pav === _ && $.pontoEmPol([Y, Z], ba.pts)) aa = ba; }); return aa; }
function A(X, Y) {
var Z = h(X).replace(/\s+/g, " ").trim(), _ = h(Y).replace(/\s+/g, " ").trim(), $ = Z.toLowerCase().split(" "), aa = _.split(" "), ba, ca = [];
for (ba = 0; ba < aa.length; ba++) if ($.indexOf(aa[ba].toLowerCase()) < 0) ca.push(aa[ba]);
return ca.length ? (Z + " " + ca.join(" ")).trim() : Z;
}
function B(X, Y, Z, _, $) {
var aa = null;
g(X.dados.paredes).forEach(function (fa) {
if (fa.pav !== Y || fa.muro || fa.status === "demolido") return;
var ga = i(fa.rotY, 0), ha = Math.cos(ga), ia = -Math.sin(ga), ja = Math.sin(ga), ka = Math.cos(ga), la = Z - fa.cx, ma = _ - fa.cz, na = la * ha + ma * ia, oa = la * ja + ma * ka, pa = i(fa.espessura, 0) / 2;
if (Math.abs(na) > i(fa.comprimento, 0) / 2 + 0.05 || Math.abs(oa) > pa + 0.03) return;
if (!aa || Math.abs(oa) < aa.ad) aa = { ad: Math.abs(oa), w: fa, nx: ja, nz: ka, d: oa, h: pa, s: na, ux: ha, uz: ia };
});
if (!aa) return [Z, _];
var ba = aa.h + $ + 0.005, ca = 0, da, ea;
for (da = 0; da < 2 && !ca; da++) {
ea = da === 0 ? (aa.d >= 0 ? 1 : -1) : (aa.d >= 0 ? -1 : 1);
if (z(X, aa.w.cx + aa.ux * aa.s + aa.nx * ea * ba, aa.w.cz + aa.uz * aa.s + aa.nz * ea * ba, aa.w.pav)) ca = ea;
}
if (!ca) ca = aa.d >= 0 ? 1 : -1;
return [aa.w.cx + aa.ux * aa.s + aa.nx * ca * ba, aa.w.cz + aa.uz * aa.s + aa.nz * ca * ba];
}
function C(X, Y, Z, _, $) { X.texto(Y, Z + 3.2, _, 3.4, { negrito: true }); X.linha(Y, Z + 5, Y + c().largTexto(_, 3.4), Z + 5, "MET-TITULO"); void $; return 8; }
function D(X, Y, Z, _, $, aa) {
var ba = c().largTexto(_, $) + 0.6, ca = $ * 1.2, da = [[2.2, -0.2], [-2.2 - ba, -0.2], [2.2, 3.4], [-2.2 - ba, 3.4], [-ba / 2, -3.2], [-ba / 2, 5.2]], ea;
for (ea = 0; ea < da.length; ea++) { var fa = [Y + da[ea][0], Z + da[ea][1] - ca * 0.8, Y + da[ea][0] + ba, Z + da[ea][1] + ca * 0.3]; if (X.livre(fa, 0.25)) { X.texto(Y + da[ea][0], Z + da[ea][1], _, $, { cor: aa, semCaixa: false }); return true; } }
return false;
}
function E(X, Y, Z, _, $, aa, ba, ca) {
var da = X.E.T, ea = _ + C(X, Z, _, aa);
ba.forEach(function (fa) {
if (fa.amostra) fa.amostra(Z + 4, ea + 2.4);
var ga = fa.t + (fa.q != null ? "  -  " + fa.q + " un" : ""), ha = da.tabela, ia = $ - 12; while (c().largTexto(ga, ha) > ia && ha > 1.5) ha -= 0.1;
X.texto(Z + 11, ea + 2.4, ga, ha, { meio: true, cor: fa.cor }); ea += 6;
});
if (!ba.length && ca) { X.texto(Z, ea + 2.4, ca, da.tabela, { cor: m }); ea += 6; }
return ea - _ + 2;
}
function F() { return b("ArqCadPlantas", "./arqcadplantas.js"); }
function G(X, Y, Z, _, $, aa, ba) {
var ca = F(), da = c().S, ea = {}, fa = 0;
g($).forEach(function (ha) { var ia = z(X, ha.x, ha.z, _); if (!ia) return; (ea[ia.id] || (ea[ia.id] = { a: ia, p: [] })).p.push(ha); });
function ga(ha) { var ia = [], ja = ha.slice().sort(function (ka, la) { return ka - la; }); ja.forEach(function (ka) { if (!ia.length || ka - ia[ia.length - 1] > 0.02) ia.push(ka); }); return ia; }
Object.keys(ea).forEach(function (ha) {
var ia = ea[ha].a, ja = ea[ha].p, ka;
[0, 1].forEach(function (la) {
var ma = ga(ja.map(function (Ga) { return la ? Ga.z : Ga.x; })), na;
if (ma.length > aa) { X.avisos.push("Folha " + ba + ": cotas de eixo do ambiente " + h(ia.nome) + " omitidas (" + ma.length + " eixos " + (la ? "verticais" : "horizontais") + " em " + aa + " possíveis); informe."); return; }
var oa = ja.slice().sort(function (Ga, Ha) { return la ? Ga.x - Ha.x : Ga.z - Ha.z; })[0], pa;
if (la) pa = ca.recortarSeg(ia.pts, oa.x, oa.z - 1000, oa.x, oa.z + 1000); else pa = ca.recortarSeg(ia.pts, oa.x - 1000, oa.z, oa.x + 1000, oa.z);
pa = pa.filter(function (Ga) { var Ha = la ? Ga[1] : Ga[0], Ia = la ? Ga[3] : Ga[2], Ja = la ? oa.z : oa.x; return Ja >= Math.min(Ha, Ia) - 1e-6 && Ja <= Math.max(Ha, Ia) + 1e-6; })[0];
if (!pa) return;
var qa = la ? Math.min(pa[1], pa[3]) : Math.min(pa[0], pa[2]), ra = la ? Math.max(pa[1], pa[3]) : Math.max(pa[0], pa[2]), sa = [qa], ta = [], ua = [], va;
ma.forEach(function (Ga) { if (Ga > qa + 0.02 && Ga < ra - 0.02) sa.push(Ga); }); sa.push(ra);
for (va = 0; va < sa.length; va++) ta.push(la ? Z.P(oa.x, sa[va]) : Z.P(sa[va], oa.z));
for (va = 0; va + 1 < sa.length; va++) ua.push(da.numeroCota(sa[va + 1] - sa[va]));
if (sa.length < 3) return;
var wa = ta[0], xa = ta[ta.length - 1], ya = (xa[1] - wa[1]) / Math.max(1e-9, Math.sqrt(Math.pow(xa[0] - wa[0], 2) + Math.pow(xa[1] - wa[1], 2))), za = -(xa[0] - wa[0]) / Math.max(1e-9, Math.sqrt(Math.pow(xa[0] - wa[0], 2) + Math.pow(xa[1] - wa[1], 2))), Aa = null, Ba, Ca = [5, -5, 9, -9, 13, -13, 18, -18, 24, -24];
for (Ba = 0; Ba < Ca.length && Aa == null; Ba++) {
var Da = ya * Ca[Ba], Ea = za * Ca[Ba], Fa = [Math.min(wa[0], xa[0]) + Da - 3, Math.min(wa[1], xa[1]) + Ea - 3, Math.max(wa[0], xa[0]) + Da + 3, Math.max(wa[1], xa[1]) + Ea + 3];
if (!Y.tb.some(function (Ga) { return Ga[0] < Fa[2] && Ga[2] > Fa[0] && Ga[1] < Fa[3] && Ga[3] > Fa[1]; })) Aa = Ca[Ba];
}
if (Aa == null) { X.avisos.push("Folha " + ba + ": sem lugar livre para a cota de eixo " + (la ? "vertical" : "horizontal") + " do ambiente " + h(ia.nome) + "; informe."); return; }
Y.cadeia(ta, Aa, ua, { desde: ta.map(function () { return false; }) }); fa++;
});
void ka;
});
return fa;
}
var H = /fita|led linear|perfil/i;
function I(X, Y, Z) {
var _ = g(X.depois && X.depois.ambientes), $ = {}, aa = {}, ba = {};
function ca(ea, fa, ga) {
var ha, ia, ja; for (ha = 0; ha < _.length; ha++) { ia = _[ha]; ja = "cmd-" + h(ia.id) + "-"; if (ea.indexOf(ja) === 0) return { a: ia, slug: ea.slice(ja.length) }; }
var ka = fa != null ? z(X, fa, ga, Y) : null; return { a: ka, slug: ea.replace(/^cmd-[^-]*-/, "") };
}
Z.forEach(function (ea) { h(ea.cm).split(/[,;]\s*/).forEach(function (fa) { fa = fa.trim(); if (!fa || $[fa]) return; var ga = ca(fa, ea.x, ea.z); $[fa] = ga; }); });
var da = {}; Object.keys($).sort().forEach(function (ea) { var fa = $[ea], ga = fa.a ? fa.a.id : "?"; (da[ga] || (da[ga] = [])).push(ea); });
Object.keys(da).forEach(function (ea) {
da[ea].forEach(function (fa, ga) {
var ha = $[fa], ia = h(ha.slug).replace(/[-_]+/g, " ").toUpperCase();
if (ha.a && h(ha.a.numero) && ga < 26) { aa[fa] = h(ha.a.numero) + String.fromCharCode(65 + ga); ba[aa[fa]] = h(ha.a.nome).toUpperCase() + " / " + ia; }
else aa[fa] = ia || fa;
});
});
return { rotulo: function (ea) { return aa[h(ea).trim()] || h(ea); }, legenda: ba };
}
function J(X, Y) {
var Z = y(X.dados.luminarias, Y), _ = y(X.dados.eletricos, Y).filter(function ($) { return $.tipo === "interruptor"; });
return I(X, Y, Z.map(function ($) { return { cm: $.comando, x: $.x, z: $.z }; }).concat(_.map(function ($) { return { cm: g($.comandos).length ? g($.comandos).join(",") : $.comandos, x: $.x, z: $.z }; })));
}
function K(X, Y, Z, _) {
return r(X, function () {
var $ = _.plantaBase(X, Y, Z, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), aa = $.res, ba = $.prep, ca = aa.M, da = y(X.dados.luminarias, Z.pav), ea = y(X.dados.eletricos, Z.pav).filter(function (ua) { return ua.tipo === "interruptor"; });
var fa = {}, ga = 0, ha = Y.E.T, ia = I(X, Z.pav, da.map(function (ua) { return { cm: ua.comando, x: ua.x, z: ua.z }; }).concat(ea.map(function (ua) { return { cm: g(ua.comandos).length ? g(ua.comandos).join(",") : ua.comandos, x: ua.x, z: ua.z }; }))), ja = {}, ka = [], la = 0, ma = [];
try {
da.forEach(function (ua) {
var va = ca.P(ua.x, ua.z), wa = H.test(h(ua.kind) + " " + h(ua.nomeFam) + " " + h(ua.nomeTipo)) && ua.comprimento > 0, xa = (wa ? "fita|" : "") + h(ua.nomeFam || ua.nome) + "|" + h(ua.nomeTipo);
if (wa) {
var ya = i(ua.rotY, 0), za = ua.comprimento / 2, Aa = Math.cos(ya), Ba = -Math.sin(ya), Ca = z(X, ua.x, ua.z, Z.pav), Da = Ca ? F().recortarSeg(Ca.pts, ua.x - Aa * za, ua.z - Ba * za, ua.x + Aa * za, ua.z + Ba * za) : [], Ea = 0;
if (!Ca) X.avisos.push("Folha " + Z.numero + ": a fita de LED " + h(ua.id) + " não está dentro de nenhum ambiente do modelo: não foi desenhada; informe.");
Da.forEach(function (Ka) {
var La = ca.P(Ka[0], Ka[1]), Ma = ca.P(Ka[2], Ka[3]); Ea += Math.sqrt((Ka[2] - Ka[0]) * (Ka[2] - Ka[0]) + (Ka[3] - Ka[1]) * (Ka[3] - Ka[1]));
Y.add('<line x1="' + j(La[0]) + '" y1="' + j(La[1]) + '" x2="' + j(Ma[0]) + '" y2="' + j(Ma[1]) + '" stroke="' + _.COR.fitaLed + '" stroke-width="0.8" data-cam="ARQ-LUMINARIA"/>');
Y.sg.push([La[0], La[1], Ma[0], Ma[1]]); Y.sgc.push("ARQ-LUMINARIA");
});
if (Ca && Ea < ua.comprimento - 0.02) { la++; if (Da.length) va = ca.P((Da[0][0] + Da[0][2]) / 2, (Da[0][1] + Da[0][3]) / 2); }
} else {
var Fa = /plafon|embutido_quadrado|painel/.test(h(ua.kind)) ? 2.2 : 1.4;
Y.circ(va[0], va[1], Fa, "ARQ-LUMINARIA"); Y.linha(va[0] - Fa, va[1], va[0] + Fa, va[1], "ARQ-LUMINARIA"); Y.linha(va[0], va[1] - Fa, va[0], va[1] + Fa, "ARQ-LUMINARIA");
}
var Ga = h(ua.comando) ? ia.rotulo(ua.comando) : "", Ha = h(ua.circuitoQuadro), Ia = [Ga, Ha].filter(function (Ka) { return !!Ka; }).join(" · ");
if (Ia) ma.push([va[0], va[1], Ia, 1.9, _.COR.luz]);
if (Ga) ja[Ga] = (ja[Ga] || 0) + 1;
if (!Ha) ga++;
if (!wa) ka.push({ x: ua.x, z: ua.z });
var Ja = fa[xa] || (fa[xa] = { fita: wa, nome: h(ua.nomeFam || ua.nome) + (ua.nomeTipo ? " - " + ua.nomeTipo : ""), q: 0 }); Ja.q++;
});
ea.forEach(function (ua) {
var va = B(X, Z.pav, ua.x, ua.z, 1.8 / ca.k), wa = ca.P(va[0], va[1]); Y.circ(wa[0], wa[1], 1.6, "ARQ-SIMBOLO"); Y.texto(wa[0], wa[1], "S", 1.9, { al: "C", meio: true, cor: _.COR.chave, semCaixa: true });
var xa = g(ua.comandos).length ? g(ua.comandos).join(",") : h(ua.comandos);
if (xa) { var ya = xa.split(/[,;]\s*/).map(function (za) { return ia.rotulo(za); }); ma.push([wa[0], wa[1], ya.join(" "), 1.9, _.COR.chave]); ya.forEach(function (za) { ja[za] = ja[za] || 0; }); }
});
ma.forEach(function (ua) { D(Y, ua[0], ua[1], ua[2], ua[3], ua[4]); });
_.rotulosDepois(X, Y, ca, Z.pav);
G(X, Y, ca, Z.pav, ka, 6, Z.numero);
if (la) X.avisos.push("Folha " + Z.numero + ": " + la + " fita(s) de LED passavam da face da alvenaria e foram recortadas ao ambiente; confira o comprimento no modelo.");
var na = ba.xQ, oa = ba.yQ, pa = ba.wQ, qa = [];
Object.keys(fa).forEach(function (ua) { var va = fa[ua]; qa.push({ amostra: function (wa, xa) { if (va.fita) Y.add('<line x1="' + j(wa - 3) + '" y1="' + j(xa) + '" x2="' + j(wa + 3) + '" y2="' + j(xa) + '" stroke="' + _.COR.fitaLed + '" stroke-width="0.8"/>'); else { Y.circ(wa, xa, 1.8, "ARQ-LUMINARIA"); Y.linha(wa - 1.8, xa, wa + 1.8, xa, "ARQ-LUMINARIA"); Y.linha(wa, xa - 1.8, wa, xa + 1.8, "ARQ-LUMINARIA"); } }, t: l(va.nome), q: va.q }); });
if (ea.length) qa.push({ amostra: function (ua, va) { Y.circ(ua, va, 1.8, "ARQ-SIMBOLO"); Y.texto(ua, va, "S", 1.9, { al: "C", meio: true, cor: _.COR.chave, semCaixa: true }); }, t: "INTERRUPTOR (ao lado: comandos que aciona)", q: ea.length });
Object.keys(ja).sort().forEach(function (ua) { if (ia.legenda[ua]) qa.push({ t: ua + " = " + ia.legenda[ua] }); });
if (qa.length) qa.push({ t: "Rótulo ao lado do ponto: comando · circuito do quadro" });
var ra = E(Y, null, na, oa, pa, "LEGENDA LUMINOTÉCNICO", qa, "o modelo não traz luminária neste pavimento");
var sa = oa + ra + 2, ta = ["Junto do ponto: comando da luminária (a legenda diz qual) e, separado por ponto, o circuito do quadro (ex.: 1A · C3); o interruptor S traz os comandos que aciona. Cotas de eixo em cm, da face da alvenaria."];
if (ga) X.avisos.push("Folha " + Z.numero + ": " + ga + " luminária(s) sem circuito de quadro (Circuito_quadro): informe.");
_.notaAbaixo(X, Y, na, sa, pa - 2, ta);
void ha;
} finally { ba.restaurar(); }
return { escala: aa.escala };
});
}
function L(X, Y, Z, _) {
return r(X, function () {
var $ = _.plantaBase(X, Y, Z, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), aa = $.res, ba = $.prep, ca = aa.M, da = y(X.dados.eletricos, Z.pav), ea = {}, fa = 0;
try {
da.forEach(function (na) {
var oa = B(X, Z.pav, na.x, na.z, 1.8 / ca.k), pa = ca.P(oa[0], oa[1]), qa = na.alt, ra = qa != null && (Math.abs(qa - q.baixa) < 0.011 || Math.abs(qa - q.media) < 0.011), sa = _.COR.chave, ta;
if (na.tipo === "interruptor") { Y.circ(pa[0], pa[1], 1.6, "ARQ-SIMBOLO"); Y.texto(pa[0], pa[1], "S", 1.9, { al: "C", meio: true, cor: sa, semCaixa: true }); }
else if (na.tipo === "tomada") { Y.cheio([[pa[0] - 1.7, pa[1] + 1.4], [pa[0] + 1.7, pa[1] + 1.4], [pa[0], pa[1] - 1.7]], sa); }
else { Y.ret(pa[0] - 1.4, pa[1] - 1.4, 2.8, 2.8, "ARQ-SIMBOLO"); }
if (qa != null && !ra) D(Y, pa[0], pa[1], "h=" + Math.round(qa * 100), 1.8, "#444"); else if (qa == null) fa++;
ta = na.tipo + "|" + (qa == null ? "?" : Math.round(qa * 100)) + "|" + h(na.nome) + "|" + h(na.sub);
var ua = ea[ta] || (ea[ta] = { tipo: na.tipo, alt: qa, nome: A(na.nome, na.sub), q: 0 }); ua.q++;
});
_.rotulosDepois(X, Y, ca, Z.pav);
G(X, Y, ca, Z.pav, da.map(function (na) { return { x: na.x, z: na.z }; }), 8, Z.numero);
var ga = ba.xQ, ha = ba.yQ, ia = ba.wQ, ja = [];
Object.keys(ea).sort().forEach(function (na) {
var oa = ea[na];
ja.push({ amostra: function (pa, qa) { if (oa.tipo === "interruptor") { Y.circ(pa, qa, 1.8, "ARQ-SIMBOLO"); Y.texto(pa, qa, "S", 1.9, { al: "C", meio: true, cor: _.COR.chave, semCaixa: true }); } else if (oa.tipo === "tomada") Y.cheio([[pa - 1.8, qa + 1.5], [pa + 1.8, qa + 1.5], [pa, qa - 1.8]], _.COR.chave); else Y.ret(pa - 1.5, qa - 1.5, 3, 3, "ARQ-SIMBOLO"); },
t: l(oa.nome) + (oa.alt != null ? "  h=" + Math.round(oa.alt * 100) + (Math.abs(oa.alt - q.baixa) < 0.011 ? " (BAIXA)" : (Math.abs(oa.alt - q.media) < 0.011 ? " (MÉDIA)" : "")) : "  h=informe"), q: oa.q, cor: oa.alt == null ? m : null });
});
var ka = E(Y, null, ga, ha, ia, "LEGENDA PONTOS ELÉTRICOS", ja, "o modelo não traz ponto elétrico neste pavimento"), la = ha + ka + 2, ma = ["Altura (h) em centímetros, do piso ao centro da caixa: tomada baixa h=40 e média h=120 (padrão, só na legenda); ao lado do ponto só aparece quando foge do padrão. Cotas de eixo em cm, da face da alvenaria."];
if (fa) { ma.push(fa + " ponto(s) sem altura de montagem no modelo: informe antes de emitir."); X.avisos.push("Folha " + Z.numero + ": " + fa + " ponto(s) elétrico(s) sem altura: informe."); }
_.notaAbaixo(X, Y, ga, la, ia - 2, ma);
} finally { ba.restaurar(); }
return { escala: aa.escala };
});
}
var M = { agua_fria: "af", agua_quente: "aq", esgoto: "esgoto" }, N = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO" };
function O(X) {
var Y = null; try { Y = b("BimInst", "./biminst.js") || b("BIMInst", "./biminst.js"); } catch (Z) { Y = null; }
if (!Y || !Y.conectoresDoEstado || !X.estadoDepois || typeof X.avaliarFam !== "function") return [];
try { return Y.conectoresDoEstado(X.estadoDepois, X.avaliarFam) || []; } catch (Z) { return []; }
}
function P(X, Y, Z, _) {
return r(X, function () {
var $ = _.plantaBase(X, Y, Z, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), aa = $.res, ba = $.prep, ca = aa.M, da = y(X.dados.moveis, Z.pav).filter(function (ua) { return o.test(h(ua.famId) + " " + h(ua.nome)); });
var ea = g(X.estadoDepois && X.estadoDepois.instalacoes && X.estadoDepois.instalacoes.pecas).filter(function (ua) { return ua && ua.fase !== "demolido" && ua.sistema !== "eletrica"; }), fa = f(), ga = {}, ha = 0, ia = 0, ja = [];
try {
da.forEach(function (ua) {
var va = g(ua.pts).map(function (xa) { return ca.Pp(xa); }); if (va.length >= 3) Y.poli(va, "ARQ-LOUCA", true);
var wa = ga[ua.nome] || (ga[ua.nome] = { q: 0 }); wa.q++;
});
ea.forEach(function (ua) {
var va = x(X.dados.pavimentos, ua); if (!va || va.pav !== Z.pav) return;
if (ua.x == null || ua.z == null || !isFinite(Number(ua.x)) || !isFinite(Number(ua.z))) return;
var wa = [i(ua.x, 0), i(ua.z, 0)];
var xa = _.COR[M[ua.sistema] || "esgoto"];
ja.push({ x: wa[0], z: wa[1], sis: h(ua.sistema), nome: h(ua.peca).replace(/_/g, " ").toUpperCase(), alt: va.alt, cor: xa, caixa: h(ua.peca) === "caixa_inspecao", lancada: true, y: ua.y != null && ua.y !== "" && isFinite(Number(ua.y)) ? Number(ua.y) : NaN, fam: ua.famInst != null ? String(ua.famInst) : null, con: ua.conector != null && ua.conector !== "" ? String(ua.conector) : (ua.conectorId != null && ua.conectorId !== "" ? String(ua.conectorId) : null) });
ha++;
});
var ka = {}; g(X.estadoDepois && X.estadoDepois.familias).forEach(function (ua) { if (ua && ua.id != null) ka[String(ua.id)] = ua; });
var la = {};
O(X).forEach(function (ua) {
if (!M[ua.sistema] || ua.papel === "respiro" || !isFinite(ua.x) || !isFinite(ua.z)) return;
if (ua.id != null && la[String(ua.id)]) return;
if (ua.id != null) la[String(ua.id)] = 1;
var va = ua.famInst != null ? ka[String(ua.famInst)] : null, wa = null;
var xa = va ? x(X.dados.pavimentos, { y: va.y, nivelId: va.nivelId, pav: typeof va.pav === "number" ? va.pav : undefined, alturaPiso: null }) : x(X.dados.pavimentos, { y: ua.y });
if (!xa || xa.pav !== Z.pav) return;
wa = i(((X.dados.pavimentos || [])[xa.pav] || {}).cota, 0);
var ya = isFinite(Number(ua.y)) ? Number(ua.y) - wa : xa.alt;
var za = null, Aa = h(ua.id).split(":").slice(1).join(":");
ja.forEach(function (Ba) {
if (za || !Ba.lancada || Ba.usada || Ba.fam == null || Ba.con == null || ua.famInst == null) return;
if (Ba.fam === String(ua.famInst) && (Ba.con === h(ua.id) || (Aa !== "" && Ba.con === Aa))) za = Ba;
});
if (za) { za.usada = true; return; }
ja.push({ x: ua.x, z: ua.z, sis: ua.sistema, nome: l(h(ua.nome) || "PONTO DA LOUÇA"), alt: ya, cor: _.COR[M[ua.sistema]], caixa: false }); ha++;
});
var ma = {};
ja.forEach(function (ua) { if (ua.alt == null) return; var va = ua.sis + "|" + ua.nome, wa = Math.round(ua.alt * 100); (ma[va] || (ma[va] = {}))[wa] = (ma[va][wa] || 0) + 1; });
Object.keys(ma).forEach(function (ua) { var va = null; Object.keys(ma[ua]).forEach(function (wa) { if (va == null || ma[ua][wa] > ma[ua][va]) va = wa; }); ma[ua] = +va; });
ja.forEach(function (ua) {
var va = ca.P(ua.x, ua.z), wa = ua.alt == null ? null : Math.round(ua.alt * 100), xa = ua.sis + "|" + ua.nome;
if (ua.caixa) { Y.add('<rect x="' + j(va[0] - 2) + '" y="' + j(va[1] - 2) + '" width="4" height="4" fill="' + ua.cor + '" stroke="#111" stroke-width="0.15" data-cam="ARQ-SIMBOLO"/>'); Y.sg.push([va[0] - 2, va[1] - 2, va[0] + 2, va[1] + 2]); Y.sgc.push("ARQ-SIMBOLO"); }
else { Y.add('<circle cx="' + j(va[0]) + '" cy="' + j(va[1]) + '" r="1.5" fill="' + ua.cor + '" stroke="#111" stroke-width="0.1" data-cam="ARQ-SIMBOLO"/>'); Y.sg.push([va[0] - 1.5, va[1] - 1.5, va[0] + 1.5, va[1] + 1.5]); Y.sgc.push("ARQ-SIMBOLO"); }
if (wa == null) { D(Y, va[0], va[1], "h=informe", 1.7, m); ia++; }
else if (wa !== ma[xa]) D(Y, va[0], va[1], "h=" + wa, 1.7, "#444");
var ya = xa, za = ga["peça:" + ya] || (ga["peça:" + ya] = { q: 0, peca: ua.nome, sistema: ua.sis, cor: ua.cor, caixa: ua.caixa, h: ma[xa] }); za.q++;
});
void fa; _.rotulosDepois(X, Y, ca, Z.pav);
var na = ba.xQ, oa = ba.yQ, pa = ba.wQ, qa = [];
Object.keys(ga).forEach(function (ua) {
var va = ga[ua];
if (/^peça:/.test(ua)) qa.push({ amostra: function (wa, xa) { if (va.caixa) Y.add('<rect x="' + j(wa - 1.8) + '" y="' + j(xa - 1.8) + '" width="3.6" height="3.6" fill="' + va.cor + '" stroke="#111" stroke-width="0.1"/>'); else Y.add('<circle cx="' + j(wa) + '" cy="' + j(xa) + '" r="1.5" fill="' + va.cor + '" stroke="#111" stroke-width="0.1"/>'); }, t: l(va.peca) + (l(va.peca).indexOf(N[va.sistema] || "\u0000") >= 0 ? "" : " (" + (N[va.sistema] || va.sistema.toUpperCase()) + ")") + (va.h != null ? "  h=" + va.h : ""), q: va.q });
else qa.push({ amostra: function (wa, xa) { Y.fundo(wa - 2, xa - 1.5, 4, 3, "#e4e4e4"); Y.ret(wa - 2, xa - 1.5, 4, 3, "ARQ-FINA"); }, t: l(ua), q: va.q });
});
var ra = E(Y, null, na, oa, pa, "LEGENDA PONTOS HIDRÁULICOS", qa, "o modelo não traz ponto hidráulico neste pavimento"), sa = oa + ra + 2;
var ta = ["Cores: água fria azul, água quente vermelha, esgoto cinza; caixa de inspeção em quadrado. Altura (h) em centímetros, do piso ao centro: a padrão de cada ponto está na legenda; ao lado do ponto só quando foge dela.",
"Pontos das louças: os conectores da própria família; peças lançadas nas instalações entram junto. Ponto que o modelo não traz: informe antes de emitir."];
if (ia) X.avisos.push("Folha " + Z.numero + ": " + ia + " peça(s) hidráulica(s) sem altura e sem cota no modelo: informe.");
if (da.length && !ha) X.avisos.push("Folha " + Z.numero + ": há louças e nenhuma peça hidráulica lançada nas instalações: informe os pontos de água e esgoto.");
_.notaAbaixo(X, Y, na, sa, pa - 2, ta, null);
} finally { ba.restaurar(); }
return { escala: aa.escala };
});
}
function Q(X, Y, Z, _) {
return r(X, function () {
var $ = _.plantaBase(X, Y, Z, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), aa = $.res, ba = $.prep, ca = aa.M, da = y(X.dados.moveis, Z.pav).filter(function (ka) { return n.test(h(ka.famId) + " " + h(ka.nome) + " " + h(ka.categoria)); }), ea = [], fa = 0;
try {
da.forEach(function (ka) {
fa++; var la = g(ka.pts).map(function (pa) { return ca.Pp(pa); });
if (la.length >= 3) { Y.cheio(la, "#cfe0f5"); Y.poli(la, "ARQ-SIMBOLO", true); }
var ma = ca.P(ka.x, ka.z); Y.texto(ma[0], ma[1], "AC" + fa, 1.9, { al: "C", meio: true, cor: _.COR.ar, semCaixa: true });
var na = z(X, ka.x, ka.z, Z.pav), oa = ka.h0 != null && ka.h1 != null ? Math.round((ka.h0 + ka.h1) / 2 * 100) : null;
ea.push(["AC" + fa, "1", l(ka.nome), oa != null ? { t: String(oa) + " cm" } : { t: "informe", cor: m }, na ? l(na.nome) : ""]);
});
_.rotulosDepois(X, Y, ca, Z.pav);
var ga = ba.xQ, ha = ba.yQ, ia = ba.wQ, ja = e().tabela(Y, ga, ha, ia, "AR CONDICIONADO", [{ t: "ITEM", f: 0.8 }, { t: "QTD", f: 0.6 }, { t: "ESPECIFICAÇÃO", f: 2.4, al: "E" }, { t: ["ALTURA", "EIXO"], f: 1.1 }, { t: "AMBIENTE", f: 1.6, al: "E" }], ea);
_.notaAbaixo(X, Y, ga, ha + ja.h + 4, ia - 2, ["Máquina em retângulo azul, pela pegada da família do modelo; altura do eixo = metade da altura da máquina no modelo.", "O dreno (percurso e ponto) e a tomada alta o modelo não traz: informe antes de emitir."]);
X.avisos.push("Folha " + Z.numero + ": dreno e tomada alta de ar-condicionado: o modelo não traz, informe.");
} finally { ba.restaurar(); }
return { escala: aa.escala };
});
}
var R = { gesso: "#CFE3F3", madeira: "#D9BE9C", outro: "#DEDEDE" };
function S(X) { var Y = h(X); return /(gesso|drywall)/i.test(Y) ? "gesso" : (/(madeira|ripado|lambri|deck)/i.test(Y) ? "madeira" : "outro"); }
function T(X, Y) { return d().pavDoForro(X, Y); }
function U(X, Y, Z, _) {
var $ = _.preparar(X, { extra: 14 }), aa = f(), ba, ca = g(X.depois.forros).filter(function (ua) { return ua.status !== "demolido" && T(ua, X.depois.ambientes) === Z.pav; });
try {
ba = _.F.desenharDef({ id: Z.id, tipo: "forro", pav: Z.pav, titulo: Z.titulo, numero: Z.numero, porPavimento: true });
var da = ba.M, ea = {}, fa = [];
ca.forEach(function (ua) {
var va = g(ua.pts).map(function (ya) { return da.Pp(ya); }); if (va.length < 3) return;
var wa = S(ua.tipo); fa.push('<polygon points="' + c().pts(va) + '" fill="' + R[wa] + '" stroke="none"/>');
var xa = ea[h(ua.tipo)] || (ea[h(ua.tipo)] = { fam: wa, area: 0 }); xa.area += aa.areaPol(g(ua.pts));
});
Y.s = fa.concat(Y.s);
var ga = $.xQ, ha = $.yQ, ia = $.wQ, ja = [];
Object.keys(ea).forEach(function (ua) { var va = ea[ua]; ja.push({ amostra: function (wa, xa) { Y.fundo(wa - 4, xa - 2, 8, 4, R[va.fam]); Y.ret(wa - 4, xa - 2, 8, 4, "ARQ-FINA"); }, t: l(ua || "forro") + "  -  " + k(va.area, 2) + " m\u00b2" }); });
var ka = E(Y, null, ga, ha, ia, "LEGENDA FORRO", ja, "o modelo não traz forro neste pavimento"), la = ha + ka + 2;
var ma = g(X.dados.pavimentos), na = i((ma[Z.pav] || {}).cota, 0), oa = ma[Z.pav + 1] ? i(ma[Z.pav + 1].cota, 1e9) : 1e9;
var pa = g(X.dados.lajes).filter(function (ua) { return ua.status !== "demolido" && !ua.piso && ua.topo > na + 1.5 && ua.topo <= oa + 0.5; }), qa = pa.map(function (ua, va) { return ["L" + (va + 1), k(ua.espessura * 100, 0) + " cm", k(ua.topo, 2), k(ua.area, 2)]; });
if (!qa.length) qa = [[{ t: "informe", cor: m }, "", "", ""]];
var ra = e().tabela(Y, ga, la, ia, "LAJE", [{ t: "ITEM", f: 0.7 }, { t: "ESPESSURA", f: 1.2 }, { t: ["COTA TOPO", "(m)"], f: 1.1 }, { t: ["ÁREA", "(m²)"], f: 1.1, al: "D" }], qa); la += ra.h + 4;
var sa = b("AcoPranchas", "./acopranchas.js"), ta = Y.E.T;
Y.texto($.xQ, la + 3, "IMPORTANTE", 4, { negrito: true }); la += 6;
sa.quebrar("O nível do forro acabado está na etiqueta do ambiente (H = pé-direito). Conferir as alturas no local, com as instalações passadas, antes de executar. O detalhe da tabica (1:10) o modelo não traz: informe.", ta.nota, ia - 2).forEach(function (ua) { Y.texto($.xQ, la + ta.nota * 0.8, ua, ta.nota); la += ta.nota * 1.45; });
X.avisos.push("Folha " + Z.numero + ": detalhe da tabica metálica (1:10): o modelo não traz; informe.");
} finally { $.restaurar(); }
return ba;
}
function V(X, Y, Z, _) {
if (Z.tipo === "cp-lumino") return K(X, Y, Z, _);
if (Z.tipo === "cp-eletrico") return L(X, Y, Z, _);
if (Z.tipo === "cp-hidro") return P(X, Y, Z, _);
if (Z.tipo === "cp-clima") return Q(X, Y, Z, _);
if (Z.tipo === "cp-forro") return U(X, Y, Z, _);
return { escala: "SEM ESCALA" };
}
var W = { pavDaPeca: x, pavDoForro: T, desenhar: V, famForro: S, TOM_FORRO: R, ALT_PADRAO: q, nomeSub: A, naFace: B, conectoresLouca: O, mapaComandosDoPav: J };
a.ArqCadPlantasInst = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
