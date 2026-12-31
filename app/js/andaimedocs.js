/*RA:4a83f5b178667ac50a7b2b14faf4539f:be32690fb9b51a825553cede80cd3e6c*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function c() { return b("Andaime", "./andaime.js"); }
function d(ga) { return Array.isArray(ga) ? ga : []; }
function e(ga) { return ga == null ? ga : JSON.parse(JSON.stringify(ga)); }
function f(ga, ha) { if (ga == null || ga === "") return ha; var ia = Number(String(ga).replace(",", ".")); return isFinite(ia) ? ia : ha; }
function g(ga) { return Math.round(ga * 1e3) / 1e3; }
function h(ga) { return Math.round(ga * 1e4) / 1e4; }
function i(ga, ha) { ha = ha == null ? 2 : ha; return (Math.round(f(ga, 0) * Math.pow(10, ha)) / Math.pow(10, ha)).toFixed(ha).replace(".", ","); }
function j(ga) { return String(ga == null ? "" : ga).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(ga, ha) { var ia = ga == null ? "" : String(ga).trim(); return ia ? j(ia) : '<span class="ph">[' + j(ha) + "]</span>"; }
function l(ga) {
var ha = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(String(ga || ""));
return ha ? ha[3] + "/" + ha[2] + "/" + ha[1] + (ha[4] ? " " + ha[4] + ":" + ha[5] : "") : String(ga || "");
}
function m() { return new Date().toISOString(); }
var n = 7;
var o = {
NR18: "NR-18 (texto 2026, Portaria MTE 836/2026)",
NR35: "NR-35 35.1.1",
N6494: "NBR 6494:1990 (exemplar não licenciado; vigência não confirmada — conferir)",
HSA: "HSA Irlanda, Code of Practice for Access and Working Scaffolds (2007) — referência estrangeira, não norma BR",
R1: "apostila de montador / material de empresa de andaimes — fonte secundária, conferir"
};
var p = {
"Pontalete": "tubo vertical que leva a carga ao chão",
"Longitudinal": "tubo horizontal ao longo do andaime: liga os pontaletes, apoia as transversais e forma o guarda-corpo",
"Transversal": "tubo horizontal no sentido da largura, sob o piso, que apoia os pranchões",
"Diagonal": "tubo inclinado que trava o andaime contra deformação (contraventamento)",
"Tubo de Amarração": "tubo curto que liga o andaime ao olhal fixado na estrutura (ancoragem)",
"Poste de Guarda-corpo": "tubo curto vertical no meio do vão que divide o guarda-corpo e o apoia na longitudinal do piso",
"Tubo": "tubo de aço do andaime",
bracFixa: "abraçadeira de 90° que prende um tubo ao outro em ângulo reto (travessa no pontalete, transversal na longitudinal)",
bracGiratoria: "abraçadeira que prende um tubo ao outro em qualquer ângulo (diagonais)",
luva: "peça que emenda dois tubos ponta a ponta",
baseRegulavel: "placa de apoio com haste rosqueada, sob o pontalete, para nivelar",
baseFixa: "placa de apoio fixa, sob o pontalete",
rodizio: "roda com trava, para andaime móvel (nunca deslocar com gente em cima)",
calco: "pedaço de pranchão sob a base, que espalha a carga no solo",
pranchaMadeira: "tábua grossa do piso de trabalho (pranchão)",
pisoMetalico: "piso de aço com gancho que engata na transversal",
alcapao: "abertura no piso, com tampa, por onde passa a escada de acesso",
rodapeMadeira: "tábua em pé na borda do piso, que impede a queda de ferramenta e material",
abracRodape: "abraçadeira que prende a tábua do rodapé ao pontalete",
presilhaPrancha: "presilha que trava o pranchão e impede o desencaixe",
escadaMao: "escada de acesso entre os pisos, presa ao andaime",
escadaMarinheiro: "escada fixa vertical (marinheiro), em módulos de 2,00 m",
olhal: "ponto fixado na estrutura, por onde passa o tubo de amarração",
tela: "tela de proteção da fachada (em m²), contra queda de material"
};
function q(ga) { var ha = ga.cod === "tubo" ? (ga.papelTubo || "Tubo") : ga.cod; return p[ha] || ga.descricao || ""; }
function r(ga, ha) { var ia = ga * (100 + ha) / 100; return Math.ceil(Math.round(ia * 1e6) / 1e6); }
function s(ga, ha, ia) {
var ja = c(); ha = ha || {}; ia = ia || {};
if (!ja || !ga || !ga.ok) return { ok: false, motivo: "Sem modelo de andaime montado.", linhas: [], totais: { pecas: 0, pesoKg: 0, m2Tela: 0 }, html: "" };
var ka = f(ha.reserva != null ? ha.reserva : ia.reserva, 0); if (ka < 0) ka = 0; if (ka > 100) ka = 100;
var la = ja.pecasLocacao(ga), ma = 0, na = 0, oa = 0, pa = 0, qa = [];
var ra = la.map(function (ua) {
var va = ua.cod === "tela", wa = ka > 0 ? (va ? Math.ceil(Math.round(ua.qtd * (100 + ka) / 100 * 1e6) / 1e6) : r(ua.qtd, ka)) : null;
if (!va) { ma += ua.qtd; if (wa != null) pa += wa; }
if (ua.pesoTotal != null) { na += ua.pesoTotal; if (wa != null && ua.pesoUnit != null) oa += ua.pesoUnit * wa; } else qa.push(ua.nomeLocacao);
var xa = { item: ua.item, cod: ua.cod, nome: ua.nomeLocacao, peca: ua.peca, dimensoes: ua.dimensoes, oQueE: q(ua), un: ua.un, qtd: ua.qtd, trazer: wa, comp: ua.comp, area: ua.area,
pesoUnit: ua.pesoUnit, pesoTotal: ua.pesoTotal, pesoTrazer: wa != null && ua.pesoUnit != null ? g(ua.pesoUnit * wa) : null, fonte: ua.fonte, confirmarRT: !!ua.confirmarRT };
if (ua.refCatalogo) xa.refCatalogo = ua.refCatalogo;
return xa;
});
var sa = { pecas: ma, pesoKg: g(na), m2Tela: ga.tela && ga.tela.area > 0 ? ga.tela.area : 0, reservaPct: ka,
pecasTrazer: ka > 0 ? pa : null, pesoTrazerKg: ka > 0 ? g(oa) : null, linhasSemPeso: qa };
var ta = { ok: true, cab: e(ha), reserva: ka, linhas: ra, totais: sa, sistema: ga.sistema === "multidirecional" ? "multidirecional" : "tuboroll" };
ta.temRef = ra.some(function (ua) { return !!ua.refCatalogo; });
ta.html = v(ta);
return ta;
}
function t(ga) {
return '<table class="cab"><tr><td><b>Obra</b></td><td>' + k(ga.obra, "OBRA") + "</td><td><b>Local</b></td><td>" + k(ga.local, "LOCAL") + "</td></tr>" +
"<tr><td><b>Andaime</b></td><td>" + k(ga.andaime, "NOME / CÓDIGO DO ANDAIME") + "</td><td><b>Revisão / data</b></td><td>" + k(ga.revisao, "REVISÃO") + " — " + k(ga.data, "DATA") + "</td></tr>" +
"<tr><td><b>Responsável</b></td><td colspan=\"3\">" + k(ga.responsavel, "RESPONSÁVEL TÉCNICO") + "</td></tr></table>";
}
var u = "body{font-family:Arial,Helvetica,sans-serif;color:#1d2733;font-size:10pt;margin:14mm} h1{font-size:15pt;margin:0 0 4px} h2{font-size:12pt;margin:14px 0 4px;border-bottom:1px solid #9fb0c3}" +
"table{border-collapse:collapse;width:100%;margin:4px 0} td,th{border:1px solid #9fb0c3;padding:3px 5px;vertical-align:top} th{background:#e7eef6;text-align:left}" +
".n{text-align:right;white-space:nowrap} .ph{color:#b3261e;font-weight:600} .aviso{color:#b3261e;font-weight:600} .nota{font-size:8pt;color:#4a5664} .ok{color:#2e6b3f;font-weight:600}" +
".rt{color:#a86a10;font-size:8pt} table.cab td{border:0;padding:1px 6px 1px 0} .tot td{font-weight:700;background:#f1f6fb}";
function v(ga) {
var ha = ga.reserva > 0, ia = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Lista de locação do andaime</title><style>' + u + "</style></head><body>";
ia += "<h1>Lista de pedido de locação — andaime" + (ga.sistema === "multidirecional" ? " multidirecional" : "") + "</h1>" + t(ga.cab);
ia += '<p class="nota">Sem preço (custo é outra etapa). Nome da peça como a locadora escreve; confira com o pedido real da locadora. ' + (ha ? "Reserva de " + i(ga.reserva, 0) + " % sobre cada linha, arredondada para cima (coluna TRAZER)." : "Sem reserva (o responsável técnico decide).") + "</p>";
ia += "<table><tr><th>ITEM</th><th>QNT</th>" + (ha ? "<th>TRAZER</th>" : "") + "<th>PEÇA</th>" + (ga.temRef ? "<th>REF. CATÁLOGO</th>" : "") + "<th>O QUE É</th><th>UN</th><th>COMP. (m)</th><th>ÁREA (m²)</th><th>PESO UNIT (kg)</th><th>PESO TOTAL (kg)</th></tr>";
ga.linhas.forEach(function (ja) {
ia += "<tr><td class=\"n\">" + ja.item + '</td><td class="n">' + i(ja.qtd, ja.un === "m²" ? 2 : 0) + "</td>" + (ha ? '<td class="n"><b>' + i(ja.trazer, ja.un === "m²" ? 2 : 0) + "</b></td>" : "") +
"<td>" + j(ja.nome) + (ja.confirmarRT ? ' <span class="rt">(confirmar RT)</span>' : "") + "</td>" + (ga.temRef ? "<td>" + j(ja.refCatalogo || "") + "</td>" : "") + "<td>" + j(ja.oQueE) + "</td><td>" + j(ja.un) + '</td><td class="n">' + (ja.comp == null ? "" : i(ja.comp, 2)) +
'</td><td class="n">' + (ja.area == null ? "" : i(ja.area, 2)) + '</td><td class="n">' + (ja.pesoUnit == null ? '<span class="ph">[sem peso de fonte]</span>' : i(ja.pesoUnit, 2)) +
'</td><td class="n">' + (ja.pesoTotal == null ? "" : i(ja.pesoTotal, 2)) + "</td></tr>";
});
ia += '<tr class="tot"><td></td><td class="n">' + ga.totais.pecas + "</td>" + (ha ? '<td class="n">' + ga.totais.pecasTrazer + "</td>" : "") + "<td>Total geral (peças, sem a tela)</td>" + (ga.temRef ? "<td></td>" : "") + "<td></td><td></td><td></td><td></td><td></td>" +
'<td class="n">' + i(ga.totais.pesoKg, 2) + "</td></tr></table>";
ia += "<p>Tela de proteção: <b>" + i(ga.totais.m2Tela, 2) + " m²</b>." + (ha ? " Peso a transportar com a reserva: <b>" + i(ga.totais.pesoTrazerKg, 2) + " kg</b>." : "") + "</p>";
if (ga.totais.linhasSemPeso.length) ia += '<p class="aviso">Peso sem fonte (não somado no total): ' + j(ga.totais.linhasSemPeso.join("; ")) + ".</p>";
return ia + "</body></html>";
}
function w(ga, ha, ia) {
ia = ia || (ha && ha.cab) || {};
var ja = new ga.Workbook(), ka = ja.addWorksheet("Lista de locação"), la = ha.reserva > 0;
var ma = ["ITEM", "QNT"].concat(la ? ["TRAZER"] : []).concat(["PEÇA"]).concat(ha.temRef ? ["REF. CATÁLOGO"] : []).concat(["O QUE É", "UN", "COMP. (m)", "ÁREA (m²)", "PESO UNIT (kg)", "PESO TOTAL (kg)"]);
ka.columns = ma.map(function (sa, ta) { return { key: "c" + ta, width: sa === "PEÇA" ? 46 : (sa === "O QUE É" ? 56 : (sa === "REF. CATÁLOGO" ? 20 : 13)) }; });
ka.mergeCells(1, 1, 1, ma.length);
var na = ka.getCell(1, 1); na.value = "Lista de pedido de locação — andaime" + (ha.sistema === "multidirecional" ? " multidirecional" : ""); na.font = { bold: true, size: 13 };
var oa = [["Obra", ia.obra], ["Local", ia.local], ["Andaime", ia.andaime], ["Revisão", ia.revisao], ["Data", ia.data], ["Responsável", ia.responsavel],
["Reserva", la ? ha.reserva + " %" : "sem reserva"]];
var pa = 2;
oa.forEach(function (sa) { ka.getCell(pa, 1).value = sa[0]; ka.getCell(pa, 1).font = { bold: true }; ka.getCell(pa, 2).value = sa[1] == null || sa[1] === "" ? "[PREENCHER]" : sa[1]; pa++; });
pa++;
var qa = ka.getRow(pa); ma.forEach(function (sa, ta) { var ua = qa.getCell(ta + 1); ua.value = sa; ua.font = { bold: true, color: { argb: "FFFFFFFF" } }; ua.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F2740" } }; });
pa++;
ha.linhas.forEach(function (sa) {
var ta = [sa.item, sa.qtd].concat(la ? [sa.trazer] : []).concat([sa.nome]).concat(ha.temRef ? [sa.refCatalogo || ""] : []).concat([sa.oQueE, sa.un, sa.comp, sa.area, sa.pesoUnit, sa.pesoTotal]), ua = ka.getRow(pa);
ta.forEach(function (va, wa) { var xa = ua.getCell(wa + 1); xa.value = va == null ? null : va; if (typeof va === "number") xa.numFmt = "#,##0.00"; });
pa++;
});
var ra = ka.getRow(pa); ra.getCell(1).value = "TOTAL"; ra.getCell(2).value = ha.totais.pecas; if (la) ra.getCell(3).value = ha.totais.pecasTrazer;
ra.getCell(la ? 4 : 3).value = "Total geral (peças, sem a tela)"; ra.getCell(ma.length).value = ha.totais.pesoKg; ra.font = { bold: true };
pa += 2; ka.getCell(pa, 1).value = "Tela de proteção (m²)"; ka.getCell(pa, 2).value = ha.totais.m2Tela;
pa++; ka.getCell(pa, 1).value = "Sem preço: custo é outra etapa. Confirme os nomes no pedido real da locadora."; ka.getCell(pa, 1).font = { italic: true, color: { argb: "FFB45309" } };
if (ha.totais.linhasSemPeso.length) { pa++; ka.getCell(pa, 1).value = "Peso sem fonte (fora do total): " + ha.totais.linhasSemPeso.join("; "); ka.getCell(pa, 1).font = { italic: true, color: { argb: "FFB3261E" } }; }
return ja;
}
function x(ga, ha, ia) {
ia = ia || {};
var ja = a.ExcelOrc || a.Excel;
if (!ja || !ja.ensureExcelJS) { if (ia.erro) ia.erro(new Error("Excel indisponível")); return; }
ja.ensureExcelJS(function () {
try {
Promise.resolve(w(a.ExcelJS, ga, ha)).then(function (ka) { return ka.xlsx.writeBuffer(); }).then(function (ka) {
var la = new Blob([ka], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), ma = URL.createObjectURL(la), na = document.createElement("a");
na.href = ma; na.download = String(ia.nome || "Lista de locacao do andaime").replace(/[\\\/:*?"<>|]/g, "-") + ".xlsx"; na.click();
setTimeout(function () { URL.revokeObjectURL(ma); }, 4000);
if (ia.ok) ia.ok();
}).catch(function (ka) { if (ia.erro) ia.erro(ka); });
} catch (ka) { if (ia.erro) ia.erro(ka); }
});
}
var y = {
m01: { texto: "Inspecionar o material antes do uso (na chegada); separar e sinalizar o que estiver defeituoso.", fonte: "HSA 3.2.1 (catálogo F22 p.35); checklist 'antes da liberação'", classe: "estrangeira" },
m02: { texto: "Apoio: base sobre calço de madeira (≥ 35 mm de espessura, ≥ 220 mm de largura, ≥ 1 000 cm²) em solo; placa direto só em concreto, aço ou asfalto duro; base regulável não estendida além do limite do fabricante.", fonte: "HSA 3.3.1 (F22 p.38-39); NR-18 18.12.13 a) exige sapata sobre base rígida e nivelada, com ajuste de nivelamento", classe: "norma" },
m02b: { texto: "Montantes apoiados em bases compatíveis com a resistência do solo.", fonte: "NBR 6494 4.5.1 (exemplar não licenciado — conferir)", classe: "norma" },
m03: { texto: "A 1ª travessa (varredor) fica o mais perto possível do pé dos pontaletes; omitir reduz muito a capacidade.", fonte: "HSA 3.2.3 e 3.2.4 (F22 p.35-36)", classe: "estrangeira" },
m03b: { texto: "Pontaletes aprumados; esquadrejar a planta pelo triângulo 3-4-5.", fonte: "NBR 6494 4.5.2 (aprumados); apostila (3-4-5) — conferir", classe: "secundaria" },
m04: { texto: "Levante de referência de 2,00 m; 1º levante sem contraventamento cruzado só até 2,7 m, com perda de capacidade.", fonte: "HSA 3.3.4.2 (F22 p.51); 2,0 m via TG20/Orguel — fonte secundária, confirmar RT", classe: "secundaria" },
m05: { texto: "Emenda de tubo por luva; uma emenda só por vão; luva não recomendada em tubo tracionado.", fonte: "HSA 3.2.2; apostila — conferir", classe: "secundaria" },
m06: { texto: "Contraventamento cruzado em pares alternados de montantes, formando triângulos completos do pé ao topo; diagonal sob carga até 45°.", fonte: "HSA 3.3.4 (F22 p.51); apostila — conferir", classe: "secundaria" },
m07: { texto: "Ancorar à medida que sobe: amarrações a no máximo 6,00 m entre si nas duas direções e ao menos 1 a cada 36,00 m²; tubo acoplado ao pontalete e à travessa, a ≤ 0,30 m de um nó.", fonte: "NBR 6494 4.5.2 (REGRA do motor); HSA 3.3.2 (F22 p.40) para o acoplamento", classe: "norma" },
m08: { texto: "Piso: forração completa, antiderrapante, nivelada e travada; pranchões lado a lado sem vão e com a espessura do projeto (1½\" = 38 mm; pranchão mais fino não vale este projeto); balanço ≤ 0,20 m além do apoio; piso fixado contra o vento.", fonte: "NR-18 18.12.5; NBR 6494 3.1.8, 3.1.8.1, 3.1.8.4, 3.1.10", classe: "norma" },
m08b: { texto: "Travamento contra desencaixe de pisos, montantes e painéis.", fonte: "NR-18 18.12.7", classe: "norma" },
m09: { texto: "Guarda-corpo a 1,20 m, intermediário a 0,70 m e rodapé ≥ 0,15 m em todo o perímetro, menos a face de trabalho. (As alturas 0,50/1,00 m da NBR 6494 não valem: vale a NR-18, mais nova e mais exigente.)", fonte: "NR-18 18.9.4.2 e 18.12.1 d)", classe: "norma" },
m10: { texto: "Acesso seguro: escada quando o piso passa de 1,00 m (de mão ≥ 0,40 m com degraus de 0,25 a 0,30 m, ou coletiva ≥ 0,60 m); acesso seguro quando o desnível passa de 0,40 m.", fonte: "NR-18 18.12.1 e) e 18.12.14", classe: "norma" },
m10b: { texto: "Tela de proteção da fachada: da 1ª plataforma até 2,00 m acima da última; malha ≤ 25 mm.", fonte: "NR-18 18.12.15; NBR 6494 3.2.4.1", classe: "norma" },
m11: { texto: "Inspeção final, retirar o aviso de 'andaime incompleto', registrar a carga de serviço e liberar com registro formal assinado por profissional qualificado em segurança do trabalho ou pelo responsável pela frente/obra.", fonte: "NR-18 18.12.4; HSA seção 4 (F22 p.70-71)", classe: "norma" }
};
var z = [
{ texto: "Montagem e desmontagem por trabalhadores capacitados, com treinamento específico.", fonte: "NR-18 18.12.6", classe: "norma" },
{ texto: "SPIQ (sistema de proteção individual contra quedas) para quem monta e desmonta; trabalho acima de 2,00 m é trabalho em altura.", fonte: "NR-18 18.12.6; NR-35 35.1.1", classe: "norma" },
{ texto: "Ferramentas amarradas ao corpo ou ao andaime.", fonte: "NR-18 18.12.6", classe: "norma" },
{ texto: "Área isolada e sinalizada embaixo e ao redor.", fonte: "NR-18 18.12.6", classe: "norma" },
{ texto: "Içar as peças por corda (ou roldana): nada em queda livre.", fonte: "NBR 6494 3.3.3 (exemplar não licenciado — conferir)", classe: "norma" },
{ texto: "Parar com chuva ou vento forte (apostila: acima de 40 km/h — confirmar RT).", fonte: "NBR 6494 3.3.4; apostila (40 km/h) — fonte secundária", classe: "secundaria" },
{ texto: "Nunca um montador só.", fonte: "NBR 6494 3.3.5 (exemplar não licenciado — conferir)", classe: "norma" }
];
var A = [
{ id: "estrutura", titulo: "Estrutura (pontaletes, longitudinais, transversais)", regras: ["m03", "m03b", "m04", "m05"] },
{ id: "contraventamento", titulo: "Contraventamento (diagonais)", regras: ["m06"] },
{ id: "ancoragem", titulo: "Ancoragens", regras: ["m07"] },
{ id: "piso", titulo: "Piso", regras: ["m08", "m08b"] },
{ id: "guarda", titulo: "Guarda-corpo e rodapé", regras: ["m09"] },
{ id: "acesso", titulo: "Acesso", regras: ["m10"] }
];
function B(ga) { return ga.map(function (ha) { return e(y[ha]); }); }
function C(ga, ha) { var ia = 0, ja; for (ja = 0; ja < ga.length; ja++) if (ga[ja].y <= ha + 0.05) ia = ja; return ia; }
function D(ga, ha) {
var ia = ga.niveis, ja = ha <= 1 ? 0 : (ia[ha - 1] && ia[ha - 1].yPiso != null ? ia[ha - 1].yPiso : ia[ha - 1].y), ka = ia[ha] && ia[ha].yPiso != null ? ia[ha].yPiso : (ia[ha] ? ia[ha].y : ga.par.altura);
return { de: ja, ate: ka, rotulo: "Levante " + ha + " (de " + i(ja, 2) + " a " + i(ka, 2) + " m)" };
}
function E(ga, ha) {
var ia = { fixa: 0, giratoria: 0, luva: 0, base: 0, rodape: 0, prancha: 0 };
d(ha.conexoes).forEach(function (ka) { if (ia[ka.tipo] != null) ia[ka.tipo]++; });
var ja = e(ga.medidas); ja.nConexoes = ia;
return { ok: true, par: ga.par, tubo: ga.tubo, niveis: ga.niveis, barras: d(ha.barras), bases: d(ha.bases), calcos: d(ha.calcos), pranchas: d(ha.pranchas), rodapes: d(ha.rodapes),
acessos: d(ha.acessos), ancoragens: d(ha.ancoragens), tela: { area: ha.tela || 0 }, medidas: ja, acessoInfo: ha.acessoInfo || null,
torre: d(ha.torreAcessos).length ? { barras: [], conexoes: [], pranchas: [], bases: [], calcos: [], acessos: d(ha.torreAcessos) } : null };
}
function F(ga) {
return ga.filter(function (ha) { return ha.cod !== "tela"; }).map(function (ha) { return ha.qtd + " × " + ha.nomeLocacao; }).join("; ") + (ga.some(function (ha) { return ha.cod === "tela"; }) ? "; " + i(ga.filter(function (ha) { return ha.cod === "tela"; })[0].qtd, 2) + " m² de tela" : "");
}
function G(ga, ha) {
var ia = c();
if (!ia || !ga || !ga.ok) return { ok: false, motivo: "Sem modelo de andaime montado.", passos: [], html: "" };
if (ga.sistema === "multidirecional") return S(ga, ha);
var ja = d(ga.niveis), ka = Math.max(1, ja.length - 1);
function la(La) { return Math.max(1, Math.min(ka, La)); }
var ma = {}, na = {}, oa = {};
function pa(La) { if (!ma[La]) ma[La] = { barras: [], conexoes: [], bases: [], calcos: [], pranchas: [], rodapes: [], acessos: [], ancoragens: [], tela: 0, torreAcessos: [], acessoInfo: null }; return ma[La]; }
function qa(La, Ma) { return "L" + La + "|" + Ma; }
ga.barras.forEach(function (La) {
na[La.id] = La.papel; var Ma = La.papel === "montante" || La.nivel == null ? C(ja, Math.min(La.a[1], La.b[1])) : La.nivel; oa[La.id] = la(Ma);
var Na = La.papel === "diagonal" || La.papel === "diagonalTransv" ? "contraventamento" : (La.papel === "guarda" || La.papel === "intermediaria" || La.papel === "posteGuarda" ? "guarda" : (La.papel === "ancoragem" ? "ancoragem" : "estrutura"));
pa(qa(oa[La.id], Na)).barras.push(La);
});
var ra = {};
ga.pranchas.forEach(function (La) { ra[La.id] = la(La.nivel); pa(qa(la(La.nivel), "piso")).pranchas.push(La); });
ga.rodapes.forEach(function (La) { ra[La.id] = la(La.nivel); pa(qa(la(La.nivel), "guarda")).rodapes.push(La); });
ga.acessos.forEach(function (La) { pa(qa(la(La.nivel), "acesso")).acessos.push(La); });
ga.ancoragens.forEach(function (La) { pa(qa(la(La.nivel), "ancoragem")).ancoragens.push(La); });
if (ga.acessoInfo && (d(ga.acessoInfo.plataformas).length || d(ga.acessoInfo.fixacoes).length || d(ga.acessoInfo.cancelas).length))
pa(qa(la(ka), "acesso")).acessoInfo = { plataformas: d(ga.acessoInfo.plataformas), fixacoes: d(ga.acessoInfo.fixacoes), cancelas: d(ga.acessoInfo.cancelas) };
if (ga.torre) {
var sa = pa("torre"), ta = ga.torre;
ta.barras.forEach(function (La) { sa.barras.push(La); }); ta.conexoes.forEach(function (La) { sa.conexoes.push(La); }); ta.pranchas.forEach(function (La) { sa.pranchas.push(La); });
ta.bases.forEach(function (La) { sa.bases.push(La); }); ta.calcos.forEach(function (La) { sa.calcos.push(La); }); sa.torreAcessos = ta.acessos.slice();
}
ga.conexoes.forEach(function (La) {
if (La.tipo === "base") { pa("bases").conexoes.push(La); return; }
var Ma = "estrutura", Na = null, Oa = d(La.barras), Pa;
if (La.tipo === "prancha") { Ma = "piso"; Na = ra[Oa[0]]; }
else if (La.tipo === "rodape") { Ma = "guarda"; Na = ra[Oa[0]]; }
else {
for (Pa = 0; Pa < Oa.length; Pa++) { var Qa = na[Oa[Pa]];
if (Qa === "ancoragem") { Ma = "ancoragem"; Na = oa[Oa[Pa]]; break; }
if (Qa === "diagonal" || Qa === "diagonalTransv") { Ma = "contraventamento"; Na = oa[Oa[Pa]]; break; }
if (Qa === "guarda" || Qa === "intermediaria") { Ma = "guarda"; Na = oa[Oa[Pa]]; break; } }
if (Na == null) for (Pa = 0; Pa < Oa.length; Pa++) if (na[Oa[Pa]] && na[Oa[Pa]] !== "montante") { Na = oa[Oa[Pa]]; break; }
}
if (Na == null) Na = la(C(ja, La.pos[1]));
pa(qa(Na, Ma)).conexoes.push(La);
});
ga.bases.forEach(function (La) { pa("bases").bases.push(La); });
ga.calcos.forEach(function (La) { pa("calcos").calcos.push(La); });
pa("tela").tela = ga.tela && ga.tela.area > 0 ? ga.tela.area : 0;
function ua(La) { return ia.pecasLocacao(E(ga, La)); }
function va(La) { var Ma = 0, Na = 0; La.forEach(function (Oa) { if (Oa.cod !== "tela") Ma += Oa.qtd; if (Oa.pesoTotal != null) Na += Oa.pesoTotal; }); return { pecas: Ma, pesoKg: g(Na) }; }
function wa(La) {
var Ma = { barras: [], conexoes: [], bases: [], calcos: [], pranchas: [], rodapes: [], acessos: [], ancoragens: [], tela: 0 };
Ma.torreAcessos = []; Ma.acessoInfo = null;
La.forEach(function (Na) {
var Oa = ma[Na]; if (!Oa) return;
Object.keys(Ma).forEach(function (Pa) { if (Pa === "tela") Ma.tela += Oa.tela; else if (Pa === "acessoInfo") { if (Oa.acessoInfo) { Ma.acessoInfo = Ma.acessoInfo || { plataformas: [], fixacoes: [], cancelas: [] }; ["plataformas", "fixacoes", "cancelas"].forEach(function (Qa) { Ma.acessoInfo[Qa] = Ma.acessoInfo[Qa].concat(Oa.acessoInfo[Qa]); }); } } else Ma[Pa] = Ma[Pa].concat(Oa[Pa]); });
});
return Ma;
}
var xa = [], ya = 0;
function za(La, Ma, Na, Oa, Pa, Qa) {
var Ra = Oa ? ua(Oa) : [], Sa = va(Ra), Ta = { n: ++ya, id: La, titulo: Ma, fazer: Na, pecas: Ra, quantidades: F(Ra), totalPecas: Sa.pecas, pesoKg: Sa.pesoKg, regras: Pa };
if (Qa) Object.keys(Qa).forEach(function (Ua) { Ta[Ua] = Qa[Ua]; });
xa.push(Ta); return Ta;
}
za("inspecao", "Inspeção do material", "Conferir cada peça da lista de locação na chegada (" + (d(ga.barras).length) + " tubos, " + ga.conexoes.length + " conexões do modelo): sem amassado, empeno, trinca, rosca espanada ou corrosão; separar e sinalizar o defeituoso.", null, B(["m01"]));
za("apoio", "Apoio / fundação", ga.calcos.length ? "Verificar o apoio (nivelado, rígido, sem água) e posicionar " + ga.calcos.length + " calço(s) de pranchão sob as bases, ≥ 0,15 m das pontas." : "Verificar o apoio (nivelado, rígido, sem água): sem calço no projeto, a base apoia direto em concreto, aço ou asfalto duro.", ma.calcos ? ma.calcos : null, B(["m02", "m02b"]));
za("bases", "Bases e calços nivelados", "Assentar as " + ga.bases.length + " base(s) sobre os calços, na marcação da planta, e nivelar todas (rosca exposta de " + i(ga.medidas.roscaBase != null ? ga.medidas.roscaBase : 0, 2) + " m no projeto; nunca além do limite do fabricante).", ma.bases, B(["m02"]));
var Aa, Ba;
for (Aa = 1; Aa <= ka; Aa++) {
var Ca = D(ga, Aa), Da = A.map(function (La) { return qa(Aa, La.id); }).filter(function (La) { return !!ma[La]; });
var Ea = [], Fa = {}, Ga = [];
A.forEach(function (La) {
var Ma = qa(Aa, La.id); if (!ma[Ma]) return; var Na = ua(ma[Ma]); if (!Na.length) return;
var Oa = { estrutura: (Aa === 1 ? "Erguer os pontaletes sobre as bases e fixar o varredor rente ao pé; depois travessas e transversais. " : "Emendar os pontaletes e fixar as travessas e transversais deste levante. ") + "Esquadrejar e aprumar antes de apertar.",
contraventamento: "Fixar as diagonais deste levante, em pares alternados, antes de subir o piso.", ancoragem: "Ancorar este nível agora, antes de montar o levante de cima (não subir sem a ancoragem do projeto).",
piso: "Forrar o piso completo, sem vão, e travar os pranchões.", guarda: "Montar guarda-corpo, intermediário e rodapé em todo o perímetro, menos a face de trabalho.", acesso: "Instalar a escada de acesso deste levante." }[La.id];
Ea.push({ grupo: La.id, titulo: La.titulo, fazer: Oa, pecas: Na, quantidades: F(Na) });
La.regras.forEach(function (Pa) { if (!Fa[Pa]) { Fa[Pa] = 1; Ga.push(e(y[Pa])); } });
});
za("levante" + Aa, Ca.rotulo, "Montar na ordem: estrutura, contraventamento, ancoragens, piso, guarda-corpo e rodapé, acesso — e só então subir para o próximo levante.", wa(Da), Ga, { levante: Aa, de: Ca.de, ate: Ca.ate, etapas: Ea });
}
if (ga.torre) za("torre", "Torre de escada de uso coletivo", "Montar a torre ao lado da cabeceira (bases niveladas, pontaletes, travessas, diagonais), ligá-la ao andaime nos níveis das travessas, forrar os patamares, fixar os lances de escada (largura 0,60 m, espelho ≤ 0,20 m, corrimão dos dois lados), montar o guarda-corpo dos patamares e instalar a cancela de chegada a cada piso de trabalho. Só então liberar o acesso.", wa(["torre"]), B(["m10"]));
za("tela", "Tela de proteção", ga.tela && ga.tela.area > 0 ? "Instalar " + i(ga.tela.area, 2) + " m² de tela da 1ª plataforma até 2,00 m acima da última, presa ao guarda-corpo e aos pontaletes." : "Sem tela no projeto (confirme com o responsável técnico se a fachada exige).", ma.tela, B(["m10b"]));
za("liberacao", "Inspeção final e liberação", "Percorrer o checklist 'antes da liberação' (nenhum item não conforme), retirar o aviso de andaime incompleto, registrar a carga de serviço e só então liberar com o registro formal assinado e o cartão verde no acesso.", null, B(["m11"]));
var Ha = xa.slice().reverse().filter(function (La) { return La.id !== "inspecao" && La.id !== "liberacao"; }).map(function (La) {
var Ma = { n: 0, id: "d-" + La.id, titulo: "Desmontar: " + La.titulo, pecas: La.pecas, quantidades: La.quantidades, totalPecas: La.totalPecas, de: La.id };
if (La.etapas) Ma.etapas = La.etapas.slice().reverse();
return Ma;
});
Ha.unshift({ id: "d-preparo", titulo: "Antes de começar a desmontar", pecas: [], quantidades: "", totalPecas: 0, de: null,
fazer: "Cartão vermelho no acesso ('andaime em desmontagem — não usar'), área isolada e sinalizada, retirar material e ferramentas dos pisos, SPIQ e ferramentas amarradas." });
Ha.forEach(function (La, Ma) { La.n = Ma; });
var Ia = { passos: Ha, avisos: [
"⚠ Ordem inversa da montagem, de cima para baixo: nunca retirar uma ancoragem antes de desmontar o levante de cima dela.",
"Descer as peças por corda (nada em queda livre), nunca um desmontador só, parar com chuva ou vento forte."
], regras: z.map(e) };
var Ja = { pecas: 0, pesoKg: 0 }; xa.forEach(function (La) { Ja.pecas += La.totalPecas; Ja.pesoKg = g(Ja.pesoKg + La.pesoKg); });
var Ka = { ok: true, aviso: "Não existe, nas fontes lidas, um procedimento numerado de montagem de tubo-roll: a sequência é uma compilação da ordem lógica dos componentes e dos requisitos de cada fonte. O projeto do engenheiro prevalece.",
requisitos: z.map(e), passos: xa, desmontagem: Ia, totais: Ja, nLevantes: ka };
Ka.html = J(Ka, ga);
return Ka;
}
function H(ga) {
if (!ga || !ga.length) return "";
return '<table><tr><th>QNT</th><th>PEÇA</th><th>COMP. (m)</th><th>PESO TOTAL (kg)</th></tr>' + ga.map(function (ha) {
return '<tr><td class="n">' + i(ha.qtd, ha.un === "m²" ? 2 : 0) + "</td><td>" + j(ha.nomeLocacao) + '</td><td class="n">' + (ha.comp == null ? "" : i(ha.comp, 2)) + '</td><td class="n">' + (ha.pesoTotal == null ? "—" : i(ha.pesoTotal, 2)) + "</td></tr>";
}).join("") + "</table>";
}
function I(ga) { return '<li>' + j(ga.texto) + ' <span class="nota">[' + j(ga.fonte) + (ga.classe === "norma" ? "" : " — " + (ga.classe === "estrangeira" ? "referência estrangeira, conferir" : (ga.classe === "fabricante" ? "manual do fabricante, conferir com o locador" : "fonte secundária, conferir"))) + "]</span></li>"; }
function J(ga, ha) {
var ia = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Plano de montagem do andaime</title><style>' + u + "</style></head><body><h1>Plano de montagem e desmontagem</h1>";
ia += '<p class="nota">' + j(ga.aviso) + "</p><h2>Requisitos fixos (valem em todos os passos)</h2><ul>" + ga.requisitos.map(I).join("") + "</ul>";
ga.passos.forEach(function (ja) {
ia += "<h2>" + ja.n + ". " + j(ja.titulo) + "</h2><p>" + j(ja.fazer) + "</p>";
if (ja.etapas) ja.etapas.forEach(function (ka) { ia += "<p><b>" + j(ka.titulo) + ":</b> " + j(ka.fazer) + "</p>" + H(ka.pecas); }); else ia += H(ja.pecas);
if (ja.regras.length) ia += "<ul>" + ja.regras.map(I).join("") + "</ul>";
if (ja.totalPecas) ia += '<p class="nota">Neste passo: ' + ja.totalPecas + " peças, " + i(ja.pesoKg, 2) + " kg (sem as peças sem peso de fonte).</p>";
});
ia += "<h2>Desmontagem (ordem inversa)</h2>" + ga.desmontagem.avisos.map(function (ja) { return '<p class="aviso">' + j(ja) + "</p>"; }).join("");
ia += "<ol>" + ga.desmontagem.passos.map(function (ja) { return "<li><b>" + j(ja.titulo) + "</b>" + (ja.fazer ? " — " + j(ja.fazer) : "") + (ja.totalPecas ? ' <span class="nota">(recolher ' + ja.totalPecas + " peças)</span>" : "") + "</li>"; }).join("") + "</ol>";
ia += '<p class="nota">Total montado: ' + ga.totais.pecas + " peças, " + i(ga.totais.pesoKg, 2) + " kg.</p></body></html>";
return ia;
}
var K = ["Apoio", "Estrutura", "Conexões", "Pisos", "Proteção", "Acesso", "Ancoragem", "Sinalização"];
var L = {
antes: { rotulo: "Antes da liberação (1º uso)", fonte: "NR-18 18.12.4; HSA checklist 1 (F22 p.83)" },
periodica: { rotulo: "Periódica (a cada {dias} dias)", fonte: "HSA seção 4 (F22 p.73) — fonte estrangeira, secundária; o intervalo é parâmetro (confirmar RT)", confirmarRT: true },
evento: { rotulo: "Após alteração, tempo parado, chuva/vento forte ou dano", fonte: "HSA seção 4 (F22 p.73); OSHA — fonte secundária; confirmar RT", confirmarRT: true }
};
function M(ga, ha, ia) {
var ja = c(); ia = ia || {};
if (!ja || !ga || !ga.ok) return { ok: false, motivo: "Sem modelo de andaime montado.", itens: [], grupos: [], html: "" };
if (ga.sistema === "multidirecional") return T(ga, ha, ia);
ha = ha || ga.par; var ka = ga.medidas, la = f(ia.intervaloDias, n), ma = ia.respostas || {}, na = [];
var oa = ["antes", "periodica", "evento"], pa = ["antes"];
function qa(Ca, Da, Ea, Fa, Ga) { na.push({ id: Ca, grupo: Da, texto: Ea, fonte: Fa, momentos: Ga || oa, resposta: null, obs: "" }); }
var ra = ka.nPisos || 0, sa = ka.nLevantes || 0, ta = ga.ancoragens.length;
qa("ap1", "Apoio", ga.calcos.length ? ga.calcos.length + " calço(s) de madeira sob as bases (≥ 35 mm de espessura, ≥ 220 mm de largura, ≥ 1 000 cm²), em apoio nivelado e rígido, sem água acumulada." : "Apoio rígido e nivelado (concreto, aço ou asfalto duro) sob as " + ga.bases.length + " base(s); sem calço no projeto.", "HSA 3.3.1 (F22 p.38); NR-18 18.12.13 a)");
qa("ap2", "Apoio", ga.bases.length + " base(s) com rosca exposta dentro do limite do fabricante (projeto: " + i(ka.roscaBase != null ? ka.roscaBase : 0, 2) + " m) e todas apoiadas.", "NR-18 18.12.13 a); HSA 3.3.1");
qa("ap3", "Apoio", "Material conferido na chegada: nada amassado, empenado, trincado ou corroído; tubo com parede ≥ 2,65 mm e Ø ≥ 42,2 mm.", "HSA 3.2.1 (checklist 1); NBR 6494 4.5.5", pa);
qa("es1", "Estrutura", ka.nMontantes + " prumada(s) de pontaletes, aprumadas, sem empeno; emendas por luva (" + (ka.nConexoes ? ka.nConexoes.luva : 0) + " luva(s)) desencontradas e fora de tubo tracionado.", "NBR 6494 4.5.2; HSA 3.2.2; apostila — conferir");
qa("es2", "Estrutura", "Varredor (1ª travessa) rente ao pé dos pontaletes, nos " + (ka.nVaos || 0) + " vão(s) do projeto.", "HSA 3.2.3 (F22 p.35)");
qa("es3", "Estrutura", "Travessas e transversais conforme o projeto (vão máximo " + i(ha.vaoMax, 2) + " m, " + sa + " levante(s) de até " + i(ha.levanteMax, 2) + " m).", "HSA 3.2.4; fonte secundária — confirmar RT");
qa("es4", "Estrutura", "Contraventamento: " + (ka.nDiagonais || 0) + " diagonal(is) de fachada e " + (ka.nDiagonaisTransv || 0) + " transversal(is), em pares alternados do pé ao topo, nenhuma retirada.", "HSA 3.3.4 (F22 p.51)");
qa("es5", "Estrutura", "Montantes e painéis com travamento contra desencaixe.", "NR-18 18.12.7");
qa("es6", "Estrutura", "Nenhuma alteração não autorizada no andaime desde a última inspeção (peça tirada, trocada ou acrescentada).", "HSA checklist 2 (F22 p.84)", ["periodica", "evento"]);
qa("co1", "Conexões", (ka.nConexoes ? ka.nConexoes.fixa : 0) + " abraçadeira(s) fixa(s) e " + (ka.nConexoes ? ka.nConexoes.giratoria : 0) + " giratória(s) apertadas conforme o manual do locador; nenhuma folgada ou faltando.", "HSA checklist 1 e 2; manual do locador (NR-18 18.12.1 c)");
qa("co2", "Conexões", "Manual de montagem do fabricante/locador, em português, disponível na frente de trabalho; projeto por profissional legalmente habilitado.", "NR-18 18.12.1 a) e c), 18.12.2", pa);
ga.niveis.forEach(function (Ca) { if (Ca.piso) qa("pi" + Ca.k, "Pisos", "Piso a " + i(Ca.yPiso != null ? Ca.yPiso : Ca.y, 2) + " m com forração completa, antiderrapante, nivelada e travada.", "NR-18 18.12.5; NBR 6494 3.1.8.1"); });
qa("pi-b", "Pisos", "Pranchões lado a lado sem vão; balanço de cada ponta ≤ 0,20 m; " + (ka.nConexoes ? ka.nConexoes.prancha : 0) + " presilha(s) de pranchão instaladas.", "NBR 6494 3.1.8, 3.1.8.4; NR-18 18.12.7");
qa("pi-l", "Pisos", "Plataforma com largura ≥ 0,60 m (projeto: " + i(ka.largura, 2) + " m) e altura livre ≥ 1,75 m entre pisos forrados.", "NBR 6494 4.5.6", pa);
qa("pi-v", "Pisos", "Piso fixado contra o vento (andaime externo); pranchão sem trinca, nó passante ou podridão.", "NBR 6494 3.1.10; apostila — conferir");
qa("pr1", "Proteção", "Guarda-corpo a " + i(ha.guarda, 2) + " m e intermediário a " + i(ha.intermediaria, 2) + " m em todo o perímetro, menos a face de trabalho.", "NR-18 18.9.4.2; 18.12.1 d)");
qa("pr2", "Proteção", "Rodapé de " + i(ha.rodape, 2) + " m (mínimo 0,15 m) rente ao piso, em todo o perímetro, menos a face de trabalho (" + ga.rodapes.length + " tábua(s)).", "NR-18 18.9.4.2 c); 18.12.1 d)");
if (ga.tela && ga.tela.area > 0) qa("pr3", "Proteção", "Tela de proteção (" + i(ga.tela.area, 2) + " m²) da 1ª plataforma até 2,00 m acima da última, malha ≤ 25 mm, presa e sem rasgo.", "NR-18 18.12.15; NBR 6494 3.2.4.1");
qa("pr4", "Proteção", "Carregamento conforme o projeto: sem material empilhado nem sobrecarga; número de pisos carregados ao mesmo tempo respeitado.", "NBR 6494 3.1.4; HSA checklist 2", ["periodica", "evento"]);
function ua(Ca) {
var Da = ga.trechos && ga.trechos[Ca.trecho], Ea = Da && ga.estacoes && ga.estacoes[Da.est[0]]; if (!Da || !Ea) return null;
var Fa = Ea.s + (Ca.a[0] - Ea.pe[0]) * Da.u[0] + (Ca.a[2] - Ea.pe[1]) * Da.u[1], Ga = null;
d(ga.vaos).forEach(function (Ha) { if (Ha.trecho === Ca.trecho && Fa >= Ha.s0 - 0.3 && Fa <= Ha.s1 + 0.3 && Ga == null) Ga = Ha.idx + 1; });
return Ga;
}
ga.acessos.forEach(function (Ca, Da) {
var Ea = ua(Ca), Fa = Ea ? "vão " + Ea : "ponto indicado na planta";
if (Ca.tipo === "escada") qa("ac" + (Da + 1), "Acesso", "Lance " + (Ca.lance || Ca.nivel) + " (escada de mão no " + Fa + "), nível " + Ca.nivel + ": largura ≥ 0,40 m, degraus a cada 0,25–0,30 m, inclinação de " + i(Ca.angulo || 75, 0) + "° (entre 50° e 75°), extensão de " + i(Ca.L, 2) + " m (máximo 7 m), ultrapassando o piso em " + i(Ca.ultrapasse || 1, 2) + " m (mínimo 1,00 m).", "NR-18 18.12.14 a); 18.8.6.13; 18.8.2 b); 18.12.1 e)");
else qa("ac" + (Da + 1), "Acesso", "Módulo " + (Ca.modulo || Da + 1) + " da escada marinheiro (" + Fa + ", lance " + (Ca.lance || 1) + "), nível " + Ca.nivel + ": largura 0,40 a 0,60 m, degraus a cada 0,25–0,30 m, primeira barra a no máximo 0,40 m do piso, afastamento ≥ 0,15 m da estrutura.", "NR-18 18.8.6.2; 18.12.14; 18.12.1 e)");
});
if (ga.acessos.some(function (Ca) { return Ca.tipo === "escada"; })) {
qa("acx1", "Acesso", "Portinhola (alçapão) do piso FECHADA após a passagem; nenhuma escada apoiada sobre portinhola (o pé do lance de cima fica no trecho maciço do piso).", "NR-18 18.12.14; boa prática de checklist");
qa("acx2", "Acesso", "Cada escada de mão ultrapassa o piso superior em pelo menos 1,00 m e tem degraus rígidos; não há escada com montante único.", "NR-18 18.8.6.13; 18.8.6.14");
qa("acx3", "Acesso", "Cada escada está fixada na base e no topo (não escorrega nem tomba) e sem emenda improvisada.", "NR-18 18.8.6.13; 18.8.6.15");
}
if (ga.acessos.some(function (Ca) { return Ca.tipo === "marinheiro"; })) {
qa("acx4", "Acesso", "SPIQ (sistema de proteção individual contra quedas) instalado e usado em toda subida acima de 2 m na escada marinheiro.", "NR-18 18.8.6.3");
qa("acx5", "Acesso", "Escada marinheiro fixada a cada 3 m e no topo, com plataforma de descanso 0,60 × 0,60 m com guarda-corpo entre lances de até 6 m, e ultrapassando o piso de chegada em 1,10 a 1,20 m.", "NR-18 18.8.6.2");
}
if (ga.torre) {
qa("acx6", "Acesso", "Torre de escada de uso coletivo: lances de 0,60 m, corrimão dos dois lados, degraus antiderrapantes, espelho ≤ 0,20 m, patamar a cada meio levante, guarda-corpo nos patamares, torre ligada ao andaime e apoiada em bases niveladas.", "NR-18 18.12.14 b); 18.8.6.1");
qa("acx7", "Acesso", "Cancela na chegada da torre ao piso de trabalho, fechada em uso (boa prática; a NR-18 não traz item para a cancela).", "boa prática (sem item de norma) — confirmar com o responsável técnico");
}
if (!ga.acessos.length) qa("ac0", "Acesso", "Acesso seguro a todos os níveis (desnível > 0,40 m exige acesso seguro; piso > 1,00 m exige escada).", "NR-18 18.12.1 e); 18.12.14");
if (ta) {
qa("an1", "Ancoragem", ta + " ancoragem(ns) nos pontos do projeto, no máximo 6,00 m entre si nas duas direções e ao menos 1 a cada 36,00 m².", "NBR 6494 4.5.2");
qa("an2", "Ancoragem", "Tubo de amarração acoplado ao pontalete e à travessa, a ≤ 0,30 m de um nó; olhal firme na estrutura.", "HSA 3.3.2 (F22 p.40) — referência estrangeira");
var va = Math.min(ta, Math.max(3, Math.ceil(ta * 0.05)));
qa("an3", "Ancoragem", "Ensaio de arrancamento dos olhais com 1,5 × a carga de projeto em ao menos 3 e 5 % do total (" + va + " de " + ta + " ancoragem(ns)); sem movimento aparente. Resultados registrados.", "HSA 3.3.2 (F22 p.43) — referência estrangeira; confirmar RT", pa);
} else {
qa("an1", "Ancoragem", "Andaime sem ancoragem: altura ÷ menor base ≤ 4 (projeto: " + (ka.relacaoTorre != null ? i(ka.relacaoTorre, 2) : "conferir") + ").", "NR-18 18.12.3");
}
qa("si1", "Sinalização", "Área de montagem isolada e sinalizada; aviso de 'andaime incompleto' retirado só após a liberação.", "NR-18 18.12.6; HSA seção 4");
qa("si2", "Sinalização", "Cartão (verde/amarelo/vermelho) afixado no acesso, com data, quem liberou, carga de serviço e validade da inspeção. (Convenção de fornecedor; a NR-18 não exige etiqueta colorida.)", "NR-18 18.12.4 (registro formal); catálogo F43 (convenção)");
qa("si3", "Sinalização", "Registro formal de liberação de uso assinado por profissional qualificado em segurança do trabalho ou pelo responsável pela frente/obra.", "NR-18 18.12.4", pa);
qa("si4", "Sinalização", "Trabalhadores em altura (acima de 2,00 m) com treinamento e SPIQ.", "NR-35 35.1.1; NR-18 18.12.6");
qa("si5", "Sinalização", "Perigos previstos para os próximos " + la + " dias (tráfego, público, eletricidade, vento) avaliados.", "HSA checklist 2 (F22 p.84) — secundária", ["periodica", "evento"]);
var wa = ia.momento;
var xa = na.slice(), ya = wa ? na.filter(function (Ca) { return Ca.momentos.indexOf(wa) >= 0; }) : na;
ya.forEach(function (Ca) { var Da = ma[wa || "antes"] && ma[wa || "antes"][Ca.id]; if (Da) { Ca.resposta = Da.resposta; Ca.obs = Da.obs || ""; } });
var za = K.map(function (Ca) { return { grupo: Ca, itens: ya.filter(function (Da) { return Da.grupo === Ca; }) }; }).filter(function (Ca) { return Ca.itens.length; });
var Aa = {}; Object.keys(L).forEach(function (Ca) { var Da = e(L[Ca]); Da.rotulo = Da.rotulo.replace("{dias}", la); Da.itens = xa.filter(function (Ea) { return Ea.momentos.indexOf(Ca) >= 0; }).length; if (Ca === "periodica") Da.intervaloDias = la; Aa[Ca] = Da; });
var Ba = { ok: true, itens: ya, grupos: za, momentos: Aa, momento: wa || null, intervaloDias: la };
Ba.html = N(Ba);
return Ba;
}
function N(ga) {
var ha = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Checklist de inspeção do andaime</title><style>' + u + "</style></head><body><h1>Checklist de inspeção do andaime</h1>";
ha += "<p>" + Object.keys(ga.momentos).map(function (ia) { return "<b>" + j(ga.momentos[ia].rotulo) + "</b> (" + ga.momentos[ia].itens + " itens) — " + j(ga.momentos[ia].fonte); }).join("<br>") + "</p>";
ga.grupos.forEach(function (ia) {
ha += "<h2>" + j(ia.grupo) + "</h2><table><tr><th>OK</th><th>NC</th><th>N/A</th><th>Item</th><th>Fonte</th><th>Obs.</th></tr>";
ia.itens.forEach(function (ja) { ha += "<tr><td>" + (ja.resposta === "ok" ? "✔" : "☐") + "</td><td>" + (ja.resposta === "nc" ? "✔" : "☐") + "</td><td>" + (ja.resposta === "na" ? "✔" : "☐") + "</td><td>" + j(ja.texto) + '</td><td class="nota">' + j(ja.fonte) + "</td><td>" + j(ja.obs) + "</td></tr>"; });
ha += "</table>";
});
return ha + "</body></html>";
}
var O = "M02 — Manual \"Andaime Multidirecional\" (PEMAX), jul/2016";
var P = {
mm01: { texto: "Base do andaime: peça base encaixada na sapata ajustável (rosca de regulagem de no máximo 0,25 m) e travessas horizontais paralelas e perpendiculares à fachada, a 15 cm dela. Inserir as cunhas SEM apertar, nivelar as travessas pela sapata com nível e só então apertar as cunhas a golpes de martelo.", fonte: O + ", §8.1 p.15; Anexo A itens 11 e 15 (p.27)", classe: "fabricante" },
mm02: { texto: "Base de distribuição de carga: verificar a resistência do piso e usar bases de distribuição adequadas (uma alternativa é o pranchão sob a sapata, que também evita o deslizamento). Em piso inclinado, base ajustável inclinável travada por pinos ou chumbador mecânico.", fonte: O + ", §8.1.1 p.15-16; Anexo A item 14", classe: "fabricante" },
mm03: { texto: "Postes encaixados no tubo de início: do lado da fachada um poste de 2,00 m e do lado de fora um de 3,00 m (emendas desencontradas). Travessa adicional perpendicular à fachada a 1,00 m da travessa de base.", fonte: O + ", §8.2 p.16", classe: "fabricante" },
mm04: { texto: "Pino trava em TODA união de postes (espigão), para evitar o desacoplamento acidental.", fonte: O + ", §8.2 p.17 (Fig. 09)", classe: "fabricante" },
mm05: { texto: "Plataforma: pranchas apoiadas nas travessas perpendiculares à fachada, instaladas em TODOS os níveis; as travas contra elevação acidental ficam travadas. Dois pisos de 0,32 m por módulo. Carga do piso de 0,32 m: 600 kgf/m² até 2,00 m de comprimento, 450 kgf/m² em 2,50 m e 300 kgf/m² em 3,00 m (concentrada 300 kgf em 0,5 m²).", fonte: O + ", §8.3 p.17-18 (Tabela 01); NR-18 18.12.5 (piso)", classe: "fabricante" },
mm06: { texto: "Alçapão: no módulo de subida usar o conjunto plataforma com alçapão e escada incorporada no lugar da plataforma, com a abertura INTERCALADA de um nível para o outro; alçapões fechados e travados após cada passagem. Para apoiar a escada, plataformas na base do módulo.", fonte: O + ", §8.3.1 p.18 (Fig. 11); Anexo A itens 9 e 10", classe: "fabricante" },
mm07: { texto: "Demais módulos e níveis: repetir a sequência acima. Em terreno irregular, começar pelo ponto mais alto e manter as travessas longitudinais contínuas; reforçar com travessas perpendiculares, transversais e diagonais. Quem monta níveis acima do solo é trabalhador em altura: treinamento específico por entidade qualificada e aptidão médica.", fonte: O + ", §8.4 p.18-19 (Fig. 12); NR-35 35.1.1", classe: "fabricante" },
mm08: { texto: "Subir de nível: PRIMEIRO fixar o guarda-corpo (travessão e intermediário) em todo o comprimento e nas extremidades frontais; SÓ DEPOIS prolongar os postes pelo espigão (com o pino trava). Em seguida as travessas de apoio das plataformas superiores a 2,00 m de altura e o guarda-corpo intermediário; por fim os rodapés e as plataformas superiores. (O manual cita proteção lateral a 1,20 m; o projeto adota a regra da NR-18 e a confere o RT.)", fonte: O + ", §8.4 p.19 (Fig. 13-14); NR-18 18.12.15.2", classe: "fabricante" },
mm09: { texto: "Diagonais de contraventamento: a cada {N} módulos do andaime, no mínimo um conjunto de barras diagonais em torre, desde a base. Variação: travessas diagonais nas torres laterais de passarelas.", fonte: O + ", §8.5 p.20-21 (Fig. 15-16)", classe: "fabricante" },
mm10: { texto: "Ancoragem: instalada CONTINUAMENTE durante a montagem e nunca retirada enquanto o andaime se instala. Pontos e elementos de fixação conforme o projeto específico; o gancho é preso ao elemento de fixação e travado no poste por abraçadeira fixa; sempre em estrutura resistente (concreto armado). Em alvenaria, usar elemento que a transpasse e trave na parte interna com arruela e porca. Chumbador mecânico de 5/8\": furo Ø20 mm × 70 mm, limpar o furo, introduzir, bater até expandir, rosquear o parafuso olhal até o fim do curso, na horizontal. Com rede de proteção depois do projeto de ancoragem, rever com o fabricante.", fonte: O + ", §8.6 p.21-22 (Fig. 17-20); Anexo A itens 12 e 13", classe: "fabricante" },
mm11: { texto: "Desmontagem: a sequência de montagem é INVERTIDA. Sinalizar a área da base; nunca desmontar níveis inferiores sem ter terminado o superior; a ancoragem só sai quando o nível acima dela estiver completamente desmontado; peça com conexão solta é desmontada na hora; peças retiradas não ficam nas áreas de passagem nem são jogadas do andaime; guardar as peças.", fonte: O + ", §9 p.25", classe: "fabricante" }
};
function Q(ga, ha) { return ga.map(function (ia) { var ja = e(P[ia] || y[ia]); if (ja && ha != null) ja.texto = ja.texto.replace("{N}", ha); return ja; }); }
function R(ga, ha) {
var ia = { espigao: 0, pinoTrava: 0, abracFixa: 0 };
d(ha.conexoes).forEach(function (ja) { if (ja.tipo === "espigao") { ia.espigao++; ia.pinoTrava++; } });
d(ha.ancoragens).forEach(function (ja) { ia.abracFixa += (ja.abracadeiras != null ? ja.abracadeiras : 1); });
return { ok: true, sistema: "multidirecional", linha: ga.linha, par: ga.par, tubo: ga.tubo, niveis: ga.niveis, barras: d(ha.barras), bases: d(ha.bases), calcos: d(ha.calcos),
pranchas: d(ha.pranchas), rodapes: d(ha.rodapes), acessos: d(ha.acessos), ancoragens: d(ha.ancoragens), tela: { area: ha.tela || 0 }, medidas: { nConexoes: ia } };
}
function S(ga, ha) {
var ia = c(), ja = d(ga.niveis), ka = Math.max(1, ja.length - 1), la = f((ga.par || ha || {}).diagCada, 5);
function ma(La) { return Math.max(1, Math.min(ka, La)); }
function na(La) { var Ma = ja[La]; return Ma ? (Ma.yPiso != null ? Ma.yPiso : Ma.y) : 0; }
function oa(La) { var Ma = 0, Na; for (Na = 1; Na < ja.length; Na++) if (na(Na) <= La + 0.05) Ma = Na; return Ma; }
var pa = {}, qa = {}, ra = ja.length ? ja[0].y : 0;
function sa(La) { if (!pa[La]) pa[La] = { barras: [], conexoes: [], bases: [], calcos: [], pranchas: [], rodapes: [], acessos: [], ancoragens: [], tela: 0 }; return pa[La]; }
function ta(La, Ma) { return "L" + La + "|" + Ma; }
ga.barras.forEach(function (La) {
var Ma;
if (La.papel === "poste") {
var Na = Math.min(La.a[1], La.b[1]), Oa = oa(Na);
if (Oa === 0 && Na <= ra + 0.05) { qa[La.id] = 0; sa("postes").barras.push(La); return; }
qa[La.id] = ma(Oa + 1); sa(ta(qa[La.id], "subir")).barras.push(La); return;
}
if (La.papel === "travessa" || La.papel === "transversal") {
if (!La.nivel) { qa[La.id] = 0; sa("base").barras.push(La); return; }
Ma = ma(La.nivel); qa[La.id] = Ma; sa(ta(Ma, "estrutura")).barras.push(La); return;
}
if (La.papel === "guarda" || La.papel === "intermediaria") { Ma = ma(La.nivel == null ? 1 : La.nivel); qa[La.id] = Ma; sa(ta(Ma, "guarda")).barras.push(La); return; }
if (La.papel === "diagonal" || La.papel === "diagonalTransv") { Ma = ma(oa(Math.max(La.a[1], La.b[1]) - 0.5)); qa[La.id] = Ma; sa(ta(Ma, "contraventamento")).barras.push(La); return; }
if (La.papel === "ancoragem") {
var Pa = ga.ancoragens.filter(function (Qa) { return Qa.barra === La.id; })[0];
Ma = ma(Pa && Pa.nivel != null ? Pa.nivel : oa(La.a[1])); qa[La.id] = Ma; sa(ta(Ma, "ancoragem")).barras.push(La); return;
}
Ma = ma(La.nivel == null ? 1 : La.nivel); qa[La.id] = Ma; sa(ta(Ma, "estrutura")).barras.push(La);
});
ga.pranchas.forEach(function (La) { sa(ta(ma(La.nivel), "piso")).pranchas.push(La); });
ga.rodapes.forEach(function (La) { sa(ta(ma(La.nivel), "guarda")).rodapes.push(La); });
ga.acessos.forEach(function (La) { sa(ta(ma(La.nivel), La.incorporada ? "piso" : "acesso")).acessos.push(La); });
ga.ancoragens.forEach(function (La) { sa(ta(ma(La.nivel == null ? 1 : La.nivel), "ancoragem")).ancoragens.push(La); });
ga.conexoes.forEach(function (La) {
if (La.tipo !== "espigao") return;
var Ma = d(La.barras), Na = Ma[Ma.length - 1], Oa = qa[Na];
if (Oa === 0 || Oa == null) { sa("postes").conexoes.push(La); return; }
sa(ta(Oa, "subir")).conexoes.push(La);
});
ga.bases.forEach(function (La) { sa("base").bases.push(La); });
ga.calcos.forEach(function (La) { sa("calcos").calcos.push(La); });
sa("tela").tela = ga.tela && ga.tela.area > 0 ? ga.tela.area : 0;
function ua(La) { return ia.pecasLocacao(R(ga, La)); }
function va(La) { var Ma = 0, Na = 0; La.forEach(function (Oa) { if (Oa.cod !== "tela") Ma += Oa.qtd; if (Oa.pesoTotal != null) Na += Oa.pesoTotal; }); return { pecas: Ma, pesoKg: g(Na) }; }
function wa(La) {
var Ma = { barras: [], conexoes: [], bases: [], calcos: [], pranchas: [], rodapes: [], acessos: [], ancoragens: [], tela: 0 };
La.forEach(function (Na) { var Oa = pa[Na]; if (!Oa) return; Object.keys(Ma).forEach(function (Pa) { if (Pa === "tela") Ma.tela += Oa.tela; else Ma[Pa] = Ma[Pa].concat(Oa[Pa]); }); });
return Ma;
}
var xa = [], ya = 0;
function za(La, Ma, Na, Oa, Pa, Qa) {
var Ra = Oa ? ua(Oa) : [], Sa = va(Ra), Ta = { n: ++ya, id: La, titulo: Ma, fazer: Na, pecas: Ra, quantidades: F(Ra), totalPecas: Sa.pecas, pesoKg: Sa.pesoKg, regras: Pa };
if (Qa) Object.keys(Qa).forEach(function (Ua) { Ta[Ua] = Qa[Ua]; });
xa.push(Ta); return Ta;
}
var Aa = ga.medidas, Ba = Aa.guardaReal != null ? Aa.guardaReal : 1.0, Ca = g(Ba / 2);
za("inspecao", "Inspeção do material", "Conferir cada peça da lista de locação na chegada (" + d(ga.barras).length + " barras do modelo): sem amassado, empeno, trinca ou corrosão; rosetas, cunhas, espigões e pinos trava íntegros; separar e sinalizar o defeituoso.", null, B(["m01"]));
za("apoio", "Apoio e base de distribuição de carga", ga.calcos.length ? "Verificar a resistência do piso (nivelado, rígido, sem água) e posicionar " + ga.calcos.length + " calço(s) de pranchão sob as sapatas, para distribuir a carga e evitar o deslizamento." : "Verificar a resistência do piso (nivelado, rígido, sem água): sem calço no projeto, a sapata apoia direto em concreto, aço ou asfalto duro.", pa.calcos || null, Q(["mm02", "m02", "m02b"]));
var Da = (pa.base ? pa.base.barras : []).length;
za("base", "Base do andaime", "Assentar as " + ga.bases.length + " sapata(s) ajustável(is) com a peça base, na marcação da planta, e ligar com " + Da + " travessa(s) horizontal(is) paralelas e perpendiculares à fachada, a " + i(f((ga.par || {}).afastamento, 0.15), 2) + " m dela (rosca de regulagem de " + i(Aa.regulagemBase != null ? Aa.regulagemBase : 0, 2) + " m no projeto; máximo 0,25 m). Cunhas SEM apertar; nivelar pela sapata e só então apertar.", pa.base || null, Q(["mm01", "mm02"]));
za("postes", "Postes iniciais", "Encaixar os postes no tubo de início: poste de 2,00 m do lado da fachada e de 3,00 m do lado de fora (desencontrados). Pino trava em toda união. Travessa adicional perpendicular à fachada a 1,00 m da travessa de base.", pa.postes || null, Q(["mm03", "mm04"]));
var Ea, Fa = [
{ id: "subir", titulo: "Subir os postes (espigão + pino trava)" },
{ id: "estrutura", titulo: "Travessas longitudinais e transversais (no nó da roseta)" },
{ id: "piso", titulo: "Pisos com trava e alçapão com escada" },
{ id: "guarda", titulo: "Guarda-corpo e rodapé" },
{ id: "contraventamento", titulo: "Diagonais de contraventamento" },
{ id: "ancoragem", titulo: "Ancoragens" },
{ id: "acesso", titulo: "Escada de acesso externa" }
];
var Ga = { subir: ["mm08", "mm04"], estrutura: ["mm05", "mm07"], piso: ["mm05", "mm06", "m08", "m08b"], guarda: ["mm08"], contraventamento: ["mm09"], ancoragem: ["mm10", "m07"], acesso: ["m10"] };
for (Ea = 1; Ea <= ka; Ea++) {
(function (La) {
var Ma = D(ga, La), Na = Fa.map(function (Ra) { return ta(La, Ra.id); }).filter(function (Ra) { return !!pa[Ra]; }), Oa = [], Pa = {}, Qa = [];
Fa.forEach(function (Ra) {
var Sa = ta(La, Ra.id); if (!pa[Sa]) return; var Ta = ua(pa[Sa]); if (!Ta.length) return;
var Ua = {
subir: "ANTES de prolongar os postes, o guarda-corpo do piso de baixo (travessão a " + i(Ba, 2) + " m e intermediário a " + i(Ca, 2) + " m) tem de estar fechado em todo o comprimento e nas cabeceiras. Só então encaixar os postes pelo espigão e travar com o pino.",
estrutura: "Encaixar as travessas nas rosetas (cabeça da travessa na roseta, cunha a golpes de martelo nas DUAS pontas) e as travessas de apoio das plataformas na cota do nível. Esquadrejar e aprumar antes de apertar.",
piso: "Forrar o piso do nível, em TODOS os níveis, com as travas contra elevação acidental travadas" + (pa[Sa].acessos.length ? "; o alçapão com escada incorporada é INTERCALADO de um nível para o outro e fica fechado e travado após cada passagem." : "."),
guarda: "Montar o travessão (" + i(Ba, 2) + " m) e o intermediário (" + i(Ca, 2) + " m) em todo o perímetro, menos a face de trabalho, e depois os rodapés (" + i(f((ga.par || {}).rodape, 0.2), 2) + " m).",
contraventamento: "Fixar as diagonais deste levante nas torres previstas (no mínimo um conjunto a cada " + la + " módulos), desde a base.",
ancoragem: "Ancorar este nível AGORA, antes de subir o levante de cima: a ancoragem não pode faltar durante a montagem e nunca é retirada até a desmontagem do nível acima.",
acesso: "Instalar a escada de acesso externa deste levante."
}[Ra.id];
Oa.push({ grupo: Ra.id, titulo: Ra.titulo, fazer: Ua, pecas: Ta, quantidades: F(Ta) });
(Ga[Ra.id] || []).forEach(function (Va) { if (!Pa[Va]) { Pa[Va] = 1; Qa = Qa.concat(Q([Va], la)); } });
});
za("levante" + La, Ma.rotulo, "Montar na ordem: postes (subir), travessas, pisos com trava, guarda-corpo e rodapé, diagonais, ancoragens — e só então subir para o próximo levante (o guarda-corpo vem ANTES de estender os postes).", wa(Na), Qa, { levante: La, de: Ma.de, ate: Ma.ate, etapas: Oa });
})(Ea);
}
za("tela", "Tela de proteção", ga.tela && ga.tela.area > 0 ? "Instalar " + i(ga.tela.area, 2) + " m² de tela da 1ª plataforma até 2,00 m acima da última, presa ao guarda-corpo e aos postes." : "Sem tela no projeto (confirme com o responsável técnico se a fachada exige).", pa.tela, B(["m10b"]));
za("liberacao", "Inspeção final e liberação", "Percorrer o checklist (Anexo A do manual + NR-18) 'antes da liberação' (nenhum item não conforme), retirar o aviso de andaime incompleto, registrar a carga de serviço e só então liberar com o registro formal assinado e o cartão verde no acesso.", null, B(["m11"]));
var Ha = xa.slice().reverse().filter(function (La) { return La.id !== "inspecao" && La.id !== "liberacao"; }).map(function (La) {
var Ma = { n: 0, id: "d-" + La.id, titulo: "Desmontar: " + La.titulo, pecas: La.pecas, quantidades: La.quantidades, totalPecas: La.totalPecas, de: La.id };
if (La.etapas) {
var Na = La.etapas.slice().reverse();
Ma.etapas = Na.filter(function (Oa) { return Oa.grupo !== "ancoragem"; }).concat(Na.filter(function (Oa) { return Oa.grupo === "ancoragem"; }));
}
return Ma;
});
Ha.unshift({ id: "d-preparo", titulo: "Antes de começar a desmontar", pecas: [], quantidades: "", totalPecas: 0, de: null,
fazer: "Sinalizar e isolar a área da base, cartão vermelho no acesso ('andaime em desmontagem — não usar'), retirar material e ferramentas dos pisos, SPIQ e ferramentas amarradas." });
Ha.forEach(function (La, Ma) { La.n = Ma; });
var Ia = { passos: Ha, avisos: [
"⚠ Ordem inversa da montagem, de cima para baixo: nunca desmontar níveis inferiores sem ter terminado o superior; a ancoragem só sai quando o nível acima dela estiver completamente desmontado (M02 §9 p.25).",
"Peça com conexão solta é desmontada imediatamente; peça retirada não fica nas áreas de passagem nem é jogada do andaime; descer por corda, nunca um desmontador só, parar com chuva ou vento forte."
], regras: Q(["mm11"]).concat(z.map(e)) };
var Ja = { pecas: 0, pesoKg: 0 }; xa.forEach(function (La) { Ja.pecas += La.totalPecas; Ja.pesoKg = g(Ja.pesoKg + La.pesoKg); });
var Ka = { ok: true, sistema: "multidirecional", aviso: "A sequência vem do manual do fabricante do sistema multidirecional (M02, §8.1 a 8.6 e §9) aplicada ao modelo deste projeto: confira com o locador. O projeto do engenheiro prevalece.",
requisitos: z.map(e), passos: xa, desmontagem: Ia, totais: Ja, nLevantes: ka };
Ka.html = J(Ka, ga);
return Ka;
}
function T(ga, ha, ia) {
ia = ia || {}; ha = ha || ga.par;
var ja = ga.medidas, ka = f(ia.intervaloDias, n), la = ia.respostas || {}, ma = [];
var na = ["antes", "periodica", "evento"], oa = ["antes"];
function pa(Ga, Ha, Ia, Ja, Ka, La) { var Ma = { id: Ga, grupo: Ha, texto: Ia, fonte: Ja, momentos: Ka || na, resposta: null, obs: "" }; if (La) Ma.confirmarRT = true; ma.push(Ma); }
function qa(Ga, Ha, Ia, Ja) { pa("a" + (Ga < 10 ? "0" : "") + Ga, Ha, Ia, O + ", Anexo A item " + Ga + " (p.27)", Ja); }
var ra = d(ga.niveis), sa = ja.guardaReal != null ? ja.guardaReal : 1.0, ta = g(sa / 2), ua = f((ha || {}).afastamento, 0.15), va = ja.nConexoes || {};
var wa = ja.cargaPisoMinKgfM2 != null ? " (projeto: piso com carga mínima de " + i(ja.cargaPisoMinKgfM2, 0) + " kgf/m² conforme o vão — Tabela 01 do M02)" : "";
var xa = null;
try {
d(ga.pranchas).forEach(function (Ga) {
var Ha = ga.trechos && ga.trechos[Ga.trecho], Ia = Ha ? d(ga.estacoes).filter(function (Ka) { return Ka.trecho === Ga.trecho; })[0] : null; if (!Ha || !Ia) return;
var Ja = Ha.wI + ((Ga.a[0] - Ia.pi[0]) * Ha.ns[0] + (Ga.a[2] - Ia.pi[1]) * Ha.ns[1]) - (Ga.larg || 0) / 2; if (xa == null || Ja < xa) xa = Ja;
});
} catch (Ga) { xa = null; }
if (xa != null) xa = g(xa);
qa(14, "Apoio", "Todas as " + ga.bases.length + " base(s) apoiadas em base rígida de apoio" + (ga.calcos.length ? " (" + ga.calcos.length + " calço(s) de pranchão sob as sapatas)" : "") + ", sem água acumulada.");
qa(15, "Apoio", "Limite máximo da regulagem da sapata ajustável de 0,25 m respeitado (projeto: rosca de " + i(ja.regulagemBase != null ? ja.regulagemBase : 0, 2) + " m).");
pa("ap3", "Apoio", "Material conferido na chegada: nada amassado, empenado, trincado ou corroído; rosetas, cunhas, espigões e pinos trava íntegros.", "HSA 3.2.1 (checklist 1); NBR 6494 4.5.5 — conferir", oa);
qa(11, "Estrutura", "Andaime nivelado e aprumado adequadamente (travessas niveladas pela sapata antes de apertar as cunhas; " + (ja.nPostes || 0) + " poste(s)).");
qa(16, "Estrutura", "Altura máxima dos andares de 2,00 m respeitada (projeto: levante máximo de " + i(f((ha || {}).levanteMax, 2), 2) + " m, " + (ja.nLevantes || 0) + " levante(s)).");
qa(17, "Estrutura", "Vigas, travessas e contraventamento bem travados: " + (ja.nDiagonais || 0) + " diagonal(is) (" + (ja.nDiagonaisVert || 0) + " de fachada e " + (ja.nDiagonaisTransv || 0) + " transversal(is)), cunhas batidas nas duas pontas de cada travessa, nenhuma peça retirada.");
pa("es-pino", "Estrutura", "Pino trava instalado em TODAS as " + (va.espigao || 0) + " emenda(s) de poste (espigão); postes de 2,00 m na fachada e de 3,00 m do lado de fora, desencontrados.", O + ", §8.2 p.17 (Fig. 09)");
pa("es5", "Estrutura", "Postes e painéis com travamento contra desencaixe.", "NR-18 18.12.7");
pa("es6", "Estrutura", "Nenhuma alteração não autorizada no andaime desde a última inspeção (peça tirada, trocada ou acrescentada).", "HSA checklist 2 (F22 p.84)", ["periodica", "evento"]);
pa("co2", "Conexões", "Manual de montagem do fabricante/locador, em português, disponível na frente de trabalho; projeto por profissional legalmente habilitado.", "NR-18 18.12.1 a) e c), 18.12.2", oa);
qa(1, "Pisos", "A classe de carga utilizada está adequada ao trabalho exercido" + wa + ".", oa);
qa(5, "Pisos", "Todos os pisos presos em pelo menos dois pontos (travas contra elevação acidental travadas); " + (ja.nPisos || 0) + " piso(s) metálico(s).");
qa(7, "Pisos", "Piso da plataforma sem frestas.");
qa(8, "Pisos", "Vão entre a fachada e o piso menor que 0,20 m" + (xa != null ? " (no modelo deste projeto: " + i(xa, 2) + " m, com a travessa a " + i(ua, 2) + " m da fachada)" : " (travessa a " + i(ua, 2) + " m da fachada no projeto)") + ".");
ra.forEach(function (Ga) { if (Ga.piso) pa("pi" + Ga.k, "Pisos", "Piso a " + i(Ga.yPiso != null ? Ga.yPiso : Ga.y, 2) + " m com forração completa, antiderrapante, nivelada e travada.", "NR-18 18.12.5; NBR 6494 3.1.8.1"); });
pa("pi-l", "Pisos", "Plataforma com largura ≥ 0,60 m (projeto: " + i(ja.largura, 2) + " m, útil " + i(ja.larguraUtil != null ? ja.larguraUtil : ja.largura, 2) + " m) e altura livre ≥ 1,75 m entre pisos forrados.", "NBR 6494 4.5.6", oa);
qa(6, "Proteção", "Guarda-corpos montados adequadamente: travessão a " + i(sa, 2) + " m e intermediário a " + i(ta, 2) + " m em todo o perímetro, menos a face de trabalho (NR-18 18.12.15.2).");
qa(18, "Proteção", "Andaime com rodapé completo de 0,20 m (projeto: " + i(f((ha || {}).rodape, 0.2), 2) + " m; " + (ja.nRodapes || 0) + " rodapé(s)); mínimo da NR-18: 0,15 m.");
if (ga.tela && ga.tela.area > 0) pa("pr3", "Proteção", "Tela de proteção (" + i(ga.tela.area, 2) + " m²) da 1ª plataforma até 2,00 m acima da última, malha ≤ 25 mm, presa e sem rasgo.", "NR-18 18.12.15; NBR 6494 3.2.4.1");
qa(19, "Proteção", "Andaime protegido contra colisão de veículos (balizas, defensas ou isolamento da área onde houver tráfego).");
pa("pr4", "Proteção", "Carregamento conforme o projeto: sem material empilhado nem sobrecarga; número de pisos carregados ao mesmo tempo respeitado.", "NBR 6494 3.1.4; HSA checklist 2", ["periodica", "evento"]);
qa(9, "Acesso", "Alçapões nos pisos de acesso fechados e travados após cada passagem (" + (ja.nAlcapoes || 0) + " alçapão(ões) no projeto).");
qa(10, "Acesso", "Escadas de acesso ao andaime montadas adequadamente INTERCALADAS (abertura do alçapão alternada de um nível para o outro); " + d(ga.acessos).length + " lance(s) no projeto.");
pa("acx2", "Acesso", "Escada com degraus rígidos, fixa no pé e no topo (não escorrega nem tomba) e ultrapassando o piso superior; sem escada apoiada sobre alçapão.", "NR-18 18.8.6.13; 18.8.6.14; 18.8.6.15; M02 §8.3.1");
var ya = d(ga.ancoragens).length;
qa(12, "Ancoragem", "Pontos de ancoragem adequadamente instalados (" + ya + " no projeto): gancho preso ao parafuso olhal do chumbador (furo Ø20 × 70 mm) e travado no poste por abraçadeira fixa.");
qa(13, "Ancoragem", "Sistema de ancoragem de acordo com o projeto (posição, quantidade e tipo de fixação); ancoragem instalada continuamente durante a montagem.", oa);
if (ya) { var za = Math.min(ya, Math.max(3, Math.ceil(ya * 0.05))); pa("an3", "Ancoragem", "Ensaio de arrancamento dos olhais com 1,5 × a carga de projeto em ao menos 3 e 5 % do total (" + za + " de " + ya + " ancoragem(ns)); sem movimento aparente. Resultados registrados.", "HSA 3.3.2 (F22 p.43) — referência estrangeira; confirmar RT", oa, true); }
else pa("an1", "Ancoragem", "Andaime sem ancoragem: altura ÷ menor base ≤ 4 (projeto: " + (ja.relacaoTorre != null ? i(ja.relacaoTorre, 2) : "conferir") + ").", "NR-18 18.12.3");
qa(2, "Sinalização", "Andaime montado sem obstruir saídas de emergência, hidrantes e extintores.");
qa(3, "Sinalização", "Andaime com afastamento adequado das linhas elétricas.");
qa(4, "Sinalização", "Andaime devidamente aterrado.");
pa("si1", "Sinalização", "Área de montagem isolada e sinalizada; aviso de 'andaime incompleto' retirado só após a liberação.", "NR-18 18.12.6; HSA seção 4");
pa("si2", "Sinalização", "Cartão (verde/amarelo/vermelho) afixado no acesso, com data, quem liberou, carga de serviço e validade da inspeção. (Convenção de fornecedor; a NR-18 não exige etiqueta colorida.)", "NR-18 18.12.4 (registro formal); catálogo F43 (convenção)");
pa("si3", "Sinalização", "Registro formal de liberação de uso assinado por profissional qualificado em segurança do trabalho ou pelo responsável pela frente/obra.", "NR-18 18.12.4", oa);
pa("si4", "Sinalização", "Trabalhadores em altura (acima de 2,00 m) com treinamento e SPIQ.", "NR-35 35.1.1; NR-18 18.12.6");
pa("si5", "Sinalização", "Perigos previstos para os próximos " + ka + " dias (tráfego, público, eletricidade, vento) avaliados.", "HSA checklist 2 (F22 p.84) — secundária", ["periodica", "evento"]);
var Aa = ia.momento, Ba = ma.slice(), Ca = Aa ? ma.filter(function (Ga) { return Ga.momentos.indexOf(Aa) >= 0; }) : ma;
Ca.forEach(function (Ga) { var Ha = la[Aa || "antes"] && la[Aa || "antes"][Ga.id]; if (Ha) { Ga.resposta = Ha.resposta; Ga.obs = Ha.obs || ""; } });
var Da = K.map(function (Ga) { return { grupo: Ga, itens: Ca.filter(function (Ha) { return Ha.grupo === Ga; }) }; }).filter(function (Ga) { return Ga.itens.length; });
var Ea = {}; Object.keys(L).forEach(function (Ga) { var Ha = e(L[Ga]); Ha.rotulo = Ha.rotulo.replace("{dias}", ka); Ha.itens = Ba.filter(function (Ia) { return Ia.momentos.indexOf(Ga) >= 0; }).length; if (Ga === "periodica") Ha.intervaloDias = ka; Ea[Ga] = Ha; });
var Fa = { ok: true, sistema: "multidirecional", itens: Ca, grupos: Da, momentos: Ea, momento: Aa || null, intervaloDias: ka, vaoFachadaPiso: xa };
Fa.html = N(Fa);
return Fa;
}
var U = { conexoes3d: 1, aco: 1, em: 1 };
function V(ga) {
var ha = c(), ia = ha && ha.normalizar ? ha.normalizar(ga || {}) : e(ga || {}), ja = {};
["x0", "y0", "z0", "giro"].forEach(function (ka) { if (ia[ka] == null || ia[ka] === "") ia[ka] = 0; });
Object.keys(ia).forEach(function (ka) {
if (U[ka]) return; var la = ia[ka];
if (typeof la === "number") la = h(la); else if (typeof la === "string") la = la.replace(/\s+/g, " ").trim();
ja[ka] = la;
});
return ja;
}
function W(ga) { return JSON.stringify(Object.keys(ga).sort().map(function (ha) { return [ha, ga[ha]]; })); }
function X(ga) {
var ha = W(V(ga)), ia = 0x811c9dc5, ja;
for (ja = 0; ja < ha.length; ja++) { ia ^= ha.charCodeAt(ja); ia = (ia + ((ia << 1) + (ia << 4) + (ia << 7) + (ia << 8) + (ia << 24))) >>> 0; }
return ("00000000" + ia.toString(16)).slice(-8);
}
function Y(ga) { return typeof ga === "number" ? String(h(ga)).replace(".", ",") : (ga === true ? "sim" : (ga === false ? "não" : (ga == null || ga === "" ? "(vazio)" : String(ga)))); }
function Z(ga, ha) {
var ia = V(ga), ja = V(ha), ka = {}, la = [];
Object.keys(ia).concat(Object.keys(ja)).forEach(function (ma) { ka[ma] = 1; });
Object.keys(ka).sort().forEach(function (ma) { if (JSON.stringify(ia[ma]) !== JSON.stringify(ja[ma])) la.push({ campo: ma, de: ia[ma] == null ? null : ia[ma], para: ja[ma] == null ? null : ja[ma] }); });
return la;
}
function _(ga) {
if (!ga.length) return "";
if (ga.length === 1) return "campo " + ga[0].campo + " de " + Y(ga[0].de) + " para " + Y(ga[0].para);
return ga.length + " campos: " + ga.map(function (ha) { return ha.campo + " de " + Y(ha.de) + " para " + Y(ha.para); }).join("; ");
}
var $ = {
ESTADOS: ["rascunho", "em_revisao", "aprovado", "liberado"],
CARTOES: ["verde", "amarelo", "vermelho"],
hash: X, diff: Z,
relogio: function () { return m(); },
nova: function () { return { versao: 1, estado: "rascunho", cartao: null, motivo: "", parHash: null, parSnap: null, projeto: null, liberacao: null, respostas: {}, respostasHash: null, inspecoes: [], historico: [], solucoes: [] }; },
ler: function (ga) { var ha = $.nova(); if (!ga || typeof ga !== "object") return ha; var ia = e(ga); Object.keys(ha).forEach(function (ja) { if (ia[ja] === undefined) ia[ja] = ha[ja]; }); return ia; },
_quando: function (ga) { return (ga && ga.quando) || $.relogio(); },
_quem: function (ga) { var ha = ga && ga.quem != null ? String(ga.quem).trim() : ""; return ha; },
_falha: function (ga) { return { ok: false, erro: ga }; },
_reg: function (ga, ha) { ga.historico.push(ha); return ga; },
_passo: function (ga, ha, ia, ja, ka, la) {
var ma = $.ler(ga), na = $._quem(ia);
if (!na) return $._falha("Informe o nome de quem está fazendo isto (" + ha + "): toda mudança de estado do andaime tem autor.");
if (ja.indexOf(ma.estado) < 0) return $._falha("Não dá para '" + ha + "' com o andaime em '" + ma.estado + "' (só a partir de: " + ja.join(", ") + ").");
var oa = ma.estado; ma.estado = ka;
$._reg(ma, { quando: $._quando(ia), quem: na, acao: ha, de: oa, para: ka, obs: (ia && ia.obs) || "" });
if (la) la(ma);
return { ok: true, ap: ma };
},
enviarRevisao: function (ga, ha) { return $._passo(ga, "enviar_revisao", ha, ["rascunho"], "em_revisao"); },
aprovar: function (ga, ha, ia) {
var ja = $.ler(ga);
if (ja.cartao === "vermelho") return $._falha("Há interdição em aberto (" + (ja.motivo || "sem motivo") + "). Registre 'corrigido — reinspecionar' antes de aprovar de novo.");
if (!ha || !String(ha.registro || "").trim()) return $._falha("Informe o registro profissional (CREA/CAU) de quem aprova o projeto.");
if (!String(ha.art || "").trim()) return $._falha("Informe o número da ART — ou escreva 'dispensada — <motivo>' se o CREA dispensa neste caso.");
if (ia == null) return $._falha("Falta o conjunto de parâmetros do andaime para travar a aprovação.");
return $._passo(ja, "aprovar", ha, ["em_revisao"], "aprovado", function (ka) {
ka.parHash = X(ia); ka.parSnap = V(ia); ka.projeto = { quem: String(ha.quem).trim(), registro: String(ha.registro).trim(), art: String(ha.art).trim(), quando: ka.historico[ka.historico.length - 1].quando };
ka.historico[ka.historico.length - 1].obs = ("registro " + ka.projeto.registro + "; ART " + ka.projeto.art + (ha.obs ? "; " + ha.obs : "")).trim();
});
},
responder: function (ga, ha, ia) {
var ja = $.ler(ga); ha = ha || {};
if (["antes", "periodica", "evento"].indexOf(ha.momento) < 0) return $._falha("Momento de inspeção desconhecido: " + ha.momento + ".");
if (["ok", "nc", "na"].indexOf(ha.resposta) < 0) return $._falha("Resposta inválida (use ok, nc ou na).");
if (!String(ha.quem || "").trim()) return $._falha("Informe quem respondeu o item do checklist.");
if (ha.resposta === "nc" && !String(ha.obs || "").trim()) return $._falha("Item não conforme precisa de observação: o que está errado.");
var ka = ia != null ? X(ia) : null, la = ha.quando || $.relogio();
if (ha.momento === "antes" && ja.respostasHash && ka && ja.respostasHash !== ka) $._arquivar(ja, la, String(ha.quem).trim(), "checklist recomeçado: o andaime mudou durante a inspeção");
if (ha.momento === "antes") ja.respostasHash = ka;
if (!ja.respostas[ha.momento]) ja.respostas[ha.momento] = {};
var ma = ja.respostas[ha.momento][ha.id] ? ja.respostas[ha.momento][ha.id].resposta : null;
ja.respostas[ha.momento][ha.id] = { resposta: ha.resposta, obs: ha.obs || "", quem: String(ha.quem).trim(), quando: la };
$._reg(ja, { quando: la, quem: String(ha.quem).trim(), acao: "checklist", de: ma, para: ha.resposta, obs: ha.id + (ha.obs ? ": " + ha.obs : "") });
return { ok: true, ap: ja };
},
_arquivar: function (ga, ha, ia, ja) {
var ka = ga.respostas && Object.keys(ga.respostas).some(function (la) { return Object.keys(ga.respostas[la] || {}).length; });
if (ka) ga.historico.push({ quando: ha, quem: ia, acao: "checklist_descartado", de: null, para: null, obs: ja, respostasDescartadas: e(ga.respostas) });
ga.respostas = {}; ga.respostasHash = null;
},
pendencias: function (ga, ha) {
var ia = $.ler(ga), ja = ia.respostas.antes || {}, ka = [], la = [];
d(ha).forEach(function (ma) { if (ma.momentos && ma.momentos.indexOf("antes") < 0) return; var na = ja[ma.id] ? ja[ma.id].resposta : null; if (na === "nc") ka.push(ma); else if (na == null) la.push(ma); });
return { nc: ka, semResposta: la };
},
liberar: function (ga, ha, ia, ja) {
var ka = $.ler(ga), la = ha && ha.cartao === "amarelo" ? "amarelo" : "verde";
if (ka.estado !== "aprovado") return $._falha("Só se libera andaime APROVADO (estado atual: " + ka.estado + ").");
if (ia == null || X(ia) !== ka.parHash) return $._falha("O andaime foi alterado depois da aprovação: aprove de novo antes de liberar.");
if (!ja || !ja.length) return $._falha("Sem o checklist 'antes da liberação' não há como liberar.");
var ma = $.pendencias(ka, ja);
if (ma.nc.length) return $._falha("Não dá para liberar: " + ma.nc.length + " item(ns) do checklist 'antes da liberação' NÃO CONFORME (" + ma.nc.slice(0, 3).map(function (na) { return na.id; }).join(", ") + (ma.nc.length > 3 ? "…" : "") + "). Corrija, reinspecione e responda de novo.");
if (ma.semResposta.length) return $._falha("Não dá para liberar: " + ma.semResposta.length + " item(ns) do checklist 'antes da liberação' sem resposta. Item não inspecionado não é conforme.");
if (ka.respostasHash !== ka.parHash) return $._falha("As respostas do checklist 'antes da liberação' foram dadas a outra versão do andaime: refaça a inspeção do andaime como está montado.");
if (la === "amarelo" && !String(ha.restricao || "").trim()) return $._falha("Liberação com restrição: escreva o que NÃO pode ser feito no andaime.");
return $._passo(ka, "liberar", ha, ["aprovado"], "liberado", function (na) {
na.cartao = la; na.motivo = la === "amarelo" ? String(ha.restricao).trim() : "";
na.liberacao = { quem: String(ha.quem).trim(), funcao: ha.funcao || "", quando: na.historico[na.historico.length - 1].quando, cartao: la, restricao: na.motivo };
na.historico[na.historico.length - 1].obs = ("cartão " + la + (na.motivo ? " — restrição: " + na.motivo : "") + (ha.funcao ? "; " + ha.funcao : "")).trim();
});
},
restringir: function (ga, ha) {
if (!ha || !String(ha.restricao || "").trim()) return $._falha("Escreva a restrição: o que NÃO pode ser feito no andaime.");
return $._passo(ga, "restringir", ha, ["liberado"], "liberado", function (ia) { ia.cartao = "amarelo"; ia.motivo = String(ha.restricao).trim(); ia.liberacao.cartao = "amarelo"; ia.liberacao.restricao = ia.motivo; ia.historico[ia.historico.length - 1].obs = "restrição: " + ia.motivo; });
},
interditar: function (ga, ha) {
if (!ha || !String(ha.motivo || "").trim()) return $._falha("Escreva o motivo da interdição.");
return $._passo(ga, "interditar", ha, ["em_revisao", "aprovado", "liberado"], "em_revisao", function (ia) { var ja = ia.historico.pop(); ia.cartao = "vermelho"; ia.motivo = String(ha.motivo).trim(); ia.parHash = null; $._arquivar(ia, ja.quando, ja.quem, "checklist descartado pela interdição"); ja.obs = "interditado: " + ia.motivo; ia.historico.push(ja); });
},
corrigido: function (ga, ha) {
var ia = $.ler(ga);
if (ia.cartao !== "vermelho") return $._falha("Não há interdição (cartão vermelho) para encerrar.");
if (!ha || !String(ha.obs || "").trim()) return $._falha("Descreva o que foi corrigido.");
return $._passo(ia, "corrigido_reinspecionar", ha, ["em_revisao"], "em_revisao", function (ja) { var ka = ja.historico.pop(); ja.cartao = null; ja.motivo = ""; $._arquivar(ja, ka.quando, ka.quem, "checklist descartado: reinspeção depois da correção"); ja.historico.push(ka); });
},
reabrir: function (ga, ha) {
var ia = $.ler(ga), ja = ia.estado === "liberado";
if (!ha || !String(ha.obs || "").trim()) return $._falha("Diga por que está reabrindo o projeto.");
return $._passo(ia, "reabrir", ha, ["aprovado", "liberado"], "em_revisao", function (ka) { var la = ka.historico.pop(); if (ja) { ka.cartao = "vermelho"; ka.motivo = "projeto reaberto: " + String(ha.obs).trim(); } ka.parHash = null; $._arquivar(ka, la.quando, la.quem, "checklist descartado: projeto reaberto"); ka.historico.push(la); });
},
registrarSolucao: function (ga, ha) {
var ia = $.ler(ga), ja = $._quem(ha);
if (!ja) return $._falha("Informe quem registra a solução adotada.");
var ka = ["laudo_guarda_corpo", "poste_guarda", "escora", "ancoragem_topo", "outra"];
if (!ha || ka.indexOf(ha.tipo) < 0) return $._falha("Tipo de solução inválido (use: " + ka.join(", ") + ").");
if (ha.tipo === "laudo_guarda_corpo" && !String(ha.laudo || "").trim()) return $._falha("Guarda-corpo ensaiado só vale com o nº do laudo: informe o laudo.");
if (!String(ha.obs || ha.laudo || "").trim()) return $._falha("Descreva a solução adotada.");
var la = $._quando(ha), ma = { quando: la, quem: ja, tipo: ha.tipo, laudo: String(ha.laudo || "").trim(), obs: String(ha.obs || "").trim() };
ia.solucoes = d(ia.solucoes); ia.solucoes.push(ma);
$._reg(ia, { quando: la, quem: ja, acao: "solucao_registrada", de: ia.estado, para: ia.estado, obs: ha.tipo + (ma.laudo ? " — laudo nº " + ma.laudo : "") + (ma.obs ? "; " + ma.obs : "") });
return { ok: true, ap: ia };
},
laudoGuarda: function (ga) { var ha = d($.ler(ga).solucoes).filter(function (ia) { return ia.tipo === "laudo_guarda_corpo" && ia.laudo; }); return ha.length ? ha[ha.length - 1].laudo : ""; },
registrarInspecao: function (ga, ha, ia) {
var ja = $.ler(ga), ka = $._quem(ha), la = ha && ha.momento;
if (!ka) return $._falha("Informe quem inspecionou.");
if (la !== "periodica" && la !== "evento") return $._falha("Inspeção registrada aqui é 'periodica' ou 'evento' (a de antes da liberação é o checklist).");
if (ja.estado !== "liberado") return $._falha("Só há inspeção periódica de andaime liberado (estado atual: " + ja.estado + ").");
if (ia != null && X(ia) !== ja.parHash) return $._falha("O andaime foi alterado depois da liberação: reinspecione pelo fluxo de revisão.");
var ma = ha.respostas || {}, na = Object.keys(ma).filter(function (qa) { return ma[qa] === "nc"; }), oa = $._quando(ha);
ja.inspecoes.push({ quando: oa, quem: ka, momento: la, respostas: e(ma), obs: ha.obs || "" });
$._reg(ja, { quando: oa, quem: ka, acao: "inspecao_" + la, de: ja.estado, para: ja.estado, obs: (na.length ? "NÃO CONFORME: " + na.join(", ") + (ha.obs ? "; " + ha.obs : "") : "sem não conformidade" + (ha.obs ? "; " + ha.obs : "")) });
if (na.length) { var pa = ja.estado; ja.estado = "em_revisao"; ja.cartao = "vermelho"; ja.motivo = "inspeção " + (la === "periodica" ? "periódica" : "após evento") + " com não conformidade (" + na.join(", ") + ")"; ja.parHash = null; $._arquivar(ja, oa, ka, "checklist descartado pela interdição");
$._reg(ja, { quando: oa, quem: ka, acao: "interditar", de: pa, para: "em_revisao", obs: ja.motivo }); }
return { ok: true, ap: ja, interditado: na.length > 0 };
},
aoAlterar: function (ga, ha, ia, ja) {
var ka = $.ler(ga);
if ((ka.estado !== "aprovado" && ka.estado !== "liberado") || ka.parHash == null) return ka;
if (X(ha) === ka.parHash) return ka;
var la = ka.parSnap ? Z(ka.parSnap, ha) : [], ma = ka.estado, na = ja || $.relogio();
var oa = "liberação cancelada: andaime alterado depois da " + (ma === "liberado" ? "liberação" : "aprovação") + (la.length ? " (" + _(la) + ")" : " (parâmetros diferentes dos aprovados)");
var pa = ka.respostas && Object.keys(ka.respostas).length ? e(ka.respostas) : null;
ka.estado = "em_revisao"; ka.cartao = "vermelho"; ka.motivo = oa; ka.parHash = null; ka.respostas = {}; ka.respostasHash = null;
var qa = { quando: na, quem: String(ia || "").trim() || "sistema (alteração no editor)", acao: "alteracao_cancela_liberacao", de: ma, para: "em_revisao", campos: la, obs: oa };
if (la.length) { qa.campo = la[0].campo; qa.valorDe = la[0].de; qa.valorPara = la[0].para; }
if (pa) qa.respostasDescartadas = pa;
ka.historico.push(qa);
return ka;
},
cartaoEfetivo: function (ga, ha) {
var ia = $.ler(ga);
if (ia.estado === "liberado" && ha != null && X(ha) !== ia.parHash)
return { cor: "vermelho", motivo: "liberação cancelada: andaime alterado depois da liberação", cancelado: true };
if (ia.estado === "liberado") return { cor: ia.cartao === "amarelo" ? "amarelo" : "verde", motivo: ia.motivo || "" };
if (ia.cartao === "vermelho") return { cor: "vermelho", motivo: ia.motivo || "" };
return { cor: null, motivo: "" };
},
validade: function (ga, ha) {
var ia = $.ler(ga), ja = ia.liberacao ? ia.liberacao.quando : null, ka;
for (ka = 0; ka < ia.inspecoes.length; ka++) if (ia.inspecoes[ka].quando > (ja || "")) ja = ia.inspecoes[ka].quando;
if (!ja) return null; var la = new Date(ja); if (isNaN(la.getTime())) return null; la.setUTCDate(la.getUTCDate() + f(ha, n)); return la.toISOString();
}
};
function aa(ga, ha, ia, ja) {
ia = ia || {}; ja = ja || {};
var ka = $.ler(ga), la = ha && ha.par ? ha.par : null, ma = $.cartaoEfetivo(ka, la), na = f(ja.intervaloDias, n);
var oa = ma.cor, pa = { verde: "#1f7a3d", amarelo: "#d9a400", vermelho: "#b3261e", null: "#5b6673" };
var qa = oa === "verde" ? "LIBERADO PARA USO" : (oa === "amarelo" ? "LIBERADO COM RESTRIÇÃO" : (oa === "vermelho" ? "NÃO USAR — INTERDITADO" : "SEM LIBERAÇÃO — NÃO USAR"));
var ra = ja.qServ != null ? ja.qServ : ia.qServ, sa = ka.liberacao, ta = oa === "verde" || oa === "amarelo" ? $.validade(ka, na) : null;
var ua = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Cartão do andaime</title><style>@page{size:A5;margin:8mm}' +
"body{font-family:Arial,Helvetica,sans-serif;color:#1d2733;margin:0;font-size:10.5pt} .faixa{background:" + pa[oa] + ";color:#fff;text-align:center;padding:14px 6px;font-size:21pt;font-weight:800;letter-spacing:.5px}" +
" table{border-collapse:collapse;width:100%;margin-top:6px} td{border:1px solid #9fb0c3;padding:5px 7px;vertical-align:top} td.k{width:34%;background:#eef3f8;font-weight:700} .ph{color:#b3261e;font-weight:700}" +
" .restr{border:3px solid " + pa[oa] + ";padding:6px 8px;margin-top:6px;font-weight:700} .nota{font-size:7.5pt;color:#4a5664;margin-top:8px}</style></head><body>";
ua += '<div class="faixa">' + qa + "</div><table>";
ua += '<tr><td class="k">Andaime</td><td>' + k(ia.andaime, "NOME / CÓDIGO DO ANDAIME") + "</td></tr>";
ua += '<tr><td class="k">Obra / local</td><td>' + k(ia.obra, "OBRA") + " — " + k(ia.local, "LOCAL") + "</td></tr>";
ua += '<tr><td class="k">Estado</td><td>' + j(ka.estado.replace("_", " ")) + "</td></tr>";
if (oa === "verde" || oa === "amarelo") {
ua += '<tr><td class="k">Liberado em / por</td><td>' + j(l(sa && sa.quando)) + " — " + j(sa ? sa.quem : "") + (sa && sa.funcao ? " (" + j(sa.funcao) + ")" : "") + "</td></tr>";
ua += '<tr><td class="k">Carga de serviço do piso</td><td>' + (ra != null && ra !== "" ? i(ra, 2) + " kN/m² (" + i(f(ra, 0) * 101.97, 0) + " kgf/m²)" : '<span class="ph">[CARGA DE SERVIÇO — vem do cálculo]</span>') + "</td></tr>";
ua += '<tr><td class="k">Validade da inspeção</td><td>' + (ta ? j(l(ta)) + " (a cada " + na + " dias, confirmar RT)" : k("", "DATA DA PRÓXIMA INSPEÇÃO")) + "</td></tr>";
}
ua += "</table>";
if (oa === "verde" || oa === "amarelo") ua += '<div class="restr">Não deixar material sobre o andaime fora do horário de trabalho.</div>';
if (oa === "amarelo") ua += '<div class="restr">RESTRIÇÕES — não pode: ' + j(ka.motivo) + "</div>";
if (oa === "vermelho") ua += '<div class="restr">MOTIVO: ' + j(ma.motivo) + "</div>";
if (!oa) ua += '<div class="restr">Andaime ainda sem registro formal de liberação de uso (NR-18 18.12.4). Não use.</div>';
ua += '<div class="nota">Convenção de cartão de fornecedor (verde = liberado, amarelo = liberado com restrição, vermelho = incompleto ou interditado) — <b>não é norma</b>. A NR-18 não exige etiqueta colorida: exige o registro formal de liberação assinado (18.12.4). O cartão só vale com a assinatura da liberação arquivada na obra.</div>';
return ua + "</body></html>";
}
function ba(ga, ha) {
ha = ha || {}; var ia = ha.qServ, ja = ha.pisosCarregados, ka = ga && ga.tubo ? ga.tubo : null, la = c() && c().CATALOGO ? c().CATALOGO.tubo.paredeNominalMm : 3.0;
var ma = ia != null && ia !== "" ? i(ia, 2) : '<span class="ph">[q]</span>', na = ia != null && ia !== "" ? i(f(ia, 0) * 101.97, 0) : '<span class="ph">[kgf]</span>', oa = ja != null && ja !== "" ? j(ja) : '<span class="ph">[n]</span>';
return [
"Nunca alterar o andaime sem comunicação prévia ao responsável técnico; qualquer problema na montagem → consultar para revisão do projeto.",
"Todas as medidas em milímetros e níveis em metros, salvo indicação. Não medir no desenho.",
"Carga de trabalho admissível: " + ma + " kN/m² (" + na + " kgf/m²) por piso, " + oa + " piso(s) carregado(s) ao mesmo tempo (NBR 6494 3.1.4). Não empilhar material.",
"Montagem e desmontagem por trabalhadores capacitados, com SPIQ, ferramentas amarradas e área isolada e sinalizada (NR-18 18.12.6); nunca um montador só (NBR 6494 3.3.5).",
"Uso somente após o registro formal de liberação assinado (NR-18 18.12.4) e cartão verde no acesso.",
"Andaime tipo " + (ha.tipo || "tubo-roll") + ": tubo Ø48,3 x " + i(la, 1) + " mm, abraçadeiras forjadas/prensadas conforme catálogo do locador.",
"Ancoragens conforme planta, no máximo 6,00 m entre si e uma a cada 36 m² (NBR 6494 4.5.2); não retirar ancoragem antes de desmontar o levante de cima."
];
}
var ca = [
"Resistência do solo, da laje ou do piso onde o andaime apoia (depende de dado do local).",
"Resistência da estrutura onde os olhais são fixados e ensaio de arrancamento em campo.",
"Estado real do material do locador (certificados, manual em português, inspeção de recebimento).",
"Montagem em campo: conferência de prumo, esquadro, torque e travamentos (checklist 'antes da liberação').",
"Material armazenado sobre o andaime durante a tempestade (o vento é verificado sem Q): não deixar material sobre o andaime fora do horário de trabalho."
];
var da = ["Montante (compressão com flambagem entre levantes, flexocompressão)", "Travessa (flexão e flecha)", "Transversal (flexão e flecha)", "Pranchão do piso (flexão e flecha L/200)", "Guarda-corpo (NR-18 18.9.4.2: 90 kgf/m, flecha ≤ 76 mm; carga pontual de 350 N)", "Abraçadeira fixa e giratória (deslizamento)", "Base regulável (carga admissível pela rosca)", "Apoio / calço (pressão no solo)", "Ancoragem (vento, NBR 6123:2023)", "Estabilidade sem ancoragem (torre ≤ 4 × a menor base; tombamento)"];
function ea(ga, ha, ia, ja) {
ia = ia || {}; ja = ja || {};
if (!ga || !ga.ok) return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Memorial</title></head><body><p class="aviso">Sem modelo de andaime montado.</p></body></html>';
var ka = c(), la = ga.medidas, ma = ga.par || {}, na = ha && d(ha.verificacoes).length ? ha.verificacoes : null, oa = s(ga, ia, ja), pa = G(ga, ma);
var qa = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Memorial de cálculo do andaime</title><style>' + u + " @page{size:A4;margin:18mm 15mm}</style></head><body>";
qa += "<h1>Memorial de cálculo — andaime tubo-roll</h1>" + t(ia);
qa += "<h2>1. Finalidade</h2><p>Projeto de andaime para trabalho em altura (acima de 2,00 m — NR-35 35.1.1): descrição, hipóteses, verificações, lista de locação, plano de montagem e liberação de uso. Não trata de fabricação nem de custo.</p>";
qa += "<h2>2. Descrição do andaime</h2><table><tr><th>Medida</th><th>Valor</th></tr>" + [
["Comprimento traçado", i(la.comprimento, 2) + " m"], ["Largura da plataforma", i(la.largura, 2) + " m"], ["Altura do piso do topo", i(la.alturaPiso, 2) + " m"],
["Vãos / levantes / pisos", la.nVaos + " / " + la.nLevantes + " / " + la.nPisos], ["Pontaletes (prumadas)", la.nMontantes], ["Ancoragens", la.nAncoragens], ["Área de piso", i(la.areaPiso, 2) + " m²"], ["Tela", i(ga.tela ? ga.tela.area : 0, 2) + " m²"],
["Tubo", "Ø" + i(ga.tubo ? ga.tubo.Dmm : 48.3, 1) + " mm"]].map(function (ua) { return "<tr><td>" + ua[0] + '</td><td class="n">' + j(ua[1]) + "</td></tr>"; }).join("") + "</table>";
qa += "<h2>3. Normas e fontes</h2><ul><li>" + j(o.NR18) + ": 18.9.4.2 (guarda-corpo), 18.12.1, 18.12.2, 18.12.3, 18.12.4 (liberação), 18.12.5, 18.12.6, 18.12.7, 18.12.13, 18.12.14, 18.12.15.</li><li>NR-35 35.1.1 (trabalho em altura &gt; 2,00 m).</li>" +
'<li>ABNT NBR 8800:2008; NBR 6123:2023 (vento); NBR 8681 (ações e segurança); critério NB-14 (tensões admissíveis) só como conferência do montante, fonte secundária.</li><li><span class="ph">ABNT NBR 6494:1990 — exemplar não licenciado; vigência não confirmada; conferir antes da emissão.</span> As alturas de guarda-corpo da NBR 6494 (0,50/1,00 m) não são usadas: vale a NR-18 (1,20/0,70 m).</li>' +
"<li>Valores de fonte secundária (apostilas, catálogo de locador, HSA Irlanda, EN 12811) aparecem marcados e são confirmados pelo responsável técnico.</li></ul>";
qa += "<h2>4. Hipóteses e parâmetros</h2><table><tr><th>Parâmetro</th><th>Valor</th><th>Situação</th></tr>";
d(ga.parametrosRT).forEach(function (ua) {
var va = ka && ka.PARAMETROS_RT ? ka.PARAMETROS_RT[ua.chave] : null, wa = va && va.regra;
qa += "<tr><td>" + j(ua.chave) + '</td><td class="n">' + j(Y(ua.valor)) + "</td><td>" + (wa ? "regra de norma" : '<span class="rt">confirmar pelo responsável técnico</span>') + '<div class="nota">' + j(ua.obs || "") + "</div></td></tr>";
});
qa += "</table>";
var ra = ha && ha.parametros && ha.parametros.qServ != null ? ha.parametros.qServ : ja.qServ;
qa += "<h2>5. Cargas e combinações</h2><p>Carga de serviço do piso: " + (ra != null && ra !== "" ? i(ra, 2) + " kN/m² (" + i(f(ra, 0) * 101.9716, 0) + " kgf/m²)" : '<span class="ph">[CARGA DE SERVIÇO — definir no cálculo]</span>') + ". Combinações (NBR 8681), a pior vale: (1) 1,25 G + 1,5 Q + 1,4 × 0,6 W; (2) 1,25 G + 1,4 W (vento principal SEM Q — a NBR 6494 3.3.4 manda parar com vento forte); ancoragem: força de SERVIÇO do vento; tombamento: 1,0 G + 1,4 W; ELS = G + Q — <span class=\"rt\">confirmar pelo responsável técnico</span>. Vento: NBR 6123:2023 com a velocidade básica do local.</p>";
if (ha && ha.parametros) {
var sa = ha.parametros, ta = ha.vento;
qa += "<table><tr><th>Parâmetro do cálculo</th><th>Valor</th></tr>" + [
["Pisos carregados", sa.pisosCarregados], ["Fator estatístico S3", ta && ta.ok ? (ta.grupoS3 === 5 ? "0,83 (NBR 6123:2023 Tabela 4, grupo 5) — decisão do RT: " + sa.s3Justificativa : "1,00 (NBR 6123:2023 Tabela 4, grupo 3: estrutura desmontável com vistas a reutilização)") : "—"], ["Sombreamento da tela (NBR 6123:2023 7.5)", sa.telaSombreamento != null ? i(sa.telaSombreamento, 2) : "NÃO informado — pior caso 0,75"], ["Luva da longitudinal", sa.luvaRigida ? "contínua (RT confirmou)" : "rótula (conservador)"], ["Categoria de rugosidade (NBR 6123:2023)", sa.categoria != null ? sa.categoria : "NÃO informada — pior caso (I)"], ["Aço do tubo (fy / fu)", i(sa.fy, 0) + " / " + i(sa.fu, 0) + " MPa"], ["Coeficiente de flambagem K (KL = K × levante)", i(sa.K, 2)], ["Excentricidade da abraçadeira", i(sa.eAbrac, 3) + " m"],
["Abraçadeira fixa / giratória (admissível ao deslizamento)", i(sa.capFixaKgf, 0) + " / " + i(sa.capGiratoriaKgf, 0) + " kgf"], ["Capacidade da ancoragem", i(sa.capAncoragem, 2) + " kN"],
["Tensão admissível do solo", sa.sigmaSolo != null ? i(sa.sigmaSolo, 0) + " kPa" + (sa.sigmaSoloConfirmado ? " (confirmada pelo RT)" : " (NÃO confirmada)") : "não informada"],
["Vento paralelo à fachada (atrito na tela e cabeceiras)", sa.ventoParaleloRT && String(sa.ventoParaleloJustificativa || "").replace(/\s/g, "").length >= 15 ? "conferido pelo responsável técnico: " + sa.ventoParaleloJustificativa : "NÃO calculado — o RT confere"],
["Velocidade básica V0", ta && ta.ok ? i(ta.V0, 0) + " m/s — " + ta.fonteV0 : "não informada (vento não verificado)"]].map(function (ua) { return "<tr><td>" + j(ua[0]) + '</td><td class="n">' + j(ua[1]) + "</td></tr>"; }).join("") + "</table>";
}
if (ha && d(ha.pendencias).length) qa += '<h3>Pendências do cálculo</h3><ul>' + ha.pendencias.map(function (ua) { return '<li class="aviso">' + j(ua) + "</li>"; }).join("") + "</ul>";
qa += "<h2>6. Verificações</h2>";
if (!na) {
qa += '<p class="aviso">CÁLCULO AINDA NÃO EXECUTADO — NÃO LIBERAR. Nenhuma verificação foi feita; este documento não atesta a segurança do andaime.</p><ul>' + da.map(function (ua) { return "<li>" + j(ua) + ': <span class="ph">[não executado]</span></li>'; }).join("") + "</ul>";
} else {
qa += (ha.resumo ? "<p><b>" + j(ha.resumo) + "</b></p>" : "");
qa += "<table><tr><th>Verificação</th><th>Fórmula e valores</th><th>Solicitante</th><th>Resistente</th><th>Uso</th><th>Estado</th></tr>";
na.forEach(function (ua) {
var va = ua.estado === "ok" ? '<span class="ok">atende</span>' : (ua.estado === "nao_verificado" ? '<span class="ph">não verificado</span>' : (ua.estado === "atencao" ? '<span class="aviso">atenção</span>' : '<span class="aviso">NÃO ATENDE</span>'));
var wa = (ua.texto ? '<div class="nota">' + j(ua.texto) + "</div>" : (ua.valores && typeof ua.valores === "string" ? '<div class="nota">' + j(ua.valores) + "</div>" : ""));
d(ua.ressalvas).forEach(function (xa) { wa += '<div class="nota aviso">' + j(xa) + "</div>"; });
d(ua.confirmarRT).length && (wa += '<div class="nota"><span class="rt">confirmar pelo responsável técnico:</span> ' + j(ua.confirmarRT.join("; ")) + "</div>");
qa += "<tr><td>" + j(ua.titulo || ua.id) + "</td><td>" + j(ua.formula || "") + wa + '<div class="nota">Fonte: ' + j(ua.fonte || "") + '</div></td><td class="n">' + j(ua.solicitante == null ? "" : ua.solicitante) + '</td><td class="n">' + j(ua.resistente == null ? "" : ua.resistente) + '</td><td class="n">' + (ua.uso == null ? "" : i(ua.uso * 100, 0) + " %") + "</td><td>" + va + "</td></tr>";
});
qa += "</table>";
if (ha.caminho && d(ha.caminho.transversais).length) {
qa += "<h3>Caminho de carga do piso (serviço): pranchão contínuo → transversal → longitudinal contínua (luva = rótula) → montante</h3><table><tr><th>Transversal</th><th>Nível</th><th>s (m)</th><th>G recebido (kN)</th><th>Q recebido (kN)</th></tr>" +
ha.caminho.transversais.filter(function (ua) { return ua.RG_kN > 0 || ua.RQ_kN > 0; }).map(function (ua) { return "<tr><td>" + j(ua.id) + "</td><td>" + ua.nivel + '</td><td class="n">' + i(ua.s, 2) + '</td><td class="n">' + i(ua.RG_kN, 3) + '</td><td class="n">' + i(ua.RQ_kN, 3) + "</td></tr>"; }).join("") + "</table>";
qa += "<table><tr><th>Longitudinal</th><th>Nível</th><th>Linha</th><th>Reações nos montantes: G + Q (kN)</th><th>Luvas (m)</th></tr>" +
ha.caminho.longitudinais.map(function (ua) { return "<tr><td>" + j(ua.corrida) + "</td><td>" + ua.nivel + "</td><td>" + j(ua.linha) + "</td><td>" + ua.reacoes.map(function (va) { return j(va.poste) + ": " + i(va.RG_kN, 3) + " + " + i(va.RQ_kN, 3); }).join("; ") + "</td><td>" + ua.luvas.map(function (va) { return i(va, 2); }).join("; ") + "</td></tr>"; }).join("") + "</table>";
}
if (d(ha.reacoes).length) {
qa += "<h3>Reações nas bases (carga de serviço e de cálculo)</h3><table><tr><th>Base</th><th>Montante</th><th>Serviço (kN)</th><th>Serviço (kgf)</th><th>ELU1 (kN)</th><th>ELU1 (kgf)</th></tr>" +
ha.reacoes.map(function (ua) { return "<tr><td>" + j(ua.base) + "</td><td>" + j(ua.poste) + '</td><td class="n">' + i(ua.servico_kN, 2) + '</td><td class="n">' + i(ua.servico_kgf, 0) + '</td><td class="n">' + i(ua.elu_kN, 2) + '</td><td class="n">' + i(ua.elu_kgf, 0) + "</td></tr>"; }).join("") + "</table>";
}
}
qa += "<h2>7. O que NÃO foi verificado</h2><ul>" + ca.map(function (ua) { return "<li>" + j(ua) + "</li>"; }).join("") + d(ha && ha.naoVerificado).map(function (ua) { return "<li>" + j(ua) + "</li>"; }).join("") + (na ? "" : '<li class="aviso">Todas as verificações do item 6 (cálculo não executado).</li>') + "</ul>";
qa += "<h2>8. Lista de locação (resumo)</h2><p>" + oa.totais.pecas + " peças, " + i(oa.totais.pesoKg, 2) + " kg" + (oa.totais.m2Tela ? ", " + i(oa.totais.m2Tela, 2) + " m² de tela" : "") + ".</p><table><tr><th>QNT</th><th>PEÇA</th></tr>" +
oa.linhas.map(function (ua) { return '<tr><td class="n">' + i(ua.qtd, ua.un === "m²" ? 2 : 0) + "</td><td>" + j(ua.nome) + "</td></tr>"; }).join("") + "</table>";
qa += "<h2>9. Plano de montagem (resumo)</h2><ol>" + pa.passos.map(function (ua) { return "<li>" + j(ua.titulo) + (ua.totalPecas ? " — " + ua.totalPecas + " peças" : "") + "</li>"; }).join("") + "</ol>";
qa += "<h2>10. Notas gerais</h2><ul>" + ba(ga, ja).map(function (ua) { return "<li>" + ua + "</li>"; }).join("") + "</ul>";
qa += "<h2>11. Responsável técnico e liberação</h2><table><tr><td>Responsável técnico</td><td>" + k(ia.responsavel, "NOME DO RESPONSÁVEL TÉCNICO") + "</td><td>Registro (CREA/CAU)</td><td>" + k(ia.registro, "Nº DO REGISTRO") + "</td><td>ART</td><td>" + k(ia.art, "Nº DA ART") + "</td></tr>" +
"<tr><td>Assinatura</td><td colspan=\"5\" style=\"height:30px\"></td></tr><tr><td>Liberação de uso (NR-18 18.12.4)</td><td colspan=\"5\">" + k(ja.liberadoPor, "NOME DE QUEM LIBEROU — profissional de SST ou responsável pela frente/obra") + " — " + k("", "DATA E ASSINATURA") + "</td></tr></table>";
return qa + "</body></html>";
}
var fa = {
versao: "E3-1", INSPECAO_DIAS: n, REGRAS: y, REQUISITOS: z,
listaLocacao: s, construirXlsx: w, exportarXlsx: x, planoMontagem: G, checklist: M,
Aprovacao: $, cartaoHtml: aa, memorialHtml: ea, notasGerais: ba, hashPar: X, trazer: r
};
a.AndaimeDocs = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
