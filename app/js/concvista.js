/*RA:aca8c108183d3306266b490fe3e470e9:a8b0e6deaa9fc945d4d6215d2f6e1fad*/
(function (a) {
"use strict";
function b(ba, ca) {
if (a[ba]) return a[ba];
if (typeof require === "function") { try { return require(ca); } catch (da) { } }
return null;
}
function c() { return b("Prancha", "./prancha.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ArqDesenho", "./arqdesenho.js"); }
function f() { return b("ArqEstilo", "./arqestilo.js"); }
function g() { return b("SvgPdf", "./svgpdf.js"); }
function h(ba) { return Array.isArray(ba) ? ba : []; }
function i(ba) { return ba == null ? "" : String(ba); }
function j(ba, ca) { var da = Number(ba); return ba != null && ba !== "" && isFinite(da) ? da : ca; }
function k(ba) { return (typeof ba === "number" && isFinite(ba)) ? String(Math.round(ba * 1000) / 1000) : "NaN"; }
function l(ba) { return i(ba).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(ba) { return ("0" + ba).slice(-2); }
function n() { var ba = new Date(); return m(ba.getDate()) + "/" + m(ba.getMonth() + 1) + "/" + ba.getFullYear(); }
function o(ba, ca) { if (ba == null || !isFinite(ba)) return "-"; return (Math.round(ba * Math.pow(10, ca)) / Math.pow(10, ca)).toFixed(ca).replace(".", ","); }
function p(ba) { return String(Math.round(ba * 100)); }
function q(ba) { return (ba > 0.0005 ? "+" : (ba < -0.0005 ? "-" : "±")) + o(Math.abs(ba), 2) + "m"; }
var r = {
escalas: [50, 75, 100, 125, 150, 200], formatos: ["A3", "A2", "A1", "A0"],
margEsq: 40, margDir: 14, margTopo: 46, margBase: 12, hTitulo: 15,
extEixo: 7, offParcial: 18, offAcum: 26, passoCorte: 14,
cor: { corte: "#1f5fa8", vista: "#1e7a3c", oculta: "#9a6a00", eixo: "#c00000", pilar: "#1f5fa8", parede: "#d4d4d4", paredeLn: "#9a9a9a", pilar12: "#d97706" }
};
var s = "PRÉ-DIMENSIONAMENTO — A CALCULAR";
function t(ba) {
var ca = j(ba.rotY, 0), da = [Math.cos(ca), -Math.sin(ca)], ea = [Math.sin(ca), Math.cos(ca)], fa = j(ba.comprimento, 0) / 2, ga = j(ba.espessura, 0) / 2, ha = [j(ba.cx, 0), j(ba.cz, 0)];
function ia(ja, ka) { return [ha[0] + da[0] * fa * ja + ea[0] * ga * ka, ha[1] + da[1] * fa * ja + ea[1] * ga * ka]; }
return { o: ha, ux: da, uz: ea, a: fa, b: ga, c: [ia(-1, -1), ia(1, -1), ia(1, 1), ia(-1, 1)] };
}
function u(ba) { return !!(ba && ba.conc && (ba.conc.papel === "pilar" || ba.conc.papel === "viga" || ba.conc.papel === "laje")); }
function v(ba) { return j(ba.cy, 0) - j(ba.altura, 0) / 2; }
function w(ba) { return j(ba.cy, 0) + j(ba.altura, 0) / 2; }
function x(ba) { return h(ba.contorno).map(function (ca) { return [j(ca.x, 0), j(ca.z, 0)]; }); }
function y(ba) { var ca = 1e18, da = 1e18, ea = -1e18, fa = -1e18; ba.forEach(function (ga) { ca = Math.min(ca, ga[0]); da = Math.min(da, ga[1]); ea = Math.max(ea, ga[0]); fa = Math.max(fa, ga[1]); }); return { x0: ca, z0: da, x1: ea, z1: fa }; }
function z(ba, ca) { if (!ba) return ca; if (!ca) return ba; return { x0: Math.min(ba.x0, ca.x0), z0: Math.min(ba.z0, ca.z0), x1: Math.max(ba.x1, ca.x1), z1: Math.max(ba.z1, ca.z1) }; }
function A(ba) { var ca = /(\d+)/.exec(i(ba)); return ca ? +ca[1] : 0; }
function B(ba) {
var ca = [];
h(ba && ba.caixas).forEach(function (ga) {
if (!ga || (ga.tipo !== "parede" && !u(ga))) return;
ca.push([ga.tipo, ga.id, ga.marca || "", k(j(ga.cx, 0)), k(j(ga.cz, 0)), k(j(ga.cy, 0)), k(j(ga.comprimento, 0)), k(j(ga.espessura, 0)), k(j(ga.altura, 0)), k(j(ga.rotY, 0)), k(j(ga.topoViga, 0)),
h(ga.contorno).map(function (ha) { return k(ha.x) + "," + k(ha.z); }).join(";")].join("|"));
});
ca.sort();
var da = 5381, ea = ca.join("\n");
for (var fa = 0; fa < ea.length; fa++) da = ((da << 5) + da + ea.charCodeAt(fa)) | 0;
return ca.length + ":" + (da >>> 0).toString(36);
}
function C(ba, ca) {
return h(ba.caixas).filter(function (da) {
if (!da || da.tipo !== "parede" || da.conc) return false;
var ea = v(da);
return ea >= ca.base - 0.3 && ea < ca.topo - 0.3;
});
}
function D(ba) {
var ca = [], da = h(ba.niveis), ea = h(ba.pavimentos);
da.forEach(function (fa, ga) {
var ha = ga === 0 ? 0 : Math.floor((ga - 1) / 2);
if (!ea[ha]) return;
ca.push({ tipo: fa.tipo, nome: fa.nome, cota: fa.cota, pav: ha, nivelId: fa.nivelId });
});
return ca;
}
function E(ba, ca, da) {
var ea = ca.pavimentos[da.pav], fa = h(ba.caixas).filter(u), ga = { pilares: [], vigas: [], lajes: [], paredes: C(ba, ea), pv: ea };
fa.forEach(function (ha) {
if (ha.conc.pav !== da.pav) return;
if (ha.conc.papel === "pilar") ga.pilares.push(ha);
else if (ha.conc.papel === "viga") { if (da.tipo === "baldrame" ? !!ha.conc.baldrame : !ha.conc.baldrame) ga.vigas.push(ha); }
else if (ha.conc.papel === "laje" && da.tipo !== "baldrame") ga.lajes.push(ha);
});
if (da.tipo === "terreo" || da.tipo === "piso") { ga.vigas = []; ga.lajes = []; }
if (da.tipo === "baldrame") { ga.lajes = []; }
return ga;
}
function F(ba, ca) {
var da = null;
ba.paredes.forEach(function (ea) { da = z(da, y(t(ea).c)); });
ba.pilares.concat(ba.vigas).forEach(function (ea) { da = z(da, y(t(ea).c)); });
ba.lajes.forEach(function (ea) { da = z(da, y(x(ea))); });
h(ca.horizontais).forEach(function (ea) { da = z(da, { x0: ea.de, z0: ea.z, x1: ea.ate, z1: ea.z }); });
h(ca.verticais).forEach(function (ea) { da = z(da, { x0: ea.x, z0: ea.de, x1: ea.x, z1: ea.ate }); });
return da;
}
function G(ba) {
var ca = e().estilo(ba), da = f();
function ea(fa, ga, ha, ia) { ca.camadas[fa] = { mm: ga, dash: ia || null, cor: ha }; }
ea("EST-CORTE", 0.5, r.cor.corte); ea("EST-VISTA", 0.25, r.cor.vista); ea("EST-OCULTA", 0.18, r.cor.oculta, da.TRACEJADO);
ea("EST-EIXO", 0.13, r.cor.eixo, e().K.tracoEixo); ea("EST-NIVEL", 0.13, r.cor.eixo, e().K.tracoEixo); ea("EST-CONTEXTO", 0.13, "#8a8a8a");
ea("EST-TABELA", 0.25, "#000000");
return ca;
}
function H(ba) { return ba.map(function (ca) { return k(ca[0]) + "," + k(ca[1]); }).join(" "); }
function I(ba, ca, da, ea) { ba.add('<polygon points="' + H(ca) + '" fill="' + da + '" stroke="none"' + (ea || "") + "/>"); }
function J(ba, ca, da) {
var ea = t(da).c.map(function (fa) { return ca.P(fa[0], fa[1]); });
ba.add('<polygon points="' + H(ea) + '" fill="' + r.cor.parede + '" stroke="' + r.cor.paredeLn + '" stroke-width="0.13" data-cam="EST-CONTEXTO"/>');
}
function K(ba, ca, da, ea) { return e().mapa([ba.x0, ba.z0, ba.x1, ba.z1], ca, da, ea); }
function L(ba, ca, da, ea) {
var fa = r.extEixo / ca.k, ga = ba.raioBalao("AA");
h(da.horizontais).forEach(function (ha) {
var ia = ca.P(Math.min(ea.x0, ha.de) - fa, ha.z), ja = ca.P(Math.max(ea.x1, ha.ate) + fa, ha.z);
ba.linha(ia[0], ia[1], ja[0], ja[1], "EST-EIXO");
ba.balao(ia[0] - ba.raioBalao(ha.nome) - 0.4, ia[1], ha.nome, ' data-eixo="' + l(ha.nome) + '"');
});
h(da.verticais).forEach(function (ha) {
var ia = ca.P(ha.x, Math.min(ea.z0, ha.de) - fa), ja = ca.P(ha.x, Math.max(ea.z1, ha.ate) + fa);
ba.linha(ia[0], ia[1], ja[0], ja[1], "EST-EIXO");
ba.balao(ia[0], ia[1] - ba.raioBalao(ha.nome) - 0.4, ha.nome, ' data-eixo="' + l(ha.nome) + '"');
});
return ga;
}
function M(ba, ca, da, ea) {
var fa = h(da.verticais).map(function (ta) { return ta.x; }).sort(function (ta, ua) { return ta - ua; }), ga = h(da.horizontais).map(function (ta) { return ta.z; }).sort(function (ta, ua) { return ta - ua; });
var ha = ca.P(ea.x0, ea.z0)[1] - r.extEixo - 8, ia = ca.P(ea.x0, ea.z0)[0] - r.extEixo - 8;
if (fa.length > 1) {
var ja = fa.map(function (ta) { return [ca.P(ta, ea.z0)[0], ha]; }), ka = [], la = [""];
for (var ma = 0; ma + 1 < fa.length; ma++) ka.push(p(fa[ma + 1] - fa[ma]));
for (var na = 1; na < fa.length; na++) la.push(p(fa[na] - fa[0]));
ba.cadeia(ja, 8, ka, { semExt: false });
ba.acumulada(ja, 15.5, la);
}
if (ga.length > 1) {
var oa = ga.map(function (ta) { return [ia, ca.P(ea.x0, ta)[1]]; }), pa = [], qa = [""];
for (var ra = 0; ra + 1 < ga.length; ra++) pa.push(p(ga[ra + 1] - ga[ra]));
for (var sa = 1; sa < ga.length; sa++) qa.push(p(ga[sa] - ga[0]));
ba.cadeia(oa, -8, pa, { semExt: false });
ba.acumulada(oa, -15.5, qa);
}
}
function N(ba, ca, da, ea, fa, ga, ha) {
var ia = ha || ca.P(da[0], da[1]);
return ba.textoLivre(ia, ea, fa, ga, { passo: 0.8, folga: 0.5 });
}
function O(ba, ca, da, ea, fa, ga, ha) {
var ia = e(), ja = da.caixaGlobal, ka = ha.x + r.margEsq, la = ha.y + r.hTitulo + r.margTopo, ma = K(ja, ka, la, ga), na = ca.T.nota || 2.5;
var oa = ha.obj;
ia.titulo(ba, ha.x + 2, ha.y + 1, ea.titulo, "ESC 1:" + da.escala, da.seq);
fa.paredes.forEach(function (ra) { J(ba, ma, ra); });
fa.lajes.forEach(function (ra) { var sa = x(ra).map(function (ta) { return ma.P(ta[0], ta[1]); }); ba.poli(sa, "EST-OCULTA", true); });
fa.vigas.forEach(function (ra) {
var sa = t(ra).c.map(function (ta) { return ma.P(ta[0], ta[1]); });
I(ba, sa, ra.conc.balanco ? "#f2e8d0" : "#e6f2e9");
ba.poli(sa, ea.tipo === "baldrame" ? "EST-CORTE" : "EST-VISTA", true);
});
fa.pilares.forEach(function (ra) {
var sa = t(ra).c.map(function (ua) { return ma.P(ua[0], ua[1]); }), ta = ra.conc.opcao12 ? r.cor.pilar12 : r.cor.pilar;
I(ba, sa, ta); ba.poli(sa, "EST-CORTE", true);
});
L(ba, ma, da.eixos, ja);
M(ba, ma, da.eixos, ja);
if (ea.tipo !== "terreo" && ea.tipo !== "piso") (da.cortes || []).forEach(function (ra, sa) {
var ta = 0; (da.cortes || []).forEach(function (ua, va) { if (va < sa && ua.tipo === ra.tipo && Math.abs(ua.v - ra.v) < 0.3) ta++; });
P(ba, ma, ra, ja, ta * 9);
});
var pa = [ha.x + 1, ha.y + r.hTitulo + 1, ha.x + ha.w - 1, ha.y + ha.h - 1], qa = na;
fa.pilares.forEach(function (ra) { var sa = t(ra).o, ta = ma.P(sa[0], sa[1]); N(ba, ma, sa, i(ra.marca) + " " + i(ra.conc.secao).replace(/\s*×\s*/, "/"), qa, pa, [ta[0] + 7, ta[1] - 5]); });
fa.vigas.forEach(function (ra) { var sa = t(ra).o, ta = ma.P(sa[0], sa[1]); N(ba, ma, sa, i(ra.marca) + " " + i(ra.conc.secao).replace(/\s*×\s*/, "/"), qa, pa, [ta[0], ta[1] - 3]); });
fa.lajes.forEach(function (ra) { var sa = y(x(ra)), ta = ma.P((sa.x0 + sa.x1) / 2, (sa.z0 + sa.z1) / 2); N(ba, ma, [0, 0], i(ra.marca) + " h" + j(ra.conc && ra.conc.h, Math.round(j(ra.altura, 0) * 100)), qa, pa, ta); });
return ma;
}
function P(ba, ca, da, ea, fa) {
var ga = r.extEixo * 0.55 / ca.k, ha, ia, ja, ka; fa = fa || 0;
if (da.tipo === "h") { ha = ca.P(ea.x0 - ga, da.v); ia = ca.P(ea.x1 + ga, da.v); ja = 0; ka = -1; }
else { ha = ca.P(da.v, ea.z0 - ga); ia = ca.P(da.v, ea.z1 + ga); ja = 1; ka = 0; }
ba.linha(ha[0], ha[1], ia[0], ia[1], "ARQ-CORTE");
var la = 3.4, ma = 2.6, na = da.letra + da.letra, oa = (ia[0] - ha[0]) / Math.sqrt(Math.pow(ia[0] - ha[0], 2) + Math.pow(ia[1] - ha[1], 2)), pa = (ia[1] - ha[1]) / Math.sqrt(Math.pow(ia[0] - ha[0], 2) + Math.pow(ia[1] - ha[1], 2));
[ha, ia].forEach(function (qa, ra) {
var sa = (ra === 0 ? -oa : oa) * fa, ta = (ra === 0 ? -pa : pa) * fa;
ba.linha(qa[0], qa[1], qa[0] + ja * 4, qa[1] + ka * 4, "ARQ-PAREDE");
var ua = qa[0] + ja * (4 + la + 0.8) + sa, va = qa[1] + ka * (4 + la + 0.8) + ta;
if (fa) { var wa = ua - qa[0], xa = va - qa[1], ya = Math.sqrt(wa * wa + xa * xa); ba.linha(qa[0], qa[1], ua - wa / ya * la, va - xa / ya * la, "ARQ-CORTE"); }
ba.add('<circle cx="' + k(ua) + '" cy="' + k(va) + '" r="' + k(la) + '" fill="#fff" stroke="none"/>');
ba.circ(ua, va, la, "ARQ-SIMBOLO");
ba.texto(ua, va + ma * 0.36, na, ma, { al: "C" });
});
}
function Q(ba, ca, da) {
var ea = [], fa, ga, ha, ia, ja, ka;
for (fa = 0; fa < ba.length; fa++) {
ga = ba[fa]; ha = ba[(fa + 1) % ba.length];
ia = ca === "h" ? ga[1] : ga[0]; ja = ca === "h" ? ha[1] : ha[0];
if ((ia - da) * (ja - da) < 0 || (ia === da && ja !== da) || (ja === da && ia !== da && false)) {
ka = (da - ia) / (ja - ia);
ea.push(ca === "h" ? ga[0] + (ha[0] - ga[0]) * ka : ga[1] + (ha[1] - ga[1]) * ka);
}
}
ea.sort(function (ma, na) { return ma - na; });
var la = [];
for (fa = 0; fa + 1 < ea.length; fa += 2) if (ea[fa + 1] - ea[fa] > 0.004) la.push([ea[fa], ea[fa + 1]]);
return la;
}
function R(ba, ca) {
var da = [];
h(ba.caixas).forEach(function (ea) {
if (!ea) return;
var fa = null, ga = null, ha, ia;
if (ea.tipo === "parede" && !ea.conc) { fa = t(ea).c; ga = "parede"; ha = v(ea); ia = w(ea); }
else if (u(ea)) {
if (ea.conc.papel === "laje") { fa = x(ea); ga = "laje"; ha = v(ea); ia = w(ea); }
else if (ea.conc.papel === "pilar") { fa = t(ea).c; ga = "pilar"; ha = v(ea); ia = w(ea); }
else { fa = t(ea).c; ga = ea.conc.balanco ? "balanco" : "viga"; ia = j(ea.topoViga, w(ea)); ha = ia - j(ea.altura, 0); }
}
if (!fa || fa.length < 3) return;
Q(fa, ca.tipo, ca.v).forEach(function (ja) { da.push({ kind: ga, u0: ja[0], u1: ja[1], y0: ha, y1: ia, caixa: ea }); });
});
return da;
}
function S(ba, ca) { return Math.max(1, (ca.ate - ca.de)) * ba.k + 30; }
function T(ba, ca, da, ea, fa, ga, ha) {
var ia = e(), ja = da.k, ka = R(da.estado, ea), la = ea.de, ma = ea.ate, na = da.yMin, oa = da.yMax, pa = ga + 18, qa = ha + r.hTitulo + 4;
function ra(ya) { return pa + (ya - la) * ja; }
function sa(ya) { return qa + (oa - ya) * ja; }
ia.titulo(ba, ga, ha + 1, "CORTE " + ea.letra + ea.letra + (ea.motivo ? " - " + ea.motivo : ""), "ESC 1:" + da.escala, ea.letra + ea.letra);
var ta = {};
h(da.niveisCorte).forEach(function (ya) {
var za = Math.round(ya * 100); if (ta[za]) return; ta[za] = 1;
ba.linha(ra(la) - 3, sa(ya), ra(ma) + 3, sa(ya), "EST-NIVEL");
ba.nivel(ra(la) - 4, sa(ya), q(ya), -1);
});
var ua = { parede: 0, laje: 1, viga: 2, balanco: 2, pilar: 3 };
ka.sort(function (ya, za) { return ua[ya.kind] - ua[za.kind]; });
ka.forEach(function (ya) {
var za = Math.max(ya.u0, la), Aa = Math.min(ya.u1, ma); if (Aa - za < 0.004) return;
var Ba = [[ra(za), sa(ya.y1)], [ra(Aa), sa(ya.y1)], [ra(Aa), sa(ya.y0)], [ra(za), sa(ya.y0)]];
if (ya.kind === "parede") { ba.add('<polygon points="' + H(Ba) + '" fill="' + r.cor.parede + '" stroke="' + r.cor.paredeLn + '" stroke-width="0.13" data-cam="EST-CONTEXTO"/>'); return; }
if (ya.kind === "pilar") { I(ba, Ba, ya.caixa.conc.opcao12 ? r.cor.pilar12 : r.cor.pilar); ba.poli(Ba, "EST-CORTE", true); return; }
if (ya.kind === "laje") { I(ba, Ba, "#dbe7f5"); ba.poli(Ba, "EST-CORTE", true); return; }
I(ba, Ba, ya.kind === "balanco" ? "#f2e8d0" : "#e6f2e9"); ba.poli(Ba, "EST-CORTE", true);
});
var va = {}, wa = [ga, ha + r.hTitulo, ga + da.larg, ha + da.alt], xa = ca.T.nota || 2.5;
ka.forEach(function (ya) {
if (ya.kind === "parede") return;
var za = ya.caixa.id; if (va[za]) return; va[za] = 1;
var Aa = Math.max(ya.u0, la), Ba = Math.min(ya.u1, ma), Ca = ya.kind === "pilar" ? (ya.y0 + ya.y1) / 2 : ya.y1 + 0.2, Da = i(ya.caixa.marca) + (ya.kind === "laje" ? " h" + j(ya.caixa.conc.h, Math.round(j(ya.caixa.altura, 0) * 100)) : " " + i(ya.caixa.conc.secao).replace(/\s*×\s*/, "/"));
ba.textoLivre([ra((Aa + Ba) / 2), sa(Ca) - (ya.kind === "pilar" ? 0 : 2.4)], Da, xa, wa, { passo: 0.8, folga: 0.5 });
});
return { larg: da.larg, alt: da.alt };
}
function U(ba, ca, da, ea) {
var fa = [], ga = "ABCDEFGH", ha = h(ca.pavimentos);
var ia = h(da.horizontais).slice().sort(function (ma, na) { return (na.ate - na.de) - (ma.ate - ma.de) || ma.z - na.z; })[0];
var ja = h(da.verticais).slice().sort(function (ma, na) { return (na.ate - na.de) - (ma.ate - ma.de) || ma.x - na.x; })[0];
if (ia) fa.push({ tipo: "h", v: ia.z, de: ea.x0 - 0.3, ate: ea.x1 + 0.3, motivo: "longitudinal pelo eixo " + ia.nome });
if (ja) fa.push({ tipo: "v", v: ja.x, de: ea.z0 - 0.3, ate: ea.z1 + 0.3, motivo: "transversal pelo eixo " + ja.nome });
h(ba.caixas).forEach(function (ma) {
if (!ma || !ma.conc || ma.conc.papel !== "viga" || !ma.conc.balanco) return;
var na = t(ma), oa = Math.abs(na.ux[0]) >= Math.abs(na.ux[1]);
var pa = oa ? "h" : "v", qa = oa ? na.o[1] : na.o[0], ra = (oa ? y(na.c).x0 : y(na.c).z0) - 1.2, sa = (oa ? y(na.c).x1 : y(na.c).z1) + 1.2;
fa.push({ tipo: pa, v: qa, de: ra, ate: sa, motivo: "balanço " + i(ma.marca) });
});
ha.forEach(function (ma) {
var na = h(ba.caixas).filter(function (ra) { return ra && ra.tipo === "parede" && !ra.conc && v(ra) >= ma.base - 0.3 && v(ra) < ma.topo - 0.3 && Math.abs(v(ra) - ma.base) > 0.05; })[0];
if (!na) return;
var oa = t(na), pa = Math.abs(oa.ux[0]) >= Math.abs(oa.ux[1]), qa = oa.o;
fa.push({ tipo: pa ? "v" : "h", v: pa ? qa[0] : qa[1], de: (pa ? ea.z0 : ea.x0) - 0.3, ate: (pa ? ea.z1 : ea.x1) + 0.3, motivo: "desnível em " + na.id });
});
var ka = {}, la = [];
fa.forEach(function (ma) { var na = ma.tipo + Math.round(ma.v * 100); if (ka[na]) return; ka[na] = 1; la.push(ma); });
la.forEach(function (ma, na) { ma.letra = ga.charAt(na) || String(na + 1); });
return la;
}
function V(ba) {
return [
{ titulo: "LEGENDA", itens: ["PILAR (CONCRETO CORTADO) EM AZUL; EM LARANJA O PILAR DE 12 A 14 CM, FORA DA NBR 6118:2023", "VIGA EM VISTA EM VERDE; VIGA EM BALANÇO EM BEGE", "LAJE: CONTORNO TRACEJADO, NOME E ESPESSURA", "ARQUITETURA EM MEIO-TOM (PAREDES INTEIRAS)", "EIXOS E BOLHAS EM VERMELHO"] },
{ titulo: "NOTAS", itens: [s + ": A POSIÇÃO E A SEÇÃO SAEM DE REGRAS DE CONCEPÇÃO COM FONTE; O ENGENHEIRO RESPONSÁVEL CALCULA, DIMENSIONA E ASSINA.", "COTAS EM CM; NÍVEIS EM M.", "AS COORDENADAS X, Y SÃO AS DO MODELO (ORIGEM NO PONTO ZERO DA OBRA)."] }
];
}
function W(ba, ca, da, ea, fa, ga, ha) {
var ia = e().novo(ha, false), ja = ga.papel.w, ka = ga.papel.h, la = ga.moldura, ma = d();
ia.ret(la.x, la.y, la.w, la.h, "ARQ-MOLDURA");
var na = e().colunaNotas(ia, ga, V(ba));
if (!na) ba.avisos.push(ca.numero + ": as notas não cabem na coluna com a letra mínima do padrão: conferir.");
ma.carimbo(ia, ea, fa, ga, ba.empObj, ba.op.logo || null, ca.rotulo + "/" + m(ba.total));
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + k(ja) + 'mm" height="' + k(ka) + 'mm" viewBox="0 0 ' + k(ja) + " " + k(ka) + '" font-family="' + f().FONTE.css + '" data-folha="' + ca.id + '" data-numero="' + l(ca.numero) + '">' +
"<title>" + l(ca.numero + " - " + ca.titulo + " - " + ba.rev) + "</title>" + '<rect x="0" y="0" width="' + k(ja) + '" height="' + k(ka) + '" fill="#fff"/>' +
'<g data-corpo="1">' + da.svg() + '</g><g data-folha-moldura="1">' + ia.svg() + "</g></svg>";
}
function X(ba) {
var ca = h(ba.locacao), da = h(ba.niveis), ea = h(ba.tabelaVigas);
return [
{ id: "locacao", titulo: "LOCAÇÃO DOS PILARES (CM; X E Y DO CENTRO, EM M)", cols: [{ w: 16, t: "PILAR" }, { w: 24, t: "PAVIMENTO", al: "E" }, { w: 22, t: "EIXOS" }, { w: 18, t: "X (m)" }, { w: 18, t: "Y (m)" }, { w: 22, t: "SEÇÃO (cm)" }, { w: 22, t: "BASE (m)" }, { w: 22, t: "TOPO (m)" }],
linhas: ca.map(function (fa) { return [fa.marca, fa.pavimento, fa.eixos, o(fa.x, 2), o(fa.y, 2), fa.secao, o(fa.base, 2), o(fa.topo, 2)]; }) },
{ id: "niveis", titulo: "NÍVEIS (M)", cols: [{ w: 70, t: "NÍVEL", al: "E" }, { w: 24, t: "COTA (m)" }, { w: 24, t: "FUNDO (m)" }],
linhas: da.map(function (fa) { return [fa.nome, o(fa.cota, 2), fa.fundo != null ? o(fa.fundo, 2) : "-"]; }) },
{ id: "vigas", titulo: "VIGAS (M; SEÇÃO EM CM)", cols: [{ w: 16, t: "VIGA" }, { w: 22, t: "PAVIMENTO", al: "E" }, { w: 40, t: "INÍCIO (eixo · apoio)", al: "E" }, { w: 40, t: "FIM (eixo · apoio)", al: "E" }, { w: 18, t: "TOPO (m)" }, { w: 18, t: "FUNDO (m)" }, { w: 22, t: "SEÇÃO (cm)" }, { w: 20, t: "VÃO LIVRE (m)" }],
linhas: ea.map(function (fa) { return [fa.marca, fa.pavimento, i(fa.inicio.eixo) + " · " + i(fa.inicio.apoio), i(fa.fim.eixo) + " · " + i(fa.fim.apoio), o(fa.topo, 2), o(fa.fundo, 2), fa.secao, o(fa.vaoLivre, 2)]; }) }
];
}
function Y(ba) { return ba; }
function Z(ba, ca, da) {
var ea = c(), fa = ca && ca !== "AUTO" ? [ca] : r.formatos, ga, ha, ia;
for (ga = 0; ga < r.escalas.length; ga++) {
for (ha = 0; ha < fa.length; ha++) {
var ja = ea.geometria(fa[ha], "paisagem", "RA"), ka = ja.area, la = true, ma = 1000 / r.escalas[ga];
for (ia = 0; ia < ba.length && la; ia++) { var na = ba[ia].bx, oa = (na.x1 - na.x0) * ma + r.margEsq + r.margDir, pa = (na.z1 - na.z0) * ma + r.hTitulo + r.margTopo + r.margBase; if (oa > ka.w || pa > ka.h) la = false; }
if (la) return { formato: fa[ha], escala: r.escalas[ga], geo: ja };
}
}
var qa = ea.geometria(fa[fa.length - 1], "paisagem", "RA");
da.push("A planta não cabe nem em " + fa[fa.length - 1] + " a 1:" + r.escalas[r.escalas.length - 1] + ": a escala ficou em 1:" + r.escalas[r.escalas.length - 1] + " (confira o tamanho da folha).");
return { formato: fa[fa.length - 1], escala: r.escalas[r.escalas.length - 1], geo: qa };
}
function _(ba, ca) {
var da = ca || {}, ea = [], fa = c(), ga = ba && ba.estado, ha = ba && ba.res;
if (!ga || !ha) return { ok: false, folhas: [], avisos: ["Sem modelo de estrutura: rode o Sugerir estrutura antes."] };
if (!fa || !fa.carimboRA || !d() || !e() || !f()) return { ok: false, folhas: [], avisos: ["Os motores das pranchas não carregaram (js/prancha.js, js/acopranchas.js, js/arqdesenho.js)."] };
if (!h(ga.caixas).some(u)) return { ok: false, folhas: [], avisos: ["Não há estrutura lançada: rode o Sugerir estrutura antes."] };
var ia = ha.eixos || { horizontais: [], verticais: [] }, ja = D(ha);
if (!ja.length) return { ok: false, folhas: [], avisos: ["Sem níveis para desenhar (res.niveis vazio)."] };
var ka = (i(da.prefixo).trim() || "EST").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12) || "EST", la = (i(da.revisao).trim() || "R00").toUpperCase(), ma = i(da.data).trim() || n();
var na = G(da.padrao), oa = [];
ja.forEach(function (Wa) {
var Xa = E(ga, ha, Wa), Ya = F(Xa, ia);
if (!Ya) return;
var Za = Wa.tipo === "baldrame" ? "FÔRMA DO BALDRAME" : (Wa.tipo === "terreo" || Wa.tipo === "piso" ? "LOCAÇÃO DOS PILARES - " + i(Wa.nome).toUpperCase() : (Wa.tipo === "cobertura" ? "FÔRMA DA COBERTURA" : "FÔRMA DO " + i(Wa.nome).toUpperCase().replace("RESPALDO — ", "RESPALDO - ")));
var _a = Wa.tipo === "baldrame" ? "BALDRAME (TOPO)" : Wa.nome;
oa.push({ nv: Wa, R: Xa, bx: Ya, titulo: Za + " (" + q(Wa.cota) + ")", nivelLabel: _a });
});
if (!oa.length) return { ok: false, folhas: [], avisos: ea.concat(["Nenhuma planta pôde ser montada."]) };
var pa = Z(oa, da.formato, ea), qa = pa.geo, ra = qa.area, sa = 1000 / pa.escala;
var ta = null; oa.forEach(function (Wa) { ta = z(ta, Wa.bx); });
var ua = U(ga, ha, ia, ta);
var va = da.empresa, wa = va && typeof va === "object" ? va : null;
var xa = [], ya = [];
oa.forEach(function (Wa, Xa) { xa.push({ id: "planta-" + (Xa + 1), tipo: "planta", titulo: Wa.titulo, nivel: Wa.nv.tipo + ":" + Wa.nv.nome, planta: Wa }); });
var za = 1e18, Aa = -1e18; ja.forEach(function (Wa) { za = Math.min(za, Wa.cota); Aa = Math.max(Aa, Wa.cota); });
h(ha.niveis).forEach(function (Wa) { if (Wa.fundo != null) za = Math.min(za, Wa.fundo); });
za -= 0.3; Aa += 0.8;
var Ba = h(ha.niveis).map(function (Wa) { return Wa.cota; });
var Ca = { k: sa, escala: pa.escala, estado: ga, yMin: za, yMax: Aa, niveisCorte: Ba };
var Da = ua.map(function (Wa) { return { ct: Wa, w: (Wa.ate - Wa.de) * sa + 30, h: (Aa - za) * sa + r.hTitulo + 10 }; });
var Ea = [], Fa = null;
Da.forEach(function (Wa) {
if (!Fa || Fa.y + Wa.h > ra.h || Wa.w > ra.w) {
if (Fa && Fa.itens.length && Wa.w <= ra.w) { }
if (!Fa || Fa.itens.length) { Fa = { itens: [], x: 0, y: 0, hMax: 0 }; Ea.push(Fa); }
}
if (Fa.x + Wa.w > ra.w) { Fa.y += Fa.hMax; Fa.x = 0; Fa.hMax = 0; if (Fa.y + Wa.h > ra.h) { Fa = { itens: [], x: 0, y: 0, hMax: 0 }; Ea.push(Fa); } }
Fa.itens.push({ q: Wa, x: Fa.x, y: Fa.y }); Fa.x += Wa.w; Fa.hMax = Math.max(Fa.hMax, Wa.h);
});
Ea.forEach(function (Wa, Xa) { xa.push({ id: "cortes-" + (Xa + 1), tipo: "cortes", titulo: "CORTES" + (Wa.itens.length ? " " + Wa.itens.map(function (Ya) { return Ya.q.ct.letra + Ya.q.ct.letra; }).join(", ") : ""), nivel: "cortes", corte: Wa }); });
var Ga = X(ha), Ha = Math.max(4.4, (na.T.tabela || 2.4) * 1.85), Ia = (na.T.tabelaCab || 2.4) * 1.3 + 4.6, Ja = r.hTitulo + 1, Ka = [], La = null;
function Ma() { La = { blocos: [], y: 2 }; Ka.push(La); }
Ga.forEach(function (Wa) {
var Xa = 0, Ya = false;
if (!Wa.linhas.length) return;
if (!La) Ma();
while (Xa < Wa.linhas.length) {
var Za = ra.h - La.y - 4 - Ja - Ia - 2, _a = Math.floor(Za / Ha);
if (_a < 3 && La.blocos.length) { Ma(); continue; }
_a = Math.max(1, _a);
var $a = Wa.linhas.slice(Xa, Xa + _a);
La.blocos.push({ tb: Wa, y: La.y, linhas: $a, cont: Ya });
La.y += Ja + Ia + $a.length * Ha + 6; Xa += $a.length; Ya = true;
if (Xa < Wa.linhas.length) Ma();
}
});
Ka.forEach(function (Wa, Xa) { xa.push({ id: "tabelas-" + (Xa + 1), tipo: "tabelas", titulo: "TABELAS DE ESTRUTURA", nivel: "tabelas", tab: Wa }); });
xa.forEach(function (Wa, Xa) { Wa.rotulo = m(Xa + 1); Wa.numero = ka + "-" + Wa.rotulo; });
var Na = xa.length;
var Oa = { E: na, geo: qa, A: ra, total: Na, avisos: ea, empObj: wa, op: { logo: da.logo }, rev: la, eixos: ia, k: sa, escala: pa.escala, caixaGlobal: ta, cortes: ua, seq: "01", estado: ga };
var Pa = [ra.x - 1, ra.y - 1, ra.x + ra.w + 1, ra.y + ra.h + 1], Qa = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, porFolha: [] }, Ra = [];
xa.forEach(function (Wa) {
var Xa = e().novo(na, true);
try {
if (Wa.tipo === "planta") {
Oa.seq = Wa.rotulo; Wa.planta.nv.titulo = Wa.titulo;
var Ya = {}; Object.keys(Oa).forEach(function (Za) { Ya[Za] = Oa[Za]; }); Ya.caixaGlobal = Wa.planta.bx;
O(Xa, na, Ya, Wa.planta.nv, Wa.planta.R, sa, { x: ra.x, y: ra.y, w: ra.w, h: ra.h, obj: ra });
} else if (Wa.tipo === "cortes") {
Wa.corte.itens.forEach(function (Za) {
Ca.larg = Za.q.w; Ca.alt = Za.q.h - 4;
T(Xa, na, Ca, Za.q.ct, ra, ra.x + Za.x, ra.y + Za.y);
});
} else if (Wa.tipo === "tabelas") {
Wa.tab.blocos.forEach(function (Za) {
var _a = ra.y + Za.y;
if (!Za.cont) e().titulo(Xa, ra.x + 2, _a, Za.tb.titulo, "SEM ESCALA", Wa.rotulo);
else e().titulo(Xa, ra.x + 2, _a, Za.tb.titulo + " (CONT.)", "SEM ESCALA", Wa.rotulo);
_a += Ja;
Xa.tabela(ra.x + 2, _a, Za.tb.cols, Za.linhas, { fs: na.T.tabela, hl: Ha });
});
}
} catch (Za) {
ea.push("Folha " + Wa.numero + " (" + Wa.titulo + "): " + (Za && Za.message ? Za.message : String(Za)));
Xa.texto(ra.x + 10, ra.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", na.T.titulo, { cor: "#c00000" });
}
Ra.push(Xa);
});
var Sa = wa ? "" : i(va), Ta = la.replace(/^R/i, "") || "00";
var Ua = fa.normalizar({ id: "concvista", nome: "Estrutura de concreto - vista de estrutura", formato: pa.formato, orientacao: "paisagem", origem: "estrutura-vista",
carimbo: { modelo: "RA", empresa: Sa, responsavel: i(da.responsavel), registro: i(da.registro), titulo: i(da.tituloProfissional), obra: i(da.obra), proprietario: i(da.proprietario),
contratante: i(da.contratante), local: i(da.local), codigo: ka, data: ma, revisoes: [[Ta, i(da.descricaoRevisao) || "VISTA DE ESTRUTURA - PRÉ-DIMENSIONAMENTO", ma]] },
folhas: xa.map(function (Wa, Xa) { return { id: Wa.id, n: Xa + 1, conteudo: Wa.titulo, escala: Wa.tipo === "tabelas" ? "SEM ESCALA" : "1:" + pa.escala, numero: ka + " " + la }; }) });
var Va = xa.map(function (Wa, Xa) {
var Ya = Ra[Xa], Za = e().conferir(Ya, Pa);
Qa.textoTexto += Za.textoTexto.length; Qa.textoLinha += Za.textoLinha.length; Qa.foraJanela += Za.foraJanela.length; Qa.total += Za.total;
Qa.porFolha.push({ numero: Wa.numero, textoTexto: Za.textoTexto, textoLinha: Za.textoLinha, foraJanela: Za.foraJanela, detalhe: Za.detalhe || [] });
var _a = W(Oa, Wa, Ya, Ua, Ua.folhas[Xa], qa, na);
var $a = { id: Wa.id, tipo: Wa.tipo, rotulo: Wa.rotulo, numero: Wa.numero, titulo: Wa.titulo, nivel: Wa.nivel, formato: pa.formato, escala: Wa.tipo === "tabelas" ? "SEM ESCALA" : "1:" + pa.escala, svg: _a };
if (da.depurar) $a.caixasTexto = Ya.caixas;
return $a;
});
Va.forEach(function (Wa) { if (/NaN|undefined/.test(Wa.svg)) ea.push("Folha " + Wa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: Va, formato: pa.formato, escala: pa.escala, avisos: ea, verificacao: Qa, prefixo: ka, revisao: la, assinatura: B(ga), cortes: ua.map(function (Wa) { return { letra: Wa.letra, tipo: Wa.tipo, v: Wa.v, motivo: Wa.motivo }; }),
lista: Va.map(function (Wa) { return { numero: Wa.numero, titulo: Wa.titulo, formato: Wa.formato, escala: Wa.escala }; }) };
}
function $(ba, ca) {
if (!ba || !ba.ok) return null;
if (ca === "svg") return ba.folhas.map(function (ea) { return { nome: ea.numero + " " + ea.titulo + ".svg", svg: ea.svg }; });
if (ca === "pdf") { var da = g(); return da ? da.pdf(ba.folhas.map(function (ea) { return ea.svg; }), { titulo: "Vista de estrutura", imagensPorChave: {} }) : null; }
return null;
}
var aa = { VERSAO: 1, AVISO: s, gerar: _, exportar: $, assinatura: B, _int: { ret: t, trechosDaLinha: Q, definirCortes: U, niveisDaVista: D, recorteNivel: E, tabelasDe: X, K: r } };
a.ConcVista = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
