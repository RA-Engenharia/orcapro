/*RA:e9a9133d8467ca3ac0c8527a511b344d:ee652c17036eba3015b9c9523b1f922f*/
(function (a) {
"use strict";
function b(na, oa) {
if (a[na]) return a[na];
if (typeof require === "function") { try { return require(oa); } catch (pa) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqInteriores", "./arqinteriores.js"); }
function e() { return b("ArqQuadros", "./arqquadros.js"); }
function f() { return b("AcoPranchas", "./acopranchas.js"); }
function g() { return b("ArqGeo", "./arqgeo.js"); }
function h(na) { return Array.isArray(na) ? na : []; }
function i(na) { return na == null ? "" : String(na); }
function j(na, oa) { var pa = Number(na); return na != null && na !== "" && isFinite(pa) ? pa : oa; }
function k(na) { return (typeof na === "number" && isFinite(na)) ? String(Math.round(na * 1000) / 1000) : "NaN"; }
function l(na, oa) { if (na == null || !isFinite(na)) return "-"; return (Math.round(na * Math.pow(10, oa)) / Math.pow(10, oa)).toFixed(oa).replace(".", ","); }
function m(na) { var oa = i(na); return oa.normalize ? oa.normalize("NFD").replace(/[̀-ͯ]/g, "") : oa; }
function n(na) { return i(na).toUpperCase(); }
var o = "#c00000", p = "#C50606";
var q = { escalas: [25, 30, 40, 50, 60, 75, 100], porPagina: 4, hCabecalho: 38 };
function r(na) {
var oa = m(na).toLowerCase();
if (/pintur|tinta|latex|acril|massa/.test(oa)) return "PT";
if (/ceram|porcelan|azulej|pastilha|revestiment/.test(oa)) return "CR";
if (/madeira|laminad|vinilic|piso/.test(oa)) return "PI";
if (/gesso|forro|pvc/.test(oa)) return "FR";
return "AC";
}
function s(na) {
var oa = {}, pa = {}, qa = [];
function ra(sa) {
var ta = m(sa).trim().toLowerCase(); if (!ta) return;
if (pa[ta]) return;
var ua = r(sa); oa[ua] = (oa[ua] || 0) + 1; pa[ta] = ua + oa[ua]; qa.push({ chave: ta, codigo: pa[ta], texto: n(sa).trim() });
}
h(na && na.ambientes).forEach(function (sa) { if (sa.status !== "demolido") { ra(sa.parede); ra(sa.piso); ra(sa.forro); } });
return { mapa: pa, lista: qa, de: function (sa) { return pa[m(sa).trim().toLowerCase()] || ""; } };
}
function t(na, oa) {
var pa = d(); if (!pa) return null;
var qa = {}; Object.keys(na).forEach(function (wa) { qa[wa] = na[wa]; });
var ra = {}; Object.keys(oa).forEach(function (wa) { ra[wa] = oa[wa]; }); ra.todasParedes = true;
var sa = pa.analisar(qa, ra), ta = pa._int;
var ua = ta.rodapeAltura(oa), va = i(oa.rodape).trim().replace(/^rodap[eé]\s*/i, "").replace(/\s*h\s*=?\s*\d+(?:[.,]\d+)?\s*cm/i, "").trim();
h(sa && sa.vistas).forEach(function (wa) {
wa.tituloEmbaixo = true;
wa.humano = { corParede: ta.corDeTexto(oa.parede), rodapeTxt: ua > 0.01 ? "RODAPÉ" + (va ? " " + va : "") + " H = " + Math.round(ua * 100) + " cm" : "" };
});
return sa;
}
function u(na, oa, pa, qa) { return { cols: oa, rows: pa, cw: (na.w - 8) / oa, ch: (na.h - (qa || q.hCabecalho) - 6) / pa }; }
function v(na, oa, pa) {
var qa = d()._int, ra = 1000 / oa, sa;
for (sa = 0; sa < na.length; sa++) { var ta = qa.medirVista(na[sa], ra); if (ta.w > pa.cw - 2 || ta.h > pa.ch - 3) return false; }
return true;
}
var w = [[2, 2], [2, 1], [1, 2]];
function x(na, oa, pa) {
var qa, ra;
for (qa = 0; qa < q.escalas.length; qa++) for (ra = 0; ra < w.length; ra++) {
var sa = w[ra];
if (v(na, q.escalas[qa], u(oa, sa[0], sa[1], pa))) return { cols: sa[0], rows: sa[1], por: sa[0] * sa[1], den: q.escalas[qa] };
}
for (qa = 0; qa < q.escalas.length; qa++) if (v(na, q.escalas[qa], u(oa, 1, 1, pa))) return { cols: 1, rows: 1, por: 1, den: q.escalas[qa] };
return { cols: 2, rows: 2, por: 4, den: q.escalas[q.escalas.length - 1] };
}
var y = 4;
function z(na, oa, pa, qa) {
var ra = 0, sa, ta = 0;
for (sa = 0; sa < na.linhas.length; sa++) ra += na.linhas[sa].it.length;
if (ra >= 4) return -1;
function ua(wa, xa) { var ya = 0, za; for (za = 0; za < na.linhas.length; za++) ya += (za ? y : 0) + (za === wa ? xa : na.linhas[za].h); return ya; }
for (sa = 0; sa < na.linhas.length; sa++) {
var va = na.linhas[sa]; ta += (sa ? y : 0) + va.h;
if (va.w + y + oa.w <= pa && ua(sa, Math.max(va.h, oa.h)) <= qa) return sa;
}
return ta + y + oa.h <= qa ? na.linhas.length : -1;
}
function A(na, oa, pa, qa) {
if (qa === na.linhas.length) na.linhas.push({ it: [], w: 0, h: 0 });
var ra = na.linhas[qa]; ra.w += (ra.it.length ? y : 0) + pa.w; ra.h = Math.max(ra.h, pa.h); ra.it.push(oa);
}
function B(na, oa, pa, qa) {
var ra = [];
oa.forEach(function (sa) {
var ta = na[sa], ua, va = -1, wa;
if (oa.ordenado) { wa = ra[ra.length - 1]; if (wa) va = z(wa, ta, pa, qa); if (va < 0) { wa = null; } }
else for (ua = 0; ua < ra.length && va < 0; ua++) { va = z(ra[ua], ta, pa, qa); if (va >= 0) wa = ra[ua]; }
if (va < 0 || !wa) { wa = { linhas: [] }; ra.push(wa); va = 0; }
A(wa, sa, ta, va);
});
return ra;
}
function C(na, oa, pa) {
var qa = d()._int, ra = oa.w - 8, sa = oa.y + oa.h - (oa.y + pa + 6), ta = na.length, ua, va, wa = null;
for (ua = 0; ua < q.escalas.length; ua++) {
var xa = 1000 / q.escalas[ua], ya = na.map(function (Ga) { return qa.medirVista(Ga, xa); });
if (!ya.every(function (Ga) { return Ga.w <= ra - 2 && Ga.h <= sa - 3; })) continue;
var za = []; for (va = 0; va < ta; va++) za.push(va);
var Aa = za.slice(); Aa.ordenado = true;
var Ba = za.slice().sort(function (Ga, Ha) { return ya[Ha].w - ya[Ga].w || Ga - Ha; });
var Ca = B(ya, Aa, ra, sa), Da = B(ya, Ba, ra, sa), Ea = Da.length < Ca.length ? Da : Ca;
var Fa = { den: q.escalas[ua], pgs: Ea.map(function (Ga) { var Ha = []; Ga.linhas.forEach(function (Ia) { Ia.it.sort(function (Ja, Ka) { return Ja - Ka; }); }); Ga.linhas.forEach(function (Ia) { Ha = Ha.concat(Ia.it); }); return { linhas: Ga.linhas.map(function (Ia) { return Ia.it.slice(); }), idx: Ha, min: Math.min.apply(null, Ha) }; }) };
Fa.pgs.sort(function (Ga, Ha) { return Ga.min - Ha.min; });
if (Fa.pgs.length <= Math.ceil(ta / 2)) return Fa;
if (!wa) wa = Fa;
}
return wa;
}
function D(na, oa) {
var pa = [], qa = oa || na.A;
h(na.dados.ambientes).forEach(function (ra) {
if (ra.status === "demolido" || h(ra.pts).length < 3) return;
var sa = t(na, ra);
if (!sa || !sa.vistas.length) return;
var ta = _(na, ra) ? $(na, ra) : null, ua = ta && ta.linhas.length ? Math.max(q.hCabecalho, ta.h + 8) : q.hCabecalho;
var va = sa.vistas, wa = C(va, qa, ua), xa = x(va, qa, ua), ya = wa ? wa.pgs.length : Math.ceil(va.length / xa.por), za;
if (!wa) { for (za = 0; za < ya; za++) pa.push({ id: "vistas-int-" + ra.id + (ya > 1 ? "-" + (za + 1) : ""), amb: ra, nome: n(ra.nome), an: sa, vistas: va.slice(za * xa.por, (za + 1) * xa.por), parte: za + 1, partes: ya, cols: xa.cols, rows: xa.rows, den: xa.den, por: xa.por, hCab: ua, det: za === 0 ? ta : null, molhada: !!ta }); return; }
wa.pgs.forEach(function (Aa, Ba) {
var Ca = {}; Aa.idx.forEach(function (Da, Ea) { Ca[Da] = Ea; });
pa.push({ id: "vistas-int-" + ra.id + (ya > 1 ? "-" + (Ba + 1) : ""), amb: ra, nome: n(ra.nome), an: sa, vistas: Aa.idx.map(function (Da) { return va[Da]; }), nums: Aa.idx.map(function (Da) { return Da + 1; }),
arranjo: Aa.linhas.map(function (Da) { return Da.map(function (Ea) { return Ca[Ea]; }); }), parte: Ba + 1, partes: ya, cols: Math.max.apply(null, Aa.linhas.map(function (Da) { return Da.length; })), rows: Aa.linhas.length, den: wa.den, por: Aa.idx.length, hCab: ua, det: Ba === 0 ? ta : null, molhada: !!ta });
});
});
return pa;
}
function E(na) { return (na > 0.0005 ? "+" : (na < -0.0005 ? "-" : "±")) + l(Math.abs(na), 2); }
function F(na, oa, pa, qa, ra) {
var sa = na.E.T, ta = c(), ua = n(qa.nome), va = ta.largTexto(ua, sa.tabelaCab * 1.05), wa = Math.max(va + 2, 46), xa = sa.tabela * 1.35;
na.linha(oa, pa, oa + wa, pa, "ARQ-FINA");
na.texto(oa + wa / 2, pa + sa.tabelaCab * 1.2, ua, sa.tabelaCab * 1.05, { al: "C" });
var ya = pa + sa.tabelaCab * 1.2 + 2.2, za = ra.de(qa.piso) || "-", Aa = ra.de(qa.forro) || "-";
na.ret(oa, ya, wa, xa * 2 + 1.2, "ARQ-TABELA"); na.linha(oa + wa / 2, ya, oa + wa / 2, ya + xa, "ARQ-TABELA"); na.linha(oa, ya + xa, oa + wa, ya + xa, "ARQ-TABELA");
na.texto(oa + wa / 4, ya + xa * 0.74, za, sa.tabela, { al: "C" }); na.texto(oa + 3 * wa / 4, ya + xa * 0.74, Aa, sa.tabela, { al: "C" });
na.texto(oa + wa / 2, ya + xa + xa * 0.78 + 0.4, "H = " + Math.round(j(qa.pe, 0) * 100) + "cm   A = " + l(j(qa.area, 0), 2) + " m²", sa.tabela, { al: "C" });
var Ba = ya + xa * 2 + 1.2 + 5.6, Ca = 2.2;
na.circ(oa + wa / 2 - 6, Ba, Ca, "ARQ-SIMBOLO");
na.add('<path d="M ' + k(oa + wa / 2 - 6) + "," + k(Ba) + " L " + k(oa + wa / 2 - 6 + Ca) + "," + k(Ba) + " A " + k(Ca) + " " + k(Ca) + " 0 0 1 " + k(oa + wa / 2 - 6) + "," + k(Ba + Ca) + ' Z" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
na.add('<path d="M ' + k(oa + wa / 2 - 6) + "," + k(Ba) + " L " + k(oa + wa / 2 - 6 - Ca) + "," + k(Ba) + " A " + k(Ca) + " " + k(Ca) + " 0 0 1 " + k(oa + wa / 2 - 6) + "," + k(Ba - Ca) + ' Z" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
na.texto(oa + wa / 2 - 2.6, Ba + sa.tabela * 0.36, E(j(qa.base, 0)), sa.tabela);
return { w: wa, h: (Ba + Ca) - pa };
}
function G(na, oa, pa, qa) {
var ra = na.E.T, sa = 4.2;
na.poli([[oa - sa, pa], [oa + sa, pa], [oa, pa + sa * 1.5]], "ARQ-LIDER", true);
na.texto(oa, pa + sa * 0.74, qa, ra.nota * 0.8, { al: "C" });
}
function H(na, oa, pa, qa, ra, sa) {
var ta = [0.5, 0.35, 0.65, 0.2, 0.8, 0.12, 0.88], ua = [0.2, 0.35, 0.5], va, wa, xa = 4.6;
for (wa = 0; wa < ua.length; wa++) for (va = 0; va < ta.length; va++) {
var ya = oa + ra * ta[va], za = pa + (qa - pa) * ua[wa];
if (na.livre([ya - xa - 0.3, za - 0.4, ya + xa + 0.3, za + xa * 1.5 + 0.8], 0.2)) { G(na, ya, za, sa); return true; }
}
for (wa = 0; wa < 14; wa++) for (va = 0; va < 24; va++) {
var Aa = oa + ra * (0.04 + 0.92 * va / 23), Ba = pa + (qa - pa) * (0.06 + 0.78 * wa / 13);
if (na.livre([Aa - xa - 0.3, Ba - 0.4, Aa + xa + 0.3, Ba + xa * 1.5 + 0.8], 0.2)) { G(na, Aa, Ba, sa); return true; }
}
return false;
}
function I(na, oa, pa, qa, ra) {
var sa = na.E.T, ta = [0.5, 0.25, 0.75, 0.1, 0.9, 0.38, 0.62], ua, va = 15, wa = 3.4, xa = E(j(ra.base, 0));
for (ua = 0; ua < ta.length; ua++) {
var ya = oa + qa * ta[ua] - va / 2, za = pa - 3.6;
if (ya < oa + 1 || ya + va > oa + qa - 1) continue;
if (na.livre([ya - 0.3, za - 0.6, ya + va + 0.3, pa - 0.8], 0.2)) {
na.cheio([[ya + 1.6, za + 0.4], [ya + 3.4, za + 0.4], [ya + 2.5, pa - 0.1]], "#000");
na.texto(ya + 4.4, pa - 1.6, xa, sa.nota * 0.9);
return true;
}
}
return false;
}
function J(na) {
var oa = na.L * na.H; h(na.vaos).forEach(function (pa) { oa -= (pa.u1 - pa.u0) * (Math.min(pa.y1, na.H) - Math.max(pa.y0, 0)); });
return Math.max(0, oa);
}
function K(na, oa, pa) {
var qa = d()._int, ra, sa;
for (ra = 0; ra < q.escalas.length; ra++) {
var ta = 1000 / q.escalas[ra], ua = true;
for (sa = 0; sa < na.length; sa++) { var va = qa.medirVista(na[sa], ta); if (va.w > oa || va.h > pa) { ua = false; break; } }
if (ua) return q.escalas[ra];
}
return q.escalas[q.escalas.length - 1];
}
function L(na, oa, pa, qa, ra, sa) {
var ta = na.E.T, ua = c(), va = n(ra.nome), wa = "A = " + l(j(ra.area, 0), 2) + " m²", xa = Math.max(ua.largTexto(va, ta.nota * 1.1), ua.largTexto(wa, ta.nota)) + 2, ya = ta.nota * 1.1 + ta.nota * 1.4 + 1.4;
var za = [0.5, 0.3, 0.7, 0.15, 0.85, 0.4, 0.6, 0.22, 0.78], Aa = [5.2, 9, 14, 20, 28, 38], Ba, Ca;
for (Ca = 0; Ca < Aa.length; Ca++) for (Ba = 0; Ba < za.length; Ba++) {
var Da = oa + qa * za[Ba], Ea = Da - xa / 2, Fa = pa - Aa[Ca];
if (Ea < oa + 1 || Ea + xa > oa + qa - 1 || Fa - ya < pa - sa + 4) continue;
if (na.livre([Ea - 0.4, Fa - ya - 0.4, Ea + xa + 0.4, Fa + 0.6], 0.2)) {
na.linha(Ea, Fa - ya, Ea + xa, Fa - ya, "ARQ-FINA");
na.texto(Da, Fa - ta.nota * 1.5 - 0.2, va, ta.nota * 1.1, { al: "C" }); na.texto(Da, Fa - 0.2, wa, ta.nota, { al: "C" });
return true;
}
}
return false;
}
function M(na, oa, pa, qa, ra) {
var sa = na.E.T, ta = e();
var ua = ra.linhas.map(function (va) { return [va.nome, va.af, va.aq, va.es]; });
return ta.tabela(na, oa, pa, qa, "DET. INSTALAÇÕES", [{ t: "LOUÇA / PONTO", f: 3.2, al: "E" }, { t: ["ÁGUA FRIA", "AF (cm)"], f: 1, al: "C" }, { t: ["ÁGUA QUENTE", "AQ (cm)"], f: 1, al: "C" }, { t: ["ESGOTO", "ES (cm)"], f: 1, al: "C" }], ua);
}
function N(na, oa, pa) {
var qa = na.A, ra = oa.E.T, sa = d()._int, ta = c(), ua = s(na.dados), va = pa.amb;
var wa = F(oa, qa.x + 4, qa.y + 2, va, ua), xa = qa.x + 4 + Math.max(wa.w, 46) + 14, ya = qa.y + 2, za = qa.x + qa.w - xa - 4;
var Aa = Math.min(za, 150), Ba = xa;
oa.texto(Ba, ya + ra.tabelaCab * 0.8, (pa.pag ? "LEGENDA REVESTIMENTO PAREDE" : "LEGENDA PINTURA PAREDE"), ra.tabelaCab, { peso: 0.2 });
var Ca = ya + ra.tabelaCab * 1.5 + 1.4, Da = va.parede ? n(va.parede) : "", Ea = ua.de(va.parede), Fa = pa.pag || null, Ga = sa.corDeTexto(va.parede);
oa.fundo(Ba, Ca, 9, 5, Ga || "#f2f2f2"); oa.ret(Ba, Ca, 9, 5, "ARQ-TABELA"); if (!Ga) oa.linha(Ba, Ca + 5, Ba + 9, Ca, "ARQ-FINA");
if (Fa) {
oa.texto(Ba + 11, Ca + 2, Ea + "  " + Da + "  -  PEÇA " + Fa.a + " x " + Fa.b + " cm", ra.tabela);
oa.texto(Ba + 11, Ca + 5.2, "JUNTA / COR / MARCA / REF.: informe (o modelo só traz o texto do acabamento)", ra.tabela * 0.9, { cor: o });
} else if (Da) {
oa.texto(Ba + 11, Ca + 2, Ea + "  " + Da, ra.tabela);
oa.texto(Ba + 11, Ca + 5.2, (Ga ? "" : "COR / ") + "MARCA / REF.: informe (o modelo só traz o texto do acabamento)", ra.tabela * 0.9, { cor: o });
} else oa.texto(Ba + 11, Ca + 3.4, "ACABAMENTO DE PAREDE: informe", ra.tabela, { cor: o });
var Ha = 0; h(pa.an && pa.an.vistas ? pa.an.vistas : pa.vistas).forEach(function (Wa) { Ha += J(Wa); });
var Ia = Da ? [[Ea, Da, l(Ha, 2)]] : [[{ t: "informe", cor: o }, "", l(Ha, 2)]];
if (Fa) e().tabela(oa, Ba, Ca + 12.5, Math.min(Aa, 150), "QUADRO DE PAGINAÇÃO DE PAREDE", [{ t: "CÓDIGO", f: 0.9, al: "E" }, { t: "ESPECIFICAÇÃO", f: 3, al: "E" }, { t: ["PEÇA", "cm"], f: 1, al: "C" }, { t: ["ÁREA", "m²"], f: 0.9, al: "D" }, { t: ["PEÇAS", "(sem perda)"], f: 1.2, al: "D" }], [[Ea, Da, Fa.a + " x " + Fa.b, l(Ha, 2), String(Math.ceil(Ha / (Fa.a * Fa.b / 10000) - 1e-9))]]);
if (Fa) f().quebrar("OBS.: ADICIONAR PERCENTUAL DE PERDA NA SOMA DA COMPRA DE MATERIAL. PAGINAÇÃO COM JUNTAS AMARRADAS EM 1/2 PEÇA, LADO MAIOR NA HORIZONTAL, 1ª PEÇA INTEIRA NO PISO, NO CANTO ESQUERDO DA VISTA: CONFERIR NA OBRA.", ra.nota, Math.max(40, qa.x + qa.w - Ba - 158)).forEach(function (Wa, Xa) { oa.texto(Ba + 156, Ca + 18 + Xa * ra.nota * 1.4, Wa, ra.nota); });
else e().tabela(oa, Ba, Ca + 12.5, Math.min(Aa, 130), "QUADRO DE REVESTIMENTOS", [{ t: "CÓDIGO", f: 1, al: "E" }, { t: "ESPECIFICAÇÃO", f: 3.4, al: "E" }, { t: ["ÁREA", "m²"], f: 1, al: "D" }], Ia);
if (pa.det && pa.det.linhas.length) {
var Ja = Ba + Math.min(Aa, 150) + 12, Ka = Math.min(150, qa.x + qa.w - Ja - 4);
if (Ka >= 80) M(oa, Ja, ya, Ka, pa.det); else na.avisos.push("Página " + (na.def && na.def.numero) + " (" + pa.nome + "): sem largura para o DET. INSTALAÇÕES.");
}
var La = qa.y + (pa.hCab || q.hCabecalho) + 6, Ma = null;
if (pa.arranjo) {
Ma = []; var Na = La;
pa.arranjo.forEach(function (Wa) {
var Xa = qa.x + 4, Ya = 0;
Wa.forEach(function (Za) { var _a = sa.medirVista(pa.vistas[Za], 1000 / pa.den); Ma[Za] = { x: Xa, y: Na }; Xa += _a.w + y; Ya = Math.max(Ya, _a.h); });
Na += Ya + y;
});
}
var Oa = Math.min(pa.cols || 2, pa.vistas.length), Pa = Math.max(pa.rows || 1, Math.ceil(pa.vistas.length / Oa)), Qa = (qa.w - 8) / Oa, Ra = (qa.y + qa.h - La) / Pa, Sa = pa.den || K(pa.vistas, Qa - 2, Ra - 3), Ta = 1000 / Sa;
var Ua = 0, Va = pa.por || pa.vistas.length;
pa.vistas.forEach(function (Wa, Xa) {
Wa.prefixoTitulo = pa.nome; if (Fa) Wa.sufixoTitulo = "PAGINAÇÃO";
var Ya = pa.nums ? pa.nums[Xa] : Xa + 1 + ((pa.parte || 1) - 1) * Va;
Wa.tituloVista = "VISTA " + (Ya < 10 ? "0" : "") + Ya + " - " + pa.nome + (Fa ? " - PAGINAÇÃO" : "");
var Za = oa.s.length;
var _a = Xa % Oa, $a = Math.floor(Xa / Oa), ab = sa.medirVista(Wa, Ta), bb = Ma ? Ma[Xa].x : qa.x + 4 + _a * Qa, cb = Ma ? Ma[Xa].y : La + $a * Ra;
var db = bb + ab.nt.wE + ab.cotaW, eb = sa.desenharVista(na, Wa, db, cb, ab, Xa + 1, pa.an), fb = eb.Ypiso - Wa.H * Ta;
I(oa, db, eb.Ypiso, Wa.L * Ta, va);
L(oa, db, eb.Ypiso, Wa.L * Ta, va, Wa.H * Ta);
if (Fa) S(oa, db, fb, eb.Ypiso, Wa, Ta, Fa, Za);
if (Ea && !H(oa, db, fb, eb.Ypiso, Wa.L * Ta, Ea)) { Ua++; na.avisos.push("Página " + (na.def && na.def.numero) + ": sem lugar livre para o triângulo de revestimento da vista " + Wa.letra + " de " + pa.nome + "."); }
});
if (pa.vistas.some(function (Wa) { return Wa.vaos.some(function (Xa) { return Xa.tipo === "porta" && !/correr/i.test(i(Xa.famId) + " " + i(Xa.nome)); }); })) na.avisos.push("Página " + (na.def && na.def.numero) + " (" + pa.nome + "): o sentido de abertura das portas (V tracejado) está com a dobradiça à esquerda: o modelo não traz o lado, conferir.");
void ta; void Ua; void g;
return { escala: "1:" + Sa, den: Sa, etiqueta: wa, codigos: ua.lista, quadro: { codigo: Ea, area: Ha } };
}
var O = /cer[aâ]mic|porcelanat|azulej|pastilha|revestiment/i;
function P(na) {
na = m(i(na)); var oa = /(\d{2,3})\s*[x×]\s*(\d{2,3})/i.exec(na);
if (!oa || !O.test(na)) return null;
var pa = Number(oa[1]), qa = Number(oa[2]); if (!(pa >= 5 && qa >= 5)) return null;
return { a: Math.max(pa, qa), b: Math.min(pa, qa) };
}
function Q(na, oa) {
var pa = [];
D(na, oa).forEach(function (qa) {
var ra = i(qa.amb.parede); if (!O.test(m(ra))) return;
var sa = P(ra);
if (!sa) { na.avisos.push("Paginação de parede de " + qa.nome + ": o modelo não traz a medida da peça (\"" + ra + "\"): informe (ex.: 30x60)."); return; }
pa.push({ id: "pag-parede-" + qa.id.replace(/^vistas-int-/, ""), amb: qa.amb, nome: qa.nome, an: qa.an, vistas: qa.vistas, nums: qa.nums, arranjo: qa.arranjo, parte: qa.parte, partes: qa.partes, cols: qa.cols, rows: qa.rows, den: qa.den, por: qa.por, hCab: qa.hCab, pag: sa });
});
return pa;
}
function R(na, oa, pa, qa, ra) {
var sa = qa - oa, ta = ra - pa, ua = Math.sqrt(sa * sa + ta * ta) || 1, va = sa / ua, wa = ta / ua;
na.linha(oa, pa, qa, ra, "ARQ-SIMBOLO");
na.cheio([[qa, ra], [qa - va * 2 - wa * 0.8, ra - wa * 2 + va * 0.8], [qa - va * 2 + wa * 0.8, ra - wa * 2 - va * 0.8]], "#000");
}
function S(na, oa, pa, qa, ra, sa, ta, ua) {
var va = na.E.T, wa = ta.a / 100 * sa, xa = ta.b / 100 * sa, ya = ra.L * sa, za = qa - pa, Aa = na.s.length, Ba, Ca, Da;
if (!(wa > 1.2 && xa > 1.2)) return;
Da = Math.ceil(za / xa - 1e-9);
for (Ba = 0; Ba < Da; Ba++) {
var Ea = qa - Ba * xa, Fa = Math.max(pa, Ea - xa), Ga = (Ba % 2) * wa / 2;
if (Ba > 0) na.linha(oa, Ea, oa + ya, Ea, "ARQ-HACHURA", ' data-pag="1"');
for (Ca = (Ga > 0 ? -1 : 0); oa + Ga + Ca * wa < oa + ya - 0.05; Ca++) { var Ha = oa + Ga + Ca * wa; if (Ha > oa + 0.05) na.linha(Ha, Fa, Ha, Ea, "ARQ-HACHURA", ' data-pag="1"'); }
}
var Ia = na.s.splice(Aa); na.s.splice.apply(na.s, [ua, 0].concat(Ia));
var Ja = Math.min(wa, ya), Ka = oa, La = qa - xa;
na.fundo(Ka, La, Ja, xa, "#c8c8c8"); na.ret(Ka, La, Ja, xa, "ARQ-PAREDE");
na.add('<circle cx="' + k(Ka + 1.4) + '" cy="' + k(qa - 1.4) + '" r="0.8" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
R(na, Ka + 1.4, qa - 1.4, Ka + Math.min(9, Ja - 1.5), qa - 1.4); R(na, Ka + 1.4, qa - 1.4, Ka + 1.4, qa - Math.min(9, xa - 1.5));
na.texto(Ka + Ja / 2, La + xa / 2 + 0.8, ta.a + " x " + ta.b, va.nota * 0.85, { al: "C", cor: o });
var Ma = "INÍCIO DA PAGINAÇÃO", Na = c().largTexto(Ma, va.nota), Oa;
for (Oa = La - 3; Oa > pa + 6; Oa -= 3.6) if (na.livre([oa + 1.5, Oa - 3.2, oa + 3 + Na + 0.6, Oa + 1], 0.2)) { na.texto(oa + 3, Oa, Ma, va.nota); break; }
}
var T = /banheir|banho|\bb?wc\b|lavabo|sanit[aá]rio|toalete|cozinha|lavander|[áa]rea de servi[cç]o|a\.? ?servi[cç]o/i;
var U = /bacia|vaso.?sanit[aá]ri|sanit[aá]rio|lavat[oó]rio|chuveiro|ducha|ra-banho-box|box.?(de )?(vidro|banho|chuveiro)|mict[oó]rio|bid[eê]/i;
var V = /\bpia\b|cozinha|bebedouro/i;
var W = /bacia|vaso|lavat[oó]rio|chuveiro|ducha|mict[oó]rio|bid[eê]|tanque|torneira|\bpia\b|cuba|bancada|lavadora|m[aá]quina de lavar/i;
var X = /lavadora|m[aá]quina de lavar|lava.?(e )?seca/i;
function Y(na, oa) {
var pa = na.modelo, qa = b("BimInst", "./biminst.js") || b("BIMInst", "./biminst.js");
if (!pa || !qa || !qa.conectoresDe || typeof pa.avaliarFam !== "function") return false;
var ra = h(pa.estado && pa.estado.familias).filter(function (ta) { return String(ta.id) === String(oa.id); })[0];
if (!ra) return false;
try { var sa = pa.avaliarFam(ra.famId, ra.tipoId, ra.inst); return h(sa ? qa.conectoresDe(sa, ra) : []).some(function (ta) { return ta && (ta.sistema === "agua_fria" || ta.sistema === "agua_quente" || ta.sistema === "esgoto"); }); } catch (ta) { return false; }
}
function Z(na, oa, pa) {
if (na.movelNoAmbiente(oa, pa)) return true;
if (!oa || oa.status === "demolido" || !/^hid-/.test(i(oa.famId)) || h(oa.pts).length < 3) return false;
if (oa.pav != null && pa.pav != null && oa.pav !== pa.pav) return false;
return g().pontoEmPol(g().centroide(oa.pts), pa.pts);
}
function _(na, oa) {
if (T.test(i(oa.nome))) return true;
var pa = d() && d()._int; if (!pa) return false;
return h(na.dados.moveis).some(function (qa) {
if (qa.status === "demolido" || !Z(pa, qa, oa)) return false;
var ra = m(i(qa.famId) + " " + i(qa.nome));
return U.test(ra) || (!V.test(ra) && W.test(ra) && !X.test(ra) && Y(na, qa));
});
}
function $(na, oa) {
var pa = na.modelo, qa = b("BimInst", "./biminst.js"), ra = d() && d()._int, sa = { linhas: [], h: 0, ok: false };
if (!pa || !qa || !qa.conectoresDe || typeof pa.avaliarFam !== "function" || !ra) return sa;
var ta = h(pa.estado && pa.estado.familias), ua = {}; ta.forEach(function (va) { ua[String(va.id)] = va; });
h(na.dados.moveis).forEach(function (va) {
if (va.status === "demolido" || !ra.movelNoAmbiente(va, oa) || !W.test(m(i(va.famId) + " " + i(va.nome))) || /marm|marmoraria/.test(m(i(va.famId)))) return;
var wa = ua[String(va.id)], xa = null, ya = [];
try { xa = wa ? pa.avaliarFam(wa.famId, wa.tipoId, wa.inst) : null; ya = xa ? qa.conectoresDe(xa, wa) : []; } catch (Da) { ya = []; }
var za = { agua_fria: null, agua_quente: null, esgoto: null };
ya.forEach(function (Da) { if (Da.sistema in za && isFinite(Da.y)) { var Ea = Math.round((Da.y - j(oa.base, 0)) * 100); if (za[Da.sistema] == null) za[Da.sistema] = Ea; } });
var Aa = { t: "informe", cor: o }, Ba = !ya.length;
function Ca(Da) { return Ba ? Aa : (Da == null ? "-" : String(Da)); }
sa.linhas.push({ nome: n(va.nome), af: Ca(za.agua_fria), aq: Ca(za.agua_quente), es: Ca(za.esgoto) });
});
if (sa.linhas.length) { sa.ok = true; sa.h = 6 + 8 + sa.linhas.length * 4.6; }
return sa;
}
var aa = [["LOUÇAS", "LC"], ["METAIS", "MT"], ["RALOS", "RL"], ["MARMORARIA", "MM"], ["VIDROS E ESPELHOS", "VD"], ["ELETRODOMÉSTICOS", "ED"]];
function ba(na) { return na == null || !isFinite(na) ? "" : String(Math.round(na * 1000) / 10).replace(".", ","); }
function ca(na, oa) { var pa = na.valores ? na.valores[oa] : null; return pa == null || pa === "" ? null : pa; }
function da(na, oa, pa, qa) { var ra = [oa, pa, qa].map(function (sa) { return sa ? ca(na, sa) : null; }).filter(function (sa) { return typeof sa === "number"; }); return ra.length ? ra.map(ba).join(" x ") + " cm" : ""; }
function ea(na) {
var oa = ca(na, "Fabricante"), pa = ca(na, "Codigo"), qa = ca(na, "Material");
return [oa ? n(oa) : "", pa ? "COD. " + n(pa) : "", qa ? n(qa) : ""].filter(Boolean).join(", ");
}
function fa(na) {
var oa = m(i(na.famId) + " " + i(na.nome)).toLowerCase(), pa = [], qa = { t: "informe", cor: o }, ra = n(na.nome);
function sa(Aa) { var Ba = ca(na, Aa); return Ba == null ? "" : n(Ba); }
if (/bancada|tampo/.test(oa)) {
var ta = sa("Material_tampo") || sa("Tampo"), ua = da(na, "Comprimento", "Profundidade");
pa.push({ g: "MARMORARIA", nome: "BANCADA", espec: ta ? ("TAMPO " + ta + (ua ? ", " + ua : "")) : qa, qtd: 1 });
var va = ca(na, "Cubas"); if (typeof va === "number" ? va > 0 : ca(na, "Com_cuba") === true) pa.push({ g: "LOUÇAS", nome: "CUBA", espec: (sa("Cuba") ? sa("Cuba") + " - " : "") + (typeof va === "number" ? "DE APOIO" : "EMBUTIDA NA BANCADA"), qtd: typeof va === "number" ? va : 1 });
if (ca(na, "Com_espelho") === true) pa.push({ g: "VIDROS E ESPELHOS", nome: "ESPELHO", espec: "H = " + ba(ca(na, "Altura_espelho")) + " cm" + (typeof ca(na, "Base_espelho") === "number" ? ", BASE A " + ba(ca(na, "Base_espelho")) + " cm" : ""), qtd: 1 });
} else if (/box/.test(oa)) {
var wa = ca(na, "Esp_vidro"), xa = da(na, "Largura", "Profundidade", "Altura");
pa.push({ g: "VIDROS E ESPELHOS", nome: "BOX DE VIDRO", espec: [n(ca(na, "Modelo") || ""), ca(na, "Porta") ? "PORTA DE " + n(ca(na, "Porta")) : "", xa, typeof wa === "number" ? "VIDRO " + Math.round(wa * 1000) + " mm" : "", sa("Perfil") ? "PERFIL " + sa("Perfil") : ""].filter(Boolean).join(", ") || qa, qtd: 1 });
} else if (/chuveiro|ducha|torneira|misturador|registro/.test(oa)) {
var ya = ca(na, "Altura_ponto");
pa.push({ g: "METAIS", nome: ra, espec: [typeof ya === "number" ? "PONTO A " + ba(ya) + " cm DO PISO" : "", ca(na, "Fabricante") || ca(na, "Codigo") ? ea(na) : sa("Material")].filter(Boolean).join(", ") || qa, qtd: 1 });
} else if (/bacia|vaso|lavat|tanque|bide|mict|\bpia\b|cuba/.test(oa) || i(na.categoria) === "loucas") {
pa.push({ g: "LOUÇAS", nome: ra, espec: ea(na) || qa, qtd: 1 });
} else if (/geladeira|lavadora|lava e seca|fogao|cooktop|forno|coifa|micro|lava-lou|torre quente/.test(oa)) {
var za = da(na, "Largura", "Profundidade", "Altura") || da(na, "Comprimento", "Profundidade", "Altura");
pa.push({ g: "ELETRODOMÉSTICOS", nome: ra, espec: za ? za : qa, qtd: 1 });
}
return pa;
}
function ga(na, oa, pa) {
var qa = d()._int, ra = g(), sa = {}, ta = {};
aa.forEach(function (va) { sa[va[0]] = {}; ta[va[0]] = []; });
function ua(va) { var wa = va.nome + "|" + (typeof va.espec === "string" ? va.espec : "?"); var xa = sa[va.g]; if (!xa[wa]) xa[wa] = { nome: va.nome, espec: va.espec, qtd: 0 }; xa[wa].qtd += va.qtd; }
h(na.dados.moveis).forEach(function (va) { if (va.status === "demolido" || !Z(qa, va, oa)) return; fa(va).forEach(ua); });
h(pa).forEach(function (va) {
if (va.pav !== oa.pav || !/ralo|caixa sifonada/i.test(i(va.rotulo)) || !ra.pontoEmPol([va.x, va.z], oa.pts)) return;
ua({ g: "RALOS", nome: n(va.rotulo), espec: i(va.detalhe) ? n(va.detalhe) : { t: "informe", cor: o }, qtd: 1 });
});
aa.forEach(function (va, wa) {
var xa = 0; Object.keys(sa[va[0]]).forEach(function (ya) { var za = sa[va[0]][ya]; xa++; ta[va[0]].push({ item: va[1] + xa, qtd: za.qtd, nome: za.nome, espec: za.espec }); });
void wa;
});
return ta;
}
function ha(na, oa, pa, qa, ra, sa) {
var ta = na.E.T, ua = [0.62, 0.55, 5.2, 1.5], va = 0, wa; ua.forEach(function (Ea) { va += Ea; });
var xa = ua.map(function (Ea) { return Ea / va * qa; }), ya = [0], za = ta.tabela, Aa = pa;
for (wa = 0; wa < xa.length; wa++) ya.push(ya[wa] + xa[wa]);
na.texto(oa, Aa + ta.tabelaCab * 0.8, ra, ta.tabelaCab, { peso: 0.2 }); Aa += ta.tabelaCab * 1.5 + 1.2;
var Ba = 5.2, Ca = ["ITEM", "QTD", "ESPECIFICAÇÃO", "AMBIENTE"], Da = Aa;
Ca.forEach(function (Ea, Fa) { na.fundo(oa + ya[Fa], Aa, xa[Fa], Ba, "#ececec"); na.texto(oa + ya[Fa] + xa[Fa] / 2, Aa + Ba / 2, Ea, ta.tabelaCab * 0.8, { al: "C", meio: true }); });
na.ret(oa, Aa, qa, Ba, "ARQ-TABELA"); Aa += Ba;
sa.forEach(function (Ea) {
var Fa = Ea.map(function (Ia, Ja) { var Ka = Ia && typeof Ia === "object" ? Ia.t : i(Ia); return { ls: Ja >= 2 ? f().quebrar(Ka, za, xa[Ja] - 2.5) : [Ka], cor: Ia && typeof Ia === "object" ? Ia.cor : null }; });
var Ga = 1; Fa.forEach(function (Ia) { Ga = Math.max(Ga, Ia.ls.length); });
var Ha = Ga * za * 1.35 + 2;
Fa.forEach(function (Ia, Ja) { Ia.ls.forEach(function (Ka, La) { na.texto(oa + ya[Ja] + (Ja < 2 ? xa[Ja] / 2 : 1.3), Aa + 1.2 + za * 0.85 + La * za * 1.35, Ka, za, { al: Ja < 2 ? "C" : undefined, cor: Ia.cor }); }); });
Aa += Ha; na.linha(oa, Aa, oa + qa, Aa, "ARQ-TABELA");
});
for (wa = 0; wa <= xa.length; wa++) na.linha(oa + ya[wa], Da, oa + ya[wa], Aa, "ARQ-TABELA");
return Aa;
}
function ia(na, oa) {
var pa = [];
h(na.dados.ambientes).forEach(function (qa) {
if (qa.status === "demolido" || h(qa.pts).length < 3 || !_(na, qa)) return;
var ra = t(na, qa); if (!ra || !ra.vistas.length) return;
pa.push({ id: "molhada-" + qa.id, amb: qa, nome: n(qa.nome), an: ra, quadros: ga(na, qa, oa), tituloPag: "DETALHE - " + n(qa.nome) + " - PLANTA E ESPECIFICAÇÕES" });
});
return pa;
}
function ja(na, oa, pa) {
if (!na) return "A, B, C E D: " + (oa ? "FOLHA " + pa(oa) + " DO CADERNO" : "ver a folha de vistas internas");
var qa = {}, ra = [], sa = Object.keys(na).sort();
sa.forEach(function (ta) { var ua = pa(na[ta]); if (!qa[ua]) { qa[ua] = []; ra.push(ua); } qa[ua].push(ta); });
if (!ra.length) return "A, B, C E D: ver a folha de vistas internas";
return ra.map(function (ta) { var ua = qa[ta]; return (ua.length > 1 ? ua.slice(0, -1).join(", ") + " E " + ua[ua.length - 1] : ua[0]) + ": FOLHA " + ta; }).join("; ") + " DO CADERNO";
}
function ka(na, oa, pa, qa, ra) {
var sa = na.A, ta = oa.E.T, ua = c(), va = d()._int, wa = pa.amb, xa = Math.round(sa.w * 0.5), ya = { escala: "SEM ESCALA" }, za = na.avisos;
var Aa = na.A; na.A = { x: sa.x, y: sa.y, w: xa - 4, h: Math.round(sa.h * 0.72) };
var Ba = wa.bbox || g().bbox(wa.pts), Ca = va.JANELA_M || 0.5, Da = (Ba[2] - Ba[0] + 2 * Ca) * 50 + 16, Ea = (Ba[3] - Ba[1] + 2 * Ca) * 50 + 16 + 18 + 22, Fa = na.escForcada;
var Ga = (Ba[2] - Ba[0] + 2 * Ca) * 40 + 16, Ha = (Ba[3] - Ba[1] + 2 * Ca) * 40 + 16 + 18 + 22;
if (Da <= na.A.w && Ea <= na.A.h) na.escForcada = 20; else if (Ga <= na.A.w && Ha <= na.A.h) na.escForcada = 25;
else {
[30, 40].forEach(function (_a) { var $a = 1000 / _a; if (!na.escForcada && (Ba[2] - Ba[0] + 2 * Ca) * $a + 16 <= na.A.w && (Ba[3] - Ba[1] + 2 * Ca) * $a + 16 + 18 + 22 <= na.A.h) na.escForcada = _a; });
}
na.metrosBarra = 2; na.tituloPlanta = "PLANTA BAIXA - " + pa.nome; na.loucasNaPlanta = true; na.marcadoresDepois = !na.molhadaAntes;
var Ia = ra && typeof ra === "object" ? ra : null;
function Ja(_a) { return _a ? (String(_a).length < 2 ? "0" + _a : String(_a)) : "--"; }
try { ya = va.desenharPlanta(na, pa.an, function (_a) { return Ia ? Ja(Ia[_a && _a.letra]) : Ja(ra); }, function () { return "--"; }); } finally { na.A = Aa; na.escForcada = Fa; na.metrosBarra = 0; na.tituloPlanta = null; na.loucasNaPlanta = false; na.marcadoresDepois = false; }
(ya.avisos || []).forEach(function (_a) { za.push("Página " + (na.def && na.def.numero) + " (" + pa.nome + "): " + _a); });
var Ka = sa.x + xa + 4, La = sa.w - xa - 8, Ma = sa.y + 2, Na = Math.round(sa.h * 0.36), Oa = null, Pa = Ma;
if (qa && qa.temFoto) {
var Qa = wa.bbox || g().bbox(wa.pts), Ra = { x0: Qa[0] - 0.3, z0: Qa[1] - 0.3, x1: Qa[2] + 0.3, z1: Qa[3] + 0.3, y0: wa.base - 0.05, y1: wa.base + j(wa.pe, 2.6) };
Oa = qa.fotoDe("molhada-" + wa.id, qa.argsIso(Ra, 45));
}
if (Oa) {
var Sa = Na - 12, Ta = Math.min(La, Sa * Oa.w / Oa.h), Ua = Ta * Oa.h / Oa.w;
oa.add('<image data-im="' + Oa.key + '" x="' + k(Ka) + '" y="' + k(Ma) + '" width="' + k(Ta) + '" height="' + k(Ua) + '" preserveAspectRatio="none" href="' + Oa.href + '"/>'); oa.ret(Ka, Ma, Ta, Ua, "ARQ-FINA");
la(oa, Ka, Ma + Ua + 2, "IMAGEM ESQUEMÁTICA - " + pa.nome, "SEM ESCALA");
Pa = Ma + Ua + 2 + 12;
} else za.push("Página " + (na.def && na.def.numero) + " (" + pa.nome + "): a imagem esquemática 3D não saiu — o 3D do BIM não está aberto.");
var Va = e(), Wa = 0;
aa.forEach(function (_a) {
var $a = pa.quadros[_a[0]]; if (!$a.length) return; Wa += $a.length;
var ab = $a.map(function (bb) { var cb = bb.nome + (typeof bb.espec === "string" && bb.espec ? " - " + bb.espec : ""); return [bb.item, (bb.qtd < 10 ? "0" : "") + bb.qtd, typeof bb.espec === "string" ? cb : { t: bb.nome + " - informe", cor: o }, n(wa.nome)]; });
Pa = ha(oa, Ka, Pa, La, _a[0], ab) + 3;
});
if (!Wa) za.push("Página " + (na.def && na.def.numero) + " (" + pa.nome + "): o modelo não traz louças, metais, ralos, marmoraria, vidros ou eletrodomésticos neste ambiente.");
if (Pa > sa.y + sa.h) za.push("Página " + (na.def && na.def.numero) + " (" + pa.nome + "): os quadros passam da folha.");
var Xa = sa.x + 4, Ya = sa.y + Math.round(sa.h * 0.77) + 6, Za = ["VISTAS INTERNAS " + ja(Ia, ra, Ja) + " (cada marcador da planta leva o número da folha).",
"DET. INSTALAÇÕES: pontos de água, esgoto e ralos conforme os projetos hidrossanitário e elétrico; conferir alturas no local antes de assentar o revestimento.",
"Quantidades dos quadros lidas das famílias do modelo; o que a família não traz está em vermelho: informar antes de emitir.",
"Acrescentar o percentual de perda na soma da compra do material."];
oa.texto(Xa, Ya, "NOTAS", ta.tabelaCab, { peso: 0.2 }); Ya += ta.tabelaCab * 1.5;
Za.forEach(function (_a, $a) { f().quebrar(($a + 1) + "- " + _a, ta.nota, xa - 10).forEach(function (ab) { if (Ya < sa.y + sa.h - 1) { oa.texto(Xa, Ya + ta.nota * 0.8, ab, ta.nota); Ya += ta.nota * 1.4; } }); });
return { escala: ya.escala || "1:25", itens: Wa };
}
function la(na, oa, pa, qa, ra) { var sa = d(); return sa && sa._int && sa._int.tituloAbaixo ? sa._int.tituloAbaixo(na, oa, pa, qa, ra) : 0; }
var ma = { VERSAO: 1, _empacote: { cabeNaFolha: z, empacotarEm: B }, K: q, planejarVistas: D, desenharVistas: N, codigosDe: s, etiqueta: F, areaFace: J, analiseDe: t, escolherEscala: K, nivelTxt: E, planejarPaginacao: Q, pecaDe: P, paginarFace: S, planejarMolhadas: ia, ehMolhada: _, detInstalacoes: $, tituloAbaixo: la, desenharMolhada: ka, quadrosDoAmbiente: ga, linhasDoMovel: fa, RE_MOLHADA: T, GRUPOS: aa };
a.ArqCadAmbientes = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
