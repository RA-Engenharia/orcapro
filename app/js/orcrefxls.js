/*RA:020bf890003b08271da9b0215f81b7b8:36fef7e57eb787dbdd5c8e9bfdad0be1*/
(function (a) {
"use strict";
var b = "FF0F2740", c = "FF1858A8", d = "FFFFFFFF", e = "FFF1F5F9", f = "FFE2E8F0", g = "FFC00000";
var h = "#,##0.00", i = "R$ #,##0.00", j = '0.00"%"', k = "#,##0.00000";
function l(s) { return String(s == null ? "" : s); }
function m() { var s = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: s, left: s, bottom: s, right: s }; }
function n(s) { return l(s).replace(/[:\\\/?*\[\]]/g, "-").slice(0, 31); }
function o(s) { var t = ""; while (s > 0) { var u = (s - 1) % 26; t = String.fromCharCode(65 + u) + t; s = Math.floor((s - 1) / 26); } return t; }
function p(s, t, u) {
var v = a.Arred || (typeof require === "function" ? require("./arredondamento.js") : null);
var w = t.modo;
function x(Pa, Qa) {
if (w === "nenhum") return Pa;
var Ra = w === "truncar2" || (Qa && w === "arred2truncpu");
return (Ra ? "TRUNC(" : "ROUND(") + Pa + ",2)";
}
var y = function (Pa) { return x(Pa, false); }, z = function (Pa) { return x(Pa, true); };
var A = function (Pa) { return v ? v.valor(Pa, w) : Pa; };
var B = new s.Workbook();
B.creator = l(t.emp && t.emp.nome) || "OrçaPRO"; B.created = new Date();
B.calcProperties = { fullCalcOnLoad: true };
var C = B.addWorksheet("Resumo", { properties: { tabColor: { argb: "FF16A34A" } } });
var D = B.addWorksheet("Sintética", { properties: { tabColor: { argb: c } } });
var E = B.addWorksheet("Analítica", { properties: { tabColor: { argb: b } } });
var F = B.addWorksheet("BDI", { properties: { tabColor: { argb: "FFF59E0B" } } });
var G = B.addWorksheet("Encargos", { properties: { tabColor: { argb: "FFF59E0B" } } });
var H = B.addWorksheet("Curva ABC Serviços", { properties: { tabColor: { argb: "FF8B5CF6" } } });
var I = B.addWorksheet("Curva ABC Insumos", { properties: { tabColor: { argb: "FF8B5CF6" } } });
var J = B.addWorksheet("Cronograma", { properties: { tabColor: { argb: "FF0EA5E9" } } });
var K = B.addWorksheet("Memória de Cálculo", { properties: { tabColor: { argb: "FF64748B" } } });
var L = B.addWorksheet("Mapa de Cotação", { properties: { tabColor: { argb: "FF64748B" } } });
var M = t.caixa ? B.addWorksheet("CAIXA - Repasse", { properties: { tabColor: { argb: "FF2563EB" } } }) : null;
var N = B.addWorksheet("Declarações", { properties: { tabColor: { argb: "FF16A34A" } } });
var O = (!t.pronto || t.pend.conferir.length) ? B.addWorksheet("Pendências", { properties: { tabColor: { argb: g } } }) : null;
function P(Pa, Qa, Ra) {
Pa.mergeCells(1, 1, 1, Ra); var Sa = Pa.getCell(1, 1); Sa.value = Qa; Sa.font = { bold: true, size: 13, color: { argb: b } };
Pa.mergeCells(2, 1, 2, Ra); var Ta = Pa.getCell(2, 1);
Ta.value = "Órgão: " + (t.cab.orgao || "[PREENCHER: órgão]") + "  ·  Obra: " + (t.cab.obra || "[PREENCHER: obra]") + "  ·  " + (t.cab.local || "[PREENCHER: local]") + (t.cab.uf ? "/" + t.cab.uf : "");
Ta.font = { size: 9, color: { argb: "FF475569" } };
Pa.mergeCells(3, 1, 3, Ra); var Ua = Pa.getCell(3, 1);
Ua.value = "Bases: " + (t.cab.dataBase || "não informadas") + "  ·  Regime: " + t.cab.regime + "  ·  BDI: " + t.bdiPct + "%  ·  " + t.cab.incidencia + "  ·  " + t.cab.arredondamento;
Ua.font = { size: 9, color: { argb: "FF475569" } };
if (!t.pronto) { Pa.mergeCells(4, 1, 4, Ra); var Va = Pa.getCell(4, 1); Va.value = "COM PENDÊNCIAS — NÃO PUBLICAR (ver a aba Pendências)"; Va.font = { bold: true, color: { argb: g } }; }
}
function Q(Pa, Qa, Ra) {
Ra.forEach(function (Sa, Ta) {
var Ua = Pa.getCell(Qa, Ta + 1); Ua.value = Sa; Ua.font = { bold: true, color: { argb: d }, size: 10 };
Ua.fill = { type: "pattern", pattern: "solid", fgColor: { argb: b } }; Ua.alignment = { horizontal: "center", vertical: "middle", wrapText: true }; Ua.border = m();
});
Pa.getRow(Qa).height = 28;
}
function R(Pa, Qa) { Qa.forEach(function (Ra, Sa) { Pa.getColumn(Sa + 1).width = Ra; }); }
function S(Pa, Qa, Ra) { for (var Sa = 1; Sa <= Ra; Sa++) Pa.getCell(Qa, Sa).border = m(); }
function T(Pa, Qa, Ra, Sa, Ta) {
Pa.mergeCells(Qa, 1, Qa, Ra); var Ua = Pa.getCell(Qa, 1); Ua.value = Sa; Ua.font = { bold: true, color: { argb: d } };
Ua.fill = { type: "pattern", pattern: "solid", fgColor: { argb: Ta || c } }; Ua.border = m();
}
R(C, [38, 70]);
P(C, "Orçamento de referência — Resumo", 2);
var U = [
["Órgão contratante", t.cab.orgao || "[PREENCHER: órgão]"], ["Obra", t.cab.obra || "[PREENCHER: obra]"], ["Objeto", t.cab.objeto || "[PREENCHER: objeto]"],
["Local / UF", (t.cab.local || "[PREENCHER: local]") + (t.cab.uf ? " / " + t.cab.uf : "")], ["Processo", t.cab.processo || "—"], ["Orçamento nº", t.cab.numero],
["Bases e competências", t.cab.dataBase || "não informadas"], ["Regime dos encargos", t.cab.regime],
["Critério de arredondamento", t.cab.arredondamento], ["Incidência do BDI", t.cab.incidencia]
];
var V = 6; U.forEach(function (Pa, Qa) { C.getCell(V + Qa, 1).value = Pa[0]; C.getCell(V + Qa, 1).font = { bold: true }; C.getCell(V + Qa, 2).value = Pa[1]; S(C, V + Qa, 2); });
var W = V + U.length;
C.getCell(W, 1).value = "BDI aplicado (%)"; C.getCell(W, 1).font = { bold: true };
C.getCell(W, 2).value = t.bdiPct; C.getCell(W, 2).numFmt = j; C.getCell(W, 2).alignment = { horizontal: "left" }; S(C, W, 2);
B.definedNames.add("Resumo!$B$" + W, "p_BDI");
var X = W + 1, Y = W + 2, Z = W + 3, _ = W + 4;
["Custo direto", "BDI (R$)", "TOTAL GERAL", "Total no OrçaPRO (conferência)", "Diferença (deve ser zero)"].forEach(function (Pa, Qa) { C.getCell(X + Qa, 1).value = Pa; C.getCell(X + Qa, 1).font = { bold: true }; S(C, X + Qa, 2); });
var $ = _ + 1;
var aa = V + U.length + 6;
var ba = t.bdiNoPU && t.bdiPctDif > 0;
if (ba) {
C.getCell(aa, 1).value = "BDI diferenciado — fornecimento (%)"; C.getCell(aa, 1).font = { bold: true };
C.getCell(aa, 2).value = t.bdiPctDif; C.getCell(aa, 2).numFmt = j; C.getCell(aa, 2).alignment = { horizontal: "left" }; S(C, aa, 2);
B.definedNames.add("Resumo!$B$" + aa, "p_BDIDIF");
aa++;
}
[["Responsável técnico", t.rt.nome || "[PREENCHER: nome]"], ["Registro", t.rt.registro || "[PREENCHER: registro CREA/CAU]"], [t.art.tipo + " do orçamento", t.art.numero || "[PREENCHER: número da ART/RRT]"]].forEach(function (Pa, Qa) {
C.getCell(aa + 1 + Qa, 1).value = Pa[0]; C.getCell(aa + 1 + Qa, 1).font = { bold: true }; C.getCell(aa + 1 + Qa, 2).value = Pa[1]; S(C, aa + 1 + Qa, 2);
});
R(D, [9, 14, 13, 52, 7, 12, 14, 8, 15, 17, 9, 13, 15]);
D.getColumn(12).hidden = true; D.getColumn(13).hidden = true;
P(D, "Planilha orçamentária sintética", 11);
var ca = 6;
Q(D, ca, ["ITEM", "CÓDIGO", "FONTE", "DESCRIÇÃO", "UN.", "QUANT.", "CUSTO UNIT. S/ BDI", "BDI %", "PREÇO UNIT. C/ BDI", t.bdiNoPU ? "TOTAL" : "TOTAL (CUSTO)", "PESO %", "Custo base (precisão cheia)", "Custo total s/ BDI"]);
D.views = [{ state: "frozen", ySplit: ca }];
var da = ca + 1, ea = [], fa = {}, ga = {}, ha = da;
var ia = null;
var ja = [];
t.etapas.forEach(function (Pa) {
T(D, da, 11, Pa.numero + "  " + Pa.nome + (Pa.opcional ? "  (opcional)" : ""), c); da++;
var Qa = da;
Pa.itens.forEach(function (Ta, Ua) {
D.getCell(da, 1).value = Ta.numero; D.getCell(da, 2).value = Ta.codigo; D.getCell(da, 3).value = Ta.fonte; D.getCell(da, 4).value = Ta.descricao; D.getCell(da, 5).value = Ta.unidade;
D.getCell(da, 6).value = Ta.quantidade; D.getCell(da, 6).numFmt = h;
D.getCell(da, 12).value = Ta.custoBase; D.getCell(da, 12).numFmt = "#,##0.0000";
D.getCell(da, 7).value = { formula: z("L" + da), result: Ta.cu }; D.getCell(da, 7).numFmt = i;
if (t.bdiNoPU) D.getCell(da, 8).value = { formula: (ba && Ta.bdiDiferenciado) ? "p_BDIDIF" : "p_BDI", result: Ta.bdiPct }; else D.getCell(da, 8).value = "—";
D.getCell(da, 8).numFmt = j;
D.getCell(da, 9).value = { formula: t.bdiNoPU ? z("L" + da + "*(1+H" + da + "/100)") : z("L" + da), result: Ta.pu }; D.getCell(da, 9).numFmt = i;
D.getCell(da, 10).value = { formula: y("F" + da + "*I" + da), result: t.bdiNoPU ? Ta.pt : A(Ta.quantidade * Ta.pu) }; D.getCell(da, 10).numFmt = i;
D.getCell(da, 13).value = { formula: y("F" + da + "*G" + da), result: Ta.ct }; D.getCell(da, 13).numFmt = i;
S(D, da, 11);
[6, 7, 9].forEach(function (Wa) { D.getCell(da, Wa).protection = { locked: false }; });
if (Ua % 2) for (var Va = 1; Va <= 11; Va++) D.getCell(da, Va).fill = { type: "pattern", pattern: "solid", fgColor: { argb: e } };
fa[Ta.numero] = da; ja.push({ row: da, valor: t.bdiNoPU ? Ta.pt : Ta.ct });
da++;
});
var Ra = da - 1;
D.mergeCells(da, 1, da, 9);
D.getCell(da, 1).value = "Subtotal da etapa " + Pa.numero; D.getCell(da, 1).alignment = { horizontal: "right" }; D.getCell(da, 1).font = { bold: true };
D.getCell(da, 10).value = { formula: "SUM(J" + Qa + ":J" + Ra + ")", result: Pa.total }; D.getCell(da, 10).numFmt = i; D.getCell(da, 10).font = { bold: true };
for (var Sa = 1; Sa <= 11; Sa++) D.getCell(da, Sa).fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } };
S(D, da, 11);
ea.push(da); ga[Pa.numero] = da; ja.push({ row: da, valor: Pa.total });
da++;
});
var ka = null, la = null;
if (!t.bdiNoPU) {
D.mergeCells(da, 1, da, 9); D.getCell(da, 1).value = "Custo direto"; D.getCell(da, 1).alignment = { horizontal: "right" };
D.getCell(da, 10).value = { formula: ea.map(function (Pa) { return "J" + Pa; }).join("+"), result: t.tot.custoDireto }; D.getCell(da, 10).numFmt = i; S(D, da, 11); ka = da; da++;
D.mergeCells(da, 1, da, 9); D.getCell(da, 1).value = "BDI sobre o preço final"; D.getCell(da, 1).alignment = { horizontal: "right" };
D.getCell(da, 10).value = { formula: y("J" + ka + "*(1+p_BDI/100)") + "-J" + ka, result: t.tot.bdi }; D.getCell(da, 10).numFmt = i; S(D, da, 11); la = da; da++;
}
var ma = da;
D.mergeCells(da, 1, da, 9); D.getCell(da, 1).value = "TOTAL GERAL"; D.getCell(da, 1).alignment = { horizontal: "right" }; D.getCell(da, 1).font = { bold: true };
D.getCell(da, 10).value = { formula: t.bdiNoPU ? ea.map(function (Pa) { return "J" + Pa; }).join("+") : "J" + ka + "+J" + la, result: t.tot.precoVenda };
D.getCell(da, 10).numFmt = i; D.getCell(da, 10).font = { bold: true };
for (var na = 1; na <= 11; na++) D.getCell(da, na).fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } };
S(D, da, 11);
var oa = t.bdiNoPU ? "J" + ma : "J" + ka;
ja.forEach(function (Pa) {
D.getCell(Pa.row, 11).value = { formula: "IFERROR(J" + Pa.row + "/" + "$" + oa.charAt(0) + "$" + oa.slice(1) + ",0)*100", result: (t.bdiNoPU ? t.tot.precoVenda : t.tot.custoDireto) > 0 ? Pa.valor / (t.bdiNoPU ? t.tot.precoVenda : t.tot.custoDireto) * 100 : 0 };
D.getCell(Pa.row, 11).numFmt = h;
});
D.getCell(ma, 11).value = 100; D.getCell(ma, 11).numFmt = h;
var pa = ma + 2;
D.mergeCells(pa, 1, pa, 11);
D.getCell(pa, 1).value = "Quantidade (F), custo unitário (L, oculta) e BDI (Resumo) são editáveis; o resto recalcula com o critério: " + t.cab.arredondamento + ". Peso % sobre " + (t.bdiNoPU ? "o total geral" : "o custo direto") + ".";
D.getCell(pa, 1).font = { italic: true, size: 9, color: { argb: "FF64748B" } };
C.getCell(X, 2).value = t.bdiNoPU ? { formula: "SUM(Sintética!M" + ha + ":M" + (ma - 1) + ")", result: t.tot.custoDireto } : { formula: "Sintética!J" + ka, result: t.tot.custoDireto };
C.getCell(Y, 2).value = { formula: "B" + Z + "-B" + X, result: t.tot.bdi };
C.getCell(Z, 2).value = { formula: "Sintética!J" + ma, result: t.tot.precoVenda };
C.getCell(_, 2).value = t.tot.precoVenda;
C.getCell($, 1).value = "Diferença (deve ser zero)"; C.getCell($, 1).font = { bold: true }; S(C, $, 2);
C.getCell($, 2).value = { formula: "ROUND(B" + Z + "-B" + _ + ",2)", result: 0 };
[X, Y, Z, _, $].forEach(function (Pa) { C.getCell(Pa, 2).numFmt = i; C.getCell(Pa, 2).alignment = { horizontal: "left" }; });
C.getCell(Z, 2).font = { bold: true };
C.getCell(_, 1).value = "Total no OrçaPRO na emissão (conferência)";
var qa = aa;
C.getCell(qa, 1).value = "Responsabilidade técnica"; C.getCell(qa, 1).font = { bold: true, color: { argb: b } };
R(E, [9, 14, 11, 56, 7, 12, 14, 16, 14]);
P(E, "Planilha orçamentária analítica (composições)", 9);
var ra = 6;
t.itens.forEach(function (Pa) {
var Qa = fa[Pa.numero];
E.mergeCells(ra, 1, ra, 9); var Ra = E.getCell(ra, 1);
Ra.value = Pa.numero + "   " + Pa.codigo + "   [" + Pa.fonte + "]   " + Pa.descricao + "   (" + Pa.unidade + ")";
Ra.font = { bold: true, color: { argb: d } }; Ra.fill = { type: "pattern", pattern: "solid", fgColor: { argb: c } }; ra++;
if (Pa.composicao) {
Q(E, ra, ["TIPO", "CÓDIGO", "UN.", "DESCRIÇÃO", "", "COEFICIENTE", "PREÇO UNIT.", "CUSTO", ""]); ra++;
var Sa = ra;
Pa.composicao.insumos.forEach(function (Ta) {
E.getCell(ra, 1).value = Ta.cat; E.getCell(ra, 2).value = Ta.codigo; E.getCell(ra, 3).value = Ta.unidade; E.getCell(ra, 4).value = Ta.descricao;
E.getCell(ra, 6).value = Ta.coef; E.getCell(ra, 6).numFmt = k; E.getCell(ra, 7).value = Ta.cu; E.getCell(ra, 7).numFmt = "#,##0.0000";
E.getCell(ra, 8).value = { formula: "F" + ra + "*G" + ra, result: Ta.ct }; E.getCell(ra, 8).numFmt = "#,##0.0000"; S(E, ra, 8); ra++;
});
E.getCell(ra, 4).value = "Custo unitário da composição (" + Pa.composicao.origem + ")"; E.getCell(ra, 4).font = { bold: true };
E.getCell(ra, 8).value = { formula: "SUM(H" + Sa + ":H" + (ra - 1) + ")", result: Pa.composicao.soma }; E.getCell(ra, 8).numFmt = "#,##0.0000"; E.getCell(ra, 8).font = { bold: true };
E.getCell(ra, 9).value = { formula: 'IF(ABS(H' + ra + '-Sintética!G' + Qa + ')<=MAX(0.02,Sintética!G' + Qa + '*0.01),"confere","CONFERIR")', result: Pa.composicao.confere ? "confere" : "CONFERIR" };
ra++;
} else {
E.mergeCells(ra, 1, ra, 9); E.getCell(ra, 1).value = "Composição sem detalhamento na base carregada" + (Pa.comBaseOficial ? "" : " (item sem base oficial: ver Mapa de Cotação)") + ". Nenhum insumo foi inventado.";
E.getCell(ra, 1).font = { italic: true, color: { argb: g } }; ra++;
}
E.getCell(ra, 4).value = "Custo unitário (Sintética)"; E.getCell(ra, 8).value = { formula: "Sintética!G" + Qa, result: Pa.cu }; E.getCell(ra, 8).numFmt = i; ra++;
if (t.bdiNoPU) {
E.getCell(ra, 4).value = "BDI"; E.getCell(ra, 7).value = { formula: "Sintética!H" + Qa, result: Pa.bdiPct }; E.getCell(ra, 7).numFmt = j;
E.getCell(ra, 8).value = { formula: "Sintética!I" + Qa + "-Sintética!G" + Qa, result: Pa.pu - Pa.cu }; E.getCell(ra, 8).numFmt = i; ra++;
E.getCell(ra, 4).value = "Preço unitário com BDI"; E.getCell(ra, 4).font = { bold: true };
E.getCell(ra, 8).value = { formula: "Sintética!I" + Qa, result: Pa.pu }; E.getCell(ra, 8).numFmt = i; E.getCell(ra, 8).font = { bold: true }; ra++;
}
ra++;
});
R(F, [14, 60, 14]);
P(F, "Composição do BDI — Acórdão TCU nº 2.622/2013", 3);
function sa(Pa, Qa, Ra, Sa) {
var Ta = Ra;
if (Sa) { Pa.mergeCells(Ta, 1, Ta, 3); Pa.getCell(Ta, 1).value = Sa; Pa.getCell(Ta, 1).font = { bold: true, color: { argb: b } }; Ta++; }
if (!Qa.parcelas) { Pa.mergeCells(Ta, 1, Ta, 3); Pa.getCell(Ta, 1).value = "PENDÊNCIA: composição do BDI não informada (BDI de " + Qa.pct + "% digitado direto). Nenhuma parcela foi inventada."; Pa.getCell(Ta, 1).font = { bold: true, color: { argb: g } }; return Ta + 2; }
Q(Pa, Ta, ["SIGLA", "DESCRIÇÃO", "%"]); Ta++;
var Ua = Ta;
Qa.parcelas.forEach(function (bb) { Pa.getCell(Ta, 1).value = bb.sigla; Pa.getCell(Ta, 2).value = bb.nome; Pa.getCell(Ta, 3).value = bb.pct / 100; Pa.getCell(Ta, 3).numFmt = "0.00%"; Pa.getCell(Ta, 3).protection = { locked: false }; S(Pa, Ta, 3); Ta++; });
var Va = "C" + Ua, Wa = "C" + (Ua + 1), Xa = "C" + (Ua + 2), Ya = "C" + (Ua + 3), Za = "C" + (Ua + 4), _a = "C" + (Ua + 5), $a = "C" + (Ua + 6);
Pa.getCell(Ta, 2).value = "BDI pela fórmula"; Pa.getCell(Ta, 2).font = { bold: true };
Pa.getCell(Ta, 3).value = { formula: "(1+" + Va + "+" + Wa + "+" + Xa + "+" + Ya + ")*(1+" + Za + ")*(1+" + _a + ")/(1-" + $a + ")-1", result: Qa.calculado / 100 }; Pa.getCell(Ta, 3).numFmt = "0.00%"; Pa.getCell(Ta, 3).font = { bold: true }; var ab = Ta; Ta++;
Pa.getCell(Ta, 2).value = "BDI aplicado no orçamento"; Pa.getCell(Ta, 3).value = Qa.pct / 100; Pa.getCell(Ta, 3).numFmt = "0.00%"; Ta++;
Pa.getCell(Ta, 2).value = "Confere?"; Pa.getCell(Ta, 3).value = { formula: 'IF(ABS(C' + ab + '-C' + (Ta - 1) + ')<=0.0005,"confere","DIVERGE")', result: Math.abs(Qa.calculado - Qa.pct) <= 0.05 ? "confere" : "DIVERGE" }; Ta++;
if (Qa.faixa) {
Pa.getCell(Ta, 2).value = "Faixa do Acórdão (" + Qa.tipoObraRotulo + (Qa.tipoInformado ? "" : ", assumido") + "): " + Qa.faixa.min + "% a " + Qa.faixa.max + "%";
Pa.getCell(Ta, 3).value = { formula: 'IF(AND(C' + (Ta - 2) + '>=' + (Qa.faixa.min / 100) + ',C' + (Ta - 2) + '<=' + (Qa.faixa.max / 100) + '),"dentro","FORA DA FAIXA")', result: (Qa.pct >= Qa.faixa.min && Qa.pct <= Qa.faixa.max) ? "dentro" : "FORA DA FAIXA" };
Ta++;
}
return Ta + 1;
}
var ta = sa(F, t.bdi, 5, "");
if (t.bdi.diferenciado) sa(F, t.bdi.diferenciado, ta, "BDI diferenciado — fornecimento de materiais e equipamentos");
else { F.getCell(ta, 1).value = "Um único BDI para todos os itens; não há BDI diferenciado informado para fornecimento de materiais e equipamentos."; F.getCell(ta, 1).font = { italic: true }; }
R(G, [10, 70, 14, 16]);
P(G, "Encargos sociais", 4);
var ua = 6;
if (!t.enc.ok) {
G.mergeCells(ua, 1, ua, 4); G.getCell(ua, 1).value = "PENDÊNCIA: " + t.enc.motivo; G.getCell(ua, 1).font = { bold: true, color: { argb: g } };
if (t.enc.declarado) { G.getCell(ua + 2, 2).value = "Declarado no orçamento (horista / mensalista)"; G.getCell(ua + 2, 3).value = t.enc.declarado.horista; G.getCell(ua + 2, 4).value = t.enc.declarado.mensalista; }
} else {
G.getCell(ua, 1).value = "Regime: " + t.enc.regimeRotulo + " · UF " + t.enc.uf + " · " + (t.enc.rotulo || t.enc.fonte); G.getCell(ua, 1).font = { bold: true }; ua += 2;
Q(G, ua, ["COD", "DESCRIÇÃO", "HORISTA %", "MENSALISTA %"]); ua++;
var va = [];
t.enc.grupos.forEach(function (Pa) {
T(G, ua, 4, "GRUPO " + Pa.grupo, c); ua++;
var Qa = ua;
Pa.linhas.forEach(function (Ra) { G.getCell(ua, 1).value = Ra.codigo; G.getCell(ua, 2).value = Ra.descricao; G.getCell(ua, 3).value = Ra.horista; G.getCell(ua, 3).numFmt = j; G.getCell(ua, 4).value = Ra.mensalistaNI ? "Não incide" : Ra.mensalista; G.getCell(ua, 4).numFmt = j; S(G, ua, 4); ua++; });
G.getCell(ua, 2).value = "TOTAL GRUPO " + Pa.grupo; G.getCell(ua, 2).font = { bold: true };
G.getCell(ua, 3).value = { formula: "SUM(C" + Qa + ":C" + (ua - 1) + ")", result: Pa.horista }; G.getCell(ua, 3).numFmt = j;
G.getCell(ua, 4).value = { formula: "SUM(D" + Qa + ":D" + (ua - 1) + ")", result: Pa.mensalista }; G.getCell(ua, 4).numFmt = j;
va.push(ua); ua++;
});
G.getCell(ua, 2).value = "A + B + C + D"; G.getCell(ua, 2).font = { bold: true };
G.getCell(ua, 3).value = { formula: va.map(function (Pa) { return "C" + Pa; }).join("+"), result: t.enc.total.horista }; G.getCell(ua, 3).numFmt = j;
G.getCell(ua, 4).value = { formula: va.map(function (Pa) { return "D" + Pa; }).join("+"), result: t.enc.total.mensalista }; G.getCell(ua, 4).numFmt = j; ua += 2;
if (t.enc.outroRegime) { G.getCell(ua, 2).value = "Para comparação, regime " + t.enc.outroRegime.regime + " (totais)"; G.getCell(ua, 3).value = t.enc.outroRegime.horista; G.getCell(ua, 3).numFmt = j; G.getCell(ua, 4).value = t.enc.outroRegime.mensalista; G.getCell(ua, 4).numFmt = j; ua++; }
if (t.enc.declarado) { G.getCell(ua, 2).value = "Declarado no orçamento" + (t.enc.divergeDeclarado ? " (DIVERGE da tabela)" : " (confere)"); G.getCell(ua, 3).value = t.enc.declarado.horista; G.getCell(ua, 3).numFmt = j; G.getCell(ua, 4).value = t.enc.declarado.mensalista; G.getCell(ua, 4).numFmt = j; }
}
function wa(Pa, Qa, Ra) {
R(Pa, [11, 16, 58, 7, 14, 17, 10, 11, 7]);
P(Pa, "Curva ABC de " + (Ra === "serv" ? "serviços" : "insumos"), 9);
Q(Pa, 6, [Ra === "serv" ? "ITEM" : "TIPO", "CÓDIGO", "DESCRIÇÃO", "UN.", "QUANT.", "VALOR", "%", "ACUM. %", "CL."]);
var Sa = 7, Ta = Sa, Ua = Qa.linhas.length, Va = Ta + Ua;
Qa.linhas.forEach(function (Xa) {
Pa.getCell(Sa, 1).value = Ra === "serv" ? Xa.numero : Xa.cat; Pa.getCell(Sa, 2).value = Xa.codigo; Pa.getCell(Sa, 3).value = Xa.descricao; Pa.getCell(Sa, 4).value = Xa.unidade;
Pa.getCell(Sa, 5).value = Xa.quantidade; Pa.getCell(Sa, 5).numFmt = h;
if (Ra === "serv") Pa.getCell(Sa, 6).value = { formula: "Sintética!" + (t.bdiNoPU ? "J" : "M") + fa[Xa.numero], result: Xa.valor }; else Pa.getCell(Sa, 6).value = Xa.valor;
Pa.getCell(Sa, 6).numFmt = i;
Pa.getCell(Sa, 7).value = { formula: "IFERROR(F" + Sa + "/F$" + Va + ",0)", result: Xa.pct / 100 }; Pa.getCell(Sa, 7).numFmt = "0.00%";
Pa.getCell(Sa, 8).value = { formula: "IFERROR(SUM(F$" + Ta + ":F" + Sa + ")/F$" + Va + ",0)", result: Xa.acum / 100 }; Pa.getCell(Sa, 8).numFmt = "0.00%";
Pa.getCell(Sa, 9).value = { formula: 'IF(H' + Sa + '<=0.8+1E-9,"A",IF(H' + Sa + '<=0.95+1E-9,"B","C"))', result: Xa.classe };
S(Pa, Sa, 9); Sa++;
});
Pa.getCell(Va, 3).value = "TOTAL"; Pa.getCell(Va, 3).font = { bold: true };
Pa.getCell(Va, 6).value = { formula: "SUM(F" + Ta + ":F" + (Va - 1) + ")", result: Qa.total }; Pa.getCell(Va, 6).numFmt = i; Pa.getCell(Va, 6).font = { bold: true };
var Wa = Va + 2;
Q(Pa, Wa, ["CLASSE", "ITENS", "VALOR", "%"]); Wa++;
["A", "B", "C"].forEach(function (Xa) {
Pa.getCell(Wa, 1).value = Xa;
Pa.getCell(Wa, 2).value = { formula: 'COUNTIF(I' + Ta + ':I' + (Va - 1) + ',A' + Wa + ')', result: Qa.resumo[Xa].qtd };
Pa.getCell(Wa, 3).value = { formula: 'SUMIF(I' + Ta + ':I' + (Va - 1) + ',A' + Wa + ',F' + Ta + ':F' + (Va - 1) + ')', result: Qa.resumo[Xa].valor }; Pa.getCell(Wa, 3).numFmt = i;
Pa.getCell(Wa, 4).value = { formula: "IFERROR(C" + Wa + "/F" + Va + ",0)", result: Qa.resumo[Xa].pct / 100 }; Pa.getCell(Wa, 4).numFmt = "0.00%"; S(Pa, Wa, 4); Wa++;
});
Pa.getCell(Wa + 1, 1).value = "Classe A: até 80% do valor acumulado; B: de 80% a 95%; C: acima de 95%.";
Pa.getCell(Wa + 1, 1).font = { italic: true, size: 9 };
Pa.views = [{ state: "frozen", ySplit: 6 }];
}
wa(H, t.abcServ, "serv");
wa(I, t.abcIns, "ins");
P(J, "Cronograma físico-financeiro", 6);
if (!t.crono) {
J.mergeCells(6, 1, 6, 6); J.getCell(6, 1).value = "PENDÊNCIA: " + t.cronoMotivo; J.getCell(6, 1).font = { bold: true, color: { argb: g } };
} else {
var xa = t.crono, ya = xa.nMeses, za = 4 + ya + 1;
var Aa = 4 + ya, Ba = Aa + 1;
J.getColumn(1).width = 8; J.getColumn(2).width = 40; J.getColumn(3).width = 17;
var Ca = ["ITEM", "ETAPA", "VALOR (R$)"], Da;
for (Da = 0; Da < ya; Da++) Ca.push((xa.rotulos[Da] || ((Da + 1) + "º mês")) + " (R$)");
Ca.push("TOTAL");
for (Da = 0; Da < ya; Da++) Ca.push((xa.rotulos[Da] || ((Da + 1) + "º mês")) + " (% físico)");
Q(J, 6, Ca);
for (Da = 4; Da <= Ba + ya - 1; Da++) J.getColumn(Da).width = 15;
var Ea = 7, Fa = Ea;
xa.linhas.forEach(function (Pa) {
J.getCell(Ea, 1).value = Pa.numero; J.getCell(Ea, 2).value = Pa.nome;
J.getCell(Ea, 3).value = { formula: "Sintética!J" + ga[Pa.numero], result: Pa.total }; J.getCell(Ea, 3).numFmt = i;
for (Da = 0; Da < ya; Da++) {
var Qa = o(Ba + Da);
J.getCell(Ea, Ba + Da).value = Pa.pcts[Da]; J.getCell(Ea, Ba + Da).numFmt = "0.00%"; J.getCell(Ea, Ba + Da).protection = { locked: false };
var Ra = Da === ya - 1 ? "$C" + Ea + "-SUM(" + o(4) + Ea + ":" + o(4 + ya - 2) + Ea + ")" : "ROUND($C" + Ea + "*" + Qa + Ea + ",2)";
if (Da === ya - 1 && ya === 1) Ra = "$C" + Ea;
J.getCell(Ea, 4 + Da).value = { formula: Ra, result: Pa.valores[Da] }; J.getCell(Ea, 4 + Da).numFmt = i;
}
J.getCell(Ea, Aa).value = { formula: "SUM(" + o(4) + Ea + ":" + o(4 + ya - 1) + Ea + ")", result: Pa.total }; J.getCell(Ea, Aa).numFmt = i;
S(J, Ea, Ba + ya - 1); Ea++;
});
J.getCell(Ea, 2).value = "TOTAL"; J.getCell(Ea, 2).font = { bold: true };
J.getCell(Ea, 3).value = { formula: "SUM(C" + Fa + ":C" + (Ea - 1) + ")", result: xa.total }; J.getCell(Ea, 3).numFmt = i;
for (Da = 0; Da < ya; Da++) { J.getCell(Ea, 4 + Da).value = { formula: "SUM(" + o(4 + Da) + Fa + ":" + o(4 + Da) + (Ea - 1) + ")", result: xa.totais[Da].valor }; J.getCell(Ea, 4 + Da).numFmt = i; J.getCell(Ea, 4 + Da).font = { bold: true }; }
J.getCell(Ea, Aa).value = { formula: "SUM(" + o(Aa) + Fa + ":" + o(Aa) + (Ea - 1) + ")", result: xa.total }; J.getCell(Ea, Aa).numFmt = i;
var Ga = Ea + 1;
J.getCell(Ga, 2).value = "Acumulado";
for (Da = 0; Da < ya; Da++) { J.getCell(Ga, 4 + Da).value = { formula: "SUM($" + o(4) + Ea + ":" + o(4 + Da) + Ea + ")", result: xa.totais[Da].acumValor }; J.getCell(Ga, 4 + Da).numFmt = i; }
J.getCell(Ga + 1, 2).value = "% acumulado";
for (Da = 0; Da < ya; Da++) { J.getCell(Ga + 1, 4 + Da).value = { formula: "IFERROR(" + o(4 + Da) + Ga + "/$C" + Ea + ",0)", result: xa.totais[Da].acumPct / 100 }; J.getCell(Ga + 1, 4 + Da).numFmt = "0.00%"; }
J.getCell(Ga + 3, 2).value = "Confere com a Sintética?";
J.getCell(Ga + 3, 3).value = { formula: 'IF(ROUND(' + o(Aa) + Ea + '-Sintética!' + (t.bdiNoPU ? "J" : "J") + (t.bdiNoPU ? ma : ka) + ',2)=0,"confere","DIVERGE")', result: "confere" };
J.getCell(Ga + 4, 2).value = "Origem: " + xa.origem + ". Meses: ROUND(valor × % físico); o último mês fecha a etapa.";
J.getCell(Ga + 4, 2).font = { italic: true, size: 9 };
J.views = [{ state: "frozen", ySplit: 6, xSplit: 3 }];
}
R(K, [9, 14, 50, 7, 13, 90]);
P(K, "Memória de cálculo dos quantitativos", 6);
Q(K, 6, ["ITEM", "CÓDIGO", "DESCRIÇÃO", "UN.", "QUANT.", "MEMÓRIA DE CÁLCULO"]);
var Ha = 7;
t.itens.forEach(function (Pa) {
K.getCell(Ha, 1).value = Pa.numero; K.getCell(Ha, 2).value = Pa.codigo; K.getCell(Ha, 3).value = Pa.descricao; K.getCell(Ha, 4).value = Pa.unidade;
K.getCell(Ha, 5).value = { formula: "Sintética!F" + fa[Pa.numero], result: Pa.quantidade }; K.getCell(Ha, 5).numFmt = h;
K.getCell(Ha, 6).value = Pa.memoria || "SEM MEMÓRIA DE CÁLCULO INFORMADA"; K.getCell(Ha, 6).alignment = { wrapText: true, vertical: "top" };
if (!Pa.memoria) K.getCell(Ha, 6).font = { bold: true, color: { argb: g } };
S(K, Ha, 6); Ha++;
});
R(L, [9, 48, 7, 28, 14, 15, 15, 15, 15, 40]);
P(L, "Mapa de cotação — itens sem base oficial", 10);
if (!t.cot.linhas.length) { L.getCell(6, 1).value = "Todos os itens têm código de base oficial; não há composição própria nem item a cotar."; }
else {
Q(L, 6, ["ITEM", "DESCRIÇÃO / FONTE", "UN.", "FORNECEDOR / BASE", "DATA", "VALOR", "MÉDIA", "MEDIANA", "MENOR", "ADOTADO · CUSTO NO ORÇAMENTO · SITUAÇÃO"]);
var Ia = 7;
t.cot.linhas.forEach(function (Pa) {
L.mergeCells(Ia, 2, Ia, 4); L.getCell(Ia, 1).value = Pa.numero; L.getCell(Ia, 2).value = Pa.descricao; L.getCell(Ia, 2).font = { bold: true }; L.getCell(Ia, 3).value = Pa.unidade; Ia++;
var Qa = Ia;
Pa.fontes.forEach(function (Ra) {
L.getCell(Ia, 4).value = Ra.fornecedor || Ra.base || Ra.tipo; L.getCell(Ia, 5).value = (Ra.data || "") + (Ra.hora ? " " + Ra.hora : ""); L.getCell(Ia, 6).value = Ra.valor; L.getCell(Ia, 6).numFmt = i; S(L, Ia, 6); Ia++;
});
if (Pa.fontes.length) {
L.getCell(Ia - 1, 7).value = { formula: "AVERAGE(F" + Qa + ":F" + (Ia - 1) + ")", result: Pa.media }; L.getCell(Ia - 1, 8).value = { formula: "MEDIAN(F" + Qa + ":F" + (Ia - 1) + ")", result: Pa.mediana };
L.getCell(Ia - 1, 9).value = { formula: "MIN(F" + Qa + ":F" + (Ia - 1) + ")", result: Pa.menor };
[7, 8, 9].forEach(function (Ra) { L.getCell(Ia - 1, Ra).numFmt = i; });
} else { L.getCell(Ia, 4).value = "SEM PESQUISA ANEXADA"; L.getCell(Ia, 4).font = { bold: true, color: { argb: g } }; Ia++; }
L.getCell(Ia - 1, 10).value = (Pa.adotado != null ? "Adotado " + Pa.adotado + " (" + (Pa.metodo || "método n/i") + ")" : "PENDENTE") + " · custo no orçamento " + Pa.custoItem + " · " + Pa.situacao + (Pa.diverge ? " · DIVERGE" : "") + (Pa.justificativa ? " · " + Pa.justificativa : "");
L.getCell(Ia - 1, 10).alignment = { wrapText: true, vertical: "top" };
Ia++;
});
}
if (M) {
R(M, [14, 70, 20, 12]);
P(M, "Padrão CAIXA — repasse federal (Decreto 7.983/2013)", 4);
M.mergeCells(5, 1, 5, 4); M.getCell(5, 1).value = t.caixa.aviso; M.getCell(5, 1).font = { bold: true, color: { argb: g } }; M.getCell(5, 1).alignment = { wrapText: true }; M.getRow(5).height = 32;
var Ja = 7;
[["Proponente / órgão", t.cab.orgao || "[PREENCHER: órgão]"], ["Objeto", t.cab.objeto || "[PREENCHER: objeto]"], ["Local / UF", (t.cab.local || "[PREENCHER: local]") + " / " + t.cab.uf],
["Base de referência (SINAPI)", t.cab.dataBase || "não informada"], ["Regime de encargos", t.cab.regime], ["Itens sem código de base oficial", String(t.caixa.proprias)]].forEach(function (Pa) {
M.getCell(Ja, 1).value = Pa[0]; M.getCell(Ja, 1).font = { bold: true }; M.mergeCells(Ja, 2, Ja, 4); M.getCell(Ja, 2).value = Pa[1]; Ja++;
});
Ja++;
M.getCell(Ja, 1).value = "Custo direto"; M.getCell(Ja, 3).value = { formula: "Resumo!B" + X, result: t.tot.custoDireto }; M.getCell(Ja, 3).numFmt = i; Ja++;
M.getCell(Ja, 1).value = "BDI"; M.getCell(Ja, 3).value = { formula: "Resumo!B" + Y, result: t.tot.bdi }; M.getCell(Ja, 3).numFmt = i; Ja++;
Ja++;
Q(M, Ja, ["ITEM", "ETAPA (QCI / PO)", "VALOR", "%"]); Ja++;
var Ka = Ja;
t.etapas.forEach(function (Pa) {
M.getCell(Ja, 1).value = Pa.numero; M.getCell(Ja, 2).value = Pa.nome; M.getCell(Ja, 3).value = { formula: "Sintética!J" + ga[Pa.numero], result: Pa.total }; M.getCell(Ja, 3).numFmt = i;
S(M, Ja, 4); Ja++;
});
var La = Ja;
M.getCell(La, 2).value = "TOTAL DO INVESTIMENTO"; M.getCell(La, 2).font = { bold: true };
M.getCell(La, 3).value = { formula: "SUM(C" + Ka + ":C" + (La - 1) + ")", result: t.bdiNoPU ? t.tot.precoVenda : t.tot.custoDireto }; M.getCell(La, 3).numFmt = i;
for (var Ma = Ka; Ma < La; Ma++) { M.getCell(Ma, 4).value = { formula: "IFERROR(C" + Ma + "/C$" + La + ",0)", result: 0 }; M.getCell(Ma, 4).numFmt = "0.00%"; }
if (t.caixa.foraSinapi.length) { M.mergeCells(La + 2, 1, La + 2, 4); M.getCell(La + 2, 1).value = "Bases fora da SINAPI: " + t.caixa.foraSinapi.join(", ") + ". Justificar pelo art. 6º do Decreto 7.983/2013."; M.getCell(La + 2, 1).font = { bold: true, color: { argb: g } }; }
}
R(N, [30, 110]);
P(N, "Declarações do responsável pelo orçamento", 2);
var Na = 6;
t.declaracoes.forEach(function (Pa) { N.getCell(Na, 1).value = Pa.titulo; N.getCell(Na, 1).font = { bold: true }; N.getCell(Na, 2).value = Pa.texto; N.getCell(Na, 2).alignment = { wrapText: true, vertical: "top" }; N.getRow(Na).height = 48; S(N, Na, 2); Na++; });
Na++;
[["Responsável técnico", t.rt.nome || "[PREENCHER: nome]"], ["Registro (CREA/CAU)", t.rt.registro || "[PREENCHER: registro]"], [t.art.tipo + " do orçamento", t.art.numero || "[PREENCHER: número da ART/RRT]"], ["Data", "[PREENCHER: data]"]].forEach(function (Pa) {
N.getCell(Na, 1).value = Pa[0]; N.getCell(Na, 1).font = { bold: true }; N.getCell(Na, 2).value = Pa[1]; S(N, Na, 2); Na++;
});
N.getCell(Na + 1, 1).value = "Minuta-base da RA Engenharia: revisar com o jurídico do órgão antes de assinar."; N.getCell(Na + 1, 1).font = { italic: true, size: 9 };
if (O) {
R(O, [16, 140]);
P(O, "Pendências e pontos a conferir", 2);
var Oa = 6;
t.pend.bloqueios.forEach(function (Pa) { O.getCell(Oa, 1).value = "EM ABERTO"; O.getCell(Oa, 1).font = { bold: true, color: { argb: g } }; O.getCell(Oa, 2).value = Pa; O.getCell(Oa, 2).alignment = { wrapText: true }; Oa++; });
t.pend.conferir.forEach(function (Pa) { O.getCell(Oa, 1).value = "CONFERIR"; O.getCell(Oa, 2).value = Pa; O.getCell(Oa, 2).alignment = { wrapText: true }; Oa++; });
}
if (u) {
[["bdi", [F]], ["encargos", [G]], ["curvaAbc", [H, I]], ["cronograma", [J]], ["memoriaCalculo", [K]], ["cotacoes", [L]],
["declaracoes", [N]], ["pendencias", [O]]].forEach(function (Pa) {
if (u[Pa[0]] === false) Pa[1].forEach(function (Qa) { if (Qa) B.removeWorksheet(Qa.id); });
});
}
return B;
}
function q(s, t, u) {
var v = p(s, t, u);
return Promise.resolve(v.xlsx.writeBuffer()).then(function (w) {
return typeof Blob !== "undefined" ? new Blob([w], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }) : w;
});
}
var r = { construir: p, gerar: q };
a.OrcamentoReferenciaXls = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
