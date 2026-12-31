/*RA:a6b5501eb231b0715a4c7f95a32566e5:2689407f2ef1e071b17ecf3996878baf*/
(function (a) {
"use strict";
function b(da, ea) {
if (a[da]) return a[da];
if (typeof require === "function") { try { return require(ea); } catch (fa) {} }
return null;
}
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d() { return b("EleCircuitos", "./elecircuitos.js"); }
function e() { return b("EleMemorial", "./elememorial.js"); }
function f() { return b("ElePranchas", "./elepranchas.js"); }
function g() {
if (a.ExcelJS) return a.ExcelJS;
if (typeof require === "function") {
try { return require("exceljs"); } catch (da) {}
try { return require("C:/Users/USER/RA-Gestao-Obras/node_modules/exceljs"); } catch (da) {}
}
return null;
}
function h(da) { return Array.isArray(da) ? da : []; }
function i() { var da = new Date(), ea = function (fa) { return ("0" + fa).slice(-2); }; return ea(da.getDate()) + "/" + ea(da.getMonth() + 1) + "/" + da.getFullYear(); }
function j(da) { var ea = da == null ? "" : String(da); return /\b(undefined|NaN|null|Infinity)\b/.test(ea) ? ea.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]") : ea; }
function k(da) { return typeof da === "number" && isFinite(da); }
function l(da) { return k(da) ? da : "-"; }
function m(da) { var ea = ""; while (da > 0) { var fa = (da - 1) % 26; ea = String.fromCharCode(65 + fa) + ea; da = Math.floor((da - 1) / 26); } return ea; }
function n(da) { return Math.round(da * 100) / 100; }
var o = "#,##0.00", p = "#,##0.000", q = "#,##0";
var r = "FF0F2740", s = "FFFFFFFF", t = "FFEFF3F8", u = "FFA89868", v = "FFFBEFED", w = "FFFBF6EA", x = "FFA3352B", y = "FFFFF7CC";
function z() { var da = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: da, left: da, bottom: da, right: da }; }
function A(da, ea) { da.fill = { type: "pattern", pattern: "solid", fgColor: { argb: ea } }; }
function B(da, ea) {
var fa = a.ElePranchas || (typeof require === "function" ? (function () { try { return require("./elepranchas.js"); } catch (ha) { return null; } })() : null), ga = fa && fa.CORES_FASE_ARGB;
if (!ga) return; A(da.getCell(ea), ga.A); A(da.getCell(ea + 1), ga.B); A(da.getCell(ea + 2), ga.C);
}
function C(da) {
da.eachCell(function (ea) {
ea.font = { bold: true, color: { argb: s }, size: 10 }; A(ea, r);
ea.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; ea.border = z();
});
da.height = 34;
}
function D(da, ea) { ea.forEach(function (fa, ga) { da.getColumn(ga + 1).width = fa; }); }
function E(da, ea, fa, ga) {
var ha = c();
da.mergeCells(1, 1, 1, fa); var ia = da.getCell(1, 1); ia.value = "RA ENGENHARIA — " + ea; ia.font = { bold: true, size: 14, color: { argb: s } }; A(ia, r); ia.alignment = { vertical: "middle" }; da.getRow(1).height = 26;
da.mergeCells(2, 1, 2, fa); var ja = da.getCell(2, 1);
ja.value = j([ga.obra || "[OBRA]", (ga.numero || "[Nº DO DOCUMENTO]") + " " + (ga.revisao || "R00"), j(ga.data).trim() || i(), ga.responsavel ? "RT: " + ga.responsavel + (ga.registro ? " — " + ga.registro : "") : "RT: [RESPONSÁVEL TÉCNICO]"].filter(Boolean).join(" · "));
ja.font = { bold: true, color: { argb: r } }; A(ja, t);
da.mergeCells(3, 1, 3, fa); var ka = da.getCell(3, 1); ka.value = j(ha.NORMA.ressalva); ka.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; ka.alignment = { wrapText: true, vertical: "top" }; da.getRow(3).height = 40;
return 5;
}
function F(da, ea, fa) { for (var ga = 1; ga <= ea; ga++) { var ha = da.getCell(ga); ha.border = z(); if (fa) A(ha, fa); } }
function G(da, ea, fa, ga) { da.mergeCells(ea, 1, ea, fa); var ha = da.getCell(ea, 1); ha.value = ga; ha.font = { bold: true, size: 11, color: { argb: r } }; da.getRow(ea).height = 20; }
function H(da, ea, fa, ga, ha, ia) {
var ja = ea.getCell(fa);
if (typeof ha === "string") { ja.value = { formula: ga, result: ha }; da.formulas++; return ja; }
if (k(ha)) { ja.value = { formula: ga, result: ha }; ja.numFmt = ia || o; ja.alignment = { horizontal: "right" }; da.formulas++; return ja; }
ja.value = "não verificado"; ja.font = { italic: true, color: { argb: "FF6B5D45" } }; return ja;
}
function I(da, ea, fa, ga) {
var ha = da.getCell(ea);
if (k(fa)) { ha.value = fa; ha.numFmt = ga || o; ha.alignment = { horizontal: "right" }; }
else { ha.value = typeof fa === "string" ? j(fa) : "-"; }
return ha;
}
function J(da) { return da.codigo && !da.provisorio && !/provis[óo]rio/i.test(j(da.observacao)) ? "ok" : (da.codigo ? "provisório" : "pendente"); }
function K(da, ea) {
ea = ea || {}; var fa = [], ga = c(), ha = d();
var ia = ga ? ga.FONTES.SINAPI : "SINAPI";
function ja(va, wa, xa, ya, za, Aa, Ba, Ca) {
var Da = typeof ea.preco === "function" && ya ? ea.preco(ya) : null;
fa.push({ item: j(va), unidade: wa, quantidade: k(xa) ? Math.round(xa * 10000) / 10000 : (xa === null ? null : 0), codigo: ya || "", situacao: za, origem: Aa,
preco: Da && k(Da.valor) ? Da.valor : null, fontePreco: Da && Da.fonte ? j(Da.fonte) : (ya ? ia + " — composição " + ya + " (preço no Orçamento do modelo)" : "sem composição: sem preço"), observacao: j(Ba || ""), motivo: j(Ca || "") });
}
var ka = ea.servicos;
if (!ka && ea.estado && ha && ha.servicosOrc) { try { ka = ha.servicosOrc(ea.estado, ea.avaliarFam, { criterios: ea.criterios }); } catch (va) { ka = null; } }
var la = !!(ka && ka.length);
if (la) ka.forEach(function (va) { ja(va.rotulo, va.unidade === "un" ? "un" : va.unidade, va.quantidade, va.codigo, J(va), "projeto de circuitos (EleCircuitos.servicosOrc)", va.observacao, va.motivo); });
else if (da && da.ok && ha && ga) {
var ma = {}; ha.cabos(da).forEach(function (va) { ma[va.secao] = (ma[va.secao] || 0) + va.metros; });
Object.keys(ma).sort(function (va, wa) { return va - wa; }).forEach(function (va) { var wa = ga.SINAPI.cabo[va] || ga.CABO_MAIOR[va] || ""; ja("Cabo de cobre flexível " + String(va).replace(".", ",") + " mm²", "m", ma[va], wa, wa ? (ga.SINAPI.cabo[va] ? "ok" : "provisório") : "pendente", "projeto de circuitos (resumo do cálculo)", "", wa ? "" : "cabo sem composição SINAPI"); });
var na = {}; da.circuitos.forEach(function (va) { var wa = va.polos + "|" + va.dim.In; na[wa] = (na[wa] || 0) + 1; });
if (da.geral.In) { var oa = da.geral.polos + "|" + da.geral.In; na[oa] = (na[oa] || 0) + 1; }
Object.keys(na).forEach(function (va) { var wa = +va.split("|")[0], xa = +va.split("|")[1], ya = ga.disjuntorCodigo(wa, xa); ja("Disjuntor " + wa + "P " + xa + " A", "un", na[va], ya ? ya.codigo : "", ya ? (ya.provisorio ? "provisório" : "ok") : "pendente", "projeto de circuitos (resumo do cálculo)", ya && ya.provisorio ? ya.motivo : "", ya ? "" : "disjuntor sem composição SINAPI"); });
var pa = {}; da.drs.forEach(function (va) { var wa = va.polos + "|" + va.In; pa[wa] = (pa[wa] || 0) + 1; });
Object.keys(pa).forEach(function (va) { var wa = +va.split("|")[0], xa = +va.split("|")[1], ya = (ga.SINAPI.dr[wa] || {})[xa] || ""; ja("Dispositivo DR " + wa + "P " + xa + " A, 30 mA", "un", pa[va], ya, ya ? "ok" : "pendente", "projeto de circuitos (resumo do cálculo)", "", ya ? "" : "DR sem composição SINAPI nesta corrente"); });
if (da.dps && da.dps.exigido) ja(da.dps.nome, "un", da.dps.quantidade, da.dps.classe === "I" ? null : ga.SINAPI.dps, da.dps.classe === "I" ? "pendente" : "ok", "projeto de circuitos (resumo do cálculo)", "", da.dps.classe === "I" ? "sem composição SINAPI de DPS classe I: cotar" : "");
}
var qa = ea.qto;
if (!qa && ea.estado) { var ra = b("BimInst", "./biminst.js"); if (ra && ra.qto) { try { qa = ra.qto(ea.estado, ea.avaliarFam); } catch (va) { qa = null; } } }
function sa(va, wa) {
var xa = va.sinapi || {}, ya = xa.codigo || "", za = ya && xa.status === "ok" ? "ok" : "pendente";
ja(xa.rotulo || va.rotulo || va.nome || va.peca, wa, va.aDefinir ? null : (va.quantidade != null ? va.quantidade : va.n), ya, za, "modelo 3D (BimInst.qto)", va.mercado ? "referência de mercado disponível" : "", ya ? "" : (xa.motivo || xa.descricao || "sem composição SINAPI"));
}
var ta = false;
if (qa) {
h(qa.tubos).filter(function (va) { return va.sistema === "eletrica"; }).forEach(function (va) { sa(va, "m"); });
h(qa.conexoes).filter(function (va) { return va.sistema === "eletrica" && !va.incluso; }).forEach(function (va) { sa(va, "un"); });
h(qa.pecas).filter(function (va) { return va.sistema === "eletrica"; }).forEach(function (va) { sa(va, "un"); });
h(qa.dispositivos).forEach(function (va) { if (va.peca === "quadro") ta = true; sa(va, va.unidade || "un"); });
if (!qa.caboDoProjeto) h(qa.cabos).forEach(function (va) { sa(va, "m"); });
}
if (!ta && da && da.ok && da.quadroModelo) ja("Quadro de distribuição " + (da.quadroModelo.material === "pvc" ? "PVC" : "aço") + " de " + da.quadroModelo.instalacao + ", " + da.quadroModelo.espacos + " espaços", "un", 1, da.quadroModelo.codigo, "ok", "projeto de circuitos (quadro escolhido)", "o modelo 3D não trouxe o quadro: entra pelo projeto", "");
var ua = b("InstMontagem", "./instmontagem.js");
if (ua && ea.estado) { try { ua.extrasEletrica(ea.estado, ea.avaliarFam).forEach(function (va) { ja(va.rotulo, va.unidade, va.quantidade, va.codigo, J(va), "modelo 3D (montagem)", va.observacao, va.motivo); }); } catch (va) {} }
if (ua) ua.linhas(fa, "eletrica").forEach(function (va) {
fa.push({ item: va.rotulo, unidade: va.unidade, quantidade: va.quantidade, codigo: "", situacao: "incluso", incluso: true, origem: va.grupo === "ferramenta" ? "ferramenta da montagem" : "material de montagem", preco: null, fontePreco: va.incluso, observacao: va.observacao, motivo: "" });
});
if (!qa) ja("Eletrodutos, caixas, tomadas, interruptores e luminárias", "vb", 0, "", "pendente", "modelo 3D (BimInst.qto)", "", "quantitativo do modelo não informado: gere com o editor 3D aberto");
return fa;
}
function L(da, ea, fa, ga) {
var ha = da.addWorksheet("Quadro de cargas"), ia = 17, ja = c();
D(ha, [7, 38, 11, 8, 9, 8, 13, 10, 12, 12, 12, 11, 7, 11, 11, 10, 14]);
var ka = E(ha, "Quadro de cargas", ia, fa);
var la = ha.getRow(ka++);
["Circ.", "Descrição", "Tipo", "Pontos", "Tensão (V)", "Fases", "Potência (VA)", "IB (A)", "Fase A (VA)", "Fase B (VA)", "Fase C (VA)", "Disjuntor (A)", "Polos", "DR 30 mA", "Seção (mm²)", "PE (mm²)", "Situação"].forEach(function (va, wa) { la.getCell(wa + 1).value = va; }); C(la); B(la, 9);
var ma = ka;
ea.circuitos.forEach(function (va) {
var wa = va.dim, xa = ha.getRow(ka), ya = va.pontos.filter(function (Ba) { return ea.existe[Ba] && ea.existe[Ba].kind !== "interruptor"; }).length;
xa.getCell(1).value = va.id; xa.getCell(2).value = j(va.nome); xa.getCell(3).value = va.tipo === "luz" ? "Iluminação" : (va.tipo === "tug" ? "Tomadas (TUG)" : "Uso específico (TUE)");
I(xa, 4, ya, q); I(xa, 5, wa.V, q); xa.getCell(6).value = va.fases || "?";
I(xa, 7, wa.va, o);
if (Math.abs(wa.va / wa.V - wa.ib) < 0.006) H(ga, xa, 8, "G" + ka + "/E" + ka, wa.va / wa.V, o); else I(xa, 8, wa.ib, o);
var za = (va.fases || "").split(""), Aa = { A: 9, B: 10, C: 11 };
["A", "B", "C"].forEach(function (Ba) {
var Ca = za.indexOf(Ba), Da = xa.getCell(Aa[Ba]);
if (Ca < 0) { Da.value = 0; Da.numFmt = o; return; }
if (za.length === 1) H(ga, xa, Aa[Ba], "G" + ka, wa.va, o); else H(ga, xa, Aa[Ba], "G" + ka + "/" + za.length, wa.va / za.length, o);
});
I(xa, 12, wa.In, q); I(xa, 13, va.polos, q); xa.getCell(14).value = va.drId || "-"; I(xa, 15, wa.secao, "0.0"); I(xa, 16, wa.pe, "0.0"); xa.getCell(17).value = wa.ok ? "atende" : "NÃO ATENDE";
F(xa, ia, wa.ok ? null : v); ka++;
});
var na = ka - 1, oa = ha.getRow(ka++);
oa.getCell(2).value = "TOTAL"; oa.font = { bold: true };
var pa = { 4: 0, 7: 0, 9: 0, 10: 0, 11: 0 };
ea.circuitos.forEach(function (va) { var wa = (va.fases || "").split(""); pa[7] += va.dim.va; pa[4] += va.pontos.filter(function (xa) { return ea.existe[xa] && ea.existe[xa].kind !== "interruptor"; }).length; wa.forEach(function (xa) { pa[{ A: 9, B: 10, C: 11 }[xa]] += va.dim.va / wa.length; }); });
[4, 7, 9, 10, 11].forEach(function (va) { var wa = m(va); H(ga, oa, va, "SUM(" + wa + ma + ":" + wa + na + ")", pa[va], va === 4 ? q : o); });
F(oa, ia, t); ga.cargas = { primeira: ma, ultima: na, total: ka - 1 };
ka++;
G(ha, ka++, ia, "Resumo do quadro");
var qa = ea.demanda;
[["Carga instalada (kW)", qa.cargaInstalada_kW, o], ["Demanda provável (kVA) — CEMIG ND-5.1", qa.demanda_kVA, o], ["Tipo de fornecimento / faixa", (qa.tipo || "?") + (qa.entrada ? " / " + qa.entrada.faixa : ""), null],
["Disjuntor geral (A) / polos", ea.geral.In ? ea.geral.In + " A / " + ea.geral.polos + "P" : "não verificado", null], ["Alimentador (mm²) / comprimento (m)", ea.alimentador.secao ? ea.alimentador.secao + " mm² + PE " + ea.alimentador.pe + " mm² / " + ea.alimentador.comprimento + " m" + (ea.alimentador.provisorio ? " (PROVISÓRIO)" : "") : "não verificado", null],
["DR (30 mA)", ea.drs.map(function (va) { return va.id + " " + va.In + " A (" + va.circuitos.join("+") + ")"; }).join("; "), null], ["DPS", ea.dps.exigido ? ea.dps.quantidade + " × " + ea.dps.nome.replace(/^DPS /, "") + (ea.dps.spda < 0 ? " (confirme se há SPDA)" : "") : "não adotado", null],
["Quadro", ea.quadroModelo ? ea.quadroModelo.espacos + " espaços (" + ea.modulos + " módulos com reserva de " + ea.reserva + ")" :
ea.quadro && ea.quadro.existente && isFinite(ea.quadro.espacos) && ea.quadro.espacos >= ea.modulos ? "quadro do modelo com " + ea.quadro.espacos + " espaços (comporta " + ea.modulos + " módulos com reserva de " + ea.reserva + ")" :
(isFinite(ea.modulos) && ea.modulos > 0 ? ea.modulos + " módulos com reserva de " + ea.reserva + " — nenhum quadro da SINAPI comporta " + ea.modulos + " espaços: dividir em dois quadros" : "não verificado"), null]].forEach(function (va) {
var wa = ha.getRow(ka++); wa.getCell(1).value = va[0]; ha.mergeCells(wa.number, 1, wa.number, 3); wa.getCell(1).font = { bold: true };
var xa = wa.getCell(4); ha.mergeCells(wa.number, 4, wa.number, 9); if (va[2]) { xa.value = va[1]; xa.numFmt = va[2]; xa.alignment = { horizontal: "left" }; } else xa.value = j(va[1]);
for (var ya = 1; ya <= 9; ya++) wa.getCell(ya).border = z();
});
var ra = f(), sa = ra && ra.iluminacaoResumo ? ra.iluminacaoResumo(ea) : null;
if (sa && sa.ambientes.length) {
ka++; G(ha, ka++, ia, "Iluminação: carga de projeto por ponto (VA inteiro, maior resto)");
sa.ambientes.forEach(function (va) { var wa = ha.getRow(ka++); wa.getCell(2).value = va.nome; wa.getCell(3).value = va.vas.join(" + "); ha.mergeCells(wa.number, 3, wa.number, 6); I(wa, 7, va.soma, q); wa.getCell(8).value = "VA"; F(wa, ia, null); });
ka++; G(ha, ka++, ia, "Luminárias colocadas");
var ta = ha.getRow(ka++);
["Tipo de luminária", "Qtd.", "Potência (W)", "Fluxo (lm)", "VA/ponto", "SINAPI"].forEach(function (va, wa) { var xa = ta.getCell(wa === 0 ? 2 : wa + 2); xa.value = va; xa.font = { bold: true }; xa.border = z(); });
sa.luminarias.forEach(function (va) {
var wa = ha.getRow(ka++); wa.getCell(2).value = va.tipo; I(wa, 3, va.qtd, q); wa.getCell(4).value = va.w ? va.w : "-"; wa.getCell(5).value = va.lm ? va.lm : "-";
wa.getCell(6).value = va.vmin == null ? "-" : (va.vmin === va.vmax ? String(va.vmin) : va.vmin + " a " + va.vmax); wa.getCell(7).value = va.sinapi || "-"; F(wa, ia, null);
});
var ua = ha.getRow(ka++); ua.getCell(2).value = "Total"; I(ua, 3, sa.totalLuminarias, q); ua.font = { bold: true }; F(ua, ia, t);
}
ha.views = [{ state: "frozen", ySplit: ma - 1 }]; void ja;
return ha;
}
function M(da, ea, fa, ga) {
var ha = da.addWorksheet("Circuitos"), ia = c(), ja = e(), ka = 23;
D(ha, [7, 34, 9, 9, 18, 11, 9, 7, 10, 7, 11, 10, 10, 11, 8, 10, 12, 9, 7, 11, 10, 14, 14]);
var la = E(ha, "Dimensionamento dos circuitos (NBR 5410:2004)", ka, fa);
var ma = ["Circ.", "Descrição", "Tensão (V)", "IB (A)", "Método (Tab. 33)", "R70 (Ω/km)", "L (m)", "FCT", "Circ. no eletroduto", "FCA", "S capacidade (mm²)", "S mínima (mm²)", "S queda (mm²)", "S adotada (mm²)", "PE (mm²)", "Iz tabela (A)", "Iz corrigida (A)", "In (A)", "Polos", "Queda (%)", "Limite (%)", "IB ≤ In ≤ Iz", "Situação"];
var na = ha.getRow(la++); ma.forEach(function (sa, ta) { na.getCell(ta + 1).value = sa; }); C(na);
var oa = [];
ea.circuitos.forEach(function (sa) {
var ta = sa.dim, ua = ha.getRow(la), va = k(sa.Lmax) ? sa.Lmax : ta.L, wa = ta.va / ta.V, xa = ia.r70(ta.secao), ya = ja.secaoCapacidade(ta.metodo.ref, ta.In, ta.ft, ta.fa), za = ja.secaoQueda(va, wa, ta.V, ta.limiteQueda);
ua.getCell(1).value = sa.id; ua.getCell(2).value = j(sa.nome); I(ua, 3, ta.V, q);
if (Math.abs(wa - ta.ib) < 0.006) H(ga, ua, 4, "'Quadro de cargas'!G" + (ga.cargas.primeira + oa.length) + "/C" + la, wa, o); else I(ua, 4, ta.ib, o);
ua.getCell(5).value = ta.metodo.ref + " (nº " + ta.metodo.metodo + ", " + ta.metodo.apl + ")";
I(ua, 6, xa, p); I(ua, 7, va, o); I(ua, 8, ta.ft, o); I(ua, 9, ta.nAgrup, q); I(ua, 10, ta.fa, o);
I(ua, 11, l(ya), "0.0"); I(ua, 12, ta.secMin, "0.0"); I(ua, 13, l(za), "0.0"); I(ua, 14, ta.secao, "0.0"); I(ua, 15, ta.pe, "0.0"); I(ua, 16, ta.iz, o);
var Aa = k(ta.iz) ? ta.iz * ta.ft * ta.fa : null;
if (Aa != null && k(ta.izc) && Math.abs(Aa - ta.izc) < 0.06) H(ga, ua, 17, "P" + la + "*H" + la + "*J" + la, Aa, o); else I(ua, 17, ta.izc, o);
I(ua, 18, ta.In, q); I(ua, 19, sa.polos, q);
var Ba = ja.quedaTerminal(ta.secao, va, wa, ta.V);
if (Ba != null && k(ta.dv) && Math.abs(Ba - ta.dv) < 0.006) H(ga, ua, 20, "200*F" + la + "/1000*G" + la + "*D" + la + "/C" + la, Ba, o); else I(ua, 20, ta.dv, o);
I(ua, 21, ta.limiteQueda, o);
var Ca = wa <= ta.In + 1e-9 && Aa != null && ta.In <= Aa + 1e-9;
H(ga, ua, 22, 'IF(AND(D' + la + '<=R' + la + ',R' + la + '<=Q' + la + '),"atende","NÃO ATENDE")', Ca ? "atende" : "NÃO ATENDE");
ua.getCell(23).value = ta.ok ? "atende" : "NÃO ATENDE" + (ta.estimado ? " (comprimento estimado)" : "");
if (ta.estimado && ta.ok) ua.getCell(23).value = "atende (comprimento ESTIMADO)";
F(ua, ka, ta.ok ? (ta.estimado ? w : null) : v); oa.push(sa.id); la++;
});
la++;
ha.mergeCells(la, 1, la, ka);
var pa = ha.getCell(la, 1);
pa.value = "Fórmulas: IB = P/V · Iz corrigida = Iz(" + ia.T36.item + ") × FCT (" + ia.T40.item + ") × FCA (" + ia.T42.item + ") · queda % = 200 × R70 × L × IB / V (" + ia.QUEDA.item + "). Seção adotada = maior entre capacidade, mínima (" + ia.T47.item + ") e queda; PE pela " + ia.T58.item + "; coordenação " + ia.COORD.item + ". " + ia.COORD.i2.fonte + ".";
pa.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; pa.alignment = { wrapText: true, vertical: "top" }; ha.getRow(la).height = 44;
la += 2;
G(ha, la++, ka, "Alimentador e disjuntor geral");
var qa = ea.alimentador, ra = ea.geral;
[["Corrente de demanda da fase mais carregada (A)", ra.ib, o], ["Disjuntor geral (A)", ra.In, q], ["Polos", ra.polos, q], ["Seção do alimentador (mm²)", qa.secao, "0.0"], ["PE do alimentador (mm²)", qa.pe, "0.0"], ["Comprimento (m)" + (qa.provisorio ? " — PROVISÓRIO (critério RA)" : ""), qa.comprimento, o], ["Queda de tensão no alimentador (%)", qa.dv, o]].forEach(function (sa) {
var ta = ha.getRow(la++); ta.getCell(1).value = sa[0]; ha.mergeCells(ta.number, 1, ta.number, 5); ta.getCell(1).font = { bold: true }; I(ta, 6, sa[1], sa[2]); for (var ua = 1; ua <= 6; ua++) ta.getCell(ua).border = z();
});
ha.views = [{ state: "frozen", xSplit: 2, ySplit: 5 }];
return ha;
}
function N(da, ea, fa, ga) {
var ha = da.addWorksheet("Demanda"), ia = c(), ja = e(), ka = 8, la = ea.criterios, ma = ja.contaDemanda(ea), na = la.fpNaoAquecimento.valor;
D(ha, [8, 44, 14, 16, 12, 12, 16, 40]);
var oa = E(ha, "Demanda provável — CEMIG ND-5.1 " + ia.CEMIG.demanda.item, ka, fa);
var pa = ha.getRow(oa++); ["Termo", "Grupo", "Aparelhos / pontos", "Potência somada", "Divisor", "Fator", "Demanda (kVA)", "Fonte do fator"].forEach(function (ya, za) { pa.getCell(za + 1).value = ya; }); C(pa);
var qa = oa, ra = ea.demanda, sa = { b1: "chuveiros, torneiras e cafeteiras", b3: "fornos, fogões e grill", b4: "lavar/secar roupa, lava-louças e ferro", b5: "demais aparelhos", c: "condicionadores de ar", d: "motores" };
var ta = { a: ia.CEMIG.tabela10.item, b1: ia.CEMIG.tabela13.item, b3: ia.CEMIG.tabela12.item, b4: ia.CEMIG.tabela13.item, b5: ia.CEMIG.tabela13.item, c: ia.CEMIG.tabela13.item, d: "Tabelas 14 e 15 não transcritas: 100 % (conservador)" };
ma.tab.forEach(function (ya) {
var za = ya[0], Aa = ha.getRow(oa), Ba = (za === "b1" || za === "c" || za === "b3") ? 1 : na;
Aa.getCell(1).value = za; Aa.getCell(2).value = za === "a" ? "iluminação e tomadas" : sa[za]; Aa.getCell(3).value = ya[2];
var Ca = ma.v[za], Da, Ea;
if (za === "a") { Da = ma.ciA; Ea = c().fdTabela10(ma.ciA); }
else { var Fa = ma.grupos[za]; Da = za === "c" ? Fa.reduce(function (Ga, Ha) { return Ga + Ha.va / 1000; }, 0) : Fa.reduce(function (Ga, Ha) { return Ga + Ha.w / 1000; }, 0); Ea = Da > 0 ? Ca * Ba / Da : 0; }
I(Aa, 4, Da, o); I(Aa, 5, Ba, o); I(Aa, 6, Ea, "0.000");
H(ga, Aa, 7, "D" + oa + "*F" + oa + "/E" + oa, Da * Ea / Ba, o); Aa.getCell(8).value = j(ta[za]);
F(Aa, ka); oa++;
});
var ua = oa - 1, va = ha.getRow(oa++); va.getCell(1).value = "D"; va.getCell(2).value = "DEMANDA PROVÁVEL"; H(ga, va, 7, "SUM(G" + qa + ":G" + ua + ")", ma.D, o); va.font = { bold: true }; F(va, ka, t);
ga.demanda = { primeira: qa, ultima: ua, total: oa - 1, D: ma.D };
oa++;
G(ha, oa++, ka, "Fornecimento e padrão de entrada");
var wa = ra.entrada, xa = [["Carga instalada (kW)", ra.cargaInstalada_kW, o], ["Demanda provável do motor (kVA)", ra.demanda_kVA, o], ["Tipo de fornecimento", ra.tipo || "não verificado", null], ["Motivo", ra.motivoTipo, null]];
if (wa) xa = xa.concat([["Faixa", wa.faixa + " (" + wa.tabela + ")", null], ["Disjuntor da entrada (A)", wa.disjuntor_A, q], ["Condutor (mm²)", wa.condutor_mm2, "0.0"], ["Eletroduto PVC (mm)", wa.eletrodutoPVC_mm, q], ["Aterramento Cu nu (mm²)", wa.aterramento_mm2, "0.0"], ["Hastes", wa.hastes, q], ["Condutor de proteção (mm²)", wa.pe_mm2, "0.0"]]);
xa.forEach(function (ya) { var za = ha.getRow(oa++); za.getCell(1).value = ya[0]; ha.mergeCells(za.number, 1, za.number, 3); za.getCell(1).font = { bold: true }; var Aa = za.getCell(4); ha.mergeCells(za.number, 4, za.number, 8); if (ya[2]) { Aa.value = ya[1]; Aa.numFmt = ya[2]; Aa.alignment = { horizontal: "left" }; } else Aa.value = j(ya[1]); for (var Ba = 1; Ba <= 8; Ba++) za.getCell(Ba).border = z(); });
return ha;
}
function O(da, ea, fa, ga) {
var ha = da.addWorksheet("Eletrodutos e fiação"), ia = c(), ja = 8, ka = d();
D(ha, [26, 12, 12, 12, 16, 16, 14, 18]);
var la = E(ha, "Eletrodutos e fiação", ja, fa);
G(ha, la++, ja, "Eletrodutos (trechos iguais agrupados) — DN pelo número de condutores: " + ia.OCUPACAO.fonte);
var ma = ha.getRow(la++); ["Circuitos", "Trechos", "Metros", "Condutores", "Seção maior (mm²)", "DN mínimo (ficha)", "DN no modelo", "Situação"].forEach(function (Ha, Ia) { ma.getCell(Ia + 1).value = Ha; }); C(ma);
var na = ea.grafo && ea.grafo.trechos ? ea.grafo.trechos : {}, oa = {}, pa = [];
Object.keys(ea.eletrodutos).forEach(function (Ha) { var Ia = ea.eletrodutos[Ha], Ja = [Ia.circuitos.join(","), Ia.condutores, Ia.secaoMaior, Ia.dnMinimo, Ia.dn, Ia.lotado ? 1 : 0].join("|"), Ka = oa[Ja]; if (!Ka) { Ka = oa[Ja] = { e: Ia, n: 0, m: 0 }; pa.push(Ja); } Ka.n++; Ka.m += na[Ha] ? na[Ha].comprimento : 0; });
var qa = la;
pa.forEach(function (Ha) { var Ia = oa[Ha], Ja = Ia.e, Ka = ha.getRow(la++); Ka.getCell(1).value = Ja.circuitos.join(", "); I(Ka, 2, Ia.n, q); I(Ka, 3, Ia.m, o); I(Ka, 4, Ja.condutores, q); I(Ka, 5, Ja.secaoMaior, "0.0"); Ka.getCell(6).value = Ja.dnMinimo == null ? "não cabe em DN 32" : Ja.dnMinimo; I(Ka, 7, Ja.dn, q); Ka.getCell(8).value = Ja.lotado ? "LOTADO" : "atende"; F(Ka, ja, Ja.lotado ? v : null); });
var ra = la - 1, sa = ha.getRow(la++), ta = 0, ua = 0; pa.forEach(function (Ha) { ta += oa[Ha].n; ua += oa[Ha].m; });
sa.getCell(1).value = "TOTAL"; H(ga, sa, 2, "SUM(B" + qa + ":B" + ra + ")", ta, q); H(ga, sa, 3, "SUM(C" + qa + ":C" + ra + ")", ua, o); sa.font = { bold: true }; F(sa, ja, t);
ga.eletrodutos = { primeira: qa, ultima: ra, trechos: ta, metros: ua };
la++;
G(ha, la++, ja, "Metros de eletroduto por DN (do modelo)");
var va = ha.getRow(la++); ["DN (mm)", "Metros"].forEach(function (Ha, Ia) { va.getCell(Ia + 1).value = Ha; }); C(va);
var wa = {}; pa.forEach(function (Ha) { var Ia = oa[Ha]; wa[Ia.e.dn] = (wa[Ia.e.dn] || 0) + Ia.m; });
Object.keys(wa).sort(function (Ha, Ia) { return Ha - Ia; }).forEach(function (Ha) { var Ia = ha.getRow(la++); I(Ia, 1, Number(Ha), q); H(ga, Ia, 2, "SUMIFS(C" + qa + ":C" + ra + ",G" + qa + ":G" + ra + ",A" + Ia.number + ")", wa[Ha], o); F(Ia, 2); });
la++;
G(ha, la++, ja, "Fiação — metros por seção e cor (inclui sobras nos pontos e no quadro; cores: " + ka.CORES.fonte + ")");
var xa = ka.cabos(ea), ya = xa.some(function (Ha) { return Ha.metros1kv > 0; }), za = ya ? 6 : 5;
var Aa = ha.getRow(la++); ["Seção (mm²)", "Cor", "Metros", "Dos quais estimados (m)", "Circuitos"].concat(ya ? ["Dos quais 0,6/1 kV (m)"] : []).forEach(function (Ha, Ia) { Aa.getCell(Ia + 1).value = Ha; }); C(Aa);
var Ba = la;
xa.forEach(function (Ha) { var Ia = ha.getRow(la++); I(Ia, 1, Ha.secao, "0.0"); Ia.getCell(2).value = Ha.nome ? Ha.nome + " — " + Ha.cor : Ha.cor; I(Ia, 3, Ha.metros, o); I(Ia, 4, Ha.estimado, o); Ia.getCell(5).value = Ha.circuitos.join(", "); if (ya) I(Ia, 6, Ha.metros1kv, o); F(Ia, za, Ha.estimado > 0 ? w : null); });
var Ca = la - 1, Da = ha.getRow(la++), Ea = xa.reduce(function (Ha, Ia) { return Ha + Ia.metros; }, 0);
Da.getCell(1).value = "TOTAL"; H(ga, Da, 3, "SUM(C" + Ba + ":C" + Ca + ")", Ea, o); Da.font = { bold: true }; F(Da, za, t);
ga.fiacao = { primeira: Ba, ultima: Ca, total: Ea };
la++;
G(ha, la++, ja, "Total por seção (m)");
var Fa = ha.getRow(la++); ["Seção (mm²)", "Metros"].forEach(function (Ha, Ia) { Fa.getCell(Ia + 1).value = Ha; }); C(Fa);
var Ga = {}; xa.forEach(function (Ha) { Ga[Ha.secao] = (Ga[Ha.secao] || 0) + Ha.metros; });
Object.keys(Ga).sort(function (Ha, Ia) { return Ha - Ia; }).forEach(function (Ha) { var Ia = ha.getRow(la++); I(Ia, 1, Number(Ha), "0.0"); H(ga, Ia, 2, "SUMIFS(C" + Ba + ":C" + Ca + ",A" + Ba + ":A" + Ca + ",A" + Ia.number + ")", Ga[Ha], o); F(Ia, 2); });
return ha;
}
function P(da, ea, fa, ga, ha) {
var ia = da.addWorksheet("Lista de materiais"), ja = 10;
D(ia, [58, 8, 13, 14, 13, 30, 14, 14, 44, 38]);
var ka = E(ia, "Lista de materiais", ja, ga);
var la = ia.getRow(ka++); ["Item", "Un.", "Quantidade", "Código SINAPI", "Situação", "Origem", "Preço unit. (R$)", "Total (R$)", "Fonte do preço", "Observação"].forEach(function (sa, ta) { la.getCell(ta + 1).value = sa; }); C(la);
var ma = ka, na = 0, oa = 0;
fa.forEach(function (sa) {
var ta = ia.getRow(ka); ta.getCell(1).value = j(sa.item); ta.getCell(1).alignment = { wrapText: true, vertical: "top" }; ta.getCell(2).value = sa.unidade; I(ta, 3, sa.quantidade === null ? "a definir" : sa.quantidade, o);
ta.getCell(4).value = sa.codigo || (sa.incluso ? "-" : "pendente"); ta.getCell(5).value = sa.incluso ? "já incluso" : sa.situacao === "ok" ? "ok" : (sa.situacao === "provisório" ? "provisório — cotar" : "PENDENTE"); ta.getCell(6).value = j(sa.origem);
if (k(sa.preco)) { I(ta, 7, sa.preco, o); H(ha, ta, 8, "C" + ka + "*G" + ka, sa.quantidade * sa.preco, o); oa++; } else { ta.getCell(7).value = "-"; ta.getCell(8).value = "-"; }
ta.getCell(9).value = j(sa.fontePreco); ta.getCell(10).value = j([sa.observacao, sa.motivo].filter(Boolean).join(" — ")); ta.getCell(9).alignment = ta.getCell(10).alignment = { wrapText: true, vertical: "top" };
if (!sa.codigo && !sa.incluso) na++;
F(ta, ja, sa.situacao === "pendente" ? v : (sa.situacao === "provisório" ? y : null)); ka++;
});
var pa = ka - 1;
if (oa) { var qa = ia.getRow(ka++); qa.getCell(1).value = "TOTAL com preço"; H(ha, qa, 8, "SUM(H" + ma + ":H" + pa + ")", fa.reduce(function (sa, ta) { return sa + (k(ta.preco) ? ta.quantidade * ta.preco : 0); }, 0), o); qa.font = { bold: true }; F(qa, ja, t); }
ka++;
ia.mergeCells(ka, 1, ka, ja);
var ra = ia.getCell(ka, 1); ra.value = "Código SINAPI MG 06/2026 conferido na base; item sem composição = PENDENTE (nunca inventado); \"provisório\" = composição de maior preço da mesma família, cotar com o fornecedor. O cabo é do projeto de circuitos; eletroduto, caixas, dispositivos e quadro vêm do modelo 3D: nada é cobrado duas vezes. Preço: o do Orçamento do modelo (esta planilha só traz preço quando informado).";
ra.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; ra.alignment = { wrapText: true, vertical: "top" }; ia.getRow(ka).height = 44;
ha.materiais = { primeira: ma, ultima: pa, linhas: fa.length, semCodigo: na };
ia.views = [{ state: "frozen", ySplit: 5 }];
return ia;
}
function Q(da, ea, fa) {
var ga = da.addWorksheet("Pendências"), ha = 4;
D(ga, [6, 12, 110, 10]);
var ia = E(ga, "Pendências e itens sem fonte", ha, fa);
var ja = ga.getRow(ia++); ["Nº", "Gravidade", "Pendência", "Seção do memorial"].forEach(function (ka, la) { ja.getCell(la + 1).value = ka; }); C(ja);
ea.forEach(function (ka, la) { var ma = ga.getRow(ia++); I(ma, 1, la + 1, q); ma.getCell(2).value = ka.nivel === "vermelho" ? "VERMELHO" : "amarelo"; ma.getCell(3).value = j(ka.texto); ma.getCell(3).alignment = { wrapText: true, vertical: "top" }; ma.getCell(4).value = ka.secao; F(ma, ha, ka.nivel === "vermelho" ? v : w); if (ka.nivel === "vermelho") ma.getCell(2).font = { bold: true, color: { argb: x } }; });
if (!ea.length) ga.getRow(ia).getCell(3).value = "Nenhuma pendência registrada.";
return ga;
}
function R(da) { var ea = e(); return ea && ea.simQ ? ea.simQ(da) : (da == null ? "não conferido" : (da ? "atende" : "NÃO atende")); }
function S(da) { return da === false ? v : (da == null ? w : null); }
function T(da, ea, fa) { var ga = da.getRow(ea); fa.forEach(function (ha, ia) { ga.getCell(ia + 1).value = ha; }); C(ga); return ea + 1; }
function U(da, ea, fa, ga) {
var ha = da.addWorksheet("Quadro de cargas"), ia = 18;
D(ha, [8, 7, 34, 10, 9, 12, 12, 8, 11, 11, 11, 9, 10, 9, 7, 9, 10, 44]);
var ja = E(ha, "Quadros de cargas (projeto importado do QiBuilder)", ia, fa);
ga.cargas = {};
ea.quadros.forEach(function (ka) {
G(ha, ja++, ia, "Quadro " + ka.nome + (ka.alimentadoPor ? " — alimentado pelo " + ka.alimentadoPor : " — raiz da cascata") + (ka.demanda ? " · demanda " + String(ka.demanda.totalKVA).replace(".", ",") + " kVA (QiBuilder)" : " · demanda PENDENTE"));
ja = T(ha, ja, ["Quadro", "Circ.", "Descrição", "Esquema", "Tensão (V)", "Potência (VA)", "Potência (W)", "Fases", "R (W)", "S (W)", "T (W)", "IB (A)", "Seção (mm²)", "Disj. (A)", "Curva", "Icn (kA)", "ΔV parc. (%)", "Observação do OrçaPRO"]);
var la = ja, ma = { 6: 0, 7: 0, 9: 0, 10: 0, 11: 0 };
ka.circuitos.forEach(function (qa) {
var ra = ha.getRow(ja++), sa = qa.problemas.some(function (ta) { return ta.nivel !== "aviso"; });
ra.getCell(1).value = ka.nome; ra.getCell(2).value = String(qa.numero); ra.getCell(3).value = j(qa.nome + (qa.reserva ? " (reserva)" : "")); ra.getCell(4).value = qa.esquema; I(ra, 5, qa.tensaoV, q);
I(ra, 6, qa.va, o); I(ra, 7, qa.w, o); ra.getCell(8).value = qa.fases || "-"; I(ra, 9, qa.R || 0, o); I(ra, 10, qa.S || 0, o); I(ra, 11, qa.T || 0, o);
I(ra, 12, qa.dim.ib, o); I(ra, 13, qa.dim.secao, "0.0"); I(ra, 14, qa.dim.In, q); ra.getCell(15).value = qa.dim.curva || "-"; I(ra, 16, qa.dim.icnKA, "0.0"); I(ra, 17, qa.dim.dvParcial, o);
ra.getCell(18).value = j(qa.problemas.length ? qa.problemas.map(function (ta) { return ta.texto; }).join(" ") : "sem observação");
ma[6] += qa.va || 0; ma[7] += qa.w || 0; ma[9] += qa.R || 0; ma[10] += qa.S || 0; ma[11] += qa.T || 0;
F(ra, ia, sa ? v : (qa.problemas.length ? w : null));
});
var na = ja - 1, oa = ha.getRow(ja++), pa = { 6: ka.total.va, 7: ka.total.w, 9: ka.total.R, 10: ka.total.S, 11: ka.total.T };
oa.getCell(1).value = ka.nome; oa.getCell(3).value = "TOTAL " + ka.nome; oa.font = { bold: true };
[6, 7, 9, 10, 11].forEach(function (qa) { var ra = m(qa); if (Math.abs(ma[qa] - pa[qa]) < 0.6) H(ga, oa, qa, "SUM(" + ra + la + ":" + ra + na + ")", pa[qa], o); else I(oa, qa, pa[qa], o); });
oa.getCell(18).value = "desequilíbrio entre fases " + String(ka.desequilibrioPct).replace(".", ",") + " %";
F(oa, ia, t); ga.cargas[ka.nome] = { primeira: la, ultima: na, total: oa.number };
ja++;
});
ha.views = [{ state: "frozen", ySplit: 4 }];
return ha;
}
function V(da, ea, fa, ga) {
var ha = da.addWorksheet("Circuitos"), ia = c(), ja = 16, ka = String(ia.COORD.i2.valor).replace(".", ",");
D(ha, [8, 7, 34, 9, 8, 10, 8, 8, 12, 10, 10, 11, 11, 13, 12, 14]);
var la = E(ha, "Dimensionamento circuito a circuito — conferência do OrçaPRO (" + ia.n5410(ia.COORD.item) + ")", ja, fa);
la = T(ha, la, ["Quadro", "Circ.", "Descrição", "IB (A)", "In (A)", "Seção (mm²)", "Método", "Carreg.", "Iz tabela (A)", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + ka + "·Iz", "ΔV parc. (%)", "ΔV ≤ limite"]);
var ma = la;
ea.quadros.forEach(function (oa) { oa.circuitos.forEach(function (pa) {
var qa = ha.getRow(la), ra = pa.dim.cap, sa = pa.conf;
qa.getCell(1).value = oa.nome; qa.getCell(2).value = String(pa.numero); qa.getCell(3).value = j(pa.nome + (pa.reserva ? " (reserva — sem carga definida, não conferido)" : ""));
I(qa, 4, pa.dim.ib, o); I(qa, 5, pa.dim.In, q); I(qa, 6, pa.dim.secao, "0.0"); qa.getCell(7).value = ra ? ra.ref : (pa.dim.metodo || "-"); I(qa, 8, ra ? ra.n : null, q);
I(qa, 9, ra ? ra.izTabela : null, o); I(qa, 10, pa.dim.fcaLido, o);
if (ra) { var ta = ra.izTabela * ra.fca * ra.paralelos; if (Math.abs(ta - ra.iz) < 0.06) H(ga, qa, 11, "I" + la + "*J" + la + (ra.paralelos > 1 ? "*" + ra.paralelos : ""), ra.iz, o); else I(qa, 11, ra.iz, o); } else I(qa, 11, null);
qa.getCell(12).value = R(sa.ibIn); qa.getCell(13).value = R(sa.inIz); qa.getCell(14).value = R(sa.i2); I(qa, 15, pa.dim.dvParcial, o);
qa.getCell(16).value = pa.alimentador ? "alimentador: sem limite aplicado" : R(sa.dv);
var ua = pa.reserva ? null : ([sa.ibIn, sa.inIz].concat(pa.alimentador ? [] : [sa.dv]).some(function (va) { return va === false; }) ? false : ([sa.ibIn, sa.inIz].some(function (va) { return va == null; }) ? null : true));
F(qa, ja, pa.reserva ? null : S(ua)); la++;
}); });
ga.circuitos = { primeira: ma, ultima: la - 1 };
la++; ha.mergeCells(la, 1, la, ja);
var na = ha.getCell(la, 1);
na.value = j("Iz = Iz(" + ia.T36.item + " / " + ia.T38.item + ") × FCA lido do QiBuilder × condutores em paralelo. " + ia.COORD.texto + "; b) só conferida para disjuntor (" + ia.COORD.i2.fonte + "). Limite de queda no circuito terminal: " + ia.QUEDA.terminal_pct + " % (" + ia.n5410(ia.QUEDA.item) + "). \"não conferido\" = sem dado no arquivo ou sem valor conferido na tabela: não atesta nada.");
na.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; na.alignment = { wrapText: true, vertical: "top" }; ha.getRow(la).height = 54;
ha.views = [{ state: "frozen", xSplit: 3, ySplit: 5 }];
return ha;
}
function W(da, ea, fa, ga) {
var ha = da.addWorksheet("Demanda"), ia = 5;
D(ha, [10, 52, 16, 10, 16]);
var ja = E(ha, "Demanda — relatórios \"Cálculo da demanda\" do QiBuilder", ia, fa);
ga.demanda = {};
ea.quadros.forEach(function (ka) {
G(ha, ja++, ia, ka.nome + (ka.demanda ? " — fonte: " + ka.demanda.fonte : " — demanda PENDENTE (o arquivo não trouxe o relatório; não se usa a conta da CEMIG para residência)"));
if (!ka.demanda) { var la = ha.getRow(ja++); la.getCell(1).value = ka.nome; la.getCell(2).value = "PENDENTE"; F(la, ia, v); ja++; return; }
ja = T(ha, ja, ["Quadro", "Tipo de carga", "Instalada (kVA)", "FD (%)", "Demanda (kVA)"]);
var ma = ja, na = 0;
ka.demanda.linhas.forEach(function (pa) { var qa = ha.getRow(ja); qa.getCell(1).value = ka.nome; qa.getCell(2).value = j(pa.tipo); I(qa, 3, pa.instaladaKVA, o); I(qa, 4, pa.fdPct, o);
if (Math.abs(pa.instaladaKVA * pa.fdPct / 100 - pa.demandaKVA) < 0.011) H(ga, qa, 5, "ROUND(C" + ja + "*D" + ja + "/100,2)", pa.demandaKVA, o); else I(qa, 5, pa.demandaKVA, o);
na += pa.demandaKVA; F(qa, ia); ja++; });
var oa = ha.getRow(ja++); oa.getCell(1).value = ka.nome; oa.getCell(2).value = "TOTAL (relatório)"; oa.font = { bold: true };
if (ka.demanda.linhas.length && Math.abs(na - ka.demanda.totalKVA) < 0.011) H(ga, oa, 5, "SUM(E" + ma + ":E" + (ja - 2) + ")", ka.demanda.totalKVA, o); else I(oa, 5, ka.demanda.totalKVA, o);
F(oa, ia, t); ga.demanda[ka.nome] = ka.demanda.totalKVA; ja++;
});
return ha;
}
function X(da, ea, fa, ga) {
var ha = da.addWorksheet("Alimentadores"), ia = c(), ja = 15, ka = String(ia.COORD.i2.valor).replace(".", ",");
D(ha, [12, 16, 10, 11, 13, 20, 12, 10, 12, 10, 10, 12, 12, 13, 11]);
var la = E(ha, "Alimentadores dos quadros em cascata (conferidos pela demanda)", ja, fa);
la = T(ha, la, ["Quadro alimentado", "Sai de", "Esquema", "Seção (mm²)", "Comprimento (m)", "Disjuntor", "Demanda (kVA)", "IB (A)", "Método", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + ka + "·Iz", "ΔV parc. (%)"]);
ea.quadros.forEach(function (ma) {
var na = ma.alimentador; if (!na) return;
var oa = ha.getRow(la++), pa = na.cap;
oa.getCell(1).value = ma.nome; oa.getCell(2).value = na.de; oa.getCell(3).value = na.esquema; I(oa, 4, na.secao, "0.0"); I(oa, 5, na.comprimento, o); oa.getCell(6).value = j(na.disjuntor.nome || "-");
I(oa, 7, ma.demanda ? ma.demanda.totalKVA : "PENDENTE", o); I(oa, 8, na.ib, o); oa.getCell(9).value = pa ? pa.ref + ", " + pa.n + " carreg." : "-"; I(oa, 10, na.fcaLido, o); I(oa, 11, pa ? pa.iz : null, o);
oa.getCell(12).value = R(na.conf.ibIn); oa.getCell(13).value = R(na.conf.inIz); oa.getCell(14).value = R(na.conf.i2); I(oa, 15, na.dvParcial, o);
F(oa, ja, S([na.conf.ibIn, na.conf.inIz].some(function (qa) { return qa === false; }) ? false : ([na.conf.ibIn, na.conf.inIz].some(function (qa) { return qa == null; }) ? null : true)));
});
return ha;
}
function Y(da, ea, fa, ga) {
var ha = da.addWorksheet("Curto-circuito"), ia = 8, ja = ea.curto, ka = c();
D(ha, [22, 26, 14, 14, 16, 14, 14, 44]);
var la = E(ha, "Curto-circuito, capacidade de interrupção e seletividade", ia, fa);
if (!ja) { ha.getRow(la).getCell(1).value = "Curto-circuito não calculado (motor js/qibeletrica.js não carregou): NÃO CONFERIDO."; return ha; }
var ma = ha.getRow(la++); ma.getCell(1).value = "Icc presumida no ponto de entrega (kA)"; ha.mergeCells(ma.number, 1, ma.number, 3); ma.getCell(1).font = { bold: true };
if (ja.icc0kA == null) { ma.getCell(4).value = "NÃO INFORMADA — capacidade de interrupção NÃO CONFERIDA (sem valor padrão)"; ha.mergeCells(ma.number, 4, ma.number, ia); F(ma, ia, v); }
else { I(ma, 4, ja.icc0kA, o); ma.getCell(5).value = "VL = " + ja.VL + " V; Zs = " + String(Math.round(ja.Zs * 1e5) / 100).replace(".", ",") + " mΩ"; F(ma, 5); }
la++;
G(ha, la++, ia, "Icc por quadro — Icc máx = c · VL / (√3 · √(Zs² + ΣR²)), c = " + (ja.cMax || 1) + " (IEC 60909-0), reatância do cabo desprezada (lado seguro); r: " + ka.FONTES.LAPP);
la = T(ha, la, ["Quadro", "Alimentado por", "Seção (mm²)", "Comprimento (m)", "R20 trecho (mΩ)", "Icc máx (kA)", "Icc trifásica a 70 °C (informativa) (kA)", "Observação"]);
ja.quadros.forEach(function (na) { var oa = ha.getRow(la++); oa.getCell(1).value = na.nome; oa.getCell(2).value = na.pai; I(oa, 3, na.trecho.S || null, "0.0"); I(oa, 4, na.trecho.L || null, o); I(oa, 5, Math.round(na.trecho.Rmin * 1e6) / 1000, p);
I(oa, 6, na.iccMaxKA == null ? "não calculada" : n(na.iccMaxKA), o); I(oa, 7, na.iccTrif70KA == null ? "não calculada" : n(na.iccTrif70KA), o); oa.getCell(8).value = j(na.trecho.nota || ""); F(oa, ia, na.iccMaxKA == null ? w : null); });
la++;
G(ha, la++, ia, "Capacidade de interrupção (Icn ≥ Icc máx no ponto, " + ka.n5410("5.3.5.5.1") + ")");
la = T(ha, la, ["Onde", "Dispositivo", "In (A)", "Icn (kA)", "Icc máx (kA)", "Situação"]);
ja.dispositivos.forEach(function (na) { var oa = ha.getRow(la++); oa.getCell(1).value = na.onde; oa.getCell(2).value = na.o; I(oa, 3, na.In, q); I(oa, 4, na.capKA, "0.0"); I(oa, 5, na.iccKA == null ? null : n(na.iccKA), o); oa.getCell(6).value = R(na.ok); F(oa, 6, S(na.ok)); });
la++;
G(ha, la++, ia, "Seletividade amperimétrica básica (condição necessária, não suficiente; a completa pede as curvas do fabricante)");
la = T(ha, la, ["Quadro", "Disjuntor de montante", "In montante (A)", "Maior a jusante", "In (A)", "Situação"]);
ja.seletividade.forEach(function (na) { var oa = ha.getRow(la++); oa.getCell(1).value = na.quadro; oa.getCell(2).value = j(na.montante || "-"); I(oa, 3, na.inMontante, q); oa.getCell(4).value = na.maiorJusante.nome; I(oa, 5, na.maiorJusante.In, q); oa.getCell(6).value = R(na.ok); F(oa, 6, S(na.ok)); });
ga.curto = { dispositivos: ja.dispositivos.length, icc0: ja.icc0kA };
return ha;
}
function Z(da, ea, fa, ga) {
var ha = da.addWorksheet("Eletrodutos e fiação"), ia = 6, ja = ea.ocupacao || {}, ka = ea.cabos || {}, la = c();
D(ha, [12, 10, 34, 16, 16, 16]);
var ma = E(ha, "Eletrodutos (ocupação) e cabos", ia, fa);
G(ha, ma++, ia, "Ocupação dos eletrodutos de PVC — DN mínimo pelo número de condutores: " + la.OCUPACAO.fonte);
[["Com fiação roteada", ja.n], ["Atendem o DN mínimo", ja.ok], ["Abaixo do mínimo", h(ja.ruim).length], ["Fora da ficha (não conferidos)", ja.fora], ["Sem fiação roteada (não conferidos)", ja.semFio]].forEach(function (qa) {
var ra = ha.getRow(ma++); ra.getCell(1).value = qa[0]; ha.mergeCells(ra.number, 1, ra.number, 3); I(ra, 4, ja.conferido ? qa[1] : "não conferido", q); F(ra, 4); });
h(ja.ruim).forEach(function (qa) { var ra = ha.getRow(ma++); ra.getCell(1).value = j(qa); ha.mergeCells(ra.number, 1, ra.number, ia); F(ra, ia, v); });
ma++;
G(ha, ma++, ia, "Cabos por seção — medido nos condutos do projeto, ESTIMADO nos pontos sem eletroduto (critério RA), alimentadores pelo comprimento do QiBuilder");
ma = T(ha, ma, ["Seção (mm²)", "Medido (m)", "Estimado (m)", "Alimentadores (m)", "Total (m)"]);
var na = ma, oa = Object.keys(ka.porSecao || {}).map(Number).sort(function (qa, ra) { return qa - ra; });
oa.forEach(function (qa) { var ra = ka.porSecao[qa], sa = ha.getRow(ma); I(sa, 1, qa, "0.0"); I(sa, 2, n(ra.medido), o); I(sa, 3, n(ra.estimado), o); I(sa, 4, n(ra.alimentadores), o);
H(ga, sa, 5, "B" + ma + "+C" + ma + "+D" + ma, n(ra.medido) + n(ra.estimado) + n(ra.alimentadores), o); F(sa, 5, ra.estimado > 0 ? w : null); ma++; });
var pa = ha.getRow(ma++); pa.getCell(1).value = "TOTAL"; pa.font = { bold: true };
[2, 3, 4, 5].forEach(function (qa) { var ra = m(qa), sa = 0; oa.forEach(function (ta) { var ua = ka.porSecao[ta]; sa += qa === 2 ? n(ua.medido) : (qa === 3 ? n(ua.estimado) : (qa === 4 ? n(ua.alimentadores) : n(ua.medido) + n(ua.estimado) + n(ua.alimentadores))); }); H(ga, pa, qa, "SUM(" + ra + na + ":" + ra + (ma - 2) + ")", sa, o); });
F(pa, 5, t); ga.fiacao = { total: ka.medido + ka.estimado + ka.alimentadores };
ma++;
G(ha, ma++, ia, "Cabo por circuito (terminais)");
ma = T(ha, ma, ["Quadro", "Circ.", "Descrição", "Seção (mm²)", "Medido (m)", "Estimado (m)"]);
ea.circuitos.forEach(function (qa) { if (!qa.cabo) return; var ra = ha.getRow(ma++); ra.getCell(1).value = qa.quadro; ra.getCell(2).value = String(qa.numero); ra.getCell(3).value = j(qa.nome); I(ra, 4, qa.dim.secao, "0.0"); I(ra, 5, qa.cabo.medido, o); I(ra, 6, qa.cabo.estimado, o); F(ra, ia, qa.cabo.estimado > 0 ? w : null); });
return ha;
}
function _(da, ea, fa) {
var ga = da.addWorksheet("Quantitativos"), ha = 4, ia = ea.quantitativos || {};
D(ga, [26, 70, 14, 10]);
var ja = E(ga, "Quantitativos do projeto (medidos no traçado, sem perdas)", ha, fa);
ja = T(ga, ja, ["Grupo", "Item", "Quantidade", "Unidade"]);
var ka = { luminarias: "Luminárias", tomadas: "Tomadas e força", comandos: "Interruptores e comandos", caixas: "Caixas de passagem", eletrodutos: "Eletrodutos", eletrocalhas: "Eletrocalhas", acessoriosEletrocalha: "Acessórios de eletrocalha" };
Object.keys(ka).forEach(function (la) { var ma = ia[la] || {}; Object.keys(ma).sort().forEach(function (na) { var oa = ga.getRow(ja++); oa.getCell(1).value = ka[la]; oa.getCell(2).value = j(na); I(oa, 3, n(ma[na]), /^eletro(dutos|calhas)$/.test(la) ? o : q); oa.getCell(4).value = /^eletro(dutos|calhas)$/.test(la) ? "m" : "un"; F(oa, ha); }); });
ja++; ga.mergeCells(ja, 1, ja, ha); ga.getCell(ja, 1).value = "Códigos SINAPI: no orçamento do modelo, depois de \"Colocar no modelo\" (nenhum código é atribuído aqui — nunca inventado). Cabos: aba \"Eletrodutos e fiação\".";
ga.getCell(ja, 1).font = { italic: true, size: 9, color: { argb: "FF64748B" } };
return ga;
}
function $(da, ea) {
if (!da || !da.ok || !h(da.circuitos).length) return { ok: false, motivo: da && da.motivo ? da.motivo : "Sem circuitos no projeto importado.", workbook: null, abas: [], avisos: [], formulas: 0 };
var fa = ea.ExcelJS || g(), ga = e();
if (!fa) return { ok: false, motivo: "Biblioteca ExcelJS indisponível.", workbook: null, abas: [], avisos: [], formulas: 0 };
var ha = new fa.Workbook(), ia = { formulas: 0 }, ja = [];
ha.creator = "OrçaPRO — ElePlanilhas"; ha.created = new Date();
var ka = ga.pendencias(da, ea);
U(ha, da, ea, ia); V(ha, da, ea, ia); W(ha, da, ea, ia); X(ha, da, ea, ia); Y(ha, da, ea, ia); Z(ha, da, ea, ia); _(ha, da, ea); Q(ha, ka, ea);
return { ok: true, workbook: ha, abas: ha.worksheets.map(function (la) { return la.name; }), avisos: ja, formulas: ia.formulas, materiais: [], pendencias: ka, detalhes: ia };
}
function aa(da, ea) {
ea = ea || {};
if (da && da.cascata) return $(da, ea);
if (!da || !da.ok || !h(da.circuitos).length) return { ok: false, motivo: da && da.motivo ? da.motivo : "Sem circuitos analisados: rode \"Circuitos e quadro\" antes das planilhas.", workbook: null, abas: [], avisos: [], formulas: 0 };
var fa = ea.ExcelJS || g(), ga = e();
if (!fa) return { ok: false, motivo: "Biblioteca ExcelJS indisponível.", workbook: null, abas: [], avisos: [], formulas: 0 };
var ha = new fa.Workbook(), ia = { formulas: 0 }, ja = [], ka = ea.materiais || K(da, ea);
ha.creator = "OrçaPRO — ElePlanilhas"; ha.created = new Date();
var la = {}; Object.keys(ea).forEach(function (na) { la[na] = ea[na]; }); la.materiais = ka;
var ma = ga.pendencias(da, la);
L(ha, da, ea, ia); M(ha, da, ea, ia); N(ha, da, ea, ia); O(ha, da, ea, ia); P(ha, da, ka, ea, ia); Q(ha, ma, ea);
if (ia.materiais.semCodigo) ja.push(ia.materiais.semCodigo + " linha(s) da lista de materiais sem código SINAPI (pendente).");
return { ok: true, workbook: ha, abas: ha.worksheets.map(function (na) { return na.name; }), avisos: ja, formulas: ia.formulas, materiais: ka, pendencias: ma, detalhes: ia };
}
function ba(da, ea) {
var fa = aa(da, ea);
if (!fa.ok) return Promise.reject(new Error(fa.motivo));
return fa.workbook.xlsx.writeBuffer();
}
var ca = { VERSAO: 1, gerar: aa, escrever: ba, materiais: K, _xl: g };
a.ElePlanilhas = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
