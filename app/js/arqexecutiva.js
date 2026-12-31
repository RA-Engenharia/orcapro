/*RA:714bcff125302ab1574c952fa5d023ca:290bff8564809ad13a4406e172efefaa*/
(function (a) {
"use strict";
function b(ba, ca) {
if (a[ba]) return a[ba];
if (typeof require === "function") { try { return require(ca); } catch (da) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqCortes", "./arqcortes.js"); }
function e() { return b("ArqGeo", "./arqgeo.js"); }
function f() { return b("ArqQuadros", "./arqquadros.js"); }
function g() { return b("ArqDiagrama", "./arqdiagrama.js"); }
function h() { return b("ArqEstilo", "./arqestilo.js"); }
function i(ba) { return Array.isArray(ba) ? ba : []; }
function j(ba) { return ba == null ? "" : String(ba); }
function k(ba, ca) { var da = Number(ba); return ba != null && ba !== "" && isFinite(da) ? da : ca; }
function l(ba) { return Math.round(ba * 100) / 100; }
function m(ba) { return Math.round(ba * 1000) / 1000; }
function n(ba) { return j(ba).toUpperCase(); }
var o = { existente: 1, novo: 1 };
var p = "#c00000";
function q(ba, ca) { var da = i(ba.pavimentos)[ca == null ? 0 : ca]; return da ? j(da.nome) : ""; }
function r(ba, ca, da) {
var ea = da[0] - ca[0], fa = da[1] - ca[1], ga = ea * ea + fa * fa, ha = ga > 0 ? Math.max(0, Math.min(1, ((ba[0] - ca[0]) * ea + (ba[1] - ca[1]) * fa) / ga)) : 0;
return Math.sqrt(Math.pow(ba[0] - (ca[0] + ha * ea), 2) + Math.pow(ba[1] - (ca[1] + ha * fa), 2));
}
function s(ba, ca) {
var da = e(), ea = ca.pts, fa = da.pontoEmPol(ba, ea) ? 0 : Infinity;
for (var ga = 0; ga < ea.length; ga++) fa = Math.min(fa, r(ba, ea[ga], ea[(ga + 1) % ea.length]));
return fa;
}
function t(ba, ca) {
var da = e(), ea = [ba.x, ba.z], fa = ca.filter(function (na) { return na.pav == null || ba.pav == null || na.pav === ba.pav; }), ga = fa.filter(function (na) { return s(ea, na) <= 0.6 + 1e-9; });
if (!ga.length) return "ÁREA EXTERNA";
if (ga.length === 1) return j(ga[0].nome);
if (ba.tipo === "porta" && ba.abreForaDef) {
var ha = k(ba.rotY, 0), ia = [Math.sin(ha), Math.cos(ha)], ja = ba.abreFora ? 1 : -1, ka = [ba.x + ja * ia[0] * 0.5, ba.z + ja * ia[1] * 0.5], la = ga.filter(function (na) { return da.pontoEmPol(ka, na.pts); });
if (la.length === 1) return j(la[0].nome);
}
var ma = ga.slice().sort(function (na, oa) { return k(oa.area, 0) - k(na.area, 0); })[0];
return j(ma.nome);
}
function u(ba) { return i((ba.depois || ba.dados).ambientes).filter(function (ca) { return ca.status !== "demolido"; }); }
function v(ba) {
var ca = ba.dados, da = ca.cobertura || { platibandas: [], bordas: [], calhasEmbutidas: [], rufosEncontro: [] }, ea = function (ua) { return o[ua.status]; };
var fa = i(da.platibandas).filter(ea), ga = i(da.bordas).filter(function (ua) { return ea(ua) && ua.tipoBorda === "calha"; }), ha = i(da.bordas).filter(function (ua) { return ea(ua) && ua.tipoBorda === "rufo"; });
var ia = i(da.bordas).filter(function (ua) { return ea(ua) && ua.tipoBorda === "testeira"; }), ja = i(da.calhasEmbutidas).filter(ea), ka = i(da.rufosEncontro).filter(ea);
var la = i(ca.vigas).filter(function (ua) { return ea(ua) && !ua.madeira; }), ma = 0;
i(ca.paredes).forEach(function (ua) { if (!ua.muro && ea(ua)) ma = Math.max(ma, ua.topo); });
var na = la.filter(function (ua) { return Math.abs(ua.topo - ma) <= 0.25; });
var oa = i(ca.moveis).filter(function (ua) { return ea(ua) && ua.famId === "hid-caixa-dagua"; });
var pa = i(ca.terreno && ca.terreno.subregioes).filter(function (ua) { return /cal[cç]ada|passeio/i.test(j(ua.nome) + " " + j(ua.material)); });
var qa = i(ca.vaos).filter(ea), ra = qa.filter(function (ua) { return ua.pingadeira; });
var sa = i(ca.telhados).filter(ea), ta = i(ca.forros).filter(ea);
return { telhado: sa.length > 0, platibanda: fa.length > 0, rufoCapa: fa.some(function (ua) { return !!ua.rufoCapa; }), rufoBeiral: ha.length > 0, rufoEncontro: ka.length > 0, testeira: ia.length > 0,
calhaBeiral: ga.length > 0, calhaEmbutida: ja.length > 0, pingadeira: ra.length > 0, vigaAmarracao: na.length > 0, viga: la.length > 0, forro: ta.length > 0,
calcada: pa.length > 0, caixaDagua: oa.length > 0, topoParede: ma };
}
function w(ba) {
var ca = ba.dados, da = ca.cobertura || { platibandas: [], bordas: [], calhasEmbutidas: [], rufosEncontro: [] }, ea = function (ya) { return o[ya.status]; }, fa = u(ba), ga = c();
var ha = { ambientes: [], janelas: [], portas: [], rufo: { itens: [], total: 0 }, calha: { itens: [], total: 0 }, pingadeira: { itens: [], total: 0 }, forro: { itens: [], area: 0 }, telhado: { itens: [], area: 0 } };
fa.forEach(function (ya) {
var za = i(ca.pavimentos)[ya.pav == null ? 0 : ya.pav];
ha.ambientes.push({ id: ya.id, nome: j(ya.nome), nivel: za ? j(za.nome) + " (" + ga.nivelTxt(za.cota) + ")" : "-", area: l(ya.area), perimetro: l(ya.perimetro) });
});
var ia = {};
i(ca.vaos).filter(ea).forEach(function (ya) {
var za = t(ya, fa), Aa = ya.folha || ya, Ba = ya.cod + "|" + za + "|" + ya.largura + "x" + ya.altura, Ca = ya.folha ? " (vão " + T(ya.largura) + " x " + T(ya.altura) + ")" : "",
Da = ia[Ba] || (ia[Ba] = { cod: ya.cod, tipo: ya.tipo, ambiente: za, qtd: 0, largura: Aa.largura, altura: Aa.altura, peitoril: ya.peitoril, area: 0, descricao: j(ya.nome) + (ya.material ? " - " + j(ya.material) : "") + Ca });
Da.qtd += 1; Da.area = l(Da.area + ya.largura * ya.altura);
});
Object.keys(ia).sort().forEach(function (ya) { (ia[ya].tipo === "porta" ? ha.portas : ha.janelas).push(ia[ya]); });
function ja(ya) { var za = 0; ya.forEach(function (Aa) { za += Aa.comprimento; }); return l(za); }
function ka(ya, za) { return ya + (j(za) ? " - " + j(za) : ""); }
var la = i(da.platibandas).filter(function (ya) { return ea(ya) && ya.status !== "existente"; });
var ma = la.filter(function (ya) { return ya.rufoCapa; }).map(function (ya) { return { comprimento: ya.rufoCapa.comprimento, descricao: ya.rufoCapa.descricao }; });
if (ma.length) ha.rufo.itens.push({ peca: "Rufo de capa (chapim)", comprimento: ja(ma), descricao: ma[0].descricao || "Rufo de capa da platibanda" });
var na = i(da.bordas).filter(function (ya) { return ea(ya) && ya.tipoBorda === "rufo"; });
if (na.length) ha.rufo.itens.push({ peca: "Rufo de beiral / empena", comprimento: ja(na), descricao: "Rufo de beiral / empena" });
var oa = i(da.rufosEncontro).filter(ea);
if (oa.length) ha.rufo.itens.push({ peca: "Rufo de encontro com parede", comprimento: ja(oa.map(function (ya) { return { comprimento: ya.comprimentoPecas > 0 ? ya.comprimentoPecas : ya.comprimentoRufo }; })), descricao: ka("Rufo de encontro com parede", oa[0].material) });
var pa = la.filter(function (ya) { return ya.contraRufo; }), qa = pa.map(function (ya) { return { comprimento: ya.contraRufo.comprimento }; }).concat(oa.map(function (ya) { return { comprimento: ya.comprimentoContra }; }));
if (qa.length) ha.rufo.itens.push({ peca: "Contra-rufo", comprimento: ja(qa), descricao: ka("Contra-rufo", pa.length ? pa[0].contraRufo.descricao : (oa[0] && oa[0].material)) });
var ra = i(da.bordas).filter(function (ya) { return ea(ya) && ya.tipoBorda === "testeira"; });
if (ra.length) ha.rufo.itens.push({ peca: "Testeira", comprimento: ja(ra), descricao: "Testeira do beiral" });
ha.rufo.total = l(ha.rufo.itens.reduce(function (ya, za) { return ya + za.comprimento; }, 0));
var sa = i(da.bordas).filter(function (ya) { return ea(ya) && ya.tipoBorda === "calha"; }), ta = i(da.calhasEmbutidas).filter(ea);
function ua(ya) { return ya.largura > 0 && ya.altura > 0 ? " (" + Math.round(ya.largura * 100) + " x " + Math.round(ya.altura * 100) + " cm)" : ""; }
if (sa.length) ha.calha.itens.push({ peca: "Calha de beiral", comprimento: ja(sa), descricao: "Calha de beiral" + ua(sa[0]) });
if (ta.length) ha.calha.itens.push({ peca: "Calha embutida", comprimento: ja(ta), descricao: ka("Calha embutida atrás da platibanda", ta[0].material) + ua(ta[0]) });
ha.calha.total = l(ha.calha.itens.reduce(function (ya, za) { return ya + za.comprimento; }, 0));
var va = i(ca.vaos).filter(ea).filter(function (ya) { return ya.pingadeira; });
if (va.length) {
var wa = []; va.forEach(function (ya) { var za = j(ya.pingadeira.material); if (za && wa.indexOf(za) < 0) wa.push(za); });
ha.pingadeira.itens.push({ peca: "Pingadeira de peitoril", comprimento: ja(va.map(function (ya) { return { comprimento: ya.pingadeira.comprimento }; })), descricao: "Pingadeira" + (wa.length ? " em " + wa.join(" / ").toLowerCase() : "") + " (peça da família da janela)", qtd: va.length });
ha.pingadeira.total = ha.pingadeira.itens[0].comprimento;
}
var xa = {};
i(ca.forros).filter(ea).forEach(function (ya) { var za = j(ya.tipo) + "|" + ya.cota, Aa = xa[za] || (xa[za] = { material: j(ya.tipo) || "informe", nivel: l(ya.cota), area: 0 }); Aa.area = l(Aa.area + ya.area); });
Object.keys(xa).sort().forEach(function (ya) { ha.forro.itens.push(xa[ya]); ha.forro.area = l(ha.forro.area + xa[ya].area); });
i(ca.telhados).filter(ea).forEach(function (ya) { ha.telhado.itens.push({ id: ya.id, area: l(ya.area), descricao: (j(ya.material) || j(ya.tipo) || "informe") + (j(ya.tipo) && j(ya.material) ? " - " + j(ya.tipo) : "") + ", inclinação " + Math.round(ya.inclinacao) + " %" }); ha.telhado.area = l(ha.telhado.area + ya.area); });
return ha;
}
function x(ba, ca) {
if (ba.length <= 2) return ba;
var da = ba.slice().sort(function (ea, fa) { return ca(ea) - ca(fa); });
return [da[0], da[da.length - 1]];
}
function y(ba, ca, da) {
var ea = [], fa = c(), ga = ba.dados;
function ha(oa, pa, qa, ra, sa) { ea.push({ kind: oa, u: pa, y: qa, linhas: ra.filter(function (ta) { return !!ta; }), pref: sa || null }); }
if (ca.telhado.length) {
var ia = ca.telhado.slice().sort(function (oa, pa) { return oa.u0 - pa.u0; })[0], ja = Math.round(k(ia.pct, 0)), ka = 0.3;
ha("cobertura", ia.u0 + (ia.u1 - ia.u0) * ka, ia.ya + (ia.yb - ia.ya) * ka, ["COBERTURA EM " + n(ia.material || ia.tipo || "TELHADO"), "INCLINAÇÃO ADOTADA: " + ja + "%"]);
}
var la = ca.pecas.filter(function (oa) { return oa.plat; });
x(la, function (oa) { return oa.u0; }).forEach(function (oa) {
ha("platibanda", (oa.u0 + oa.u1) / 2, oa.y1 - 0.25, ["PLATIBANDA" + (j(oa.material) ? " EM " + n(oa.material) : "")]);
if (oa.rufoCapa) ha("rufo-capa", (oa.u0 + oa.u1) / 2, oa.y1, [j(oa.rufoCapa.descricao) ? n(oa.rufoCapa.descricao) : "RUFO DE CAPA" + (oa.rufoCapa.corteM ? ", CORTE " + Math.round(oa.rufoCapa.corteM * 100) + " CM" : "")]);
});
x(ca.cob.calhas, function (oa) { return oa.u; }).forEach(function (oa) { ha("calha", oa.u, oa.y, ["CALHA DE BEIRAL" + (oa.largura > 0 ? " (" + Math.round(oa.largura * 100) + " X " + Math.round(oa.altura * 100) + " CM)" : "")]); });
x(ca.cob.rufos, function (oa) { return oa.u; }).forEach(function (oa) { ha("rufo", oa.u, oa.y, [oa.tipo === "testeira" ? "TESTEIRA" : "RUFO DE BEIRAL"]); });
ca.pecas.filter(function (oa) { return oa.calhaEmb; }).slice(0, 2).forEach(function (oa) { ha("calha", (oa.u0 + oa.u1) / 2, (oa.y0 + oa.y1) / 2, ["CALHA EMBUTIDA"]); });
x(ca.pecas.filter(function (oa) { return oa.viga && oa.cls === "conc"; }), function (oa) { return oa.u0; }).forEach(function (oa) {
var pa = Math.abs(oa.y1 - da.topoParede) <= 0.25;
ha(pa ? "viga-amarracao" : "viga", (oa.u0 + oa.u1) / 2, (oa.y0 + oa.y1) / 2, [pa ? "VIGA DE AMARRAÇÃO EM CONCRETO" : "VIGA EM CONCRETO"]);
});
ca.pecas.filter(function (oa) { return oa.caixaDagua; }).slice(0, 1).forEach(function (oa) {
ha("caixa-dagua", (oa.u0 + oa.u1) / 2, oa.y1 - 0.12, ["CAIXA D'ÁGUA", oa.capacidadeL ? "CAPACIDADE: " + Math.round(oa.capacidadeL) + " L" : ""], "livre");
});
if (ca.forros.length) { var ma = ca.forros.slice().sort(function (oa, pa) { return oa.u0 - pa.u0; })[0]; ha("forro", ma.u0 + Math.min(0.3, (ma.u1 - ma.u0) / 2), ma.y, [n(ma.tipo || "FORRO")]); }
var na = null;
ca.paredes.forEach(function (oa) { oa.aberturas.forEach(function (pa) { if (na || pa.tipo !== "janela") return; var qa = null; i(ga.vaos).forEach(function (ra) { if (!qa && ra.cod === pa.cod && ra.pingadeira) qa = ra; }); if (qa) na = { a: pa, v: qa }; }); });
if (na) ha("pingadeira", (na.a.u0 + na.a.u1) / 2, na.a.y0, ["PINGADEIRA" + (na.v.pingadeira.material ? " EM " + n(na.v.pingadeira.material) : "")]);
if (ca.calcada.length) ha("calcada", (ca.calcada[0].u0 + ca.calcada[0].u1) / 2, 0, ["CALÇADA DE PROTEÇÃO", n(ca.calcada[0].material)]);
void fa;
return ea;
}
function z(ba, ca, da, ea) {
function fa(ka, la, ma) { return (la[0] - ka[0]) * (ma[1] - ka[1]) - (la[1] - ka[1]) * (ma[0] - ka[0]); }
var ga = fa(da, ea, ba), ha = fa(da, ea, ca), ia = fa(ba, ca, da), ja = fa(ba, ca, ea);
return ((ga > 0 && ha < 0) || (ga < 0 && ha > 0)) && ((ia > 0 && ja < 0) || (ia < 0 && ja > 0));
}
function A(ba, ca) {
for (var da = 0; da + 1 < ba.length; da++) for (var ea = 0; ea + 1 < ca.length; ea++) if (z(ba[da], ba[da + 1], ca[ea], ca[ea + 1])) return true;
return false;
}
function B(ba) { var ca = 0; for (var da = 0; da + 1 < ba.length; da++) ca += Math.sqrt(Math.pow(ba[da + 1][0] - ba[da][0], 2) + Math.pow(ba[da + 1][1] - ba[da][1], 2)); return ca; }
function C(ba, ca, da) {
var ea = c(), fa = ba.E.T.nota, ga = fa * 1.35, ha = [], ia = [], ja = [];
ca.forEach(function (oa) { var pa = 0; oa.linhas.forEach(function (qa) { pa = Math.max(pa, ea.largTexto(qa, fa)); }); oa.w = pa + 1.5; oa.h = oa.linhas.length * ga; oa.colocada = false; });
function ka(oa, pa, qa, ra) {
var sa = qa - oa.h / 2;
oa.linhas.forEach(function (ta, ua) { ba.texto(pa, sa + fa * 0.8 + ua * ga, ta, fa, { al: ra }); });
oa.caixa = ra === "D" ? [pa - oa.w, sa, pa, sa + oa.h] : [pa, sa, pa + oa.w, sa + oa.h]; oa.colocada = true;
}
function la(oa, pa) {
for (var qa = 0; qa + 1 < pa.length; qa++) ba.linha(pa[qa][0], pa[qa][1], pa[qa + 1][0], pa[qa + 1][1], "ARQ-LIDER");
ba.ponto(pa[0][0], pa[0][1], 0.5); oa.linha = pa; ha.push(pa);
}
function ma(oa) { return ha.every(function (pa) { return !A(oa, pa); }); }
var na = { L: [], R: [] };
ca.forEach(function (oa) {
var pa = oa.pref === "livre" ? null : (oa.ax < da.xMeio ? "L" : "R");
if ((pa === "L" && da.xL == null) || (pa === "R" && da.xR == null)) pa = null;
if (pa) na[pa].push(oa); else ja.push(oa);
});
["L", "R"].forEach(function (oa) {
var pa = (oa === "R" ? i(da.ocupadoR) : []).slice();
na[oa].sort(function (qa, ra) { return qa.ay - ra.ay; }).forEach(function (qa) {
var ra = null;
for (var sa = 0; sa <= da.maxShift + 1e-9 && ra == null; sa += 1.5) {
[sa, -sa].forEach(function (ya) {
if (ra != null) return;
var za = qa.ay + ya - qa.h / 2 - 1.2, Aa = qa.ay + ya + qa.h / 2 + 1.2;
if (pa.every(function (Ba) { return Aa <= Ba[0] || za >= Ba[1]; })) ra = qa.ay + ya;
});
}
if (ra == null) { ja.push(qa); return; }
var ta = oa === "L" ? da.xL + 1.5 : da.xR - 1.5, ua = oa === "L" ? 1 : -1, va = Math.abs(qa.ax - ta);
var wa;
if (va <= 9) wa = [[qa.ax, qa.ay], [ta, ra]];
else { var xa = ta + ua * Math.max(6, va - 15); wa = [[qa.ax, qa.ay], [xa, ra], [ta, ra]]; }
if (B(wa) > da.maxLen || !ma(wa)) { ja.push(qa); return; }
pa.push([ra - qa.h / 2 - 1.2, ra + qa.h / 2 + 1.2]);
ka(qa, oa === "L" ? da.xL : da.xR, ra, oa === "L" ? "D" : "E"); la(qa, wa);
});
});
ja.forEach(function (oa) {
var pa = oa.w, qa = oa.h, ra = [[10, -13], [-10 - pa, -13], [10, 11], [-10 - pa, 11], [-pa / 2, -17], [-pa / 2, 15], [14, -5], [-14 - pa, -5], [18, -22], [-18 - pa, -22], [-pa / 2, -26]], sa = false;
[8, 16, 24].forEach(function (ya) { [-24, -18, -12, -6, 0, 6, 12, 18, 24].forEach(function (za) { ra.push([ya, za], [-ya - pa, za]); }); });
for (var ta = 0; ta < ra.length && !sa; ta++) {
var ua = oa.ax + ra[ta][0], va = oa.ay + ra[ta][1], wa = [ua, va - qa / 2, ua + pa, va + qa / 2];
if (wa[0] < da.area[0] || wa[2] > da.area[2] || wa[1] < da.area[1] || wa[3] > da.area[3] || !ba.livre(wa, 0.8)) continue;
var xa = ra[ta][1] < -8 ? [[oa.ax, oa.ay], [Math.max(wa[0], Math.min(oa.ax, wa[2])), wa[3]]] : (ra[ta][1] > 8 ? [[oa.ax, oa.ay], [Math.max(wa[0], Math.min(oa.ax, wa[2])), wa[1]]] : [[oa.ax, oa.ay], [ra[ta][0] > 0 ? wa[0] : wa[2], va]]);
if (B(xa) > da.maxLen || !ma(xa)) continue;
ka(oa, ua + 0.6, va, "E"); la(oa, xa); sa = true;
}
if (!sa) ia.push(oa.kind);
});
return { leaders: ha.map(function (oa) { return { pts: oa, comp: B(oa) }; }), sem: ia };
}
function D(ba, ca, da, ea, fa) {
var ga = Math.max(2.6, c().largTexto(ea, fa) / 2 + 0.9);
ba.circ(ca, da, ga, "ARQ-SIMBOLO");
ba.texto(ca, da, ea, fa, { al: "C", meio: true });
}
function E(ba, ca, da, ea, fa) {
var ga = 2.2, ha = Math.max(c().largTexto(fa, ga * 0.8), c().largTexto(String(ea), ga)), ia = Math.max(5, ha / 2 + 2.6);
ba.circ(ca, da, ia, "ARQ-SIMBOLO");
ba.linha(ca - ia, da, ca + ia, da, "ARQ-SIMBOLO");
ba.texto(ca, da - ia * 0.5, String(ea), ga * 1.15, { al: "C", meio: true });
ba.texto(ca, da + ia * 0.5, fa, ga * 0.8, { al: "C", meio: true });
return ia;
}
function F(ba, ca, da, ea, fa) {
var ga = ba.D, ha = c(), ia = ea.U(ca.u0) - 9, ja = [0], ka = null;
da.paredes.forEach(function (ra) { if (ra.muro) return; ra.aberturas.forEach(function (sa) { if (!ka || (sa.tipo === "janela" && ka.tipo !== "janela")) ka = sa; }); });
if (ka) { ja.push(ka.y0, ka.y1); }
da.forros.forEach(function (ra) { ja.push(ra.y); });
da.lajes.forEach(function (ra) { if (ra.y1 > 0.05) ja.push(ra.y1); });
da.paredes.forEach(function (ra) { if (!ra.muro) ja.push(ra.yt); });
da.pecas.forEach(function (ra) { if (ra.plat) ja.push(ra.y1); });
da.telhado.forEach(function (ra) { ja.push(Math.max(ra.ya, ra.yb)); });
var la = ja.sort(function (ra, sa) { return ra - sa; }).filter(function (ra, sa, ta) { return sa === 0 || ra - ta[sa - 1] > 0.02; }), ma = [la[0]];
for (var na = 1; na < la.length; na++) if ((la[na] - ma[ma.length - 1]) * fa >= 5.5 || na === la.length - 1) ma.push(la[na]);
la = ma;
if (la.length >= 2) {
var oa = la.map(function (ra) { return [ia, ea.Y(ra)]; }), pa = []; for (var qa = 0; qa + 1 < la.length; qa++) pa.push(ha.cotaTxt(la[qa + 1] - la[qa]));
ga.cadeia(oa, 0, pa, { offs: [4.5], desde: oa.map(function () { return false; }), semExt: true });
ga.cota(ia - ha.S.entreCadeias(ga.escCota), ea.Y(la[0]), ia - ha.S.entreCadeias(ga.escCota), ea.Y(la[la.length - 1]), 0, ha.cotaTxt(la[la.length - 1] - la[0]), { desde: [false, false], semExt: true });
}
return la;
}
function G(ba, ca, da, ea, fa, ga) {
var ha = ba.D, ia = c(), ja = [], ka = [], la = [];
i(ba.dados.pavimentos).forEach(function (oa, pa) { if (oa.cota >= da.yMin - 0.05 && oa.cota <= da.yMax + 0.05) ja.push({ y: oa.cota, p: 0, t: "PISO " + n(oa.nome || ("PAVIMENTO " + (pa + 1))) + " " + ia.nivelTxt(oa.cota) }); });
var ma = Math.max.apply(null, [-9].concat(da.telhado.map(function (oa) { return Math.max(oa.ya, oa.yb); })));
if (ma > -9) ja.push({ y: ma, p: 1, t: (d().cumeeiraReal(ba) ? "COBERTURA (CUMEEIRA) " : "COBERTURA ") + ia.nivelTxt(ma) });
da.pecas.forEach(function (oa) { if (oa.plat && !ja.some(function (pa) { return pa.p === 2 && Math.abs(pa.y - oa.y1) < 0.01; })) ja.push({ y: oa.y1, p: 2, t: "PLATIBANDA " + ia.nivelTxt(oa.y1) }); });
da.forros.forEach(function (oa) { if (!ja.some(function (pa) { return pa.p === 3 && Math.abs(pa.y - oa.y) < 0.01; })) ja.push({ y: oa.y, p: 3, t: "FORRO " + ia.nivelTxt(oa.y) }); });
var na = Math.max.apply(null, [0].concat(da.paredes.filter(function (oa) { return !oa.muro; }).map(function (oa) { return oa.yt; })));
if (na > 0.1) ja.push({ y: na, p: 4, t: "TOPO DA PAREDE " + ia.nivelTxt(na) });
ja.sort(function (oa, pa) { return oa.p - pa.p; }).forEach(function (oa) {
if (la.every(function (pa) { return Math.abs(pa.y - oa.y) * fa >= 7; })) la.push(oa);
});
la.forEach(function (oa) {
var pa = ea.Y(oa.y);
ha.linha(ga, pa, ga + 8, pa, "ARQ-EIXO"); ha.nivel(ga + 8, pa, oa.t, 1); ka.push([pa - 7, pa + 0.8]);
});
return { ocup: ka, niveis: la.map(function (oa) { return oa.t; }) };
}
function H(ba, ca, da, ea, fa, ga) {
var ha = ba.D, ia = c(), ja = 0;
function ka(la) {
if (!la.cod) return;
var ma = (la.y1 - la.y0) * ea, na = da.Y(la.y1) + ma * (la.tipo === "janela" ? 0.27 : 0.4), oa = da.U((la.u0 + la.u1) / 2);
if ((la.u1 - la.u0) * ea < 7 || ma < 9) return;
if (la.tipo === "janela" && /correr/i.test(j(la.nome)) && la.vista) oa = da.U(la.u0 + (la.u1 - la.u0) * 0.25);
var pa = Math.max(2.6, ia.largTexto(la.cod, 2.0) / 2 + 0.9);
if (!ha.livre([oa - pa, na - pa, oa + pa, na + pa], 0.2)) return;
D(ha, oa, na, la.cod, 2.0); ja++; fa.push(la.cod);
if (ga) ga.push({ cod: la.cod, u: la.vista && la.tipo === "janela" && /correr/i.test(j(la.nome)) ? la.u0 + (la.u1 - la.u0) * 0.25 : (la.u0 + la.u1) / 2, y: la.y1 - (la.y1 - la.y0) * (la.tipo === "janela" ? 0.27 : 0.4) });
}
ca.paredes.forEach(function (la) { if (!la.muro) la.aberturas.forEach(ka); });
i(ca.vista).forEach(function (la, ma) { if (!la.muro) la.aberturas.forEach(function (na) { if (!d().escondida(ca.vista, ma, na)) { var oa = {}; Object.keys(na).forEach(function (pa) { oa[pa] = na[pa]; }); oa.vista = true; ka(oa); } }); });
return ja;
}
function I(ba, ca, da, ea) {
var fa = ba.D, ga = c(), ha = [];
ca.ambientes.forEach(function (ia) {
var ja = ia.base + 0.15, ka = ia.base + Math.max(ia.pe, 2.2), la = [da.U(ia.u0) + 1.2, da.Y(ka)], ma = [da.U(ia.u1) - 1.2, da.Y(ja)];
if (ma[0] - la[0] < 6) return;
var na = [(la[0] + ma[0]) / 2, (la[1] + ma[1]) / 2], oa = ia.area > 0 ? ga.br(ia.area, 2) + " m²" : "";
var pa = [[{ t: n(ia.nome), h: ga.K.hLetra.rotulo }, { t: oa + (oa ? " - " : "") + "PD " + ga.br(ia.pe, 2) + " m" }], [{ t: n(ia.nome), h: 2.4 }, { t: oa }], [{ t: n(ia.nome), h: 2.4 }]];
if (!ga.rotuloBloco(fa, na, null, [la[0], la[1], ma[0], ma[1]], { jogos: pa })) ha.push(ia.nome);
});
void ea;
return ha;
}
function J(ba, ca, da, ea, fa) {
var ga = ba.D, ha = c(), ia = d(), ja = 1000 / ea.esc, ka = 12, la = 12, ma = ha.titulo(ga, ka, la, "CORTE " + ca.letra + ca.letra, "ESC 1:" + ea.esc, ea.numero), na = ga.E.T.nota;
ha.escalaCota(ga, ea.esc);
var oa = 0.25, pa = { conc: ea.ex.conc, parede: ea.ex.parede, margem: oa, vistaSolida: true, log: ea.log || [] }, qa = y(ba, da, fa), ra = 0;
qa.forEach(function (Na) { Na.linhas.forEach(function (Oa) { ra = Math.max(ra, ha.largTexto(Oa, na)); }); });
var sa = Math.min(64, ra + 3), ta = ka + sa, ua = ta + 3 + 27, va = la + ma + 24, wa = (da.yMax - da.yMin) * ja, xa = va + wa;
var ya = ia.desenharCorte(ba, ca, da, ua, xa, ja, pa), za = ya.U(ca.u1 + oa);
F(ba, ca, da, ya, ja);
var Aa = [], Ba = []; H(ba, da, ya, ja, Aa, Ba);
var Ca = G(ba, ca, da, ya, ja, za);
if (ea.detalhe && ea.detalhe.win) {
var Da = ea.detalhe.win, Ea = ya.U(Da.u0), Fa = ya.U(Da.u1), Ga = ya.Y(Da.y1), Ha = ya.Y(Da.y0), Ia = (Ea + Fa) / 2;
ga.ret(Ea, Ga, Fa - Ea, Ha - Ga, "ARQ-EIXO");
var Ja = E(ga, Ia, Ga - 11, ea.detalhe.numero, ea.detalhe.folha);
ga.linha(Ia, Ga - 11 + Ja, Ia, Ga, "ARQ-SIMBOLO");
}
var Ka = I(ba, da, ya, ja);
var La = qa.map(function (Na) { return { ax: ya.U(Na.u), ay: ya.Y(Na.y), linhas: Na.linhas, kind: Na.kind, pref: Na.pref }; });
var Ma = C(ga, La, { xL: ta, xR: za + 12, xMeio: ya.U((ca.u0 + ca.u1) / 2), ocupadoR: Ca.ocup, maxShift: 24, maxLen: 40, area: [ka, la + ma + 2, za + 76, xa + 4] });
return { F: ya, sem: Ka, aberturas: pa.log, tagsPos: Ba, chamadas: La.map(function (Na) { return { kind: Na.kind, linhas: Na.linhas, caixa: Na.caixa, colocada: Na.colocada }; }), leaders: Ma.leaders, semChamada: Ma.sem, tags: Aa, k: ja, niveis: Ca.niveis };
}
function K(ba, ca) {
var da = ba.u1 - ba.u0, ea = Math.max(ca.u0, Math.min(ba.u0, ca.u1 - da));
ba.u0 = ea; ba.u1 = ea + da; return ba;
}
function L(ba, ca) {
for (var da = 0; da < ba.length; da++) {
var ea = ba[da], fa = ea.pecas.filter(function (pa) { return pa.plat; })[0];
if (fa) { var ga = (fa.u0 + fa.u1) / 2; return K({ idx: da, nome: "PLATIBANDA", u0: ga - 0.95, u1: ga + 0.95, y0: fa.y1 - 1.9, y1: fa.y1, alvo: "platibanda" }, ca[da]); }
}
for (var ha = 0; ha < ba.length; ha++) {
var ia = ba[ha].cob.calhas[0];
if (ia) return K({ idx: ha, nome: "CALHA", u0: ia.u - 0.95, u1: ia.u + 0.95, y0: ia.y - 1.5, y1: ia.y + 0.8, alvo: "calha" }, ca[ha]);
}
for (var ja = 0; ja < ba.length; ja++) {
var ka = ba[ja].paredes.filter(function (pa) { return !pa.muro; }), la = ba[ja].telhado.slice();
if (ka.length && la.length) {
var ma = la.slice().sort(function (pa, qa) { return Math.min(pa.ya, pa.yb) - Math.min(qa.ya, qa.yb); })[0], na = Math.abs(ma.ya) < Math.abs(ma.yb) ? ma.u0 : ma.u1, oa = Math.min(ma.ya, ma.yb);
return K({ idx: ja, nome: "BEIRAL", u0: na - 0.95, u1: na + 0.95, y0: oa - 1.5, y1: oa + 1.0, alvo: "beiral" }, ca[ja]);
}
}
return null;
}
function M(ba, ca) {
var da = { paredes: [], lajes: [], telhado: [], forros: [], ambientes: [], pecas: [], vista: [], rua: null, lote: null, frente: 0, perfil: null, calcada: [], cob: { calhas: [], rufos: [] }, yMin: ca.y0, yMax: ca.y1, prof: 1, niveis: {} };
function ea(ha, ia) { var ja = Math.max(ha, ca.u0), ka = Math.min(ia, ca.u1); return ka - ja > 0.01 ? [ja, ka] : null; }
function fa(ha, ia) { var ja = Math.max(ha, ca.y0), ka = Math.min(ia, ca.y1); return ka - ja > 0.01 ? [ja, ka] : null; }
function ga(ha, ia) { var ja = {}; Object.keys(ha).forEach(function (ka) { ja[ka] = ha[ka]; }); Object.keys(ia).forEach(function (ka) { ja[ka] = ia[ka]; }); return ja; }
ba.paredes.forEach(function (ha) {
var ia = ea(ha.u0, ha.u1), ja = fa(ha.yb, ha.yt); if (!ia || !ja) return;
var ka = []; ha.aberturas.forEach(function (la) { var ma = ea(la.u0, la.u1), na = fa(la.y0, la.y1); if (ma && na) ka.push(ga(la, { u0: ma[0], u1: ma[1], y0: na[0], y1: na[1] })); });
da.paredes.push(ga(ha, { u0: ia[0], u1: ia[1], yb: ja[0], yt: ja[1], aberturas: ka }));
});
ba.lajes.forEach(function (ha) { var ia = ea(ha.u0, ha.u1), ja = fa(ha.y0, ha.y1); if (ia && ja) da.lajes.push(ga(ha, { u0: ia[0], u1: ia[1], y0: ja[0], y1: ja[1] })); });
ba.pecas.forEach(function (ha) { if (ha.poli) return; var ia = ea(ha.u0, ha.u1), ja = fa(ha.y0, ha.y1); if (ia && ja) da.pecas.push(ga(ha, { u0: ia[0], u1: ia[1], y0: ja[0], y1: ja[1] })); });
ba.telhado.forEach(function (ha) {
var ia = ea(ha.u0, ha.u1); if (!ia) return;
function ja(ta) { return ha.u1 === ha.u0 ? ha.ya : ha.ya + (ha.yb - ha.ya) * (ta - ha.u0) / (ha.u1 - ha.u0); }
var ka = ja(ia[0]), la = ja(ia[1]), ma = ca.y0 + ha.esp, na = ca.y1;
function oa(ta) { return (ta - ka) / ((la - ka) || 1e-9); }
var pa = 0, qa = 1;
[ma, na].forEach(function (ta, ua) {
if (Math.abs(la - ka) < 1e-9) return;
var va = oa(ta);
if (ua === 0) { if (ka < ma && la < ma) { pa = 1; qa = 0; } else if (ka < ma) pa = Math.max(pa, va); else if (la < ma) qa = Math.min(qa, va); }
else { if (ka > na && la > na) { pa = 1; qa = 0; } else if (ka > na) pa = Math.max(pa, va); else if (la > na) qa = Math.min(qa, va); }
});
if (pa >= qa - 1e-6) { if (Math.abs(la - ka) < 1e-9 && ka >= ma && ka <= na) { pa = 0; qa = 1; } else return; }
var ra = ia[0] + (ia[1] - ia[0]) * pa, sa = ia[0] + (ia[1] - ia[0]) * qa; ka = ja(ra); la = ja(sa); ia = [ra, sa];
da.telhado.push(ga(ha, { u0: ia[0], u1: ia[1], ya: ka, yb: la }));
});
ba.forros.forEach(function (ha) { var ia = ea(ha.u0, ha.u1); if (ia && ha.y >= ca.y0 && ha.y <= ca.y1) da.forros.push(ga(ha, { u0: ia[0], u1: ia[1] })); });
ba.cob.calhas.forEach(function (ha) { if (ha.u >= ca.u0 && ha.u <= ca.u1 && ha.y >= ca.y0 && ha.y <= ca.y1) da.cob.calhas.push(ha); });
ba.cob.rufos.forEach(function (ha) { if (ha.u >= ca.u0 && ha.u <= ca.u1 && ha.y >= ca.y0 && ha.y <= ca.y1) da.cob.rufos.push(ha); });
return da;
}
function N(ba, ca, da, ea, fa, ga) {
var ha = ba.D, ia = c(), ja = d(), ka = 40, la = 12, ma = 12, na = M(da, ea);
var oa = "DETALHE " + ea.nome + (ea.alvo === "platibanda" && na.cob.calhas.length ? " / CALHA" : "");
var pa = ia.titulo(ha, la, ma, oa, "ESC 1:25", fa.numero), qa = ha.E.T.nota;
ia.escalaCota(ha, 25);
var ra = (ea.u1 - ea.u0) * ka, sa = (ea.y1 - ea.y0) * ka, ta = { u0: ea.u0, u1: ea.u1, eixo: ca.eixo, coord: ca.coord, letra: ca.letra, semRua: true };
var ua = y(ba, na, ga), va = 0;
ua.forEach(function (Ea) { Ea.linhas.forEach(function (Fa) { va = Math.max(va, ia.largTexto(Fa, qa)); }); });
var wa = Math.min(60, va + 3), xa = la + wa, ya = xa + 6, za = ma + pa + 4, Aa = za + sa;
var Ba = ja.desenharCorte(ba, ta, na, ya, Aa, ka, { conc: fa.ex.conc, parede: fa.ex.parede, semSolo: true });
ha.ret(ya, za, ra, sa, "ARQ-QUADRO");
var Ca = ua.map(function (Ea) { return { ax: Ba.U(Ea.u), ay: Ba.Y(Ea.y), linhas: Ea.linhas, kind: Ea.kind, pref: null }; });
var Da = C(ha, Ca, { xL: xa, xR: ya + ra + 6, xMeio: ya + ra / 2, ocupadoR: [], maxShift: 22, maxLen: 44, area: [la, za - 2, ya + ra + 80, Aa + 2] });
return { chamadas: Ca.map(function (Ea) { return { kind: Ea.kind, linhas: Ea.linhas, colocada: Ea.colocada }; }), nome: oa, F: Ba, leaders: Da.leaders };
}
function O(ba, ca, da) { return da.caixaModelo(ba.dados, true); }
function P(ba, ca, da, ea, fa) {
var ga = { x0: ca.x0, x1: ca.x1, y0: ca.y0, y1: ca.y1, z0: ca.z0, z1: ca.z1 };
if (da.eixo === "x") ga.z1 = da.coord; else ga.x0 = da.coord;
var ha = ba.argsIso(ga, ea);
if (fa != null) {
var ia = ea * Math.PI / 180, ja = fa * Math.PI / 180, ka = Math.cos(ja), la = Math.sin(ja), ma = Math.sin(ia), na = Math.cos(ia);
var oa = [ka * ma, la, ka * na], pa = [na, 0, -ma], qa = [-la * ma, ka, -la * na], ra = [], sa = [];
[ga.x0, ga.x1].forEach(function (za) { [ga.y0, ga.y1].forEach(function (Aa) { [ga.z0, ga.z1].forEach(function (Ba) { ra.push(pa[0] * za + pa[1] * Aa + pa[2] * Ba); sa.push(-(qa[0] * za + qa[1] * Aa + qa[2] * Ba)); }); }); });
var ta = Math.min.apply(null, ra), ua = Math.max.apply(null, ra), va = Math.min.apply(null, sa), wa = Math.max.apply(null, sa), xa = Math.max(ua - ta, wa - va) * ba.K_FOTO.margem;
ta -= xa; ua += xa; va -= xa; wa += xa;
var ya = [(ga.x0 + ga.x1) / 2, (ga.y0 + ga.y1) / 2, (ga.z0 + ga.z1) / 2];
ha = { R: pa, U: qa, V: oa, T: ya, uT: pa[0] * ya[0] + pa[1] * ya[1] + pa[2] * ya[2], vT: -(qa[0] * ya[0] + qa[1] * ya[1] + qa[2] * ya[2]), u0: ta, u1: ua, v0: va, v1: wa, largura: ba.K_FOTO.largPx, min: [ga.x0, ga.y0, ga.z0], max: [ga.x1, ga.y1, ga.z1], instalacoes: false, razao: (ua - ta) / (wa - va) };
}
return ha;
}
function Q(ba, ca, da, ea) {
var fa = ba.D, ga = c(), ha = e(), ia = [], ja = 0;
i(ba.dados.moveis).forEach(function (ka) {
if (!o[ka.status] || !(ka.h1 > ka.h0) || ka.famId === "hid-caixa-dagua" || ka.famId === "ra-pais-deck") return;
var la = ha.bbox(ka.pts); if (!la) return;
var ma, na, oa;
if (ca.eixo === "x") { if (la[3] > ca.coord + 0.02) return; ma = ca.coord - la[3]; na = la[0]; oa = la[2]; } else { if (la[0] < ca.coord - 0.02) return; ma = la[0] - ca.coord; na = la[1]; oa = la[3]; }
var pa = null; da.ambientes.forEach(function (ua) { if (!pa && oa > ua.u0 && na < ua.u1) pa = ua; });
if (!pa) return;
var qa = i(da.vista).some(function (ua) { return !ua.muro && ua.prof < ma - 0.02 && ua.u1 > na + 0.05 && ua.u0 < oa - 0.05 && ua.yt >= ka.h1 - 0.01; });
if (qa) return;
var ra = k(ka.rotY, 0), sa = Math.cos(ra), ta = Math.sin(ra);
i(ka.pecas).forEach(function (ua) {
var va = [], wa = [];
[[ua.x0, ua.z0], [ua.x1, ua.z0], [ua.x1, ua.z1], [ua.x0, ua.z1]].forEach(function (za) { var Aa = ka.x + sa * za[0] + ta * za[1], Ba = ka.z - ta * za[0] + sa * za[1]; va.push(ca.eixo === "x" ? Aa : Ba); wa.push(ca.eixo === "x" ? ca.coord - Ba : Aa - ca.coord); });
var xa = Math.max(Math.min.apply(null, va), pa.u0 + 0.03), ya = Math.min(Math.max.apply(null, va), pa.u1 - 0.03);
if (ya - xa < 0.02) return;
ia.push({ u0: xa, u1: ya, y0: ka.y + ua.y0, y1: ka.y + ua.y1, prof: Math.min.apply(null, wa), nome: ka.nome });
});
});
ia.sort(function (ka, la) { return la.prof - ka.prof; }).forEach(function (ka) {
var la = [[ea.U(ka.u0), ea.Y(ka.y1)], [ea.U(ka.u1), ea.Y(ka.y1)], [ea.U(ka.u1), ea.Y(ka.y0)], [ea.U(ka.u0), ea.Y(ka.y0)]];
ga.fundoPol(fa, la, "#e9e1d3"); fa._cam = "ARQ-MOVEL"; fa.traco(la, true); fa._cam = null; ja++;
});
return ja;
}
function R(ba, ca, da, ea, fa, ga, ha) {
var ia = ba.D, ja = c(), ka = ga * fa * 0.5 * Math.cos(Math.PI / 4), la = -ga * fa * 0.5 * Math.sin(Math.PI / 4), ma = [];
function na(pa, qa, ra, sa, ta, ua, va, wa) { ma.push({ y0: qa, F: [[ea.U(pa), ea.Y(sa)], [ea.U(ra), ea.Y(sa)], [ea.U(ra), ea.Y(qa)], [ea.U(pa), ea.Y(qa)]], fr: ta, tp: ua, lt: va, muro: wa }); }
da.paredes.forEach(function (pa) { na(pa.u0, pa.yb, pa.u1, pa.yt, pa.muro ? "#e3e3e3" : ha.parede, "#f6f6f6", "#b4b4b4"); });
da.lajes.forEach(function (pa) { na(pa.u0, pa.y0, pa.u1, pa.y1, ha.conc, "#f08a7e", "#a3170a"); });
da.pecas.forEach(function (pa) {
if (pa.poli) return;
if (pa.cls === "conc") na(pa.u0, pa.y0, pa.u1, pa.y1, ha.conc, "#f08a7e", "#a3170a");
else if (pa.cls === "agua") na(pa.u0, pa.y0, pa.u1, pa.y1, "#9cc4e4", "#d6e8f6", "#6f9fc4");
else na(pa.u0, pa.y0, pa.u1, pa.y1, ha.parede, "#f6f6f6", "#b4b4b4");
});
da.telhado.forEach(function (pa) {
var qa = [ea.U(pa.u0), ea.Y(pa.ya)], ra = [ea.U(pa.u1), ea.Y(pa.yb)], sa = [ea.U(pa.u1), ea.Y(pa.yb - pa.esp)], ta = [ea.U(pa.u0), ea.Y(pa.ya - pa.esp)];
ma.push({ y0: Math.min(pa.ya, pa.yb) - pa.esp, F: [qa, ra, sa, ta], fr: "#c9a982", tp: "#e6d3b8", lt: "#a98b66", telha: true });
});
ma.sort(function (pa, qa) { return pa.y0 - qa.y0; });
function oa(pa) { return [pa[0] + ka, pa[1] + la]; }
ma.forEach(function (pa) {
var qa = pa.F, ra = [qa[0], qa[1], oa(qa[1]), oa(qa[0])], sa = [qa[1], oa(qa[1]), oa(qa[2]), qa[2]];
ja.fundoPol(ia, ra, pa.tp); ia._cam = "ARQ-FINA"; ia.traco(ra, true); ia._cam = null;
ja.fundoPol(ia, sa, pa.lt); ia._cam = "ARQ-FINA"; ia.traco(sa, true); ia._cam = null;
});
ma.forEach(function (pa) { ja.fundoPol(ia, pa.F, pa.fr); ia._cam = "ARQ-PAREDE"; ia.traco(pa.F, true); ia._cam = null; });
}
function S(ba, ca, da) {
var ea = ba.D, fa = c(), ga = ea.E.T, ha = ga.nota, ia = ha * 1.5, ja = 150;
ea.texto(ca, da + ga.tabelaCab * 0.8, "LEGENDA INDICAÇÕES:", ga.tabelaCab, { peso: 0.2 });
var ka = da + ga.tabelaCab * 1.6 + 5, la = ca + 4, ma = ca + ja / 2 + 6;
function na(ta, ua, va) { ea.texto(ta, ua, va, ha * 0.85, { al: "C" }); }
ea.texto(la + 20, ka, "INDICAÇÃO DE NÍVEL", ha, { al: "C" });
ea.nivel(la + 6, ka + 12, "0,00", 1); na(la + 20, ka + 19, "NÍVEL ACABADO");
ea.texto(ma + 22, ka, "INDICAÇÃO CORTE", ha, { al: "C" });
var oa = ma + 22, pa = ka + 12;
ea.circ(oa, pa, 4.2, "ARQ-SIMBOLO"); ea.texto(oa, pa, "XX", ha * 1.1, { al: "C", meio: true });
ea.cheio([[oa - 6.4, pa - 2.4], [oa - 6.4, pa + 2.4], [oa - 9.4, pa]], "#000"); ea.cheio([[oa + 6.4, pa - 2.4], [oa + 6.4, pa + 2.4], [oa + 9.4, pa]], "#000");
na(oa, ka + 21.5, "NÚMERO DO CORTE / DA FOLHA");
var qa = ka + 30;
ea.texto(la + 20, qa, "INDICAÇÃO ESQUADRIA", ha, { al: "C" });
D(ea, la + 20, qa + 10, "XXX", 2.0); na(la + 20, qa + 18, "NOME PORTA / JANELA");
ea.texto(ma + 22, qa, "INDICAÇÃO PAGINAÇÃO", ha, { al: "C" });
var ra = ma + 22, sa = qa + 10;
ea.poli([[ra, sa - 4.4], [ra + 4.4, sa], [ra, sa + 4.4], [ra - 4.4, sa]], "ARQ-SIMBOLO", true); ea.texto(ra, sa, "XX", ha * 1.1, { al: "C", meio: true });
na(ra, qa + 18, "NÚMERO DA PAGINAÇÃO");
void ia; void fa;
return { w: ja, h: qa + 22 - da };
}
function T(ba) { return c().br(ba, 2); }
var U = 1;
function V(ba, ca, da, ea, fa, ga, ha) { var ia = ba.E.T; return f().tabela(ba, ca, da, ea * U, fa, ga, ha, { fs: ia.tabela * U, fsc: ia.tabelaCab * 0.85 * U }); }
function W(ba, ca) {
var da = f(), ea = v(ba), fa = [];
function ga(ja, ka) { fa.push({ id: ja, fn: ka }); }
ga("quadro-ambientes", function (ja, ka, la) {
var ma = 0, na = ca.ambientes.map(function (oa) { ma += oa.area; return [j(oa.nome).toUpperCase(), j(oa.nivel), T(oa.area), T(oa.perimetro)]; });
if (!na.length) na = [[{ t: "sem ambiente no modelo", cor: p }, "", "", ""]];
else na.push({ total: ["TOTAL", "", T(ma), ""] });
return V(ja, ka, la, 120, "TABELA DE ÁREAS E AMBIENTES", [{ t: "AMBIENTE", f: 3, al: "E" }, { t: "NÍVEL", f: 3.4, al: "E" }, { t: ["ÁREA", "(m²)"], f: 1.3 }, { t: ["PERÍMETRO", "(m)"], f: 1.6 }], na);
});
function ha(ja, ka, la, ma) {
ga(ja, function (na, oa, pa) {
var qa = la.map(function (sa) { return ma ? [sa.cod, j(sa.ambiente).toUpperCase(), String(sa.qtd), T(sa.largura), T(sa.altura), T(sa.peitoril), T(sa.area), j(sa.descricao)] : [sa.cod, j(sa.ambiente).toUpperCase(), String(sa.qtd), T(sa.largura), T(sa.altura), j(sa.descricao)]; });
var ra = ma ? [{ t: "COD.", f: 0.9 }, { t: "AMBIENTE", f: 2.6, al: "E" }, { t: "QTD.", f: 0.9 }, { t: ["LARGURA", "(m)"], f: 1.2 }, { t: ["ALTURA", "(m)"], f: 1.2 }, { t: ["PEITORIL", "(m)"], f: 1.2 }, { t: ["ÁREA", "(m²)"], f: 1.1 }, { t: "DESCRIÇÃO", f: 4.6, al: "E" }]
: [{ t: "COD.", f: 0.9 }, { t: "AMBIENTE", f: 2.6, al: "E" }, { t: "QTD.", f: 0.9 }, { t: ["LARGURA", "(m)"], f: 1.2 }, { t: ["ALTURA", "(m)"], f: 1.2 }, { t: "DESCRIÇÃO", f: 4.6, al: "E" }];
return V(na, oa, pa, ma ? 170 : 150, ka, ra, qa);
});
}
if (ca.janelas.length) ha("quadro-janelas", "QUANTITATIVO DE JANELAS", ca.janelas, true);
if (ca.portas.length) ha("quadro-portas", "QUANTITATIVO DE PORTAS E GRADIS", ca.portas, false);
function ia(ja, ka, la, ma) {
ga(ja, function (na, oa, pa) {
var qa = la.itens.map(function (ra) { return [j(ra.peca), T(ra.comprimento), j(ra.descricao)]; });
if (la.itens.length > 1) qa.push({ total: ["TOTAL", T(ma), ""] });
return V(na, oa, pa, 200, ka, [{ t: "PEÇA", f: 2.2, al: "E" }, { t: ["COMPRIMENTO", "(m)"], f: 1.5 }, { t: "DESCRIÇÃO", f: 7.6, al: "E" }], qa);
});
}
if (ca.rufo.itens.length) ia("quadro-rufo", "QUANTITATIVO RUFO", ca.rufo, ca.rufo.total);
if (ca.calha.itens.length) ia("quadro-calha", "QUANTITATIVO CALHA", ca.calha, ca.calha.total);
if (ca.pingadeira.itens.length) ia("quadro-pingadeira", "QUANTITATIVO PINGADEIRA", ca.pingadeira, ca.pingadeira.total);
if (ca.forro.itens.length) ga("quadro-forro", function (ja, ka, la) {
var ma = ca.forro.itens.map(function (na) { return [j(na.material).toUpperCase(), c().nivelTxt(na.nivel), T(na.area)]; });
if (ca.forro.itens.length > 1) ma.push({ total: ["TOTAL", "", T(ca.forro.area)] });
return V(ja, ka, la, 120, "QUANTITATIVO FORRO", [{ t: "MATERIAL", f: 3.6, al: "E" }, { t: "NÍVEL (m)", f: 1.3 }, { t: ["ÁREA", "(m²)"], f: 1.2 }], ma);
});
if (ca.telhado.itens.length) ga("quadro-telhado", function (ja, ka, la) {
var ma = ca.telhado.itens.map(function (na) { return [T(na.area), j(na.descricao)]; });
return V(ja, ka, la, 120, "QUANTITATIVO MATERIAIS TELHADO", [{ t: ["ÁREA", "(m²)"], f: 1.2 }, { t: "DESCRIÇÃO", f: 5, al: "E" }], ma);
});
void ea;
return fa;
}
var X = [50, 75, 100];
function Y(ba) { return c().novo(ba.E, true); }
function Z(ba, ca, da, ea, fa, ga) {
var ha = O(ba, ea, ca), ia = ea.eixo === "x", ja = da === "persp";
var ka = ia ? (ja ? 8 : 32) : (ja ? 262 : 302), la = P(ca, ha, ea, ka, ja ? 5 : 28);
var ma = ca.fotoDe("exec-" + da + "-" + ea.letra, la);
return ma ? { foto: ma, razao: la.razao } : null;
}
function _(ba, ca, da, ea, fa, ga) {
var ha = ea, ia = ea * ga.h / ga.w; if (ia > fa) { ia = fa; ha = fa * ga.w / ga.h; }
ba.add('<image data-im="' + ga.key + '" x="' + m(ca + (ea - ha) / 2) + '" y="' + m(da + (fa - ia) / 2) + '" width="' + m(ha) + '" height="' + m(ia) + '" preserveAspectRatio="none" href="' + ga.href + '"/>');
ba.ret(ca + (ea - ha) / 2, da + (fa - ia) / 2, ha, ia, "ARQ-FINA");
}
function $(ba, ca, da, ea) {
var fa = c(), ga = g(), ha = d(), ia = ba.E, ja = da.area, ka = h(), la = [], ma = ea || {};
var na = { conc: ka.CORES.construir, parede: "#e4e4e4" };
var oa = v(ba), pa = w(ba), qa = i(ba.cortes).slice(0, 2);
if (!qa.length) return { ok: false, motivo: "o modelo não tem corte escolhido." };
var ra = qa.map(function (Fa) { var Ga = {}; Object.keys(Fa).forEach(function (Ha) { Ga[Ha] = Fa[Ha]; }); Ga.u0 = (Fa.pu0 != null ? Fa.pu0 : Fa.u0) - 0.45; Ga.u1 = (Fa.pu1 != null ? Fa.pu1 : Fa.u1) + 0.45; Ga.semRua = true; Ga.exec = true; return Ga; });
var sa = ra.map(function (Fa) { ba.D = Y(ba); return ha.modeloCorte(ba, Fa); });
var ta = L(sa, ra), ua = W(ba, pa), va = 10, wa = j(ma.numeroFolha) || "ARQ-00";
var xa = 5, ya = null, za = "";
X.forEach(function (Fa) {
if (ya) return;
var Ga = {}, Ha = {}, Ia = { chamadas: [], tags: [], sem: [] };
function Ja(lb, mb, nb) {
var ob = Y(ba), pb = ba.D; ba.D = ob;
var qb; try { qb = ga.capturar(ob, nb); } finally { ba.D = pb; }
if (!qb.box) return null;
qb.id = lb; qb.w = qb.box[2] - qb.box[0]; qb.h = qb.box[3] - qb.box[1]; Ga[lb] = qb; if (mb) Ha[lb] = "1:" + mb;
return qb;
}
var Ka = ra.map(function (lb, mb) {
return Ja("corte-" + lb.letra + lb.letra, Fa, function () {
var nb = J(ba, lb, sa[mb], { esc: Fa, numero: mb + 1, ex: na, detalhe: ta && ta.idx === mb ? { win: ta, numero: xa, folha: wa } : null }, oa);
Ia.chamadas = Ia.chamadas.concat(nb.chamadas.filter(function (ob) { return ob.colocada; }).map(function (ob) { return { corte: lb.letra, kind: ob.kind, linhas: ob.linhas, caixa: ob.caixa }; })); Ia.tagsPos = (Ia.tagsPos || []).concat(nb.tagsPos.map(function (ob) { ob.corte = lb.letra; return ob; })); Ia.aberturas = (Ia.aberturas || []).concat(nb.aberturas.map(function (ob) { ob.corte = lb.letra; return ob; })); Ia.leaders = (Ia.leaders || []).concat(nb.leaders.map(function (ob) { return { corte: lb.letra, comp: ob.comp, pts: ob.pts }; })); (nb.semChamada || []).forEach(function (ob) { Ia.sem.push("chamada " + ob + " (corte " + lb.letra + ")"); }); Ia.tags = Ia.tags.concat(nb.tags.map(function (ob) { return { corte: lb.letra, cod: ob }; })); Ia.sem = Ia.sem.concat(nb.sem);
return nb;
});
});
if (Ka.some(function (lb) { return !lb; })) { za = "corte sem desenho."; return; }
var La = 0; Ka.forEach(function (lb) { La = Math.max(La, lb.w); });
var Ma = Ka.map(function (lb) { return lb.h; });
function Na(lb) { var mb = 0; lb.forEach(function (nb) { mb += nb + va; }); return mb; }
var Oa = La + va, Pa = ja.w - Oa - 2;
if (Pa < 110) { za = "os cortes em 1:" + Fa + " não deixam largura para as vistas 3D."; return; }
var Qa = [], Ra = false;
[["persp", "CORTE PERSPECTIVADO", 3], ["tres", "CORTE 3D", 4]].forEach(function (lb, mb) {
var nb = Math.min(mb, ra.length - 1), ob = ra[nb], pb = sa[nb], qb = Math.max(70, Math.round(1.42 * Ma[Math.min(mb, Ma.length - 1)])), rb;
rb = Ja("vista-" + lb[0], null, function () {
var sb = ba.D, tb = 12, ub = 12, vb = fa.titulo(sb, tb, ub, lb[1] + " " + ob.letra + ob.letra, "SEM ESCALA", lb[2]), wb = Math.max(40, qb - vb - 6), xb = Pa - 8, yb = ca.temFoto ? Z(ba, ca, lb[0], ob, xb, wb) : null;
if (yb) { _(sb, tb, ub + vb + 3, xb, wb, yb.foto); return { foto: true }; }
Ra = true;
var zb = 0.35, Ab = ob.eixo === "x" ? Math.max(0.5, ob.coord - ba.dados.caixa[1]) : Math.max(0.5, ba.dados.caixa[2] - ob.coord), Bb = lb[0] === "tres" ? Ab * 0.5 * 0.7071 : 0;
var Cb = (ob.u1 - ob.u0) + 2 * zb + Bb, Db = (pb.yMax - pb.yMin) + Bb, Eb = 0;
Eb = Math.min(40, (xb - 8) / Cb, (wb - 14) / Db);
if (!(Eb > 1)) Eb = 1000 / 250;
var Fb = tb + 4 + zb * Eb, Gb = ub + vb + 4 + (Bb + (pb.yMax - pb.yMin)) * Eb, Hb = { u0: ob.u0, u1: ob.u1, eixo: ob.eixo, coord: ob.coord, letra: ob.letra, semRua: true };
if (lb[0] === "persp") {
var Ib = []; var Jb = ha.desenharCorte(ba, Hb, pb, Fb, Gb, Eb, { conc: na.conc, parede: na.parede, vistaFill: "#f1ece2", vistaSolida: true, margem: zb, log: Ib }); Ib.forEach(function (Lb) { Lb.corte = ob.letra + "-persp"; (Ia.aberturas = Ia.aberturas || []).push(Lb); });
Ia.moveis = Q(ba, Hb, pb, Jb);
} else {
var Kb = { U: function (Lb) { return Fb + (Lb - Hb.u0) * Eb; }, Y: function (Lb) { return Gb - (Lb - pb.yMin) * Eb; } };
R(ba, Hb, pb, Kb, Eb, Ab, na);
}
sb.texto(tb, Gb + 7, "VISTA MAIS PRÓXIMA (3D DO BIM FECHADO): " + (lb[0] === "persp" ? "CORTE COM O MOBILIÁRIO E A PAREDE DO FUNDO" : "SEÇÃO SÓLIDA EXTRUDADA EM OBLÍQUA") + " - A IMAGEM DA CENA SAI COM O BIM ABERTO", 1.9, { al: "E" });
return { foto: false, esc: Math.round(1000 / Eb) };
});
if (rb) Qa.push(rb);
});
if (Ra) la.push("Corte perspectivado e corte 3D: o 3D do BIM não estava aberto (BIM.fotoIso), por isso os quadros mostram a vista disponível mais próxima (elevação do corte com o mobiliário e a seção extrudada); com o BIM aberto as duas imagens saem da própria cena 3D, com a caixa de corte no plano do corte.");
var Sa = [], Ta = 0;
if (ta) {
var Ua = Ja("detalhe-1", 25, function () { var lb = N(ba, ra[ta.idx], sa[ta.idx], ta, { numero: xa, ex: { conc: na.conc, parede: na.parede, semSolo: true } }, oa); Ia.chamadasDetalhe = lb.chamadas.filter(function (mb) { return mb.colocada; }).map(function (mb) { return { kind: mb.kind, linhas: mb.linhas }; }); Ia.leadersDetalhe = lb.leaders; Ia.detalheNome = lb.nome; return lb; });
if (Ua) Sa.push({ id: Ua.id, w: Ua.w, h: Ua.h, grupo: "detalhe", ordem: Ta++ });
} else la.push("Detalhe ampliado 1:25: o modelo não tem platibanda, calha nem beiral que o corte atravesse: sem detalhe.");
var Va = Ja("legenda", null, function () { return S(ba, 12, 12); }); if (Va) Sa.push({ id: Va.id, w: Va.w, h: Va.h, grupo: "legenda", ordem: Ta++ });
ua.forEach(function (lb) { var mb = Ja(lb.id, null, function () { return lb.fn(ba.D, 12, 12); }); if (mb) Sa.push({ id: mb.id, w: mb.w, h: mb.h, grupo: "quadros", ordem: Ta++ }); });
if (a.__EXDBG) console.log("esc", Fa, "wC", La, "hC", Ma, "xV", Oa, "wV", Pa, Sa.map(function (lb) { return lb.id + ":" + Math.round(lb.w) + "x" + Math.round(lb.h); }).join(" "), "A", ja.w, ja.h);
var Wa = Qa[0] ? Qa[0].h : 0, Xa = Qa[1] ? Qa[1].h : 0, Ya = 2 + Wa + va + Xa + va, Za = Na(Ma) , _a = Oa;
var $a = { w: La + 4, h: ja.h - Za }, ab = { w: ja.w - _a, h: ja.h - Ya };
var bb = Sa.filter(function (lb) { return lb.grupo === "detalhe" || lb.grupo === "legenda"; }), cb = Sa.filter(function (lb) { return !(lb.grupo === "detalhe" || lb.grupo === "legenda"); }), db = [], eb = null;
if (bb.length && $a.h > 30) {
eb = ga.empacotar(bb, $a, { gap: va, margem: 2 });
if (eb.naoCabe.length || eb.folhas.length !== 1) { cb = bb.concat(cb); bb = []; eb = null; }
} else { cb = bb.concat(cb); bb = []; }
function fb(lb) { var mb = 0; lb.forEach(function (nb) { mb += (nb.w + va) * (nb.h + va); }); return mb; }
var gb = null;
cb.slice().sort(function (lb, mb) { return mb.h * mb.w - lb.h * lb.w; }).forEach(function (lb) {
var mb = $a.w * $a.h - fb(bb), nb = ab.w * ab.h - fb(db), ob = mb >= nb ? ["L", "R"] : ["R", "L"], pb = false;
ob.forEach(function (qb) {
if (pb) return;
if (qb === "L" && $a.h > 30) { var rb = ga.empacotar(bb.concat([lb]), $a, { gap: va, margem: 2 }); if (!rb.naoCabe.length && rb.folhas.length === 1) { bb.push(lb); eb = rb; pb = true; } }
else if (qb === "R") { var sb = ga.empacotar(db.concat([lb]), ab, { gap: va, margem: 2 }); if (!sb.naoCabe.length && sb.folhas.length === 1) { db.push(lb); gb = sb; pb = true; } }
});
if (!pb) db.push(lb);
});
var hb = ga.empacotar(db, ab, { gap: va, margem: 2 });
if (hb.naoCabe.length || hb.folhas.length > 1) { za = "os quadros não cabem na faixa livre em 1:" + Fa + "."; return; }
var ib = [], jb = 0;
Ka.forEach(function (lb) { ib.push({ id: lb.id, x: 2, y: jb + 2, w: lb.w, h: lb.h, fixo: true }); jb += lb.h + va; });
Qa.forEach(function (lb, mb) { ib.push({ id: lb.id, x: Oa, y: mb === 0 ? 2 : Wa + va + 2, w: lb.w, h: lb.h, fixo: true }); });
function kb(lb, mb) {
var nb = 0; lb.forEach(function (pb) { nb = Math.max(nb, pb.y + pb.h); });
var ob = nb > 0 ? Math.min(1.9, (mb - 4) / nb) : 1; if (!(ob > 1)) ob = 1;
return lb.map(function (pb) { return { id: pb.id, x: pb.x, y: pb.y * ob, w: pb.w, h: pb.h }; });
}
if (eb) kb(eb.folhas[0].itens, $a.h).forEach(function (lb) { ib.push({ id: lb.id, x: lb.x, y: lb.y + Za, w: lb.w, h: lb.h, fixo: false }); });
if (hb.folhas[0]) kb(hb.folhas[0].itens, ab.h).forEach(function (lb) { ib.push({ id: lb.id, x: lb.x + _a, y: lb.y + Ya, w: lb.w, h: lb.h, fixo: false }); });
ya = { esc: Fa, blocos: Ga, escalas: Ha, itens: ib, info: Ia, pend3d: Ra };
});
if (!ya) return { ok: false, motivo: za || "não coube." };
var Aa = Y(ba), Ba = ga.compor(Aa, { itens: ya.itens }, ya.blocos, ja, { escalas: ya.escalas, numerar: false });
var Ca = ga.conferir(Ba.colocados, ja, 6), Da = fa.conferir(Aa, [ja.x - 1, ja.y - 1, ja.x + ja.w + 1, ja.y + ja.h + 1]);
var Ea = 0; Ba.colocados.forEach(function (Fa) { Ea += Fa.w * Fa.h; }); Ea = Ea / (ja.w * ja.h);
return { ok: true, D: Aa, colocados: Ba.colocados, escalas: ya.escalas, escCorte: ya.esc, fatos: oa, quantitativos: pa, chamadas: ya.info.chamadas, chamadasDetalhe: ya.info.chamadasDetalhe || [], leaders: ya.info.leaders || [], leadersDetalhe: ya.info.leadersDetalhe || [], ocupacao: Ea, moveisVista: ya.info.moveis || 0, aberturas: ya.info.aberturas || [], tagsPos: ya.info.tagsPos || [], tags: ya.info.tags,
detalhe: ta ? { nome: ya.info.detalheNome, alvo: ta.alvo, corte: ra[ta.idx].letra, numero: xa } : null, pend3d: ya.pend3d, avisos: la.filter(function (Fa, Ga, Ha) { return Ha.indexOf(Fa) === Ga; }).concat(ya.info.sem.length ? ["Cortes: sem lugar livre para o rótulo de " + ya.info.sem.join(", ") + "."] : []),
conferencia: Da, desenho: Aa, blocos: Ca, cortes: ra, tabelasIds: ua.map(function (Fa) { return Fa.id; }) };
}
var aa = { fatos: v, quantitativos: w, chamadasDe: y, montar: $, escolherJanela: L, ambienteDoVao: t, recortar: M, colocarChamadas: C, ESCALAS: X };
a.ArqExecutiva = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
