/*RA:fd1b5f0248c5fe1c7a5b3269766bb059:ae3c4b686d0bfac497145a6c3d1cd6f1*/
(function (a) {
"use strict";
var b = "#,##0.00", c = "#,##0.000", d = "#,##0.0000", e = "#,##0";
var f = "FF0F2740", g = "FFFFFFFF", h = "FFEFF3F8", i = "FFFFF7CC", j = "FFFBEFED", k = "FFFBF6EA", l = "FFA3352B";
var m = "não verificado";
function n(ba) { return typeof ba === "number" && isFinite(ba); }
function o(ba) { return Array.isArray(ba) ? ba : []; }
function p(ba) { return o(ba).filter(function (ca) { return ca && typeof ca === "object" && !Array.isArray(ca); }); }
function q(ba) { return ba && typeof ba === "object" && !Array.isArray(ba) ? ba : {}; }
function r(ba) { var ca = ba == null ? "" : String(ba); return /\b(undefined|NaN|null|Infinity)\b/.test(ca) ? ca.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]") : ca; }
function s(ba, ca) { return n(ba) && n(ca) && Math.abs(ba - ca) <= Math.abs(ca) * 1e-6 + 1e-12; }
function t(ba) { return ba === "ok" ? "OK" : (ba === "reprovado" ? "NÃO ATENDE" : (ba === "pendente" ? "PENDENTE" : (ba === "sem_preco_uf" ? "SEM PREÇO NA UF" : m))); }
function u(ba) { ba = q(ba); return ba.tipo === "primaria" ? "primária" : (ba.tipo === "secundaria" ? "secundária" : "não informado"); }
function v(ba) { ba = q(ba); return ba.chave || ba.norma ? r([ba.norma, ba.edicao ? "ed. " + ba.edicao : "", ba.tabela ? "tab. " + ba.tabela : "", ba.pagina ? "p. " + ba.pagina : ""].filter(Boolean).join(", ") + " (" + u(ba) + ")") : ""; }
function w(ba) { var ca = ""; while (ba > 0) { var da = (ba - 1) % 26; ca = String.fromCharCode(65 + da) + ca; ba = Math.floor((ba - 1) / 26); } return ca; }
function x(ba) {
if (a[ba]) return a[ba];
if (typeof require === "function") {
if (/^Hid/.test(ba)) { try { return require("./" + ba.toLowerCase() + ".js"); } catch (ca) { return null; } }
try { return require(ba.toLowerCase()); } catch (ca) {}
try { return require("C:/Users/USER/RA-Gestao-Obras/node_modules/" + ba.toLowerCase()); } catch (ca) {}
}
return null;
}
function y() { var ba = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: ba, left: ba, bottom: ba, right: ba }; }
function z(ba) {
ba.eachCell(function (ca) {
ca.font = { bold: true, color: { argb: g }, size: 10 };
ca.fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } };
ca.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
ca.border = y();
});
ba.height = 32;
}
function A(ba, ca, da) {
ba.mergeCells(1, 1, 1, da);
var ea = ba.getCell(1, 1); ea.value = ca; ea.font = { bold: true, size: 14, color: { argb: f } };
ba.getRow(1).height = 24;
}
function B(ba, ca, da, ea) {
if (!ea) return ca;
ba.mergeCells(ca, 1, ca, da);
var fa = ba.getCell(ca, 1); fa.value = "TABELAS DE TESTE — NÃO É NORMA — não usar como memorial nem como planilha de projeto";
fa.font = { bold: true, color: { argb: l }, size: 11 };
fa.fill = { type: "pattern", pattern: "solid", fgColor: { argb: j } };
fa.alignment = { horizontal: "center" };
return ca + 1;
}
function C(ba, ca) { ca.forEach(function (da, ea) { ba.getColumn(ea + 1).width = da; }); }
function D(ba, ca, da) {
for (var ea = 1; ea <= da; ea++) {
var fa = ba.getCell(ea); fa.border = y();
if (ca === "reprovado") fa.fill = { type: "pattern", pattern: "solid", fgColor: { argb: j } };
else if (ca === "pendente" || ca === "sem_preco_uf") fa.fill = { type: "pattern", pattern: "solid", fgColor: { argb: k } };
}
}
function E(ba, ca, da, ea) {
var fa = ba.getCell(ca);
if (n(da)) { fa.value = da; fa.numFmt = ea || b; fa.alignment = { horizontal: "right" }; }
else { fa.value = m; fa.font = { italic: true, color: { argb: "FF6B5D45" } }; fa.alignment = { horizontal: "right" }; }
return fa;
}
function F(ba, ca, da, ea, fa, ga, ha) {
var ia = ba.getCell(ca);
if (n(ea) && n(fa) && s(ea, fa)) { ia.value = { formula: da, result: fa }; ia.numFmt = ga || b; ia.alignment = { horizontal: "right" }; ha.formulas++; return true; }
E(ba, ca, fa, ga); return false;
}
function G(ba) {
for (var ca = 0; ca < ba.length; ca++) {
var da = o(ba[ca].passos);
for (var ea = 0; ea < da.length; ea++) {
var fa = /Q\s*=\s*C\s*[·*x×]?\s*√\s*ΣP\s*=\s*([0-9]+(?:[.,][0-9]+)?)\s*[×x*]\s*√/.exec(String(da[ea]));
if (fa) { var ga = parseFloat(fa[1].replace(",", ".")); if (n(ga) && ga > 0) return ga; }
}
}
return null;
}
function H(ba) { return Math.round(ba * 10) / 10; }
function I(ba, ca, da) {
var ea = x("HidTextoDoc"), fa = x("HidMemorial"); if (!ea) return;
var ga = ea.trocador(ea.mapaIds(ca, da));
ba.worksheets.forEach(function (ha) { ha.eachRow(function (ia) { ia.eachCell(function (ja) { if (typeof ja.value !== "string" || !/[a-zà-ÿ]/.test(ja.value)) return; var ka = ga(ja.value); ka = ka.split("\n").map(function (la) { return fa && fa.limpaFonte ? fa.limpaFonte(la) : ea.texto(la); }).join("\n"); if (ka !== ja.value) ja.value = ka; }); }); });
}
function J(ba, ca, da, ea, fa) {
var ga = ba.addWorksheet("Resumo"), ha = 4, ia = q(ea.obra), ja = q(ea.documento), ka = q(ea.responsavel), la = q(ca.resumo);
C(ga, [46, 26, 26, 60]);
A(ga, "Planilhas do hidrossanitário — " + (ia.nome ? r(ia.nome) : "[OBRA]"), ha);
var ma = B(ga, 2, ha, ca.fixture === true) + 1;
function na(xa, ya, za) { var Aa = ga.getRow(ma++); Aa.getCell(1).value = xa; Aa.getCell(1).font = { bold: true }; var Ba = Aa.getCell(2); if (n(ya)) { Ba.value = ya; Ba.numFmt = za || e; } else Ba.value = r(ya); for (var Ca = 1; Ca <= 2; Ca++) Aa.getCell(Ca).border = y(); return Aa; }
na("Documento", [ja.numero || "PL-HID", ja.revisao || "R00"].join(" "));
na("Endereço", [ia.endereco, ia.cidade].filter(Boolean).join(" — ") || "[ENDEREÇO]");
na("Responsável técnico", ka.nome ? ka.nome + (ka.crea ? " — CREA " + ka.crea : "") : "[RESPONSÁVEL TÉCNICO]");
ma++;
var oa = ga.getRow(ma++); ["Indicador", "Valor", "Situação"].forEach(function (xa, ya) { oa.getCell(ya + 1).value = xa; }); z(oa);
var pa = q(q(ca.sistemas).agua_fria), qa = q(q(ca.sistemas).esgoto), ra = ca.recalque;
var sa = p(ca.verificacoes);
function ta(xa, ya, za, Aa) { var Ba = ga.getRow(ma++); Ba.getCell(1).value = xa; E(Ba, 2, ya, Aa || e); Ba.getCell(3).value = za ? t(za) : ""; D(Ba, za, 3); return Ba; }
ta("Trechos de água fria", n(la.trechosAF) ? la.trechosAF : p(pa.trechos).length, pa.status);
ta("Trechos de esgoto", n(la.trechosES) ? la.trechosES : p(qa.trechos).length, qa.status);
ta("Recalque (AMT em m)", ra ? ra.AMT_m : NaN, ra ? ra.status : "pendente");
if (!ra) ga.getRow(ma - 1).getCell(2).value = "recalque não calculado";
ta("Trechos com DN alterado (a aplicar no modelo)", o(ca.ops).length, null);
ta("Verificações", sa.length, null);
ta("Verificações que não atendem", sa.filter(function (xa) { return xa.status === "reprovado"; }).length, sa.some(function (xa) { return xa.status === "reprovado"; }) ? "reprovado" : "ok");
ta("Verificações pendentes (não verificado)", sa.filter(function (xa) { return xa.status === "pendente"; }).length, sa.some(function (xa) { return xa.status === "pendente"; }) ? "pendente" : "ok");
ta("Chaves de norma pendentes", o(ca.pendencias).length, o(ca.pendencias).length ? "pendente" : "ok");
ma++;
var ua = ma; var va = ga.getRow(ma++); ["Aba", "Conteúdo"].forEach(function (xa, ya) { va.getCell(ya + 1).value = xa; }); z(va);
[["Dimensionamento AF", "água fria trecho a trecho, com fórmulas"], ["Dimensionamento ES", "esgoto: UHC, DN, declividade"], ["Recalque", "AMT, NPSHd, curva do sistema, bomba"], ["Quantitativo", "por sistema, material e DN, com código SINAPI quando existe"], ["Lista de material", "cada peça com o ícone, a ficha técnica, o preço SINAPI com data-base e o coeficiente do cálculo"], ["Pendências", "avisos, chaves de norma que faltam, verificações não feitas"]]
.forEach(function (xa) { var ya = ga.getRow(ma++); ya.getCell(1).value = xa[0]; ya.getCell(2).value = xa[1]; D(ya, null, 2); });
void ua;
ma++;
ga.mergeCells(ma, 1, ma, ha);
var wa = ga.getCell(ma, 1); wa.value = "Cada fórmula visível confere com o valor do cálculo; onde o valor do cálculo não é reproduzido pela fórmula simples, a célula traz o valor e a coluna Observação diz o motivo. \"" + m + "\" = valor de norma ausente: a verificação não foi feita.";
wa.alignment = { wrapText: true, vertical: "top" }; ga.getRow(ma).height = 44; wa.font = { italic: true, color: { argb: "FF64748B" } };
return ga;
}
function K(ba, ca, da, ea) {
var fa = ba.addWorksheet("Dimensionamento AF"), ga = q(q(ca.sistemas).agua_fria), ha = p(ga.trechos);
var ia = ["Trecho", "De", "Para", "Material", "DN modelo", "DN calculado", "Di (mm)", "L (m)", "Desnível (m)", "ΣP (pesos)", "Q (L/s)", "v (m/s)", "J (m/m)", "hf distribuída (m)", "hf localizada (m)", "hf total (m)", "P montante (kPa)", "P jusante (kPa)", "Situação", "Observação"];
var ja = ia.length;
C(fa, [10, 8, 8, 14, 9, 10, 9, 9, 10, 11, 10, 9, 11, 13, 13, 11, 13, 13, 14, 50]);
A(fa, "Água fria — dimensionamento trecho a trecho", ja);
var ka = B(fa, 2, ja, ca.fixture === true);
var la = G(ha);
var ma = fa.getRow(ka); ma.getCell(1).value = "C (L/s)"; ma.getCell(1).font = { bold: true };
fa.mergeCells(ka, 2, ka, 4); ma.getCell(2).value = "método: " + r(ga.metodoVazao || m) + " · perda de carga: " + r(ga.formulaPerda || m);
var na = ma.getCell(5);
if (la !== null) { na.value = la; na.numFmt = "0.000"; na.fill = { type: "pattern", pattern: "solid", fgColor: { argb: i } }; na.border = y(); }
else { na.value = m; }
fa.mergeCells(ka, 6, ka, 12);
ma.getCell(6).value = la !== null ? "← coeficiente do método dos pesos, lido dos passos do cálculo (Q = C·√ΣP); alterar aqui recalcula Q e v; J, perdas e pressões são as do cálculo (não recalculam)" : "coeficiente C não consta nos passos do cálculo: coluna Q com o valor do motor, sem fórmula";
ma.getCell(6).font = { italic: true, color: { argb: "FF64748B" } };
var oa = "$E$" + ka;
ka += 2;
var pa = fa.getRow(ka); ia.forEach(function (Aa, Ba) { pa.getCell(Ba + 1).value = Aa; }); z(pa); fa.views = [{ state: "frozen", xSplit: 1, ySplit: ka }];
var qa = ka + 1; ka++;
ha.forEach(function (Aa) {
var Ba = fa.getRow(ka), Ca = [];
Ba.getCell(1).value = r(Aa.aresta || Aa.id); Ba.getCell(1).font = { bold: true };
Ba.getCell(2).value = r(Aa.de); Ba.getCell(3).value = r(Aa.para); Ba.getCell(4).value = r(Aa.material);
E(Ba, 5, Aa.dnModelo, e); E(Ba, 6, Aa.dn, e); E(Ba, 7, Aa.di_mm, "0.0"); E(Ba, 8, Aa.comprimento_m); E(Ba, 9, Aa.desnivel_m); E(Ba, 10, Aa.somaPesos);
var Da = ka;
if (la !== null && n(Aa.somaPesos)) {
if (!F(Ba, 11, oa + "*SQRT(J" + Da + ")", la * Math.sqrt(Aa.somaPesos), Aa.vazao_ls, c, ea)) Ca.push("Q do cálculo difere de C·√ΣP (vazão limitada ao mínimo do aparelho ou outro método): valor do cálculo");
} else E(Ba, 11, Aa.vazao_ls, c);
if (n(Aa.vazao_ls) && n(Aa.di_mm) && Aa.di_mm > 0) F(Ba, 12, "K" + Da + "/1000/(PI()*(G" + Da + "/1000)^2/4)", Aa.vazao_ls / 1000 / (Math.PI * Math.pow(Aa.di_mm / 1000, 2) / 4), Aa.velocidade_ms, b, ea);
else E(Ba, 12, Aa.velocidade_ms);
E(Ba, 13, Aa.J_m_m, d);
var Ea = n(Aa.J_m_m) && n(Aa.comprimento_m) ? Aa.J_m_m * Aa.comprimento_m : NaN;
F(Ba, 14, "M" + Da + "*H" + Da, Ea, Aa.perdaDistribuida_m, d, ea);
E(Ba, 15, Aa.perdaLocalizada_m, d);
var Fa = n(Aa.perdaDistribuida_m) && n(Aa.perdaLocalizada_m) ? Aa.perdaDistribuida_m + Aa.perdaLocalizada_m : NaN;
F(Ba, 16, "N" + Da + "+O" + Da, Fa, Aa.perda_m, d, ea);
E(Ba, 17, Aa.pressaoMontante_kpa, "0.0"); E(Ba, 18, Aa.pressaoJusante_kpa, "0.0");
Ba.getCell(19).value = t(Aa.status);
if (Aa.travado) Ca.push("DN travado (verificado, não alterado)");
if (n(Aa.dnModelo) && n(Aa.dn) && Aa.dnModelo !== Aa.dn) Ca.push("DN do modelo " + Aa.dnModelo + " → calculado " + Aa.dn);
o(Aa.pendencias).forEach(function (Ga) { Ca.push("não verificado: falta " + Ga); });
Ba.getCell(20).value = r(Ca.join("; ")); Ba.getCell(20).alignment = { wrapText: true, vertical: "top" };
D(Ba, Aa.status, ja); ka++;
});
if (ha.length) {
var ra = ka - 1, sa = fa.getRow(ka);
sa.getCell(1).value = "Totais"; sa.getCell(1).font = { bold: true };
var ta = ha.reduce(function (Aa, Ba) { return Aa + (n(Ba.comprimento_m) ? Ba.comprimento_m : 0); }, 0);
sa.getCell(8).value = { formula: "SUM(H" + qa + ":H" + ra + ")", result: ta }; sa.getCell(8).numFmt = b; ea.formulas++;
var ua = ha.reduce(function (Aa, Ba) { return Aa + (n(Ba.perda_m) ? Ba.perda_m : 0); }, 0);
sa.getCell(16).value = { formula: "SUM(P" + qa + ":P" + ra + ")", result: ua }; sa.getCell(16).numFmt = d; ea.formulas++;
for (var va = 1; va <= ja; va++) { sa.getCell(va).border = y(); sa.getCell(va).fill = { type: "pattern", pattern: "solid", fgColor: { argb: h } }; sa.getCell(va).font = { bold: true }; }
ea.afTot = { linha: ka, comprimento: ta, perda: ua };
ka += 2;
fa.mergeCells(ka, 1, ka, 12);
fa.getCell(ka, 1).value = "Σ hf total é a soma das perdas de todos os trechos (informativa, não é a perda do caminho crítico).";
fa.getCell(ka, 1).font = { italic: true, color: { argb: "FF64748B" } };
ka += 2;
} else {
fa.mergeCells(ka, 1, ka, 8); fa.getCell(ka, 1).value = "O resultado não trouxe trechos de água fria."; ka += 2;
}
var wa = p(ga.pontos);
if (wa.length) {
var xa = fa.getRow(ka); ["Ponto", "Aparelho", "", "Cota (m)", "Q (L/s)", "Peso", "P dinâmica (kPa)", "P estática (kPa)", "P mínima (kPa)", "η = Pmín/Pdin", "Situação"].forEach(function (Aa, Ba) { if (Aa) xa.getCell(Ba + 1).value = Aa; });
for (var ya = 1; ya <= 11; ya++) { var za = xa.getCell(ya); za.font = { bold: true, color: { argb: g } }; za.fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } }; za.alignment = { horizontal: "center", wrapText: true }; za.border = y(); }
xa.height = 30; ka++;
wa.forEach(function (Aa) {
var Ba = fa.getRow(ka); Ba.getCell(1).value = r(Aa.famInst || Aa.no); Ba.getCell(2).value = r(Aa.aparelho);
E(Ba, 4, Aa.cota); E(Ba, 5, Aa.vazao_ls, c); E(Ba, 6, Aa.peso); E(Ba, 7, Aa.pressaoDinamica_kpa, "0.0"); E(Ba, 8, Aa.pressaoEstatica_kpa, "0.0"); E(Ba, 9, Aa.pressaoMinima_kpa, "0.0");
F(Ba, 10, "I" + ka + "/G" + ka, n(Aa.pressaoMinima_kpa) && n(Aa.pressaoDinamica_kpa) && Aa.pressaoDinamica_kpa > 0 ? Aa.pressaoMinima_kpa / Aa.pressaoDinamica_kpa : NaN, Aa.eta, b, ea);
var Ca = Aa.status || (Aa.ok === true ? "ok" : (Aa.ok === false ? "reprovado" : "pendente"));
Ba.getCell(11).value = t(Ca); D(Ba, Ca, 11); ka++;
});
}
return fa;
}
function L(ba, ca, da, ea) {
var fa = ba.addWorksheet("Dimensionamento ES"), ga = q(q(ca.sistemas).esgoto), ha = p(ga.trechos);
var ia = ["Trecho", "Classe", "Material", "DN modelo", "DN calculado", "UHC", "Declividade (%)", "Decl. mínima (%)", "Decl. ≥ mínima?", "Situação", "Passos / observação"];
var ja = ia.length;
C(fa, [10, 20, 14, 10, 11, 8, 13, 13, 14, 14, 70]);
A(fa, "Esgoto sanitário — dimensionamento pelo método tabular (UHC × DN)", ja);
var ka = B(fa, 2, ja, ca.fixture === true) + 1;
var la = fa.getRow(ka); ia.forEach(function (xa, ya) { la.getCell(ya + 1).value = xa; }); z(la); fa.views = [{ state: "frozen", xSplit: 1, ySplit: ka }]; ka++;
var ma = { ramal_descarga: "ramal de descarga", ramal_esgoto: "ramal de esgoto", tubo_queda: "tubo de queda", subcoletor: "subcoletor / coletor" };
ha.forEach(function (xa) {
var ya = fa.getRow(ka), za = o(xa.passos).map(r);
ya.getCell(1).value = r(xa.aresta || xa.id); ya.getCell(1).font = { bold: true }; ya.getCell(2).value = ma[xa.classe] || r(xa.classe); ya.getCell(3).value = r(xa.material);
E(ya, 4, xa.dnModelo, e); E(ya, 5, xa.dn, e); E(ya, 6, xa.uhc, e);
if (n(xa.declividade_pct)) E(ya, 7, xa.declividade_pct, "0.0"); else ya.getCell(7).value = "—";
if (n(xa.declividadeMin_pct)) E(ya, 8, xa.declividadeMin_pct, "0.0"); else ya.getCell(8).value = "—";
if (n(xa.declividade_pct) && n(xa.declividadeMin_pct)) {
ya.getCell(9).value = { formula: 'IF(ROUND(G' + ka + ',1)>=ROUND(H' + ka + ',1),"OK","NÃO")', result: H(xa.declividade_pct) >= H(xa.declividadeMin_pct) ? "OK" : "NÃO" }; ea.formulas++;
} else ya.getCell(9).value = "—";
ya.getCell(10).value = t(xa.status);
o(xa.pendencias).forEach(function (Aa) { za.push("não verificado: falta " + Aa); });
if (xa.travado) za.push("DN travado (verificado, não alterado)");
ya.getCell(11).value = za.join(" | "); ya.getCell(11).alignment = { wrapText: true, vertical: "top" };
D(ya, xa.status, ja); ka++;
});
if (!ha.length) { fa.mergeCells(ka, 1, ka, 8); fa.getCell(ka, 1).value = "O resultado não trouxe trechos de esgoto."; ka++; }
ka++;
var na = p(ga.pontos);
if (na.length) {
var oa = fa.getRow(ka); ["Ponto", "Aparelho", "UHC", "DN mín. (mm)", "Situação"].forEach(function (xa, ya) { oa.getCell(ya + 1).value = xa; }); z(oa); ka++;
var pa = ka;
na.forEach(function (xa) { var ya = fa.getRow(ka); ya.getCell(1).value = r(xa.famInst || xa.peca || xa.no); ya.getCell(2).value = r(xa.aparelho); E(ya, 3, xa.uhc, e); E(ya, 4, xa.dnMin, e); ya.getCell(5).value = t(xa.status); D(ya, xa.status, 5); ka++; });
var qa = fa.getRow(ka), ra = na.reduce(function (xa, ya) { return xa + (n(ya.uhc) ? ya.uhc : 0); }, 0);
qa.getCell(1).value = "Σ UHC dos aparelhos"; qa.getCell(1).font = { bold: true };
qa.getCell(3).value = { formula: "SUM(C" + pa + ":C" + (ka - 1) + ")", result: ra }; qa.getCell(3).numFmt = e; ea.formulas++;
for (var sa = 1; sa <= 5; sa++) { qa.getCell(sa).border = y(); qa.getCell(sa).fill = { type: "pattern", pattern: "solid", fgColor: { argb: h } }; }
ka += 2;
}
var ta = p(ga.ventilacao);
if (ta.length) {
var ua = fa.getRow(ka); ["Ventilação", "Tipo", "DN modelo", "DN exigido", "UHC", "Compr. (m)", "Situação", "", "", "", "Passos"].forEach(function (xa, ya) { if (xa) ua.getCell(ya + 1).value = xa; });
for (var va = 1; va <= 11; va++) { var wa = ua.getCell(va); wa.font = { bold: true, color: { argb: g } }; wa.fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } }; wa.border = y(); }
ka++;
ta.forEach(function (xa) { var ya = fa.getRow(ka); ya.getCell(1).value = r(xa.id); ya.getCell(2).value = r(xa.tipo); E(ya, 3, xa.dnModelo, e); E(ya, 4, xa.dnReq, e); E(ya, 5, xa.uhc, e); E(ya, 6, xa.comprimento_m); ya.getCell(7).value = t(xa.status); ya.getCell(11).value = o(xa.passos).map(r).join(" | "); D(ya, xa.status, 11); ka++; });
}
return fa;
}
function M(ba, ca, da, ea) {
var fa = ba.addWorksheet("Recalque"), ga = ca.recalque && typeof ca.recalque === "object" ? ca.recalque : null;
C(fa, [46, 16, 16, 60]);
A(fa, "Recalque — altura manométrica, NPSH e bomba", 4);
var ha = B(fa, 2, 4, ca.fixture === true) + 1;
if (!ga) { fa.mergeCells(ha, 1, ha, 4); fa.getCell(ha, 1).value = "Recalque não calculado: o cálculo foi executado sem dados de recalque (níveis, vazão, bombas)."; fa.getCell(ha, 1).font = { italic: true }; return fa; }
var ia = fa.getRow(ha++); ["Grandeza", "Valor", "Unidade", "Origem"].forEach(function (sa, ta) { ia.getCell(ta + 1).value = sa; }); z(ia);
var ja = {};
function ka(sa, ta, ua, va, wa, xa) { var ya = fa.getRow(ha); ya.getCell(1).value = ta; E(ya, 2, ua, xa); ya.getCell(3).value = va; ya.getCell(4).value = wa; D(ya, null, 4); ja[sa] = ha; ha++; return ya; }
ka("q", "Vazão de projeto", ga.vazao_m3h, "m³/h", "cálculo (consumo do programa ÷ horas de funcionamento, ou vazão informada)");
ka("hg", "Altura geométrica Hg", ga.Hg_m, "m", "níveis de sucção e de chegada");
ka("hs", "Perda de carga na sucção", ga.perdaSuccao_m, "m", "cálculo", c);
ka("hr", "Perda de carga no recalque", ga.perdaRecalque_m, "m", "cálculo", c);
var la = n(ga.AMT_m) && n(ga.Hg_m) && n(ga.perdaSuccao_m) && n(ga.perdaRecalque_m) ? ga.AMT_m - ga.Hg_m - ga.perdaSuccao_m - ga.perdaRecalque_m : NaN;
if (n(la) && Math.abs(la) < 1e-9) la = 0;
ka("res", "Pressão residual exigida na chegada", la, "m", "derivada: AMT − Hg − perdas (o contrato não traz o campo separado)", c);
var ma = ka("amt", "Altura manométrica total (AMT)", NaN, "m", "AMT = Hg + hf sucção + hf recalque + residual");
F(ma, 2, "B" + ja.hg + "+B" + ja.hs + "+B" + ja.hr + "+B" + ja.res, n(la) ? ga.Hg_m + ga.perdaSuccao_m + ga.perdaRecalque_m + la : NaN, ga.AMT_m, b, ea);
ma.getCell(1).font = { bold: true };
ka("npsh", "NPSH disponível", ga.NPSHd_m, "m", "cálculo (altitude, temperatura, nível de sucção)");
var na = q(ga.escolha);
ha++;
var oa = fa.getRow(ha++); ["Bomba escolhida", "Q operação (m³/h)", "H operação (m)", "NPSHr (m) · NPSHd (m) · situação"].forEach(function (sa, ta) { oa.getCell(ta + 1).value = sa; }); z(oa);
var pa = fa.getRow(ha++);
if (na.id) { pa.getCell(1).value = r(na.nome || na.id); E(pa, 2, na.q_op); E(pa, 3, na.h_op); pa.getCell(4).value = "NPSHr " + (n(na.npshr) ? na.npshr.toFixed(2).replace(".", ",") : m) + " · NPSHd " + (n(na.npshd) ? na.npshd.toFixed(2).replace(".", ",") : m) + " · " + (na.aprovada === true ? "OK" : (na.aprovada === false ? "NÃO ATENDE" : m)); }
else pa.getCell(1).value = "nenhuma bomba escolhida";
D(pa, na.aprovada === false ? "reprovado" : null, 4);
ha++;
var qa = fa.getRow(ha++); ["Curva do sistema", "Q (m³/h)", "H (m)"].forEach(function (sa, ta) { qa.getCell(ta + 1).value = sa; }); z(qa);
o(ga.curvaSistema).forEach(function (sa) { var ta = fa.getRow(ha++); ta.getCell(1).value = "ponto"; E(ta, 2, sa.q_m3h); E(ta, 3, sa.h_m); D(ta, null, 3); });
ha++;
var ra = fa.getRow(ha++); ["Verificação", "η", "Situação", "Passos · fonte"].forEach(function (sa, ta) { ra.getCell(ta + 1).value = sa; }); z(ra);
p(ga.verificacoes).forEach(function (sa) { var ta = fa.getRow(ha++); ta.getCell(1).value = r(sa.nome); E(ta, 2, sa.eta); ta.getCell(3).value = t(sa.status); ta.getCell(4).value = r(o(sa.passos).join(" | ") + (sa.fonte ? " — " + v(sa.fonte) : "")); ta.getCell(4).alignment = { wrapText: true, vertical: "top" }; D(ta, sa.status, 4); });
return fa;
}
function N(ba, ca, da) {
var ea = x("HidPressao"), fa = ea && ea.memorial ? ea.memorial(ca) : null;
if (!fa || !o(fa.secoes).length) return null;
var ga = ba.addWorksheet("Pressurização"), ha = 7;
C(ga, [44, 22, 18, 18, 22, 40, 50]);
A(ga, "Pressurização da água fria — seleção na curva do fabricante", ha);
var ia = B(ga, 2, ha, ca.fixture === true) + 1;
fa.secoes.forEach(function (ja) {
var ka = ga.getRow(ia++); ka.getCell(1).value = r(ja.titulo); ka.getCell(1).font = { bold: true, size: 12 };
o(ja.tabelas).forEach(function (la) {
var ma = ga.getRow(ia++); ma.getCell(1).value = r(la.titulo); ma.getCell(1).font = { bold: true };
var na = ga.getRow(ia++); o(la.cab).forEach(function (oa, pa) { na.getCell(pa + 1).value = r(oa); }); z(na);
o(la.linhas).forEach(function (oa) { var pa = ga.getRow(ia++); o(oa).forEach(function (qa, ra) { pa.getCell(ra + 1).value = r(qa); pa.getCell(ra + 1).alignment = { wrapText: true, vertical: "top" }; }); D(pa, /não atende|não resolve|^não$/.test(o(oa).join(" ")) ? "reprovado" : null, Math.max(o(la.cab).length, 1)); });
ia++;
});
o(ja.paragrafos).forEach(function (la) { ga.mergeCells(ia, 1, ia, ha); var ma = ga.getCell(ia, 1); ma.value = r(la); ma.alignment = { wrapText: true, vertical: "top" }; ga.getRow(ia).height = Math.min(220, 15 * Math.ceil(r(la).length / 160)); ia++; });
ia++;
});
return ga;
}
function O(ba) {
var ca = [], da = {};
o(q(ba).porSistema).forEach(function (ga) { da[ga.sistema] = ga.nome; });
function ea(ga) { return da[ga] || ga || ""; }
function fa(ga, ha) {
var ia = q(ga), ja = q(ha);
if (ia.status === "ok" && ia.insumo && ia.codigo) return { codigo: String(ia.codigo), desc: ia.descricao || "", un: ia.unidade || "", sit: ia.moFalta ? "insumo SINAPI (instalação PENDENTE)" : "insumo SINAPI + mão de obra análoga", mot: ia.observacao || "" };
if (ia.status !== "ok" && ja.mercado && ja.mercado.valor > 0) return { codigo: "", desc: "", un: ia.unidade || ja.mercado.unidade || "", sit: ja.moFalta ? "referência de mercado (instalação PENDENTE)" : (ja.mercado.nFontes === 1 ? "referência de mercado — 1 fonte, conferir" : "referência de mercado"),
mot: "material: " + (ja.mercado.textoLongo || (ja.mercado.texto + " — " + ja.mercado.criterio)) + (ja.moDe ? "; instalação: mão de obra da composição " + ja.moDe.codigo + " (" + ja.moDe.observacao + ")" : (ja.moFalta ? "; PENDÊNCIA: " + ja.moFalta : "")) };
if (ia.incluso) return { codigo: "", desc: "", un: ia.unidade || "", sit: "incluso nos serviços da caixa", mot: (ia.observacao || "já orçado nos serviços da caixa d'água") + (ia.codigo ? " (código " + ia.codigo + " lá, não somar aqui)" : ""), incluso: true };
return { codigo: ia.status === "ok" && ia.codigo ? String(ia.codigo) : "", desc: ia.status === "ok" ? (ia.descricao || "") : "", un: ia.unidade || "", sit: ia.status === "ok" ? "código da tabela" : (ia.status === "pendente" ? "PENDENTE" : "sem composição"), mot: ia.status === "pendente" ? (ia.motivo || "") : (ia.observacao || "") };
}
o(ba.tubos).forEach(function (ga) { ca.push({ sisId: ga.sistema, sistema: ea(ga.sistema), material: ga.material, item: "Tubo", desc: "Tubo " + (ga.material || ""), dn: ga.dn, dn2: "", qtd: ga.quantidade, un: ga.unidade || "m", n: ga.n, s: fa(ga.sinapi) }); });
o(ba.conexoes).forEach(function (ga) { ca.push({ sistema: ea(ga.sistema), material: ga.material, item: "Conexão", desc: ga.nome || ga.tipo, dn: ga.dn, dn2: ga.dn2 || "", qtd: ga.n, un: "un", n: ga.n, s: fa(ga.sinapi, ga) }); });
o(ba.pontosSemRosca).forEach(function (ga) { ca.push({ sistema: "agua_fria", material: "", item: "Pendência", desc: "Peça de ligação do ponto de água (" + (ga.famId || "aparelho") + ")", dn: "", dn2: "", qtd: 1, un: "un", n: 1, s: { codigo: "", desc: "", un: "un", sit: "PENDENTE", mot: ga.texto || "ponto de água sem rosca padrão — peça de ligação a definir" } }); });
o(ba.pecas).forEach(function (ga) { ca.push({ sistema: ea(ga.sistema), material: ga.material, item: "Peça", desc: ga.nome || ga.peca, dn: ga.dn, dn2: "", qtd: ga.n, un: "un", n: ga.n, s: fa(ga.sinapi, ga) }); });
o(ba.acessorios).forEach(function (ga) { ca.push({ sistema: ea(ga.sistema), material: ga.material, item: "Acessório", desc: (ga.nome || ga.acessorio) + (ga.variante ? " (" + ga.variante + ")" : ""), dn: ga.dn, dn2: "", qtd: ga.n, un: "un", n: ga.n, s: fa(ga.sinapi) }); });
o(ba.dispositivos).forEach(function (ga) {
if (o(ga.composicoes).length) { ga.composicoes.forEach(function (ha, ia) { ca.push({ sistema: "dispositivos", material: ga.material, item: "Dispositivo", desc: (ga.rotulo || ga.nome || ga.peca) + (ga.composicoes.length > 1 ? " — parcela " + (ia + 1) + " de " + ga.composicoes.length : ""), dn: ga.dn, dn2: "", qtd: ga.n * (ha.qtd != null ? ha.qtd : 1), un: "un", n: ga.n, s: fa(ha) }); }); return; }
ca.push({ sistema: "dispositivos", material: ga.material, item: "Dispositivo", desc: ga.rotulo || ga.nome || ga.peca, dn: ga.dn, dn2: "", qtd: ga.n, un: "un", n: ga.n, s: fa(ga.sinapi) });
});
return ca;
}
function P(ba, ca, da, ea, fa) {
var ga = ba.addWorksheet("Quantitativo");
var ha = ["Sistema", "Material", "Item", "Descrição", "DN (mm)", "DN 2 (mm)", "Quantidade", "Un.", "Código SINAPI", "Descrição SINAPI", "Situação SINAPI", "Observação", "DN desenhado = DN calculado"], ia = ha.length;
C(ga, [16, 18, 12, 40, 9, 9, 12, 6, 14, 52, 18, 60, 16]);
A(ga, "Quantitativo por sistema, material e DN", ia);
var ja = B(ga, 2, ia, ca.fixture === true) + 1;
if (ea && ea.ressalva) { ga.mergeCells(ja, 1, ja, ia); ga.getCell(ja, 1).value = "RESSALVA: " + ea.ressalva; ga.getCell(ja, 1).font = { bold: true, color: { argb: l } }; ja++; }
if (!da || typeof da !== "object") { ga.mergeCells(ja, 1, ja, ia); ga.getCell(ja, 1).value = "Quantitativo não informado: não foi possível levantar os materiais do modelo. Não verificado: quantitativo."; ga.getCell(ja, 1).font = { italic: true, color: { argb: l } }; fa.semQto = true; return ga; }
var ka = ga.getRow(ja); ha.forEach(function (ta, ua) { ka.getCell(ua + 1).value = ta; }); z(ka); ga.views = [{ state: "frozen", xSplit: 0, ySplit: ja }]; ja++;
var la = ja, ma = O(da);
ma.forEach(function (ta) {
var ua = ga.getRow(ja);
ua.getCell(1).value = r(ta.sistema); ua.getCell(2).value = r(ta.material); ua.getCell(3).value = ta.item; ua.getCell(4).value = r(ta.desc);
if (n(Number(ta.dn)) && ta.dn !== "" && ta.dn !== "-") { ua.getCell(5).value = Number(ta.dn); ua.getCell(5).numFmt = e; } else ua.getCell(5).value = ta.dn === "" || ta.dn == null ? "—" : r(ta.dn);
if (n(Number(ta.dn2)) && ta.dn2 !== "") { ua.getCell(6).value = Number(ta.dn2); ua.getCell(6).numFmt = e; }
ua.getCell(7).value = ta.qtd; ua.getCell(7).numFmt = ta.un === "un" ? e : b; ua.getCell(8).value = ta.un;
ua.getCell(9).value = ta.s.codigo; ua.getCell(10).value = r(ta.s.desc); ua.getCell(11).value = ta.s.sit; ua.getCell(12).value = r(ta.s.mot);
ua.getCell(12).alignment = { wrapText: true, vertical: "top" };
ua.getCell(13).value = ta.item !== "Tubo" ? "—" : (ea && ea.conferenciaDn && ea.conferenciaDn[String(ta.sisId) + "|" + Number(ta.dn)] != null ? ea.conferenciaDn[String(ta.sisId) + "|" + Number(ta.dn)] : "Não calculado");
D(ua, ta.s.codigo || ta.s.incluso ? null : "pendente", ia); ja++;
});
var na = ja - 1;
if (!ma.length) { ga.mergeCells(ja, 1, ja, ia); ga.getCell(ja, 1).value = "O quantitativo veio vazio (sem tubos, conexões ou peças)."; ja++; }
ja++;
var oa = ga.getRow(ja++); ["Total de tubo por sistema", "", "", "", "", "", "Metros", "Un."].forEach(function (ta, ua) { if (ta) oa.getCell(ua + 1).value = ta; });
for (var pa = 1; pa <= 8; pa++) { var qa = oa.getCell(pa); qa.font = { bold: true, color: { argb: g } }; qa.fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } }; qa.border = y(); }
var ra = []; ma.forEach(function (ta) { if (ta.item === "Tubo" && ra.indexOf(ta.sistema) < 0) ra.push(ta.sistema); });
fa.qtoSistemas = [];
ra.forEach(function (ta) {
var ua = ga.getRow(ja), va = ma.filter(function (xa) { return xa.item === "Tubo" && xa.sistema === ta && xa.un === "m"; }).reduce(function (xa, ya) { return xa + (n(ya.qtd) ? ya.qtd : 0); }, 0);
ua.getCell(1).value = ta;
ua.getCell(7).value = { formula: 'SUMIFS(G' + la + ':G' + na + ',A' + la + ':A' + na + ',A' + ja + ',C' + la + ':C' + na + ',"Tubo",H' + la + ':H' + na + ',"m")', result: va }; ua.getCell(7).numFmt = b; ua.getCell(8).value = "m"; fa.formulas++;
for (var wa = 1; wa <= 8; wa++) ua.getCell(wa).border = y();
fa.qtoSistemas.push({ sistema: ta, metros: va }); ja++;
});
var sa = ma.filter(function (ta) { return !ta.s.codigo; }).length;
ja++;
ga.mergeCells(ja, 1, ja, ia);
ga.getCell(ja, 1).value = sa ? sa + " de " + ma.length + " linha(s) sem código SINAPI: a coluna fica vazia e a situação diz o motivo (nunca se usa a composição \"parecida\")." : "Todas as linhas têm código da tabela SINAPI do projeto.";
ga.getCell(ja, 1).font = { italic: true, color: { argb: sa ? l : "FF64748B" } };
fa.qtoLinhas = ma.length; fa.qtoSemCodigo = sa;
return ga;
}
function Q(ba, ca, da, ea, fa) {
var ga = ea.HidPecas || x("HidPecas"), ha = q(ea.icones);
var ia = o(ea.materiais).length ? o(ea.materiais) : (ga && ga.listaMaterial ? ga.listaMaterial(da, ea.familias, ea) : []);
var ja = ba.addWorksheet("Lista de material");
var ka = ["Peça", "Descrição padronizada", "Material", "DN (mm)", "Qtd.", "Un.", "Fabricante (código)", "Código SINAPI", "Descrição SINAPI", "Preço unit. (R$)", "Total (R$)", "Data-base", "Critério do preço", "Norma do produto", "Coeficientes de cálculo (fonte)"], la = ka.length;
C(ja, [9, 40, 20, 9, 9, 6, 26, 12, 46, 13, 14, 10, 40, 22, 60]);
A(ja, "Lista de material — peças com ficha técnica (ícone, código, preço e coeficiente)", la);
var ma = B(ja, 2, la, ca.fixture === true) + 1;
if (!ia.length) { ja.mergeCells(ma, 1, ma, la); ja.getCell(ma, 1).value = ga ? "Sem peças no quantitativo do modelo." : "Fichas técnicas das peças não carregadas (js/hidpecas.js): lista não gerada."; ja.getCell(ma, 1).font = { italic: true, color: { argb: l } }; fa.listaLinhas = 0; return ja; }
var na = ja.getRow(ma); ka.forEach(function (xa, ya) { na.getCell(ya + 1).value = xa; }); z(na); ja.views = [{ state: "frozen", xSplit: 2, ySplit: ma }]; ma++;
var oa = ma, pa = {}, qa = 0, ra = 0, sa = 0;
ia.forEach(function (xa) {
var ya = ja.getRow(ma), za = q(xa.preco), Aa = typeof xa.quantidade === "number" ? xa.quantidade : null;
ya.height = 42;
ya.getCell(2).value = r(xa.descricao) + (xa.produto ? " — " + r(xa.produto) : "") + (xa.origem === "importada" ? " (família importada mapeada)" : ""); ya.getCell(2).font = { bold: true };
ya.getCell(3).value = r(xa.material);
if (n(Number(xa.dn)) && xa.dn !== "" && xa.dn !== null) { ya.getCell(4).value = Number(xa.dn); ya.getCell(4).numFmt = e; } else ya.getCell(4).value = xa.dn ? r(xa.dn) : "—";
if (Aa != null) { ya.getCell(5).value = Aa; ya.getCell(5).numFmt = xa.unidade === "m" ? b : e; }
ya.getCell(6).value = r(xa.unidade);
ya.getCell(7).value = o(xa.fabricante).map(r).join("\n") || "—";
ya.getCell(8).value = za.codigo ? String(za.codigo) : "";
ya.getCell(9).value = r(za.descricao || "");
if (n(za.valor)) { ya.getCell(10).value = za.valor; ya.getCell(10).numFmt = b;
if (Aa != null) { ya.getCell(11).value = { formula: "E" + ma + "*J" + ma, result: Math.round(Aa * za.valor * 100) / 100 }; ya.getCell(11).numFmt = b; fa.formulas++; } }
else if (!za.incluso) ra++;
if (za.estimativa) sa++;
ya.getCell(12).value = za.data ? String(za.data).split("-").reverse().join("/") : "";
ya.getCell(13).value = za.estimativa ? "ESTIMATIVA — " + r(za.criterio) : (n(za.valor) || za.incluso ? r(za.criterio) : "sem preço: " + r(za.criterio || za.fonteNecessaria || "sem composição"));
ya.getCell(14).value = xa.norma ? r(xa.norma) : (xa.normaPendente ? "não consta no catálogo" : "—");
ya.getCell(15).value = o(xa.coeficientes).map(function (Da) { return r(Da.rotulo) + ": " + r(Da.texto) + (Da.fonte ? " (" + r(Da.fonte) + ")" : ""); }).join("\n") || "—";
D(ya, n(za.valor) || za.incluso ? null : "pendente", la);
for (var Ba = 2; Ba <= la; Ba++) ya.getCell(Ba).alignment = { wrapText: true, vertical: "middle" };
var Ca = xa.icone ? ha[xa.icone] : null;
if (typeof Ca === "string" && /^data:image\/webp/i.test(Ca)) Ca = null;
if (Ca) {
if (pa[xa.icone] == null) pa[xa.icone] = typeof Ca === "string" ? ba.addImage({ base64: Ca, extension: "png" }) : ba.addImage({ buffer: Ca, extension: "png" });
ja.addImage(pa[xa.icone], { tl: { col: 0.12, row: ma - 1 + 0.06 }, ext: { width: 52, height: 52 }, editAs: "oneCell" }); qa++;
} else ya.getCell(1).value = "sem ícone";
ya.getCell(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: g } };
ma++;
});
var ta = ma - 1, ua = ja.getRow(ma);
var va = ia.reduce(function (xa, ya) { var za = q(ya.preco); return xa + (n(za.valor) && typeof ya.quantidade === "number" ? Math.round(ya.quantidade * za.valor * 100) / 100 : 0); }, 0);
ua.getCell(10).value = "Total"; ua.getCell(11).value = { formula: "SUM(K" + oa + ":K" + ta + ")", result: Math.round(va * 100) / 100 }; ua.getCell(11).numFmt = b; fa.formulas++;
for (var wa = 10; wa <= 11; wa++) { ua.getCell(wa).font = { bold: true }; ua.getCell(wa).border = y(); }
ma += 2;
ja.mergeCells(ma, 1, ma, la);
ja.getCell(ma, 1).value = "Preço: composição SINAPI da aplicação do trecho (data-base na coluna L). " + (sa ? sa + " linha(s) com ESTIMATIVA pelo mais alto (sem composição própria — regra RA). " : "") + (ra ? ra + " linha(s) sem preço: a coluna M diz a fonte que falta. " : "") + "Coeficiente: o valor que o cálculo lê da ficha da peça, com a fonte.";
ja.getCell(ma, 1).font = { italic: true, color: { argb: ra ? l : "FF64748B" } };
fa.listaLinhas = ia.length; fa.listaImagens = qa; fa.listaSemPreco = ra; fa.listaTotal = Math.round(va * 100) / 100;
return ja;
}
function R(ba, ca, da, ea, fa) {
var ga = ba.addWorksheet("Pendências"), ha = 5;
C(ga, [16, 34, 70, 44, 44]);
A(ga, "Avisos, pendências e verificações não feitas", ha);
var ia = B(ga, 2, ha, ca.fixture === true) + 1;
function ja(oa, pa, qa, ra) {
var sa = ga.getRow(ia); sa.getCell(1).value = oa; sa.getCell(1).font = { bold: true, size: 11, color: { argb: f } }; ia++;
var ta = ga.getRow(ia); pa.forEach(function (ua, va) { ta.getCell(va + 1).value = ua; }); z(ta); ia++;
if (!qa.length) { ga.mergeCells(ia, 1, ia, ha); ga.getCell(ia, 1).value = ra; ga.getCell(ia, 1).font = { italic: true }; ia++; }
qa.forEach(function (ua) { var va = ga.getRow(ia); ua.v.forEach(function (wa, xa) { va.getCell(xa + 1).value = r(wa); va.getCell(xa + 1).alignment = { wrapText: true, vertical: "top" }; }); D(va, ua.st, ha); ia++; });
ia++;
}
var ka = { erro: 0, aviso: 1, info: 2 };
var la = p(ca.avisos).filter(function (oa) { return !/licenciad|exemplarLicenciado|conv[êe]nio Confea|comprar\/consultar a norma/i.test(String(oa.texto || "") + " " + String(oa.corrigir && oa.corrigir.texto || "")); }).sort(function (oa, pa) { return (ka[oa.gravidade] == null ? 3 : ka[oa.gravidade]) - (ka[pa.gravidade] == null ? 3 : ka[pa.gravidade]); });
ja("Avisos do cálculo", ["Gravidade", "Sistema / elementos", "Aviso", "Como corrigir", ""], la.map(function (oa) { return { v: [String(oa.gravidade || "").toUpperCase(), (oa.sistema || "") + (o(oa.elementos).length ? " — " + o(oa.elementos).join(", ") : ""), oa.texto, oa.corrigir && oa.corrigir.texto ? oa.corrigir.texto : "", ""], st: oa.gravidade === "erro" ? "reprovado" : (oa.gravidade === "aviso" ? "pendente" : null) }; }), "O cálculo não emitiu avisos.");
ja("Valores de norma pendentes (não verificado)", ["Situação", "Chave que falta", "Motivo", "Não verificado em", ""], p(ca.pendencias).map(function (oa) { return { v: ["NÃO VERIFICADO", "falta " + oa.chave, oa.motivo, o(oa.usadoEm).join(" | "), ""], st: "pendente" }; }), "Nenhuma chave de tabela de norma ficou pendente.");
var ma = p(ca.verificacoes);
ja("Verificações pendentes ou que não atendem", ["Situação", "Sistema / alvo", "Verificação", "Passos", "Fonte"], ma.filter(function (oa) { return oa.status !== "ok"; }).map(function (oa) { return { v: [t(oa.status), (oa.sistema || "") + " / " + (oa.alvo || ""), oa.nome + (oa.status === "pendente" ? " — não verificado" : ""), o(oa.passos).join(" | "), v(oa.fonte)], st: oa.status }; }), "Todas as verificações do resultado atendem.");
var na = [];
if (da && typeof da === "object") {
lin: { O(da).filter(function (oa) { return !oa.s.codigo && !oa.s.incluso; }).forEach(function (oa) { na.push({ v: ["SEM CÓDIGO", oa.sistema + " / " + oa.item + " DN " + oa.dn, oa.desc, oa.s.mot || oa.s.sit, ""], st: "pendente" }); }); }
} else na.push({ v: ["NÃO VERIFICADO", "Quantitativo", "Quantitativo não informado ao gerar as planilhas", "", ""], st: "pendente" });
if (!ca.recalque) na.push({ v: ["NÃO ABRANGIDO", "Recalque", "Cálculo executado sem dados de recalque", "", ""], st: null });
if (!ca.programa) na.push({ v: ["NÃO ABRANGIDO", "Programa de necessidades", "Cálculo executado sem programa (população, consumo, reservação)", "", ""], st: null });
na.push({ v: ["NÃO ABRANGIDO", "Esgoto", "Caixas de inspeção, caixa de gordura e destino final do esgoto não são dimensionados nesta fase", "", ""], st: null });
ja("Itens sem código SINAPI e partes não abrangidas", ["Situação", "Onde", "Descrição", "Motivo", ""], na, "Nenhum.");
return ga;
}
function S(ba, ca, da, ea) {
var fa = q(q(ca.sistemas).agua_quente), ga = p(fa.trechos);
var ha = ba.addWorksheet("Dimensionamento AQ");
var ia = ["Trecho", "Material", "DN modelo", "DN calculado", "Di (mm)", "L (m)", "ΣP", "Q (L/s)", "v (m/s)", "hf (m)", "P jusante (kPa)", "Situação", "Passos / observação"];
var ja = ia.length;
C(ha, [10, 10, 10, 11, 9, 9, 8, 10, 9, 10, 13, 13, 70]);
A(ha, "Água quente — mesmo método da água fria (vazões " + (fa.fonteVazoes === "envoltoria" ? "pela envoltória Tigre × USP" : r(fa.fonteVazoes)) + ")", ja);
var ka = B(ha, 2, ja, ca.fixture === true) + 1;
var la = ha.getRow(ka); ia.forEach(function (qa, ra) { la.getCell(ra + 1).value = qa; }); z(la); ha.views = [{ state: "frozen", xSplit: 1, ySplit: ka }]; ka++;
ga.forEach(function (qa) {
var ra = ha.getRow(ka), sa = o(qa.passos).map(r);
ra.getCell(1).value = r(qa.aresta || qa.id); ra.getCell(1).font = { bold: true }; ra.getCell(2).value = r(qa.material);
E(ra, 3, qa.dnModelo, e); E(ra, 4, qa.dn, e); E(ra, 5, qa.di_mm, b); E(ra, 6, qa.comprimento_m); E(ra, 7, qa.somaPesos);
E(ra, 8, qa.vazao_ls, c); E(ra, 9, qa.velocidade_ms); E(ra, 10, qa.perda_m, d); E(ra, 11, qa.pressaoJusante_kpa);
ra.getCell(12).value = t(qa.status);
o(qa.pendencias).forEach(function (ta) { sa.push("não verificado: falta " + ta); });
ra.getCell(13).value = sa.join(" | "); ra.getCell(13).alignment = { wrapText: true, vertical: "top" };
D(ra, qa.status, ja); ka++;
});
if (!ga.length) { ha.mergeCells(ka, 1, ka, 8); ha.getCell(ka, 1).value = "Sem rede de água quente no modelo (só consumo e aquecimento)."; ka++; }
ka++;
var ma = ha.getRow(ka); ["Item", "Valor", "Situação / passos"].forEach(function (qa, ra) { ma.getCell(ra + 1).value = qa; }); z(ma); ka++;
function na(qa, ra, sa, ta) { var ua = ha.getRow(ka); ua.getCell(1).value = qa; if (typeof ra === "number") E(ua, 2, ra); else ua.getCell(2).value = r(ra == null ? m : ra); ua.getCell(3).value = r(sa); ua.getCell(3).alignment = { wrapText: true, vertical: "top" }; D(ua, ta || null, 3); ka++; }
var oa = q(fa.consumo), pa = q(fa.aquecimento);
if (fa.consumo) na("Volume diário de água quente (L)", oa.volumeNecessario_L, oa.metodoAdotado || "", oa.status);
if (fa.aquecimento) na("Aquecimento (" + r(pa.tipo) + ")", pa.volumeAdotado_L != null ? pa.volumeAdotado_L : (pa.nAquecedores != null ? pa.nAquecedores : null), o(pa.passos).join(" | "), pa.status);
p(fa.misturadores).forEach(function (qa) { na("Misturador " + r(qa.famInst) + " — |Δp| (kPa)", qa.dif_kpa, qa.limite_kpa == null ? "limite sem fonte — não verificado" : "limite " + qa.limite_kpa + " kPa", qa.status); });
if (fa.recirculacao && fa.recirculacao.maior) na("Maior comprimento sem retorno (m)", fa.recirculacao.maior.comprimento_m, fa.recirculacao.limite_m == null ? "limite sem fonte — não verificado" : "limite " + fa.recirculacao.limite_m + " m", fa.recirculacao.limite_m == null ? "pendente" : (fa.recirculacao.precisaRetorno ? "reprovado" : "ok"));
p(fa.dilatacao).forEach(function (qa) { if (n(qa.deltaL_mm)) na("Dilatação " + r(qa.aresta || qa.trecho) + " (mm)", qa.deltaL_mm, "α " + qa.alfa_mm_m_C + " mm/(m·°C), ΔT " + qa.deltaT_C + " °C"); });
return ha;
}
function T(ba, ca, da, ea) {
var fa = q(q(ca.sistemas).pluvial), ga = p(fa.trechos), ha = q(fa.intensidade);
var ia = ba.addWorksheet("Pluvial");
var ja = ["Trecho / item", "Classe", "Material", "DN modelo", "DN calculado", "Q (L/min)", "i (%)", "i mín. (%)", "i ≥ mín.?", "Situação", "Passos / observação"];
var ka = ja.length;
C(ia, [16, 18, 12, 10, 11, 11, 9, 9, 10, 13, 70]);
function la() {
var ra = r(q(ha.fonte).doc);
if (ha.origem === "informada") return "informada pelo projetista: " + ra;
if (ha.origem === "idf") return "equação IDF de " + r(ha.localidade) + (ra ? " — " + ra : "");
if (ha.origem === "localidade") return "Tabela 5 da NBR 10844, " + r(ha.localidade);
if (ha.origem === "posto_referencia") return "Tabela 5 da NBR 10844, posto " + r(ha.posto) + " confirmado pelo projetista (nota a)";
return r(ha.localidade || ha.origem);
}
A(ia, "Águas pluviais — I = " + (n(ha.valor_mm_h) ? ha.valor_mm_h.toFixed(1).replace(".", ",") + " mm/h (" + la() + ")" : m), ka);
var ma = B(ia, 2, ka, ca.fixture === true) + 1;
var na = ia.getRow(ma); ja.forEach(function (ra, sa) { na.getCell(sa + 1).value = ra; }); z(na); ia.views = [{ state: "frozen", xSplit: 1, ySplit: ma }]; ma++;
p(fa.areas).forEach(function (ra) { var sa = ia.getRow(ma); sa.getCell(1).value = "área " + r(ra.id); sa.getCell(2).value = "caso " + r(ra.caso || "informada"); E(sa, 6, ra.vazao_l_min); sa.getCell(10).value = t(ra.status); sa.getCell(11).value = o(ra.passos).map(r).join(" | "); D(sa, ra.status, ka); ma++; });
p(fa.calhas).forEach(function (ra) { var sa = ia.getRow(ma); sa.getCell(1).value = "calha " + r(ra.id); sa.getCell(2).value = r(ra.secao); E(sa, 6, ra.vazaoProjeto_l_min); E(sa, 7, ra.declividade_pct); sa.getCell(10).value = t(ra.status); sa.getCell(11).value = "capacidade " + (n(ra.capacidade_l_min) ? ra.capacidade_l_min.toFixed(1) : m) + " L/min — " + r(ra.metodoCapacidade || "") + " | bocal pelo ábaco: não verificado"; D(sa, ra.status, ka); ma++; });
ga.forEach(function (ra) {
var sa = ia.getRow(ma), ta = o(ra.passos).map(r);
sa.getCell(1).value = r(ra.aresta || ra.id); sa.getCell(1).font = { bold: true }; sa.getCell(2).value = ra.classe === "condutor_vertical" ? "condutor vertical" : "condutor horizontal"; sa.getCell(3).value = r(ra.material);
E(sa, 4, ra.dnModelo, e); E(sa, 5, ra.dn, e); E(sa, 6, ra.vazao_l_min);
if (n(ra.declividade_pct)) E(sa, 7, ra.declividade_pct); else sa.getCell(7).value = "—";
if (n(ra.declividadeMin_pct)) E(sa, 8, ra.declividadeMin_pct); else sa.getCell(8).value = "—";
if (n(ra.declividade_pct) && n(ra.declividadeMin_pct)) { sa.getCell(9).value = { formula: 'IF(G' + ma + '>=H' + ma + ',"OK","NÃO")', result: ra.declividade_pct >= ra.declividadeMin_pct ? "OK" : "NÃO" }; ea.formulas++; } else sa.getCell(9).value = "—";
sa.getCell(10).value = t(ra.status);
o(ra.pendencias).forEach(function (ua) { ta.push("não verificado: falta " + ua); });
sa.getCell(11).value = ta.join(" | "); sa.getCell(11).alignment = { wrapText: true, vertical: "top" };
D(sa, ra.status, ka); ma++;
});
var oa = fa.aproveitamento;
if (oa) {
ma++;
var pa = ia.getRow(ma); ["Aproveitamento (NBR 15527 — métodos lidos em fonte da edição 2007)", "Volume (L)", "Situação / passos"].forEach(function (ra, sa) { pa.getCell(sa + 1).value = ra; }); z(pa); ma++;
p(oa.metodos).forEach(function (ra) { var sa = ia.getRow(ma); sa.getCell(1).value = r(ra.metodo); E(sa, 2, ra.volume_L, e); sa.getCell(3).value = t(ra.status) + " — " + o(ra.passos).map(r).join(" | "); D(sa, ra.status, 3); ma++; });
if (n(oa.descarte_L)) { var qa = ia.getRow(ma); qa.getCell(1).value = "descarte do escoamento inicial (L por chuva)"; E(qa, 2, oa.descarte_L, e); D(qa, null, 3); ma++; }
}
return ia;
}
function U(ba, ca, da, ea) {
var fa = q(q(ca.sistemas).incendio), ga = q(fa.enquadramento), ha = q(fa.reserva), ia = q(fa.hidrantes), ja = q(fa.extintores), ka = q(fa.chuveiros);
var la = ba.addWorksheet("Incêndio");
var ma = ["Item", "Grandeza", "Valor", "Unidade", "Situação", "Passos / fonte"];
var na = ma.length;
C(la, [30, 34, 14, 12, 13, 80]);
A(la, "Incêndio — " + r(ga.divisao || m) + " " + r(ga.descricao || "") + " — IT 01, 16, 17 e 18 do CBMMG", na);
var oa = B(la, 2, na, ca.fixture === true) + 1;
var pa = la.getRow(oa); ma.forEach(function (va, wa) { pa.getCell(wa + 1).value = va; }); z(pa); la.views = [{ state: "frozen", xSplit: 1, ySplit: oa }]; oa++;
function qa(va, wa, xa, ya, za, Aa) {
var Ba = la.getRow(oa);
Ba.getCell(1).value = r(va); Ba.getCell(2).value = r(wa);
if (typeof xa === "string") { Ba.getCell(3).value = r(xa); Ba.getCell(3).alignment = { horizontal: "right" }; } else E(Ba, 3, xa);
Ba.getCell(4).value = r(ya || ""); Ba.getCell(5).value = t(za);
Ba.getCell(6).value = (Array.isArray(Aa) ? Aa.map(r).join(" | ") : r(Aa || "")); Ba.getCell(6).alignment = { wrapText: true, vertical: "top" };
D(Ba, za, na); oa++;
}
var ra = { extintores: "Extintores", hidrantes_mangotinhos: "Hidrantes e mangotinhos", chuveiros_automaticos: "Chuveiros automáticos" };
Object.keys(ra).forEach(function (va) {
var wa = q(q(ga.medidas)[va]);
qa("Enquadramento (IT 01" + (q(ga.tabela).tabela ? ", " + r(ga.tabela.tabela) : "") + ")", ra[va], wa.exigido === true ? "exigido" : (wa.exigido === false ? "não exigido" : m), "", wa.exigido == null ? "pendente" : "ok", o(wa.passos).concat([v(wa.fonte)]));
});
qa("Hidrantes", "sistema / tipo", r(ia.sistema || m) + (ia.tipo != null ? " (tipo " + r(ia.tipo) + ")" : ""), "", ia.exigido === false ? "ok" : (o(ia.pontos).length ? "ok" : "pendente"), o(ia.passosVazao));
if (ia.exigido !== false) {
qa("Hidrantes", "vazão mínima por saída", ia.vazaoMin_lpm, "L/min", n(ia.vazaoMin_lpm) ? "ok" : "pendente", "");
qa("Hidrantes", "alcance da mangueira", ia.alcance_m, "m", n(ia.alcance_m) ? "ok" : "pendente", "");
qa("Hidrantes", "pontos no projeto", o(ia.pontos).length, "un", o(ia.pontos).length ? "ok" : "pendente", o(ia.pontos).map(function (va) { return r(va.id) + " (" + r(va.origem) + ")"; }));
p(ia.cobertura).forEach(function (va) { qa("Cobertura — " + r(va.pavimento), "área descoberta", va.area_descoberta_m2, "m²", va.status, ""); });
var sa = q(ia.calculo);
if (ia.calculo) {
qa("Dois jatos mais desfavoráveis", "hidrante A / B", r(sa.A) + " / " + r(sa.B), "", "ok", o(sa.passos));
qa("Dois jatos mais desfavoráveis", "vazão A + B", n(sa.QA) && n(sa.QB) ? sa.QA + sa.QB : null, "L/min", "ok", "");
}
p(ia.trechos).forEach(function (va) {
qa("Trecho " + r(va.id), "DN modelo → calculado", n(va.dn) ? (n(va.dnModelo) ? va.dnModelo + " → " : "") + va.dn : m, "mm", va.status, o(va.passos));
qa("Trecho " + r(va.id), "perda de carga (Hazen-Williams)", va.perda_m, "m", va.status, "J = " + (n(va.J_m_m) ? va.J_m_m : m) + " m/m; v = " + (n(va.velocidade_ms) ? va.velocidade_ms : m) + " m/s");
});
var ta = ia.bomba;
if (ta) {
qa("Bomba de incêndio", "vazão", ta.vazao_lpm, "L/min", "ok", "");
qa("Bomba de incêndio", "AMT", ta.AMT_m, "m", "ok", o(ta.passos));
qa("Bomba de incêndio", "bomba do catálogo", r(q(ta.escolha).nome || m), "", q(ta.escolha).nome ? (ta.escolha.aConferir ? "pendente" : "ok") : "pendente", ta.escolha && ta.escolha.aConferir ? "a conferir com o fabricante" : "");
}
}
qa("Reserva técnica de incêndio", "hidrantes", ha.hidrantes_m3, "m³", ha.status || "pendente", o(ha.passos));
qa("Reserva técnica de incêndio", "chuveiros", ha.chuveiros_m3, "m³", ha.status || "pendente", "");
qa("Reserva técnica de incêndio", "total (somada à reservação)", ha.total_L, "L", ha.status || "pendente", "");
if (ja.exigido !== false) {
qa("Extintores", "risco / classes", r(ja.risco || m) + " / " + o(ja.classes).map(r).join(","), "", ja.risco ? "ok" : "pendente", "");
p(ja.porPavimento).forEach(function (va) { qa("Extintores — " + r(va.pavimento), "total (mínimo " + (n(va.minimo) ? va.minimo : m) + ")", va.total, "un", va.status, ""); });
}
if (ka.exigido === true) {
var ua = q(ka.demanda);
qa("Chuveiros (NBR 10897:2020)", "classe de risco", r(ka.risco || m), "", ka.risco ? "ok" : "pendente", "sem classe informada o cálculo sugere pela Tabela A.1 e o RT confirma");
qa("Chuveiros (NBR 10897:2020)", "densidade de projeto", ka.densidade, "mm/min", n(ka.densidade) ? "ok" : "pendente", "Figura 42 — lido em gráfico, ±0,1 L/min/m² (lado seguro: maior densidade lida)");
qa("Chuveiros (NBR 10897:2020)", "área de operação", ka.areaOperacao_m2, "m²", n(ka.areaOperacao_m2) ? "ok" : "pendente", "ajustes de 8.5.5");
qa("Chuveiros (NBR 10897:2020)", "chuveiros na área", ka.nChuveirosArea, "un", n(ka.nChuveirosArea) ? "ok" : "pendente", "por ramal: " + (n(ka.porRamal) ? ka.porRamal : m));
qa("Chuveiros (NBR 10897:2020)", "fator K", ka.k, "", n(ka.k) ? "ok" : "pendente", "vazão mínima " + (n(ka.vazaoMinChuveiro_lpm) ? Math.round(ka.vazaoMinChuveiro_lpm * 10) / 10 + " L/min" : m));
qa("Chuveiros (NBR 10897:2020)", "cálculo hidráulico (9.4)", ka.hidraulico ? "calculado" : "não verificado: falta a rede", "", ka.hidraulico ? "ok" : "pendente", "");
qa("Chuveiros (NBR 10897:2020)", "reserva dos chuveiros", ha.chuveiros_m3, "m³", n(ha.chuveiros_m3) ? "ok" : "pendente", o(ua.passos));
}
qa("Chuveiros automáticos", "exigência", ka.exigido === true ? "exigido" : (ka.exigido === false ? "não exigido" : m), "", ka.exigido === true ? (ka.status || "pendente") : (ka.exigido === false ? "ok" : "pendente"), ka.exigido === true && ka.status !== "ok" ? "não verificado: faltam ramais e risco do dimensionamento" : "");
o(fa.pendencias).forEach(function (va) { qa("Pendência", "não verificado: falta " + r(va.chave), m, "", "pendente", r(va.motivo)); });
return la;
}
function V(ba, ca, da, ea, fa) {
var ga = ba.addWorksheet(ca), ha = ["Item", "Grandeza", "Valor", "Unidade", "Situação", "Passos / fonte"], ia = ha.length, ja;
C(ga, [30, 34, 16, 12, 13, 80]);
A(ga, da, ia);
ja = B(ga, 2, ia, ea.fixture === true) + 1;
var ka = ga.getRow(ja); ha.forEach(function (la, ma) { ka.getCell(ma + 1).value = la; }); z(ka); ga.views = [{ state: "frozen", xSplit: 1, ySplit: ja }]; ja++;
return {
ws: ga,
linha: function (la, ma, na, oa, pa, qa) {
var ra = ga.getRow(ja);
ra.getCell(1).value = r(la); ra.getCell(2).value = r(ma);
if (typeof na === "string") { ra.getCell(3).value = r(na); ra.getCell(3).alignment = { horizontal: "right" }; } else E(ra, 3, na);
ra.getCell(4).value = r(oa || ""); ra.getCell(5).value = t(pa);
ra.getCell(6).value = (Array.isArray(qa) ? qa.map(r).join(" | ") : r(qa || "")); ra.getCell(6).alignment = { wrapText: true, vertical: "top" };
D(ra, pa, ia); ja++;
}
};
}
function W(ba, ca, da, ea) {
var fa = q(q(ca.sistemas).chuva), ga = q(fa.captacao), ha = q(fa.descarte), ia = q(fa.reservatorio), ja = q(fa.rede), ka = fa.reuso;
var la = V(ba, "Chuva e reúso", "Aproveitamento de água de chuva (NBR 15527:2019) e reúso de águas cinzas — " + r(fa.fonteAviso || ""), ca, ea);
la.linha("Ressalva", "edição e exemplar", "2019", "", "pendente", "texto da NBR 15527:2019 lido em cópia de consulta NÃO licenciada à RA: conferir os valores no exemplar licenciado. A 2019 não traz método de dimensionamento do reservatório nem coeficiente de escoamento: simulação do balanço de massa (premissa do RT).");
p(fa.parametros).forEach(function (ma) { la.linha("Parâmetro de norma", ma.nome, typeof ma.valor === "number" ? ma.valor : r(ma.valor), ma.unidade, "ok", r(ma.edicao) + (ma.fonte ? " — " + v(ma.fonte) : "")); });
if (n(ga.area_m2)) { la.linha("Captação", "área de captação A", ga.area_m2, "m²", "ok", "projeto"); la.linha("Captação", "coeficiente de escoamento C", ga.C, "", "ok", r(ga.fonteCoeficiente || "fonte não informada")); la.linha("Captação", "eficiência η", ga.eta, "", "ok", ga.etaOrigem === "entrada" ? "informado pelo projetista" + (ga.fonteEta ? " (" + r(ga.fonteEta) + ")" : " (fonte não informada)") : "4.1.6 (na falta de dados)"); la.linha("Captação", "V_disp por mm de chuva (A·C·η)", ga.fatorLitrosPorMm, "L/mm", "ok", o(ga.passos).map(r)); }
if (n(ga.volumeDisponivelAnual_L)) la.linha("Captação", "volume disponível anual", ga.volumeDisponivelAnual_L, "L/ano", "ok", "V_disp = P × A × C × η");
if (n(ha.porChuva_L)) la.linha("Descarte", "descarte do escoamento inicial", ha.porChuva_L, "L por chuva", "ok", o(ha.passos).map(r));
p(q(fa.demanda).pontos).forEach(function (ma) { la.linha("Demanda", r(ma.tipo) + " " + r(ma.descricao || ""), ma.demanda_L_dia, "L/dia", "ok", o(ma.passos).map(r)); });
if (n(ia.volumeMinimo_L)) la.linha("Reservatório", "volume mínimo para a meta", ia.volumeMinimo_L, "L", "ok", o(ia.passosCalculo).map(r));
if (n(ia.volumeAdotado_L)) la.linha("Reservatório", "volume adotado", ia.volumeAdotado_L, "L", n(ia.atendimento) && n(ia.metaAtendimento) && ia.atendimento < ia.metaAtendimento ? "reprovado" : "ok", "atendimento " + (n(ia.atendimento) ? Math.round(ia.atendimento * 1000) / 10 + " %" : "não verificado"));
p(fa.balanco).forEach(function (ma) { la.linha("Balanço", "passo " + ma.passo, ma.atendido_L, "L atendidos", "ok", "chuva " + Math.round(ma.chuva_L) + " L; demanda " + Math.round(ma.demanda_L) + " L; falta " + Math.round(ma.falta_L) + " L; extravasado " + Math.round(ma.extravasado_L) + " L; saldo " + Math.round(ma.saldo_L) + " L"); });
if (fa.bomba && n(fa.bomba.AMT_m)) la.linha("Bomba", "altura manométrica total", fa.bomba.AMT_m, "m", fa.bomba.status || "pendente", "vazão " + r(fa.bomba.vazao_m3h) + " m³/h");
p(ja.requisitos).forEach(function (ma) { la.linha("Rede não potável", r(ma.descricao), typeof ma.valor === "number" ? ma.valor : r(ma.valor), ma.unidade, "ok", "item " + r(ma.itemNorma) + " da NBR 15527:2019"); });
p(fa.verificacoes).forEach(function (ma) { if (!/^chuva-/.test(String(ma.id))) la.linha("Verificação", r(ma.nome), n(ma.valor) ? ma.valor : m, ma.unidade, ma.status, o(ma.passos).map(r)); });
p(fa.qualidade).forEach(function (ma) { la.linha("Qualidade", r(ma.descricao || ma.parametro), r(ma.valor), "", "ok", ma.itemNorma ? "item " + r(ma.itemNorma) : "Tabela 1"); });
p(fa.manutencao).forEach(function (ma) { la.linha("Manutenção", r(ma.componente), r(ma.frequencia), "", "ok", "Tabela 2 (4.8.2)"); });
if (ka) {
p(ka.fontes).forEach(function (ma) { la.linha("Reúso (águas cinzas)", "fonte " + r(ma.tipo), ma.geracao_L_dia, "L/dia", "ok", "entrada do projetista"); });
la.linha("Reúso (águas cinzas)", "tratamento", ka.tratamento ? r(ka.tratamento.descricao) : m, "", ka.tratamento ? "ok" : "pendente", "entrada do projetista (NBR 16783:2019 não aplicada)");
p(ka.pendencias).forEach(function (ma) { la.linha("Reúso (águas cinzas)", "não verificado: " + r(ma.chave), m, "", "pendente", r(ma.motivo)); });
}
p(fa.itensOrcamento).forEach(function (ma) { la.linha("Orçamento", r(ma.item), n(ma.quantidade) ? ma.quantidade : m, ma.unidade, ma.status === "vinculado" ? "ok" : "pendente", r(ma.obs)); });
p(fa.premissas).forEach(function (ma) { la.linha("Premissa", ma.item, r(ma.valor), "", "ok", ma.origem === "criterio_projetista" ? "critério do projetista (não normativo)" : r(ma.origem)); });
p(fa.pendencias).forEach(function (ma) { la.linha("Pendência", "não verificado: falta " + r(ma.chave), m, "", "pendente", r(ma.motivo)); });
return la.ws;
}
function X(ba, ca, da, ea) {
var fa = q(q(q(ca.sistemas).gas).projetoGas), ga = V(ba, "Gás", "Gás combustível (GLP) — itens para o orçamento (SINAPI)", ca, ea);
p(fa.itensOrcamento).forEach(function (ha) { ga.linha("Orçamento", r(ha.item), n(ha.quantidade) ? ha.quantidade : m, ha.unidade, ha.status === "vinculado" ? "ok" : (ha.status === "sem_preco_uf" ? "sem_preco_uf" : "pendente"), (ha.codigoSinapi ? "SINAPI " + r(ha.codigoSinapi) + (ha.status === "sem_preco_uf" ? " (sem preço na UF) — " : " — ") : "") + r(ha.obs)); });
return ga.ws;
}
function Y(ba, ca, da, ea) {
var fa = q(q(ca.sistemas).tratamento), ga = V(ba, "Tratamento", "Tratamento — " + (fa.sistema === "ete" ? "ETE" : (fa.sistema === "eta" ? "ETA" : "fossa + filtro + disposição")) + " — " + r(fa.fonteAviso || ""), ca, ea);
p(fa.parametros).forEach(function (ha) { ga.linha("Parâmetro", ha.nome, typeof ha.valor === "number" ? ha.valor : r(ha.valor), ha.unidade, "ok", r(ha.edicao) + (ha.fonte ? " — " + v(ha.fonte) : "")); });
p(fa.unidades).forEach(function (ha) {
var ia = ha.dims || (ha.id === "tanque" ? q(q(fa.tanque).geometria) : null), ja = q(ha.produto);
ga.linha("Unidade " + r(ha.id), "tipo / forma", r(ha.tipo) + " / " + r(ha.forma || "—"), "", ha.status || (ia ? "ok" : "pendente"), ja.codigo ? "produto " + r(ja.fabricante) + " " + r(ja.codigo) : "");
if (ia) {
[["comprimento_m", "comprimento"], ["largura_m", "largura"], ["diametro_m", "diâmetro"], ["profundidade_m", "profundidade"], ["altura_m", "altura"], ["volume_m3", "volume"]].forEach(function (ka) { if (n(ia[ka[0]])) ga.linha("Unidade " + r(ha.id), ka[1], ia[ka[0]], ka[0] === "volume_m3" ? "m³" : "m", ha.status || "ok", ""); });
} else ga.linha("Unidade " + r(ha.id), "dimensões", m, "", "pendente", "sem dimensões calculadas");
});
p(fa.afastamentos).forEach(function (ha) { ga.linha("Afastamento — " + r(ha.unidade), r(ha.alvos), ha.distancia_m, "m", ha.status || "pendente", r(ha.edicao)); });
p(fa.premissas).forEach(function (ha) { ga.linha("Premissa", ha.item, r(ha.valor), "", "ok", ha.origem === "criterio_projetista" ? "critério do projetista (não normativo)" : r(ha.origem)); });
p(fa.pendencias).forEach(function (ha) { ga.linha("Pendência", "não verificado: falta " + r(ha.chave), m, "", "pendente", r(ha.motivo)); });
return ga.ws;
}
function Z(ba, ca, da, ea) {
var fa = q(q(ca.sistemas).industrial), ga = q(fa.fluido), ha = V(ba, "Industrial", "Fluido industrial — " + r(ga.tipo || m) + " — " + r(fa.servico || ""), ca, ea);
ha.linha("Fluido", "pressão absoluta na origem", ga.pressaoAbs_kPa, "kPa", n(ga.pressaoAbs_kPa) ? "ok" : "pendente", o(ga.passos));
ha.linha("Fluido", "massa específica", ga.rho, "kg/m³", n(ga.rho) ? "ok" : "pendente", "");
p(fa.trechos).forEach(function (ia) {
ha.linha("Trecho " + r(ia.id), "DN modelo → calculado (série " + r(ia.serie || "—") + ")", n(Number(ia.dn)) ? r(ia.dnModelo) + " → " + r(ia.dn) : m, "mm", ia.status, o(ia.passos));
ha.linha("Trecho " + r(ia.id), "velocidade", ia.velocidade_ms, "m/s", ia.status, "Re = " + (n(ia.Re) ? Math.round(ia.Re) : m));
ha.linha("Trecho " + r(ia.id), "perda de carga", ia.perda_kPa, "kPa", ia.status, "P jusante = " + (n(ia.pressaoJusante_kPa) ? Math.round(ia.pressaoJusante_kPa * 10) / 10 : m) + " kPa");
ha.linha("Trecho " + r(ia.id), "classe de pressão", q(ia.classe).ok === true ? "atende" : (q(ia.classe).ok === false ? "NÃO ATENDE" : m), "", q(ia.classe).ok === true ? "ok" : (q(ia.classe).ok === false ? "reprovado" : "pendente"), o(q(ia.classe).passos));
});
p(fa.consumidores).forEach(function (ia) { ha.linha("Consumidor " + r(ia.id), "pressão no consumidor", ia.pressao_kPa, "kPa", n(ia.pressao_kPa) ? "ok" : "pendente", o(ia.passos)); });
p(fa.golpe).forEach(function (ia) { ha.linha("Golpe — " + r(ia.consumidor), "sobrepressão", ia.sobrepressao_kPa, "kPa", ia.status, o(ia.passos)); });
p(fa.dilatacao).forEach(function (ia) { ha.linha("Dilatação — " + r(ia.trecho), "ΔL / perna da lira", n(ia.dL_mm) ? ia.dL_mm + " mm / " + (ia.lira ? ia.lira.perna_m + " m" : "sem lira") : m, "", ia.status, o(ia.passos)); });
if (fa.arComprimido) ha.linha("Ar comprimido", "reservatório mínimo", q(fa.arComprimido.reservatorio).volume_L, "L", n(q(fa.arComprimido.reservatorio).volume_L) ? "ok" : "pendente", o(q(fa.arComprimido.reservatorio).passos));
o(fa.pendencias).forEach(function (ia) { ha.linha("Pendência", "não verificado: falta " + r(ia.chave), m, "", "pendente", r(ia.motivo)); });
return ha.ws;
}
function _(ba, ca, da) {
da = da || {};
if (!ba || typeof ba !== "object" || !ba.sistemas) return { ok: false, motivo: "Sem resultado de cálculo para gerar as planilhas.", workbook: null, abas: [], avisos: [], formulas: 0 };
var ea = da.ExcelJS || x("ExcelJS");
if (!ea) return { ok: false, motivo: "Biblioteca ExcelJS indisponível (js/vendor/exceljs.min.js).", workbook: null, abas: [], avisos: [], formulas: 0 };
var fa = new ea.Workbook(), ga = { formulas: 0 }, ha = [], ia = x("HidTextoDoc");
if (ia) ba = ia.preparar(ba);
fa.creator = "OrçaPRO — HidPlanilhas"; fa.created = new Date();
J(fa, ba, ca, da, ga);
K(fa, ba, da, ga);
L(fa, ba, da, ga);
M(fa, ba, da, ga);
N(fa, ba, ga);
if (q(ba.sistemas).agua_quente) S(fa, ba, da, ga);
if (q(ba.sistemas).pluvial) T(fa, ba, da, ga);
if (q(ba.sistemas).tratamento) Y(fa, ba, da, ga);
if (q(ba.sistemas).chuva) W(fa, ba, da, ga);
if (q(ba.sistemas).industrial) Z(fa, ba, da, ga);
if (p(q(q(q(ba.sistemas).gas).projetoGas).itensOrcamento).length) X(fa, ba, da, ga);
if (q(ba.sistemas).incendio) U(fa, ba, da, ga);
P(fa, ba, ca, da, ga);
if (ca && typeof ca === "object") Q(fa, ba, ca, da, ga);
R(fa, ba, ca, da, ga);
I(fa, ba, da.nomesAmbientes);
if (ba.fixture === true) ha.push("TABELAS DE TESTE — NÃO É NORMA: planilhas geradas com resultado de fixture.");
if (ga.semQto) ha.push("Quantitativo não informado.");
if (ga.qtoSemCodigo) ha.push(ga.qtoSemCodigo + " linha(s) do quantitativo sem código SINAPI.");
return { ok: true, workbook: fa, abas: fa.worksheets.map(function (ja) { return ja.name; }), avisos: ha, formulas: ga.formulas, detalhes: ga };
}
function $(ba, ca, da) {
var ea = _(ba, ca, da);
if (!ea.ok) return Promise.reject(new Error(ea.motivo));
return ea.workbook.xlsx.writeBuffer();
}
var aa = { gerar: _, escrever: $, coeficienteC: G, _linhasQto: O };
a.HidPlanilhas = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
