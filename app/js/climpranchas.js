/*RA:d5888d334b30628c9cf04ff5e5868a03:93b514980953ee66ed05796a83a9babf*/
(function (a) {
"use strict";
var b = {
escalas: [25, 50, 75, 100, 125, 150, 200, 250, 300],
titulo: 16, folgaFolha: 6, margem: 8, tolPiso_m: 0.05,
evap: [7, 2.6], cond: [6, 6], rFan: 2.2, rPf: 1.3, term: 3, seta: 1.6,
offLiq: 0, offSuc: 1.1, offDre: -1.2, dutoMin: 1.6,
pena: { LIQ: 0.25, SUC: 0.35, DRE: 0.25, INS: 0.35, RET: 0.35, EQUIP: 0.35, simbolo: 0.25, cota: 0.13, fina: 0.18, tabela: 0.25, titulo: 0.35, moldura: 0.5, contexto: 0.13, eixo: 0.13 },
cor: { LIQ: "#D9731E", SUC: "#7B3FA0", DRE: "#1E6FD9", INS: "#1B7F3B", RET: "#9A7B00" },
tracoDRE: "6 2", tracoRET: "8 2 2 2", tracoEixo: "9.6 1.6 0.4 1.6", vermelho: "#c00000",
legLinha: 5.2, legSimbolo: 5, legTexto: 12, notaLinha: 1.42, notaEntre: 0.7, blocoEntre: 3.5, tituloQuadro: 0.62, tituloEntre: 1.31,
maxPend: 14, maxNorma: 150, erroX: 10, erroY: 20, parEx: 5, parAviso: 3,
es: { evW: 62, evH: 17, condW: 62, condMin: 34, linhaEntre: 6, bandaTit: 9, bandaEntre: 8, txtEntre: 1.45, folgaLinha: 3.5, colTexto: 8, txtOff: 2.6 },
det: { gap: 8, txtY: 70, parede: 3, mao: 14, caixa: [26, 20] },
tb: { padX: 1.6, padY: 1.2, linhaH: 1.4, cols: [0.15, 0.06, 0.1, 0.1, 0.08, 0.2, 0.09, 0.07, 0.15] }
};
var c = { mm: 25.4, den: 16, tol_mm: 0.15 };
function d(ha, ia) {
if (a[ha]) return a[ha];
if (typeof require === "function") { try { return require(ia); } catch (ja) { } }
return null;
}
function e() { return d("Prancha", "./prancha.js"); }
function f() { return d("AcoPranchas", "./acopranchas.js"); }
function g() { return d("HidIsometrico", "./hidisometrico.js"); }
function h() { return d("ClimDimensionar", "./climdimensionar.js"); }
function i() { return d("SvgPdf", "./svgpdf.js"); }
function j(ha) { return Array.isArray(ha) ? ha : []; }
function k(ha) { return ha && typeof ha === "object" && !Array.isArray(ha) ? ha : {}; }
function l(ha) { return ha == null ? "" : String(ha); }
function m(ha) { return typeof ha === "number" && isFinite(ha); }
function n(ha, ia) { var ja = Number(ha); return ha != null && ha !== "" && isFinite(ja) ? ja : ia; }
var o = {
"cl.exaustao.vazao": "taxa de exaustão por uso (fonte)",
"cl.simultaneidade": "fator de simultaneidade da central (fonte)",
"cl.nbr16655_3.shgf_outras_latitudes": "fator solar do vidro para a latitude da obra (NBR 16655-3)",
"cl.equipamentos.densidade": "carga de equipamentos por área (fonte)",
"cl.ocupacao.densidade": "densidade de ocupação (fonte)",
"cl.duto.perda_unitaria": "perda de carga unitária do duto (fonte)",
"catalogo.clim.afastamentos_condensadora": "afastamentos da condensadora no catálogo",
"catalogo.clim.disjuntor": "disjuntor recomendado no catálogo",
"catalogo.clim.peso_condensadora": "peso da condensadora no catálogo",
"ambiente.pessoas": "número de pessoas do ambiente",
"ambiente.equipamentos": "equipamentos do ambiente",
"ambiente.equipamentos_w": "potência dos equipamentos do ambiente",
"ambiente.iluminacao_w": "potência de iluminação do ambiente",
"ambiente.paredes.azimute": "orientação da parede do ambiente",
"ambiente.vidros.azimute": "orientação do vidro do ambiente"
};
var p = { dormitorio: "dormitório", escritorio: "escritório", comercio: "comércio", refeicao: "refeição" };
function q(ha) {
return l(ha).replace(/\b(cl|catalogo|ambiente)\.[A-Za-z0-9_.]*[A-Za-z0-9_](\[[^\]]*\](\.[A-Za-z_]+)?)?/g, function (ia) {
var ja = (ia.match(/\[([^\]]*)\]/) || [])[1], ka = ia.replace(/\[[^\]]*\]/, ""), la = ka.toLowerCase();
var ma = o[la] || ka.split(".").pop().replace(/_/g, " ");
if (ja && !/^ambiente\./.test(la)) { var na = /^uso=(.*)$/.exec(ja); ma += na ? " - uso " + (p[na[1]] || na[1].replace(/_/g, " ")) : " (" + ja + ")"; }
return ma;
});
}
function r(ha) { return m(ha) ? String(Math.round(ha * 1000) / 1000) : "NaN"; }
function s(ha) { return l(ha).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function t(ha) { return ("0" + ha).slice(-2); }
function u(ha, ia) {
if (!m(ha)) return "-";
var ja = Math.pow(10, ia == null ? 0 : ia), ka = (Math.round(ha * ja) / ja).toFixed(ia == null ? 0 : ia);
return ka.replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function v() { var ha = new Date(); return t(ha.getDate()) + "/" + t(ha.getMonth() + 1) + "/" + ha.getFullYear(); }
function w(ha, ia) { var ja = f(); return ja && ja.largTexto ? ja.largTexto(ha, ia) : l(ha).length * ia * g().K.larg; }
function x(ha, ia) { ha = l(ha); return ha.length > ia ? ha.slice(0, ia - 1) + "…" : ha; }
var y = { janela: "JANELA", hiwall: "HI-WALL", pisoteto: "PISO-TETO", cassete: "CASSETE", duto: "DUTO" };
var z = { fachada: "FACHADA (SUPORTE)", piso_externo: "PISO EXTERNO", cobertura: "COBERTURA", area_tecnica: "ÁREA TÉCNICA" };
var A = "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif";
function B(ha) {
if (!m(ha)) return null;
var ia = Math.round(ha / c.mm * c.den);
if (ia <= 0 || Math.abs(ia * c.mm / c.den - ha) > c.tol_mm) return null;
var ja = Math.floor(ia / c.den), ka = ia % c.den, la = c.den;
while (ka && ka % 2 === 0) { ka = ka / 2; la = la / 2; }
return (ja ? ja + (ka ? " " : "") : "") + (ka ? ka + "/" + la : "") + '"';
}
function C(ha, ia) {
if (!m(ia)) return ha + " não verificado: falta o diâmetro";
var ja = B(ia);
return ha + " Ø " + (ja ? ja + " (" + u(ia, 2) + " mm)" : u(ia, 2) + " mm");
}
function D() {
var ha = f(), ia = ha.estilo(), ja = b.pena;
function ka(la, ma, na, oa) { ia.camadas[la] = { mm: ma, dash: oa || null, cor: na || "#000" }; }
ka("CLI-LIQ-TUBO", ja.LIQ, b.cor.LIQ); ka("CLI-SUC-TUBO", ja.SUC, b.cor.SUC); ka("CLI-DRE-TUBO", ja.DRE, b.cor.DRE, b.tracoDRE);
ka("CLI-INS-DUTO", ja.INS, b.cor.INS); ka("CLI-RET-DUTO", ja.RET, b.cor.RET, b.tracoRET);
ka("CLI-EQUIP", ja.EQUIP); ka("CLI-SIMBOLO", ja.simbolo); ka("CLI-COTA", ja.cota); ka("CLI-TEXTO", ja.fina); ka("CLI-EIXO", ja.eixo, "#000", b.tracoEixo);
ka("CLI-CONTEXTO", ja.contexto, "#7f7f7f"); ka("CLI-TABELA", ja.tabela); ka("CLI-TITULO", ja.titulo); ka("CLI-MOLDURA", ja.moldura);
ka("CLI-PEND", ja.simbolo, b.vermelho, "3 1.5");
ia.camadas["MET-TABELA"] = ia.camadas["CLI-TABELA"]; ia.camadas["MET-TITULO"] = ia.camadas["CLI-TITULO"]; ia.camadas["MET-FINA"] = ia.camadas["CLI-COTA"];
return ia;
}
function E(ha, ia) {
var ja = {}; ia.forEach(function (na) { ja[na.id] = na; });
var ka = [], la = [], ma = {};
j(ha.ambientes).forEach(function (na) {
var oa = na && na.escolha; if (!oa || !oa.evaporadora || !m(oa.evaporadora.x)) return;
var pa = { id: na.id, nome: l(na.nome), item: na, esc: oa, amb: ja[na.id] || null, n: ka.length + 1, tipo: oa.tipo, eq: oa.equipamento };
pa.rot = "EV-" + pa.n;
var qa = j(ha.verificacoes).filter(function (va) { return va && va.alvo === na.id && /^carga térmica por componentes/.test(l(va.nome)); });
var ra = qa.filter(function (va) { return va.status !== "ok"; })[0] || qa.filter(function (va) { return va.motivo; })[0] || qa[0];
pa.cargaVer = ra || null;
pa.cargaPend = !!(ra && ra.status !== "ok") || (k(na.carga).status != null && na.carga.status !== "ok");
pa.cargaMotivo = ra && ra.motivo ? l(ra.motivo) : "";
var sa = /confirmada pelo RT (.+)$/.exec(pa.cargaMotivo); pa.confRT = sa && ra && ra.status === "ok" ? sa[1] : "";
var ta = oa.condensadora, ua = ta && ta.id ? ta.id : "sem-cond-" + pa.id;
if (!(ua in ma)) { ma[ua] = la.length; la.push({ id: ua, pos: ta || null, rot: "CD-" + (la.length + 1), sis: [] }); }
pa.cond = la[ma[ua]]; pa.cond.sis.push(pa);
ka.push(pa);
});
return { sis: ka, conds: la };
}
function F(ha) { return ha.eq && m(ha.eq.capacidade_BTUh) ? ha.eq.capacidade_BTUh : null; }
function G(ha) {
var ia = F(ha), ja = y[ha.tipo] || l(ha.tipo).toUpperCase();
return ha.rot + " " + ja + (ia != null ? "  " + u(ia, 0) + " BTU/h" + (ha.cargaPend ? "  (carga não verificada)" : "") : "  não verificado: falta equipamento do catálogo");
}
function H(ha) { return F(ha) == null || ha.cargaPend; }
function I(ha) {
var ia = {}, ja = [];
function ka(la, ma) { la = l(la); if (!la) return; if (!ia[la]) { ia[la] = []; ja.push(la); } if (ia[la].indexOf(ma) < 0) ia[la].push(ma); }
ha.sis.forEach(function (la) {
var ma = la.esc;
if (F(la) == null) ka("equipamento do catálogo para a carga do ambiente", la.rot);
j(k(ma.evaporadora).pendencias).forEach(function (na) { ka(na, la.rot); });
if (ma.equipamento && !ma.rede) ka("rede frigorígena", la.rot);
j(k(ma.rede).pendencias).forEach(function (na) { ka(na, la.rot); });
if (k(ma.rede).extras && k(ma.rede.extras).cargaAdicional_pendente) ka(ma.rede.extras.cargaAdicional_pendente, la.rot);
j(k(ma.dreno).pendencias).forEach(function (na) { ka(na, la.rot); });
if (ma.suporte && ma.suporte.status === "pendente") ka("carga de cálculo do suporte da condensadora (peso da condensadora no catálogo)", la.rot);
if (ma.eletrica && ma.eletrica.disjuntor_A == null && ma.equipamento) ka("disjuntor recomendado do catálogo", la.rot);
if (ma.duto) j(ma.duto.pendencias).forEach(function (na) { ka(na, la.rot); });
if (ma.duto && ma.duto.terminais && ma.duto.terminais.status === "pendente") ka("seleção de grelha/difusor (catálogo)", la.rot);
});
return ja.map(function (la) { return "não verificado: falta " + q(la) + (ia[la].length ? " (" + ia[la].join(", ") + ")" : ""); });
}
function J(ha, ia, ja, ka) {
j(ia.polis).forEach(function (la) { ha.poli(la.pts.map(function (ma) { return [ma[0] + ja, ma[1] + ka]; }), la.camada, la.fechado !== false); });
j(ia.linhas).forEach(function (la) { ha.linha(la.x1 + ja, la.y1 + ka, la.x2 + ja, la.y2 + ka, la.camada, ' data-trecho="' + s(la.trecho) + '"'); });
j(ia.simbolos).forEach(function (la) {
var ma = la.x + ja, na = la.y + ka;
if (la.tipo === "evap") { ha.poli(la.pts.map(function (oa) { return [oa[0] + ja, oa[1] + ka]; }), "CLI-EQUIP", true); ha.cheio(la.seta.map(function (oa) { return [oa[0] + ja, oa[1] + ka]; }), "#000"); }
else if (la.tipo === "cond") {
ha.poli(la.pts.map(function (oa) { return [oa[0] + ja, oa[1] + ka]; }), "CLI-EQUIP", true); ha.circ(ma, na, b.rFan, "CLI-SIMBOLO");
ha.linha(ma - b.rFan, na, ma + b.rFan, na, "CLI-SIMBOLO"); ha.linha(ma, na - b.rFan, ma, na + b.rFan, "CLI-SIMBOLO");
}
else if (la.tipo === "pf") { ha.circ(ma, na, b.rPf, "CLI-SIMBOLO"); ha.ponto(ma, na, b.rPf / 2, "#000"); }
else if (la.tipo === "terminal") { ha.ret(ma - b.term / 2, na - b.term / 2, b.term, b.term, "CLI-SIMBOLO"); ha.linha(ma - b.term / 2, na - b.term / 2, ma + b.term / 2, na + b.term / 2, "CLI-SIMBOLO"); ha.linha(ma - b.term / 2, na + b.term / 2, ma + b.term / 2, na - b.term / 2, "CLI-SIMBOLO"); }
});
j(ia.textos).forEach(function (la) { ha.texto(la.x + ja, la.y + ka, la.s, la.h, { al: la.al || "C", cor: la.tipo === "pend" ? b.vermelho : undefined, attr: ' data-rotulo="' + s(la.tipo) + '"' }); });
}
function K(ha, ia) { return Math.sqrt(ha * ha + ia * ia); }
function L(ha, ia, ja, ka, la, ma) {
var na = -ka, oa = ja, pa = la / 2, qa = ma / 2;
return [[ha - ja * pa - na * qa, ia - ka * pa - oa * qa], [ha + ja * pa - na * qa, ia + ka * pa - oa * qa], [ha + ja * pa + na * qa, ia + ka * pa + oa * qa], [ha - ja * pa + na * qa, ia - ka * pa + oa * qa]];
}
function M(ha) { var ia = ha.map(function (ka) { return ka[0]; }), ja = ha.map(function (ka) { return ka[1]; }); return [Math.min.apply(null, ia), Math.min.apply(null, ja), Math.max.apply(null, ia), Math.max.apply(null, ja)]; }
function N(ha, ia, ja) {
var ka = ia[0] - ha[0], la = ia[1] - ha[1], ma = K(ka, la);
if (ma < 1e-9) return [ha, ia];
var na = la / ma * ja, oa = -ka / ma * ja;
return [[ha[0] + na, ha[1] + oa], [ia[0] + na, ia[1] + oa]];
}
function O(ha, ia) {
var ja = [], ka = {};
ha.forEach(function (la) {
var ma = l(la.pavimento) || "PISO";
if (!ka[ma]) { ka[ma] = { id: ma, nome: ma, cota: n(la.cota_m, 0), ambs: [] }; ja.push(ka[ma]); }
ka[ma].ambs.push(la);
});
j(ia.pavimentos).forEach(function (la) {
ja.forEach(function (ma) {
if (l(la.id) === ma.id || (la.id == null && Math.abs(n(la.cota, NaN) - ma.cota) < b.tolPiso_m)) ma.nome = l(la.nome) || ma.nome;
});
});
ja.sort(function (la, ma) { return la.cota - ma.cota; });
return ja;
}
function P(ha, ia, ja, ka) {
var la = g(), ma = la.K, na = [], oa = [], pa = [], qa = [], ra = [], sa = [], ta = [];
var ua = ha.x0, va = ha.z0;
function wa(xa, ya) { return [(xa - ua) * ka, (ya - va) * ka]; }
ia.ambs.forEach(function (xa) {
var ya = j(xa.contorno).map(function (Ha) { return wa(Ha.x, Ha.z); });
if (ya.length > 2) {
na.push({ pts: ya, camada: "CLI-CONTEXTO", fechado: true });
for (var za = 0; za < ya.length; za++) { var Aa = ya[za], Ba = ya[(za + 1) % ya.length]; ra.push([Aa[0], Aa[1], Ba[0], Ba[1]]); }
}
var Ca = xa.centro ? wa(xa.centro.x, xa.centro.z) : (ya[0] || [0, 0]);
var Da = j(ha.r.ambientes).filter(function (Ha) { return Ha.id === xa.id; })[0];
var Ea = Da && Da.climatizar, Fa = !ha.S.sis.some(function (Ha) { return Ha.id === xa.id; });
var Ga = l(xa.nome) + "  " + u(xa.area_m2, 1) + " m²" + (Ea === false ? "  (NÃO CLIMATIZADO)" : "");
sa.push({ s: Ga, h: ma.hPeq, tipo: "ambiente", camada: "CLI-TEXTO", trecho: "amb-" + xa.id, anchors: [Ca], prio: 4, d0: 0.5 });
if (Ea && Fa) sa.push({ s: l(xa.nome) + ": não verificado: falta equipamento no resultado do cálculo", h: ma.hPeq, tipo: "pend", camada: "CLI-TEXTO", trecho: "amb-pend-" + xa.id, anchors: [[Ca[0], Ca[1] + ma.h * 2]], prio: 3, d0: 0.5 });
});
ja.forEach(function (xa) {
var ya = xa.esc, za = ya.evaporadora, Aa = wa(za.x, za.z), Ba = Math.sin(n(za.rotY, 0)), Ca = Math.cos(n(za.rotY, 0));
var Da = Ca, Ea = -Ba;
var Fa = L(Aa[0], Aa[1], Da, Ea, b.evap[0], b.evap[1]), Ga = Aa[0] + Ba * b.evap[1] / 2, Ha = Aa[1] + Ca * b.evap[1] / 2;
var Ia = [[Ga + Ba * b.seta, Ha + Ca * b.seta], [Ga - Ca * b.seta / 2, Ha + Ba * b.seta / 2], [Ga + Ca * b.seta / 2, Ha - Ba * b.seta / 2]];
pa.push({ tipo: "evap", x: Aa[0], y: Aa[1], pts: Fa, seta: Ia, box: M(Fa.concat(Ia)), id: xa.rot });
sa.push({ s: G(xa), h: ma.hPeq, tipo: H(xa) ? "pend" : "equip", camada: "CLI-TEXTO", trecho: xa.rot, anchors: [Aa], prio: 0, d0: b.evap[0] / 2 });
var Ja = [Aa[0] + Da * (b.evap[0] / 2 + b.rPf * 2), Aa[1] + Ea * (b.evap[0] / 2 + b.rPf * 2)];
pa.push({ tipo: "pf", x: Ja[0], y: Ja[1], box: [Ja[0] - b.rPf, Ja[1] - b.rPf, Ja[0] + b.rPf, Ja[1] + b.rPf], id: xa.rot + "-PF" });
var Ka = k(ya.eletrica).alimentacao;
sa.push({ s: "PF " + xa.rot + (Ka ? "  " + Ka : ""), h: ma.hPeq, tipo: "forca", camada: "CLI-TEXTO", trecho: xa.rot + "-PF", anchors: [Ja], prio: 1, d0: b.rPf + 0.6 });
var La = ya.rede;
if (La) {
var Ma = [];
j(La.segmentos).forEach(function (Ya, Za) {
var _a = wa(Ya.p1.x, Ya.p1.z), $a = wa(Ya.p2.x, Ya.p2.z);
if (K($a[0] - _a[0], $a[1] - _a[1]) < 1e-6) return;
var ab = N(_a, $a, b.offLiq), bb = N(_a, $a, b.offSuc);
oa.push({ x1: ab[0][0], y1: ab[0][1], x2: ab[1][0], y2: ab[1][1], camada: "CLI-LIQ-TUBO", trecho: xa.rot + "-L" + Za });
oa.push({ x1: bb[0][0], y1: bb[0][1], x2: bb[1][0], y2: bb[1][1], camada: "CLI-SUC-TUBO", trecho: xa.rot + "-S" + Za });
ra.push([ab[0][0], ab[0][1], ab[1][0], ab[1][1]], [bb[0][0], bb[0][1], bb[1][0], bb[1][1]]);
Ma.push({ a: _a, b: $a, L: K($a[0] - _a[0], $a[1] - _a[1]) });
});
var Na = C("L", La.liquido_mm) + "  " + C("S", La.succao_mm) + "  C=" + u(La.comprimento_m, 1) + " m";
var Oa = Ma.slice().sort(function (Ya, Za) { return Za.L - Ya.L; })[0] || { a: Aa, b: Aa, L: 0 };
var Pa = ma.ancoras.map(function (Ya) { return [Oa.a[0] + (Oa.b[0] - Oa.a[0]) * Ya, Oa.a[1] + (Oa.b[1] - Oa.a[1]) * Ya]; });
sa.push({ s: Na, h: ma.hPeq, tipo: m(La.liquido_mm) && m(La.succao_mm) ? "linha" : "pend", camada: "CLI-TEXTO", trecho: xa.rot + "-LF", anchors: Pa, prio: 2, comprimento: Oa.L });
} else sa.push({ s: xa.rot + ": linha frigorígena não verificada: falta equipamento", h: ma.hPeq, tipo: "pend", camada: "CLI-TEXTO", trecho: xa.rot + "-LF", anchors: [Aa], prio: 2, d0: b.evap[0] / 2 });
var Qa = ya.dreno;
if (Qa) {
var Ra = [];
j(Qa.segmentos).forEach(function (Ya, Za) {
var _a = wa(Ya.p1.x, Ya.p1.z), $a = wa(Ya.p2.x, Ya.p2.z);
if (K($a[0] - _a[0], $a[1] - _a[1]) < 1e-6) return;
var ab = N(_a, $a, b.offDre);
oa.push({ x1: ab[0][0], y1: ab[0][1], x2: ab[1][0], y2: ab[1][1], camada: "CLI-DRE-TUBO", trecho: xa.rot + "-D" + Za });
ra.push([ab[0][0], ab[0][1], ab[1][0], ab[1][1]]);
Ra.push({ a: _a, b: $a, L: K($a[0] - _a[0], $a[1] - _a[1]) });
});
var Sa = Ra.slice().sort(function (Ya, Za) { return Za.L - Ya.L; })[0];
if (Sa) {
var Ta = m(Qa.inclinacaoMin_pct) ? "i ≥ " + u(Qa.inclinacaoMin_pct, 1) + "%" : "i não verificado: falta inclinação mínima";
var Ua = m(Qa.dn) ? "DN " + Qa.dn : "DN não verificado";
var Va = Qa.bomba ? "BOMBA DE DRENO" : (Qa.destino ? (Qa.destino.tipo === "externo" ? "destino EXTERNO (não verificado: ligar a pluvial/esgoto)" : "destino " + l(Qa.destino.tipo).toUpperCase() + (Qa.sifao ? " COM SIFÃO" : "")) : "destino não verificado");
var Wa = Qa.status !== "ok" || !m(Qa.dn) || !m(Qa.inclinacaoMin_pct) || (Qa.destino && Qa.destino.tipo === "externo");
var Xa = ma.ancoras.map(function (Ya) { return [Sa.a[0] + (Sa.b[0] - Sa.a[0]) * Ya, Sa.a[1] + (Sa.b[1] - Sa.a[1]) * Ya]; });
sa.push({ s: "DR " + xa.rot + "  " + Ua + "  " + Ta + "  " + Va, h: ma.hPeq, tipo: Wa ? "pend" : "dreno", camada: "CLI-TEXTO", trecho: xa.rot + "-DR", anchors: Xa, prio: 2, comprimento: Sa.L });
}
}
});
ha.conds.forEach(function (xa) {
if (!xa.pos || !ja.some(function (Ea) { return Ea.cond === xa; })) return;
var ya = wa(xa.pos.x, xa.pos.z), za = L(ya[0], ya[1], 1, 0, b.cond[0], b.cond[1]);
pa.push({ tipo: "cond", x: ya[0], y: ya[1], pts: za, box: M(za), id: xa.rot });
var Aa = xa.sis[0], Ba = Aa && Aa.eq && m(Aa.eq.capacidade_BTUh) ? u(Aa.eq.capacidade_BTUh, 0) + " BTU/h" : null;
var Ca = xa.sis.length > 1 ? xa.sis.map(function (Ea) { return F(Ea); }) : null;
var Da = Ca ? (Ca.every(m) ? "" : "não verificado: falta equipamento") : (Ba || "não verificado: falta equipamento do catálogo");
sa.push({ s: xa.rot + " " + (z[xa.pos.tipo] || l(xa.pos.tipo).toUpperCase()) + (Da ? "  " + Da : ""), h: ma.hPeq, tipo: Da.indexOf("não verificado") >= 0 ? "pend" : "equip", camada: "CLI-TEXTO", trecho: xa.rot, anchors: [ya], prio: 0, d0: b.cond[0] / 2 });
});
ja.forEach(function (xa) {
var ya = xa.esc.duto, za = xa.esc.evaporadora.insuflamento; if (!ya || !za) return;
var Aa = wa(xa.esc.evaporadora.x, xa.esc.evaporadora.z), Ba = wa(za.x, za.z);
var Ca = m(ya.a_mm) ? Math.max(ya.a_mm / 1000 * ka, b.dutoMin) : b.dutoMin;
var Da = N(Aa, Ba, Ca / 2), Ea = N(Aa, Ba, -Ca / 2);
if (K(Ba[0] - Aa[0], Ba[1] - Aa[1]) > 1e-6) {
oa.push({ x1: Da[0][0], y1: Da[0][1], x2: Da[1][0], y2: Da[1][1], camada: "CLI-INS-DUTO", trecho: xa.rot + "-U1" }, { x1: Ea[0][0], y1: Ea[0][1], x2: Ea[1][0], y2: Ea[1][1], camada: "CLI-INS-DUTO", trecho: xa.rot + "-U2" });
ra.push([Da[0][0], Da[0][1], Da[1][0], Da[1][1]], [Ea[0][0], Ea[0][1], Ea[1][0], Ea[1][1]]);
}
pa.push({ tipo: "terminal", x: Ba[0], y: Ba[1], box: [Ba[0] - b.term / 2, Ba[1] - b.term / 2, Ba[0] + b.term / 2, Ba[1] + b.term / 2], id: xa.rot + "-GR" });
var Fa = m(ya.a_mm) && m(ya.b_mm) ? ya.a_mm + "x" + ya.b_mm + " mm" : "dimensão não verificada";
var Ga = m(ya.vazao_m3h) ? u(ya.vazao_m3h, 0) + " m³/h" : "vazão não verificada";
sa.push({ s: "DUTO " + xa.rot + "  " + Fa + "  " + Ga, h: ma.hPeq, tipo: m(ya.a_mm) ? "duto" : "pend", camada: "CLI-TEXTO", trecho: xa.rot + "-DU", anchors: [[(Aa[0] + Ba[0]) / 2, (Aa[1] + Ba[1]) / 2], Ba], prio: 2, d0: Ca });
});
la.afastar(sa, pa, oa, qa, ra, ta);
return { polis: na, linhas: oa, simbolos: pa, textos: qa, avisos: ta };
}
function Q(ha) {
var ia = [], ja = [];
j(ha.polis).forEach(function (ka) { ka.pts.forEach(function (la) { ia.push(la[0]); ja.push(la[1]); }); });
j(ha.linhas).forEach(function (ka) { ia.push(ka.x1, ka.x2); ja.push(ka.y1, ka.y2); });
j(ha.simbolos).forEach(function (ka) { ia.push(ka.box[0], ka.box[2]); ja.push(ka.box[1], ka.box[3]); });
j(ha.textos).forEach(function (ka) { ia.push(ka.box[0], ka.box[2]); ja.push(ka.box[1], ka.box[3]); });
return ia.length ? { x0: Math.min.apply(null, ia), y0: Math.min.apply(null, ja), x1: Math.max.apply(null, ia), y1: Math.max.apply(null, ja) } : null;
}
function R(ha, ia, ja) {
var ka = [], la = [];
ia.ambs.forEach(function (ma) { j(ma.contorno).forEach(function (na) { ka.push(na.x); la.push(na.z); }); });
ja.forEach(function (ma) {
var na = ma.esc; ka.push(na.evaporadora.x); la.push(na.evaporadora.z);
if (na.condensadora && m(na.condensadora.x)) { ka.push(na.condensadora.x); la.push(na.condensadora.z); }
j(k(na.rede).segmentos).concat(j(k(na.dreno).segmentos)).forEach(function (oa) { ka.push(oa.p1.x, oa.p2.x); la.push(oa.p1.z, oa.p2.z); });
});
ka = ka.filter(m); la = la.filter(m);
if (!ka.length) return null;
return { x0: Math.min.apply(null, ka), z0: Math.min.apply(null, la), W: Math.max.apply(null, ka) - Math.min.apply(null, ka), Hh: Math.max.apply(null, la) - Math.min.apply(null, la) };
}
function S(ha) {
var ia = ha.D, ja = ha.geo.area, ka = ha.pv, la = ha.sis, ma = R(ha, ka, la), na = null, oa;
if (!ma) { ia.texto(ja.x + b.erroX, ja.y + b.erroY, "Pavimento sem geometria de ambiente.", ia.E.T.nota, { cor: b.vermelho }); return { escala: "INDICADA" }; }
var pa = g().K.margem * 2 + b.folgaFolha;
for (oa = 0; oa < b.escalas.length; oa++) {
var qa = 1000 / b.escalas[oa];
if (ma.W * qa + pa <= ja.w && ma.Hh * qa + pa + b.titulo <= ja.h) { na = b.escalas[oa]; break; }
}
if (!na) { na = b.escalas[b.escalas.length - 1]; ha.avisos.push("Folha " + t(ha.n) + ": a planta não cabe nem na menor escala (1:" + na + ") - dividir por ala."); }
var ra = 1000 / na, sa;
ha.x0 = ma.x0; ha.z0 = ma.z0;
sa = P(ha, ka, la, ra);
j(sa.avisos).forEach(function (wa) { ha.avisos.push("Folha " + t(ha.n) + ": " + wa); });
var ta = Q(sa), ua = ja.x + (ja.w - (ta.x1 - ta.x0)) / 2 - ta.x0, va = ja.y + b.titulo + (ja.h - b.titulo - (ta.y1 - ta.y0)) / 2 - ta.y0;
ha.AP.tituloVista(ia, ja.x + 4, ja.y + 2, ha.titulo, "ESC 1:" + na);
J(ia, sa, ua, va);
return { escala: "1:" + na };
}
function T(ha, ia, ja, ka, la, ma, na) {
ma.forEach(function (oa) {
var pa = typeof oa === "string" ? { t: oa } : oa, qa = pa.h || na;
ia.quebrar(pa.t, qa, la).forEach(function (ra) { ka += qa * g().K.base; ha.texto(ja, ka, ra, qa, { cor: pa.cor, peso: pa.peso }); ka += qa * (b.es.txtEntre - g().K.base); });
});
return ka;
}
function U(ha, ia, ja, ka) {
var la = 0;
ja.forEach(function (ma) { var na = typeof ma === "string" ? { t: ma } : ma, oa = na.h || ka; la += ha.quebrar(na.t, oa, ia).length * oa * b.es.txtEntre; });
return la;
}
function V(ha) {
var ia = ha.esc.rede, ja = [];
if (!ia) return [{ t: ha.rot + ": linha frigorígena não verificada: falta equipamento do catálogo", cor: b.vermelho }];
ja.push({ t: C("L", ia.liquido_mm) + "   " + C("S", ia.succao_mm), cor: m(ia.liquido_mm) && m(ia.succao_mm) ? undefined : b.vermelho });
ja.push("comprimento da linha C = " + u(ia.comprimento_m, 2) + " m   (" + ia.conexoes + " conexão(ões))");
var ka = ia.desnivel_m;
ja.push(m(ka) ? "desnível = " + u(Math.abs(ka), 2) + " m (" + (ka < 0 ? "condensadora abaixo da evaporadora" : (ka > 0 ? "condensadora acima da evaporadora" : "mesmo nível")) + ")" : { t: "desnível não verificado", cor: b.vermelho });
var la = k(ia.extras);
if (la.cargaAdicional_pendente) ja.push({ t: "carga adicional de gás: não verificado: falta " + q(la.cargaAdicional_pendente), cor: b.vermelho });
else if (m(la.cargaAdicional_g)) ja.push("carga adicional de gás: " + u(la.cargaAdicional_g, 0) + " g" + (j(la.cargaAdicionalPassos)[0] ? "  (" + j(la.cargaAdicionalPassos)[0] + ")" : ""));
else ja.push({ t: "carga adicional de gás: não verificado: falta o dado do catálogo", cor: b.vermelho });
var ma = k(ia.isolamento);
ja.push(ma.status === "ok" && m(ma.espessura_mm) ? "isolamento térmico: espessura " + u(ma.espessura_mm, 0) + " mm" : { t: "isolamento: não verificado: falta espessura (fonte)", cor: b.vermelho });
j(ia.verificacoes).forEach(function (na) {
var oa = na.status === "ok", pa = l(na.nome) + ": " + (m(na.valor) ? u(na.valor, 2) : "-") + (m(na.limite) ? " (limite " + u(na.limite, 1) + ")" : "") + " " + l(na.unidade);
ja.push(oa ? pa + " - atende" : { t: pa + (na.status === "reprovado" ? " - NÃO ATENDE" : " - não verificado"), cor: b.vermelho });
});
return ja;
}
function W(ha, ia, ja, ka) {
var la = 0;
ja.sis.forEach(function (ma) { la += Math.max(b.es.evH + b.es.linhaEntre, U(ha, ka, V(ma), ia.hPeq) + b.es.evH / 2 + b.es.txtOff + b.es.folgaLinha); });
return Math.max(la, b.es.condMin) + b.es.bandaTit + b.es.bandaEntre;
}
function X(ha) {
var ia = ha.D, ja = ha.geo.area, ka = ha.AP, la = ia.E, ma = ha.hPeq, na = ja.y + 2;
na += ka.tituloVista(ia, ja.x + 4, na, ha.titulo, "UNIFILAR - SEM ESCALA");
var oa = ja.x + 6, pa = ja.x + ja.w - b.es.condW - 6, qa = oa + b.es.evW + b.es.colTexto, ra = pa - qa - b.es.colTexto, sa = ha.grupo;
sa.forEach(function (ta) {
var ua = na + b.es.bandaTit, va = ua;
var wa = ta.pos, xa = ta.sis.map(F), ya = xa.every(m);
var za = ta.rot + " - " + (wa ? (z[wa.tipo] || l(wa.tipo).toUpperCase()) : "POSIÇÃO NÃO VERIFICADA") + "  -  " + ta.sis.length + " evaporadora(s)";
ia.texto(oa, na + g().K.h * g().K.base, za, g().K.h, { peso: 0.16 });
var Aa = [];
ta.sis.forEach(function (Ga) {
var Ha = V(Ga), Ia = U(ka, ra, Ha, ma), Ja = Math.max(b.es.evH + b.es.linhaEntre, Ia + b.es.evH / 2 + b.es.txtOff + b.es.folgaLinha), Ka = ua + b.es.evH / 2;
ia.ret(oa, ua, b.es.evW, b.es.evH, "CLI-EQUIP");
var La = y[Ga.tipo] || l(Ga.tipo).toUpperCase(), Ma = F(Ga) != null ? u(F(Ga), 0) + " BTU/h" + (Ga.cargaPend ? " (carga não verificada)" : "") : "não verificado: falta equipamento";
ia.texto(oa + 2, ua + 5, Ga.rot + " " + La, ma, { peso: 0.16 });
ia.texto(oa + 2, ua + 9.5, x(Ga.nome, b.maxNorma), ma, {});
ia.texto(oa + 2, ua + 14, Ma, ma, { cor: H(Ga) ? b.vermelho : undefined });
ia.linha(oa + b.es.evW, Ka - 1, pa, Ka - 1, "CLI-LIQ-TUBO"); ia.linha(oa + b.es.evW, Ka + 1, pa, Ka + 1, "CLI-SUC-TUBO");
T(ia, ka, qa, Ka + b.es.txtOff, ra, Ha, ma);
Aa.push(Ka);
ua += Ja;
});
var Ba = Math.max(ua - va, b.es.condMin);
ia.ret(pa, va, b.es.condW, Ba, "CLI-EQUIP");
var Ca = pa + b.es.condW / 2, Da = va + Ba / 2;
ia.circ(Ca, Da - 4, b.rFan * 2, "CLI-SIMBOLO");
ia.texto(pa + 2, va + 5, ta.rot + " CONDENSADORA", ma, { peso: 0.16 });
ia.texto(pa + 2, va + Ba - 10, ya && xa.length === 1 ? u(xa[0], 0) + " BTU/h" : (ya ? xa.map(function (Ga) { return u(Ga, 0); }).join(" + ") + " BTU/h" : "não verificado: falta equipamento"), ma, { cor: ya ? undefined : b.vermelho });
var Ea = ta.sis[0], Fa = Ea && Ea.eq ? l(Ea.eq.condensadora) : "";
ia.texto(pa + 2, va + Ba - 5.5, Fa ? "mod. " + Fa : "modelo: não verificado", ma, { cor: Fa ? undefined : b.vermelho });
na = Math.max(ua, va + Ba) + b.es.bandaEntre;
});
return { escala: "SEM ESCALA" };
}
function Y(ha) {
var ia = S(ha), ja = ha.D, ka = ha.geo.area, la = ha.hPeq;
ja.texto(ka.x + ka.w - 4, ka.y + b.titulo / 2, "Retorno do ar: não dimensionado no cálculo (não verificado: falta o dimensionamento do retorno).", la, { al: "D", cor: b.vermelho });
return ia;
}
function Z(ha, ia, ja, ka, la, ma, na) {
ha.ret(ia, ja, ka, la, "CLI-TABELA");
ha.texto(ia + 3, ja + 5, ma, ha.E.T.titulo * 0.8, { peso: 0.16 });
}
function _(ha) {
var ia = ha.D, ja = ha.geo.area, ka = ha.AP, la = ha.hPeq, ma = ia.E.T, na = b.det, oa = ha.S;
ka.tituloVista(ia, ja.x + 4, ja.y + 2, "DETALHES TÍPICOS - SUPORTE DA CONDENSADORA, DRENO COM SIFÃO, PASSAGEM DE TUBO E EVAPORADORA", "ESQUEMÁTICO - SEM ESCALA");
var pa = ja.y + b.titulo + na.gap, qa = (ja.w - 3 * na.gap) / 2, ra = (ja.h - b.titulo - 3 * na.gap) / 2, sa = qa - 8, ta = ja.x + na.gap, ua = ta + qa + na.gap, va = pa, wa = pa + ra + na.gap;
function xa(Na, Oa, Pa) { return { x: Na, y: Oa, w: qa, h: ra }; }
Z(ia, ta, va, qa, ra, "1 - SUPORTE DA CONDENSADORA (MÃO-FRANCESA)", ha);
var ya = ta + 12, za = va + 24;
ia.linha(ya, za, ya, za + na.mao * 2.4, "CLI-TITULO"); ia.linha(ya + na.parede, za, ya + na.parede, za + na.mao * 2.4, "CLI-TITULO");
ia.linha(ya + na.parede, za + 3, ya + na.parede + na.mao, za + 3, "CLI-EQUIP"); ia.linha(ya + na.parede, za + 3 + na.mao, ya + na.parede + na.mao * 0.8, za + 3, "CLI-EQUIP");
ia.ret(ya + na.parede + 1, za - na.caixa[1] + 3, na.caixa[0], na.caixa[1], "CLI-EQUIP"); ia.circ(ya + na.parede + 1 + na.caixa[0] / 2, za - na.caixa[1] / 2 + 3, b.rFan * 1.6, "CLI-SIMBOLO");
ia.texto(ya + na.parede + 4 + na.mao, za + 7, "MÃO-FRANCESA", la, {});
ia.texto(ya - 3, za - na.caixa[1] / 2, "PAREDE", la, { al: "D" });
var Aa = ya + na.caixa[0] + na.mao + 22, Ba = [];
ha.sis.forEach(function (Na) {
var Oa = Na.esc.suporte;
if (!Oa) return;
if (Oa.status === "ok" && m(Oa.cargaPorMaoFrancesa_kg)) Ba.push(Na.cond.rot + ": carga de cálculo por mão-francesa = " + u(Oa.cargaPorMaoFrancesa_kg, 1) + " kg (peso " + u(Oa.peso_kg, 1) + " kg x " + Oa.fator + ", NBR 16655-1 apud ABRAVA - fonte secundária)");
else Ba.push({ t: Na.cond.rot + ": carga de cálculo: não verificado: falta o peso da condensadora no catálogo" + (m(Oa.cargaMinima_kg) ? "; mínimo da norma (não é a verificação): " + u(Oa.cargaMinima_kg, 1) + " kg por mão-francesa" : ""), cor: b.vermelho });
});
if (!Ba.length) Ba.push({ t: "Nenhuma condensadora em fachada neste resultado: suporte não dimensionado. Apoio no piso/cobertura: não verificado (a definir pelo RT).", cor: b.vermelho });
Ba.push("Fixação e chumbador: a conferir no manual do fabricante e no projeto estrutural (não extraído).");
T(ia, ka, ta + 4, va + na.txtY, sa, Ba, la);
Z(ia, ua, va, qa, ra, "2 - DRENO COM SIFÃO", ha);
var Ca = ua + 12, Da = va + 14;
ia.ret(Ca, Da, na.caixa[0], 8, "CLI-EQUIP"); ia.texto(Ca + na.caixa[0] + 3, Da + 5, "EVAPORADORA", la, {});
ia.linha(Ca + 4, Da + 8, Ca + 4, Da + 20, "CLI-DRE-TUBO");
ia.linha(Ca + 4, Da + 20, Ca + 4, Da + 26, "CLI-DRE-TUBO"); ia.linha(Ca + 4, Da + 26, Ca + 12, Da + 26, "CLI-DRE-TUBO"); ia.linha(Ca + 12, Da + 26, Ca + 12, Da + 21, "CLI-DRE-TUBO");
ia.texto(Ca + 15, Da + 26, "SIFÃO (fecho hídrico)", la, {});
ia.linha(Ca + 12, Da + 21, Ca + 12, Da + 18, "CLI-DRE-TUBO"); ia.linha(Ca + 12, Da + 18, Ca + 38, Da + 18 + 3, "CLI-DRE-TUBO"); ia.texto(Ca + 40, Da + 21, "ao destino (inclinação ≥ mínima)", la, {});
var Ea = [], Fa = [];
ha.sis.forEach(function (Na) {
var Oa = Na.esc.dreno; if (!Oa) return;
var Pa = m(Oa.inclinacaoMin_pct) ? "i ≥ " + u(Oa.inclinacaoMin_pct, 1) + "%" : null;
if (Pa && Fa.indexOf(Pa) < 0) Fa.push(Pa);
var Qa = Oa.bomba ? "bomba de dreno" : (Oa.destino ? (Oa.destino.tipo === "externo" ? "destino externo" : Oa.destino.tipo + (Oa.sifao ? ", com sifão" : "")) : "destino");
var Ra = Oa.destino && Oa.destino.tipo === "externo";
Ea.push({ t: Na.rot + ": " + (m(Oa.dn) ? "DN " + Oa.dn : "DN não verificado") + "; " + (Pa || "inclinação mínima não verificada") + "; " + Qa + (Ra ? " - não verificado: ligar a pluvial/esgoto" : ""), cor: (Ra || !Pa || !m(Oa.dn)) ? b.vermelho : undefined });
});
Ea.push("Dreno ligado a esgoto: sempre com sifão (decisão de projeto do cálculo, CONTRATO-CLIMA §7.12). Altura do fecho hídrico: a conferir (sem fonte no cálculo).");
T(ia, ka, ua + 4, va + na.txtY, sa, Ea, la);
Z(ia, ta, wa, qa, ra, "3 - PASSAGEM DE TUBO EM PAREDE / LAJE", ha);
var Ga = ta + 20, Ha = wa + 14;
ia.ret(Ga, Ha, 14, 26, "CLI-TITULO"); ia.linha(Ga - 14, Ha + 11, Ga + 40, Ha + 11, "CLI-LIQ-TUBO"); ia.linha(Ga - 14, Ha + 14, Ga + 40, Ha + 14, "CLI-SUC-TUBO");
ia.ret(Ga - 1, Ha + 8, 16, 9, "CLI-SIMBOLO"); ia.texto(Ga + 20, Ha + 5, "LUVA", la, {}); ia.texto(Ga + 20, Ha + 24, "VEDAÇÃO / SELANTE", la, {});
var Ia = [];
ha.sis.forEach(function (Na) {
var Oa = Na.esc.rede; if (!Oa) return;
var Pa = k(Oa.isolamento);
Ia.push(Na.rot + ": " + C("L", Oa.liquido_mm) + "; " + C("S", Oa.succao_mm) + "; " + (Pa.status === "ok" ? "isolamento " + u(Pa.espessura_mm, 0) + " mm" : "isolamento não verificado"));
});
Ia.push({ t: "Diâmetro da luva e furo: não verificado: falta a dimensão (a conferir no manual do fabricante e com a estrutura). Furo em viga/laje só com autorização do RT.", cor: b.vermelho });
T(ia, ka, ta + 4, wa + na.txtY, sa, Ia, la);
Z(ia, ua, wa, qa, ra, "4 - INSTALAÇÃO DA EVAPORADORA (AFASTAMENTOS)", ha);
var Ja = ua + 16, Ka = wa + 14;
ia.linha(Ja - 8, Ka, Ja + 50, Ka, "CLI-TITULO"); ia.ret(Ja, Ka + 6, 36, 9, "CLI-EQUIP");
ia.linha(Ja + 18, Ka, Ja + 18, Ka + 6, "CLI-COTA"); ia.texto(Ja + 21, Ka + 4, "A (teto)", la, {});
ia.linha(Ja, Ka + 15, Ja, Ka + 22, "CLI-COTA"); ia.texto(Ja - 2, Ka + 22, "B (parede)", la, { al: "D" });
ia.linha(Ja + 36, Ka + 15, Ja + 36, Ka + 22, "CLI-COTA"); ia.texto(Ja + 38, Ka + 22, "C (lateral)", la, {});
var La = [];
var Ma = {};
ha.sis.forEach(function (Na) { j(k(Na.esc.evaporadora).pendencias).forEach(function (Oa) { if (!Ma[Oa]) { Ma[Oa] = 1; La.push({ t: "não verificado: falta " + q(Oa), cor: b.vermelho }); } }); });
La.push({ t: "Cotas A, B e C: a conferir no manual de instalação do fabricante (afastamentos ao teto, à parede lateral e ao piso não extraídos do catálogo). Não executar sem conferir.", cor: b.vermelho });
T(ia, ka, ua + 4, wa + na.txtY, sa, La, la);
return { escala: "SEM ESCALA" };
}
function $(ha) {
var ia = ha.D, ja = ha.geo.area, ka = ha.AP, la = ha.hPeq, ma = ia.E.T, na = b.tb;
ka.tituloVista(ia, ja.x + 4, ja.y + 2, ha.titulo, "TABELA - SEM ESCALA");
var oa = ["AMBIENTE", "ÁREA (m²)", "CARGA ADOTADA (BTU/h)", "BASE DA CARGA", "TIPO", "EQUIPAMENTO", "CAPACIDADE (BTU/h)", "FOLGA (%)", "SITUAÇÃO"];
var pa = ja.w - 8, qa = ja.x + 4, ra = ja.y + b.titulo + 4, sa = na.cols.map(function (Ca) { return Ca * pa; });
var ta = [], ua = 0, va = 0, wa = true;
j(ha.r.ambientes).forEach(function (Ca) {
if (!Ca.climatizar) return;
var Da = k(Ca.carga), Ea = Da.requerida_BTUh, Fa = ha.sis.filter(function (Oa) { return Oa.id === Ca.id; })[0], Ga = Fa ? F(Fa) : null, Ha = Da.status !== "ok";
var Ia = m(Ea) && m(Ga) && Ea > 0 ? (Ga - Ea) / Ea * 100 : null;
var Ja = Da.base === "componentes" ? "componentes" : (Da.base === "regra_fabricante" ? "regra de fabricante" : (Da.base === "maior_das_duas" ? "maior entre componentes e regra" : l(Da.base)));
var Ka = [], La = [], Ma = Fa && Fa.cargaVer && Fa.cargaVer.status !== "ok" ? Fa.cargaVer : null;
if (Ha) Ka.push("carga por componentes não verificada (parcial)");
if (Ma) Ka.push(l(Ma.motivo) || "verificação da carga térmica pendente");
if (!Fa) Ka.push("sem equipamento"); else if (Ga == null) Ka.push("equipamento não verificado");
if (Ia != null && Ia < 0) La.push("capacidade MENOR que a carga");
var Na = La.length ? "NÃO ATENDE: " + La.join("; ") + (Ka.length ? "; não verificado: " + Ka.join("; ") : "") : (Ka.length ? "não verificado: " + Ka.join("; ") : (Fa && Fa.confRT ? "confirmado pelo RT " + Fa.confRT : "atende"));
ta.push({ cel: [l(Ca.nome), u(Ca.area_m2, 1), m(Ea) ? u(Ea, 0) : "não verificado", Ja || "-", Fa ? (y[Fa.tipo] || l(Fa.tipo).toUpperCase()) : "-",
Fa ? (Fa.rot + (Fa.eq ? "  " + l(Fa.eq.fabricante) + " " + l(Fa.eq.evaporadora) + " / " + l(Fa.eq.condensadora) : "")) : "-", Ga != null ? u(Ga, 0) : "não verificado", Ia != null ? u(Ia, 1) : "-",
Na], pend: Ka.length > 0 || La.length > 0 });
if (Ma) wa = false;
if (La.length) wa = false;
if (m(Ea)) ua += Ea; else wa = false;
if (Ga != null) va += Ga; else wa = false;
if (Ha) wa = false;
});
var xa = [qa]; sa.forEach(function (Ca) { xa.push(xa[xa.length - 1] + Ca); });
var ya = oa.map(function (Ca, Da) { return ka.quebrar(Ca, la, sa[Da] - 2 * na.padX).length; }), za = Math.max.apply(null, ya) * la * na.linhaH + 2 * na.padY;
oa.forEach(function (Ca, Da) { ia.ret(xa[Da], ra, sa[Da], za, "CLI-TABELA"); ka.quebrar(Ca, la, sa[Da] - 2 * na.padX).forEach(function (Ea, Fa) { ia.texto(xa[Da] + na.padX, ra + na.padY + la * g().K.base + Fa * la * na.linhaH, Ea, la, { peso: 0.16 }); }); });
ra += za;
function Aa(Ca, Da, Ea) {
var Fa = Ca.map(function (Ha, Ia) { return ka.quebrar(Ha, la, sa[Ia] - 2 * na.padX); }), Ga = Math.max.apply(null, Fa.map(function (Ha) { return Ha.length; }).concat([1])) * la * na.linhaH + 2 * na.padY;
Ca.forEach(function (Ha, Ia) {
ia.ret(xa[Ia], ra, sa[Ia], Ga, "CLI-TABELA");
Fa[Ia].forEach(function (Ja, Ka) { ia.texto(xa[Ia] + na.padX, ra + na.padY + la * g().K.base + Ka * la * na.linhaH, Ja, la, { cor: (Da && (Ia === Ca.length - 1 || /não verificado/.test(Ha))) ? b.vermelho : undefined, peso: Ea ? 0.16 : undefined }); });
});
ra += Ga;
}
if (!ta.length) Aa(["Nenhum ambiente climatizado no resultado.", "-", "-", "-", "-", "-", "-", "-", "-"], true);
ta.forEach(function (Ca) { Aa(Ca.cel, Ca.pend); });
Aa(["TOTAL", "-", wa ? u(ua, 0) : "não verificado (parcial)", "-", "-", "-", wa ? u(va, 0) : "não verificado (parcial)", "-", wa ? "-" : "não verificado: há ambiente sem carga ou sem equipamento"], !wa, true);
ra += 4;
var Ba = ["Folga = (capacidade do equipamento - carga adotada) / carga adotada. A carga adotada é a do dimensionamento (base indicada); capacidade e modelo são os do catálogo escolhido.",
"Onde a carga por componentes está parcial (falta coeficiente de norma), a capacidade foi dimensionada pela regra de fabricante e a situação sai NÃO VERIFICADO: não executar como definitivo."];
T(ia, ka, qa, ra, pa, Ba, la);
return { escala: "SEM ESCALA" };
}
function aa(ha, ia) {
var ja = [["linhaLIQ", "Linha de líquido (L) - Ø em polegada"], ["linhaSUC", "Linha de sucção (S) - isolada"], ["linhaDRE", "Dreno de condensado - i ≥ inclinação mínima do cálculo"],
["evap", "Evaporadora (EV-n) - seta = sentido do jato"], ["cond", "Condensadora (CD-n)"], ["pf", "Ponto de força (PF)"]];
if (ia) ja.push(["duto", "Duto de insuflamento - dimensão e vazão"], ["terminal", "Grelha / difusor"]);
ja.push(["pend", "Vermelho = não verificado (falta dado do cálculo)"]);
return ja;
}
function ba(ha, ia, ja, ka) {
if (ia === "linhaLIQ") ha.linha(ja - 2.5, ka, ja + 2.5, ka, "CLI-LIQ-TUBO");
else if (ia === "linhaSUC") ha.linha(ja - 2.5, ka, ja + 2.5, ka, "CLI-SUC-TUBO");
else if (ia === "linhaDRE") ha.linha(ja - 2.5, ka, ja + 2.5, ka, "CLI-DRE-TUBO");
else if (ia === "evap") { ha.ret(ja - 2.5, ka - 1, 5, 2, "CLI-EQUIP"); ha.cheio([[ja, ka + 2.6], [ja - 0.7, ka + 1.2], [ja + 0.7, ka + 1.2]], "#000"); }
else if (ia === "cond") { ha.ret(ja - 1.8, ka - 1.8, 3.6, 3.6, "CLI-EQUIP"); ha.circ(ja, ka, 1.2, "CLI-SIMBOLO"); }
else if (ia === "pf") { ha.circ(ja, ka, b.rPf, "CLI-SIMBOLO"); ha.ponto(ja, ka, b.rPf / 2, "#000"); }
else if (ia === "duto") { ha.linha(ja - 2.5, ka - 0.7, ja + 2.5, ka - 0.7, "CLI-INS-DUTO"); ha.linha(ja - 2.5, ka + 0.7, ja + 2.5, ka + 0.7, "CLI-INS-DUTO"); }
else if (ia === "terminal") { ha.ret(ja - 1.2, ka - 1.2, 2.4, 2.4, "CLI-SIMBOLO"); ha.linha(ja - 1.2, ka - 1.2, ja + 1.2, ka + 1.2, "CLI-SIMBOLO"); ha.linha(ja - 1.2, ka + 1.2, ja + 1.2, ka - 1.2, "CLI-SIMBOLO"); }
else if (ia === "pend") ha.linha(ja - 2.5, ka, ja + 2.5, ka, "CLI-PEND");
}
function ca(ha) {
var ia = ha.r, ja = [];
ja.push({ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Capacidades em BTU/h; diâmetros dos tubos frigorígenos em polegadas (mm entre parênteses); comprimentos em m; alturas em m do piso acabado.",
"L = linha de líquido; S = linha de sucção. Diâmetros, comprimentos e desníveis são os do dimensionamento e do manual do fabricante escolhido: conferir antes de executar.",
"Dreno com inclinação mínima indicada (i ≥); nunca executar com inclinação menor. Dreno ligado a esgoto sempre com sifão.",
"Afastamentos mínimos da evaporadora e da condensadora: conferir no manual do fabricante onde estiver \"a conferir\".",
"Conferir compatibilização com arquitetura, estrutura e elétrica antes de furar ou cortar elemento estrutural; furos em viga/laje só com autorização do RT.",
"Texto em vermelho = não verificado: o cálculo não fechou o dado. Não executar o que está em vermelho antes de resolver a pendência."
] });
var ka = {}, la = [];
j(ia && ia.normas).forEach(function (pa) {
var qa = x(pa.titulo || pa.norma || pa.chave, b.maxNorma) + (pa.tipo ? " - fonte " + (pa.tipo === "secundaria" ? "SECUNDÁRIA" : pa.tipo) : "");
if (!ka[qa]) { ka[qa] = 1; la.push(qa); }
});
ja.push({ titulo: "NORMAS E FONTES DO CÁLCULO", itens: la.length ? la : [{ t: "Nenhuma tabela de norma carregada no cálculo.", cor: b.vermelho }] });
var ma = [];
if (ia && ia.fixture) ma.push({ t: "TABELAS DE TESTE - NÃO É NORMA. PRANCHA NÃO PODE SER EMITIDA.", cor: b.vermelho });
var na = {};
j(ia && ia.pendencias).forEach(function (pa) { var qa = l(pa.chave); if (na[qa]) return; na[qa] = 1; ma.push({ t: "não verificado: falta " + q(qa), cor: b.vermelho }); });
ha.locais.forEach(function (pa) { ma.push({ t: pa, cor: b.vermelho }); });
j(ia && ia.verificacoes).forEach(function (pa) { if (pa && pa.status === "pendente" && pa.motivo) ma.push({ t: "não verificado: " + l(pa.nome) + " - " + q(pa.motivo), cor: b.vermelho }); });
j(ia && ia.avisos).filter(function (pa) { return pa.gravidade === "erro"; }).forEach(function (pa) { ma.push({ t: "Erro de cálculo: " + x(q(pa.texto), b.maxNorma), cor: b.vermelho }); });
var oa = ma.length;
if (oa > b.maxPend) { ma = ma.slice(0, b.maxPend); ma.push({ t: "+" + (oa - b.maxPend) + " pendência(s) não listadas - ver o memorial, seção de pendências.", cor: b.vermelho }); }
if (ma.length) ja.push({ titulo: "PENDÊNCIAS", itens: ma, cor: b.vermelho });
return ja;
}
function da(ha, ia, ja, ka) {
var la = ia.coluna, ma = ia.carimbo, na = ha.E.T, oa = la.x + 4, pa = la.w - 7, qa = la.y + 4, ra = ma.y - 3, sa = f(), ta = g().K.base;
ha.linha(la.x, la.y, la.x, ma.y, "CLI-MOLDURA");
var ua = na.quadro * b.tituloQuadro;
function va(Ba) {
var Ca = ua * b.tituloEntre + 1.5;
ka.forEach(function (Da) { Ca += Math.max(b.legLinha, sa.quebrar(Da[1], Ba, pa - b.legTexto).length * Ba * b.notaLinha + b.notaEntre); });
Ca += b.blocoEntre;
ja.forEach(function (Da) {
Ca += ua * b.tituloEntre + 1.5;
Da.itens.forEach(function (Ea, Fa) { var Ga = Ea && typeof Ea === "object" ? Ea.t : Ea, Ha = Da.numerar ? (Fa + 1) + "- " : "- "; Ca += sa.quebrar(Ga, Ba, pa - w(Ha, Ba)).length * Ba * b.notaLinha + b.notaEntre; });
Ca += b.blocoEntre;
});
return Ca;
}
var wa = [na.nota, na.nota * 0.92, na.nota * 0.84, na.minimo], xa = na.minimo, ya = false;
for (var za = 0; za < wa.length; za++) { if (wa[za] >= na.minimo - 1e-9 && va(wa[za]) <= ra - qa) { xa = wa[za]; ya = true; break; } }
var Aa = qa;
ha.texto(oa, Aa + ua * ta, "LEGENDA", ua, { peso: 0.26 }); Aa += ua * b.tituloEntre + 1.5;
ka.forEach(function (Ba) {
var Ca = sa.quebrar(Ba[1], xa, pa - b.legTexto), Da = Math.max(b.legLinha, Ca.length * xa * b.notaLinha + b.notaEntre);
ba(ha, Ba[0], oa + b.legSimbolo, Aa + Da / 2);
Ca.forEach(function (Ea, Fa) { ha.texto(oa + b.legTexto, Aa + xa * ta + Fa * xa * b.notaLinha + (Da - Ca.length * xa * b.notaLinha) / 2, Ea, xa, { cor: Ba[0] === "pend" ? b.vermelho : undefined }); });
Aa += Da;
});
Aa += b.blocoEntre;
ja.forEach(function (Ba) {
ha.texto(oa, Aa + ua * ta, Ba.titulo, ua, { peso: 0.26, cor: Ba.cor });
Aa += ua * b.tituloEntre + 1.5;
Ba.itens.forEach(function (Ca, Da) {
var Ea = Ca && typeof Ca === "object" ? Ca : { t: l(Ca) }, Fa = Ba.numerar ? (Da + 1) + "- " : "- ", Ga = w(Fa, xa);
ha.texto(oa, Aa + xa * ta, Fa, xa, { cor: Ea.cor || Ba.cor });
sa.quebrar(Ea.t, xa, pa - Ga).forEach(function (Ha) { if (Aa + xa < ra + 0.5) ha.texto(oa + Ga, Aa + xa * ta, Ha, xa, { cor: Ea.cor || Ba.cor }); Aa += xa * b.notaLinha; });
Aa += b.notaEntre;
});
Aa += b.blocoEntre;
});
return ya;
}
function ea(ha, ia, ja) {
ja = ja || {};
var ka = [], la = e(), ma = f(), na = g(), oa = h();
if (!la || !la.carimboRA || !ma || !na) return { ok: false, folhas: [], avisos: ["Motores de prancha (prancha.js, acopranchas.js, hidisometrico.js) não carregados."] };
if (!ha || !Array.isArray(ha.ambientes)) return { ok: false, folhas: [], avisos: ["Resultado do cálculo de climatização vazio: não há pranchas para gerar."] };
var pa = j(ja.ambientes);
if (!pa.length && ia && ia.estado && oa) pa = j(oa.lerModelo(ia.estado, ia.avaliarFam, { anguloNorte: n(ja.anguloNorte, 0) }));
if (!pa.length) return { ok: false, folhas: [], avisos: ["Sem modelo nem ambientes: não há geometria para a planta de climatização."] };
var qa = E(ha, pa);
if (!qa.sis.length) return { ok: false, folhas: [], avisos: ["Nenhuma evaporadora no resultado do cálculo: nada a desenhar."] };
var ra = D(), sa = la.FORMATOS && la.FORMATOS[ja.formato] ? ja.formato : "A1", ta = la.geometria(sa, "paisagem", "RA");
var ua = l(ja.codigo).trim() || "EST-CLI", va = (l(ja.revisao).trim() || "R00").toUpperCase(), wa = l(ja.data).trim() || v();
var xa = O(pa, ja), ya = qa.sis.some(function (Ta) { return Ta.esc.duto; });
var za = I(qa), Aa = na.K.hPeq, Ba = [];
xa.forEach(function (Ta) {
var Ua = qa.sis.filter(function (Va) { return Va.amb && l(Va.amb.pavimento || "PISO") === Ta.id; });
if (Ua.length) Ba.push({ id: "planta-" + Ba.length, titulo: "PLANTA DE CLIMATIZAÇÃO - " + Ta.nome.toUpperCase(), tipo: "planta", pv: Ta, sis: Ua });
});
var Ca = qa.sis.filter(function (Ta) { return !Ta.amb; });
if (Ca.length) ka.push("Evaporadora(s) sem ambiente na geometria (" + Ca.map(function (Ta) { return Ta.rot; }).join(", ") + "): fora da planta; ver esquema e quadro.");
var Da = ta.area, Ea = Da.w - 12 - b.es.condW - b.es.evW - 2 * b.es.colTexto, Fa = Da.h - b.titulo - 10, Ga = [], Ha = [], Ia = 0;
qa.conds.forEach(function (Ta) {
var Ua = W(ma, { hPeq: Aa }, Ta, Ea);
if (Ha.length && Ia + Ua > Fa) { Ga.push(Ha); Ha = []; Ia = 0; }
Ha.push(Ta); Ia += Ua;
});
if (Ha.length) Ga.push(Ha);
Ga.forEach(function (Ta, Ua) { Ba.push({ id: "esquema-" + (Ua + 1), titulo: "ESQUEMA FRIGORÍGENO" + (Ga.length > 1 ? " (" + (Ua + 1) + "/" + Ga.length + ")" : ""), tipo: "esquema", grupo: Ta, sis: qa.sis }); });
if (ya) xa.forEach(function (Ta) {
var Ua = qa.sis.filter(function (Va) { return Va.esc.duto && Va.amb && l(Va.amb.pavimento || "PISO") === Ta.id; });
if (Ua.length) Ba.push({ id: "dutos-" + Ba.length, titulo: "DUTOS DE AR - INSUFLAMENTO - " + Ta.nome.toUpperCase(), tipo: "dutos", pv: Ta, sis: Ua });
});
else ka.push("Sem dutos no resultado do cálculo: folha de dutos não emitida.");
Ba.push({ id: "detalhes", titulo: "DETALHES TÍPICOS", tipo: "detalhes", sis: qa.sis });
Ba.push({ id: "quadro", titulo: "QUADRO DE CARGAS E EQUIPAMENTOS POR AMBIENTE", tipo: "quadro", sis: qa.sis });
var Ja = [];
Ba.forEach(function (Ta, Ua) {
var Va = new ma.Desenho(ra, []), Wa = { D: Va, geo: ta, r: ha, conds: qa.conds, S: qa, sis: Ta.sis, pv: Ta.pv, grupo: Ta.grupo, avisos: ka, n: Ua + 1, AP: ma, titulo: Ta.titulo, hPeq: Aa }, Xa = {};
try {
if (Ta.tipo === "planta") Xa = S(Wa);
else if (Ta.tipo === "dutos") Xa = Y(Wa);
else if (Ta.tipo === "esquema") Xa = X(Wa);
else if (Ta.tipo === "detalhes") Xa = _(Wa);
else Xa = $(Wa);
} catch (Ya) { ka.push("Folha " + t(Ua + 1) + " (" + Ta.titulo + "): " + (Ya && Ya.message ? Ya.message : String(Ya))); Va.texto(ta.area.x + b.erroX, ta.area.y + b.erroY, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", ra.T.titulo, { cor: b.vermelho }); }
Ja.push({ def: Ta, D: Va, escala: (Xa && Xa.escala) || "INDICADA", rotulo: t(Ua + 1) });
});
var Ka = ja.empresa, La = Ka && typeof Ka === "object" ? Ka : null, Ma = va.replace(/^R/i, "") || "00";
var Na = la.normalizar({ id: "climpranchas", nome: "Projeto de climatização", formato: sa, orientacao: "paisagem", origem: "clim",
carimbo: { modelo: "RA", empresa: La ? "" : l(Ka), responsavel: l(ja.responsavel), registro: l(ja.registro), titulo: l(ja.tituloProfissional),
obra: l(ja.obra), proprietario: l(ja.proprietario), contratante: l(ja.contratante), local: l(ja.local),
codigo: ua, data: wa, revisoes: [[Ma, l(ja.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", wa]] },
folhas: Ja.map(function (Ta, Ua) { return { id: Ta.def.id, n: Ua + 1, conteudo: Ta.def.titulo, escala: Ta.escala, numero: ua + " " + va }; }) });
var Oa = ca({ r: ha, locais: za }), Pa = Ja.length, Qa = { folhas: [], sobreposicoes: 0 };
var Ra = aa(qa, ya);
var Sa = Ja.map(function (Ta, Ua) {
var Va = Ta.D, Wa = Na.folhas[Ua], Xa = ta.papel.w, Ya = ta.papel.h, Za = ta.moldura, _a = new ma.Desenho(ra, null);
_a.ret(Za.x, Za.y, Za.w, Za.h, "CLI-MOLDURA");
if (!da(_a, ta, Oa, Ra) && Ua === 0) ka.push("Legenda e notas não cabem na coluna com a letra mínima do padrão: conferir.");
ma.carimbo(_a, Na, Wa, ta, La, ja.logo || null, Ta.rotulo + "/" + t(Pa));
var $a = ua + "-" + Ta.rotulo;
var ab = '<svg xmlns="http://www.w3.org/2000/svg" width="' + r(Xa) + 'mm" height="' + r(Ya) + 'mm" viewBox="0 0 ' + r(Xa) + " " + r(Ya) + '" font-family="' + A + '" data-folha="' + s(Ta.def.id) + '" data-numero="' + s($a) + '">' +
"<title>" + s($a + " - " + Ta.def.titulo + " - " + va) + "</title>" +
'<rect x="0" y="0" width="' + r(Xa) + '" height="' + r(Ya) + '" fill="#fff"/>' + '<g data-corpo="1">' + Va.svg() + "</g>" + _a.svg() + "</svg>";
var bb = Va.caixas || [], cb = ma.sobreposicoes(bb);
Qa.folhas.push({ numero: $a, textos: bb.length, sobreposicoes: cb.length, pares: cb.slice(0, b.parEx) });
Qa.sobreposicoes += cb.length;
if (cb.length) ka.push("Folha " + $a + ": " + cb.length + " par(es) de textos sobrepostos (ex.: " + cb.slice(0, b.parAviso).map(function (db) { return db[0] + " x " + db[1]; }).join("; ") + ").");
return { id: Ta.def.id, rotulo: Ta.rotulo, numero: $a, titulo: Ta.def.titulo, formato: sa, escala: Ta.escala, svg: ab, caixasTexto: bb };
});
Sa.forEach(function (Ta) { if (/NaN|undefined/.test(Ta.svg)) ka.push("Folha " + Ta.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: Sa, avisos: ka, verificacao: Qa, fixture: !!ha.fixture, sistemas: qa.sis.map(function (Ta) { return { rot: Ta.rot, ambiente: Ta.id }; }) };
}
function fa(ha, ia) {
if (!ha || !ha.ok) return null;
if (ia === "svg") return ha.folhas.map(function (ka) { return { nome: ka.numero + " " + ka.titulo + ".svg", svg: ka.svg }; });
if (ia === "pdf") { var ja = i(); return ja ? ja.pdf(ha.folhas.map(function (ka) { return ka.svg; }), { titulo: "Projeto de climatização" }) : null; }
return null;
}
var ga = { VERSAO: 1, K2: b, gerar: ea, exportar: fa, estilo: D, pol: B, humano: q };
a.ClimPranchas = ga;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
