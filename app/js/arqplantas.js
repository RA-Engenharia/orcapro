/*RA:ca79e47de75b850b8d8cf27d60d41b48:520406b2cb63146de6b6be25c235d7cc*/
(function (a) {
"use strict";
function b(ja, ka) {
if (a[ja]) return a[ja];
if (typeof require === "function") { try { return require(ka); } catch (la) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqGeo", "./arqgeo.js"); }
function e() { return b("AcoPranchas", "./acopranchas.js"); }
function f(ja) { return Array.isArray(ja) ? ja : []; }
function g(ja) { return ja == null ? "" : String(ja); }
function h(ja, ka) { var la = Number(ja); return ja != null && ja !== "" && isFinite(la) ? la : ka; }
function i(ja, ka) { return Math.sqrt(ja * ja + ka * ka); }
var j = { existente: { existente: 1, demolido: 1 }, demolir: { existente: 1, demolido: 1, novo: 1 }, layout: { existente: 1, novo: 1 }, fantasma: { existente: 1, novo: 1 }, humanizada: { existente: 1, novo: 1 } };
function k(ja) { return ja && ja.def && ja.def.pav != null ? ja.def.pav : 0; }
function l(ja, ka, la) {
var ma = ja.dados, na = j[ka] || j.layout;
function oa(qa) { return na[qa.status] && (la == null || qa.pav === la); }
var pa = ka === "existente" ? ja.antes : ja.depois;
return {
paredes: f(ma.paredes).filter(function (qa) { return oa(qa) && !qa.muro; }), pilares: f(ma.pilares).filter(oa),
vaos: f(ma.vaos).filter(oa), moveis: f(ma.moveis).filter(oa), lajes: f(ma.lajes).filter(oa), luminarias: f(ma.luminarias).filter(oa),
ambientes: f((pa || ma).ambientes).filter(function (qa) { return la == null || qa.pav === la; }), muros: ja.plano && ja.plano.semMuros && !(ja.def && ja.def.tipo === "situacao") ? [] : f(ma.paredes).filter(function (qa) { return oa(qa) && qa.muro; })
};
}
function m(ja) { var ka = {}; ja.forEach(function (la) { ka[la.id] = la; }); return ka; }
function n(ja, ka, la, ma, na) { return typeof ja.tituloAbaixo === "function" ? 0 : c().titulo(ja.D, ka, la, ma, na, 1); }
function o(ja, ka) { return ja.vista && ja.def && ja.def.titulo && ja.def.pav != null ? ja.def.titulo : ka; }
var p = /Walls|Columns|Doors|Windows|Curtain|Mullion|Panels|Stairs|Railing|Framing/i, q = /Walls|Columns|Doors|Windows|Curtain|Mullion|Panels|Stairs|Railing|Framing|Plumbing/i;
var r = /^(?!.*(Casework|Plumbing|Lighting|Electrical|Mechanical|Doors|Windows|Curtain|Mullion|Panels)).+/i;
function s() { return b("ArqVista", "./arqvista.js"); }
function t(ja) { return !(ja && ja.cfg && ja.cfg.jogo === "legal"); }
function u(ja, ka, la, ma) {
var na = ja && ja.vista ? s() : null; if (!na) return null;
var oa = null; try { oa = ja.vista.planta(ma); } catch (pa) { oa = null; }
if (!oa) return null;
if (ma.semEmenda) oa = y(oa, ma.semEmenda);
oa = na.recortar(oa, [la[0] - 0.3, la[1] - 0.3, la[2] + 0.3, la[3] + 0.3]);
if (ma.filtro) oa = na.filtrar(oa, ma.filtro);
return { v: na.semProjecaoColada(oa), desenhar: function (pa, qa) { return na.desenhar(pa, this.v, function (ra, sa) { return ka.P(ra, sa); }, ka.k, qa); } };
}
function v(ja, ka) {
if (!(B(ja, ka) > B(ja, 0) + 1)) return null;
var la = {}, ma = 0; f(ja.dados.moveis).forEach(function (na) { if (h(na.pav, 0) < ka) { la[na.id] = 1; ma++; } });
return ma ? la : null;
}
function w(ja, ka, la) {
if (!ja.vista || la == null) return ka;
var ma = B(ja, la) + 2.2; ka.paredes = ka.paredes.filter(function (na) { return !(h(na.base, 0) > ma); }); ka.moveis = ka.moveis.filter(function (na) { return !(h(na.y, 0) > ma); });
return ka;
}
function x(ja, ka) { return ka.corte || ka.cam === "ARQ-PROJECAO" || !/Framing/i.test(ka.cat); }
function y(ja, ka) {
var la = d(), ma = [], na = [], oa = 0.012, pa = f(ka).map(function (ra) { return f(ra.pts); }).filter(function (ra) { return ra.length > 2; });
if (!pa.length) return ja;
ja.caminhos.forEach(function (ra) { if (ra.corte || !/Framing/i.test(ra.cat)) return; ra.partes.forEach(function (sa) { for (var ta = 0; ta + 1 < sa.p.length; ta++) { var ua = sa.p[ta], va = sa.p[ta + 1]; if (Math.abs(ua[1] - va[1]) < oa) ma.push([ua[1], Math.min(ua[0], va[0]), Math.max(ua[0], va[0])]); else if (Math.abs(ua[0] - va[0]) < oa) na.push([ua[0], Math.min(ua[1], va[1]), Math.max(ua[1], va[1])]); } }); });
if (!ma.length && !na.length) return ja;
function qa(ra, sa) {
var ta = Math.abs(ra[1] - sa[1]) < oa, ua = Math.abs(ra[0] - sa[0]) < oa; if (ta === ua) return false;
var va = ta ? ma : na, wa = ta ? ra[1] : ra[0], xa = ta ? 0 : 1;
return [0.5, 0.2, 0.8].some(function (ya) {
var za = ra[xa] + (sa[xa] - ra[xa]) * ya;
if (!va.some(function (Ca) { return Math.abs(Ca[0] - wa) < oa && za > Ca[1] - oa && za < Ca[2] + oa; })) return false;
var Aa = ta ? [za, wa - 0.2] : [wa - 0.2, za], Ba = ta ? [za, wa + 0.2] : [wa + 0.2, za];
return pa.some(function (Ca) { return la.pontoEmPol(Aa, Ca) && la.pontoEmPol(Ba, Ca); });
});
}
return { visual: ja.visual, fundo: ja.fundo, janela: ja.janela, textos: ja.textos, caixa: ja.caixa, descartados: ja.descartados, caminhos: ja.caminhos.map(function (ra) {
if (ra.corte || ra.fill || !/Floors|GenericModel/i.test(ra.cat)) return ra;
var sa = []; ra.partes.forEach(function (ua) {
if (ua.f) { var va = ua.p.some(function (za, Aa) { return qa(za, ua.p[(Aa + 1) % ua.p.length]); }); if (!va) { sa.push(ua); return; } }
var wa = ua.f ? ua.p.concat([ua.p[0]]) : ua.p, xa = [wa[0]];
for (var ya = 0; ya + 1 < wa.length; ya++) { if (qa(wa[ya], wa[ya + 1])) { if (xa.length > 1) sa.push({ p: xa, f: false }); xa = [wa[ya + 1]]; } else xa.push(wa[ya + 1]); }
if (xa.length > 1) sa.push({ p: xa, f: false });
});
var ta = {}; Object.keys(ra).forEach(function (ua) { ta[ua] = ra[ua]; }); ta.partes = sa; return ta;
}).filter(function (ra) { return ra.partes.length; }) };
}
function z(ja, ka) {
var la = ja.estadoDepois && ja.estadoDepois.volumes, ma = []; la = Array.isArray(la) ? la : Object.keys(la || {}).map(function (na) { return la[na]; });
la.forEach(function (na) {
var oa = na && na.receita, pa = oa && oa.plano; if (!oa || oa.forma !== "extrusao" || !pa || !pa.o || !pa.u || !pa.v || f(oa.contorno).length < 3 || f(oa.furos).length) return;
if (Math.abs(pa.u[1]) > 0.01 || Math.abs(pa.v[1]) > 0.01 || pa.o[1] + h(oa.altura, 0) < ka) return;
ma.push(oa.contorno.map(function (qa) { return [pa.o[0] + pa.u[0] * qa[0] + pa.v[0] * qa[1], pa.o[2] + pa.u[2] * qa[0] + pa.v[2] * qa[1]]; }));
});
return ma;
}
function A(ja, ka) { return f((ja.depois || ja.dados).ambientes).filter(function (la) { return la.pav === (ka || 0) && la.status !== "demolido"; }); }
function B(ja, ka) { var la = f(ja.dados.pavimentos)[ka || 0]; return la ? h(la.cota, 0) : 0; }
function C(ja, ka, la, ma, na) {
var oa = b("EscadaPlanta", "./escadaplanta.js"), pa = oa && ja.estadoDepois ? oa.doPavimento(ja.estadoDepois, B(ja, ma)) : null, qa = 0, ra = b("ArqPranchas", "./arqpranchas.js"), sa = ra && ra._int ? ra._int.caixaPlano(ja.dados, true) : la.caixa;
function ta(ua) { var va = h((f(ua.escada.lances)[0] || ua.escada.par || {}).largura, 0) / 2 - 0.1; return !sa || oa.eixo(ua).every(function (wa) { return wa[0] - va > sa[0] && wa[0] + va < sa[2] && wa[1] - va > sa[1] && wa[1] + va < sa[3]; }); }
if (pa) pa.sobe.concat(pa.desce).forEach(function (ua) { if (ua.fase === "demolido" || !ta(ua)) return; if (oa.escada(ka, la, ua, { cota: B(ja, ma), corte: 1.2, numerosTodos: true, numeroEm: 0.55, cam: na && na.cam, camOculta: na && na.cam })) qa++; });
return qa;
}
function D(ja, ka, la, ma, na) {
var oa = b("VazioPav", "./vaziopav.js"), pa = ja.estadoDepois, qa = B(ja, ma), ra = oa && pa ? f(pa.ambientes).filter(function (ua) { return ua && ua.nivelId != null && ua.calc && Math.abs(h(ua.calc.base, 1e9) - qa) < 0.6; })[0] : null, sa = 2.2, ta = 0;
if (!ra) return 0;
oa.achar(pa, { id: ra.nivelId, y: qa }, f(ja.dados.pavimentos).map(function (ua) { return { y: h(ua.cota, 0) }; })).forEach(function (ua) {
var va = Math.abs(la.P(1, 0)[0] - la.P(0, 0)[0]) || 1, wa = oa.tracado(ua, (sa * 1.6 + 1) / va, (sa * 0.5 + 0.6) / va, typeof ka.livre === "function" ? function (ya, za) { var Aa = la.P(ya, za); return ka.livre([Aa[0] - sa * 1.6, Aa[1] - sa * 0.5, Aa[0] + sa * 1.6, Aa[1] + sa * 0.5], 0.2); } : null); if (!wa) return; ta++;
wa.segs.forEach(function (ya) { var za = la.P(ya[0], ya[1]), Aa = la.P(ya[2], ya[3]); ka.linha(za[0], za[1], Aa[0], Aa[1], na || "ARQ-PROJECAO"); });
if (wa.cabe) { var xa = la.P(wa.x, wa.z); ka.texto(xa[0], xa[1], "VAZIO", sa, { al: "C", meio: true, semCaixa: true }); }
});
return ta;
}
function E(ja, ka, la) {
var ma = u(ja, ka, la.caixa, { y: B(ja, k(ja)), den: la.escala, semAcima: true, so: p, semEmenda: A(ja, k(ja)), filtro: x });
return ma && ma.v.caminhos.length ? ma : null;
}
function F(ja, ka) {
var la = ja.D, ma = c(), na = ja.A, oa = ja.plano, pa = ma.mapa(oa.caixa, na.x + 4 + ma.K.margemCotas, na.y + ma.K.topoPlanta + ma.K.margemCotas, oa.k), qa = ka.modo, ra = l(ja, qa, ka.pav);
var sa = n(ja, na.x + 4, na.y + 2, ka.titulo, "ESC 1:" + oa.escala), ta = [];
if (qa === "layout") ra = w(ja, ra, ka.pav);
var ua = qa === "layout" && ka.pav != null ? u(ja, pa, oa.caixa, { y: B(ja, ka.pav), den: oa.escala, semAcima: !!ka.esquadrias, abaixo: ka.pav > 0 ? 0.35 : null, semEmenda: A(ja, ka.pav), so: ka.esquadrias ? (ka.loucas ? q : p) : null, filtro: x, ocultar: v(ja, ka.pav) }) : null;
var va = !!(ua && ua.v.caminhos.some(function (Ta) { return Ta.cam === "ARQ-PROJECAO"; }));
if (ua) ua.desenhar(la);
(ua ? function (Ta) { ma.calado(la, Ta); } : function (Ta) { Ta(); })(function () {
ma.paredesPlanta(la, pa, ra.paredes.concat(ka.semMuros ? [] : ra.muros), qa === "layout" ? "layout" : qa, ra.vaos);
if (t(ja)) ma.pilaresPlanta(la, pa, ra.pilares, qa);
if (qa === "layout" && !ka.esquadrias) ma.moveisPlanta(la, pa, ra.moveis);
else if (qa === "layout" && ka.loucas) f(ra.moveis).forEach(function (Ta) { if (/^hid-/.test(String(Ta.famId || "")) && Ta.famId !== "hid-caixa-dagua" && f(Ta.pts).length >= 3) la.poli(ma.polyPapel(pa, Ta.pts), "ARQ-FINA", true); });
ma.vaosPlanta(la, pa, ra.vaos, m(ra.paredes), qa);
if (!ua) C(ja, la, pa, ka.pav);
});
if (qa === "layout") D(ja, la, pa, ka.pav);
var wa = [];
if (qa === "layout" && !ka.esquadrias && ka.beiral !== false) {
f(ja.dados.telhados).filter(function (Ta) { return Ta.status !== "demolido" && f(Ta.pBeiral).length >= 3; }).forEach(function (Ta) { wa.push(Ta.pBeiral); if (!va) la.poli(Ta.pBeiral.map(function (Ua) { return pa.Pp(Ua); }), "ARQ-BEIRAL", true); });
}
var xa = 0;
if (ka.cotas !== false) xa = ma.cotasExternas(la, pa, ra.paredes, ra.vaos.filter(function (Ta) { return Ta.status !== "demolido" || qa !== "layout"; }), { ambientes: ra.ambientes });
var ya = ja.idx && ja.idx.terreno && ja.idx.terreno.contorno ? d().bbox(ja.idx.terreno.contorno) : null, za = null;
if (ya && ka.cotas !== false && qa !== "existente") {
var Aa = []; ra.paredes.concat(ra.pilares).forEach(function (Ta) { f(Ta.pts).forEach(function (Ua) { Aa.push(Ua); }); });
if (Aa.length) za = d().bbox(Aa);
if (za) xa += ma.cotasDivisas(la, pa, ya, za);
}
var Ba = [], Ca = [];
var Da = function () { if (!ka.esquadrias && !(oa && oa.semRotulosAmbiente)) ta = ta.concat(ma.rotulosAmbientes(la, pa, ra.ambientes, { completo: !!ka.completo })); };
var Ea = ua && !ka.semEtiquetasVaos && (ja.temTipo ? ja.temTipo("quadros") : !!(ja.numeroDe && ja.numeroDe("quadros") !== "(não gerada)"));
if (ua && ka.cortes && ja.cortes) ja.cortes.forEach(function (Ta) {
if (!Ta._fixa) { Ta.coord = ma.escolherLinhaCorte(la, pa, Ta, 27 / oa.k); Ta._fixa = true; }
var Ua = Ta.pu0 != null ? Ta.pu0 : Ta.u0, Va = Ta.pu1 != null ? Ta.pu1 : Ta.u1, Wa = Ta.eixo === "x" ? pa.P(Ua, Ta.coord) : pa.P(Ta.coord, Ua), Xa = Ta.eixo === "x" ? pa.P(Va, Ta.coord) : pa.P(Ta.coord, Va);
ma.ocupar(la, Wa[0], Wa[1], Xa[0], Xa[1]);
});
if (ua) { Da(); if (Ea) ta = ta.concat(ma.etiquetasVaos(la, pa, ra.vaos, m(ra.paredes), { placa: true })); }
if (ka.cotasInt) xa += ma.cotasInternas(la, pa, ra.ambientes, { moveis: qa === "layout" ? ra.moveis : [], semLugar: Ba, cruza: Ca });
if (Ba.length) ja.avisos.push("Folha " + ka.titulo + ": sem lugar livre para a cota interna de " + Ba.join(", ") + ".");
if (Ca.length && !ua) ja.avisos.push("Folha " + ka.titulo + ": a cota interna de " + Ca.join(", ") + " passa por cima de móvel (não havia linha livre).");
var Fa = pa.oy + pa.alt + ma.K.margemCotas + 4, Ga = ha(ma, na, oa);
if (ka.cortes && ja.cortes) {
ja.cortes.forEach(function (Ta) { if (!Ta._fixa) Ta.coord = ma.escolherLinhaCorte(la, pa, Ta, 27 / oa.k); if (Ta.eixo !== "x") { var Ua = pa.P(Ta.coord, 0)[0]; if (Math.abs(Ua - Ga) < 24) Ga = Ua + 30; } });
}
ma.escalaGrafica(la, na.x + 6, Fa + 4, oa.k, oa.k * 5 >= 12 ? 5 : 10);
ma.norte(la, Ga, Fa + 2, ja.dados.terreno.norte, 7);
if (ka.cortes && ja.cortes) {
ja.cortes.forEach(function (Ta) {
var Ua = 27 / oa.k;
var Va = Ta.pu0 != null ? Ta.pu0 : Ta.u0, Wa = Ta.pu1 != null ? Ta.pu1 : Ta.u1;
var Xa = Ta.eixo === "x" ? pa.P(Va - Ua, Ta.coord) : pa.P(Ta.coord, Va - Ua), Ya = Ta.eixo === "x" ? pa.P(Wa + Ua, Ta.coord) : pa.P(Ta.coord, Wa + Ua);
ma.marcaCorte(la, Xa, Ya, Ta.letra, -1);
});
}
if (!ka.semEtiquetasVaos && !Ea) ta = ta.concat(ma.etiquetasVaos(la, pa, ra.vaos, m(ra.paredes), { medidas: !!ka.esquadrias || qa === "layout", ambientes: ra.ambientes }));
if (!ua) Da();
if (!ka.semMuros) ma.rotulosMuros(la, pa, ra.muros);
if (wa.length) {
var Ha = "PROJEÇÃO DO BEIRAL", Ia = c().largTexto(Ha, 2.1), Ja = wa[0], Ka = false;
for (var La = 0; La < Ja.length && !Ka; La++) {
var Ma = pa.Pp(Ja[La]), Na = pa.Pp(Ja[(La + 1) % Ja.length]), Oa = i(Na[0] - Ma[0], Na[1] - Ma[1]);
if (Oa < Ia + 6) continue;
var Pa = [(Ma[0] + Na[0]) / 2, (Ma[1] + Na[1]) / 2], Qa = Math.abs(Na[1] - Ma[1]) < Math.abs(Na[0] - Ma[0]);
if (!Qa) continue;
for (var Ra = -1; Ra <= 1 && !Ka; Ra += 2) { var Sa = [Pa[0] - Ia / 2, Pa[1] + (Ra > 0 ? 0.6 : -2.9), Pa[0] + Ia / 2, Pa[1] + (Ra > 0 ? 3.0 : -0.6)]; if (la.livre(Sa, 0.2)) { la.texto(Pa[0], Sa[3] - (Ra > 0 ? 0.7 : 0.7), Ha, 2.1, { al: "C" }); Ka = true; } }
}
}
if (qa === "layout" && !ka.esquadrias && !(oa && oa.semRotulosAmbiente)) ma.niveisAmbientes(la, pa, ra.ambientes, ua ? { forcar: false } : {});
if (ta.length) ja.avisos.push("Folha " + ka.titulo + ": sem lugar livre para " + ta.join(", ") + ".");
return { escala: "1:" + oa.escala, M: pa, cotas: xa, semLugar: ta, y: Fa, hTitulo: sa };
}
function G(ja) {
var ka = b("BimTelhado", "./bimtelhado.js"), la = null;
if (!ka || typeof ka.resumoPlanta !== "function") return null;
try { la = ka.resumoPlanta(ja.orig || ja); } catch (ma) { la = null; }
if (!la || !f(la.aguas).length) return null;
return la;
}
function H(ja) { return Math.round(ja[0] * 100) + "," + Math.round(ja[1] * 100); }
function I(ja, ka, la, ma) {
ma = ma || {};
var na = d(), oa = [], pa = [], qa = [], ra = G(la);
if (ra) {
qa = ra.aguas.map(function (va) { return { pts: va.pts, pct: va.pct, seta: va.seta }; });
oa = f(ra.cumeeiras); pa = f(ra.espigoes).concat(f(ra.rincoes));
} else {
var sa = {};
f(la.aguas).forEach(function (va) {
f(va.pecas).forEach(function (wa) {
var xa = f(wa.pts); if (xa.length < 3) return;
var ya = xa.map(function (Ka) { return [Ka.x, Ka.z]; }), za = xa.map(function (Ka) { return Ka.y; });
var Aa = va.plano || {}, Ba = h(Aa.bx, 0), Ca = h(Aa.bz, 0), Da = i(Ba, Ca) || 1;
var Ea = na.centroide(ya);
qa.push({ pts: ya, pct: Math.round(h(va.inclinacao, 0) * 10) / 10, seta: { de: Ea, dir: [-Ba / Da, -Ca / Da] }, pcts: h(Aa.s, 0) * 100 });
for (var Fa = 0; Fa < xa.length; Fa++) {
var Ga = xa[Fa], Ha = xa[(Fa + 1) % xa.length], Ia = H([Ga.x, Ga.z]) + "|" + H([Ha.x, Ha.z]), Ja = H([Ha.x, Ha.z]) + "|" + H([Ga.x, Ga.z]);
if (sa[Ja]) { sa[Ja].n++; } else sa[Ia] = { a: Ga, b: Ha, n: 1 };
}
void za;
});
});
var ta = -Infinity; Object.keys(sa).forEach(function (va) { ta = Math.max(ta, sa[va].a.y, sa[va].b.y); });
Object.keys(sa).forEach(function (va) {
var wa = sa[va]; if (wa.n < 2) return;
var xa = Math.abs(wa.a.y - ta) < 0.01 && Math.abs(wa.b.y - ta) < 0.01, ya = Math.abs(wa.a.y - wa.b.y) < 0.01;
if (xa || ya) oa.push([wa.a.x, wa.a.z, wa.b.x, wa.b.z]); else pa.push([wa.a.x, wa.a.z, wa.b.x, wa.b.z]);
});
}
qa.forEach(function (va) { ja.poli(va.pts.map(function (wa) { return ka.Pp(wa); }), "ARQ-TELHADO", true); });
var ua = (ra && f(ra.beiral).length >= 3 ? ra.beiral : la.pBeiral);
if (ua && ma.beiral !== false) ja.poli(ua.map(function (va) { return ka.Pp(va); }), "ARQ-BEIRAL", true);
oa.forEach(function (va) { var wa = ka.P(va[0], va[1]), xa = ka.P(va[2], va[3]); ja.linha(wa[0], wa[1], xa[0], xa[1], "ARQ-CUMEEIRA"); });
pa.forEach(function (va) { var wa = ka.P(va[0], va[1]), xa = ka.P(va[2], va[3]); ja.linha(wa[0], wa[1], xa[0], xa[1], "ARQ-ESPIGAO"); });
return { aguas: qa, cumeeiras: oa, hips: pa };
}
function J(ja, ka, la) {
var ma = d(), na = 0;
la.forEach(function (oa) {
var pa = oa.pts.map(function (Ia) { return ka.Pp(Ia); });
if (ma.areaPol(pa) < 25) return;
var qa, ra;
if (oa.seta && oa.seta.dir) { qa = ka.Pp(oa.seta.de); ra = [qa[0] + oa.seta.dir[0] * 7, qa[1] + oa.seta.dir[1] * 7]; }
else if (oa.seta && oa.seta.para) { qa = ka.Pp(oa.seta.de); ra = ka.Pp(oa.seta.para); }
else return;
var sa = 1, ta = qa[0], ua = qa[1], va = ra[0] - qa[0], wa = ra[1] - qa[1];
while (sa > 0.3 && !(ma.pontoEmPol([ta - va * sa / 2, ua - wa * sa / 2], pa) && ma.pontoEmPol([ta + va * sa / 2, ua + wa * sa / 2], pa))) sa -= 0.1;
var xa = [ta - va * sa / 2, ua - wa * sa / 2], ya = [ta + va * sa / 2, ua + wa * sa / 2], za = i(va, wa) * sa || 1;
ja.linha(xa[0], xa[1], ya[0], ya[1], "ARQ-TELHADO");
ja.seta(ya[0], ya[1], -va / i(va, wa), -wa / i(va, wa), 2.0);
(function () {
var Ia = va / i(va, wa), Ja = wa / i(va, wa), Ka = ya[0] - Ia * 3.8, La = ya[1] - Ja * 3.8, Ma = 1.7;
ja.add('<polygon points="' + [ya[0], ya[1]].map(function (Na) { return Math.round(Na * 1000) / 1000; }).join(",") + " " + [Ka - Ja * Ma, La + Ia * Ma].map(function (Na) { return Math.round(Na * 1000) / 1000; }).join(",") + " " + [Ka + Ja * Ma, La - Ia * Ma].map(function (Na) { return Math.round(Na * 1000) / 1000; }).join(",") + '" fill="#000" stroke="none" data-cam="ARQ-TELHADO"/>');
})();
var Aa = (oa.pcts != null ? oa.pcts : oa.pct), Ba = Math.round(Aa) + " %";
var Ca = -wa / i(va, wa), Da = va / i(va, wa), Ea = [[1, 0], [-1, 0], [1, 1.6], [-1, 1.6]].map(function (Ia) { var Ja = Ia[0] * (3.4 + 1.3 * Ia[1]); return [(xa[0] + ya[0]) / 2 + Ca * Ja, (xa[1] + ya[1]) / 2 + Da * Ja]; }), Fa = false;
for (var Ga = 0; Ga < Ea.length && !Fa; Ga++) {
var Ha = c().largTexto(Ba, 2.3);
if (ja.livre([Ea[Ga][0] - Ha / 2, Ea[Ga][1] - 1.7, Ea[Ga][0] + Ha / 2, Ea[Ga][1] + 0.6], 0.2)) { ja.texto(Ea[Ga][0], Ea[Ga][1], Ba, 2.3, { al: "C" }); Fa = true; }
}
if (!Fa) na++;
void za;
});
return na;
}
function K() { var ja = b("ArqEstilo", "./arqestilo.js"); return !!(ja && ja.grafico); }
function L(ja, ka) {
var la = d(), ma = la.bbox(ja.pts), na = 14, oa = [], pa = 0, qa, ra, sa = ka.filter(function (xa) { return xa !== ja && h(xa.topo, 0) > h(ja.topo, 0) + 0.05; });
for (qa = 0; qa < na; qa++) for (ra = 0; ra < na; ra++) {
var ta = [ma[0] + (ma[2] - ma[0]) * (qa + 0.5) / na, ma[1] + (ma[3] - ma[1]) * (ra + 0.5) / na]; if (!la.pontoEmPol(ta, ja.pts)) continue;
pa++; if (!sa.some(function (xa) { return la.pontoEmPol(ta, xa.pts); })) oa.push([qa, ra, ta]);
}
if (!oa.length || oa.length < 0.12 * pa) return null;
var ua = {}, va = null, wa = -1; oa.forEach(function (xa) { ua[xa[0] + "," + xa[1]] = 1; });
oa.forEach(function (xa) { var ya, za = 0; for (ya = 1; ya < na; ya++) { if (!(ua[(xa[0] - ya) + "," + xa[1]] && ua[(xa[0] + ya) + "," + xa[1]] && ua[xa[0] + "," + (xa[1] - ya)] && ua[xa[0] + "," + (xa[1] + ya)])) break; za = ya; } if (za > wa) { wa = za; va = xa[2]; } });
return va;
}
function M(ja) {
var ka = ja.D, la = c(), ma = ja.A, na = ja.plano, oa = la.mapa(na.caixa, ma.x + 4 + la.K.margemCotas, ma.y + la.K.topoPlanta + la.K.margemCotas, na.k), pa = l(ja, "fantasma", null), qa = d();
n(ja, ma.x + 4, ma.y + 2, "PLANTA DE COBERTURA", "ESC 1:" + na.escala); la.escalaCota(ka, na.escala);
var ra = 0; pa.paredes.concat(pa.muros).forEach(function (La) { ra = Math.max(ra, h(La.topo, 0)); });
f(ja.dados.telhados).forEach(function (La) { ra = Math.max(ra, h(La.cotaCumeeira, 0)); });
var sa = u(ja, oa, na.caixa, { y: ra, corte: 3, abaixo: ra + 0.1, den: na.escala, semAcima: true, so: r });
if (sa && sa.v.caminhos.length) { sa.desenhar(ka, { deCima: true }); la.calado(ka, function () { la.paredesPlanta(ka, oa, pa.paredes.concat(pa.muros), "fantasma"); }); }
else { sa = null; la.paredesPlanta(ka, oa, pa.paredes.concat(pa.muros), "fantasma"); }
la.rotulosMuros(ka, oa, pa.muros);
var ta = f(ja.dados.telhados).filter(function (La) { return La.status !== "demolido"; }), ua = [], va = 0;
ta.forEach(function (La) {
var Ma = I(ka, oa, La, {}); ua.push(Ma);
Ma.aguas.forEach(function (Na) {
var Oa = Na.pts.map(function (Sa) { return oa.Pp(Sa); });
if (qa.areaPol(Oa) < 12) return;
var Pa = Na.seta && Na.seta.dir ? Na.seta.dir[0] : (Na.seta && Na.seta.para ? Na.seta.para[0] - Na.seta.de[0] : 1), Qa = Na.seta && Na.seta.dir ? Na.seta.dir[1] : (Na.seta && Na.seta.para ? Na.seta.para[1] - Na.seta.de[1] : 0);
var Ra = Math.atan2(Qa, Pa) * 180 / Math.PI + 90;
qa.hachuraLinhas(Oa, 1.6, Ra).forEach(function (Sa) { ka.linha(Sa[0], Sa[1], Sa[2], Sa[3], "ARQ-HACHURA"); });
});
va += J(ka, oa, Ma.aguas);
});
f(ja.dados.calhas).forEach(function (La) { ka.poli(La.pts.map(function (Ma) { return oa.Pp(Ma); }), "ARQ-BEIRAL", true); });
f(ja.dados.tubosAparentes).forEach(function (La) {
if (Math.abs(La.a[0] - La.b[0]) > 0.02 || Math.abs(La.a[2] - La.b[2]) > 0.02 || Math.abs(La.a[1] - La.b[1]) < 0.3 || !/^(tel-calha|AP-AT-DESCIDA)/.test(La.id)) return;
var Ma = oa.Pp([La.a[0], La.a[2]]); ka.circ(Ma[0], Ma[1], 1.1, "ARQ-TELHADO"); ka.circ(Ma[0], Ma[1], 0.45, "ARQ-TELHADO");
});
f(ja.dados.tubosAparentes).forEach(function (La) {
if (!/^AP-AT-(BUZINOTE|LADRAO)/.test(La.id)) return;
var Ma = oa.Pp([La.a[0], La.a[2]]); ka.ret(Ma[0] - 1.1, Ma[1] - 1.1, 2.2, 2.2, "ARQ-TELHADO");
});
f(ja.dados.caimentos).forEach(function (La) {
if (!/^AT-CAIMENTO$/.test(La.id)) return;
var Ma = (La.x0 + La.x1) / 2, Na = (La.z0 + La.z1) / 2, Oa = Math.min(La.x1 - La.x0, La.z1 - La.z0) * 0.4;
va += J(ka, oa, [{ pts: [[La.x0, La.z0], [La.x1, La.z0], [La.x1, La.z1], [La.x0, La.z1]], seta: { de: [Ma - La.dir[0] * Oa / 2, Na - La.dir[1] * Oa / 2], para: [Ma + La.dir[0] * Oa / 2, Na + La.dir[1] * Oa / 2] }, pct: La.pct }]);
});
ta.forEach(function (La, Ma) {
var Na = ua[Ma], Oa = null; Na.aguas.forEach(function (Qa) { var Ra = Qa.pts.map(function (Ta) { return oa.Pp(Ta); }), Sa = Math.abs(qa.areaPol(Ra)); if (!Oa || Sa > Oa.ar) Oa = { P: Ra, ar: Sa }; });
if (!Oa || Oa.ar < 60) return;
var Pa = "TELHADO" + (La.tipo ? " — " + La.tipo.toUpperCase() : "") + " (ESTRUTURA CONFORME PROJETO)";
if (la.largTexto(Pa, 2.0) > Math.sqrt(Oa.ar) * 1.6) Pa = "TELHADO" + (La.tipo ? " " + La.tipo.toUpperCase() : "");
if (!la.rotuloLivre(ka, qa.centroide(Oa.P), Pa, 2.0, Oa.P)) va++;
});
var wa = f(ja.dados.lajes).filter(function (La) { return La.status !== "demolido" && f(La.pts).length >= 3; }), xa = [];
wa.slice().sort(function (La, Ma) { return h(Ma.topo, 0) - h(La.topo, 0); }).forEach(function (La) {
var Ma = La.pts.map(function (Oa) { return oa.Pp(Oa); }), Na = sa ? L(La, wa) : qa.centroide(Ma);
if (!Na) return;
if (sa) {
Na = oa.Pp(Na);
if (h(La.topo, 0) < 1 || xa.some(function (Oa) { return Oa.t === h(La.topo, 0) && i(Oa.p[0] - Na[0], Oa.p[1] - Na[1]) < 55; })) return;
xa.push({ t: h(La.topo, 0), p: Na });
}
if (!la.rotuloLivre(ka, Na, "LAJE" + (La.status === "existente" ? " EXISTENTE" : "") + " (NÍVEL " + la.nivelTxt(La.topo) + ")", 2.0, Ma)) va++;
});
var ya = [], za = [];
ta.forEach(function (La) { (La.pBeiral || La.pts).forEach(function (Ma) { ya.push(Ma[0]); za.push(Ma[1]); }); });
if (ya.length) {
var Aa = Math.min.apply(null, ya), Ba = Math.max.apply(null, ya), Ca = Math.min.apply(null, za), Da = Math.max.apply(null, za);
var Ea = []; pa.muros.forEach(function (La) { f(La.pts).forEach(function (Ma) { Ea.push(Ma); }); });
var Fa = Ea.length ? qa.bbox(Ea) : null, Ga = la.S.afastamento1() + (Fa ? Math.max(0, Ca - Fa[1]) * na.k : 0), Ha = la.S.afastamento1() + (Fa ? Math.max(0, Aa - Fa[0]) * na.k : 0);
ka.cota(oa.P(Aa, Ca)[0], oa.P(Aa, Ca)[1], oa.P(Ba, Ca)[0], oa.P(Ba, Ca)[1], Ga, la.cotaTxt(Ba - Aa), { desde: [1.0, 1.0] });
ka.cota(oa.P(Aa, Da)[0], oa.P(Aa, Da)[1], oa.P(Aa, Ca)[0], oa.P(Aa, Ca)[1], Ha, la.cotaTxt(Da - Ca), { desde: [1.0, 1.0] });
ta.forEach(function (La) {
if (!(La.beiral > 0) || !La.pBeiral) return;
var Ma = qa.bbox(La.pts), Na = qa.bbox(La.pBeiral);
if (Math.abs((Ma[0] - Na[0]) - La.beiral) < 0.01) ka.cota(oa.P(Na[0], (Ca + Da) / 2)[0], oa.P(Na[0], (Ca + Da) / 2)[1], oa.P(Ma[0], (Ca + Da) / 2)[0], oa.P(Ma[0], (Ca + Da) / 2)[1], -la.S.afastamento1(), la.cotaTxt(La.beiral), { desde: [false, false], semExt: true });
});
var Ia = oa.P(Ba, Ca)[1] - 4;
ta.forEach(function (La, Ma) {
var Na = (La.cumeeira > 0.05 ? "CUMEEIRA " : "PONTO MAIS ALTO ") + la.nivelTxt(La.cotaCumeeira) + " m";
ka.texto(oa.P(Ba, Ca)[0] + 6, Ia + Ma * 4.4, Na, 2.5);
});
}
var Ja = ta.filter(function (La) { return La.madeira && La.madeira.preliminar; });
if (Ja.length) { ka.texto(ma.x + 4, ma.y + 11, "PRELIMINAR — ESTRUTURA DE MADEIRA DA COBERTURA SEM VERIFICAÇÃO COMPLETA (PROJETO DO RT)", 2.6, { cor: "#c00000" }); ja.avisos.push("ARQ-05: estrutura de madeira da cobertura PRELIMINAR (" + Ja.map(function (La) { return La.id; }).join(", ") + ")."); }
var Ka = oa.oy + oa.alt + la.K.margemCotas + 4;
la.escalaGrafica(ka, ma.x + 6, Ka + 4, na.k, na.k * 5 >= 12 ? 5 : 10);
la.norte(ka, ha(la, ma, na), Ka + 2, ja.dados.terreno.norte, 7);
if (!ta.length) { if (!K()) ka.texto(ma.x + 10, ma.y + 30, "SEM TELHADO NO MODELO: modele o telhado (op telhado) para esta folha.", 3.2, { cor: "#c00000" }); ja.avisos.push("ARQ-05: o modelo não tem telhado."); }
if (va) ja.avisos.push("ARQ-05: " + va + " seta(s) de caimento sem lugar livre para o %.");
return { escala: "1:" + na.escala, telhados: ta, M: oa };
}
function N(ja, ka) {
if (ja && typeof ja.pav === "number") return ja.pav;
var la = ja && ja.ambienteId != null ? g(ja.ambienteId) : "", ma = null;
if (la) f(ka).forEach(function (na) { if (ma === null && g(na.id) === la && typeof na.pav === "number") ma = na.pav; });
return ma === null ? 0 : ma;
}
function O(ja, ka) {
var la = ja.D, ma = c(), na = ja.A, oa = ja.plano, pa = ma.mapa(oa.caixa, na.x + 4 + ma.K.margemCotas, na.y + ma.K.topoPlanta + ma.K.margemCotas, oa.k), qa = l(ja, "fantasma", k(ja)), ra = d(), sa = ja.depois;
n(ja, na.x + 4, na.y + 2, o(ja, "PLANTA DE FORRO"), "ESC 1:" + oa.escala);
var ta = E(ja, pa, oa), ua = function () {
ma.paredesPlanta(la, pa, qa.paredes, "fantasma", qa.vaos);
ma.vaosPlanta(la, pa, qa.vaos, m(qa.paredes), "fantasma");
if (!ta) C(ja, la, pa, k(ja), { cam: "ARQ-CONTEXTO" });
};
if (ta) { ta.desenhar(la, { apoio: true }); ma.calado(la, ua); } else ua();
var va = !!(ka && ka.porPavimento) || !!ta, wa = ka && ka.pav != null ? ka.pav : k(ja);
var xa = f(sa.forros).filter(function (Da) { return Da.status !== "demolido" && (!va || N(Da, sa.ambientes) === wa); }), ya = {};
var za = f(ja.dados.luminarias).filter(function (Da) { return Da.status !== "demolido" && (!va || Da.pav == null || Da.pav === wa); });
f(sa.ambientes).forEach(function (Da) { ya[Da.id] = Da; });
xa.forEach(function (Da) {
var Ea = Da.pts.map(function (Ja) { return pa.Pp(Ja); });
la.poli(Ea, "ARQ-FORRO", true);
if (/(gesso|drywall)/i.test(g(Da.tipo)) && ra.areaPol(Ea) > 20) ra.hachuraLinhas(Ea, 2.4, 45).forEach(function (Ja) { la.linha(Ja[0], Ja[1], Ja[2], Ja[3], "ARQ-FORRO-HACHURA"); });
var Fa = ya[Da.ambienteId], Ga = /sanca/i.test(Da.tipo) || /sanca/i.test(g(Fa && Fa.forro)) || !!Da.sanca;
if (Ga) {
var Ha = ra.bbox(Ea), Ia = 0.15 * oa.k;
if (Ha[2] - Ha[0] > 2 * Ia + 2 && Ha[3] - Ha[1] > 2 * Ia + 2) la.poli([[Ha[0] + Ia, Ha[1] + Ia], [Ha[2] - Ia, Ha[1] + Ia], [Ha[2] - Ia, Ha[3] - Ia], [Ha[0] + Ia, Ha[3] - Ia]], "ARQ-SANCA", true);
}
});
za.forEach(function (Da) {
var Ea = pa.P(Da.x, Da.z);
la.circ(Ea[0], Ea[1], 1.6, "ARQ-LUMINARIA"); la.linha(Ea[0] - 2.4, Ea[1], Ea[0] + 2.4, Ea[1], "ARQ-LUMINARIA"); la.linha(Ea[0], Ea[1] - 2.4, Ea[0], Ea[1] + 2.4, "ARQ-LUMINARIA");
});
var Aa = [];
xa.forEach(function (Da) {
var Ea = ya[Da.ambienteId], Fa = ra.bbox(Da.pts), Ga = pa.P(Fa[0], Fa[1]), Ha = pa.P(Fa[2], Fa[3]), Ia = pa.Pp(ra.centroide(Da.pts));
var Ja = g(Da.tipo || "FORRO").toUpperCase(), Ka = "NÍVEL " + ma.nivelTxt(Da.cota) + " m";
var La = [[{ t: g(Ea ? Ea.nome : "").toUpperCase(), h: 2.8 }, { t: Ja }, { t: Ka }, { t: ma.br(Da.area, 2) + " m²" }], [{ t: Ja }, { t: Ka }], [{ t: Ka }]];
if (!ma.rotuloBloco(la, Ia, null, [Ga[0] + 0.5, Ga[1] + 0.5, Ha[0] - 0.5, Ha[1] - 0.5], { jogos: La })) Aa.push(g(Ea ? Ea.nome : Da.id));
});
var Ba = pa.oy + pa.alt + ma.K.margemCotas + 4;
ma.escalaGrafica(la, na.x + 6, Ba + 4, oa.k, oa.k * 5 >= 12 ? 5 : 10);
ma.norte(la, ha(ma, na, oa), Ba + 2, ja.dados.terreno.norte, 7);
if (!xa.length) { if (!K()) la.texto(na.x + 10, na.y + 30, "SEM FORRO NO MODELO: modele o forro (op forro) para esta folha.", 3.2, { cor: "#c00000" }); ja.avisos.push("ARQ-06: o modelo não tem forro."); }
var Ca = [];
if (!xa.length && ta) f(sa.ambientes).forEach(function (Da) {
if (Da.pav !== wa || Da.status === "demolido" || !g(Da.forro).trim()) return;
var Ea = { t: g(Da.nome).toUpperCase(), h: ma.K.hLetra.rotulo }, Fa = ma.pdTxt(Da.pe) ? { t: ma.pdTxt(Da.pe) } : null;
Ca.push({ id: "amb-" + Da.id, ambienteId: Da.id, tipo: g(Da.forro), cota: h(Da.base, 0) + h(Da.pe, 0), area: Da.area });
if (!ma.rotuloNoAmbiente(la, pa, Da, [[Ea, { t: g(Da.forro) }, Fa], [Ea, Fa], [Ea]])) Aa.push(g(Da.nome));
});
if (Aa.length) ja.avisos.push("ARQ-06: sem lugar livre para o rótulo de " + Aa.join(", ") + ".");
if (Ca.length) return { escala: "1:" + oa.escala, forros: Ca, luminarias: za, M: pa };
return { escala: "1:" + oa.escala, forros: xa, luminarias: za, M: pa };
}
function P(ja, ka) {
var la = b("BimPaginacao", "./bimpaginacao.js"); if (!la) return null;
try {
var ma = null; try { ma = la.pisoAplicado(ja, ka, {}); } catch (ra) { ma = null; }
if (ma && ma.estado === "ok" && ma.res) return { res: ma.res, numeros: ma.numeros, rotulo: ma.rotulo, junta: ma.reg && ma.reg.j, origem: "receita gravada" };
var na = la.geometriaPiso(ja, ka, {}); if (!na.ok) return null;
var oa = la.paramsPadrao("piso"), pa = la.opcoesPiso(na, oa);
if (!pa || !pa.ok) return null;
var qa = pa.opcoes.filter(function (ra) { return ra.id === pa.melhor; })[0] || pa.opcoes[0];
return qa ? { res: qa.res, numeros: qa.numeros, rotulo: la.rotuloPeca(oa.L, oa.C), junta: oa.j, origem: "automática (" + qa.rotulo + ")" } : null;
} catch (ra) { return null; }
}
function Q(ja) {
var ka = ja.D, la = c(), ma = ja.A, na = ja.plano, oa = la.mapa(na.caixa, ma.x + 4 + la.K.margemCotas, ma.y + la.K.topoPlanta + la.K.margemCotas, na.k), pa = l(ja, "fantasma", k(ja)), qa = ja.estadoDepois, ra = [], sa = [];
n(ja, ma.x + 4, ma.y + 2, o(ja, "PAGINAÇÃO DE PISO"), "ESC 1:" + na.escala);
var ta = E(ja, oa, na), ua = function () {
la.paredesPlanta(ka, oa, pa.paredes, "fantasma", pa.vaos);
la.vaosPlanta(ka, oa, pa.vaos, m(pa.paredes), "fantasma");
if (!ta) C(ja, ka, oa, k(ja), { cam: "ARQ-CONTEXTO" });
};
if (ta) { ta.desenhar(ka, { apoio: true }); la.calado(ka, ua); } else ua();
D(ja, ka, oa, k(ja), "ARQ-CONTEXTO");
f(qa && qa.ambientes).forEach(function (wa) {
var xa = f(ja.depois.ambientes).filter(function (Aa) { return Aa.id === String(wa.id); })[0]; if (!xa || xa.pav !== k(ja)) return;
if (R.test(g(xa.piso) + " " + g(xa.nome))) return;
var ya = P(qa, wa);
if (!ya || !ya.res) { ra.push(xa.nome); return; }
f(ya.res.pecas).forEach(function (Aa) {
if (!Aa.poli || Aa.poli.length < 3) return;
var Ba = Aa.poli.map(function (Da) { return oa.Pp(Da); });
var Ca = Aa.inteira ? "ARQ-PISO" : "ARQ-PISO-RECORTE";
ka.add('<polygon points="' + la.pts(Ba) + '" fill="none"' + la.atr(ka, Ca, 1) + "/>");
});
var za = ya.numeros || {};
sa.push({ amb: xa, pg: ya, n: za });
});
sa.forEach(function (wa) {
var xa = wa.amb, ya = xa.bbox, za = oa.P(ya[0], ya[1]), Aa = oa.P(ya[2], ya[3]);
var Ba = [[{ t: g(xa.nome).toUpperCase(), h: 2.8 }, { t: "Piso " + wa.pg.rotulo }, { t: (wa.n.pecas || "?") + " pç / " + la.br(wa.n.m2Compra, 2) + " m²" }], [{ t: g(xa.nome).toUpperCase(), h: 2.6 }, { t: wa.pg.rotulo }], [{ t: g(xa.nome).toUpperCase(), h: 2.4 }]];
var Ca = ja.vista ? la.rotuloNoAmbiente(ka, oa, xa, Ba, { fundo: true }) : la.rotuloBloco(ka, oa.P(xa.cx, xa.cz), null, [za[0] + 0.5, za[1] + 0.5, Aa[0] - 0.5, Aa[1] - 0.5], { jogos: Ba, fundo: true });
if (!Ca) ra.push(xa.nome);
});
var va = oa.oy + oa.alt + la.K.margemCotas + 4;
la.escalaGrafica(ka, ma.x + 6, va + 4, na.k, na.k * 5 >= 12 ? 5 : 10);
la.norte(ka, ha(la, ma, na), va + 2, ja.dados.terreno.norte, 7);
if (!sa.length) { if (!K()) ka.texto(ma.x + 10, ma.y + 30, "SEM AMBIENTE PAGINÁVEL NO MODELO.", 3.2, { cor: "#c00000" }); ja.avisos.push("ARQ-09: nenhum ambiente delimitado para paginar."); }
if (ra.length) ja.avisos.push("ARQ-09: sem paginação / sem lugar para o rótulo: " + ra.join(", ") + ".");
return { escala: "1:" + na.escala, linhas: sa, M: oa };
}
var R = /(grama|gramado|jardim|canteiro|terra|perme|drenante|vegeta|horta|pomar|solo)/i;
function S(ja, ka) { return d().pontoEmPol(ka, ja); }
function T(ja, ka, la, ma) {
var na = l(ja, "fantasma", null), oa = f(ja.dados.telhados), pa = [];
na.paredes.forEach(function (xa) { f(xa.pts).forEach(function (ya) { pa.push(ya); }); });
na.pilares.forEach(function (xa) { f(xa.pts).forEach(function (ya) { pa.push(ya); }); });
f(na.lajes).forEach(function (xa) { f(xa.pts).forEach(function (ya) { pa.push(ya); }); });
var qa = pa.length ? ka.bbox(pa) : null;
oa.forEach(function (xa) { var ya = G(xa), za = ya && f(ya.beiral).length >= 3 ? ya.beiral : xa.pBeiral; f(za).forEach(function (Aa) { pa.push(Aa); }); if (!f(za).length) f(xa.aguas).forEach(function (Aa) { f(Aa.pecas).forEach(function (Ba) { f(Ba.pts).forEach(function (Ca) { pa.push([Ca.x, Ca.z]); }); }); }); });
if (!pa.length || !qa) return { vazio: true };
var ra = ka.bbox(pa), sa = [50, 75, 100, 125, 150, 200, 250, 300, 400, 500], ta = ma - 26 - 24, ua = la.h - 16 - 26 - 34, va, wa = ja.escalaSit;
if (!(ja.escalaSit > 200)) { wa = sa[sa.length - 1]; for (va = 0; va < sa.length; va++) if ((ra[2] - ra[0]) * 1000 / sa[va] <= ta && (ra[3] - ra[1]) * 1000 / sa[va] <= ua) { wa = sa[va]; break; } }
return { Le: na, tels: oa, wallBox: qa, bb: ra, esc: wa };
}
function U(ja, ka, la, ma, na, oa, pa, qa) {
if (qa.vazio) { ka.texto(oa.x + 10, oa.y + 30, "SEM EDIFICAÇÃO NO MODELO PARA A IMPLANTAÇÃO.", 3.2, { cor: "#c00000" }); return; }
var ra = qa.Le, sa = qa.tels, ta = qa.wallBox, ua = qa.bb, va = qa.esc;
var wa = 1000 / va, xa = oa.x + 4 + 26, ya = oa.y + 16 + 26, za = la.mapa(ua, xa, ya, wa);
ra.paredes.forEach(function (Ha) { ka.poli(Ha.pts.map(function (Ia) { return za.Pp(Ia); }), "ARQ-PAREDE", true); });
ra.pilares.forEach(function (Ha) { ka.poli(Ha.pts.map(function (Ia) { return za.Pp(Ia); }), "ARQ-PAREDE", true); });
sa.forEach(function (Ha) { var Ia = I(ka, za, Ha, {}); J(ka, za, Ia.aguas); });
var Aa = ta, Ba = za.Pp([Aa[0], Aa[1]]), Ca = za.Pp([Aa[2], Aa[1]]), Da = za.Pp([Aa[2], Aa[3]]), Ea = la.S.afastamento1() * 1.8;
var Fa = (Aa[1] - ua[1]) * wa + Ea * 1.6, Ga = (ua[2] - Aa[2]) * wa + Ea * 1.6;
ka.cota(Ba[0], Ba[1], Ca[0], Ca[1], Fa, la.cotaTxt(Aa[2] - Aa[0]), { desde: [1.0, 1.0], offs: [Fa, Fa + Ea, Fa + Ea * 2] });
ka.cota(Ca[0], Ca[1], Da[0], Da[1], Ga, la.cotaTxt(Aa[3] - Aa[1]), { desde: [1.0, 1.0], offs: [Ga, Ga + Ea, Ga + Ea * 2] });
la.norte(ka, oa.x + pa - 12, oa.y + 30, na.norte, 7);
la.escalaGrafica(ka, oa.x + 8, za.oy + za.alt + 16, wa, wa * 10 >= 14 ? 10 : 20);
ka.texto(oa.x + 8, za.oy + za.alt + 26, "LINHA TRACEJADA: PROJEÇÃO DO BEIRAL DA COBERTURA.", 2.0);
ja._sitM = za; ja._sitDes = { wDes: pa };
}
function V(ja) {
var ka = ja.D, la = c(), ma = ja.A, na = d(), oa = ja.idx, pa = ja.dados.terreno, qa = oa.terreno.contorno || (pa.divisa && pa.divisa.pts) || null, ra = [];
var sa = Math.min(176, Math.max(140, ma.w * 0.34)), ta = ma.w - sa - 8;
var ua = !qa && ja.implantacaoSemDivisa ? T(ja, na, ma, ta) : null;
if (ua && !ua.vazio) ja.escalaSit = ua.esc;
n(ja, ma.x + 4, ma.y + 2, "SITUAÇÃO E IMPLANTAÇÃO", "ESC 1:" + ja.escalaSit); la.escalaCota(ka, ja.escalaSit);
if (!qa && !ua) {
if (!K()) ka.texto(ma.x + 10, ma.y + 30, "SEM DIVISA DO LOTE NO MODELO: modele a divisa (linha de propriedade) ou informe o contorno do lote.", 3.2, { cor: "#c00000" });
ja.avisos.push("ARQ-01: sem a divisa do lote — a folha sai sem a implantação.");
} else if (!qa) {
ja.avisos.push("ARQ-01: sem a divisa do lote — a folha sai só com a implantação da edificação (sem recuos, testada e rua).");
U(ja, ka, la, na, pa, ma, ta, ua);
} else {
var va = na.bbox(qa), wa = 1000 / ja.escalaSit, xa = ma.x + 4 + 26, ya = ma.y + 16 + 26;
var za = la.mapa(va, xa, ya, wa), Aa = qa.map(function (Ib) { return za.Pp(Ib); });
f(pa.subregioes).forEach(function (Ib) {
if (!X(Ib)) return;
var Jb = Ib.pts.map(function (Kb) { return za.Pp(Kb); });
na.hachuraLinhas(Jb, 2.2, 45).forEach(function (Kb) { ka.linha(Kb[0], Kb[1], Kb[2], Kb[3], "ARQ-HACHURA-PERM"); });
ka.poli(Jb, "ARQ-HACHURA-PERM", true);
});
ka.poli(Aa, "ARQ-DIVISA", true);
var Ba = l(ja, "fantasma", null);
var Ca = 0; Ba.paredes.concat(Ba.muros).forEach(function (Ib) { Ca = Math.max(Ca, h(Ib.topo, 0)); }); f(ja.dados.telhados).forEach(function (Ib) { Ca = Math.max(Ca, h(Ib.cotaCumeeira, 0)); });
var Da = u(ja, za, [va[0] + 0.3, va[1] + 0.3, va[2] - 0.3, va[3] - 0.3], { y: Ca, corte: 3, abaixo: Ca + 0.1, den: ja.escalaSit, semAcima: true, so: r });
if (Da && !Da.v.caminhos.length) Da = null;
if (Da) {
f(pa.subregioes).forEach(function (Ib) { if (!X(Ib)) la.fundoPol(ka, Ib.pts.map(function (Jb) { return za.Pp(Jb); }), "#fff"); });
Ba.lajes.concat(Ba.paredes, Ba.muros, Ba.pilares).forEach(function (Ib) { if (f(Ib.pts).length > 2) la.fundoPol(ka, Ib.pts.map(function (Jb) { return za.Pp(Jb); }), h(Ib.topo, 0) > 2.5 ? "#e6e8ea" : "#fff"); });
z(ja, 2.5).forEach(function (Ib) { la.fundoPol(ka, Ib.map(function (Jb) { return za.Pp(Jb); }), "#e6e8ea"); });
Da.desenhar(ka, { deCima: true });
}
(Da ? function (Ib) { la.calado(ka, Ib); } : function (Ib) { Ib(); })(function () { Ba.paredes.forEach(function (Ib) { ka.poli(Ib.pts.map(function (Jb) { return za.Pp(Jb); }), "ARQ-OCULTA", true); }); });
f(ja.dados.telhados).forEach(function (Ib) { var Jb = I(ka, za, Ib, {}); J(ka, za, Jb.aguas); });
(Da ? function (Ib) { la.calado(ka, Ib); } : function (Ib) { Ib(); })(function () { Ba.muros.forEach(function (Ib) { ka.poli(Ib.pts.map(function (Jb) { return za.Pp(Jb); }), "ARQ-MURO", true); }); });
f(pa.componentes).forEach(function (Ib) { var Jb = za.P(Ib.x, Ib.z), Kb = Math.max(1.4, Math.min(5, Ib.altura * 0.25 * wa)); ka.circ(Jb[0], Jb[1], Kb, "ARQ-HACHURA-PERM"); ka.ponto(Jb[0], Jb[1], 0.35, "#3c7a2a"); });
var Ea = qa.length;
for (var Fa = 0; Fa < Ea; Fa++) {
var Ga = qa[Fa], Ha = qa[(Fa + 1) % Ea], Ia = za.Pp(Ga), Ja = za.Pp(Ha), Ka = i(Ha[0] - Ga[0], Ha[1] - Ga[1]), La = (Ja[0] - Ia[0]) / (i(Ja[0] - Ia[0], Ja[1] - Ia[1]) || 1), Ma = (Ja[1] - Ia[1]) / (i(Ja[0] - Ia[0], Ja[1] - Ia[1]) || 1);
var Na = [(Ia[0] + Ja[0]) / 2 + Ma * 0.5, (Ia[1] + Ja[1]) / 2 - La * 0.5], Oa = na.pontoEmPol([(Ia[0] + Ja[0]) / 2 + Ma * 0.5, (Ia[1] + Ja[1]) / 2 - La * 0.5], Aa);
var Pa = (Oa ? -1 : 1) * la.S.afastamento1() * 1.8, Qa = [Pa * 1.5, Pa * 2, -Pa * 0.6, -Pa * 1.1];
ka.cota(Ia[0], Ia[1], Ja[0], Ja[1], Pa, la.cotaTxt(Ka), { desde: [1.0, 1.0], offs: Qa });
void Na;
}
var Ra = []; Ba.paredes.concat(Ba.pilares).forEach(function (Ib) { Ra.push(Ib.pts); }); f(Ba.lajes).forEach(function (Ib) { Ra.push(Ib.pts); });
(oa.recuos || []).forEach(function (Ib) {
if (Ib.recuo == null) return;
var Jb = null, Kb = Infinity;
Ra.forEach(function (Tb) { Tb.forEach(function (Ub) { var Vb = na.distPontoSeg(Ub, Ib.de, Ib.para); if (Vb < Kb) { Kb = Vb; Jb = Ub; } }); });
if (!Jb) return;
var Lb = Ib.para[0] - Ib.de[0], Mb = Ib.para[1] - Ib.de[1], Nb = i(Lb, Mb) || 1, Ob = ((Jb[0] - Ib.de[0]) * Lb + (Jb[1] - Ib.de[1]) * Mb) / (Nb * Nb), Pb = [Ib.de[0] + Lb * Ob, Ib.de[1] + Mb * Ob];
var Qb = za.Pp(Jb), Rb = za.Pp(Pb), Sb = i(Rb[0] - Qb[0], Rb[1] - Qb[1]);
if (Sb < 9) { ra.push("recuo " + Ib.nome); return; }
W(ka, Qb, Rb, la.cotaTxt(Ib.recuo));
Ib._p = [Qb, Rb];
});
var Sa = oa.ladoFrente; if (Sa != null && Sa >= 0) {
var Ta = za.Pp(qa[Sa]), Ua = za.Pp(qa[(Sa + 1) % Ea]), Va = Ua[0] - Ta[0], Wa = Ua[1] - Ta[1], Xa = i(Va, Wa) || 1, Ya = Wa / Xa, Za = -Va / Xa;
var _a = za.Pp(na.centroide(qa)), $a = ((Ta[0] + Ua[0]) / 2 + Ya - _a[0]) * Ya + ((Ta[1] + Ua[1]) / 2 + Za - _a[1]) * Za > 0 ? 1 : -1;
Ya *= $a; Za *= $a;
var ab = h(ja.op.passeio, 2.0), bb = h(ja.op.ruaMeia, 3.5), cb = ab * wa, db = bb * wa;
var eb = [Ta[0] + Ya * cb, Ta[1] + Za * cb], fb = [Ua[0] + Ya * cb, Ua[1] + Za * cb], gb = [Ta[0] + Ya * (cb + db), Ta[1] + Za * (cb + db)], hb = [Ua[0] + Ya * (cb + db), Ua[1] + Za * (cb + db)];
var ib = (Va / Xa) * 16, jb = (Wa / Xa) * 16, kb = Va / Xa, lb = Wa / Xa;
ka.linha(eb[0] - ib, eb[1] - jb, fb[0] + ib, fb[1] + jb, "ARQ-CONTEXTO"); ka.linha(gb[0] - ib, gb[1] - jb, hb[0] + ib, hb[1] + jb, "ARQ-EIXO");
var mb = [eb[0] + Ya * 0.15 * wa, eb[1] + Za * 0.15 * wa], nb = [fb[0] + Ya * 0.15 * wa, fb[1] + Za * 0.15 * wa];
ka.linha(mb[0] - ib, mb[1] - jb, nb[0] + ib, nb[1] + jb, "ARQ-CONTEXTO");
var ob = Math.atan2(Wa, Va) * 180 / Math.PI; if (ob > 90) ob -= 180; if (ob < -90) ob += 180;
var pb = Math.abs(Wa) < Math.abs(Va), qb = Math.min(Ta[0], Ua[0]) + Math.min(20, Math.max(10.5, Math.abs(Va) * 0.2));
[[cb * 0.5, "PASSEIO " + la.br(ab, 2) + " m"], [cb + 0.15 * wa + 2.4, "MEIO-FIO"], [cb + db + 2.4, "EIXO DA RUA"]].forEach(function (Ib, Jb) {
var Kb = pb ? [qb, Ta[1] + Za * Ib[0]] : [(Ta[0] + Ua[0]) / 2 + Ya * Ib[0] - kb * 26, (Ta[1] + Ua[1]) / 2 + Za * Ib[0] - lb * 26];
ka.texto(Kb[0], Kb[1] + (Jb === 0 ? 0.7 : 0.4), Ib[1], Jb === 0 ? 2.2 : 2.0, { al: "C", rot: pb ? 0 : ob, meio: true });
});
var rb = ja.op.situacao && ja.op.situacao.rampa;
if (rb && Math.abs(Wa) < Math.abs(Va) && rb.x1 > rb.x0) {
var sb = qa[Sa][1], tb = za.P(rb.x0, sb), ub = za.P(rb.x1, sb), vb = Math.sign(ub[0] - tb[0]) || 1, wb = 0.5 * wa;
var xb = [tb[0], tb[1]], yb = [ub[0], ub[1]], zb = [ub[0] + vb * wb, ub[1] + Za * cb], Ab = [tb[0] - vb * wb, tb[1] + Za * cb];
la.fundoPol(ka, [xb, yb, zb, Ab], "#fff"); ka.poli([xb, yb, zb, Ab], "ARQ-CONTEXTO", true);
na.hachuraLinhas([xb, yb, zb, Ab], 1.8, 60).forEach(function (Ib) { ka.linha(Ib[0], Ib[1], Ib[2], Ib[3], "ARQ-HACHURA"); });
var Bb = "RAMPA DO REBAIXO DO MEIO-FIO (ACESSO" + (rb.nome ? " " + rb.nome : "") + ")", Cb = la.largTexto(Bb, 2.0), Db = (tb[0] + ub[0]) / 2, Eb = tb[1] + Za * (cb + 0.15 * wa + 4.6);
ka.texto(Db, Eb, Bb, 2.0, { al: "C", meio: true });
void Cb;
}
var Fb = g(ja.op.rua).trim(), Gb = [(eb[0] + hb[0]) / 2 - (Va / Xa) * 0, (eb[1] + hb[1]) / 2];
var Hb = Math.atan2(Wa, Va) * 180 / Math.PI; if (Hb > 90) Hb -= 180; if (Hb < -90) Hb += 180;
ka.texto(Gb[0] - (Fb ? 0 : 0), Gb[1] + 0.4, Fb ? "RUA " + Fb.replace(/^rua\s+/i, "").toUpperCase() : (K() ? "RUA" : "RUA [INFORME O NOME DA RUA]"), 3.2, { al: "C", rot: Hb, cor: Fb || K() ? null : "#c00000", meio: true });
if (!Fb && K()) ja.avisos.push("ARQ-01: informe o nome da rua para ele sair na situação.");
}
la.norte(ka, Da ? Math.min(ma.x + ta - 12, za.ox + za.larg + 30) : ma.x + ta - 12, ma.y + 30, pa.norte, 7);
la.escalaGrafica(ka, ma.x + 8, za.oy + za.alt + (h(ja.op.passeio, 2.0) + h(ja.op.ruaMeia, 3.5)) * wa + 14, wa, wa * 10 >= 14 ? 10 : 20);
ja._sitM = za; ja._sitDes = { wDes: ta };
}
return { escala: "1:" + ja.escalaSit, semLugar: ra };
}
function W(ja, ka, la, ma) {
var na = c(), oa = na.S, pa = i(la[0] - ka[0], la[1] - ka[1]), qa = (la[0] - ka[0]) / pa, ra = (la[1] - ka[1]) / pa, sa = oa.alturaCota(ja.escCota);
ja.linha(ka[0], ka[1], la[0], la[1], "MET-COTA"); ja.tique(ka[0], ka[1], qa, ra); ja.tique(la[0], la[1], qa, ra);
var ta = Math.abs(ra) < 0.2, ua = [0.5, 0.35, 0.65, 0.25, 0.75, 0.15, 0.85, -0.5, 1.5], va = false, wa = [sa, Math.max(oa.TEXTOS.cota.minimo, sa * 0.8), oa.TEXTOS.cota.minimo], xa = oa.COTA.texto_acima_da_linha_mm, ya = oa.COTA.texto_ao_lado_vertical_mm;
for (var za = 0; za < wa.length && !va; za++) {
var Aa = wa[za], Ba = na.largTexto(ma, Aa);
for (var Ca = 0; Ca < ua.length && !va; Ca++) {
var Da = ka[0] + (la[0] - ka[0]) * ua[Ca], Ea = ka[1] + (la[1] - ka[1]) * ua[Ca];
[1, -1].forEach(function (Ha) {
if (va) return;
var Ia = ta ? [Da - Ba / 2, Ea + (Ha > 0 ? -xa - Aa * 0.76 : 0.6), Da + Ba / 2, Ea + (Ha > 0 ? -0.6 : xa + Aa * 0.76 + 0.5)] : [Da + (Ha > 0 ? -ya - Aa * 0.76 : 0.6), Ea - Ba / 2, Da + (Ha > 0 ? -0.6 : ya + Aa * 0.76 + 0.5), Ea + Ba / 2];
if (!ja.livre(Ia, 0.25)) return;
if (ta) ja.texto(Da, Ea + (Ha > 0 ? -xa : xa + Aa * 0.76), ma, Aa, { al: "C" });
else ja.texto(Da + (Ha > 0 ? -ya : ya + Aa * 0.76), Ea, ma, Aa, { al: "C", rot: -90 });
va = true;
});
}
}
if (!va) { var Fa = (ka[0] + la[0]) / 2, Ga = (ka[1] + la[1]) / 2; ja.texto(Fa, Ga - xa, ma, wa[2], { al: "C", rot: ta ? 0 : -90 }); }
}
function X(ja) { return /(grama|gramado|jardim|canteiro|terra|solo|vegeta|seixo)/i.test(g(ja.material)) || /(grama|jardim|canteiro)/i.test(g(ja.nome)); }
var Y = { madeira: "#c8a070", ceramica: "#e6dfd0", grama: "#9ccc7a", agua: "#6ec3ea", pedra: "#cfcfcf", padrao: "#efe9de", azulejo: "#d9e6ee", deck: "#b98a5a" };
var Z = { madeira: "#dcc09a", ceramica: "#efeae0", grama: "#c3d9ae", agua: "#b5dcec", pedra: "#dcdcda", padrao: "#f3efe6", azulejo: "#e4edf2", deck: "#cfae86" };
function _(ja) { var ka = aa(ja), la; if (K()) for (la in Y) if (Y[la] === ka) return Z[la]; return ka; }
var $ = { "#5a5d61": "#a9adb2", "#8a8a8a": "#c9cccf", "#9a9a9a": "#d0d3d6", "#a9825a": "#c9a67d", "#c4c9ce": "#e1e4e7", "#8e9aa8": "#c3cbd4", "#b9a58c": "#d8cab6", "#efe3c8": "#f3ead6" };
function aa(ja) {
ja = g(ja);
if (/deck/i.test(ja)) return Y.deck;
if (/madeira|laminado|assoalho|tauari|ip[êe]|parquet/i.test(ja)) return Y.madeira;
if (/grama|gramado|jardim|canteiro|vegeta|terra/i.test(ja)) return Y.grama;
if (/piscina|[áa]gua|espelho/i.test(ja)) return Y.agua;
if (/concreto|cimento|queimado|pedra|cal[çc]ada|granito|ard[óo]sia/i.test(ja)) return Y.pedra;
if (/porcelanato|cer[âa]mica|piso|retificado/i.test(ja)) return Y.ceramica;
return Y.padrao;
}
function ba(ja, ka) { var la = ca(ja, ka); return K() ? (la === Y.agua ? Z.agua : $[la] || la) : la; }
function ca(ja, ka) {
var la = g(ka && ka.material) + " " + g(ja.nome) + " " + g(ja.famId) + " " + f(ja.mats).join(" ");
if (/piscina/i.test(g(ja.famId) + " " + g(ja.nome))) return Y.agua;
if (/guarda-sol|guarda_sol|guardasol/i.test(g(ja.famId) + " " + g(ja.nome))) return "#efe3c8";
if (/laca grafite/i.test(la)) return "#5a5d61";
if (/laca branca|mdf branco|acr[ií]lico/i.test(la) && !/madeira/i.test(la)) return "#f1f1ee";
if (/vidro/i.test(la)) return "#cfe8f3";
if (/granito|pedra|m[áa]rmore|bancada/i.test(la)) return ja.categoria === "mobiliario" && /bancada/i.test(la) ? "#8a8a8a" : "#9a9a9a";
if (/madeira|marcenaria|mdf|carvalho|nogueira/i.test(la)) return "#a9825a";
if (/inox|metal|cromado|alum[ií]nio/i.test(la)) return "#c4c9ce";
if (/lou[çc]a|branco|bacia|lavat/i.test(la) || ja.categoria === "loucas") return "#fafafa";
if (/sof[áa]|estofado|tecido/i.test(la)) return "#8e9aa8";
return "#b9a58c";
}
function da(ja, ka, la, ma, na) {
var oa = /(\d+)\s*[x×]\s*(\d+)/i.exec(ma), pa = oa ? +oa[1] / 100 : 0.6, qa = oa ? +oa[2] / 100 : 0.6;
function ra(sa, ta, ua) { if (!(sa > 1.2)) return; ka.hachuraLinhas(la, sa, ta).forEach(function (va) { ja.linha(va[0], va[1], va[2], va[3], ua); }); }
if (/deck/i.test(ma)) { ra(0.1 * na, 0, "ARQ-HUM-MADEIRA"); return; }
if (/madeira|laminado|assoalho|parquet|tauari|ip[êe]/i.test(ma)) { ra(0.16 * na, 0, "ARQ-HUM-MADEIRA"); return; }
if (/piscina|[áa]gua|espelho/i.test(ma)) { ra(0.5 * na, 35, "ARQ-HUM-AGUA"); return; }
if (/grama|gramado|jardim|canteiro|vegeta|terra|concreto|cimento|pedra/i.test(ma)) return;
if (/porcelanato|cer[âa]mica|piso|retificado/i.test(ma)) { ra(pa * na, 0, "ARQ-HUM-PISO"); ra(qa * na, 90, "ARQ-HUM-PISO"); }
}
function ea(ja) {
var ka = d(), la = ja.plano.caixa, ma = 3, na = [la[0] - ma, la[1] - ma, la[2] + ma, la[3] + ma], oa = ja.dados.terreno && ja.dados.terreno.divisa ? ka.bbox(ja.dados.terreno.divisa.pts) : null;
if (oa) na = [Math.max(na[0], oa[0]), Math.max(na[1], oa[1]), Math.min(na[2], oa[2]), Math.min(na[3], oa[3])];
var pa = ja.A, qa = [50, 75, 100, 125, 150, 200, 250];
for (var ra = 0; ra < qa.length; ra++) { var sa = 1000 / qa[ra]; if ((na[2] - na[0]) * sa + 16 <= pa.w && (na[3] - na[1]) * sa + 40 <= pa.h) return { k: sa, escala: qa[ra], caixa: na }; }
return { k: 1000 / 250, escala: 250, caixa: na };
}
function fa(ja) {
var ka = ja.D, la = c(), ma = ja.A, na = d(), oa = ja.dados.terreno, pa = ea(ja);
var qa = la.mapa(pa.caixa, ma.x + 4 + 6, ma.y + 16 + 6, pa.k), ra = w(ja, l(ja, "humanizada", k(ja)), k(ja));
var sa = n(ja, ma.x + 4, ma.y + 2, o(ja, "PLANTA HUMANIZADA"), "ESC 1:" + pa.escala), ta = k(ja);
var ua = ja.vista && ja.vista.visual ? u(ja, qa, pa.caixa, { y: B(ja, ta), den: pa.escala, semAcima: true, abaixo: ta > 0 ? 0.35 : null, semEmenda: ra.ambientes, filtro: x, ocultar: v(ja, ta) }) : null;
if (ua && ua.v.visual) {
ua.desenhar(ka);
la.calado(ka, function () { la.paredesPlanta(ka, qa, ra.paredes, "layout", ra.vaos); });
return ga(ja, ka, la, ma, qa, pa, ra);
}
var va = u(ja, qa, pa.caixa, { y: B(ja, ta), den: pa.escala, semAcima: true, so: /Doors|Windows|Curtain|Mullion|Panels|Stairs|Railing|Plumbing|Furniture|Casework|Appliance|SpecialityEquipment/i, filtro: x, ocultar: v(ja, ta) });
var wa = va ? ["#a5c78a", "#6f9455", "#c9d8b8", "#b9d6a1"] : ["#6aa84f", "#3f7a2c", "#b7c9a3", "#86bf67"];
if (oa.divisa) {
var xa = na.bbox(oa.divisa.pts);
void xa;
}
var ya = qa.alt > 0 ? [[qa.ox - 12, qa.oy - 12], [qa.ox + qa.larg + 12, qa.oy - 12], [qa.ox + qa.larg + 12, qa.oy + qa.alt + 12], [qa.ox - 12, qa.oy + qa.alt + 12]] : null;
if (ya && va) { var za = Math.min(qa.oy, Math.max(qa.oy - 12, ma.y + 2 + h(sa, 0) + 2)); ya[0][1] = za; ya[1][1] = za; }
if (ya) la.fundoPol(ka, ya, va ? "#f1f5ea" : "#e9f2dc", "ARQ-HUM");
f(oa.subregioes).forEach(function (Da) {
var Ea = Da.pts.map(function (La) { return qa.Pp(La); });
var Fa = Ea.map(function (La) { return La[0]; }), Ga = Ea.map(function (La) { return La[1]; });
if (Math.max.apply(null, Fa) < ya[0][0] || Math.min.apply(null, Fa) > ya[1][0] || Math.max.apply(null, Ga) < ya[0][1] || Math.min.apply(null, Ga) > ya[2][1]) return;
var Ha = Math.max(ya[0][0], Math.min.apply(null, Fa)), Ia = Math.min(ya[1][0], Math.max.apply(null, Fa)), Ja = Math.max(ya[0][1], Math.min.apply(null, Ga)), Ka = Math.min(ya[2][1], Math.max.apply(null, Ga));
la.fundoPol(ka, [[Ha, Ja], [Ia, Ja], [Ia, Ka], [Ha, Ka]], _(Da.material + " " + Da.nome), "ARQ-HUM");
da(ka, na, [[Ha, Ja], [Ia, Ja], [Ia, Ka], [Ha, Ka]], Da.material + " " + Da.nome, pa.k);
});
ra.ambientes.forEach(function (Da) { var Ea = Da.pts.map(function (Ga) { return qa.Pp(Ga); }), Fa = Da.piso + " " + Da.nome; la.fundoPol(ka, Ea, _(Fa), "ARQ-HUM"); da(ka, na, Ea, Fa, pa.k); });
ra.lajes.forEach(function (Da) {
if (ra.ambientes.some(function (Ea) { return na.pontoEmPol([Ea.cx, Ea.cz], Da.pts); })) return;
la.fundoPol(ka, Da.pts.map(function (Ea) { return qa.Pp(Ea); }), "#e4dcc9", "ARQ-HUM");
});
if (va) ra.paredes.forEach(function (Da) { la.fundoPol(ka, Da.pts.map(function (Ea) { return qa.Pp(Ea); }), Y.ceramica, "ARQ-HUM"); });
(la.cortarParedesNosVaos ? la.cortarParedesNosVaos(la.emendarParedes ? la.emendarParedes(ra.paredes) : ra.paredes, f(ra.vaos).map(function (Da) { var Ea = {}; Object.keys(Da).forEach(function (Fa) { Ea[Fa] = Da[Fa]; }); Ea.largura = (+Da.largura || 0) + 2 * (1.0 / pa.k) + 0.004; return Ea; })) : ra.paredes).forEach(function (Da) { la.fundoPol(ka, Da.pts.map(function (Ea) { var Fa = qa.Pp(Ea); return [Fa[0] + 1.0, Fa[1] + 1.0]; }), "#a8a8a8", "ARQ-HUM"); });
var Aa = va ? ra.vaos.filter(function (Da) { return !(h(Da.peitoril, 0) >= 1.2); }) : ra.vaos;
la.paredesPlanta(ka, qa, ra.paredes, "humanizada", Aa);
if (t(ja)) la.pilaresPlanta(ka, qa, ra.pilares, "humanizada");
if (va) la.calado(ka, function () { la.vaosPlanta(ka, qa, ra.vaos, m(ra.paredes), "humanizada"); });
else la.vaosPlanta(ka, qa, ra.vaos, m(ra.paredes), "humanizada");
var Ba = ra.moveis.filter(function (Da) { return !Da.simbolo; }), Ca = ra.moveis.filter(function (Da) { return !!Da.simbolo; });
Ba.forEach(function (Da) {
if (va && /mesa-(jantar|gourmet|bistro|reuniao)|guarda-sol|conjunto/i.test(g(Da.famId))) return;
var Ea = Da.pts.map(function (Fa) { return qa.Pp(Fa); });
la.fundoPol(ka, Ea.map(function (Fa) { return [Fa[0] + 0.7, Fa[1] + 0.7]; }), "#b9b9b9", "ARQ-HUM");
if (!f(Da.solidos).some(function (Fa) { return Fa.forma === "caixa" || Fa.forma === "cilindro"; })) la.fundoPol(ka, Ea, ba(Da, null), "ARQ-HUM");
});
la.moveisPlanta(ka, qa, Ba, { cheio: ba });
Ca.forEach(function (Da) {
var Ea = Math.cos(Da.rotY), Fa = Math.sin(Da.rotY), Ga = Da.simbolo || {};
function Ha(Ma, Na) { return qa.P(Da.x + Ma * Ea + Na * Fa, Da.z - Ma * Fa + Na * Ea); }
if (Ga.faixa) {
var Ia = Ga.faixa, Ja = (Ia.larg || 1) / 2, Ka = (Ia.prof || 1) / 2, La = [Ha(Ia.x - Ja, Ia.z - Ka), Ha(Ia.x + Ja, Ia.z - Ka), Ha(Ia.x + Ja, Ia.z + Ka), Ha(Ia.x - Ja, Ia.z + Ka)];
la.fundoPol(ka, La, /seixo|pedra/i.test(g(Da.famId)) ? "#d8d4c8" : "#86b863", "ARQ-HUM");
}
f(Ga.copa).forEach(function (Ma) {
var Na = Ha(Ma.x, Ma.z), Oa = Math.max(0.8, Ma.r * pa.k);
ka.add('<circle cx="' + la.n(Na[0] + 0.9) + '" cy="' + la.n(Na[1] + 0.9) + '" r="' + la.n(Oa) + '" fill="' + wa[2] + '" stroke="none" data-cam="ARQ-HUM"/>');
ka.add('<circle cx="' + la.n(Na[0]) + '" cy="' + la.n(Na[1]) + '" r="' + la.n(Oa) + '" fill="' + wa[0] + '" stroke="' + wa[1] + '" stroke-width="0.18" data-cam="ARQ-HUM"/>');
});
f(Ga.tronco).forEach(function (Ma) { var Na = Ha(Ma.x, Ma.z); ka.add('<circle cx="' + la.n(Na[0]) + '" cy="' + la.n(Na[1]) + '" r="' + la.n(Math.max(0.4, Ma.r * pa.k)) + '" fill="#7a5a3a" stroke="none" data-cam="ARQ-HUM"/>'); });
});
f(oa.componentes).forEach(function (Da) {
var Ea = qa.P(Da.x, Da.z), Fa = Math.max(1.6, Math.min(8, Math.max(Da.altura, 1) * 0.28 * pa.k));
if (Ea[0] < ya[0][0] || Ea[0] > ya[1][0] || Ea[1] < ya[0][1] || Ea[1] > ya[2][1]) return;
ka.add('<circle cx="' + la.n(Ea[0] + 0.9) + '" cy="' + la.n(Ea[1] + 0.9) + '" r="' + la.n(Fa) + '" fill="' + wa[2] + '" stroke="none" data-cam="ARQ-HUM"/>');
ka.add('<circle cx="' + la.n(Ea[0]) + '" cy="' + la.n(Ea[1]) + '" r="' + la.n(Fa) + '" fill="' + wa[0] + '" stroke="' + wa[1] + '" stroke-width="0.18" data-cam="ARQ-HUM"/>');
ka.add('<circle cx="' + la.n(Ea[0] - Fa * 0.25) + '" cy="' + la.n(Ea[1] - Fa * 0.25) + '" r="' + la.n(Fa * 0.55) + '" fill="' + wa[3] + '" stroke="none" data-cam="ARQ-HUM"/>');
ka.ponto(Ea[0], Ea[1], 0.35, "#5b3a1e");
});
if (va) va.desenhar(ka, { humanizada: true });
return ga(ja, ka, la, ma, qa, pa, ra);
}
function ga(ja, ka, la, ma, na, oa, pa) {
var qa = la.rotulosAmbientes(ka, na, pa.ambientes, { completo: false });
if (qa.length) ja.avisos.push("Humanizada: sem lugar livre para o nome de " + qa.join(", ") + ".");
var ra = na.oy + na.alt + 14;
la.norte(ka, ma.x + 20, ra + 2, ja.dados.terreno.norte, 7);
la.escalaGrafica(ka, ma.x + 50, ra + 4, oa.k, oa.k * 5 >= 12 ? 5 : 10);
return { escala: "1:" + oa.escala, M: na };
}
function ha(ja, ka, la) { return ja && ja.K && ja.K.norteAposEscala ? ka.x + Math.max(82, 18 + la.k * (la.k * 5 >= 12 ? 5 : 10)) : ka.x + 82; }
var ia = { pavDoForro: N, xNorte: ha, planta: F, situacao: V, cobertura: M, forro: O, paginacao: Q, humanizada: fa, desenharTelhado: I, setasCaimento: J,
listas: l, escadas: C, vazios: D, corPiso: _, PALETA: Y, FASES_MODO: j, porId: m };
a.ArqPlantas = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
