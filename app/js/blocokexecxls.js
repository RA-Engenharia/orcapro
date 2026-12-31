/*RA:a1c1eddd41c193a5783ad823e3b79fd7:91f3b8d0a85714d420300dec4779c084*/
(function (a) {
"use strict";
var b = "FF0F2740", c = "FF1858A8", d = "FFFFFFFF", e = "FFF1F6FB",
f = "FF12314F", g = "FFB26A00", h = "FFDCE9F6", i = "FF5A6A78";
var j = "#,##0.00", k = "#,##0", l = "#,##0.000", m = "#,##0.0000", n = "R$ #,##0.00";
function o() { var E = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: E, left: E, bottom: E, right: E }; }
function p(E) { return (String(E == null ? "" : E).replace(/[:\\\/?*\[\]]/g, "-").trim().substring(0, 31)) || "Aba"; }
function q(E) { return Array.isArray(E) ? E : []; }
function r(E) { var F = +E; return isFinite(F) ? F : 0; }
function s(E) { return Math.round(r(E) * 1000) / 10; }
function t(E, F) {
var G = a[E];
if (!G && typeof require !== "undefined") { try { G = require(F); } catch (H) { G = null; } }
return G;
}
function u(E, F, G, H, I) {
I = I || {};
var J = F, K = E.getRow(J);
G.forEach(function (O, P) {
var Q = K.getCell(P + 1); Q.value = O.h;
Q.font = { bold: true, color: { argb: d }, size: 10 };
Q.fill = { type: "pattern", pattern: "solid", fgColor: { argb: b } };
Q.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
Q.border = o();
});
K.height = 26;
var L = J, M = I.estenderUltima || 0;
if (M) E.mergeCells(J, G.length, J, G.length + M);
q(H).forEach(function (O, P) {
J++; var Q = E.getRow(J);
if (M) E.mergeCells(J, G.length, J, G.length + M);
G.forEach(function (R, S) {
var T = Q.getCell(S + 1), U = O[R.k];
T.value = U == null ? "" : U;
if (R.fmt && typeof U === "number") T.numFmt = R.fmt;
T.alignment = { vertical: "middle", horizontal: R.al || (typeof U === "number" ? "right" : "left"), wrapText: !!R.wrap };
T.border = o();
if (O._est) T.font = { color: { argb: g }, italic: true };
if (P % 2 === 1) T.fill = { type: "pattern", pattern: "solid", fgColor: { argb: e } };
});
});
if (I.totais) {
J++; var N = E.getRow(J);
G.forEach(function (O, P) {
var Q = N.getCell(P + 1), R = (P === 0 && I.totais[O.k] == null) ? "TOTAL" : I.totais[O.k];
Q.value = R == null ? "" : R;
if (O.fmt && typeof R === "number") Q.numFmt = O.fmt;
Q.font = { bold: true, color: { argb: f } };
Q.fill = { type: "pattern", pattern: "solid", fgColor: { argb: h } };
Q.alignment = { vertical: "middle", horizontal: O.al || (typeof R === "number" ? "right" : "left") };
Q.border = o();
});
}
if (I.filtro && q(H).length) E.autoFilter = { from: { row: L, column: 1 }, to: { row: L, column: G.length } };
return { proxima: J + 2, cabecalho: L };
}
function v(E, F, G, H, I, J) {
var K = I ? 4 : 3;
var L = E.addWorksheet(p(F), J === false ? {} : { views: [{ state: "frozen", ySplit: K }] });
L.columns = G.map(function (O) { return { key: O.k, width: O.w || 14 }; });
L.mergeCells(1, 1, 1, G.length);
var M = L.getCell(1, 1); M.value = H; M.font = { bold: true, size: 13, color: { argb: f } }; M.alignment = { vertical: "middle" };
L.getRow(1).height = 20;
if (I) { L.mergeCells(2, 1, 2, G.length); var N = L.getCell(2, 1); N.value = I; N.font = { size: 10, color: { argb: i } }; }
return { ws: L, r: K };
}
function w(E, F, G, H) {
E.mergeCells(F, 1, F, G);
var I = E.getCell(F, 1); I.value = H; I.font = { bold: true, color: { argb: d } };
I.fill = { type: "pattern", pattern: "solid", fgColor: { argb: c } }; I.alignment = { vertical: "middle" };
E.getRow(F).height = 18; return F + 1;
}
function x(E, F, G, H) {
var I = E.addWorksheet(p(F));
I.columns = [{ width: 46 }, { width: 22 }, { width: 70 }];
I.mergeCells(1, 1, 1, 3);
var J = I.getCell(1, 1); J.value = G; J.font = { bold: true, size: 13, color: { argb: f } };
I.getRow(1).height = 20; var K = 2;
H.forEach(function (L) {
K++; I.mergeCells(K, 1, K, 3);
var M = I.getCell(K, 1); M.value = L.titulo; M.font = { bold: true, color: { argb: d } };
M.fill = { type: "pattern", pattern: "solid", fgColor: { argb: c } }; M.alignment = { vertical: "middle" }; I.getRow(K).height = 18;
q(L.itens).forEach(function (N) {
K++; var O = I.getRow(K);
var P = O.getCell(1); P.value = N[0]; P.font = { color: { argb: "FF334155" } }; P.border = o();
var Q = O.getCell(2); Q.value = N[1] == null ? "" : N[1]; Q.alignment = { horizontal: "right" }; Q.font = { bold: true }; Q.border = o();
if (N[3] && typeof N[1] === "number") Q.numFmt = N[3];
var R = O.getCell(3); R.value = N[2] || ""; R.font = { color: { argb: "FF64748B" }, size: 10 }; R.border = o(); R.alignment = { wrapText: true };
if (N[4] === "conf") { R.font = { color: { argb: g }, italic: true, size: 10 }; Q.font = { bold: true, color: { argb: g } }; }
});
});
return I;
}
function y(E) {
var F = Array.isArray(E) ? E : (E && E.paredes) || [];
return F.map(function (G) { return G && G.quant ? G : (G && G.pag); }).filter(function (G) { return G && G.quant; });
}
function z(E, F) {
var G = E && !Array.isArray(E) ? E.paredes || [] : [];
for (var H = 0; H < G.length; H++) if (G[H] && G[H].id === F && G[H].pag) return G[H];
return null;
}
function A(E, F) { return q(F).map(function (G) { for (var H = 0; H < E.length; H++) if (E[H].id === G) return E[H].nome; return G; }).join(" + "); }
function B(E) { var F = 0; Object.keys(E || {}).forEach(function (G) { F += r(E[G]); }); return F; }
function C(E, F) {
F = F || {};
var G = t("BlocokOrc", "./blocokorc.js");
if (!G) throw new Error("BlocokExecXLS: BlocokOrc ausente");
var H = F.resultado, I = F.cfg || {};
var J = y(H);
var K = F.orc || G.orcar(H, I);
var L = F.crono || G.cronograma(H, I);
var M = F.hist || G.histograma(H, I, L);
var N = K.composicoes || G.composicoes(I, H);
var O = (H && !Array.isArray(H) && H.consolidado && H.consolidado.totais) ? H.consolidado : t("BlocokExec", "./blocokexec.js").consolidar(J);
var P = J.length > 0 && J.every(function (bb) { return bb.quant && bb.quant.acoConstrutivo === false; });
var Q = O.totais, R = F.obra || (H && H.obra && H.obra.nome) || "Obra", S = F.data || (H && H.data) || "";
var T = new E.Workbook();
T.creator = (typeof Empresa !== "undefined" && Empresa.excelCreator) ? Empresa.excelCreator() : "Plantas Executivas";
T.created = F.dataObj || undefined;
var U = K.totais || {}, V = function (bb) { return (U.parcial && !bb) ? "sem preço" : bb; }, W = K.mercado || {}, X = K.produtividade || G.produtividade(I);
x(T, "Resumo", "Blocok executivo — " + R, [
{ titulo: "Obra", itens: [
["Obra", R, S], ["Paredes", Q.paredes, ""], ["Peças paginadas (em amarração)", Q.pecas, "", k],
["Placas a comprar (com aproveitamento de retalho)", Q.placasCompra, "Placa 90 × 90 cm", k],
["Área líquida de parede (m²)", Q.areaLiquida, "Eixo × altura, vãos descontados", j],
["Peso das peças (kg)", Q.pesoPecasKg, "Peça cheia do catálogo", j],
["Problemas de paginação", Q.problemas, "Transpasse < 33 %, junta no canto de vão etc.", k]
] },
{ titulo: "Quantitativos (consolidar do motor executivo)", itens: [
["Concreto de preenchimento (m³)", Q.concretoM3, "", l],
["Argamassa de assentamento (m³)", Q.argamassaM3, "Parâmetro RA (editável) — fabricante não publica traço nem consumo", m],
["Aço (kg)", Q.acoKg, (P ? "Armadura CALCULADA (NBR 6118); contraverga e porta-estribo construtivos — ver Pendências" : "Armadura CONSTRUTIVA do motor — ver Pendências"), j, P ? null : "conf"],
["Tela de fibra de vidro (m)", Q.telaM, "Parâmetro RA (editável) — consumo do tratamento de juntas", j],
["AC-III (kg)", Q.acIIIkg, "Parâmetro RA (editável)", j], ["Selador (L)", Q.seladorL, "Parâmetro RA (editável)", j],
["Grampos de ligação (un)", Q.grampos, "", k], ["Escoramento de vergas (un)", Q.escoramentoVergas, "", k]
] },
{ titulo: "Custo direto (preços: " + (q(U.origensPreco).join(" + ") || "—") + ")", itens: [
["Situação do orçamento", U.parcial ? "PARCIAL" : "COMPLETO", U.parcial ? U.linhasSemPreco + " linha(s) com preço apagado pelo usuário" : "Preços de referência RA (" + (K.dataBasePrecos || "") + ") — confira com o seu fornecedor", null, U.parcial ? "conf" : null],
["Mão de obra (R$)", V(U.MO), U.parcial ? "só insumos com preço" : "", n], ["Material (R$)", V(U.MAT), U.parcial ? "só insumos com preço" : "", n], ["Equipamento (R$)", V(U.EQ), U.parcial ? "só insumos com preço" : "", n],
["Total direto (R$)", V(U.total), U.parcial ? "PARCIAL — não é o custo da obra" : "BDI e impostos NÃO incluídos", n, U.parcial ? "conf" : null],
["Custo por m² de parede (R$)", U.custoPorM2 == null ? "sem preço" : U.custoPorM2, U.custoPorM2 == null ? "indisponível: há preço apagado" : "Custo direto, sem BDI", n, U.custoPorM2 == null ? "conf" : null],
["  · material por m² (R$)", U.porM2 ? U.porM2.MAT : "", "", n], ["  · mão de obra por m² (R$)", U.porM2 ? U.porM2.MO : "", "", n], ["  · equipamento por m² (R$)", U.porM2 ? U.porM2.EQ : "", "", n],
["Referência de mercado (R$/m²)", W.referenciaM2, "REFERÊNCIA, não preço. " + (W.fonte || "") + (W.texto ? " " + W.texto : ""), n],
["Horas de mão de obra (h)", U.horasTotal, "", j], ["Horas por m² de parede (h/m²)", U.horasPorM2, "", m]
] },
{ titulo: "Produtividade adotada", itens: [
["Produção da equipe (m²/dia)", X.m2Dia, "Fabricante (45 m²/dia); equipe NÃO informada", j],
["Equipe (pedreiro + ajudantes)", X.pedreiros + " + " + X.ajudantes, "Premissa RA", null, "conf"],
["Pedreiro (h/m²)", X.hPorM2.pedreiro, "", m], ["Ajudante (h/m²)", X.hPorM2.ajudante, "", m], ["Total (h/m²)", X.hPorM2.total, X.texto, m]
] },
{ titulo: "Prazo (dias úteis relativos)", itens: [
["Duração total", L.duracaoTotal, q(L.avisos).join(" ") || "", k], ["Equipes em paralelo", L.equipes, "", k],
["Caminho crítico", q(L.caminhoCritico).length + " atividades", "", null]
] }
]);
var Y = [
{ h: "Parede", k: "id", w: 9, al: "left" }, { h: "Descrição", k: "nome", w: 26, al: "left" },
{ h: "Esp. (cm)", k: "esp", w: 9, fmt: k }, { h: "Comp. (m)", k: "comp", w: 10, fmt: j }, { h: "Altura (m)", k: "alt", w: 10, fmt: j },
{ h: "Área líq. (m²)", k: "area", w: 12, fmt: j }, { h: "Peças", k: "pecas", w: 8, fmt: k }, { h: "Inteiras", k: "int", w: 8, fmt: k },
{ h: "Meias", k: "meia", w: 8, fmt: k }, { h: "Recortes", k: "rec", w: 9, fmt: k }, { h: "Em L", k: "L", w: 8, fmt: k },
{ h: "Placas compra", k: "compra", w: 10, fmt: k }, { h: "Peso (kg)", k: "peso", w: 11, fmt: j }, { h: "Concreto (m³)", k: "conc", w: 11, fmt: l },
{ h: "Aço (kg)", k: "aco", w: 10, fmt: j }, { h: "Grampos", k: "gr", w: 9, fmt: k }, { h: "Paginação", k: "ok", w: 12, al: "center" }
];
var Z = J.map(function (bb) {
var cb = bb.quant, db = cb.porTipo || {};
return { id: bb.id, nome: bb.nome || "", esp: bb.espessura, comp: bb.comprimento, alt: bb.altura, area: cb.areaLiquida, pecas: cb.pecas,
int: db.inteira || 0, meia: db.meia || 0, rec: db.recorte || 0, L: db["recorte-L"] || 0, compra: cb.placasCompra, peso: cb.pesoPecasKg, conc: cb.concretoM3,
aco: cb.acoKg, gr: cb.grampos, ok: bb.validacao && bb.validacao.ok ? "ok" : (q(bb.validacao && bb.validacao.problemas).length + " problema(s)") };
});
var _ = v(T, "Paredes", Y, "Paredes — " + R, J.length + " paredes · paginação em amarração (SiNAT 019)");
u(_.ws, _.r, Y, Z, { filtro: true, totais: { id: "TOTAL", pecas: Q.pecas, compra: Q.placasCompra, area: Q.areaLiquida, peso: Q.pesoPecasKg, conc: Q.concretoM3, aco: Q.acoKg, gr: Q.grampos } });
var $ = [
{ h: "Parede", k: "par", w: 9, al: "left" }, { h: "Código", k: "cod", w: 11, al: "left" }, { h: "Fiada", k: "fiada", w: 7, fmt: k },
{ h: "x (cm)", k: "x", w: 9, fmt: j }, { h: "y (cm)", k: "y", w: 9, fmt: j }, { h: "Largura (cm)", k: "w", w: 11, fmt: j }, { h: "Altura (cm)", k: "h", w: 11, fmt: j },
{ h: "Dimensões", k: "dim", w: 14, al: "center" }, { h: "Tipo", k: "tipo", w: 11, al: "center" }, { h: "Forma", k: "forma", w: 12, al: "center" },
{ h: "Área (m²)", k: "area", w: 10, fmt: l }, { h: "Peso (kg)", k: "peso", w: 10, fmt: j }, { h: "Reforços (EPS retirado)", k: "ref", w: 24, al: "left" }
];
var aa = [];
J.forEach(function (bb) {
q(bb.pecas).forEach(function (cb) {
aa.push({ par: bb.id, cod: cb.cod, fiada: cb.fiada, x: s(cb.x), y: s(cb.y), w: s(cb.w), h: s(cb.h), dim: Math.round(s(cb.w)) + " x " + Math.round(s(cb.h)),
tipo: String(cb.tipo || "").toUpperCase(), forma: cb.forma, area: cb.area, peso: cb.peso, ref: q(cb.reforcos).join(", ") });
});
});
_ = v(T, "Peças", $, "Romaneio de peças — " + R, aa.length + " peças · inteiras 90 × 90; recortes com a dimensão real para cortar na obra");
u(_.ws, _.r, $, aa, { filtro: true, totais: { par: "TOTAL", peso: aa.reduce(function (bb, cb) { return bb + r(cb.peso); }, 0), area: aa.reduce(function (bb, cb) { return bb + r(cb.area); }, 0) } });
var ba = [
{ h: "Item", k: "item", w: 46, al: "left" }, { h: "Peças", k: "pecas", w: 10, fmt: k }, { h: "Inteiras", k: "int", w: 10, fmt: k },
{ h: "Meias", k: "meia", w: 10, fmt: k }, { h: "Recortes", k: "rec", w: 10, fmt: k }, { h: "Em L", k: "L", w: 9, fmt: k },
{ h: "Placas a comprar", k: "compra", w: 14, fmt: k }, { h: "Área (m²)", k: "area", w: 11, fmt: j }, { h: "Peso (kg)", k: "peso", w: 12, fmt: j }
];
var ca = q(O.porEspessura).map(function (bb) {
return { item: "Painel Blocok 90 × 90 cm, esp. " + bb.espessura + " cm", pecas: bb.pecas, int: bb.inteira, meia: bb.meia, rec: bb.recorte, L: bb["recorte-L"], compra: bb.placasCompra, area: bb.area, peso: bb.peso };
});
_ = v(T, "Compra", ba, "Lista de compra — " + R, "Placas por espessura (retalho aproveitado) e insumos. Quantidades com origem parâmetro RA são editáveis (fabricante não publica).", false);
var da = u(_.ws, _.r, ba, ca, { totais: { item: "TOTAL", pecas: Q.pecas, compra: Q.placasCompra, area: Q.areaPecas, peso: Q.pesoPecasKg } });
var ea = [{ h: "Insumo", k: "item", w: 46, al: "left" }, { h: "Quantidade", k: "q", w: 14, fmt: l }, { h: "Unidade", k: "un", w: 10, al: "center" }, { h: "Observação", k: "obs", w: 60, al: "left" }];
var fa = w(_.ws, da.proxima, ea.length, "Insumos (quantidades do consolidar)");
var ga = (K.quantidades && K.quantidades["BLK-08"]) || 0;
u(_.ws, fa, ea, [
{ item: "Concreto de preenchimento (pilaretes, vergas, cintas)", q: Q.concretoM3, un: "m³", obs: "Volume geométrico; perda de obra no coeficiente da composição" },
{ item: "Argamassa de assentamento", q: Q.argamassaM3, un: "m³", obs: "Parâmetro RA (editável) — traço/produto e consumo não publicados" },
{ item: "Aço para armadura", q: Q.acoKg, un: "kg", obs: P ? "Armadura calculada (NBR 6118) — conferir com o detalhamento" : "Armadura construtiva do motor — conferir com o cálculo" },
{ item: "Tela de fibra de vidro", q: Q.telaM, un: "m", obs: "Parâmetro RA (editável)" }, { item: "Argamassa AC-III aditivada", q: Q.acIIIkg, un: "kg", obs: "Parâmetro RA (editável)" },
{ item: "Selador acrílico", q: Q.seladorL, un: "L", obs: "Parâmetro RA (editável)" }, { item: "Grampos de ligação", q: Q.grampos, un: "un", obs: "1 por fiada, ancorado ≥ 15 cm (SiNAT 019)" },
{ item: "Escoramento de vergas", q: Q.escoramentoVergas, un: "un", obs: "" }, { item: "Encunhamento do topo", q: ga, un: "m", obs: "Folga ≥ 30 mm (SiNAT 019)" }
], { estenderUltima: 5 });
var ha = [
{ h: "Parede", k: "par", w: 9, al: "left" }, { h: "Elemento", k: "id", w: 14, al: "left" }, { h: "Tipo", k: "tipo", w: 12, al: "center" },
{ h: "x (cm)", k: "x", w: 9, fmt: j }, { h: "y (cm)", k: "y", w: 9, fmt: j }, { h: "Comp. (cm)", k: "w", w: 10, fmt: j }, { h: "Altura (cm)", k: "h", w: 10, fmt: j },
{ h: "Motivo / vão", k: "mot", w: 34, al: "left" }, { h: "Armadura calculada (blocokcalc)", k: "calc", w: 24, al: "left" }, { h: P ? "Armadura orçada (quantitativo calculado)" : "Armadura orçada (construtiva)", k: "constr", w: 40, al: "left" }
];
var ia = [];
J.forEach(function (bb) {
var cb = z(H, bb.id), db = {};
q(bb.quant.aco).forEach(function (gb) {
var hb = /^(\S+(?: de respaldo| intermedi[aá]ria)?)\s+(\S+)$/.exec(gb.elemento), ib = /^cinta\s+(\S+)\s+—\s+(\S+)/.exec(gb.elemento);
var jb = ib ? ib[1] : (hb ? hb[2] : gb.elemento);
if (jb === "cinta" && /^estribos/.test(gb.elemento)) jb = (q(bb.reforcos && bb.reforcos.cintas)[0] || { id: jb }).id;
db[jb] = (db[jb] ? db[jb] + " + " : "") + (/^estribos/.test(gb.elemento) ? gb.barras + " estribos φ" + gb.bitola + " c=" + gb.comprimento + " m" : (ib ? ib[2] + " " : "") + gb.barras + " φ" + gb.bitola + " c=" + gb.comprimento + " m");
});
function eb(gb, hb) { var ib = q(gb); for (var jb = 0; jb < ib.length; jb++) if (ib[jb].id === hb) return ib[jb].armadura || ""; return ""; }
var fb = bb.reforcos || {};
q(fb.pilaretes).forEach(function (gb) { ia.push({ par: bb.id, id: gb.id, tipo: "pilarete", x: s(gb.x), y: s(gb.y), w: s(gb.w), h: s(gb.h), mot: gb.motivo, calc: eb(cb && cb.pilaretes, gb.id), constr: db[gb.id] || "" }); });
q(fb.vergas).forEach(function (gb) { ia.push({ par: bb.id, id: gb.id, tipo: gb.viga ? "viga" : "verga", x: s(gb.x), y: s(gb.y), w: s(gb.w), h: s(gb.h), mot: "vão " + gb.vao + (gb.nota ? " — " + gb.nota : ""), calc: eb(cb && cb.vergas, gb.id), constr: db[gb.id] || "" }); });
q(fb.contravergas).forEach(function (gb) { ia.push({ par: bb.id, id: gb.id, tipo: "contraverga", x: s(gb.x), y: s(gb.y), w: s(gb.w), h: s(gb.h), mot: "vão " + gb.vao, calc: "", constr: db[gb.id] || "" }); });
q(fb.cintas).forEach(function (gb) { ia.push({ par: bb.id, id: gb.id, tipo: "cinta", x: s(gb.x), y: s(gb.y), w: s(gb.w), h: s(gb.h), mot: gb.nome, calc: (cb && cb.cinta && gb.id === "CR") ? (cb.cinta.armadura || "") : "", constr: db[gb.id] || "" }); });
});
_ = v(T, "Reforços", ha, "Pilaretes, vergas, contravergas e cintas — " + R, ia.length + " elementos · EPS retirado e concreto armado dentro da peça; faces como fôrma");
u(_.ws, _.r, ha, ia, { filtro: true });
var ja = [{ h: "Bitola (mm)", k: "bit", w: 12, fmt: j, al: "left" }, { h: "Comprimento (m)", k: "m", w: 16, fmt: j }, { h: "Massa (kg)", k: "kg", w: 14, fmt: l }];
_ = v(T, "Aço", [{ k: "a", w: 12 }, { k: "b", w: 34 }, { k: "c", w: 14 }, { k: "d", w: 14 }, { k: "e", w: 14 }, { k: "f", w: 12 }, { k: "g", w: 12 }], "Aço por bitola — " + R, (P ? "Armadura CALCULADA (NBR 6118; NBR 7480 para a massa linear) — contraverga e porta-estribo construtivos — ver Pendências" : "Armadura CONSTRUTIVA do motor executivo (NBR 7480 para a massa linear); o cálculo pode pedir mais — ver Pendências"), false);
var ka = u(_.ws, _.r, ja, q(O.aco).map(function (bb) { return { bit: bb.bitola, m: bb.metros, kg: bb.kg }; }), { totais: { bit: "TOTAL", m: O.aco.reduce(function (bb, cb) { return bb + cb.metros; }, 0), kg: Q.acoKg } });
var la = [{ h: "Parede", k: "par", w: 12, al: "left" }, { h: "Elemento", k: "el", w: 34, al: "left" }, { h: "Barras", k: "n", w: 10, fmt: k }, { h: "Bitola (mm)", k: "bit", w: 12, fmt: j }, { h: "Comp. unit. (m)", k: "c", w: 14, fmt: j }, { h: "Total (m)", k: "m", w: 12, fmt: j }, { h: "Massa (kg)", k: "kg", w: 12, fmt: l }];
var ma = w(_.ws, ka.proxima, la.length, "Aço por elemento");
var na = []; J.forEach(function (bb) { q(bb.quant.aco).forEach(function (cb) { na.push({ par: bb.id, el: cb.elemento, n: cb.barras, bit: cb.bitola, c: cb.comprimento, m: cb.metros, kg: cb.kg }); }); });
u(_.ws, ma, la, na, { totais: { par: "TOTAL", kg: Q.acoKg } });
var oa = [
{ h: "Código", k: "cod", w: 12, al: "left" }, { h: "Composição", k: "comp", w: 46, al: "left", wrap: true }, { h: "Unid. comp.", k: "uc", w: 9, al: "center" },
{ h: "Insumo", k: "ins", w: 50, al: "left", wrap: true }, { h: "Tipo", k: "tipo", w: 7, al: "center" }, { h: "Unid.", k: "un", w: 7, al: "center" },
{ h: "Coeficiente", k: "coef", w: 13, fmt: m }, { h: "Origem do coeficiente", k: "org", w: 24, al: "center", wrap: true },
{ h: "Preço (R$)", k: "preco", w: 12, fmt: n }, { h: "Origem do preço", k: "orgp", w: 16, al: "center" }, { h: "Cód. SINAPI", k: "sin", w: 14, al: "center" },
{ h: "Fonte do coeficiente", k: "orig", w: 80, al: "left", wrap: true }
];
var pa = [];
N.forEach(function (bb) {
bb.insumos.forEach(function (cb) {
pa.push({ cod: bb.codigo, comp: bb.descricao, uc: bb.unidade, ins: cb.descricao, tipo: cb.tipo, un: cb.unidade,
coef: cb.coeficiente == null ? "a derivar do resultado" : cb.coeficiente, org: cb.origem,
preco: cb.unidade === "%MO" ? "" : (cb.precoUnitario == null ? "sem preço" : cb.precoUnitario), orgp: cb.unidade === "%MO" ? "" : (cb.origemPreco || ""),
sin: cb.codigoSinapi || "própria (BLK)", orig: cb.fonte });
});
});
_ = v(T, "Composições", oa, "Composições próprias BLK — " + R, "Códigos BLK-xx são PRÓPRIOS (não existem na SINAPI). Coeficiente sem fonte publicada = parâmetro RA (editável em cfg.coeficientes); preço = configurado, base ou referência RA.");
u(_.ws, _.r, oa, pa, { filtro: true });
var qa = [
{ h: "Etapa", k: "etapa", w: 24, al: "left" }, { h: "Código", k: "cod", w: 12, al: "left" }, { h: "Descrição", k: "desc", w: 60, al: "left", wrap: true },
{ h: "Unid.", k: "un", w: 7, al: "center" }, { h: "Quantidade", k: "q", w: 13, fmt: l }, { h: "Custo unit. (R$)", k: "cu", w: 15, fmt: n },
{ h: "Custo total (R$)", k: "ct", w: 16, fmt: n }, { h: "MO (R$)", k: "mo", w: 13, fmt: n }, { h: "MAT (R$)", k: "mat", w: 13, fmt: n }, { h: "EQ (R$)", k: "eq", w: 12, fmt: n },
{ h: "Horas pedreiro", k: "hp", w: 11, fmt: j }, { h: "Horas ajudante", k: "ha", w: 11, fmt: j }, { h: "Horas armador", k: "hr", w: 11, fmt: j },
{ h: "Origem do preço", k: "orgp", w: 20, al: "center", wrap: true }, { h: "Situação", k: "sit", w: 16, al: "center" }, { h: "Insumos sem preço", k: "semp", w: 40, al: "left", wrap: true }, { h: "Origem", k: "orig", w: 60, al: "left", wrap: true }
];
var ra = G.FUNC;
var sa = q(K.linhas).map(function (bb) {
return { etapa: bb.etapa, cod: bb.codigo, desc: bb.descricao, un: bb.unidade, q: bb.quantidade, cu: bb.custoUnitario == null ? "sem preço" : bb.custoUnitario, ct: bb.custoTotal == null ? "sem preço" : bb.custoTotal,
mo: bb.MO, mat: bb.MAT, eq: bb.EQ, hp: bb.horas[ra.pedreiro] || 0, ha: bb.horas[ra.ajudante] || 0, hr: bb.horas[ra.armador] || 0,
orgp: bb.origemPreco || "", sit: bb.semPreco ? "SEM PREÇO" : "completa", semp: q(bb.insumosSemPreco).map(function (cb) { return cb.descricao + " (" + cb.motivo + ")"; }).join("; "),
orig: bb.origem };
});
_ = v(T, "Orçamento", qa, "Orçamento direto — " + R, (U.parcial ? "PARCIAL: há preço apagado (cfg.precos). " : "Preços de referência RA (" + (K.dataBasePrecos || "") + ") — confira com o seu fornecedor. BDI NÃO incluso. ") + "Quantidades do consolidar() do motor executivo · composições próprias BLK.");
var ta = u(_.ws, _.r, qa, sa, { filtro: true, totais: { etapa: "TOTAL", mo: U.MO, mat: U.MAT, eq: U.EQ, ct: U.parcial ? "parcial" : U.total,
hp: (U.horas || {})[ra.pedreiro] || 0, ha: (U.horas || {})[ra.ajudante] || 0, hr: (U.horas || {})[ra.armador] || 0 } });
var ua = w(_.ws, ta.proxima, 3, "Custo por m² de parede × referência de mercado");
[["Custo direto por m² (R$)", U.custoPorM2 == null ? "sem preço" : U.custoPorM2, U.custoPorM2 == null ? "Indisponível: há preço apagado (parcial R$ " + (U.custoPorM2Parcial == null ? 0 : U.custoPorM2Parcial) + "/m²)" : "Custo direto, sem BDI"],
["  · material / mão de obra / equipamento (R$/m²)", U.porM2 ? U.porM2.MAT + " / " + U.porM2.MO + " / " + U.porM2.EQ : "", "Separação do custo direto por m² de parede"],
["Referência de mercado (R$/m²)", W.referenciaM2, "REFERÊNCIA, não preço. " + (W.fonte || "")],
["Diferença (%)", W.diferencaPct == null ? "n/d" : W.diferencaPct, W.texto || ""],
["Horas por m² de parede", U.horasPorM2, "Conferência: TCCs Blocom 0,44 a 0,51 h/m² (só assentamento)"]].forEach(function (bb, cb) {
var db = _.ws.getRow(ua + cb);
var eb = db.getCell(1); eb.value = bb[0]; eb.border = o();
var fb = db.getCell(2); fb.value = bb[1] == null ? "" : bb[1]; fb.border = o(); fb.font = { bold: true }; fb.alignment = { horizontal: "right" }; if (typeof bb[1] === "number") fb.numFmt = j;
var gb = db.getCell(3); gb.value = bb[2]; gb.border = o(); gb.font = { color: { argb: i }, size: 10 };
});
var va = [
{ h: "Chave (cfg.precos)", k: "chave", w: 28, al: "left" }, { h: "Insumo", k: "desc", w: 62, al: "left", wrap: true }, { h: "Unid.", k: "un", w: 7, al: "center" },
{ h: "Referência RA (R$)", k: "ref", w: 16, fmt: n }, { h: "Preço usado (R$)", k: "uso", w: 16, fmt: n }, { h: "Origem do preço usado", k: "org", w: 20, al: "center" },
{ h: "Observação", k: "nota", w: 60, al: "left", wrap: true }
];
var wa = q(K.tabelaPrecos).map(function (bb) {
return { chave: bb.chave, desc: bb.descricao, un: bb.unidade, ref: bb.referencia, uso: bb.preco == null ? "sem preço" : bb.preco, org: bb.origem || "", nota: bb.nota || "" };
});
_ = v(T, "Preços", va, "Preços de referência RA — " + R, "Data-base " + (K.dataBasePrecos || "") + " · referência RA de mercado, editável (cfg.precos[chave] sobrepõe; cfg.base traz o preço de uma base) · BDI NÃO incluso");
var xa = u(_.ws, _.r, va, wa, { filtro: true });
var ya = [{ h: "Esp. (cm)", k: "esp", w: 28, fmt: k, al: "left" }, { h: "Faces (m³)", k: "f", w: 62, fmt: m }, { h: "Traço (R$/m³)", k: "t", w: 7, fmt: j },
{ h: "Faces (R$)", k: "cf", w: 16, fmt: j }, { h: "EPS (m³)", k: "e", w: 16, fmt: m }, { h: "EPS (R$)", k: "ce", w: 20, fmt: j },
{ h: "Material (R$)", k: "m", w: 14, fmt: j }, { h: "Fator de fábrica", k: "fa", w: 14, fmt: j }, { h: "Preço da peça (R$)", k: "p", w: 16, fmt: n }, { h: "R$/m² de painel", k: "pm", w: 14, fmt: n }];
var za = w(_.ws, xa.proxima, ya.length, "Preço da peça Blocok 90 × 90 cm por custo de produção (faces de micro concreto + EPS) × fator de fábrica");
var Aa = u(_.ws, za, ya, q(K.pecas).map(function (bb) {
var cb = bb.conta || {};
return { esp: bb.espessura, f: cb.facesM3, t: cb.custoTracoM3, cf: cb.custoFaces, e: cb.epsM3, ce: cb.custoEPS, m: cb.custoMaterial, fa: cb.fator, p: bb.preco, pm: bb.precoM2 };
}), {});
var Ba = q(K.pecas);
var Ca = Aa.proxima;
Ba.forEach(function (bb, cb) {
_.ws.mergeCells(Ca + cb, 1, Ca + cb, ya.length);
var db = _.ws.getCell(Ca + cb, 1); db.value = bb.texto || ""; db.alignment = { wrapText: true, vertical: "top" }; db.font = { size: 10, color: { argb: i } };
_.ws.getRow(Ca + cb).height = 42;
});
var Da = [
{ h: "Id", k: "id", w: 16, al: "left" }, { h: "Atividade", k: "nome", w: 56, al: "left", wrap: true }, { h: "Duração (dias úteis)", k: "dur", w: 14, fmt: k, al: "right" },
{ h: "Início (dia)", k: "ini", w: 10, fmt: k }, { h: "Fim (dia)", k: "fim", w: 10, fmt: k }, { h: "Predecessoras (término → início)", k: "pred", w: 48, al: "left", wrap: true },
{ h: "Folga (dias)", k: "folga", w: 10, fmt: k }, { h: "Crítica", k: "crit", w: 8, al: "center" }, { h: "Escopo", k: "esc", w: 14, al: "center" },
{ h: "Horas de MO", k: "h", w: 11, fmt: j }, { h: "Origem da duração", k: "orig", w: 60, al: "left", wrap: true }
];
var Ea = q(L.atividades).map(function (bb) {
return { id: bb.id, nome: bb.nome, dur: bb.duracao == null ? "a definir" : bb.duracao, ini: bb.inicio, fim: bb.fim, pred: A(L.atividades, bb.predecessoras), folga: bb.folga,
crit: bb.critica ? "sim" : "", esc: bb.foraEscopo ? "fora do Blocok" : "Blocok", h: B(bb.horas), orig: bb.origem || "", _est: bb.aDefinir };
});
_ = v(T, "Cronograma", Da, "Cronograma de execução — " + R, "Dias úteis relativos (dia 0 = início da obra; fim exclusivo) · duração total " + L.duracaoTotal + " dias · " + L.equipes + " equipe(s) · tratamento de juntas só depois da laje e da retirada do escoramento");
var Fa = u(_.ws, _.r, Da, Ea, { filtro: true });
var Ga = [{ h: "Função", k: "f", w: 24, al: "left" }, { h: "Horas totais", k: "h", w: 14, fmt: j }, { h: "Pico (pessoas/dia)", k: "p", w: 16, fmt: k }];
var Ha = w(_.ws, Fa.proxima, 3, "Histograma — mão de obra por função (resumo)");
var Ia = Object.keys(M.porFuncao || {}).map(function (bb) { return { f: bb, h: M.porFuncao[bb].horas, p: M.porFuncao[bb].picoPessoas }; });
u(_.ws, Ha, Ga, Ia, { totais: { f: "TOTAL", h: M.totalHoras } });
var Ja = t("BlocokOrcDoc", "./blocokorcdoc.js");
if (Ja) {
var Ka = Ja.analisar(H, { cfg: I, eletrica: F.eletrica, precosFabrica: F.precosFabrica, condicoes: F.condicoes, uf: F.uf, desonerado: F.desonerado, baseSinapi: F.baseSinapi, local: F.local }), La = t("BlocokMarca", "./blocokmarca.js");
if (Ka.ok) {
var Ma = Ka.totais, Na = function (bb) { return bb == null ? "a definir" : bb; };
var Oa = x(T, "Capa", "Orçamento executivo — Alvenaria Blocok — " + R, [
{ titulo: "Documento", itens: [["Obra", R, S], ["Custo direto" + (Ma.fabrica ? " + fabricação F/E" : "") + " (sem BDI) — R$", Ma.totalComFabrica, Ma.parcial ? "PARCIAL: há item de fabricação F/E sem preço" : "Todos os itens F/E com preço (referência SINAPI ou informado)", j, Ma.parcial ? "conf" : null],
["Custo por m² de parede — R$", Na(Ma.custoPorM2), "Área líquida " + (Math.round(Ma.areaM2 * 100) / 100) + " m²", j], ["Prazo do escopo Blocok (dias úteis)", Na(Ka.prazo.dias), "Fundação, laje e acabamento: a definir", k],
["Data-base dos preços", K.dataBasePrecos || "", "Preço de referência RA, editável"]] }
]);
if (La && T.addImage && Oa.addImage) {
try { var Pa = T.addImage({ base64: String(La.logoPreto).replace(/^data:image\/png;base64,/, ""), extension: "png" }); Oa.addImage(Pa, { tl: { col: 2.2, row: 0.1 }, ext: { width: 160, height: Math.round(160 / La.razao) } }); } catch (bb) { }
}
var Qa = [{ h: "Etapa", k: "n", w: 62, al: "left", wrap: true }, { h: "MO (R$)", k: "mo", w: 14, fmt: n }, { h: "Material (R$)", k: "mat", w: 14, fmt: n }, { h: "Equip. (R$)", k: "eq", w: 14, fmt: n },
{ h: "Custo (R$)", k: "c", w: 16, fmt: n }, { h: "% do total", k: "p", w: 11, fmt: j }, { h: "R$/m²", k: "m2", w: 12, fmt: n }, { h: "Observação", k: "o", w: 54, al: "left", wrap: true }];
_ = v(T, "Resumo por etapa", Qa, "Resumo por etapa — " + R, "Custo direto, sem BDI · fundação, laje e acabamento final fora do escopo Blocok");
u(_.ws, _.r, Qa, Ka.etapas.map(function (bb) {
return { n: bb.nome, mo: bb.aDefinir ? "a definir" : bb.MO, mat: bb.aDefinir ? "a definir" : bb.MAT, eq: bb.aDefinir ? "a definir" : bb.EQ, c: bb.aDefinir ? "a definir" : (bb.itensFabrica.length && bb.itensSemPreco === bb.itensFabrica.length && !bb.custoOrc ? "a informar" : bb.custo), p: bb.aDefinir ? "" : bb.pct, m2: bb.aDefinir || bb.porM2 == null ? "" : bb.porM2,
o: bb.nota || (bb.itensSemPreco ? bb.itensSemPreco + " item(ns) de referência sem preço (ver aba Peças F e E)" : ""), _est: bb.aDefinir || !!bb.itensSemPreco };
}), { totais: { n: "TOTAL (custo direto" + (Ma.fabrica ? " + fabricação informada" : "") + ")", mo: K.totais.MO, mat: K.totais.MAT, eq: K.totais.EQ, c: Ma.totalComFabrica, p: 100, m2: Ma.custoPorM2 } });
var Ra = [{ h: "#", k: "o", w: 6, fmt: k }, { h: "Código", k: "c", w: 22, al: "left" }, { h: "Descrição", k: "d", w: 70, al: "left", wrap: true }, { h: "Valor (R$)", k: "v", w: 16, fmt: n }, { h: "%", k: "p", w: 9, fmt: j }, { h: "% acumulado", k: "a", w: 12, fmt: j }, { h: "Classe", k: "cl", w: 8, al: "center" }];
_ = v(T, "Curva ABC", Ra, "Curva ABC — " + R, "Classe A até 80 % do custo acumulado, B até 95 %, C o restante");
var Sa = w(_.ws, _.r, Ra.length, "Serviços");
var Ta = u(_.ws, Sa, Ra, Ka.abcServicos.map(function (bb) { return { o: bb.ordem, c: bb.codigo, d: bb.descricao, v: bb.custo, p: bb.pct, a: bb.pctAcum, cl: bb.classe }; }), {});
var Ua = w(_.ws, Ta.proxima + 1, Ra.length, "Insumos (somados em todas as composições)");
u(_.ws, Ua, Ra, Ka.abcInsumos.map(function (bb) { return { o: bb.ordem, c: bb.chave, d: bb.descricao, v: bb.custo, p: bb.pct, a: bb.pctAcum, cl: bb.classe }; }), {});
var Va = [{ h: "Item", k: "id", w: 10, al: "left" }, { h: "Descrição", k: "d", w: 74, al: "left", wrap: true }, { h: "Un.", k: "u", w: 7, al: "center" }, { h: "Quantidade", k: "q", w: 14, fmt: j }, { h: "Preço unit. (R$) — editável", k: "p", w: 22, fmt: n }, { h: "Valor (R$)", k: "v", w: 16, fmt: n }, { h: "Fonte do preço", k: "f", w: 70, al: "left", wrap: true }, { h: "Observação", k: "o", w: 60, al: "left", wrap: true }];
_ = v(T, "Peças F e E", Va, "Peças de fábrica F (fôrma removível) e E (elétrica embutida) — " + R, "Preço de referência SINAPI (código, UF e competência na coluna Fonte), editável em precosFabrica; item apagado não soma no total (nada foi inventado)");
var Wa = u(_.ws, _.r, Va, Ka.fabrica.itens.map(function (bb) { return { id: bb.id, d: bb.descricao, u: bb.unidade, q: bb.quantidade, p: bb.preco == null ? "a informar" : bb.preco, v: bb.valor == null ? "a informar" : bb.valor, f: bb.fonte + (bb.ref ? " — " + bb.ref.descricao : ""), o: bb.nota, _est: bb.preco == null }; }), {});
if (Ka.fab && Ka.fab.ok) {
var Xa = Ka.fab.resumo, Ya = [{ h: "Tipo de peça", k: "t", w: 10 }, { h: "Descrição", k: "d", w: 74, al: "left" }, { h: "Quantidade", k: "q", w: 14, fmt: k }];
var Za = w(_.ws, Wa.proxima + 1, 3, "Peças por tipo (mesma legenda e numeração das pranchas)");
u(_.ws, Za, Ya, q(Ka.fab.legenda).map(function (bb) { return { t: bb.curto, d: bb.nome, q: bb.id === "comum" ? Xa.comuns : bb.id === "recortada" ? Xa.recortadas : bb.id === "E" ? Xa.totalE : (Xa.F[bb.id] || 0) }; }), {});
}
var _a = [{ h: "Condição comercial", k: "c", w: 40, al: "left" }, { h: "Definição", k: "v", w: 90, al: "left", wrap: true }];
_ = v(T, "Condições", _a, "Condições comerciais — " + R, "O que não foi informado fica \"a definir\"; nada é preenchido por conta própria");
u(_.ws, _.r, _a, Ka.condicoes.map(function (bb) { return { c: bb[0], v: bb[1] == null ? "a definir" : String(bb[1]).replace(/\u00a0/g, " "), _est: bb[1] == null }; }), {});
}
}
var $a = [];
q(K.pendencias).forEach(function (bb) { $a.push({ tipo: bb.tipo === "sem-preco" ? "Sem preço" : bb.tipo === "coeficiente" ? "Coeficiente pendente" : bb.tipo === "aco" ? "Aço" : bb.tipo === "codigo" ? "Código SINAPI" : "Outra", texto: bb.texto, quem: "Rogério / fabricante" }); });
q(K.notas).forEach(function (bb) { $a.push({ tipo: "Nota", texto: bb.texto, quem: "Informativo" }); });
q(H && H.pendencias).forEach(function (bb) { $a.push({ tipo: "Cálculo", texto: bb.texto, quem: "Fabricante" }); });
q(L.avisos).forEach(function (bb) { $a.push({ tipo: "Prazo", texto: bb, quem: "Usuário" }); });
[["Equipe do fabricante", "O fabricante informa 45 m²/dia por equipe, sem dizer o tamanho da equipe (1 pedreiro + 2 ajudantes é premissa RA).", "Fabricante"],
["Argamassa de assentamento", "Traço/produto e consumo por m² não publicados; o volume vem do motor (junta × espessura) e é parâmetro RA (editável).", "Fabricante"],
["Esperas do prazo", "Cura do concreto e cura da laje são parâmetros (premissa RA); fundação, laje e acabamento ficam 'a definir'.", "Rogério / obra"]
].forEach(function (bb) { $a.push({ tipo: bb[0], texto: bb[1], quem: bb[2] }); });
var ab = [{ h: "Tipo", k: "tipo", w: 26, al: "left" }, { h: "Pendência", k: "texto", w: 120, al: "left", wrap: true }, { h: "Quem preenche", k: "quem", w: 22, al: "left" }];
_ = v(T, "Pendências", ab, "Pendências e notas — " + R, $a.length + " item(ns) · nada aqui foi inventado: o que falta está listado");
u(_.ws, _.r, ab, $a, { filtro: true });
return T;
}
function D(E, F) {
F = F || {};
var G = a.ExcelOrc || a.Excel;
if (!G || !G.ensureExcelJS) { if (F.erro) F.erro("Excel indisponível"); return; }
G.ensureExcelJS(function () {
try {
Promise.resolve(C(a.ExcelJS, E)).then(function (H) {
return H.xlsx.writeBuffer();
}).then(function (H) {
var I = new Blob([H], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
var J = URL.createObjectURL(I), K = document.createElement("a");
K.href = J; K.download = (F.nome || "Blocok-executivo") + ".xlsx"; K.click();
setTimeout(function () { URL.revokeObjectURL(J); }, 4000);
if (F.ok) F.ok();
}).catch(function (H) { if (F.erro) F.erro(H); });
} catch (H) { if (F.erro) F.erro(H); }
});
}
a.BlocokExecXLS = { construir: C, gerar: D };
if (typeof module !== "undefined" && module.exports) module.exports = a.BlocokExecXLS;
})(typeof self !== "undefined" ? self : this);
