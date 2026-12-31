/*RA:ebc78f746731762a7adc167118b75102:fbffde05938d425461a06fec689d57be*/
(function (a) {
"use strict";
function b(ia, ja) { if (a[ia]) return a[ia]; if (typeof require === "function") { try { return require(ja); } catch (ka) {} } return null; }
function c(ia) { return Array.isArray(ia) ? ia : []; }
function d(ia) { return ia == null ? "" : String(ia); }
function e(ia) { return typeof ia === "number" && isFinite(ia); }
function f(ia, ja) { return e(ia) ? ia : ja; }
function g(ia) { return Math.round(ia * 10000) / 10000; }
function h(ia, ja) { return Number(ia).toFixed(ja == null ? 2 : ja).replace(".", ","); }
function i(ia) { return (ia < 10 ? "0" : "") + ia; }
function j(ia) { if (Array.isArray(ia)) return ia; var ja = [], ka; for (ka in ia || {}) ja.push(ia[ka]); return ja; }
var k = { folga: 0.05, no: 0.02, caixa: 0.16, tolRisco: 0.45, minPerfil: 0.5, beiraLaje: 0.15 ,
prof: 0.70, profVeic: 1.00, faixaVeic: 0.50, afast: 0.20, entreCaixas: 30, porCurva: 3, maxCurvas: 3, curva: 45 * Math.PI / 180 };
var l = /garag|estacion|rampa|\bvia\b|\brua\b/i;
var m = { elet_corrugado_ref: "PVC corrugado reforçado", elet_corrugado: "PVC corrugado", elet_roscavel: "PVC rígido roscável", elet_soldavel: "PVC rígido soldável", elet_aco: "aço galvanizado", elet_pead: "PEAD corrugado", elet_pvc_enterrado: "PVC rígido roscável" };
function n(ia) { var ja = a.BimInst, ka = ja && ja.MATERIAIS && ja.MATERIAIS[ia]; return m[ia] || (ka && ka.nome) || (/^elet_/.test(ia || "") ? "eletroduto" : ia); }
var o = "NBR 5410:2004";
function p(ia, ja) { var ka = ia.x - ja.x, la = ia.y - ja.y, ma = ia.z - ja.z; return Math.sqrt(ka * ka + la * la + ma * ma); }
function q(ia, ja) { var ka = ia.x - ja.x, la = ia.z - ja.z; return Math.sqrt(ka * ka + la * la); }
function r(ia, ja, ka) { return { x: ia.x + (ja.x - ia.x) * ka, y: ia.y + (ja.y - ia.y) * ka, z: ia.z + (ja.z - ia.z) * ka }; }
function s(ia, ja, ka, la) {
var ma = [ja.x - ia.x, ja.y - ia.y, ja.z - ia.z], na = [la.x - ka.x, la.y - ka.y, la.z - ka.z], oa = [ia.x - ka.x, ia.y - ka.y, ia.z - ka.z];
function pa(za, Aa) { return za[0] * Aa[0] + za[1] * Aa[1] + za[2] * Aa[2]; }
var qa = pa(ma, ma), ra = pa(na, na), sa = pa(na, oa), ta, ua, va, wa, xa;
function ya(za) { return za < 0 ? 0 : za > 1 ? 1 : za; }
if (qa <= 1e-12 && ra <= 1e-12) return { d: p(ia, ka), s: 0, t: 0 };
if (qa <= 1e-12) { ta = 0; ua = ya(sa / ra); }
else { va = pa(ma, oa); if (ra <= 1e-12) { ua = 0; ta = ya(-va / qa); } else { wa = pa(ma, na); xa = qa * ra - wa * wa; ta = xa > 1e-12 ? ya((wa * sa - va * ra) / xa) : 0; ua = (wa * ta + sa) / ra; if (ua < 0) { ua = 0; ta = ya(-va / qa); } else if (ua > 1) { ua = 1; ta = ya((wa - va) / qa); } } }
return { d: p(r(ia, ja, ta), r(ka, la, ua)), s: ta, t: ua };
}
function t(ia, ja, ka, la) {
var ma = ja.x - ia.x, na = ja.z - ia.z, oa = la.x - ka.x, pa = la.z - ka.z, qa = ma * pa - na * oa; if (Math.abs(qa) < 1e-9) return null;
var ra = ((ka.x - ia.x) * pa - (ka.z - ia.z) * oa) / qa, sa = ((ka.x - ia.x) * na - (ka.z - ia.z) * ma) / qa;
return ra >= -1e-6 && ra <= 1 + 1e-6 && sa >= -1e-6 && sa <= 1 + 1e-6 ? { s: Math.max(0, Math.min(1, ra)), t: Math.max(0, Math.min(1, sa)) } : null;
}
function u(ia, ja) { var ka = false, la, ma; for (la = 0, ma = ja.length - 1; la < ja.length; ma = la++) { var na = ja[la], oa = ja[ma], pa = na.z != null ? na.z : na[1], qa = oa.z != null ? oa.z : oa[1], ra = na.x != null ? na.x : na[0], sa = oa.x != null ? oa.x : oa[0]; if ((pa > ia.z) !== (qa > ia.z) && ia.x < (sa - ra) * (ia.z - pa) / (qa - pa) + ra) ka = !ka; } return ka; }
function v(ia, ja) { var ka = 1e9, la, ma; for (la = 0, ma = ja.length - 1; la < ja.length; ma = la++) { var na = { x: ja[ma].x != null ? ja[ma].x : ja[ma][0], y: 0, z: ja[ma].z != null ? ja[ma].z : ja[ma][1] }, oa = { x: ja[la].x != null ? ja[la].x : ja[la][0], y: 0, z: ja[la].z != null ? ja[la].z : ja[la][1] }; var pa = { x: ia.x, y: 0, z: ia.z }; ka = Math.min(ka, s(na, oa, pa, pa).d); } return ka; }
function w(ia, ja) {
if (ja && e(ja.terreno)) return ja.terreno;
var ka = null; c(ia && ia.leitura && ia.leitura.pavimentos).forEach(function (la) { if (e(la.cota) && (ka === null || Math.abs(la.cota) < Math.abs(ka))) ka = la.cota; }); return ka === null ? 0 : ka;
}
function x(ia) { return c(ia && ia.leitura && ia.leitura.ambientes).filter(function (ja) { return l.test(d(ja.nome)) && c(ja.pts).length >= 3; }); }
function y(ia) { var ja = f(ia.diametro, null); if (ja != null) return ja; return e(+ia.dn) ? +ia.dn / 1000 : 0.025; }
var z = { "ele-caixa-enterrada": 1, "ele-caixa-passagem-pvc": 1 };
function A(ia, ja) {
var ka = ia || (a.BIM && a.BIM.familiaAvaliar ? function (pa, qa, ra) { return a.BIM.familiaAvaliar(pa, qa, ra); } : null), la = null;
try {
if (ka) la = ka(ja.famId, ja.tipoId, ja.inst || {});
if (!la) { var ma = b("FamiliasRA", "./familiasra.js"), na = b("Familia", "./familia.js"), oa = ma && (ma.obter(ja.famId) || ma.obter(ja.famId, true)); if (oa && na) la = na.avaliar(oa, ja.tipoId || (oa.tipos && oa.tipos[0] ? oa.tipos[0].id : ""), ja.inst || {}); }
} catch (pa) { la = null; }
return la && la.valores ? la : null;
}
function B(ia) { return ia === "ele-caixa-passagem-pvc" ? "Caixa de passagem de PVC para piso" : "Caixa de passagem enterrada"; }
function C(ia, ja) {
var ka = ja.valores, la = ia.famId === "ele-caixa-passagem-pvc", ma = ia.y + f(ka.Altura_montagem, 0), na = la ? f(ka.Tampa_esp, 0.05) : f(ka.Tampa, 0.07);
var oa = la ? ma - f(ka.Altura, 0.311) : ma - na - f(ka.Altura, 0.3), pa = la ? f(ka.Diametro, 0.3) : f(ka.Largura, 0.3);
return { id: ia.id, peca: ia.famId, nome: d(ia.nome), x: ia.x, y: ia.y, z: ia.z, tampa: ma, fundo: oa, largura: pa, prof: null, solo: true, nomePeca: B(ia.famId),
externa: la ? pa + 2 * f(ka.Saida_adaptador, 0.037) : f(ka.Largura_externa, pa), parede: la ? null : f(ka.Parede, 0.03), tampaEsp: na, brita: la ? 0 : f(ka.Brita, 0.1), britaLado: f(ka.Lado_brita, pa + 0.3),
eixo: la ? f(ka.Eixo_bocas, 0.191) : f(ka.Profundidade_eixo, na + f(ka.Altura, 0.3) / 2), bocas: { direita: !!ka.Boca_direita, esquerda: !!ka.Boca_esquerda, frente: !!ka.Boca_frente, fundos: !!ka.Boca_fundos },
derivada: !la, familia: { famId: ia.famId, tipoId: ia.tipoId, inst: ia.inst || {} }, aval: ja };
}
function D(ia, ja, ka) {
var la = b("BimInst", "./biminst.js"), ma = [], na = (ia && ia.instalacoes) || {};
c(na.pecas).forEach(function (oa) {
if (!/^caixa_/.test(d(oa.peca)) || !e(oa.x) || !e(oa.y) || !e(oa.z)) return;
var pa = (la && la.PECAS && la.PECAS[oa.peca]) || {}, qa, ra, sa, ta = null;
if (oa.peca === "caixa_inspecao" || oa.peca === "caixa_passagem" || oa.peca === "caixa_areia") { ta = f(oa.prof, f(pa.prof, null)); sa = e(+oa.dn) ? +oa.dn / 1000 : f(pa.r, 0.15) * 2; qa = oa.y; ra = ta == null ? oa.y - 0.1 : oa.y - ta; }
else { var ua = f(pa.hh, f(pa.h, 0.1)); sa = f(pa.w, f(pa.r, 0.05) * 2); qa = oa.y + ua / 2; ra = oa.y - ua / 2; ta = null; }
if (ra < ja - k.folga) ma.push({ id: oa.id, peca: oa.peca, nome: d(oa.nome), x: oa.x, y: oa.y, z: oa.z, tampa: qa, fundo: ra, largura: sa, prof: ta, solo: /inspecao|passagem|areia/.test(oa.peca), nomePeca: pa.nome || oa.peca });
});
j(ia && ia.familias).forEach(function (oa) {
if (!oa || !/^ele-caixa/.test(d(oa.famId)) || /aterramento/.test(d(oa.famId)) || !e(oa.x) || !e(oa.y) || !e(oa.z)) return;
if (z[oa.famId]) { var pa = A(ka, oa); if (pa) { var qa = C(oa, pa); if (qa.fundo < ja - k.folga) ma.push(qa); return; } }
var ra = 0.1; if (oa.y - ra / 2 < ja - k.folga) ma.push({ id: oa.id, peca: oa.famId, nome: d(oa.nome), x: oa.x, y: oa.y, z: oa.z, tampa: oa.y + ra / 2, fundo: oa.y - ra / 2, largura: 0.1, prof: null, solo: false, nomePeca: "Caixa (" + oa.famId + ")" });
});
return ma;
}
function E(ia, ja) { var ka = Math.max(k.caixa, Math.max(ia.largura, ia.externa || 0) / 2 + 0.05); return q(ia, ja) <= ka && ja.y >= ia.fundo - 0.12 && ja.y <= ia.tampa + 0.12; }
function F(ia, ja, ka) {
var la = [];
ja.forEach(function (ma) {
if (!ma.familia) return;
if (ia.some(function (pa) { return E(ma, pa.p1) || E(ma, pa.p2); })) return;
var na = Math.max(k.caixa, ma.externa / 2 + 0.05), oa = null;
ia.forEach(function (pa) {
var qa = { x: ma.x, y: 0, z: ma.z }, ra = { x: pa.p1.x, y: 0, z: pa.p1.z }, sa = { x: pa.p2.x, y: 0, z: pa.p2.z }, ta = s(ra, sa, qa, qa);
if (ta.d <= na && (!oa || ta.d < oa.d)) oa = { d: ta.d, y: pa.p1.y + (pa.p2.y - pa.p1.y) * ta.s, seg: pa.id };
});
if (oa) la.push({ tipo: "caixa-sem-entrada", caixa: ma.id, trecho: oa.seg, texto: (ma.nome || ma.nomePeca) + " está em planta sobre a linha, mas nenhum eletroduto entra nela: a linha passa a " + h(ka - oa.y) + " m de profundidade e a boca fica a " + h(ma.eixo) + " m. Ligue o eletroduto na boca ou ajuste a altura da caixa." });
});
return la;
}
function G(ia) {
return c(ia && ia.caixas).filter(function (ja) { return ja && ja.ativo !== false && (ja.tipo === "laje" || ja.tipo === "piso") && c(ja.contorno).length >= 3 && e(ja.cy) && e(ja.altura); })
.map(function (ja) { return { pts: ja.contorno, y0: ja.cy - ja.altura / 2, y1: ja.cy + ja.altura / 2 }; });
}
function H(ia, ja, ka, la) {
var ma = Math.max(2, Math.ceil(p(ia.p1, ia.p2) / 0.1)), na, oa;
function pa(qa) { return oa.y - ja >= qa.y0 - 0.005 && oa.y <= qa.y1 + 0.005 && (u(oa, qa.pts) || v(oa, qa.pts) <= k.beiraLaje); }
for (na = 0; na <= ma; na++) { oa = r(ia.p1, ia.p2, na / ma); if (oa.y < la - k.folga && !ka.some(pa)) return false; }
return true;
}
function I(ia, ja) {
var ka = G(ia);
return c(ia && ia.instalacoes && ia.instalacoes.trechos).filter(function (la) {
return la && la.sistema === "eletrica" && la.p1 && la.p2 && Math.min(la.p1.y, la.p2.y) < ja - k.folga && p(la.p1, la.p2) > 0.005 && !H(la, y(la) / 2, ka, ja);
}).map(function (la) { var ma = y(la); return { id: la.id, t: la, p1: la.p1, p2: la.p2, r: ma / 2, dn: e(+la.dn) ? +la.dn : Math.round(ma * 1000), material: d(la.material), deitado: q(la.p1, la.p2) > Math.abs(la.p2.y - la.p1.y), comp: p(la.p1, la.p2) }; });
}
function J(ia, ja) {
var ka = [];
function la(qa) {
var ra = null, sa; for (sa = 0; sa < ja.length; sa++) if (E(ja[sa], qa)) { ra = ja[sa]; break; }
for (sa = 0; sa < ka.length; sa++) if ((ra && ka[sa].caixa === ra) || p(ka[sa], qa) <= k.no) return sa;
ka.push({ x: qa.x, y: qa.y, z: qa.z, caixa: ra, arestas: [] }); return ka.length - 1;
}
ia.forEach(function (qa, ra) { qa.a = la(qa.p1); qa.b = la(qa.p2); ka[qa.a].arestas.push(ra); if (qa.b !== qa.a) ka[qa.b].arestas.push(ra); });
var ma = ka.map(function (qa, ra) { return ra; }); function na(qa) { while (ma[qa] !== qa) { ma[qa] = ma[ma[qa]]; qa = ma[qa]; } return qa; }
ia.forEach(function (qa) { ma[na(qa.a)] = na(qa.b); });
var oa = {}, pa = 0; ia.forEach(function (qa) { var ra = na(qa.a); if (oa[ra] == null) oa[ra] = pa++; qa.rede = oa[ra]; });
ka.forEach(function (qa, ra) { qa.rede = oa[na(ra)]; });
return { nos: ka, n: pa };
}
function K(ia, ja, ka) {
var la = null, ma = 0;
function na(qa, ra, sa, ta) {
if (!la || ta > la.comp + 1e-9) la = { comp: ta, lista: sa.slice() };
if (++ma > 20000) return;
ia.nos[qa].arestas.forEach(function (ua) {
if (!ka[ua]) return; var va = ja[ua], wa = va.a === qa ? va.b : va.a; if (ra[wa]) return;
ra[wa] = 1; sa.push({ k: ua, de: qa, para: wa }); na(wa, ra, sa, ta + va.comp); sa.pop(); delete ra[wa];
});
}
var oa = [], pa = []; ia.nos.forEach(function (qa, ra) { var sa = qa.arestas.filter(function (ta) { return ka[ta]; }).length; if (sa) { pa.push(ra); if (sa === 1) oa.push(ra); } });
(oa.length ? oa : pa).forEach(function (qa) { var ra = {}; ra[qa] = 1; na(qa, ra, [], 0); });
return la && la.lista.length ? la.lista : null;
}
function L(ia, ja) {
var ka = ia && ia.alimentador; if (!ka || c(ka.trechos).indexOf(ja) < 0) return null;
var la = c(ia.fases && ia.fases.fases).length || (ka.nCarr === 2 ? 1 : 3), ma = e(ka.secao) ? ka.secao : null, na = e(ka.pe) ? ka.pe : null;
return { id: "AL", nome: "Alimentador do QGBT", alim: true, secao: ma, pe: na, cond: (la > 1 ? la : "") + "F+N+PE", n: la + 2, conds: [{ fn: "F", n: la, s: ma }, { fn: "N", n: 1, s: ma }, { fn: "PE", n: 1, s: na }] };
}
function M(ia, ja) {
var ka = L(ia, ja), la = ia && ia.eletrodutos && ia.eletrodutos[ja]; if (!la) return ka ? [ka] : [];
return (ka ? [ka] : []).concat(c(la.circuitos).map(function (ma) {
var na = c(ia.circuitos).filter(function (ra) { return ra.id === ma; })[0]; if (!na) return null;
var oa = (na.cond && na.cond[ja]) || {}, pa = na.dim && na.dim.secao, qa = [];
if (oa.F) qa.push((oa.F > 1 ? oa.F : "") + "F"); if (oa.N) qa.push("N"); if (oa.PE) qa.push("PE"); if (oa.R) qa.push((oa.R > 1 ? oa.R : "") + "R");
return { id: ma, nome: d(na.nome), secao: e(pa) ? pa : null, cond: qa.join("+"), n: (oa.F || 0) + (oa.N || 0) + (oa.PE || 0) + (oa.R || 0),
conds: ["F", "N", "PE", "R"].map(function (ra) { return { fn: ra, n: oa[ra] || 0, s: e(pa) ? pa : null }; }) };
}).filter(Boolean));
}
function N(ia) {
var ja = ia.secao != null ? " " + String(ia.secao).replace(".", ",") + " mm²" : "";
return ia.alim ? ia.nome + " " + ia.cond + ja + (ia.pe != null && ia.pe !== ia.secao ? " (PE " + String(ia.pe).replace(".", ",") + " mm²)" : "") : ia.id + (ia.cond ? " " + ia.cond : "") + ja;
}
function O(ia) { return /unipolar|multipolar|0[,.]6\s*\/\s*1/i.test(d(ia && ia.cabo)); }
function P(ia, ja) { return ja - Math.max(ia.p1.y, ia.p2.y) - ia.r; }
function Q(ia, ja) {
var ka = Math.max(2, Math.ceil(ia.comp / 0.1)), la, ma;
for (la = 0; la <= ka; la++) { var na = r(ia.p1, ia.p2, la / ka); for (ma = 0; ma < ja.length; ma++) if (u(na, ja[ma].pts) || v(na, ja[ma].pts) <= k.faixaVeic) return { v: k.profVeic, veic: d(ja[ma].nome) }; }
return { v: k.prof, veic: null };
}
function R(ia) {
var ja = b("BimInst", "./biminst.js");
return c(ia && ia.instalacoes && ia.instalacoes.trechos).filter(function (ka) { return ka && ka.sistema !== "eletrica" && ka.p1 && ka.p2; }).map(function (ka) {
var la = f(ka.diametro, e(+ka.dn) ? +ka.dn / 1000 : 0.05), ma = ja && ja.SISTEMAS && ja.SISTEMAS[ka.sistema];
return { id: ka.id, sistema: ka.sistema, nome: ma ? ma.nome : ka.sistema, dn: ka.dn, p1: ka.p1, p2: ka.p2, r: la / 2 };
});
}
function S(ia, ja, ka, la, ma, na) {
var oa = [];
function pa(Ba) { oa.push(Ba); }
ia.forEach(function (Ba) {
var Ca = Q(Ba, ma); Ba.exig = Ca.v; Ba.veic = Ca.veic; Ba.prof = Ba.deitado ? g(P(Ba, na)) : null; Ba.sit = "ok"; Ba.cruz = [];
if (Ba.prof != null && Ba.prof < Ba.exig - 0.0005) { Ba.sit = "raso"; pa({ tipo: "raso", trecho: Ba.id, rede: Ba.rede, valor: Ba.prof, exigido: Ba.exig, texto: "Eletroduto " + Ba.id + " a " + h(Ba.prof) + " m de profundidade (mínimo " + h(Ba.exig) + " m" + (Ca.veic ? ", sob " + Ca.veic : "") + ")", norma: o + " 6.2.11.6.3" }); }
ja.forEach(function (Da) {
var Ea = s(Ba.p1, Ba.p2, Da.p1, Da.p2), Fa = Ea.d - Ba.r - Da.r, Ga = r(Ba.p1, Ba.p2, Ea.s);
if (Ga.y > na - k.folga) return;
var Ha = t(Ba.p1, Ba.p2, Da.p1, Da.p2);
if (Ha) { var Ia = r(Ba.p1, Ba.p2, Ha.s), Ja = r(Da.p1, Da.p2, Ha.t); if (Ja.y < na) Ba.cruz.push({ f: Ha.s, y: Ja.y, r: Da.r, sistema: Da.sistema, nome: Da.nome, dn: Da.dn, id: Da.id, dist: g(Math.max(0, Math.abs(Ia.y - Ja.y) - Ba.r - Da.r)), ok: Fa >= k.afast - 0.0005 }); }
if (Fa < k.afast - 0.0005) pa({ tipo: "afastamento", trecho: Ba.id, outro: Da.id, rede: Ba.rede, valor: g(Math.max(0, Fa)), exigido: k.afast, texto: "Eletroduto " + Ba.id + " a " + h(Math.max(0, Fa)) + " m da linha de " + Da.nome + " (mínimo " + h(k.afast) + " m)", norma: o + " 6.2.11.6.5" });
});
});
var qa, ra; for (qa = 0; qa < ia.length; qa++) for (ra = qa + 1; ra < ia.length; ra++) {
var sa = ia[qa], ta = ia[ra]; if (sa.rede === ta.rede) continue; var ua = t(sa.p1, sa.p2, ta.p1, ta.p2); if (!ua) continue;
var va = r(sa.p1, sa.p2, ua.s), wa = r(ta.p1, ta.p2, ua.t), xa = Math.abs(va.y - wa.y) - sa.r - ta.r; if (va.y > na || wa.y > na) continue;
sa.cruz.push({ f: ua.s, y: wa.y, r: ta.r, sistema: "eletrica", nome: "outra linha elétrica", dn: ta.dn, id: ta.id, dist: g(Math.max(0, xa)), ok: xa >= k.afast - 0.0005 });
if (xa < k.afast - 0.0005) pa({ tipo: "cruzamento", trecho: sa.id, outro: ta.id, rede: sa.rede, valor: g(Math.max(0, xa)), exigido: k.afast, texto: "Linhas elétricas " + sa.id + " e " + ta.id + " se cruzam a " + h(Math.max(0, xa)) + " m (mínimo " + h(k.afast) + " m)", norma: o + " 6.2.11.6.4" });
}
la.nos.forEach(function (Ba) { if (!Ba.caixa && Ba.arestas.length >= 3 && Ba.y < na - k.folga) pa({ tipo: "derivacao", rede: Ba.rede, x: Ba.x, z: Ba.z, texto: "Derivação enterrada sem caixa (" + Ba.arestas.length + " eletrodutos no mesmo ponto)", norma: o + " 6.2.11.1.9 b" }); });
var ya; for (ya = 0; ya < la.n; ya++) {
var za = ia.filter(function (Ba) { return Ba.rede === ya; }), Aa = la.nos.some(function (Ba) { return Ba.rede === ya && Ba.caixa; });
if (Aa && za.some(function (Ba) { return !O(Ba.t); })) pa({ tipo: "cabo", rede: ya, trecho: za[0].id, texto: "Condutor isolado 450/750 V em trecho com caixa enterrada: usar cabo unipolar ou multipolar", norma: o + " 6.2.11.6.1" });
}
return oa;
}
function T(ia, ja) { var ka = Math.sqrt(ia[0] * ia[0] + ia[1] * ia[1] + ia[2] * ia[2]), la = Math.sqrt(ja[0] * ja[0] + ja[1] * ja[1] + ja[2] * ja[2]); if (!(ka > 1e-9 && la > 1e-9)) return 0; return Math.acos(Math.max(-1, Math.min(1, (ia[0] * ja[0] + ia[1] * ja[1] + ia[2] * ja[2]) / ka / la))); }
function U(ia, ja, ka) {
var la = 0, ma = 0, na = [], oa = null, pa = [];
ia.forEach(function (qa, ra) {
var sa = [qa.B.x - qa.A.x, qa.B.y - qa.A.y, qa.B.z - qa.A.z];
if (oa) { var ta = T(oa, sa) * 180 / Math.PI; if (ta >= 5) ma += ta; }
la += qa.comp; na.push(qa.id); oa = sa;
if (qa.caixaB || ra === ia.length - 1) { pa.push({ comp: g(la), curvas: Math.ceil(ma / 90 - 0.02), ids: na }); la = 0; ma = 0; na = []; oa = null; }
});
pa.forEach(function (qa) {
var ra = k.entreCaixas - k.porCurva * qa.curvas;
if (qa.comp > ra + 0.0005) ja.push({ tipo: "lance", rede: ka, trecho: qa.ids[0], valor: qa.comp, exigido: ra, texto: h(qa.comp) + " m sem caixa (máximo " + h(ra, 0) + " m com " + qa.curvas + " curva(s))", norma: o + " 6.2.11.1.6 b" });
if (qa.curvas > k.maxCurvas) ja.push({ tipo: "curvas", rede: ka, trecho: qa.ids[0], valor: qa.curvas, exigido: k.maxCurvas, texto: qa.curvas + " curvas entre caixas (máximo " + k.maxCurvas + ")", norma: o + " 6.2.11.1.7" });
});
return pa;
}
function V(ia) { var ja = 0; ia.forEach(function (ka) { if (!ka.nome) ka.nome = "CX-" + i(++ja); }); }
function W(ia, ja) {
ia.trechos.forEach(function (ma, na) { ma.nome = "T" + (na + 1); ma.circ = M(ja, ma.id); ma.circTxt = ma.circ.map(N); });
var ka = {}; ia.circuitos = [];
ia.trechos.forEach(function (ma) { ma.circ.forEach(function (na) { var oa = na.id; if (!ka[oa]) { ka[oa] = { id: na.id, nome: na.nome, secao: na.secao, pe: na.pe, alim: na.alim, trechos: [] }; ia.circuitos.push(ka[oa]); } ka[oa].trechos.push(ma.nome + (na.cond ? " " + na.cond : "")); }); });
var la = ia.trechos.filter(function (ma) { return ma.prof != null; });
ia.profMin = la.length ? Math.min.apply(null, la.map(function (ma) { return ma.prof; })) : null;
return ia;
}
function X(ia, ja, ka, la, ma, na, oa) {
var pa = 0, qa = [], ra = [], sa = [], ta = {};
function ua(za, Aa) { var Ba = ia.nos[za].caixa; if (Ba && !ta[Ba.id]) { ta[Ba.id] = 1; var Ca = {}, Da; for (Da in Ba) Ca[Da] = Ba[Da]; Ca.s = Aa; sa.push(Ca); } }
ka.forEach(function (za, Aa) {
var Ba = ja[za.k], Ca = za.de === Ba.a ? Ba.p1 : Ba.p2, Da = za.de === Ba.a ? Ba.p2 : Ba.p1, Ea = q(Ca, Da);
if (!Aa) { ra.push({ x: Ca.x, z: Ca.z, s: 0 }); ua(za.de, 0); }
qa.push({ id: Ba.id, k: za.k, A: Ca, B: Da, comp: Ba.comp, caixaB: !!ia.nos[za.para].caixa, s0: pa, s1: pa + Ea, g: Ba, invertido: za.de !== Ba.a });
pa += Ea; ra.push({ x: Da.x, z: Da.z, s: pa }); ua(za.para, pa);
});
if (pa < k.minPerfil) return null;
var va = ja[ka[0].k].rede; U(qa, na, va);
var wa = qa.map(function (za) {
return { id: za.id, s0: za.s0, s1: za.s1, y0: za.A.y, y1: za.B.y, x0: za.A.x, z0: za.A.z, x1: za.B.x, z1: za.B.z, dn: za.g.dn, r: za.g.r, material: za.g.material, materialNome: n(za.g.material), comp_m: za.comp, compH: za.s1 - za.s0, deitado: za.g.deitado, prof: za.g.prof, exig: za.g.exig, veic: za.g.veic, sit: za.g.sit, caboOk: O(za.g.t) };
});
var xa = []; qa.forEach(function (za) { za.g.cruz.forEach(function (Aa) { var Ba = za.invertido ? 1 - Aa.f : Aa.f, Ca = {}, Da; for (Da in Aa) Ca[Da] = Aa[Da]; Ca.s = za.s0 + (za.s1 - za.s0) * Ba; xa.push(Ca); }); });
V(sa);
var ya = [ia.nos[ka[0].de], ia.nos[ka[ka.length - 1].para]];
return W({ rede: va, comprimento_m: pa, terreno: ma, vertices: ra, trechos: wa, caixas: sa, cruz: xa, pontas: ya.map(function (za) { return { x: za.x, y: za.y, z: za.z, sobe: za.y >= ma - k.folga, caixa: za.caixa ? za.caixa.id : null }; }) }, oa);
}
function Y(ia) { return j(ia && ia.familias).filter(function (ja) { return ja && /quadro/i.test(d(ja.famId)) && e(ja.x) && e(ja.z); }); }
function Z(ia) {
var ja = ia.comprimento_m;
ia.vertices.reverse().forEach(function (la) { la.s = ja - la.s; });
ia.trechos.reverse().forEach(function (la) { var ma = la.s0, na = la.y0, oa = la.x0, pa = la.z0; la.s0 = ja - la.s1; la.s1 = ja - ma; la.y0 = la.y1; la.y1 = na; la.x0 = la.x1; la.x1 = oa; la.z0 = la.z1; la.z1 = pa; });
ia.caixas.forEach(function (la) { la.s = ja - la.s; }); ia.caixas.sort(function (la, ma) { return la.s - ma.s; });
ia.cruz.forEach(function (la) { la.s = ja - la.s; }); if (ia.pontas) ia.pontas.reverse();
ia.trechos.forEach(function (la, ma) { la.nome = "T" + (ma + 1); });
var ka = {}; ia.circuitos = []; ia.trechos.forEach(function (la) { la.circ.forEach(function (ma) { if (!ka[ma.id]) { ka[ma.id] = { id: ma.id, nome: ma.nome, secao: ma.secao, pe: ma.pe, alim: ma.alim, trechos: [] }; ia.circuitos.push(ka[ma.id]); } ka[ma.id].trechos.push(la.nome + (ma.cond ? " " + ma.cond : "")); }); });
return ia;
}
function _(ia, ja) {
ja = ja || {};
var ka = ja.A || null, la = w(ka, ja), ma = I(ia, la), na = D(ia, la, ja.avaliarFam);
var oa = J(ma, na), pa = S(ma, R(ia), na, oa, x(ka), la);
var qa = {}, ra; for (ra = 0; ra < ma.length; ra++) qa[ra] = 1;
var sa = [], ta, ua = Y(ia);
while ((ta = K(oa, ma, qa))) {
ta.forEach(function (Aa) { delete qa[Aa.k]; });
var va = X(oa, ma, ta, na, la, pa, ka); if (!va) continue;
if (ua.length && va.pontas.length === 2) { var wa = Math.min.apply(null, ua.map(function (Aa) { return q(va.pontas[0], Aa); })), xa = Math.min.apply(null, ua.map(function (Aa) { return q(va.pontas[1], Aa); })); if (xa < wa - 0.01) Z(va); }
sa.push(va);
}
sa.sort(function (Aa, Ba) { return Ba.comprimento_m - Aa.comprimento_m; });
var ya = {}, za = 0; sa.forEach(function (Aa, Ba) { Aa.id = "enterrada-" + (Ba + 1); Aa.nome = "LINHA " + (Ba + 1); Aa.caixas.forEach(function (Ca) { var Da = c(na).filter(function (Ea) { return Ea.id === Ca.id; })[0]; if (Da && Da.nome) { Ca.nome = Da.nome; return; } if (!ya[Ca.id]) ya[Ca.id] = "CX-" + i(++za); Ca.nome = ya[Ca.id]; }); });
sa.forEach(function (Aa) { var Ba = {}; Aa.trechos.forEach(function (Ca) { Ba[Ca.id] = 1; }); Aa.violacoes = pa.filter(function (Ca) { return (Ca.trecho && Ba[Ca.trecho]) || (Ca.tipo === "cabo" && Ca.rede === Aa.rede) || (Ca.tipo === "derivacao" && Ca.rede === Aa.rede); }); });
return { tem: ma.length > 0, terreno: la, redes: sa, violacoes: pa, segmentos: ma.length, caixas: na, avisos: F(ma, na, la), norma: o, exemplarLicenciado: false };
}
var $ = { dn: 32, prof: k.prof };
function aa(ia) { var ja = []; c(ia).forEach(function (ka) { if (!ka || !e(ka.x) || !e(ka.z)) return; var la = ja[ja.length - 1]; if (!la || Math.abs(la.x - ka.x) + Math.abs(la.z - ka.z) > 1e-3) ja.push({ x: ka.x, z: ka.z }); }); return ja; }
function ba(ia, ja, ka) {
ka = ka || {}; var la = b("HidPerfil", "./hidperfil.js"); if (!la || !la._int) return null;
var ma = aa(ja && ja.pontos); if (ma.length < 2) return null; var na = la._int.linha(ma); if (!(na.L >= k.minPerfil)) return null;
var oa = ka.A || null, pa = e(ja.terreno) ? ja.terreno : w(oa, null), qa = I(ia, pa), ra = D(ia, pa, ka.avaliarFam);
var sa = J(qa, ra), ta = S(qa, R(ia), ra, sa, x(oa), pa);
var ua = qa.map(function (Ea, Fa) { var Ga = la._int.juntoDoCaminho(na, { p1: Ea.p1, p2: Ea.p2, sistema: "eletrica" }); if (Ga) { Ga.g = Ea; Ga.k = Fa; } return Ga; }).filter(Boolean);
ua.sort(function (Ea, Fa) { return Math.abs(Ea.d - Fa.d) > 0.06 ? Ea.d - Fa.d : (Fa.s1 - Fa.s0) - (Ea.s1 - Ea.s0); });
var va = []; ua.forEach(function (Ea) { if (!va.some(function (Fa) { return Math.min(Fa.s1, Ea.s1) - Math.max(Fa.s0, Ea.s0) > 0.12; })) va.push(Ea); });
va.sort(function (Ea, Fa) { return Ea.s0 - Fa.s0; });
var wa;
if (va.length) {
var xa = va[0].s0;
var ya = va.map(function (Ea) {
var Fa = Ea.g, Ga = Ea.dir > 0, Ha = r(Fa.p1, Fa.p2, Ga ? Ea.f0 : Ea.f1), Ia = r(Fa.p1, Fa.p2, Ga ? Ea.f1 : Ea.f0);
return { id: Fa.id, s0: Ea.s0 - xa, s1: Ea.s1 - xa, y0: Ea.y0, y1: Ea.y1, x0: Ha.x, z0: Ha.z, x1: Ia.x, z1: Ia.z, dn: Fa.dn, r: Fa.r, material: Fa.material, materialNome: n(Fa.material), comp_m: Ea.s1 - Ea.s0, compH: Ea.s1 - Ea.s0, deitado: Fa.deitado, prof: Fa.prof, exig: Fa.exig, veic: Fa.veic, sit: Fa.sit, caboOk: O(Fa.t), g: Fa, inv: !Ga, f0: Ea.f0, f1: Ea.f1 };
});
var za = ra.map(function (Ea) { var Fa = la._int.projetar(na, Ea); if (!Fa || Fa.d > k.tolRisco) return null; var Ga = {}, Ha; for (Ha in Ea) Ga[Ha] = Ea[Ha]; Ga.s = Fa.s - xa; return Ga; }).filter(Boolean).filter(function (Ea) { return Ea.s > -k.tolRisco && Ea.s < ya[ya.length - 1].s1 + k.tolRisco; });
za.sort(function (Ea, Fa) { return Ea.s - Fa.s; }); V(za);
var Aa = []; ya.forEach(function (Ea) { Ea.g.cruz.forEach(function (Fa) { if (Fa.f < Ea.f0 - 1e-6 || Fa.f > Ea.f1 + 1e-6) return; var Ga = (Fa.f - Ea.f0) / Math.max(1e-6, Ea.f1 - Ea.f0), Ha = {}, Ia; for (Ia in Fa) Ha[Ia] = Fa[Ia]; Ha.s = Ea.s0 + (Ea.s1 - Ea.s0) * (Ea.inv ? 1 - Ga : Ga); Aa.push(Ha); }); delete Ea.g; });
var Ba = ya[ya.length - 1].s1;
wa = { rede: va[0].g.rede, comprimento_m: Ba, terreno: pa, vertices: [{ x: ya[0].x0, z: ya[0].z0, s: 0 }].concat(ya.map(function (Ea) { return { x: Ea.x1, z: Ea.z1, s: Ea.s1 }; })), trechos: ya, caixas: za, cruz: Aa, pontas: [] };
var Ca = {}; ya.forEach(function (Ea) { Ca[Ea.id] = 1; });
wa.violacoes = ta.filter(function (Ea) { return (Ea.trecho && Ca[Ea.trecho]) || ((Ea.tipo === "cabo" || Ea.tipo === "derivacao") && va.some(function (Fa) { return Fa.g.rede === Ea.rede; })); });
var Da = ya.map(function (Ea) { return { id: Ea.id, comp: Ea.comp_m, A: { x: Ea.x0, y: Ea.y0, z: Ea.z0 }, B: { x: Ea.x1, y: Ea.y1, z: Ea.z1 }, caixaB: za.some(function (Fa) { return Math.abs(Fa.s - Ea.s1) < k.tolRisco; }) }; });
U(Da, wa.violacoes, wa.rede);
} else wa = ca(na, ja, pa);
if (!wa) return null;
W(wa, oa); wa.id = ja.id; wa.nome = d(ja.nome) || "ELÉTRICA"; wa.manual = true;
return wa;
}
function ca(ia, ja, ka) {
var la = e(ja.dn) ? ja.dn : $.dn, ma = e(ja.prof) ? ja.prof : $.prof, na = la / 2000, oa = ka - ma - na;
var pa = [0], qa, ra; for (qa = 1; qa < ia.s.length; qa++) { var sa = ia.s[qa - 1], ta = ia.s[qa] - sa, ua = Math.max(1, Math.ceil(ta / k.entreCaixas - 1e-9)); for (ra = 1; ra <= ua; ra++) pa.push(sa + ta * ra / ua); }
function va(Da) { for (var Ea = 1; Ea < ia.P.length; Ea++) if (Da <= ia.s[Ea] + 1e-9 || Ea === ia.P.length - 1) { var Fa = ia.s[Ea] - ia.s[Ea - 1], Ga = Fa > 0 ? Math.max(0, Math.min(1, (Da - ia.s[Ea - 1]) / Fa)) : 0; return { x: ia.P[Ea - 1].x + (ia.P[Ea].x - ia.P[Ea - 1].x) * Ga, z: ia.P[Ea - 1].z + (ia.P[Ea].z - ia.P[Ea - 1].z) * Ga }; } }
var wa = pa.map(function (Da, Ea) { var Fa = va(Da); return { id: ja.id + "-cx" + (Ea + 1), peca: "caixa_passagem", nome: "CX-" + i(Ea + 1), x: Fa.x, z: Fa.z, s: Da, tampa: ka, fundo: oa - na - 0.1, largura: 0.3, prof: null, solo: true, proposta: true, nomePeca: "Caixa de passagem (proposta)" }; });
var xa = k.prof, ya = ma < xa - 0.0005 ? "raso" : "ok", za = [];
var Aa = []; for (qa = 1; qa < pa.length; qa++) { var Ba = va(pa[qa - 1]), Ca = va(pa[qa]); Aa.push({ id: ja.id + "-t" + qa, s0: pa[qa - 1], s1: pa[qa], y0: oa, y1: oa, x0: Ba.x, z0: Ba.z, x1: Ca.x, z1: Ca.z, dn: la, r: na, material: "", materialNome: "a definir", comp_m: pa[qa] - pa[qa - 1], compH: pa[qa] - pa[qa - 1], deitado: true, prof: ma, exig: xa, veic: null, sit: ya, caboOk: true }); }
if (ya === "raso") za.push({ tipo: "raso", valor: ma, exigido: xa, texto: "Profundidade proposta de " + h(ma) + " m menor que " + h(xa) + " m", norma: o + " 6.2.11.6.3" });
return { proposta: true, comprimento_m: ia.L, terreno: ka, vertices: ia.P.map(function (Da, Ea) { return { x: Da.x, z: Da.z, s: ia.s[Ea] }; }), trechos: Aa, caixas: wa, cruz: [], pontas: [], violacoes: za };
}
function da(ia) {
return c(ia && ia.instalacoes && ia.instalacoes.referencias).filter(function (ja) { return !!(ja && ja.perfil && ja.perfil.ele); })
.map(function (ja) { var ka = { id: ja.id, nome: ja.nome, pontos: c(ja.pts).map(function (ma) { return { x: ma.x, z: ma.z }; }) }; for (var la in ja.perfil) ka[la] = ja.perfil[la]; return ka; });
}
function ea(ia) { var ja = {}, ka = 1; da(ia).forEach(function (la) { ja[la.nome] = 1; }); while (ja["ELÉTRICA " + ka]) ka++; return "ELÉTRICA " + ka; }
function fa(ia, ja) {
var ka = _(ia, ja), la = ka.redes.slice();
da(ia).forEach(function (ma) { var na = ba(ia, ma, ja); if (na) la.push(na); });
return { tem: la.length > 0, fichas: la, analise: ka };
}
function ga(ia) {
if (!ia) return "O caminho é curto demais para um perfil.";
var ja = c(ia.violacoes), ka = ja.length ? ja[0].texto : ""; c(ia.trechos).slice().sort(function (la, ma) { return d(ma.id).length - d(la.id).length; }).forEach(function (la) { if (la.nome) ka = ka.split("Eletroduto " + la.id + " ").join("Trecho " + la.nome + " "); });
return ia.nome + ": " + h(ia.comprimento_m) + " m, " + ia.trechos.length + " trecho(s), " + ia.caixas.length + " caixa(s)" + (ia.proposta ? ". Não há eletroduto enterrado nesse caminho: a folha sai como PROPOSTA" : " do projeto") + (ja.length ? ". " + ja.length + " item(ns) fora da norma: " + ka : "") + ".";
}
var ha = { VERSAO: 1, K: k, PADRAO: $, MATERIAIS: m, NORMA: o, analisar: _, montar: ba, fichas: fa, linhas: da, proximoNome: ea, resumo: ga, circTexto: N, _int: { distSegs: s, cruzaPlanta: t, enterrados: I, caixasDoChao: D, terrenoDe: w } };
a.EleEnterrada = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
