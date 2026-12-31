/*RA:7374e0cb3c1fe4775a2f48ed2618b3d8:e73930fd8e16a414e80b341f0dbc1180*/
(function (a) {
"use strict";
function b(ga, ha) {
if (a[ga]) return a[ga];
if (typeof require === "function") { try { return require(ha); } catch (ia) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqGeo", "./arqgeo.js"); }
function e() { return b("AcoPranchas", "./acopranchas.js"); }
function f(ga) { return Array.isArray(ga) ? ga : []; }
function g(ga) { return ga == null ? "" : String(ga); }
function h(ga, ha) { var ia = Number(ga); return ga != null && ga !== "" && isFinite(ia) ? ia : ha; }
function i(ga, ha) { return Math.sqrt(ga * ga + ha * ha); }
var j = { existente: { existente: 1, demolido: 1 }, demolir: { existente: 1, demolido: 1, novo: 1 }, layout: { existente: 1, novo: 1 }, fantasma: { existente: 1, novo: 1 }, humanizada: { existente: 1, novo: 1 } };
function k(ga) { return ga && ga.def && ga.def.pav != null ? ga.def.pav : 0; }
function l(ga, ha, ia) {
var ja = ga.dados, ka = j[ha] || j.layout;
function la(na) { return ka[na.status] && (ia == null || na.pav === ia); }
var ma = ha === "existente" ? ga.antes : ga.depois;
return {
paredes: f(ja.paredes).filter(function (na) { return la(na) && !na.muro; }), pilares: f(ja.pilares).filter(la),
vaos: f(ja.vaos).filter(la), moveis: f(ja.moveis).filter(la), lajes: f(ja.lajes).filter(la), luminarias: f(ja.luminarias).filter(la),
ambientes: f((ma || ja).ambientes).filter(function (na) { return ia == null || na.pav === ia; }), muros: ga.plano && ga.plano.semMuros && !(ga.def && ga.def.tipo === "situacao") ? [] : f(ja.paredes).filter(function (na) { return la(na) && na.muro; })
};
}
function m(ga) { var ha = {}; ga.forEach(function (ia) { ha[ia.id] = ia; }); return ha; }
function n(ga, ha, ia, ja, ka) { return typeof ga.tituloAbaixo === "function" ? 0 : c().titulo(ga.D, ha, ia, ja, ka, 1); }
function o(ga, ha) { return ga.vista && ga.def && ga.def.titulo && ga.def.pav != null ? ga.def.titulo : ha; }
var p = /Walls|Columns|Doors|Windows|Curtain|Mullion|Panels|Stairs|Railing|Framing/i, q = /Walls|Columns|Doors|Windows|Curtain|Mullion|Panels|Stairs|Railing|Framing|Plumbing/i;
var r = /^(?!.*(Casework|Plumbing|Lighting|Electrical|Mechanical|Doors|Windows|Curtain|Mullion|Panels)).+/i;
function s() { return b("ArqVista", "./arqvista.js"); }
function t(ga, ha, ia, ja) {
var ka = ga && ga.vista ? s() : null; if (!ka) return null;
var la = null; try { la = ga.vista.planta(ja); } catch (ma) { la = null; }
if (!la) return null;
if (ja.semEmenda) la = x(la, ja.semEmenda);
la = ka.recortar(la, [ia[0] - 0.3, ia[1] - 0.3, ia[2] + 0.3, ia[3] + 0.3]);
if (ja.filtro) la = ka.filtrar(la, ja.filtro);
return { v: ka.semProjecaoColada(la), desenhar: function (ma, na) { return ka.desenhar(ma, this.v, function (oa, pa) { return ha.P(oa, pa); }, ha.k, na); } };
}
function u(ga, ha) {
if (!(A(ga, ha) > A(ga, 0) + 1)) return null;
var ia = {}, ja = 0; f(ga.dados.moveis).forEach(function (ka) { if (h(ka.pav, 0) < ha) { ia[ka.id] = 1; ja++; } });
return ja ? ia : null;
}
function v(ga, ha, ia) {
if (!ga.vista || ia == null) return ha;
var ja = A(ga, ia) + 2.2; ha.paredes = ha.paredes.filter(function (ka) { return !(h(ka.base, 0) > ja); }); ha.moveis = ha.moveis.filter(function (ka) { return !(h(ka.y, 0) > ja); });
return ha;
}
function w(ga, ha) { return ha.corte || ha.cam === "ARQ-PROJECAO" || !/Framing/i.test(ha.cat); }
function x(ga, ha) {
var ia = d(), ja = [], ka = [], la = 0.012, ma = f(ha).map(function (oa) { return f(oa.pts); }).filter(function (oa) { return oa.length > 2; });
if (!ma.length) return ga;
ga.caminhos.forEach(function (oa) { if (oa.corte || !/Framing/i.test(oa.cat)) return; oa.partes.forEach(function (pa) { for (var qa = 0; qa + 1 < pa.p.length; qa++) { var ra = pa.p[qa], sa = pa.p[qa + 1]; if (Math.abs(ra[1] - sa[1]) < la) ja.push([ra[1], Math.min(ra[0], sa[0]), Math.max(ra[0], sa[0])]); else if (Math.abs(ra[0] - sa[0]) < la) ka.push([ra[0], Math.min(ra[1], sa[1]), Math.max(ra[1], sa[1])]); } }); });
if (!ja.length && !ka.length) return ga;
function na(oa, pa) {
var qa = Math.abs(oa[1] - pa[1]) < la, ra = Math.abs(oa[0] - pa[0]) < la; if (qa === ra) return false;
var sa = qa ? ja : ka, ta = qa ? oa[1] : oa[0], ua = qa ? 0 : 1;
return [0.5, 0.2, 0.8].some(function (va) {
var wa = oa[ua] + (pa[ua] - oa[ua]) * va;
if (!sa.some(function (za) { return Math.abs(za[0] - ta) < la && wa > za[1] - la && wa < za[2] + la; })) return false;
var xa = qa ? [wa, ta - 0.2] : [ta - 0.2, wa], ya = qa ? [wa, ta + 0.2] : [ta + 0.2, wa];
return ma.some(function (za) { return ia.pontoEmPol(xa, za) && ia.pontoEmPol(ya, za); });
});
}
return { visual: ga.visual, fundo: ga.fundo, janela: ga.janela, caixa: ga.caixa, descartados: ga.descartados, caminhos: ga.caminhos.map(function (oa) {
if (oa.corte || oa.fill || !/Floors|GenericModel/i.test(oa.cat)) return oa;
var pa = []; oa.partes.forEach(function (ra) {
if (ra.f) { var sa = ra.p.some(function (wa, xa) { return na(wa, ra.p[(xa + 1) % ra.p.length]); }); if (!sa) { pa.push(ra); return; } }
var ta = ra.f ? ra.p.concat([ra.p[0]]) : ra.p, ua = [ta[0]];
for (var va = 0; va + 1 < ta.length; va++) { if (na(ta[va], ta[va + 1])) { if (ua.length > 1) pa.push({ p: ua, f: false }); ua = [ta[va + 1]]; } else ua.push(ta[va + 1]); }
if (ua.length > 1) pa.push({ p: ua, f: false });
});
var qa = {}; Object.keys(oa).forEach(function (ra) { qa[ra] = oa[ra]; }); qa.partes = pa; return qa;
}).filter(function (oa) { return oa.partes.length; }) };
}
function y(ga, ha) {
var ia = ga.estadoDepois && ga.estadoDepois.volumes, ja = []; ia = Array.isArray(ia) ? ia : Object.keys(ia || {}).map(function (ka) { return ia[ka]; });
ia.forEach(function (ka) {
var la = ka && ka.receita, ma = la && la.plano; if (!la || la.forma !== "extrusao" || !ma || !ma.o || !ma.u || !ma.v || f(la.contorno).length < 3 || f(la.furos).length) return;
if (Math.abs(ma.u[1]) > 0.01 || Math.abs(ma.v[1]) > 0.01 || ma.o[1] + h(la.altura, 0) < ha) return;
ja.push(la.contorno.map(function (na) { return [ma.o[0] + ma.u[0] * na[0] + ma.v[0] * na[1], ma.o[2] + ma.u[2] * na[0] + ma.v[2] * na[1]]; }));
});
return ja;
}
function z(ga, ha) { return f((ga.depois || ga.dados).ambientes).filter(function (ia) { return ia.pav === (ha || 0) && ia.status !== "demolido"; }); }
function A(ga, ha) { var ia = f(ga.dados.pavimentos)[ha || 0]; return ia ? h(ia.cota, 0) : 0; }
function B(ga, ha, ia) {
var ja = t(ga, ha, ia.caixa, { y: A(ga, k(ga)), den: ia.escala, semAcima: true, so: p, semEmenda: z(ga, k(ga)), filtro: w });
return ja && ja.v.caminhos.length ? ja : null;
}
function C(ga, ha) {
var ia = ga.D, ja = c(), ka = ga.A, la = ga.plano, ma = ja.mapa(la.caixa, ka.x + 4 + ja.K.margemCotas, ka.y + ja.K.topoPlanta + ja.K.margemCotas, la.k), na = ha.modo, oa = l(ga, na, ha.pav);
var pa = n(ga, ka.x + 4, ka.y + 2, ha.titulo, "ESC 1:" + la.escala), qa = [];
if (na === "layout") oa = v(ga, oa, ha.pav);
var ra = na === "layout" && ha.pav != null ? t(ga, ma, la.caixa, { y: A(ga, ha.pav), den: la.escala, semAcima: !!ha.esquadrias, abaixo: ha.pav > 0 ? 0.35 : null, semEmenda: z(ga, ha.pav), so: ha.esquadrias ? (ha.loucas ? q : p) : null, filtro: w, ocultar: u(ga, ha.pav) }) : null;
var sa = !!(ra && ra.v.caminhos.some(function (Qa) { return Qa.cam === "ARQ-PROJECAO"; }));
if (ra) ra.desenhar(ia);
(ra ? function (Qa) { ja.calado(ia, Qa); } : function (Qa) { Qa(); })(function () {
ja.paredesPlanta(ia, ma, oa.paredes.concat(ha.semMuros ? [] : oa.muros), na === "layout" ? "layout" : na, oa.vaos);
ja.pilaresPlanta(ia, ma, oa.pilares, na);
if (na === "layout" && !ha.esquadrias) ja.moveisPlanta(ia, ma, oa.moveis);
else if (na === "layout" && ha.loucas) f(oa.moveis).forEach(function (Qa) { if (/^hid-/.test(String(Qa.famId || "")) && Qa.famId !== "hid-caixa-dagua" && f(Qa.pts).length >= 3) ia.poli(ja.polyPapel(ma, Qa.pts), "ARQ-FINA", true); });
ja.vaosPlanta(ia, ma, oa.vaos, m(oa.paredes), na);
});
var ta = [];
if (na === "layout" && !ha.esquadrias && ha.beiral !== false) {
f(ga.dados.telhados).filter(function (Qa) { return Qa.status !== "demolido" && f(Qa.pBeiral).length >= 3; }).forEach(function (Qa) { ta.push(Qa.pBeiral); if (!sa) ia.poli(Qa.pBeiral.map(function (Ra) { return ma.Pp(Ra); }), "ARQ-BEIRAL", true); });
}
var ua = 0;
if (ha.cotas !== false) ua = ja.cotasExternas(ia, ma, oa.paredes, oa.vaos.filter(function (Qa) { return Qa.status !== "demolido" || na !== "layout"; }), { ambientes: oa.ambientes });
var va = ga.idx && ga.idx.terreno && ga.idx.terreno.contorno ? d().bbox(ga.idx.terreno.contorno) : null, wa = null;
if (va && ha.cotas !== false && na !== "existente") {
var xa = []; oa.paredes.concat(oa.pilares).forEach(function (Qa) { f(Qa.pts).forEach(function (Ra) { xa.push(Ra); }); });
if (xa.length) wa = d().bbox(xa);
if (wa) ua += ja.cotasDivisas(ia, ma, va, wa);
}
var ya = [], za = [];
var Aa = function () { if (!ha.esquadrias && !(la && la.semRotulosAmbiente)) qa = qa.concat(ja.rotulosAmbientes(ia, ma, oa.ambientes, { completo: !!ha.completo })); };
var Ba = ra && !ha.semEtiquetasVaos && (ga.temTipo ? ga.temTipo("quadros") : !!(ga.numeroDe && ga.numeroDe("quadros") !== "(não gerada)"));
if (ra && ha.cortes && ga.cortes) ga.cortes.forEach(function (Qa) {
if (!Qa._fixa) { Qa.coord = ja.escolherLinhaCorte(ia, ma, Qa, 27 / la.k); Qa._fixa = true; }
var Ra = Qa.pu0 != null ? Qa.pu0 : Qa.u0, Sa = Qa.pu1 != null ? Qa.pu1 : Qa.u1, Ta = Qa.eixo === "x" ? ma.P(Ra, Qa.coord) : ma.P(Qa.coord, Ra), Ua = Qa.eixo === "x" ? ma.P(Sa, Qa.coord) : ma.P(Qa.coord, Sa);
ja.ocupar(ia, Ta[0], Ta[1], Ua[0], Ua[1]);
});
if (ra) { Aa(); if (Ba) qa = qa.concat(ja.etiquetasVaos(ia, ma, oa.vaos, m(oa.paredes), { placa: true })); }
if (ha.cotasInt) ua += ja.cotasInternas(ia, ma, oa.ambientes, { moveis: na === "layout" ? oa.moveis : [], semLugar: ya, cruza: za });
if (ya.length) ga.avisos.push("Folha " + ha.titulo + ": sem lugar livre para a cota interna de " + ya.join(", ") + ".");
if (za.length && !ra) ga.avisos.push("Folha " + ha.titulo + ": a cota interna de " + za.join(", ") + " passa por cima de móvel (não havia linha livre).");
var Ca = ma.oy + ma.alt + ja.K.margemCotas + 4, Da = ea(ja, ka, la);
if (ha.cortes && ga.cortes) {
ga.cortes.forEach(function (Qa) { if (!Qa._fixa) Qa.coord = ja.escolherLinhaCorte(ia, ma, Qa, 27 / la.k); if (Qa.eixo !== "x") { var Ra = ma.P(Qa.coord, 0)[0]; if (Math.abs(Ra - Da) < 24) Da = Ra + 30; } });
}
ja.escalaGrafica(ia, ka.x + 6, Ca + 4, la.k, la.k * 5 >= 12 ? 5 : 10);
ja.norte(ia, Da, Ca + 2, ga.dados.terreno.norte, 7);
if (ha.cortes && ga.cortes) {
ga.cortes.forEach(function (Qa) {
var Ra = 27 / la.k;
var Sa = Qa.pu0 != null ? Qa.pu0 : Qa.u0, Ta = Qa.pu1 != null ? Qa.pu1 : Qa.u1;
var Ua = Qa.eixo === "x" ? ma.P(Sa - Ra, Qa.coord) : ma.P(Qa.coord, Sa - Ra), Va = Qa.eixo === "x" ? ma.P(Ta + Ra, Qa.coord) : ma.P(Qa.coord, Ta + Ra);
ja.marcaCorte(ia, Ua, Va, Qa.letra, -1);
});
}
if (!ha.semEtiquetasVaos && !Ba) qa = qa.concat(ja.etiquetasVaos(ia, ma, oa.vaos, m(oa.paredes), { medidas: !!ha.esquadrias || na === "layout", ambientes: oa.ambientes }));
if (!ra) Aa();
if (!ha.semMuros) ja.rotulosMuros(ia, ma, oa.muros);
if (ta.length) {
var Ea = "PROJEÇÃO DO BEIRAL", Fa = c().largTexto(Ea, 2.1), Ga = ta[0], Ha = false;
for (var Ia = 0; Ia < Ga.length && !Ha; Ia++) {
var Ja = ma.Pp(Ga[Ia]), Ka = ma.Pp(Ga[(Ia + 1) % Ga.length]), La = i(Ka[0] - Ja[0], Ka[1] - Ja[1]);
if (La < Fa + 6) continue;
var Ma = [(Ja[0] + Ka[0]) / 2, (Ja[1] + Ka[1]) / 2], Na = Math.abs(Ka[1] - Ja[1]) < Math.abs(Ka[0] - Ja[0]);
if (!Na) continue;
for (var Oa = -1; Oa <= 1 && !Ha; Oa += 2) { var Pa = [Ma[0] - Fa / 2, Ma[1] + (Oa > 0 ? 0.6 : -2.9), Ma[0] + Fa / 2, Ma[1] + (Oa > 0 ? 3.0 : -0.6)]; if (ia.livre(Pa, 0.2)) { ia.texto(Ma[0], Pa[3] - (Oa > 0 ? 0.7 : 0.7), Ea, 2.1, { al: "C" }); Ha = true; } }
}
}
if (na === "layout" && !ha.esquadrias && !(la && la.semRotulosAmbiente)) ja.niveisAmbientes(ia, ma, oa.ambientes, ra ? { forcar: false } : {});
if (qa.length) ga.avisos.push("Folha " + ha.titulo + ": sem lugar livre para " + qa.join(", ") + ".");
return { escala: "1:" + la.escala, M: ma, cotas: ua, semLugar: qa, y: Ca, hTitulo: pa };
}
function D(ga) {
var ha = b("BimTelhado", "./bimtelhado.js"), ia = null;
if (!ha || typeof ha.resumoPlanta !== "function") return null;
try { ia = ha.resumoPlanta(ga.orig || ga); } catch (ja) { ia = null; }
if (!ia || !f(ia.aguas).length) return null;
return ia;
}
function E(ga) { return Math.round(ga[0] * 100) + "," + Math.round(ga[1] * 100); }
function F(ga, ha, ia, ja) {
ja = ja || {};
var ka = d(), la = [], ma = [], na = [], oa = D(ia);
if (oa) {
na = oa.aguas.map(function (sa) { return { pts: sa.pts, pct: sa.pct, seta: sa.seta }; });
la = f(oa.cumeeiras); ma = f(oa.espigoes).concat(f(oa.rincoes));
} else {
var pa = {};
f(ia.aguas).forEach(function (sa) {
f(sa.pecas).forEach(function (ta) {
var ua = f(ta.pts); if (ua.length < 3) return;
var va = ua.map(function (Ha) { return [Ha.x, Ha.z]; }), wa = ua.map(function (Ha) { return Ha.y; });
var xa = sa.plano || {}, ya = h(xa.bx, 0), za = h(xa.bz, 0), Aa = i(ya, za) || 1;
var Ba = ka.centroide(va);
na.push({ pts: va, pct: Math.round(h(sa.inclinacao, 0) * 10) / 10, seta: { de: Ba, dir: [-ya / Aa, -za / Aa] }, pcts: h(xa.s, 0) * 100 });
for (var Ca = 0; Ca < ua.length; Ca++) {
var Da = ua[Ca], Ea = ua[(Ca + 1) % ua.length], Fa = E([Da.x, Da.z]) + "|" + E([Ea.x, Ea.z]), Ga = E([Ea.x, Ea.z]) + "|" + E([Da.x, Da.z]);
if (pa[Ga]) { pa[Ga].n++; } else pa[Fa] = { a: Da, b: Ea, n: 1 };
}
void wa;
});
});
var qa = -Infinity; Object.keys(pa).forEach(function (sa) { qa = Math.max(qa, pa[sa].a.y, pa[sa].b.y); });
Object.keys(pa).forEach(function (sa) {
var ta = pa[sa]; if (ta.n < 2) return;
var ua = Math.abs(ta.a.y - qa) < 0.01 && Math.abs(ta.b.y - qa) < 0.01, va = Math.abs(ta.a.y - ta.b.y) < 0.01;
if (ua || va) la.push([ta.a.x, ta.a.z, ta.b.x, ta.b.z]); else ma.push([ta.a.x, ta.a.z, ta.b.x, ta.b.z]);
});
}
na.forEach(function (sa) { ga.poli(sa.pts.map(function (ta) { return ha.Pp(ta); }), "ARQ-TELHADO", true); });
var ra = (oa && f(oa.beiral).length >= 3 ? oa.beiral : ia.pBeiral);
if (ra && ja.beiral !== false) ga.poli(ra.map(function (sa) { return ha.Pp(sa); }), "ARQ-BEIRAL", true);
la.forEach(function (sa) { var ta = ha.P(sa[0], sa[1]), ua = ha.P(sa[2], sa[3]); ga.linha(ta[0], ta[1], ua[0], ua[1], "ARQ-CUMEEIRA"); });
ma.forEach(function (sa) { var ta = ha.P(sa[0], sa[1]), ua = ha.P(sa[2], sa[3]); ga.linha(ta[0], ta[1], ua[0], ua[1], "ARQ-ESPIGAO"); });
return { aguas: na, cumeeiras: la, hips: ma };
}
function G(ga, ha, ia) {
var ja = d(), ka = 0;
ia.forEach(function (la) {
var ma = la.pts.map(function (Fa) { return ha.Pp(Fa); });
if (ja.areaPol(ma) < 25) return;
var na, oa;
if (la.seta && la.seta.dir) { na = ha.Pp(la.seta.de); oa = [na[0] + la.seta.dir[0] * 7, na[1] + la.seta.dir[1] * 7]; }
else if (la.seta && la.seta.para) { na = ha.Pp(la.seta.de); oa = ha.Pp(la.seta.para); }
else return;
var pa = 1, qa = na[0], ra = na[1], sa = oa[0] - na[0], ta = oa[1] - na[1];
while (pa > 0.3 && !(ja.pontoEmPol([qa - sa * pa / 2, ra - ta * pa / 2], ma) && ja.pontoEmPol([qa + sa * pa / 2, ra + ta * pa / 2], ma))) pa -= 0.1;
var ua = [qa - sa * pa / 2, ra - ta * pa / 2], va = [qa + sa * pa / 2, ra + ta * pa / 2], wa = i(sa, ta) * pa || 1;
ga.linha(ua[0], ua[1], va[0], va[1], "ARQ-TELHADO");
ga.seta(va[0], va[1], -sa / i(sa, ta), -ta / i(sa, ta), 2.0);
(function () {
var Fa = sa / i(sa, ta), Ga = ta / i(sa, ta), Ha = va[0] - Fa * 3.8, Ia = va[1] - Ga * 3.8, Ja = 1.7;
ga.add('<polygon points="' + [va[0], va[1]].map(function (Ka) { return Math.round(Ka * 1000) / 1000; }).join(",") + " " + [Ha - Ga * Ja, Ia + Fa * Ja].map(function (Ka) { return Math.round(Ka * 1000) / 1000; }).join(",") + " " + [Ha + Ga * Ja, Ia - Fa * Ja].map(function (Ka) { return Math.round(Ka * 1000) / 1000; }).join(",") + '" fill="#000" stroke="none" data-cam="ARQ-TELHADO"/>');
})();
var xa = (la.pcts != null ? la.pcts : la.pct), ya = Math.round(xa) + " %";
var za = -ta / i(sa, ta), Aa = sa / i(sa, ta), Ba = [[1, 0], [-1, 0], [1, 1.6], [-1, 1.6]].map(function (Fa) { var Ga = Fa[0] * (3.4 + 1.3 * Fa[1]); return [(ua[0] + va[0]) / 2 + za * Ga, (ua[1] + va[1]) / 2 + Aa * Ga]; }), Ca = false;
for (var Da = 0; Da < Ba.length && !Ca; Da++) {
var Ea = c().largTexto(ya, 2.3);
if (ga.livre([Ba[Da][0] - Ea / 2, Ba[Da][1] - 1.7, Ba[Da][0] + Ea / 2, Ba[Da][1] + 0.6], 0.2)) { ga.texto(Ba[Da][0], Ba[Da][1], ya, 2.3, { al: "C" }); Ca = true; }
}
if (!Ca) ka++;
void wa;
});
return ka;
}
function H() { var ga = b("ArqEstilo", "./arqestilo.js"); return !!(ga && ga.grafico); }
function I(ga, ha) {
var ia = d(), ja = ia.bbox(ga.pts), ka = 14, la = [], ma = 0, na, oa, pa = ha.filter(function (ua) { return ua !== ga && h(ua.topo, 0) > h(ga.topo, 0) + 0.05; });
for (na = 0; na < ka; na++) for (oa = 0; oa < ka; oa++) {
var qa = [ja[0] + (ja[2] - ja[0]) * (na + 0.5) / ka, ja[1] + (ja[3] - ja[1]) * (oa + 0.5) / ka]; if (!ia.pontoEmPol(qa, ga.pts)) continue;
ma++; if (!pa.some(function (ua) { return ia.pontoEmPol(qa, ua.pts); })) la.push([na, oa, qa]);
}
if (!la.length || la.length < 0.12 * ma) return null;
var ra = {}, sa = null, ta = -1; la.forEach(function (ua) { ra[ua[0] + "," + ua[1]] = 1; });
la.forEach(function (ua) { var va, wa = 0; for (va = 1; va < ka; va++) { if (!(ra[(ua[0] - va) + "," + ua[1]] && ra[(ua[0] + va) + "," + ua[1]] && ra[ua[0] + "," + (ua[1] - va)] && ra[ua[0] + "," + (ua[1] + va)])) break; wa = va; } if (wa > ta) { ta = wa; sa = ua[2]; } });
return sa;
}
function J(ga) {
var ha = ga.D, ia = c(), ja = ga.A, ka = ga.plano, la = ia.mapa(ka.caixa, ja.x + 4 + ia.K.margemCotas, ja.y + ia.K.topoPlanta + ia.K.margemCotas, ka.k), ma = l(ga, "fantasma", null), na = d();
n(ga, ja.x + 4, ja.y + 2, "PLANTA DE COBERTURA", "ESC 1:" + ka.escala); ia.escalaCota(ha, ka.escala);
var oa = 0; ma.paredes.concat(ma.muros).forEach(function (Ia) { oa = Math.max(oa, h(Ia.topo, 0)); });
f(ga.dados.telhados).forEach(function (Ia) { oa = Math.max(oa, h(Ia.cotaCumeeira, 0)); });
var pa = t(ga, la, ka.caixa, { y: oa, corte: 3, abaixo: oa + 0.1, den: ka.escala, semAcima: true, so: r });
if (pa && pa.v.caminhos.length) { pa.desenhar(ha, { deCima: true }); ia.calado(ha, function () { ia.paredesPlanta(ha, la, ma.paredes.concat(ma.muros), "fantasma"); }); }
else { pa = null; ia.paredesPlanta(ha, la, ma.paredes.concat(ma.muros), "fantasma"); }
ia.rotulosMuros(ha, la, ma.muros);
var qa = f(ga.dados.telhados).filter(function (Ia) { return Ia.status !== "demolido"; }), ra = [], sa = 0;
qa.forEach(function (Ia) {
var Ja = F(ha, la, Ia, {}); ra.push(Ja);
Ja.aguas.forEach(function (Ka) {
var La = Ka.pts.map(function (Pa) { return la.Pp(Pa); });
if (na.areaPol(La) < 12) return;
var Ma = Ka.seta && Ka.seta.dir ? Ka.seta.dir[0] : (Ka.seta && Ka.seta.para ? Ka.seta.para[0] - Ka.seta.de[0] : 1), Na = Ka.seta && Ka.seta.dir ? Ka.seta.dir[1] : (Ka.seta && Ka.seta.para ? Ka.seta.para[1] - Ka.seta.de[1] : 0);
var Oa = Math.atan2(Na, Ma) * 180 / Math.PI + 90;
na.hachuraLinhas(La, 1.6, Oa).forEach(function (Pa) { ha.linha(Pa[0], Pa[1], Pa[2], Pa[3], "ARQ-HACHURA"); });
});
sa += G(ha, la, Ja.aguas);
});
f(ga.dados.calhas).forEach(function (Ia) { ha.poli(Ia.pts.map(function (Ja) { return la.Pp(Ja); }), "ARQ-BEIRAL", true); });
f(ga.dados.tubosAparentes).forEach(function (Ia) {
if (Math.abs(Ia.a[0] - Ia.b[0]) > 0.02 || Math.abs(Ia.a[2] - Ia.b[2]) > 0.02 || Math.abs(Ia.a[1] - Ia.b[1]) < 0.3 || !/^(tel-calha|AP-AT-DESCIDA)/.test(Ia.id)) return;
var Ja = la.Pp([Ia.a[0], Ia.a[2]]); ha.circ(Ja[0], Ja[1], 1.1, "ARQ-TELHADO"); ha.circ(Ja[0], Ja[1], 0.45, "ARQ-TELHADO");
});
f(ga.dados.tubosAparentes).forEach(function (Ia) {
if (!/^AP-AT-(BUZINOTE|LADRAO)/.test(Ia.id)) return;
var Ja = la.Pp([Ia.a[0], Ia.a[2]]); ha.ret(Ja[0] - 1.1, Ja[1] - 1.1, 2.2, 2.2, "ARQ-TELHADO");
});
f(ga.dados.caimentos).forEach(function (Ia) {
if (!/^AT-CAIMENTO$/.test(Ia.id)) return;
var Ja = (Ia.x0 + Ia.x1) / 2, Ka = (Ia.z0 + Ia.z1) / 2, La = Math.min(Ia.x1 - Ia.x0, Ia.z1 - Ia.z0) * 0.4;
sa += G(ha, la, [{ pts: [[Ia.x0, Ia.z0], [Ia.x1, Ia.z0], [Ia.x1, Ia.z1], [Ia.x0, Ia.z1]], seta: { de: [Ja - Ia.dir[0] * La / 2, Ka - Ia.dir[1] * La / 2], para: [Ja + Ia.dir[0] * La / 2, Ka + Ia.dir[1] * La / 2] }, pct: Ia.pct }]);
});
qa.forEach(function (Ia, Ja) {
var Ka = ra[Ja], La = null; Ka.aguas.forEach(function (Na) { var Oa = Na.pts.map(function (Qa) { return la.Pp(Qa); }), Pa = Math.abs(na.areaPol(Oa)); if (!La || Pa > La.ar) La = { P: Oa, ar: Pa }; });
if (!La || La.ar < 60) return;
var Ma = "TELHADO" + (Ia.tipo ? " — " + Ia.tipo.toUpperCase() : "") + " (ESTRUTURA CONFORME PROJETO)";
if (ia.largTexto(Ma, 2.0) > Math.sqrt(La.ar) * 1.6) Ma = "TELHADO" + (Ia.tipo ? " " + Ia.tipo.toUpperCase() : "");
if (!ia.rotuloLivre(ha, na.centroide(La.P), Ma, 2.0, La.P)) sa++;
});
var ta = f(ga.dados.lajes).filter(function (Ia) { return Ia.status !== "demolido" && f(Ia.pts).length >= 3; }), ua = [];
ta.slice().sort(function (Ia, Ja) { return h(Ja.topo, 0) - h(Ia.topo, 0); }).forEach(function (Ia) {
var Ja = Ia.pts.map(function (La) { return la.Pp(La); }), Ka = pa ? I(Ia, ta) : na.centroide(Ja);
if (!Ka) return;
if (pa) {
Ka = la.Pp(Ka);
if (h(Ia.topo, 0) < 1 || ua.some(function (La) { return La.t === h(Ia.topo, 0) && i(La.p[0] - Ka[0], La.p[1] - Ka[1]) < 55; })) return;
ua.push({ t: h(Ia.topo, 0), p: Ka });
}
if (!ia.rotuloLivre(ha, Ka, "LAJE" + (Ia.status === "existente" ? " EXISTENTE" : "") + " (NÍVEL " + ia.nivelTxt(Ia.topo) + ")", 2.0, Ja)) sa++;
});
var va = [], wa = [];
qa.forEach(function (Ia) { (Ia.pBeiral || Ia.pts).forEach(function (Ja) { va.push(Ja[0]); wa.push(Ja[1]); }); });
if (va.length) {
var xa = Math.min.apply(null, va), ya = Math.max.apply(null, va), za = Math.min.apply(null, wa), Aa = Math.max.apply(null, wa);
var Ba = []; ma.muros.forEach(function (Ia) { f(Ia.pts).forEach(function (Ja) { Ba.push(Ja); }); });
var Ca = Ba.length ? na.bbox(Ba) : null, Da = ia.S.afastamento1() + (Ca ? Math.max(0, za - Ca[1]) * ka.k : 0), Ea = ia.S.afastamento1() + (Ca ? Math.max(0, xa - Ca[0]) * ka.k : 0);
ha.cota(la.P(xa, za)[0], la.P(xa, za)[1], la.P(ya, za)[0], la.P(ya, za)[1], Da, ia.cotaTxt(ya - xa), { desde: [1.0, 1.0] });
ha.cota(la.P(xa, Aa)[0], la.P(xa, Aa)[1], la.P(xa, za)[0], la.P(xa, za)[1], Ea, ia.cotaTxt(Aa - za), { desde: [1.0, 1.0] });
qa.forEach(function (Ia) {
if (!(Ia.beiral > 0) || !Ia.pBeiral) return;
var Ja = na.bbox(Ia.pts), Ka = na.bbox(Ia.pBeiral);
if (Math.abs((Ja[0] - Ka[0]) - Ia.beiral) < 0.01) ha.cota(la.P(Ka[0], (za + Aa) / 2)[0], la.P(Ka[0], (za + Aa) / 2)[1], la.P(Ja[0], (za + Aa) / 2)[0], la.P(Ja[0], (za + Aa) / 2)[1], -ia.S.afastamento1(), ia.cotaTxt(Ia.beiral), { desde: [false, false], semExt: true });
});
var Fa = la.P(ya, za)[1] - 4;
qa.forEach(function (Ia, Ja) {
var Ka = (Ia.cumeeira > 0.05 ? "CUMEEIRA " : "PONTO MAIS ALTO ") + ia.nivelTxt(Ia.cotaCumeeira) + " m";
ha.texto(la.P(ya, za)[0] + 6, Fa + Ja * 4.4, Ka, 2.5);
});
}
var Ga = qa.filter(function (Ia) { return Ia.madeira && Ia.madeira.preliminar; });
if (Ga.length) { ha.texto(ja.x + 4, ja.y + 11, "PRELIMINAR — ESTRUTURA DE MADEIRA DA COBERTURA SEM VERIFICAÇÃO COMPLETA (PROJETO DO RT)", 2.6, { cor: "#c00000" }); ga.avisos.push("ARQ-05: estrutura de madeira da cobertura PRELIMINAR (" + Ga.map(function (Ia) { return Ia.id; }).join(", ") + ")."); }
var Ha = la.oy + la.alt + ia.K.margemCotas + 4;
ia.escalaGrafica(ha, ja.x + 6, Ha + 4, ka.k, ka.k * 5 >= 12 ? 5 : 10);
ia.norte(ha, ea(ia, ja, ka), Ha + 2, ga.dados.terreno.norte, 7);
if (!qa.length) { if (!H()) ha.texto(ja.x + 10, ja.y + 30, "SEM TELHADO NO MODELO: modele o telhado (op telhado) para esta folha.", 3.2, { cor: "#c00000" }); ga.avisos.push("ARQ-05: o modelo não tem telhado."); }
if (sa) ga.avisos.push("ARQ-05: " + sa + " seta(s) de caimento sem lugar livre para o %.");
return { escala: "1:" + ka.escala, telhados: qa, M: la };
}
function K(ga, ha) {
if (ga && typeof ga.pav === "number") return ga.pav;
var ia = ga && ga.ambienteId != null ? g(ga.ambienteId) : "", ja = null;
if (ia) f(ha).forEach(function (ka) { if (ja === null && g(ka.id) === ia && typeof ka.pav === "number") ja = ka.pav; });
return ja === null ? 0 : ja;
}
function L(ga, ha) {
var ia = ga.D, ja = c(), ka = ga.A, la = ga.plano, ma = ja.mapa(la.caixa, ka.x + 4 + ja.K.margemCotas, ka.y + ja.K.topoPlanta + ja.K.margemCotas, la.k), na = l(ga, "fantasma", k(ga)), oa = d(), pa = ga.depois;
n(ga, ka.x + 4, ka.y + 2, o(ga, "PLANTA DE FORRO"), "ESC 1:" + la.escala);
var qa = B(ga, ma, la), ra = function () {
ja.paredesPlanta(ia, ma, na.paredes, "fantasma", na.vaos);
ja.vaosPlanta(ia, ma, na.vaos, m(na.paredes), "fantasma");
};
if (qa) { qa.desenhar(ia, { apoio: true }); ja.calado(ia, ra); } else ra();
var sa = !!(ha && ha.porPavimento) || !!qa, ta = ha && ha.pav != null ? ha.pav : k(ga);
var ua = f(pa.forros).filter(function (Aa) { return Aa.status !== "demolido" && (!sa || K(Aa, pa.ambientes) === ta); }), va = {};
var wa = f(ga.dados.luminarias).filter(function (Aa) { return Aa.status !== "demolido" && (!sa || Aa.pav == null || Aa.pav === ta); });
f(pa.ambientes).forEach(function (Aa) { va[Aa.id] = Aa; });
ua.forEach(function (Aa) {
var Ba = Aa.pts.map(function (Ga) { return ma.Pp(Ga); });
ia.poli(Ba, "ARQ-FORRO", true);
if (/(gesso|drywall)/i.test(g(Aa.tipo)) && oa.areaPol(Ba) > 20) oa.hachuraLinhas(Ba, 2.4, 45).forEach(function (Ga) { ia.linha(Ga[0], Ga[1], Ga[2], Ga[3], "ARQ-FORRO-HACHURA"); });
var Ca = va[Aa.ambienteId], Da = /sanca/i.test(Aa.tipo) || /sanca/i.test(g(Ca && Ca.forro)) || !!Aa.sanca;
if (Da) {
var Ea = oa.bbox(Ba), Fa = 0.15 * la.k;
if (Ea[2] - Ea[0] > 2 * Fa + 2 && Ea[3] - Ea[1] > 2 * Fa + 2) ia.poli([[Ea[0] + Fa, Ea[1] + Fa], [Ea[2] - Fa, Ea[1] + Fa], [Ea[2] - Fa, Ea[3] - Fa], [Ea[0] + Fa, Ea[3] - Fa]], "ARQ-SANCA", true);
}
});
wa.forEach(function (Aa) {
var Ba = ma.P(Aa.x, Aa.z);
ia.circ(Ba[0], Ba[1], 1.6, "ARQ-LUMINARIA"); ia.linha(Ba[0] - 2.4, Ba[1], Ba[0] + 2.4, Ba[1], "ARQ-LUMINARIA"); ia.linha(Ba[0], Ba[1] - 2.4, Ba[0], Ba[1] + 2.4, "ARQ-LUMINARIA");
});
var xa = [];
ua.forEach(function (Aa) {
var Ba = va[Aa.ambienteId], Ca = oa.bbox(Aa.pts), Da = ma.P(Ca[0], Ca[1]), Ea = ma.P(Ca[2], Ca[3]), Fa = ma.Pp(oa.centroide(Aa.pts));
var Ga = g(Aa.tipo || "FORRO").toUpperCase(), Ha = "NÍVEL " + ja.nivelTxt(Aa.cota) + " m";
var Ia = [[{ t: g(Ba ? Ba.nome : "").toUpperCase(), h: 2.8 }, { t: Ga }, { t: Ha }, { t: ja.br(Aa.area, 2) + " m²" }], [{ t: Ga }, { t: Ha }], [{ t: Ha }]];
if (!ja.rotuloBloco(ia, Fa, null, [Da[0] + 0.5, Da[1] + 0.5, Ea[0] - 0.5, Ea[1] - 0.5], { jogos: Ia })) xa.push(g(Ba ? Ba.nome : Aa.id));
});
var ya = ma.oy + ma.alt + ja.K.margemCotas + 4;
ja.escalaGrafica(ia, ka.x + 6, ya + 4, la.k, la.k * 5 >= 12 ? 5 : 10);
ja.norte(ia, ea(ja, ka, la), ya + 2, ga.dados.terreno.norte, 7);
if (!ua.length) { if (!H()) ia.texto(ka.x + 10, ka.y + 30, "SEM FORRO NO MODELO: modele o forro (op forro) para esta folha.", 3.2, { cor: "#c00000" }); ga.avisos.push("ARQ-06: o modelo não tem forro."); }
var za = [];
if (!ua.length && qa) f(pa.ambientes).forEach(function (Aa) {
if (Aa.pav !== ta || Aa.status === "demolido" || !g(Aa.forro).trim()) return;
var Ba = { t: g(Aa.nome).toUpperCase(), h: ja.K.hLetra.rotulo }, Ca = { t: "PD = " + ja.br(Aa.pe, 2) + " m" };
za.push({ id: "amb-" + Aa.id, ambienteId: Aa.id, tipo: g(Aa.forro), cota: h(Aa.base, 0) + h(Aa.pe, 0), area: Aa.area });
if (!ja.rotuloNoAmbiente(ia, ma, Aa, [[Ba, { t: g(Aa.forro) }, Ca], [Ba, Ca], [Ba]])) xa.push(g(Aa.nome));
});
if (xa.length) ga.avisos.push("ARQ-06: sem lugar livre para o rótulo de " + xa.join(", ") + ".");
if (za.length) return { escala: "1:" + la.escala, forros: za, luminarias: wa, M: ma };
return { escala: "1:" + la.escala, forros: ua, luminarias: wa, M: ma };
}
function M(ga, ha) {
var ia = b("BimPaginacao", "./bimpaginacao.js"); if (!ia) return null;
try {
var ja = null; try { ja = ia.pisoAplicado(ga, ha, {}); } catch (oa) { ja = null; }
if (ja && ja.estado === "ok" && ja.res) return { res: ja.res, numeros: ja.numeros, rotulo: ja.rotulo, junta: ja.reg && ja.reg.j, origem: "receita gravada" };
var ka = ia.geometriaPiso(ga, ha, {}); if (!ka.ok) return null;
var la = ia.paramsPadrao("piso"), ma = ia.opcoesPiso(ka, la);
if (!ma || !ma.ok) return null;
var na = ma.opcoes.filter(function (oa) { return oa.id === ma.melhor; })[0] || ma.opcoes[0];
return na ? { res: na.res, numeros: na.numeros, rotulo: ia.rotuloPeca(la.L, la.C), junta: la.j, origem: "automática (" + na.rotulo + ")" } : null;
} catch (oa) { return null; }
}
function N(ga) {
var ha = ga.D, ia = c(), ja = ga.A, ka = ga.plano, la = ia.mapa(ka.caixa, ja.x + 4 + ia.K.margemCotas, ja.y + ia.K.topoPlanta + ia.K.margemCotas, ka.k), ma = l(ga, "fantasma", k(ga)), na = ga.estadoDepois, oa = [], pa = [];
n(ga, ja.x + 4, ja.y + 2, o(ga, "PAGINAÇÃO DE PISO"), "ESC 1:" + ka.escala);
var qa = B(ga, la, ka), ra = function () {
ia.paredesPlanta(ha, la, ma.paredes, "fantasma", ma.vaos);
ia.vaosPlanta(ha, la, ma.vaos, m(ma.paredes), "fantasma");
};
if (qa) { qa.desenhar(ha, { apoio: true }); ia.calado(ha, ra); } else ra();
f(na && na.ambientes).forEach(function (ta) {
var ua = f(ga.depois.ambientes).filter(function (xa) { return xa.id === String(ta.id); })[0]; if (!ua || ua.pav !== k(ga)) return;
if (O.test(g(ua.piso) + " " + g(ua.nome))) return;
var va = M(na, ta);
if (!va || !va.res) { oa.push(ua.nome); return; }
f(va.res.pecas).forEach(function (xa) {
if (!xa.poli || xa.poli.length < 3) return;
var ya = xa.poli.map(function (Aa) { return la.Pp(Aa); });
var za = xa.inteira ? "ARQ-PISO" : "ARQ-PISO-RECORTE";
ha.add('<polygon points="' + ia.pts(ya) + '" fill="none"' + ia.atr(ha, za, 1) + "/>");
});
var wa = va.numeros || {};
pa.push({ amb: ua, pg: va, n: wa });
});
pa.forEach(function (ta) {
var ua = ta.amb, va = ua.bbox, wa = la.P(va[0], va[1]), xa = la.P(va[2], va[3]);
var ya = [[{ t: g(ua.nome).toUpperCase(), h: 2.8 }, { t: "Piso " + ta.pg.rotulo }, { t: (ta.n.pecas || "?") + " pç / " + ia.br(ta.n.m2Compra, 2) + " m²" }], [{ t: g(ua.nome).toUpperCase(), h: 2.6 }, { t: ta.pg.rotulo }], [{ t: g(ua.nome).toUpperCase(), h: 2.4 }]];
var za = ga.vista ? ia.rotuloNoAmbiente(ha, la, ua, ya, { fundo: true }) : ia.rotuloBloco(ha, la.P(ua.cx, ua.cz), null, [wa[0] + 0.5, wa[1] + 0.5, xa[0] - 0.5, xa[1] - 0.5], { jogos: ya, fundo: true });
if (!za) oa.push(ua.nome);
});
var sa = la.oy + la.alt + ia.K.margemCotas + 4;
ia.escalaGrafica(ha, ja.x + 6, sa + 4, ka.k, ka.k * 5 >= 12 ? 5 : 10);
ia.norte(ha, ea(ia, ja, ka), sa + 2, ga.dados.terreno.norte, 7);
if (!pa.length) { if (!H()) ha.texto(ja.x + 10, ja.y + 30, "SEM AMBIENTE PAGINÁVEL NO MODELO.", 3.2, { cor: "#c00000" }); ga.avisos.push("ARQ-09: nenhum ambiente delimitado para paginar."); }
if (oa.length) ga.avisos.push("ARQ-09: sem paginação / sem lugar para o rótulo: " + oa.join(", ") + ".");
return { escala: "1:" + ka.escala, linhas: pa, M: la };
}
var O = /(grama|gramado|jardim|canteiro|terra|perme|drenante|vegeta|horta|pomar|solo)/i;
function P(ga, ha) { return d().pontoEmPol(ha, ga); }
function Q(ga, ha, ia, ja) {
var ka = l(ga, "fantasma", null), la = f(ga.dados.telhados), ma = [];
ka.paredes.forEach(function (ua) { f(ua.pts).forEach(function (va) { ma.push(va); }); });
ka.pilares.forEach(function (ua) { f(ua.pts).forEach(function (va) { ma.push(va); }); });
f(ka.lajes).forEach(function (ua) { f(ua.pts).forEach(function (va) { ma.push(va); }); });
var na = ma.length ? ha.bbox(ma) : null;
la.forEach(function (ua) { var va = D(ua), wa = va && f(va.beiral).length >= 3 ? va.beiral : ua.pBeiral; f(wa).forEach(function (xa) { ma.push(xa); }); if (!f(wa).length) f(ua.aguas).forEach(function (xa) { f(xa.pecas).forEach(function (ya) { f(ya.pts).forEach(function (za) { ma.push([za.x, za.z]); }); }); }); });
if (!ma.length || !na) return { vazio: true };
var oa = ha.bbox(ma), pa = [50, 75, 100, 125, 150, 200, 250, 300, 400, 500], qa = ja - 26 - 24, ra = ia.h - 16 - 26 - 34, sa, ta = ga.escalaSit;
if (!(ga.escalaSit > 200)) { ta = pa[pa.length - 1]; for (sa = 0; sa < pa.length; sa++) if ((oa[2] - oa[0]) * 1000 / pa[sa] <= qa && (oa[3] - oa[1]) * 1000 / pa[sa] <= ra) { ta = pa[sa]; break; } }
return { Le: ka, tels: la, wallBox: na, bb: oa, esc: ta };
}
function R(ga, ha, ia, ja, ka, la, ma, na) {
if (na.vazio) { ha.texto(la.x + 10, la.y + 30, "SEM EDIFICAÇÃO NO MODELO PARA A IMPLANTAÇÃO.", 3.2, { cor: "#c00000" }); return; }
var oa = na.Le, pa = na.tels, qa = na.wallBox, ra = na.bb, sa = na.esc;
var ta = 1000 / sa, ua = la.x + 4 + 26, va = la.y + 16 + 26, wa = ia.mapa(ra, ua, va, ta);
oa.paredes.forEach(function (Ea) { ha.poli(Ea.pts.map(function (Fa) { return wa.Pp(Fa); }), "ARQ-PAREDE", true); });
oa.pilares.forEach(function (Ea) { ha.poli(Ea.pts.map(function (Fa) { return wa.Pp(Fa); }), "ARQ-PAREDE", true); });
pa.forEach(function (Ea) { var Fa = F(ha, wa, Ea, {}); G(ha, wa, Fa.aguas); });
var xa = qa, ya = wa.Pp([xa[0], xa[1]]), za = wa.Pp([xa[2], xa[1]]), Aa = wa.Pp([xa[2], xa[3]]), Ba = ia.S.afastamento1() * 1.8;
var Ca = (xa[1] - ra[1]) * ta + Ba * 1.6, Da = (ra[2] - xa[2]) * ta + Ba * 1.6;
ha.cota(ya[0], ya[1], za[0], za[1], Ca, ia.cotaTxt(xa[2] - xa[0]), { desde: [1.0, 1.0], offs: [Ca, Ca + Ba, Ca + Ba * 2] });
ha.cota(za[0], za[1], Aa[0], Aa[1], Da, ia.cotaTxt(xa[3] - xa[1]), { desde: [1.0, 1.0], offs: [Da, Da + Ba, Da + Ba * 2] });
ia.norte(ha, la.x + ma - 12, la.y + 30, ka.norte, 7);
ia.escalaGrafica(ha, la.x + 8, wa.oy + wa.alt + 16, ta, ta * 10 >= 14 ? 10 : 20);
ha.texto(la.x + 8, wa.oy + wa.alt + 26, "LINHA TRACEJADA: PROJEÇÃO DO BEIRAL DA COBERTURA.", 2.0);
ga._sitM = wa; ga._sitDes = { wDes: ma };
}
function S(ga) {
var ha = ga.D, ia = c(), ja = ga.A, ka = d(), la = ga.idx, ma = ga.dados.terreno, na = la.terreno.contorno || (ma.divisa && ma.divisa.pts) || null, oa = [];
var pa = Math.min(176, Math.max(140, ja.w * 0.34)), qa = ja.w - pa - 8;
var ra = !na && ga.implantacaoSemDivisa ? Q(ga, ka, ja, qa) : null;
if (ra && !ra.vazio) ga.escalaSit = ra.esc;
n(ga, ja.x + 4, ja.y + 2, "SITUAÇÃO E IMPLANTAÇÃO", "ESC 1:" + ga.escalaSit); ia.escalaCota(ha, ga.escalaSit);
if (!na && !ra) {
if (!H()) ha.texto(ja.x + 10, ja.y + 30, "SEM DIVISA DO LOTE NO MODELO: modele a divisa (linha de propriedade) ou informe o contorno do lote.", 3.2, { cor: "#c00000" });
ga.avisos.push("ARQ-01: sem a divisa do lote — a folha sai sem a implantação.");
} else if (!na) {
ga.avisos.push("ARQ-01: sem a divisa do lote — a folha sai só com a implantação da edificação (sem recuos, testada e rua).");
R(ga, ha, ia, ka, ma, ja, qa, ra);
} else {
var sa = ka.bbox(na), ta = 1000 / ga.escalaSit, ua = ja.x + 4 + 26, va = ja.y + 16 + 26;
var wa = ia.mapa(sa, ua, va, ta), xa = na.map(function (Fb) { return wa.Pp(Fb); });
f(ma.subregioes).forEach(function (Fb) {
if (!U(Fb)) return;
var Gb = Fb.pts.map(function (Hb) { return wa.Pp(Hb); });
ka.hachuraLinhas(Gb, 2.2, 45).forEach(function (Hb) { ha.linha(Hb[0], Hb[1], Hb[2], Hb[3], "ARQ-HACHURA-PERM"); });
ha.poli(Gb, "ARQ-HACHURA-PERM", true);
});
ha.poli(xa, "ARQ-DIVISA", true);
var ya = l(ga, "fantasma", null);
var za = 0; ya.paredes.concat(ya.muros).forEach(function (Fb) { za = Math.max(za, h(Fb.topo, 0)); }); f(ga.dados.telhados).forEach(function (Fb) { za = Math.max(za, h(Fb.cotaCumeeira, 0)); });
var Aa = t(ga, wa, [sa[0] + 0.3, sa[1] + 0.3, sa[2] - 0.3, sa[3] - 0.3], { y: za, corte: 3, abaixo: za + 0.1, den: ga.escalaSit, semAcima: true, so: r });
if (Aa && !Aa.v.caminhos.length) Aa = null;
if (Aa) {
f(ma.subregioes).forEach(function (Fb) { if (!U(Fb)) ia.fundoPol(ha, Fb.pts.map(function (Gb) { return wa.Pp(Gb); }), "#fff"); });
ya.lajes.concat(ya.paredes, ya.muros, ya.pilares).forEach(function (Fb) { if (f(Fb.pts).length > 2) ia.fundoPol(ha, Fb.pts.map(function (Gb) { return wa.Pp(Gb); }), h(Fb.topo, 0) > 2.5 ? "#e6e8ea" : "#fff"); });
y(ga, 2.5).forEach(function (Fb) { ia.fundoPol(ha, Fb.map(function (Gb) { return wa.Pp(Gb); }), "#e6e8ea"); });
Aa.desenhar(ha, { deCima: true });
}
(Aa ? function (Fb) { ia.calado(ha, Fb); } : function (Fb) { Fb(); })(function () { ya.paredes.forEach(function (Fb) { ha.poli(Fb.pts.map(function (Gb) { return wa.Pp(Gb); }), "ARQ-OCULTA", true); }); });
f(ga.dados.telhados).forEach(function (Fb) { var Gb = F(ha, wa, Fb, {}); G(ha, wa, Gb.aguas); });
(Aa ? function (Fb) { ia.calado(ha, Fb); } : function (Fb) { Fb(); })(function () { ya.muros.forEach(function (Fb) { ha.poli(Fb.pts.map(function (Gb) { return wa.Pp(Gb); }), "ARQ-MURO", true); }); });
f(ma.componentes).forEach(function (Fb) { var Gb = wa.P(Fb.x, Fb.z), Hb = Math.max(1.4, Math.min(5, Fb.altura * 0.25 * ta)); ha.circ(Gb[0], Gb[1], Hb, "ARQ-HACHURA-PERM"); ha.ponto(Gb[0], Gb[1], 0.35, "#3c7a2a"); });
var Ba = na.length;
for (var Ca = 0; Ca < Ba; Ca++) {
var Da = na[Ca], Ea = na[(Ca + 1) % Ba], Fa = wa.Pp(Da), Ga = wa.Pp(Ea), Ha = i(Ea[0] - Da[0], Ea[1] - Da[1]), Ia = (Ga[0] - Fa[0]) / (i(Ga[0] - Fa[0], Ga[1] - Fa[1]) || 1), Ja = (Ga[1] - Fa[1]) / (i(Ga[0] - Fa[0], Ga[1] - Fa[1]) || 1);
var Ka = [(Fa[0] + Ga[0]) / 2 + Ja * 0.5, (Fa[1] + Ga[1]) / 2 - Ia * 0.5], La = ka.pontoEmPol([(Fa[0] + Ga[0]) / 2 + Ja * 0.5, (Fa[1] + Ga[1]) / 2 - Ia * 0.5], xa);
var Ma = (La ? -1 : 1) * ia.S.afastamento1() * 1.8, Na = [Ma * 1.5, Ma * 2, -Ma * 0.6, -Ma * 1.1];
ha.cota(Fa[0], Fa[1], Ga[0], Ga[1], Ma, ia.cotaTxt(Ha), { desde: [1.0, 1.0], offs: Na });
void Ka;
}
var Oa = []; ya.paredes.concat(ya.pilares).forEach(function (Fb) { Oa.push(Fb.pts); }); f(ya.lajes).forEach(function (Fb) { Oa.push(Fb.pts); });
(la.recuos || []).forEach(function (Fb) {
if (Fb.recuo == null) return;
var Gb = null, Hb = Infinity;
Oa.forEach(function (Qb) { Qb.forEach(function (Rb) { var Sb = ka.distPontoSeg(Rb, Fb.de, Fb.para); if (Sb < Hb) { Hb = Sb; Gb = Rb; } }); });
if (!Gb) return;
var Ib = Fb.para[0] - Fb.de[0], Jb = Fb.para[1] - Fb.de[1], Kb = i(Ib, Jb) || 1, Lb = ((Gb[0] - Fb.de[0]) * Ib + (Gb[1] - Fb.de[1]) * Jb) / (Kb * Kb), Mb = [Fb.de[0] + Ib * Lb, Fb.de[1] + Jb * Lb];
var Nb = wa.Pp(Gb), Ob = wa.Pp(Mb), Pb = i(Ob[0] - Nb[0], Ob[1] - Nb[1]);
if (Pb < 9) { oa.push("recuo " + Fb.nome); return; }
T(ha, Nb, Ob, ia.cotaTxt(Fb.recuo));
Fb._p = [Nb, Ob];
});
var Pa = la.ladoFrente; if (Pa != null && Pa >= 0) {
var Qa = wa.Pp(na[Pa]), Ra = wa.Pp(na[(Pa + 1) % Ba]), Sa = Ra[0] - Qa[0], Ta = Ra[1] - Qa[1], Ua = i(Sa, Ta) || 1, Va = Ta / Ua, Wa = -Sa / Ua;
var Xa = wa.Pp(ka.centroide(na)), Ya = ((Qa[0] + Ra[0]) / 2 + Va - Xa[0]) * Va + ((Qa[1] + Ra[1]) / 2 + Wa - Xa[1]) * Wa > 0 ? 1 : -1;
Va *= Ya; Wa *= Ya;
var Za = h(ga.op.passeio, 2.0), _a = h(ga.op.ruaMeia, 3.5), $a = Za * ta, ab = _a * ta;
var bb = [Qa[0] + Va * $a, Qa[1] + Wa * $a], cb = [Ra[0] + Va * $a, Ra[1] + Wa * $a], db = [Qa[0] + Va * ($a + ab), Qa[1] + Wa * ($a + ab)], eb = [Ra[0] + Va * ($a + ab), Ra[1] + Wa * ($a + ab)];
var fb = (Sa / Ua) * 16, gb = (Ta / Ua) * 16, hb = Sa / Ua, ib = Ta / Ua;
ha.linha(bb[0] - fb, bb[1] - gb, cb[0] + fb, cb[1] + gb, "ARQ-CONTEXTO"); ha.linha(db[0] - fb, db[1] - gb, eb[0] + fb, eb[1] + gb, "ARQ-EIXO");
var jb = [bb[0] + Va * 0.15 * ta, bb[1] + Wa * 0.15 * ta], kb = [cb[0] + Va * 0.15 * ta, cb[1] + Wa * 0.15 * ta];
ha.linha(jb[0] - fb, jb[1] - gb, kb[0] + fb, kb[1] + gb, "ARQ-CONTEXTO");
var lb = Math.atan2(Ta, Sa) * 180 / Math.PI; if (lb > 90) lb -= 180; if (lb < -90) lb += 180;
var mb = Math.abs(Ta) < Math.abs(Sa), nb = Math.min(Qa[0], Ra[0]) + Math.min(20, Math.max(10.5, Math.abs(Sa) * 0.2));
[[$a * 0.5, "PASSEIO " + ia.br(Za, 2) + " m"], [$a + 0.15 * ta + 2.4, "MEIO-FIO"], [$a + ab + 2.4, "EIXO DA RUA"]].forEach(function (Fb, Gb) {
var Hb = mb ? [nb, Qa[1] + Wa * Fb[0]] : [(Qa[0] + Ra[0]) / 2 + Va * Fb[0] - hb * 26, (Qa[1] + Ra[1]) / 2 + Wa * Fb[0] - ib * 26];
ha.texto(Hb[0], Hb[1] + (Gb === 0 ? 0.7 : 0.4), Fb[1], Gb === 0 ? 2.2 : 2.0, { al: "C", rot: mb ? 0 : lb, meio: true });
});
var ob = ga.op.situacao && ga.op.situacao.rampa;
if (ob && Math.abs(Ta) < Math.abs(Sa) && ob.x1 > ob.x0) {
var pb = na[Pa][1], qb = wa.P(ob.x0, pb), rb = wa.P(ob.x1, pb), sb = Math.sign(rb[0] - qb[0]) || 1, tb = 0.5 * ta;
var ub = [qb[0], qb[1]], vb = [rb[0], rb[1]], wb = [rb[0] + sb * tb, rb[1] + Wa * $a], xb = [qb[0] - sb * tb, qb[1] + Wa * $a];
ia.fundoPol(ha, [ub, vb, wb, xb], "#fff"); ha.poli([ub, vb, wb, xb], "ARQ-CONTEXTO", true);
ka.hachuraLinhas([ub, vb, wb, xb], 1.8, 60).forEach(function (Fb) { ha.linha(Fb[0], Fb[1], Fb[2], Fb[3], "ARQ-HACHURA"); });
var yb = "RAMPA DO REBAIXO DO MEIO-FIO (ACESSO" + (ob.nome ? " " + ob.nome : "") + ")", zb = ia.largTexto(yb, 2.0), Ab = (qb[0] + rb[0]) / 2, Bb = qb[1] + Wa * ($a + 0.15 * ta + 4.6);
ha.texto(Ab, Bb, yb, 2.0, { al: "C", meio: true });
void zb;
}
var Cb = g(ga.op.rua).trim(), Db = [(bb[0] + eb[0]) / 2 - (Sa / Ua) * 0, (bb[1] + eb[1]) / 2];
var Eb = Math.atan2(Ta, Sa) * 180 / Math.PI; if (Eb > 90) Eb -= 180; if (Eb < -90) Eb += 180;
ha.texto(Db[0] - (Cb ? 0 : 0), Db[1] + 0.4, Cb ? "RUA " + Cb.replace(/^rua\s+/i, "").toUpperCase() : (H() ? "RUA" : "RUA [INFORME O NOME DA RUA]"), 3.2, { al: "C", rot: Eb, cor: Cb || H() ? null : "#c00000", meio: true });
if (!Cb && H()) ga.avisos.push("ARQ-01: informe o nome da rua para ele sair na situação.");
}
ia.norte(ha, Aa ? Math.min(ja.x + qa - 12, wa.ox + wa.larg + 30) : ja.x + qa - 12, ja.y + 30, ma.norte, 7);
ia.escalaGrafica(ha, ja.x + 8, wa.oy + wa.alt + (h(ga.op.passeio, 2.0) + h(ga.op.ruaMeia, 3.5)) * ta + 14, ta, ta * 10 >= 14 ? 10 : 20);
ga._sitM = wa; ga._sitDes = { wDes: qa };
}
return { escala: "1:" + ga.escalaSit, semLugar: oa };
}
function T(ga, ha, ia, ja) {
var ka = c(), la = ka.S, ma = i(ia[0] - ha[0], ia[1] - ha[1]), na = (ia[0] - ha[0]) / ma, oa = (ia[1] - ha[1]) / ma, pa = la.alturaCota(ga.escCota);
ga.linha(ha[0], ha[1], ia[0], ia[1], "MET-COTA"); ga.tique(ha[0], ha[1], na, oa); ga.tique(ia[0], ia[1], na, oa);
var qa = Math.abs(oa) < 0.2, ra = [0.5, 0.35, 0.65, 0.25, 0.75, 0.15, 0.85, -0.5, 1.5], sa = false, ta = [pa, Math.max(la.TEXTOS.cota.minimo, pa * 0.8), la.TEXTOS.cota.minimo], ua = la.COTA.texto_acima_da_linha_mm, va = la.COTA.texto_ao_lado_vertical_mm;
for (var wa = 0; wa < ta.length && !sa; wa++) {
var xa = ta[wa], ya = ka.largTexto(ja, xa);
for (var za = 0; za < ra.length && !sa; za++) {
var Aa = ha[0] + (ia[0] - ha[0]) * ra[za], Ba = ha[1] + (ia[1] - ha[1]) * ra[za];
[1, -1].forEach(function (Ea) {
if (sa) return;
var Fa = qa ? [Aa - ya / 2, Ba + (Ea > 0 ? -ua - xa * 0.76 : 0.6), Aa + ya / 2, Ba + (Ea > 0 ? -0.6 : ua + xa * 0.76 + 0.5)] : [Aa + (Ea > 0 ? -va - xa * 0.76 : 0.6), Ba - ya / 2, Aa + (Ea > 0 ? -0.6 : va + xa * 0.76 + 0.5), Ba + ya / 2];
if (!ga.livre(Fa, 0.25)) return;
if (qa) ga.texto(Aa, Ba + (Ea > 0 ? -ua : ua + xa * 0.76), ja, xa, { al: "C" });
else ga.texto(Aa + (Ea > 0 ? -va : va + xa * 0.76), Ba, ja, xa, { al: "C", rot: -90 });
sa = true;
});
}
}
if (!sa) { var Ca = (ha[0] + ia[0]) / 2, Da = (ha[1] + ia[1]) / 2; ga.texto(Ca, Da - ua, ja, ta[2], { al: "C", rot: qa ? 0 : -90 }); }
}
function U(ga) { return /(grama|gramado|jardim|canteiro|terra|solo|vegeta|seixo)/i.test(g(ga.material)) || /(grama|jardim|canteiro)/i.test(g(ga.nome)); }
var V = { madeira: "#c8a070", ceramica: "#e6dfd0", grama: "#9ccc7a", agua: "#6ec3ea", pedra: "#cfcfcf", padrao: "#efe9de", azulejo: "#d9e6ee", deck: "#b98a5a" };
var W = { madeira: "#dcc09a", ceramica: "#efeae0", grama: "#c3d9ae", agua: "#b5dcec", pedra: "#dcdcda", padrao: "#f3efe6", azulejo: "#e4edf2", deck: "#cfae86" };
function X(ga) { var ha = Z(ga), ia; if (H()) for (ia in V) if (V[ia] === ha) return W[ia]; return ha; }
var Y = { "#5a5d61": "#a9adb2", "#8a8a8a": "#c9cccf", "#9a9a9a": "#d0d3d6", "#a9825a": "#c9a67d", "#c4c9ce": "#e1e4e7", "#8e9aa8": "#c3cbd4", "#b9a58c": "#d8cab6", "#efe3c8": "#f3ead6" };
function Z(ga) {
ga = g(ga);
if (/deck/i.test(ga)) return V.deck;
if (/madeira|laminado|assoalho|tauari|ip[êe]|parquet/i.test(ga)) return V.madeira;
if (/grama|gramado|jardim|canteiro|vegeta|terra/i.test(ga)) return V.grama;
if (/piscina|[áa]gua|espelho/i.test(ga)) return V.agua;
if (/concreto|cimento|queimado|pedra|cal[çc]ada|granito|ard[óo]sia/i.test(ga)) return V.pedra;
if (/porcelanato|cer[âa]mica|piso|retificado/i.test(ga)) return V.ceramica;
return V.padrao;
}
function _(ga, ha) { var ia = $(ga, ha); return H() ? (ia === V.agua ? W.agua : Y[ia] || ia) : ia; }
function $(ga, ha) {
var ia = g(ha && ha.material) + " " + g(ga.nome) + " " + g(ga.famId) + " " + f(ga.mats).join(" ");
if (/piscina/i.test(g(ga.famId) + " " + g(ga.nome))) return V.agua;
if (/guarda-sol|guarda_sol|guardasol/i.test(g(ga.famId) + " " + g(ga.nome))) return "#efe3c8";
if (/laca grafite/i.test(ia)) return "#5a5d61";
if (/laca branca|mdf branco|acr[ií]lico/i.test(ia) && !/madeira/i.test(ia)) return "#f1f1ee";
if (/vidro/i.test(ia)) return "#cfe8f3";
if (/granito|pedra|m[áa]rmore|bancada/i.test(ia)) return ga.categoria === "mobiliario" && /bancada/i.test(ia) ? "#8a8a8a" : "#9a9a9a";
if (/madeira|marcenaria|mdf|carvalho|nogueira/i.test(ia)) return "#a9825a";
if (/inox|metal|cromado|alum[ií]nio/i.test(ia)) return "#c4c9ce";
if (/lou[çc]a|branco|bacia|lavat/i.test(ia) || ga.categoria === "loucas") return "#fafafa";
if (/sof[áa]|estofado|tecido/i.test(ia)) return "#8e9aa8";
return "#b9a58c";
}
function aa(ga, ha, ia, ja, ka) {
var la = /(\d+)\s*[x×]\s*(\d+)/i.exec(ja), ma = la ? +la[1] / 100 : 0.6, na = la ? +la[2] / 100 : 0.6;
function oa(pa, qa, ra) { if (!(pa > 1.2)) return; ha.hachuraLinhas(ia, pa, qa).forEach(function (sa) { ga.linha(sa[0], sa[1], sa[2], sa[3], ra); }); }
if (/deck/i.test(ja)) { oa(0.1 * ka, 0, "ARQ-HUM-MADEIRA"); return; }
if (/madeira|laminado|assoalho|parquet|tauari|ip[êe]/i.test(ja)) { oa(0.16 * ka, 0, "ARQ-HUM-MADEIRA"); return; }
if (/piscina|[áa]gua|espelho/i.test(ja)) { oa(0.5 * ka, 35, "ARQ-HUM-AGUA"); return; }
if (/grama|gramado|jardim|canteiro|vegeta|terra|concreto|cimento|pedra/i.test(ja)) return;
if (/porcelanato|cer[âa]mica|piso|retificado/i.test(ja)) { oa(ma * ka, 0, "ARQ-HUM-PISO"); oa(na * ka, 90, "ARQ-HUM-PISO"); }
}
function ba(ga) {
var ha = d(), ia = ga.plano.caixa, ja = 3, ka = [ia[0] - ja, ia[1] - ja, ia[2] + ja, ia[3] + ja], la = ga.dados.terreno && ga.dados.terreno.divisa ? ha.bbox(ga.dados.terreno.divisa.pts) : null;
if (la) ka = [Math.max(ka[0], la[0]), Math.max(ka[1], la[1]), Math.min(ka[2], la[2]), Math.min(ka[3], la[3])];
var ma = ga.A, na = [50, 75, 100, 125, 150, 200, 250];
for (var oa = 0; oa < na.length; oa++) { var pa = 1000 / na[oa]; if ((ka[2] - ka[0]) * pa + 16 <= ma.w && (ka[3] - ka[1]) * pa + 40 <= ma.h) return { k: pa, escala: na[oa], caixa: ka }; }
return { k: 1000 / 250, escala: 250, caixa: ka };
}
function ca(ga) {
var ha = ga.D, ia = c(), ja = ga.A, ka = d(), la = ga.dados.terreno, ma = ba(ga);
var na = ia.mapa(ma.caixa, ja.x + 4 + 6, ja.y + 16 + 6, ma.k), oa = v(ga, l(ga, "humanizada", k(ga)), k(ga));
var pa = n(ga, ja.x + 4, ja.y + 2, o(ga, "PLANTA HUMANIZADA"), "ESC 1:" + ma.escala), qa = k(ga);
var ra = ga.vista && ga.vista.visual ? t(ga, na, ma.caixa, { y: A(ga, qa), den: ma.escala, semAcima: true, abaixo: qa > 0 ? 0.35 : null, semEmenda: oa.ambientes, filtro: w, ocultar: u(ga, qa) }) : null;
if (ra && ra.v.visual) {
ra.desenhar(ha);
ia.calado(ha, function () { ia.paredesPlanta(ha, na, oa.paredes, "layout", oa.vaos); });
return da(ga, ha, ia, ja, na, ma, oa);
}
var sa = t(ga, na, ma.caixa, { y: A(ga, qa), den: ma.escala, semAcima: true, so: /Doors|Windows|Curtain|Mullion|Panels|Stairs|Railing|Plumbing|Furniture|Casework|Appliance|SpecialityEquipment/i, filtro: w, ocultar: u(ga, qa) });
var ta = sa ? ["#a5c78a", "#6f9455", "#c9d8b8", "#b9d6a1"] : ["#6aa84f", "#3f7a2c", "#b7c9a3", "#86bf67"];
if (la.divisa) {
var ua = ka.bbox(la.divisa.pts);
void ua;
}
var va = na.alt > 0 ? [[na.ox - 12, na.oy - 12], [na.ox + na.larg + 12, na.oy - 12], [na.ox + na.larg + 12, na.oy + na.alt + 12], [na.ox - 12, na.oy + na.alt + 12]] : null;
if (va && sa) { var wa = Math.min(na.oy, Math.max(na.oy - 12, ja.y + 2 + h(pa, 0) + 2)); va[0][1] = wa; va[1][1] = wa; }
if (va) ia.fundoPol(ha, va, sa ? "#f1f5ea" : "#e9f2dc", "ARQ-HUM");
f(la.subregioes).forEach(function (Aa) {
var Ba = Aa.pts.map(function (Ia) { return na.Pp(Ia); });
var Ca = Ba.map(function (Ia) { return Ia[0]; }), Da = Ba.map(function (Ia) { return Ia[1]; });
if (Math.max.apply(null, Ca) < va[0][0] || Math.min.apply(null, Ca) > va[1][0] || Math.max.apply(null, Da) < va[0][1] || Math.min.apply(null, Da) > va[2][1]) return;
var Ea = Math.max(va[0][0], Math.min.apply(null, Ca)), Fa = Math.min(va[1][0], Math.max.apply(null, Ca)), Ga = Math.max(va[0][1], Math.min.apply(null, Da)), Ha = Math.min(va[2][1], Math.max.apply(null, Da));
ia.fundoPol(ha, [[Ea, Ga], [Fa, Ga], [Fa, Ha], [Ea, Ha]], X(Aa.material + " " + Aa.nome), "ARQ-HUM");
aa(ha, ka, [[Ea, Ga], [Fa, Ga], [Fa, Ha], [Ea, Ha]], Aa.material + " " + Aa.nome, ma.k);
});
oa.ambientes.forEach(function (Aa) { var Ba = Aa.pts.map(function (Da) { return na.Pp(Da); }), Ca = Aa.piso + " " + Aa.nome; ia.fundoPol(ha, Ba, X(Ca), "ARQ-HUM"); aa(ha, ka, Ba, Ca, ma.k); });
oa.lajes.forEach(function (Aa) {
if (oa.ambientes.some(function (Ba) { return ka.pontoEmPol([Ba.cx, Ba.cz], Aa.pts); })) return;
ia.fundoPol(ha, Aa.pts.map(function (Ba) { return na.Pp(Ba); }), "#e4dcc9", "ARQ-HUM");
});
if (sa) oa.paredes.forEach(function (Aa) { ia.fundoPol(ha, Aa.pts.map(function (Ba) { return na.Pp(Ba); }), V.ceramica, "ARQ-HUM"); });
(ia.cortarParedesNosVaos ? ia.cortarParedesNosVaos(ia.emendarParedes ? ia.emendarParedes(oa.paredes) : oa.paredes, f(oa.vaos).map(function (Aa) { var Ba = {}; Object.keys(Aa).forEach(function (Ca) { Ba[Ca] = Aa[Ca]; }); Ba.largura = (+Aa.largura || 0) + 2 * (1.0 / ma.k) + 0.004; return Ba; })) : oa.paredes).forEach(function (Aa) { ia.fundoPol(ha, Aa.pts.map(function (Ba) { var Ca = na.Pp(Ba); return [Ca[0] + 1.0, Ca[1] + 1.0]; }), "#a8a8a8", "ARQ-HUM"); });
var xa = sa ? oa.vaos.filter(function (Aa) { return !(h(Aa.peitoril, 0) >= 1.2); }) : oa.vaos;
ia.paredesPlanta(ha, na, oa.paredes, "humanizada", xa);
ia.pilaresPlanta(ha, na, oa.pilares, "humanizada");
if (sa) ia.calado(ha, function () { ia.vaosPlanta(ha, na, oa.vaos, m(oa.paredes), "humanizada"); });
else ia.vaosPlanta(ha, na, oa.vaos, m(oa.paredes), "humanizada");
var ya = oa.moveis.filter(function (Aa) { return !Aa.simbolo; }), za = oa.moveis.filter(function (Aa) { return !!Aa.simbolo; });
ya.forEach(function (Aa) {
if (sa && /mesa-(jantar|gourmet|bistro|reuniao)|guarda-sol|conjunto/i.test(g(Aa.famId))) return;
var Ba = Aa.pts.map(function (Ca) { return na.Pp(Ca); });
ia.fundoPol(ha, Ba.map(function (Ca) { return [Ca[0] + 0.7, Ca[1] + 0.7]; }), "#b9b9b9", "ARQ-HUM");
if (!f(Aa.solidos).some(function (Ca) { return Ca.forma === "caixa" || Ca.forma === "cilindro"; })) ia.fundoPol(ha, Ba, _(Aa, null), "ARQ-HUM");
});
ia.moveisPlanta(ha, na, ya, { cheio: _ });
za.forEach(function (Aa) {
var Ba = Math.cos(Aa.rotY), Ca = Math.sin(Aa.rotY), Da = Aa.simbolo || {};
function Ea(Ja, Ka) { return na.P(Aa.x + Ja * Ba + Ka * Ca, Aa.z - Ja * Ca + Ka * Ba); }
if (Da.faixa) {
var Fa = Da.faixa, Ga = (Fa.larg || 1) / 2, Ha = (Fa.prof || 1) / 2, Ia = [Ea(Fa.x - Ga, Fa.z - Ha), Ea(Fa.x + Ga, Fa.z - Ha), Ea(Fa.x + Ga, Fa.z + Ha), Ea(Fa.x - Ga, Fa.z + Ha)];
ia.fundoPol(ha, Ia, /seixo|pedra/i.test(g(Aa.famId)) ? "#d8d4c8" : "#86b863", "ARQ-HUM");
}
f(Da.copa).forEach(function (Ja) {
var Ka = Ea(Ja.x, Ja.z), La = Math.max(0.8, Ja.r * ma.k);
ha.add('<circle cx="' + ia.n(Ka[0] + 0.9) + '" cy="' + ia.n(Ka[1] + 0.9) + '" r="' + ia.n(La) + '" fill="' + ta[2] + '" stroke="none" data-cam="ARQ-HUM"/>');
ha.add('<circle cx="' + ia.n(Ka[0]) + '" cy="' + ia.n(Ka[1]) + '" r="' + ia.n(La) + '" fill="' + ta[0] + '" stroke="' + ta[1] + '" stroke-width="0.18" data-cam="ARQ-HUM"/>');
});
f(Da.tronco).forEach(function (Ja) { var Ka = Ea(Ja.x, Ja.z); ha.add('<circle cx="' + ia.n(Ka[0]) + '" cy="' + ia.n(Ka[1]) + '" r="' + ia.n(Math.max(0.4, Ja.r * ma.k)) + '" fill="#7a5a3a" stroke="none" data-cam="ARQ-HUM"/>'); });
});
f(la.componentes).forEach(function (Aa) {
var Ba = na.P(Aa.x, Aa.z), Ca = Math.max(1.6, Math.min(8, Math.max(Aa.altura, 1) * 0.28 * ma.k));
if (Ba[0] < va[0][0] || Ba[0] > va[1][0] || Ba[1] < va[0][1] || Ba[1] > va[2][1]) return;
ha.add('<circle cx="' + ia.n(Ba[0] + 0.9) + '" cy="' + ia.n(Ba[1] + 0.9) + '" r="' + ia.n(Ca) + '" fill="' + ta[2] + '" stroke="none" data-cam="ARQ-HUM"/>');
ha.add('<circle cx="' + ia.n(Ba[0]) + '" cy="' + ia.n(Ba[1]) + '" r="' + ia.n(Ca) + '" fill="' + ta[0] + '" stroke="' + ta[1] + '" stroke-width="0.18" data-cam="ARQ-HUM"/>');
ha.add('<circle cx="' + ia.n(Ba[0] - Ca * 0.25) + '" cy="' + ia.n(Ba[1] - Ca * 0.25) + '" r="' + ia.n(Ca * 0.55) + '" fill="' + ta[3] + '" stroke="none" data-cam="ARQ-HUM"/>');
ha.ponto(Ba[0], Ba[1], 0.35, "#5b3a1e");
});
if (sa) sa.desenhar(ha, { humanizada: true });
return da(ga, ha, ia, ja, na, ma, oa);
}
function da(ga, ha, ia, ja, ka, la, ma) {
var na = ia.rotulosAmbientes(ha, ka, ma.ambientes, { completo: false });
if (na.length) ga.avisos.push("Humanizada: sem lugar livre para o nome de " + na.join(", ") + ".");
var oa = ka.oy + ka.alt + 14;
ia.norte(ha, ja.x + 20, oa + 2, ga.dados.terreno.norte, 7);
ia.escalaGrafica(ha, ja.x + 50, oa + 4, la.k, la.k * 5 >= 12 ? 5 : 10);
return { escala: "1:" + la.escala, M: ka };
}
function ea(ga, ha, ia) { return ga && ga.K && ga.K.norteAposEscala ? ha.x + Math.max(82, 18 + ia.k * (ia.k * 5 >= 12 ? 5 : 10)) : ha.x + 82; }
var fa = { pavDoForro: K, xNorte: ea, planta: C, situacao: S, cobertura: J, forro: L, paginacao: N, humanizada: ca, desenharTelhado: F, setasCaimento: G,
listas: l, corPiso: X, PALETA: V, FASES_MODO: j, porId: m };
a.ArqPlantas = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
