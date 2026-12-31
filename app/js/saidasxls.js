/*RA:81a7225d602e2e34975bef2ef2387bc1:f7c3fe47d766b0bb175fe2259c6b6341*/
(function (a) {
"use strict";
var b = {
prefeitura: { fonte: "Arial", cab: "FF262626", acento: "FF595959", faixa: "FFD9D9D9", zebra: "FFF2F2F2", borda: "FFA6A6A6", aba: "FF7F7F7F", logo: false, sobrio: true },
edital: { fonte: "Arial", cab: "FF262626", acento: "FF595959", faixa: "FFD9D9D9", zebra: "FFF2F2F2", borda: "FFA6A6A6", aba: "FF7F7F7F", logo: false, sobrio: true },
residencial: { fonte: "Calibri", cab: "FF0F2740", acento: "FF1858A8", faixa: "FFE2E8F0", zebra: "FFF8FAFC", borda: "FFCBD5E1", aba: "FF1858A8", logo: true, empresa: true },
comercial: { fonte: "Calibri", cab: "FF1F2937", acento: "FF0E7490", faixa: "FFE2E8F0", zebra: "FFF8FAFC", borda: "FFCBD5E1", aba: "FF0E7490", logo: true, empresa: true },
industrial: { fonte: "Arial", cab: "FF1F3864", acento: "FFC55A11", faixa: "FFD6DCE5", zebra: "FFF2F2F2", borda: "FFADB9CA", aba: "FFC55A11", logo: true, empresa: true },
condominio: { fonte: "Calibri", cab: "FF14532D", acento: "FF15803D", faixa: "FFDCFCE7", zebra: "FFF7FEF9", borda: "FFBBF7D0", aba: "FF15803D", logo: true, empresa: true },
reforma: { fonte: "Calibri", cab: "FF7C2D12", acento: "FFC2410C", faixa: "FFFFEDD5", zebra: "FFFFFAF5", borda: "FFFED7AA", aba: "FFC2410C", logo: true, empresa: true }
};
var c = "FFFFF2CC", d = "FFC00000", e = "FFFFFFFF";
var f = '"R$" #,##0.00', g = '0.00"%"', h = "#,##0.00";
function i(ea) { return String(ea == null ? "" : ea); }
function j(ea) { var fa = Number(ea); return isFinite(fa) ? fa : 0; }
function k(ea) { return Math.round(j(ea) * 100 + (ea < 0 ? -1e-9 : 1e-9)) / 100; }
function l(ea) { return i(ea).replace(/[:\\\/?*\[\]]/g, "-").slice(0, 31); }
function m(ea) { var fa = ""; while (ea > 0) { var ga = (ea - 1) % 26; fa = String.fromCharCode(65 + ga) + fa; ea = Math.floor((ea - 1) / 26); } return fa; }
function n(ea) {
if (a[ea]) return a[ea];
var fa = { OrcamentoReferencia: "orcref", OrcamentoReferenciaXls: "orcrefxls", CronoEstilo: "cronoestilo", Saidas: "saidas" }[ea];
try { if (typeof require === "function" && fa) return require("./" + fa + ".js"); } catch (ga) { }
return null;
}
function o(ea) { ea = i(ea).replace("#", "").toUpperCase(); return /^[0-9A-F]{6}$/.test(ea) ? "FF" + ea : ""; }
var p = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
var q = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
var r = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];
function s(ea) {
if (ea === 100) return "cem";
var fa = Math.floor(ea / 100), ga = ea % 100, ha = [];
if (fa) ha.push(r[fa]);
if (ga) { if (ga < 20) ha.push(p[ga]); else { var ia = Math.floor(ga / 10), ja = ga % 10; ha.push(q[ia] + (ja ? " e " + p[ja] : "")); } }
return ha.join(" e ");
}
function t(ea) {
if (ea === 0) return "zero";
var fa = [], ga = [["", ""], ["mil", "mil"], ["milhão", "milhões"], ["bilhão", "bilhões"]], ha = 0, ia = ea;
while (ia > 0 && ha < 4) { fa.push(ia % 1000); ia = Math.floor(ia / 1000); ha++; }
var ja = [];
for (var ka = fa.length - 1; ka >= 0; ka--) {
var la = fa[ka]; if (!la) continue;
var ma = ka === 1 ? (la === 1 ? "mil" : s(la) + " mil") : (ka === 0 ? s(la) : s(la) + " " + (la === 1 ? ga[ka][0] : ga[ka][1]));
ja.push({ t: ma, g: la, k: ka });
}
var na = "";
ja.forEach(function (oa, pa) {
if (pa === 0) { na = oa.t; return; }
var qa = pa === ja.length - 1;
na += (qa && (oa.g < 100 || oa.g % 100 === 0) ? " e " : " ") + oa.t;
});
return na;
}
function u(ea) {
var fa = Math.round(j(ea) * 100), ga = Math.floor(fa / 100), ha = fa % 100, ia = [];
if (ga > 0) ia.push(t(ga) + (ga % 1000000 === 0 ? " de reais" : (ga === 1 ? " real" : " reais")));
if (ha > 0) ia.push(t(ha) + (ha === 1 ? " centavo" : " centavos"));
if (!ia.length) return "zero real";
return ia.join(" e ");
}
function v(ea) {
var fa = {};
function ga(ha) { return { type: "pattern", pattern: "solid", fgColor: { argb: ha } }; }
fa.fillS = ga;
fa.borda = function () { var ha = { style: "thin", color: { argb: ea.borda } }; return { top: ha, left: ha, bottom: ha, right: ha }; };
fa.put = function (ha, ia, ja, ka, la) {
la = la || {};
var ma = ha.getCell(ia, ja); if (ka !== undefined) ma.value = ka;
ma.font = { name: ea.fonte, size: la.size || 10, bold: !!la.bold, italic: !!la.italic, color: la.cor ? { argb: la.cor } : undefined };
if (la.fmt) ma.numFmt = la.fmt;
if (la.fill) ma.fill = ga(la.fill);
if (la.borda !== false) ma.border = fa.borda();
if (la.al || la.wrap) ma.alignment = { horizontal: la.al, vertical: la.wrap ? "top" : "middle", wrapText: !!la.wrap };
if (la.livre) ma.protection = { locked: false };
return ma;
};
fa.head = function (ha, ia, ja, ka) {
ja.forEach(function (la, ma) { fa.put(ha, ia, (ka || 1) + ma, la, { bold: true, fill: ea.cab, cor: e, al: "center", size: 9, wrap: false }).alignment = { horizontal: "center", vertical: "middle", wrapText: true }; });
ha.getRow(ia).height = 26;
};
fa.faixa = function (ha, ia, ja, ka, la) {
ha.mergeCells(ia, 1, ia, ja); fa.put(ha, ia, 1, ka, { bold: true, fill: la || ea.acento, cor: e });
};
fa.largs = function (ha, ia) { ia.forEach(function (ja, ka) { ha.getColumn(ka + 1).width = ja; }); };
fa.entrada = function (ha, ia, ja, ka, la) { return fa.put(ha, ia, ja, ka, { fill: c, fmt: la, livre: true }); };
return fa;
}
function w(ea) {
var fa = i(ea.cab.local) || "[PREENCHER: local]", ga = i(ea.cab.uf);
var ha = fa.replace(/\s+$/, ""), ia = ga && ha.slice(-ga.length).toUpperCase() === ga.toUpperCase() && /[\/-]\s*$/.test(ha.slice(0, ha.length - ga.length));
return ga && !ia ? fa + "/" + ga : fa;
}
function x(ea, fa, ga, ha, ia, ja, ka, la) {
var ma = (ja && ja.empresa) || ia.emp || {}, na = 1;
fa.mergeCells(na, 1, na, la); ga.put(fa, na, 1, i(ma.nome) || "[EMPRESA]", { bold: true, size: 13, cor: ha.cab, borda: false });
if (ha.logo && ja && ja.logo && /^data:image\/(png|jpeg);base64,/.test(ja.logo)) {
try {
var oa = ea.addImage({ base64: ja.logo, extension: /jpeg/.test(ja.logo.slice(0, 20)) ? "jpeg" : "png" });
fa.addImage(oa, { tl: { col: Math.max(0, la - 1.6), row: 0 }, ext: { width: 90, height: 40 } });
} catch (ra) { }
}
fa.getRow(1).height = 32;
fa.mergeCells(2, 1, 2, la); ga.put(fa, 2, 1, ka, { bold: true, size: 12, borda: false });
fa.mergeCells(3, 1, 3, la);
ga.put(fa, 3, 1, "Obra: " + (ia.cab.obra || "[PREENCHER: obra]") + "  ·  Local: " + w(ia) + "  ·  Orçamento " + i(ia.cab.numero), { size: 9, cor: "FF475569", borda: false });
fa.mergeCells(4, 1, 4, la); ga.put(fa, 4, 1, "", { borda: false, size: 4 });
var pa = fa.getRow(4); pa.height = 4;
for (var qa = 1; qa <= la; qa++) fa.getCell(4, qa).fill = ga.fillS(ha.acento);
return 6;
}
function y(ea, fa) {
var ga = n("OrcamentoReferencia");
if (ga && ga.alocarCentavos) return ga.alocarCentavos(ea, fa);
var ha = ea.reduce(function (ka, la) { return ka + la; }, 0), ia = [], ja = 0;
ea.forEach(function (ka, la) { var ma = la === ea.length - 1 ? k(fa - ja) : k(ha > 0 ? fa * ka / ha : 0); ia.push(ma); ja = k(ja + ma); });
return ia;
}
function z(ea) {
var fa = [];
if (ea.bdiNoPU) {
ea.etapas.forEach(function (ha) { fa.push({ idx: ha.idx, numero: ha.numero, nome: ha.nome, opcional: ha.opcional, preco: ha.total, itens: ha.itens.map(function (ia) { return { numero: ia.numero, codigo: ia.codigo, fonte: ia.fonte, descricao: ia.descricao, unidade: ia.unidade, quantidade: ia.quantidade, pu: ia.pu, total: ia.pt, opcional: ia.opcional, id: ia.id }; }) }); });
} else {
var ga = y(ea.etapas.map(function (ha) { return ha.custo; }), ea.tot.precoVenda);
ea.etapas.forEach(function (ha, ia) {
var ja = y(ha.itens.map(function (ka) { return ka.ct; }), ga[ia]);
fa.push({ idx: ha.idx, numero: ha.numero, nome: ha.nome, opcional: ha.opcional, preco: ga[ia], itens: ha.itens.map(function (ka, la) { return { numero: ka.numero, codigo: ka.codigo, fonte: ka.fonte, descricao: ka.descricao, unidade: ka.unidade, quantidade: ka.quantidade, pu: ka.quantidade > 0 ? k(ja[la] / ka.quantidade) : 0, total: ja[la], opcional: ka.opcional, id: ka.id }; }) });
});
}
return fa;
}
function A(ea, fa, ga) {
var ha = n("CronoEstilo"), ia = (fa && fa.estiloCronograma) || ga;
if (!ha || !ha.estiloValido(ia)) return { erro: "Estilo de cronograma desconhecido." };
if (!fa || !fa.orc) return { erro: "O orçamento não foi passado ao gerador de cronograma." };
var ja = []; ea.etapas.forEach(function (la) { ja[la.idx] = la.total; });
var ka = ha.modelo(fa.orc, { atividades: ia === "gantt", hoje: fa.hoje, avanco: fa.avanco, valores: ja.some(function (la) { return la == null; }) ? undefined : ja });
if (!ka.ok) return { erro: ka.erro };
return { m: ka, estilo: ia };
}
function B(ea, fa, ga) {
var ha = n("Saidas"), ia = ha ? ha.perfil(ea) : null;
if (fa && fa.secoes && fa.secoes[ga] === false) return false;
if (fa && fa.ligadas && fa.ligadas[ga] !== undefined) return fa.ligadas[ga] === true;
return !!(ia && ia.secoes.indexOf(ga) >= 0);
}
function C(ea, fa, ga) {
var ha = n("Saidas"), ia = ha ? ha.perfil(ea) : null, ja = fa && fa.textos && fa.textos[ga];
if (ja != null && ja !== "") return i(ja);
if (ia) for (var ka = 0; ka < ia.parametros.length; ka++) if (ia.parametros[ka].id === ga) return ia.parametros[ka].padrao;
return "";
}
function D(ea, fa) {
return i(ea).replace(/\{([^}]+)\}/g, function (ga, ha) { return fa && fa[ha] != null && fa[ha] !== "" ? i(fa[ha]) : "[a informar: " + ha + "]"; });
}
function E(ea, fa) {
var ga = ea.rt || {};
return { "data-base": ea.cab.dataBase, regime: ea.cab.regime, prazo: fa && fa.prazoTexto, validade: fa && fa.validadeDias, representante: fa && fa.representante, "criterio-arredondamento": ea.cab.arredondamento,
"dias-pagamento": fa && fa.diasPagamento, "garantia-solidez": fa && fa.garantiaSolidez, "garantia-acabamentos": fa && fa.garantiaAcabamentos, horario: fa && fa.horario, antecedencia: fa && fa.antecedencia,
"criterio-rateio": fa && fa.rateio && (fa.rateio.criterio === "igual" ? "partes iguais entre as unidades" : "fração ideal"), "data-visita": fa && fa.dataVisita, "rt.nome": ga.nome };
}
function F(ea, fa) {
var ga = { "FF0F2740": fa.cab, "FF1858A8": fa.acento, "FFF1F5F9": fa.zebra, "FFE2E8F0": fa.faixa, "FFCBD5E1": fa.borda };
ea.eachSheet(function (ha) {
if (ha.properties && ha.properties.tabColor && ha.properties.tabColor.argb !== d) ha.properties.tabColor = { argb: fa.aba };
ha.eachRow({ includeEmpty: false }, function (ia) {
ia.eachCell({ includeEmpty: false }, function (ja) {
var ka = ja.font || {}; ja.font = Object.assign({}, ka, { name: fa.fonte });
if (ja.fill && ja.fill.fgColor && ga[ja.fill.fgColor.argb]) ja.fill = { type: "pattern", pattern: "solid", fgColor: { argb: ga[ja.fill.fgColor.argb] } };
if (ja.font.color && ga[ja.font.color.argb]) ja.font = Object.assign({}, ja.font, { color: { argb: ga[ja.font.color.argb] } });
if (ja.border) { var la = {}; ["top", "left", "bottom", "right"].forEach(function (ma) { var na = ja.border[ma]; if (na) la[ma] = { style: na.style, color: { argb: na.color && ga[na.color.argb] ? ga[na.color.argb] : (na.color && na.color.argb) || fa.borda } }; }); ja.border = la; }
});
});
});
}
function G(ea) {
var fa = 0; ea.eachRow(function (ga, ha) { if (i(ga.getCell(1).value) === "TOTAL GERAL") fa = ha; });
return fa;
}
function H(ea, fa, ga, ha, ia, ja) {
var ka = ea.getWorksheet("Cronograma"); if (!ka) return { aviso: "" };
var la = A(fa, ga, "oficial");
if (la.erro) return { aviso: la.erro };
var ma = ka.orderNo; ea.removeWorksheet(ka.id);
var na = ea.addWorksheet("Cronograma", { properties: { tabColor: { argb: ia.aba } } });
na.orderNo = ma;
var oa = n("CronoEstilo"), pa = fa.rt || {};
var qa = oa.xlsx(na, la.m, la.estilo, { fonte: ia.fonte, cabCor: ia.cab, corBarra: "#595959", hoje: ga && ga.hoje, titulo: "Cronograma " + (la.estilo === "oficial" ? "físico-financeiro" : la.estilo) + " — " + (fa.cab.obra || ""), rt: { nome: pa.nome, registro: pa.registro, art: fa.art && fa.art.numero, tipoArt: fa.art && fa.art.tipo } });
return { ws: na, m: la.m, estilo: la.estilo, ref: qa };
}
function I(ea, fa, ga, ha) {
var ia = n("OrcamentoReferenciaXls"), ja = b[fa], ka = v(ja), la = {};
["bdi", "encargos", "curvaAbc", "cronograma", "memoriaCalculo", "cotacoes", "declaracoes", "pendencias"].forEach(function (wa) { if (!B(fa, ha, wa)) la[wa] = false; });
var ma = ia.construir(ea, ga, la), na = ma.getWorksheet("Resumo"), oa = { wb: ma };
var pa = G(na);
var qa = na.rowCount + 2;
var ra = ga.bdiNoPU ? ga.tot.precoVenda : ga.tot.precoVenda;
na.getCell(qa, 1).value = "Valor total por extenso"; na.getCell(qa, 1).font = { bold: true };
na.mergeCells(qa, 2, qa, 2); na.getCell(qa, 2).value = u(ra); na.getCell(qa, 2).alignment = { wrapText: true, vertical: "top" }; na.getRow(qa).height = 30;
oa.extenso = u(ra); oa.linhaTotal = pa;
if (fa === "edital") {
var sa = ha && ha.validadeDias, ta = ha && ha.prazoTexto, ua = qa + 1;
na.getCell(ua, 1).value = "Validade da proposta"; na.getCell(ua, 1).font = { bold: true }; na.getCell(ua, 2).value = sa ? sa + " dias" : "{validade}";
na.getCell(ua + 1, 1).value = "Prazo de execução"; na.getCell(ua + 1, 1).font = { bold: true }; na.getCell(ua + 1, 2).value = ta || "{prazo}";
}
var va = B(fa, ha, "cronograma") ? H(ma, ga, ha, ka, ja, fa) : { aviso: "" };
oa.cronograma = va; oa.aviso = va.aviso;
if (ja.sobrio) F(ma, ja);
if (fa === "edital") {
if (B(fa, ha, "carta")) J(ma, ga, ha, ka, ja, fa, oa);
if (B(fa, ha, "conferencia")) K(ma, ga, ha, ka, ja, fa, oa);
}
return oa;
}
function J(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Carta-proposta", { properties: { tabColor: { argb: ia.aba } } }), ma = (ga && ga.empresa) || fa.emp || {};
la.orderNo = -1;
ha.largs(la, [26, 80]);
var na = 1;
la.mergeCells(na, 1, na, 2); ha.put(la, na, 1, i(ma.nome) || "[EMPRESA]", { bold: true, size: 13, borda: false }); na++;
la.mergeCells(na, 1, na, 2); ha.put(la, na, 1, "CARTA-PROPOSTA", { bold: true, size: 12, borda: false }); na += 2;
var oa = [["À", fa.cab.orgao || "[PREENCHER: órgão]"], ["Processo", fa.cab.processo || "—"], ["Objeto", fa.cab.objeto || "[PREENCHER: objeto]"]];
oa.forEach(function (qa) { ha.put(la, na, 1, qa[0], { bold: true, fill: ia.faixa }); ha.put(la, na, 2, qa[1], { wrap: true }); na++; });
na++;
var pa = E(fa, ga);
la.mergeCells(na, 1, na, 2);
ha.put(la, na, 1, "Apresentamos nossa proposta para execução do objeto acima, pelo valor global de:", { borda: false, wrap: true }); la.getRow(na).height = 30; na++;
ha.put(la, na, 1, "Valor global", { bold: true, fill: ia.faixa });
ha.put(la, na, 2, { formula: "Resumo!B" + ka.linhaTotal, result: fa.tot.precoVenda }, { bold: true, fmt: f, al: "left" }); na++;
ha.put(la, na, 1, "Por extenso", { bold: true, fill: ia.faixa }); ha.put(la, na, 2, ka.extenso, { wrap: true }); la.getRow(na).height = 30; na++;
na++;
["validade", "prazo", "representante"].forEach(function (qa) {
var ra = C(ja, ga, qa); if (!ra) return;
la.mergeCells(na, 1, na, 2); ha.put(la, na, 1, D(ra, pa), { borda: false, wrap: true }); la.getRow(na).height = 32; na++;
});
na += 2;
la.mergeCells(na, 1, na, 2); ha.put(la, na, 1, "_____________________________________", { borda: false }); na++;
la.mergeCells(na, 1, na, 2); ha.put(la, na, 1, (ga && ga.representante) || "{representante}", { borda: false, bold: true }); na++;
la.mergeCells(na, 1, na, 2); ha.put(la, na, 1, i(ma.nome) || "[EMPRESA]", { borda: false }); na++;
return la;
}
function K(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Conferência", { properties: { tabColor: { argb: ia.aba } } }), ma = ea.getWorksheet("Sintética"), na = 1;
ha.largs(la, [10, 50, 14, 16, 16, 16, 16]);
la.mergeCells(na, 1, na, 7); ha.put(la, na, 1, "Conferência da proposta — preço global × teto do edital", { bold: true, size: 12, borda: false }); na += 2;
var oa = fa.modo === "truncar2" || fa.modo === "arred2truncpu" ? "TRUNCAR" : "ARREDONDAR";
ha.put(la, na, 1, "Regra", { bold: true, fill: ia.faixa }); la.mergeCells(na, 1, na, 2);
var pa = na; ha.entrada(la, na, 3, (ga && ga.regraArredondamento) || oa);
la.getCell(na, 3).dataValidation = { type: "list", allowBlank: false, formulae: ['"TRUNCAR,ARREDONDAR"'] };
ha.put(la, na, 4, "Escolha TRUNCAR ou ARREDONDAR: o preço global da linha abaixo segue a regra do edital.", { borda: false, size: 9, italic: true }); na++;
ha.put(la, na, 1, "Teto do edital", { bold: true, fill: ia.faixa }); la.mergeCells(na, 1, na, 2);
var qa = na; ha.entrada(la, na, 3, ga && ga.teto != null ? j(ga.teto) : null, f);
ha.put(la, na, 4, ga && ga.teto != null ? "" : "informe o valor máximo do edital", { borda: false, size: 9, italic: true, cor: d }); na++;
var ra = na, sa = na + 1, ta = na + 2, ua = na + 3, va = na + 4, wa = na + 5;
na += 7;
ha.head(la, na, ["ITEM", "DESCRIÇÃO", "QUANT.", "PREÇO UNIT.", "TRUNCADO", "ARREDONDADO", "OBRIGATÓRIO?"]); var xa = na; na++;
var ya = {};
if (ma) ma.eachRow(function (Da, Ea) { ya[i(Da.getCell(1).value)] = Ea; });
var za = (ga && ga.itensObrigatorios) || [], Aa = na;
fa.itens.forEach(function (Da) {
var Ea = ya[Da.numero]; if (!Ea) return;
ha.put(la, na, 1, Da.numero, { al: "center" }); ha.put(la, na, 2, Da.descricao);
ha.put(la, na, 3, { formula: "Sintética!F" + Ea, result: Da.quantidade }, { fmt: h });
ha.put(la, na, 4, { formula: "Sintética!I" + Ea, result: Da.pu }, { fmt: f });
ha.put(la, na, 5, { formula: "TRUNC(C" + na + "*D" + na + ",2)", result: Math.trunc(Da.quantidade * Da.pu * 100 + 1e-7) / 100 }, { fmt: f });
ha.put(la, na, 6, { formula: "ROUND(C" + na + "*D" + na + ",2)", result: k(Da.quantidade * Da.pu) }, { fmt: f });
var Fa = za.indexOf(Da.codigo) >= 0 || za.indexOf(Da.numero) >= 0;
ha.put(la, na, 7, Fa ? "sim" : "", { al: "center" });
na++;
});
var Ba = na - 1;
var Ca = za.filter(function (Da) { return !fa.itens.some(function (Ea) { return Ea.codigo === Da || Ea.numero === Da; }); });
ha.put(la, ra, 1, "Soma truncada", { bold: true, fill: ia.faixa }); la.mergeCells(ra, 1, ra, 2); ha.put(la, ra, 3, { formula: "SUM(E" + Aa + ":E" + Ba + ")", result: 0 }, { fmt: f });
ha.put(la, sa, 1, "Soma arredondada", { bold: true, fill: ia.faixa }); la.mergeCells(sa, 1, sa, 2); ha.put(la, sa, 3, { formula: "SUM(F" + Aa + ":F" + Ba + ")", result: 0 }, { fmt: f });
ha.put(la, ta, 1, "Preço global pela regra", { bold: true, fill: ia.faixa }); la.mergeCells(ta, 1, ta, 2);
ha.put(la, ta, 3, { formula: 'IF(C' + pa + '="TRUNCAR",C' + ra + ',C' + sa + ')', result: fa.tot.precoVenda }, { fmt: f, bold: true });
ha.put(la, ua, 1, "Teto − preço global", { bold: true, fill: ia.faixa }); la.mergeCells(ua, 1, ua, 2);
ha.put(la, ua, 3, { formula: 'IF(C' + qa + '="","informe o teto",C' + qa + '-C' + ta + ')', result: "informe o teto" }, { fmt: f });
ha.put(la, va, 1, "Situação", { bold: true, fill: ia.faixa }); la.mergeCells(va, 1, va, 2);
ha.put(la, va, 3, { formula: 'IF(C' + qa + '="","sem teto informado",IF(C' + ta + '<=C' + qa + ',"dentro do teto","ACIMA DO TETO"))', result: "sem teto informado" }, { bold: true });
ha.put(la, wa, 1, "Total da Sintética", { bold: true, fill: ia.faixa }); la.mergeCells(wa, 1, wa, 2);
ha.put(la, wa, 3, { formula: "Resumo!B" + ka.linhaTotal, result: fa.tot.precoVenda }, { fmt: f });
if (Ca.length) { na++; la.mergeCells(na, 1, na, 7); ha.put(la, na, 1, "ITENS OBRIGATÓRIOS AUSENTES DA PLANILHA: " + Ca.join(", "), { bold: true, cor: d, borda: false }); }
la.views = [{ state: "frozen", ySplit: xa }];
ka.conferencia = { ws: la, ausentes: Ca, linhaGlobal: ta, linhaTeto: qa, linhaRegra: pa, primeiraLinha: Aa, ultimaLinha: Ba };
return la;
}
function L(ea, fa, ga, ha, ia, ja, ka, la) {
var ma = ea.addWorksheet("Resumo", { properties: { tabColor: { argb: ia.aba } } }), na;
ha.largs(ma, [34, 60]);
na = x(ea, ma, ha, ia, fa, ga, la, 2);
var oa = fa.cab.orgao || "[PREENCHER: cliente]", pa = [["Cliente", oa], ["Obra", fa.cab.obra || "[PREENCHER: obra]"], ["Local", w(fa)], ["Orçamento nº", fa.cab.numero], ["Data-base", fa.cab.dataBase || "não informada"],
["Prazo de execução", (ga && ga.prazoTexto) || "{prazo}"], ["Validade da proposta", ga && ga.validadeDias ? ga.validadeDias + " dias" : "{validade}"]];
pa.forEach(function (ra) { ha.put(ma, na, 1, ra[0], { bold: true, fill: ia.faixa }); ha.put(ma, na, 2, ra[1], { al: "left" }); na++; });
na++;
ha.put(ma, na, 1, "VALOR TOTAL", { bold: true, fill: ia.cab, cor: e, size: 12 });
var qa = na; ha.put(ma, na, 2, 0, { bold: true, size: 12, fmt: f, al: "left" }); na++;
if (B(ja, ga, "bdiOculto")) { ma.mergeCells(na, 1, na, 2); ha.put(ma, na, 1, "Preço fechado: o BDI está embutido nos valores.", { borda: false, italic: true, size: 9 }); na++; }
return { ws: ma, linhaTotal: qa, prox: na + 1 };
}
function M(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Resumo por etapa", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [8, 48, 18, 12, 40]);
ma = x(ea, la, ha, ia, fa, ga, "Resumo por etapa", 5);
ha.head(la, ma, ["ETAPA", "DESCRIÇÃO", "VALOR (R$)", "PESO %", "PESO NO TOTAL"]); var na = ma; ma++;
var oa = ma;
ka.forEach(function (sa, ta) {
ha.put(la, ma, 1, sa.numero, { al: "center" }); ha.put(la, ma, 2, sa.nome + (sa.opcional ? " (opcional)" : ""));
ha.put(la, ma, 3, sa.preco, { fmt: f });
ma++;
});
var pa = ma - 1, qa = ma;
ha.put(la, qa, 2, "TOTAL", { bold: true, fill: ia.faixa }); ha.put(la, qa, 1, "", { fill: ia.faixa });
ha.put(la, qa, 3, { formula: "SUM(C" + oa + ":C" + pa + ")", result: fa.tot.precoVenda }, { bold: true, fmt: f, fill: ia.faixa });
for (var ra = oa; ra <= pa; ra++) {
ha.put(la, ra, 4, { formula: "IFERROR(C" + ra + "/C$" + qa + ",0)", result: fa.tot.precoVenda ? ka[ra - oa].preco / fa.tot.precoVenda : 0 }, { fmt: "0.00%" });
ha.put(la, ra, 5, { formula: "C" + ra, result: ka[ra - oa].preco }, { fmt: ";;;" });
}
ha.put(la, qa, 4, 1, { fmt: "0.00%", bold: true, fill: ia.faixa }); ha.put(la, qa, 5, "", { fill: ia.faixa });
la.addConditionalFormatting({ ref: "E" + oa + ":E" + pa, rules: [{ type: "dataBar", priority: 1, gradient: false, showValue: false, cfvo: [{ type: "num", value: 0 }, { type: "max" }], color: { argb: ia.acento } }] });
return { ws: la, linhaTotal: qa, primeira: oa, ultima: pa };
}
function N(ea, fa, ga, ha, ia, ja, ka, la) {
la = la || {};
var ma = ea.addWorksheet(la.nome || "Itens por etapa", { properties: { tabColor: { argb: ia.aba } } }), na;
var oa = !!la.criterio, pa = oa ? 7 : 6;
ha.largs(ma, oa ? [9, 54, 7, 12, 15, 16, 38] : [9, 56, 8, 12, 16, 18]);
na = x(ea, ma, ha, ia, fa, ga, la.titulo || "Itens por etapa", pa);
var qa = ["ITEM", "DESCRIÇÃO", "UN.", "QUANT.", "PREÇO UNIT.", "TOTAL"]; if (oa) qa.push("CRITÉRIO DE MEDIÇÃO");
ha.head(ma, na, qa); var ra = na; na++;
var sa = [];
ka.forEach(function (ta) {
ha.faixa(ma, na, pa, ta.numero + "  " + ta.nome + (ta.opcional ? "  (opcional)" : ""), ia.acento); na++;
var ua = na;
ta.itens.forEach(function (wa, xa) {
ha.put(ma, na, 1, wa.numero, { al: "center" }); ha.put(ma, na, 2, wa.descricao, { wrap: true }); ha.put(ma, na, 3, wa.unidade, { al: "center" });
ha.put(ma, na, 4, wa.quantidade, { fmt: h }); ha.put(ma, na, 5, wa.pu, { fmt: f }); ha.put(ma, na, 6, wa.total, { fmt: f });
if (oa) ha.put(ma, na, 7, "Medição por " + (wa.unidade || "unidade") + " executada e conferida em boletim.", { wrap: true, size: 9 });
if (xa % 2) for (var ya = 1; ya <= pa; ya++) ma.getCell(na, ya).fill = ha.fillS(ia.zebra);
na++;
});
ha.put(ma, na, 1, "", { fill: ia.faixa }); ha.put(ma, na, 2, "Subtotal " + ta.numero + " — " + ta.nome, { bold: true, fill: ia.faixa });
for (var va = 3; va <= pa; va++) ha.put(ma, na, va, "", { fill: ia.faixa });
ha.put(ma, na, 6, { formula: "SUM(F" + ua + ":F" + (na - 1) + ")", result: ta.preco }, { bold: true, fmt: f, fill: ia.faixa });
sa.push(na); na++;
});
ha.put(ma, na, 2, "TOTAL GERAL", { bold: true, fill: ia.cab, cor: e });
ha.put(ma, na, 6, { formula: sa.map(function (ta) { return "F" + ta; }).join("+"), result: fa.tot.precoVenda }, { bold: true, fmt: f, fill: ia.cab, cor: e });
ma.views = [{ state: "frozen", ySplit: ra }];
return { ws: ma, linhaTotal: na, subtotais: sa };
}
function O(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Pagamento por etapa", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [8, 46, 18, 12, 46]);
ma = x(ea, la, ha, ia, fa, ga, "Pagamento por etapa", 5);
var na = E(fa, ga), oa = C(ja, ga, "pagamento");
if (oa) { la.mergeCells(ma, 1, ma, 5); ha.put(la, ma, 1, D(oa, na), { borda: false, wrap: true }); la.getRow(ma).height = 34; ma += 2; }
ha.head(la, ma, ["ETAPA", "DESCRIÇÃO", "VALOR A PAGAR", "% DO TOTAL", "QUANDO"]); ma++;
var pa = ma;
ka.forEach(function (qa) {
ha.put(la, ma, 1, qa.numero, { al: "center" }); ha.put(la, ma, 2, qa.nome); ha.put(la, ma, 3, qa.preco, { fmt: f });
ha.put(la, ma, 4, { formula: "IFERROR(C" + ma + "/C$" + (pa + ka.length) + ",0)", result: fa.tot.precoVenda ? qa.preco / fa.tot.precoVenda : 0 }, { fmt: "0.00%" });
ha.put(la, ma, 5, "Após a medição e a conferência da etapa concluída", { size: 9 });
ma++;
});
ha.put(la, ma, 2, "TOTAL", { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa });
ha.put(la, ma, 3, { formula: "SUM(C" + pa + ":C" + (ma - 1) + ")", result: fa.tot.precoVenda }, { bold: true, fmt: f, fill: ia.faixa });
ha.put(la, ma, 4, { formula: "SUM(D" + pa + ":D" + (ma - 1) + ")", result: 1 }, { bold: true, fmt: "0.00%", fill: ia.faixa }); ha.put(la, ma, 5, "", { fill: ia.faixa });
return { ws: la, linhaTotal: ma };
}
function P(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Incluso e excluso", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [60, 60]);
ma = x(ea, la, ha, ia, fa, ga, "Incluso, excluso, premissas e garantias", 2);
var na = E(fa, ga);
ha.head(la, ma, ["O QUE ESTÁ INCLUSO", "O QUE NÃO ESTÁ INCLUSO"]); ma++;
var oa = C(ja, ga, "excluso") || C(ja, ga, "imprevistos") || "[a informar: o que não está incluso]";
var pa = Math.max(ka.length, 1), qa = ma;
ka.forEach(function (ra, sa) { ha.put(la, ma + sa, 1, "• " + ra.nome + (ra.opcional ? " (opcional)" : ""), { wrap: true }); ha.put(la, ma + sa, 2, "", { wrap: true }); });
la.mergeCells(qa, 2, qa + pa - 1, 2); ha.put(la, qa, 2, D(oa, na), { wrap: true });
ma += pa + 1;
[["Premissas", "premissas"], ["Garantias", "garantia"], ["Aviso aos moradores", "aviso"], ["Aprovação em assembleia", "assembleia"], ["Visita técnica", "visita"], ["Horário de execução", "horario"], ["Interferência no funcionamento", "interferencia"]].forEach(function (ra) {
var sa = C(ja, ga, ra[1]);
if (ra[1] === "premissas" && !sa) sa = ga && ga.premissas ? ga.premissas : "";
if (!sa) return;
ha.put(la, ma, 1, ra[0], { bold: true, fill: ia.faixa }); ha.put(la, ma, 2, "", { fill: ia.faixa }); ma++;
la.mergeCells(ma, 1, ma, 2); ha.put(la, ma, 1, D(sa, na), { wrap: true }); la.getRow(ma).height = 46; ma += 2;
});
return { ws: la };
}
function Q(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Cronograma", { properties: { tabColor: { argb: ia.aba } } }), ma = A(fa, ga, ka), na = n("CronoEstilo");
if (ma.erro) {
ha.largs(la, [90]); ha.put(la, 1, 1, "Cronograma — PENDÊNCIA", { bold: true, size: 12, borda: false }); ha.put(la, 3, 1, ma.erro + " O cronograma não foi inventado: elabore as durações e dependências das etapas e gere de novo.", { cor: d, bold: true, borda: false, wrap: true });
return { ws: la, erro: ma.erro };
}
var oa = fa.rt || {};
var pa = na.xlsx(la, ma.m, ma.estilo, { fonte: ia.fonte, cabCor: ia.cab, corBarra: ia.acento, hoje: ga && ga.hoje, titulo: "Cronograma — " + (fa.cab.obra || ""), rt: { nome: oa.nome, registro: oa.registro, art: fa.art && fa.art.numero, tipoArt: fa.art && fa.art.tipo } });
return { ws: la, m: ma.m, estilo: ma.estilo, ref: pa };
}
function R(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Custo por m²", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [8, 44, 18, 16, 20]);
ma = x(ea, la, ha, ia, fa, ga, "Custo por m² construído", 5);
ha.put(la, ma, 2, "Área construída (m²)", { bold: true, fill: ia.faixa }); var na = ma;
ha.entrada(la, ma, 3, ga && ga.areaM2 ? j(ga.areaM2) : null, h);
ha.put(la, ma, 4, ga && ga.areaM2 ? "" : "informe a área", { borda: false, italic: true, cor: d, size: 9 }); ma += 2;
ha.head(la, ma, ["ETAPA", "DESCRIÇÃO", "VALOR (R$)", "R$/m²", "% DO TOTAL"]); ma++;
var oa = ma;
ka.forEach(function (pa) {
ha.put(la, ma, 1, pa.numero, { al: "center" }); ha.put(la, ma, 2, pa.nome); ha.put(la, ma, 3, pa.preco, { fmt: f });
ha.put(la, ma, 4, { formula: 'IF($C$' + na + '>0,C' + ma + '/$C$' + na + ',"informe a área")', result: "informe a área" }, { fmt: f });
ha.put(la, ma, 5, { formula: "IFERROR(C" + ma + "/C$" + (oa + ka.length) + ",0)", result: fa.tot.precoVenda ? pa.preco / fa.tot.precoVenda : 0 }, { fmt: "0.00%" });
ma++;
});
ha.put(la, ma, 2, "TOTAL", { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa });
ha.put(la, ma, 3, { formula: "SUM(C" + oa + ":C" + (ma - 1) + ")", result: fa.tot.precoVenda }, { bold: true, fmt: f, fill: ia.faixa });
ha.put(la, ma, 4, { formula: 'IF($C$' + na + '>0,C' + ma + '/$C$' + na + ',"informe a área")', result: "informe a área" }, { bold: true, fmt: f, fill: ia.faixa });
ha.put(la, ma, 5, { formula: "SUM(E" + oa + ":E" + (ma - 1) + ")", result: 1 }, { bold: true, fmt: "0.00%", fill: ia.faixa });
return { ws: la, linhaTotal: ma };
}
function S(ea, fa, ga, ha, ia, ja) {
var ka = ea.addWorksheet("Equipamentos", { properties: { tabColor: { argb: ia.aba } } }), la;
ha.largs(ka, [8, 50, 12, 16, 18]);
la = x(ea, ka, ha, ia, fa, ga, "Equipamentos com horas de uso", 5);
ha.head(ka, la, ["Nº", "EQUIPAMENTO", "HORAS", "R$/HORA", "CUSTO (R$)"]); la++;
var ma = (ga && ga.equipamentos && ga.equipamentos.length) ? ga.equipamentos : null, na = la, oa = ma ? ma.length : 3;
for (var pa = 0; pa < oa; pa++) {
var qa = ma ? ma[pa] : null;
ha.put(ka, la, 1, pa + 1, { al: "center" });
if (qa) { ha.put(ka, la, 2, qa.descricao); ha.put(ka, la, 3, j(qa.horas), { fmt: h }); ha.put(ka, la, 4, j(qa.custoHora), { fmt: f }); }
else { ha.entrada(ka, la, 2, null); ha.entrada(ka, la, 3, null, h); ha.entrada(ka, la, 4, null, f); }
ha.put(ka, la, 5, { formula: "C" + la + "*D" + la, result: qa ? k(j(qa.horas) * j(qa.custoHora)) : 0 }, { fmt: f });
la++;
}
ha.put(ka, la, 2, "TOTAL", { bold: true, fill: ia.faixa }); ha.put(ka, la, 1, "", { fill: ia.faixa });
ha.put(ka, la, 3, { formula: "SUM(C" + na + ":C" + (la - 1) + ")", result: 0 }, { bold: true, fmt: h, fill: ia.faixa }); ha.put(ka, la, 4, "", { fill: ia.faixa });
ha.put(ka, la, 5, { formula: "SUM(E" + na + ":E" + (la - 1) + ")", result: 0 }, { bold: true, fmt: f, fill: ia.faixa });
if (!ma) { ka.mergeCells(la + 2, 1, la + 2, 5); ha.put(ka, la + 2, 1, "As linhas amarelas são para preencher: o orçamento não traz os equipamentos e as horas de cada um.", { borda: false, italic: true, cor: d, size: 9 }); }
return { ws: ka };
}
function T(ea, fa, ga, ha, ia, ja) {
var ka = [];
ia.forEach(function (la) { la.itens.forEach(function (ma) { if (/mobiliza|desmobiliza/i.test(ma.descricao)) ka.push(ma); }); });
ea.mergeCells(ja, 1, ja, 6); ga.put(ea, ja, 1, "MOBILIZAÇÃO E DESMOBILIZAÇÃO", { bold: true, fill: ha.acento, cor: e }); ja++;
if (ka.length) ka.forEach(function (la) { ga.put(ea, ja, 1, la.numero, { al: "center" }); ga.put(ea, ja, 2, la.descricao); ga.put(ea, ja, 3, la.unidade, { al: "center" }); ga.put(ea, ja, 4, la.quantidade, { fmt: h }); ga.put(ea, ja, 5, la.pu, { fmt: f }); ga.put(ea, ja, 6, la.total, { fmt: f }); ja++; });
else { ea.mergeCells(ja, 1, ja, 6); ga.put(ea, ja, 1, "Nenhum item de mobilização ou desmobilização no orçamento: confira se estão previstos em outra etapa.", { italic: true, cor: d, size: 9 }); ja++; }
return ja + 1;
}
function U(ea, fa, ga, ha, ia, ja) {
var ka = ea.addWorksheet("Segurança e medição", { properties: { tabColor: { argb: ia.aba } } }), la, ma = E(fa, ga);
ha.largs(ka, [32, 90]);
la = x(ea, ka, ha, ia, fa, ga, "Segurança do trabalho, responsabilidade técnica e medição", 2);
[["Segurança do trabalho (NR-18, NR-35, NR-10)", "seguranca"], ["ART / RRT", "art"], ["Paradas programadas", "paradas"], ["Medição", "medicao"]].forEach(function (na) {
var oa = C(ja, ga, na[1]); if (!oa) return;
ha.put(ka, la, 1, na[0], { bold: true, fill: ia.faixa, wrap: true }); ha.put(ka, la, 2, D(oa, ma), { wrap: true }); ka.getRow(la).height = 64; la++;
});
return { ws: ka };
}
function V(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Rateio por unidade", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [8, 34, 16, 18, 22]);
ma = x(ea, la, ha, ia, fa, ga, "Rateio por unidade", 5);
var na = (ga && ga.rateio) || { criterio: "fracao", unidades: [] }, oa = na.criterio === "igual", pa = na.unidades && na.unidades.length ? na.unidades : null;
ha.put(la, ma, 2, "Valor total da obra", { bold: true, fill: ia.faixa }); var qa = ma;
ha.put(la, ma, 3, fa.tot.precoVenda, { fmt: f, bold: true }); ma++;
ha.put(la, ma, 2, "Critério de rateio", { bold: true, fill: ia.faixa }); ha.put(la, ma, 3, oa ? "Partes iguais" : "Fração ideal", { bold: true }); ma += 2;
ha.head(la, ma, ["Nº", "UNIDADE", "FRAÇÃO IDEAL", "VALOR DA UNIDADE", ""]); var ra = ma; ma++;
var sa = ma, ta = pa ? pa.length : 4;
for (var ua = 0; ua < ta; ua++) {
var va = pa ? pa[ua] : null;
ha.put(la, ma, 1, ua + 1, { al: "center" });
if (va) ha.put(la, ma, 2, va.nome); else ha.entrada(la, ma, 2, null);
if (oa) ha.put(la, ma, 3, { formula: "1/COUNTA($B$" + sa + ":$B$" + (sa + ta - 1) + ")", result: va ? 1 / ta : 0 }, { fmt: "0.0000%" });
else if (va) ha.put(la, ma, 3, j(va.fracao), { fmt: "0.0000%" }); else ha.entrada(la, ma, 3, null, "0.0000%");
ha.put(la, ma, 4, { formula: "ROUND($C$" + qa + "*C" + ma + ",2)", result: k(fa.tot.precoVenda * (va ? (oa ? 1 / ta : j(va.fracao)) : 0)) }, { fmt: f });
ma++;
}
ha.put(la, ma, 2, "TOTAL", { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa });
ha.put(la, ma, 3, { formula: "SUM(C" + sa + ":C" + (ma - 1) + ")", result: 1 }, { bold: true, fmt: "0.0000%", fill: ia.faixa });
ha.put(la, ma, 4, { formula: "SUM(D" + sa + ":D" + (ma - 1) + ")", result: 0 }, { bold: true, fmt: f, fill: ia.faixa });
ha.put(la, ma + 1, 2, "Diferença de centavos", { italic: true, size: 9 }); ha.put(la, ma + 1, 4, { formula: "$C$" + qa + "-D" + ma, result: 0 }, { fmt: f, size: 9 });
ha.put(la, ma + 2, 2, "Confere?", { italic: true, size: 9 }); ha.put(la, ma + 2, 3, { formula: 'IF(ROUND(C' + ma + ',6)=1,"a soma das frações fecha em 100%","AS FRAÇÕES NÃO SOMAM 100%")', result: "" }, { size: 9, bold: true });
if (!pa) { la.mergeCells(ma + 4, 1, ma + 4, 5); ha.put(la, ma + 4, 1, "As unidades não foram informadas: preencha as linhas amarelas (nome e fração ideal). O rateio por unidade não vem do orçamento.", { borda: false, italic: true, cor: d, size: 9, wrap: true }); la.getRow(ma + 4).height = 30; }
return { ws: la, linhaTotal: ma, primeira: sa, ultima: ma - 1 };
}
function W(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Comparativo de opções", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [8, 50, 18, 20, 18]);
ma = x(ea, la, ha, ia, fa, ga, "Comparativo de opções", 5);
var na = ka.filter(function (sa) { return !sa.opcional; }), oa = ka.filter(function (sa) { return sa.opcional; });
var pa = k(na.reduce(function (sa, ta) { return sa + ta.preco; }, 0));
ha.head(la, ma, ["Nº", "OPÇÃO", "VALOR DA OPÇÃO", "TOTAL COM A OPÇÃO", "DIFERENÇA"]); ma++;
ha.put(la, ma, 1, "", { al: "center" }); ha.put(la, ma, 2, "Base (sem opcionais)", { bold: true }); ha.put(la, ma, 3, pa, { fmt: f });
ha.put(la, ma, 4, pa, { fmt: f, bold: true }); ha.put(la, ma, 5, 0, { fmt: f }); var qa = ma; ma++;
if (!oa.length) { la.mergeCells(ma, 1, ma, 5); ha.put(la, ma, 1, "Este orçamento não tem etapas opcionais marcadas. Marque a etapa como opcional no orçamento para compará-la aqui.", { italic: true, borda: false, size: 9 }); ma++; }
oa.forEach(function (sa, ta) {
ha.put(la, ma, 1, ta + 1, { al: "center" }); ha.put(la, ma, 2, sa.numero + " " + sa.nome); ha.put(la, ma, 3, sa.preco, { fmt: f });
ha.put(la, ma, 4, { formula: "$C$" + qa + "+C" + ma, result: k(pa + sa.preco) }, { fmt: f }); ha.put(la, ma, 5, { formula: "D" + ma + "-$D$" + qa, result: sa.preco }, { fmt: f }); ma++;
});
if (oa.length > 1) {
var ra = k(oa.reduce(function (sa, ta) { return sa + ta.preco; }, 0));
ha.put(la, ma, 2, "Todas as opções", { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa });
ha.put(la, ma, 3, { formula: "SUM(C" + (qa + 1) + ":C" + (ma - 1) + ")", result: ra }, { fmt: f, bold: true, fill: ia.faixa });
ha.put(la, ma, 4, { formula: "$C$" + qa + "+C" + ma, result: k(pa + ra) }, { fmt: f, bold: true, fill: ia.faixa }); ha.put(la, ma, 5, { formula: "D" + ma + "-$D$" + qa, result: ra }, { fmt: f, bold: true, fill: ia.faixa });
}
return { ws: la };
}
function X(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Desembolso mensal", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [8, 16, 18, 18, 14, 20]);
ma = x(ea, la, ha, ia, fa, ga, "Desembolso mensal", 6);
if (!ka || !ka.m) { la.mergeCells(ma, 1, ma, 6); ha.put(la, ma, 1, "PENDÊNCIA: sem cronograma elaborado não há desembolso mensal. " + ((ka && ka.erro) || ""), { cor: d, bold: true, borda: false, wrap: true }); return { ws: la }; }
var na = ka.m.fin, oa = (ga && ga.rateio) || {}, pa = oa.unidades && oa.unidades.length ? oa.unidades.length : 0;
ha.head(la, ma, ["Nº", "MÊS", "PARCELA (R$)", "ACUMULADO (R$)", "% ACUM.", pa && oa.criterio === "igual" ? "POR UNIDADE (PARTES IGUAIS)" : "% DO MÊS"]); var qa = ma; ma++;
var ra = ma, sa;
for (sa = 0; sa < na.nMeses; sa++) {
ha.put(la, ma, 1, sa + 1, { al: "center" }); ha.put(la, ma, 2, na.rotulos[sa] || (sa + 1) + "º mês", { al: "center" }); ha.put(la, ma, 3, na.totais[sa].valor, { fmt: f });
ha.put(la, ma, 4, { formula: "SUM($C$" + ra + ":C" + ma + ")", result: na.totais[sa].acumValor }, { fmt: f });
ha.put(la, ma, 5, { formula: "IFERROR(D" + ma + "/$C$" + (ra + na.nMeses) + ",0)", result: na.totais[sa].acumPct / 100 }, { fmt: "0.00%" });
if (pa && oa.criterio === "igual") ha.put(la, ma, 6, { formula: "ROUND(C" + ma + "/" + pa + ",2)", result: k(na.totais[sa].valor / pa) }, { fmt: f });
else ha.put(la, ma, 6, { formula: "IFERROR(C" + ma + "/$C$" + (ra + na.nMeses) + ",0)", result: na.totais[sa].pct / 100 }, { fmt: "0.00%" });
ma++;
}
ha.put(la, ma, 2, "TOTAL", { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa });
ha.put(la, ma, 3, { formula: "SUM(C" + ra + ":C" + (ma - 1) + ")", result: na.total }, { bold: true, fmt: f, fill: ia.faixa });
ha.put(la, ma, 4, "", { fill: ia.faixa }); ha.put(la, ma, 5, "", { fill: ia.faixa }); ha.put(la, ma, 6, "", { fill: ia.faixa });
la.addConditionalFormatting({ ref: "C" + ra + ":C" + (ma - 1), rules: [{ type: "dataBar", priority: 1, gradient: false, showValue: true, cfvo: [{ type: "num", value: 0 }, { type: "max" }], color: { argb: ia.acento } }] });
return { ws: la, linhaTotal: ma, primeira: ra };
}
function Y(ea, fa, ga, ha, ia, ja) {
var ka = ea.addWorksheet("Imprevistos", { properties: { tabColor: { argb: d } } }), la;
ha.largs(ka, [44, 20, 50]);
la = x(ea, ka, ha, ia, fa, ga, "Verba de imprevistos", 3);
var ma = C(ja, ga, "imprevistos");
if (ma) { ka.mergeCells(la, 1, la, 3); ha.put(ka, la, 1, D(ma, E(fa, ga)), { borda: false, wrap: true }); ka.getRow(la).height = 48; la += 2; }
ha.put(ka, la, 1, "Total da obra (sem a verba)", { bold: true, fill: ia.faixa }); ha.put(ka, la, 2, fa.tot.precoVenda, { fmt: f }); var na = la; la++;
ha.put(ka, la, 1, "Reserva para imprevistos (%)", { bold: true, fill: ia.faixa });
ha.entrada(ka, la, 2, ga && ga.imprevistosPct != null ? j(ga.imprevistosPct) / 100 : null, "0.00%"); var oa = la;
ha.put(ka, la, 3, ga && ga.imprevistosPct != null ? "" : "defina o percentual com o cliente", { borda: false, italic: true, cor: d, size: 9 }); la++;
ha.put(ka, la, 1, "VERBA DE IMPREVISTOS (R$)", { bold: true, fill: "FFFEE2E2", cor: d, size: 11 });
ha.put(ka, la, 2, { formula: "ROUND(B" + na + "*N(B" + oa + "),2)", result: ga && ga.imprevistosPct != null ? k(fa.tot.precoVenda * j(ga.imprevistosPct) / 100) : 0 }, { fmt: f, bold: true, fill: "FFFEE2E2", cor: d, size: 11 }); var pa = la; la++;
ha.put(ka, la, 1, "Total com a verba", { bold: true, fill: ia.cab, cor: e }); ha.put(ka, la, 2, { formula: "B" + na + "+B" + pa, result: fa.tot.precoVenda }, { fmt: f, bold: true, fill: ia.cab, cor: e });
ka.mergeCells(la + 2, 1, la + 2, 3); ha.put(ka, la + 2, 1, "A verba só é usada com a concordância do contratante, e o que não for gasto não é cobrado.", { borda: false, italic: true, size: 9 });
return { ws: ka, linhaVerba: pa };
}
function Z(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Opcionais", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [9, 54, 8, 12, 16, 18]);
ma = x(ea, la, ha, ia, fa, ga, "Itens opcionais com subtotal", 6);
var na = ka.filter(function (sa) { return sa.opcional; }), oa = [];
ka.forEach(function (sa) { if (!sa.opcional) sa.itens.forEach(function (ta) { if (ta.opcional) oa.push(ta); }); });
if (!na.length && !oa.length) { la.mergeCells(ma, 1, ma, 6); ha.put(la, ma, 1, "Este orçamento não tem etapas nem itens opcionais marcados. Marque como opcional no orçamento para listá-los aqui, fora do preço-base.", { italic: true, borda: false, size: 9, wrap: true }); la.getRow(ma).height = 30; return { ws: la }; }
ha.head(la, ma, ["ITEM", "DESCRIÇÃO", "UN.", "QUANT.", "PREÇO UNIT.", "TOTAL"]); ma++;
var pa = [];
na.forEach(function (sa) {
ha.faixa(la, ma, 6, sa.numero + "  " + sa.nome + "  (opcional)", ia.acento); ma++; var ta = ma;
sa.itens.forEach(function (va) { ha.put(la, ma, 1, va.numero, { al: "center" }); ha.put(la, ma, 2, va.descricao, { wrap: true }); ha.put(la, ma, 3, va.unidade, { al: "center" }); ha.put(la, ma, 4, va.quantidade, { fmt: h }); ha.put(la, ma, 5, va.pu, { fmt: f }); ha.put(la, ma, 6, va.total, { fmt: f }); ma++; });
ha.put(la, ma, 2, "Subtotal — " + sa.nome, { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa }); for (var ua = 3; ua <= 5; ua++) ha.put(la, ma, ua, "", { fill: ia.faixa });
ha.put(la, ma, 6, { formula: "SUM(F" + ta + ":F" + (ma - 1) + ")", result: sa.preco }, { bold: true, fmt: f, fill: ia.faixa }); pa.push(ma); ma++;
});
if (oa.length) {
ha.faixa(la, ma, 6, "Itens opcionais dentro de etapas do preço-base", ia.acento); ma++; var qa = ma;
oa.forEach(function (sa) { ha.put(la, ma, 1, sa.numero, { al: "center" }); ha.put(la, ma, 2, sa.descricao, { wrap: true }); ha.put(la, ma, 3, sa.unidade, { al: "center" }); ha.put(la, ma, 4, sa.quantidade, { fmt: h }); ha.put(la, ma, 5, sa.pu, { fmt: f }); ha.put(la, ma, 6, sa.total, { fmt: f }); ma++; });
ha.put(la, ma, 2, "Subtotal — itens opcionais avulsos", { bold: true, fill: ia.faixa }); ha.put(la, ma, 1, "", { fill: ia.faixa }); for (var ra = 3; ra <= 5; ra++) ha.put(la, ma, ra, "", { fill: ia.faixa });
ha.put(la, ma, 6, { formula: "SUM(F" + qa + ":F" + (ma - 1) + ")", result: 0 }, { bold: true, fmt: f, fill: ia.faixa }); pa.push(ma); ma++;
}
return { ws: la, subtotais: pa };
}
function _(ea, fa, ga, ha, ia, ja, ka) {
var la = ea.addWorksheet("Itens avulsos", { properties: { tabColor: { argb: ia.aba } } }), ma;
ha.largs(la, [9, 54, 8, 12, 16, 18, 24]);
ma = x(ea, la, ha, ia, fa, ga, "Serviços da reforma (itens avulsos)", 7);
ha.head(la, ma, ["ITEM", "SERVIÇO", "UN.", "QUANT.", "PREÇO UNIT.", "TOTAL", "ETAPA"]); var na = ma; ma++;
var oa = ma;
ka.forEach(function (pa) { pa.itens.forEach(function (qa, ra) {
ha.put(la, ma, 1, qa.numero, { al: "center" }); ha.put(la, ma, 2, qa.descricao, { wrap: true }); ha.put(la, ma, 3, qa.unidade, { al: "center" }); ha.put(la, ma, 4, qa.quantidade, { fmt: h });
ha.put(la, ma, 5, qa.pu, { fmt: f }); ha.put(la, ma, 6, qa.total, { fmt: f }); ha.put(la, ma, 7, pa.nome + (qa.opcional || pa.opcional ? " (opcional)" : ""), { size: 9 }); ma++;
}); });
ha.put(la, ma, 2, "TOTAL", { bold: true, fill: ia.cab, cor: e }); ha.put(la, ma, 6, { formula: "SUM(F" + oa + ":F" + (ma - 1) + ")", result: fa.tot.precoVenda }, { bold: true, fmt: f, fill: ia.cab, cor: e });
la.views = [{ state: "frozen", ySplit: na }];
return { ws: la, linhaTotal: ma };
}
function $(ea, fa, ga, ha) {
var ia = b[fa], ja = Object.assign({}, ia);
if (ja.empresa && ha && ha.empresa) {
var ka = o(ha.empresa.corPrimaria), la = o(ha.empresa.corSecundaria);
if (ka) ja.cab = ka; if (la) ja.acento = la;
if (ka || la) { ja.faixa = "FFE2E8F0"; ja.zebra = "FFF8FAFC"; ja.borda = "FFCBD5E1"; }
}
var ma = v(ja), na = new ea.Workbook(), oa = { wb: na, abas: {} }, pa = z(ga), qa = function (xa) { return B(fa, ha, xa); };
na.creator = i((ha && ha.empresa && ha.empresa.nome) || ga.emp && ga.emp.nome) || "OrçaPRO"; na.created = new Date();
var ra = { residencial: "Proposta — obra residencial", comercial: "Proposta — obra comercial", industrial: "Proposta — obra industrial", condominio: "Proposta — condomínio", reforma: "Proposta — reforma" }[fa];
var sa = (qa("resumo") || qa("capa")) ? L(na, ga, ha, ma, ja, fa, pa, ra) : null, ta = null, ua = null;
if (qa("resumoEtapas")) ta = M(na, ga, ha, ma, ja, fa, pa);
if (sa) { sa.ws.getCell(sa.linhaTotal, 2).value = ta ? { formula: "'Resumo por etapa'!C" + ta.linhaTotal, result: ga.tot.precoVenda } : ga.tot.precoVenda; }
if (qa("sintetico")) ua = N(na, ga, ha, ma, ja, fa, pa, fa === "industrial" ? { nome: "Itens e medição", titulo: "Itens e critério de medição", criterio: qa("criterioMedicao") } : (fa === "reforma" ? { nome: "Itens por etapa" } : {}));
if (fa === "industrial" && ua) {
T(ua.ws, ga, ma, ja, pa, ua.linhaTotal + 2);
}
var va = null;
if (fa === "reforma" && qa("sintetico")) oa.abas.avulsos = _(na, ga, ha, ma, ja, fa, pa);
if (fa === "comercial" && qa("custoM2")) oa.abas.custoM2 = R(na, ga, ha, ma, ja, fa, pa);
if (fa === "industrial" && qa("equipamentos")) oa.abas.equipamentos = S(na, ga, ha, ma, ja, fa);
if (fa === "industrial" && qa("seguranca")) oa.abas.seguranca = U(na, ga, ha, ma, ja, fa);
if (qa("condicoesPagamento")) oa.abas.pagamento = O(na, ga, ha, ma, ja, fa, pa);
if (qa("incluso") || qa("premissas") || qa("garantias")) oa.abas.incluso = P(na, ga, ha, ma, ja, fa, pa);
if (fa === "condominio" && qa("rateio")) oa.abas.rateio = V(na, ga, ha, ma, ja, fa, pa);
if (fa === "condominio" && qa("comparativo")) oa.abas.comparativo = W(na, ga, ha, ma, ja, fa, pa);
if (fa === "reforma" && qa("imprevistos")) oa.abas.imprevistos = Y(na, ga, ha, ma, ja, fa);
if (fa === "reforma" && qa("opcionais")) oa.abas.opcionais = Z(na, ga, ha, ma, ja, fa, pa);
if (qa("cronograma") || (fa === "condominio" && qa("desembolso"))) {
var wa = (n("CronoEstilo").PADRAO_PERFIL || {})[fa] || "simples";
if (qa("cronograma")) { oa.abas.cronograma = Q(na, ga, ha, ma, ja, fa, wa); va = oa.abas.cronograma; }
if (fa === "condominio" && qa("desembolso")) oa.abas.desembolso = X(na, ga, ha, ma, ja, fa, va || A(ga, Object.assign({}, ha, { estiloCronograma: "simples" }), "simples"));
}
oa.abas.resumo = sa; oa.abas.resumoEtapas = ta; oa.abas.itens = ua; oa.precos = pa;
return oa;
}
function aa(ea, fa, ga, ha) {
if (!b[fa]) throw new Error("Perfil sem planilha: " + i(fa));
ha = ha || {};
var ia = (fa === "prefeitura" || fa === "edital") ? I(ea, fa, ga, ha) : $(ea, fa, ga, ha);
ia.perfil = fa;
return ia;
}
function ba(ea) { var fa = []; ea.eachSheet(function (ga) { fa.push(ga.name); }); return fa; }
function ca(ea, fa, ga, ha) {
var ia = aa(ea, fa, ga, ha);
ia.wb.calcProperties = { fullCalcOnLoad: true };
return Promise.resolve(ia.wb.xlsx.writeBuffer()).then(function (ja) {
return typeof Blob !== "undefined" ? new Blob([ja], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }) : ja;
});
}
var da = { ESTETICA: b, construir: aa, gerar: ca, abas: ba, extenso: u, precos: z, nomeAba: l, preencher: D };
a.SaidasXls = da;
if (typeof module !== "undefined" && module.exports) module.exports = da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
