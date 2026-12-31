/*RA:57b75c7c3789771f8ff111f1d3a880b1:8bc27226b74d76d3b28586b72f7e9a77*/
(function (a) {
"use strict";
function b(H, I) {
if (a[H]) return a[H];
if (typeof require === "function") { try { return require(I); } catch (J) {} }
return null;
}
function c() { return b("BimMetalRelacaoFab", "./metalrelacaofab.js"); }
function d() { return b("PerfisAco", "./perfisaco.js"); }
function e(H, I) { if (H == null || H === "") return I; var J = Number(String(H).replace(/\./g, function (K, L, M) { return /,/.test(M) ? "" : K; }).replace(",", ".")); return isFinite(J) ? J : I; }
function f(H) { return Array.isArray(H) ? H : []; }
function g(H) { return H == null ? "" : String(H); }
function h(H) { return Math.round((e(H, 0) + 1e-9) * 100) / 100; }
function i(H) { return Math.round(e(H, 0) * 1000) / 1000; }
function j(H) { return Math.round(H * 1e6) / 1e6; }
function k(H) { return Math.ceil(j(H) - 1e-9); }
function l(H, I) { I = I == null ? 2 : I; var J = (Math.round(e(H, 0) * Math.pow(10, I)) / Math.pow(10, I)).toFixed(I), K = J.charAt(0) === "-"; if (K) J = J.slice(1); var L = J.split("."); return (K ? "-" : "") + L[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (L[1] ? "," + L[1] : ""); }
function m(H) { return "R$ " + l(H, 2); }
function n(H) { return g(H).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var o = "pendente — cotar";
var p = "pendente — informar produtividade";
var q = "metal_fab_param";
var r = [
["perfil", "Perfil laminado / soldado (I, H, U, L, T)"], ["dobrado", "Dobrado (Ue, U, Z, cartola, chapa dobrada)"],
["tubo", "Tubo (retangular, quadrado, circular)"], ["chapa", "Chapa"], ["barra", "Barra (redonda, chata) e peça mecânica"]
];
var s = [
{ id: "corte", nome: "Corte", drivers: [["ton", "h por tonelada"], ["peca", "h por peça"]] },
{ id: "furacao", nome: "Furação", drivers: [["furo", "h por furo"], ["ton", "h por tonelada"]] },
{ id: "montagem", nome: "Montagem e solda", drivers: [["conjunto", "h por conjunto soldado"], ["metroSolda", "h por metro de solda (estimado)"], ["ton", "h por tonelada"]] },
{ id: "pintura", nome: "Pintura", drivers: [["m2", "h por m² de pintura"], ["ton", "h por tonelada"]] },
{ id: "expedicao", nome: "Expedição", drivers: [["conjunto", "h por conjunto (unidade de carga)"], ["ton", "h por tonelada"]] },
{ id: "campo", nome: "Montagem em campo", drivers: [["conjunto", "h por conjunto"], ["ton", "h por tonelada"]] }
];
var t = { ton: "t", peca: "peça", furo: "furo", conjunto: "conjunto", metroSolda: "m", m2: "m²" };
function u(H) { for (var I = 0; I < s.length; I++) if (s[I].id === H) return s[I]; return null; }
function v() {
var H = { aco: {}, hora: {}, prod: {}, consum: {}, perdaPct: null, bdiPct: null };
r.forEach(function (J) { H.aco[J[0]] = null; });
s.forEach(function (J) { H.hora[J.id] = null; H.prod[J.id] = {}; J.drivers.forEach(function (K) { H.prod[J.id][K[0]] = null; }); });
var I = c(); if (I && I.INDICE_ROTULOS) Object.keys(I.INDICE_ROTULOS).forEach(function (J) { H.consum[J] = null; });
return H;
}
function w(H) { var I = e(H, null); return I != null && I >= 0 ? I : null; }
function x(H) {
H = H || {}; var I = v();
Object.keys(I.aco).forEach(function (J) { I.aco[J] = w(H.aco && H.aco[J]); });
s.forEach(function (J) {
I.hora[J.id] = w(H.hora && H.hora[J.id]);
J.drivers.forEach(function (K) { I.prod[J.id][K[0]] = w(H.prod && H.prod[J.id] && H.prod[J.id][K[0]]); });
});
Object.keys(I.consum).forEach(function (J) { I.consum[J] = w(H.consum && H.consum[J]); });
I.perdaPct = w(H.perdaPct); I.bdiPct = w(H.bdiPct);
return I;
}
function y(H) {
H = x(H); var I = JSON.stringify(H);
return /:\d/.test(I);
}
function z(H) {
var I = H.perfil && H.perfil.cat, J = d(), K = I && J && J.obter ? J.obter(I) : null;
if (K && K.forma === "frio") return true;
return /^(ue|u|z|ze|cr)\s+\d/i.test(g(I)) && /x\s*\d+,\d+\s*$/.test(g(I));
}
function A(H) {
if (H.kind === "chapa") return H.dobras ? "dobrado" : "chapa";
if (H.kind === "mec") return "barra";
var I = H.perfil && H.perfil.forma;
if (I === "tubo-ret" || I === "tubo-circ") return "tubo";
if (I === "ret" || I === "circ") return "barra";
if (z(H)) return "dobrado";
return "perfil";
}
function B(H, I) {
H = H || {}; I = I || {};
var J = {}; f(H.pecas).forEach(function (P) { J[P.marca] = P; });
var K = {}; r.forEach(function (P) { K[P[0]] = { kg: 0, pecas: 0 }; });
var L = { kg: 0, pecas: 0, furos: 0, metroSolda: 0, m2: 0, conjuntos: 0, conjuntosSoldados: 0 }, M = [], N = 0, O = 0;
f(I.grupos).forEach(function (P) {
var Q = P.rep || {}, R = f(P.ids).length, S = J[P.marca], T = S ? e(S.pesoTotal, 0) : 0;
if (!(T > 0)) { O += R; }
var U = A(Q);
K[U].kg += T; K[U].pecas += R; L.kg += T; L.pecas += R;
L.furos += f(Q.furos).length * R;
if (S) L.m2 += e(S.pinturaTotal, 0);
if (Q.soldadaEm) {
var V = Q.solda ? (Q.solda.lados === "um" ? 1 : 2) : 2;
if (!Q.solda) N += R;
L.metroSolda += e(Q.L, 0) / 1000 * V * R;
}
});
f(I.conjuntos).forEach(function (P) {
var Q = f(P.conjuntos).length; L.conjuntos += Q;
if (f(P.partes).length) L.conjuntosSoldados += Q;
});
if (O) M.push(O + " peça(s) sem peso no modelo (perfil sem catálogo?) ficaram com 0 kg — o aço delas não está no orçamento.");
if (N) M.push(N + " peça(s) soldada(s) sem a especificação da solda: contei 2 lados para estimar os metros de solda.");
if (L.metroSolda > 0) M.push("Metros de solda ESTIMADOS (comprimento da peça soldada × lados): o modelo não tem o comprimento real do cordão.");
Object.keys(K).forEach(function (P) { K[P].kg = h(K[P].kg); });
return { fam: K, q: { kg: h(L.kg), ton: i(L.kg / 1000), pecas: L.pecas, furos: L.furos, metroSolda: h(L.metroSolda), m2: i(L.m2), conjuntos: L.conjuntos, conjuntosSoldados: L.conjuntosSoldados }, avisos: M };
}
function C(H, I, J, K) {
K = K || {}; I = I || (H && H.numeracao) || {};
var L = x(J), M = B(H, I), N = M.q, O = M.avisos.slice(), P = [];
var Q = L.perdaPct == null ? 0 : L.perdaPct;
if (L.perdaPct == null) O.push("Perda de material não informada: considerei 0 % (informe a perda da fábrica).");
var R = [], S = 0;
r.forEach(function (fa) {
var ga = fa[0], ha = M.fam[ga].kg, ia = h(ha * (1 + Q / 100)), ja = L.aco[ga], ka = { familia: ga, nome: fa[1], pecas: M.fam[ga].pecas, kg: ha, kgBruto: ia, precoKg: ja, custo: null, status: "" };
if (!(ha > 0)) ka.status = "sem peso no modelo";
else if (ja == null) { ka.status = o; P.push("Aço — " + fa[1] + ": informar o preço do kg (" + l(ha, 0) + " kg no modelo)."); }
else { ka.custo = h(ia * ja); S += ka.custo; ka.status = "ok"; }
R.push(ka);
});
var T = { ton: N.ton, peca: N.pecas, furo: N.furos, conjunto: N.conjuntos, metroSolda: N.metroSolda, m2: N.m2 };
var U = [], V = 0, W = 0;
s.forEach(function (fa) {
var ga = L.prod[fa.id], ha = L.hora[fa.id], ia = [], ja = null;
fa.drivers.forEach(function (la) {
if (ga[la[0]] == null) return;
var ma = la[0] === "conjunto" && fa.id === "montagem" ? N.conjuntosSoldados : T[la[0]];
var na = i(ga[la[0]] * ma);
ia.push({ driver: la[0], rotulo: la[1], qtd: i(ma), unidade: t[la[0]], hPorUn: ga[la[0]], horas: na });
ja = (ja || 0) + na;
});
var ka = { posto: fa.id, nome: fa.nome, hora: ha, drivers: ia, horas: ja == null ? null : i(ja), custo: null, status: "" };
if (ja == null) { ka.status = p; P.push(fa.nome + ": informar a produtividade (h por " + fa.drivers.map(function (la) { return t[la[0]]; }).join(" ou ") + ")."); }
else W += ja;
if (ha == null) { ka.status = ka.status ? ka.status + "; pendente — cotar a hora" : "pendente — cotar a hora"; P.push(fa.nome + ": informar o custo da hora (R$/h)."); }
if (ja != null && ha != null) { ka.custo = h(ja * ha); V += ka.custo; ka.status = "ok"; }
U.push(ka);
});
var X = [], Y = 0, Z = c();
if (Z && Z.cfg && Z.INDICE_ROTULOS) {
var _ = Z.cfg(K.relacao || {}), $ = {}; (Z.catalogoPendente ? Z.catalogoPendente() : []).forEach(function (fa) { $[fa.chave] = fa; });
Object.keys(Z.INDICE_ROTULOS).forEach(function (fa) {
var ga = k(_.indice[fa] * N.ton), ha = L.consum[fa], ia = $[fa] || {}, ja = { chave: fa, descricao: ia.descricao || Z.INDICE_ROTULOS[fa][0], unidade: ia.unidade || "", indice: _.indice[fa], qtd: ga, preco: ha, custo: null, status: "" };
if (!(ga > 0)) ja.status = "sem aço no modelo";
else if (ha == null) { ja.status = o; P.push("Consumível — " + ja.descricao + ": informar o preço por " + ja.unidade + " (" + ga + " " + ja.unidade + ")."); }
else { ja.custo = h(ga * ha); Y += ja.custo; ja.status = "ok"; }
X.push(ja);
});
} else O.push("Os índices de consumíveis (js/metalrelacaofab.js) não carregaram: consumíveis fora do orçamento.");
var aa = h(S + V + Y), ba = P.length > 0;
var ca = L.bdiPct == null ? null : h(aa * (1 + L.bdiPct / 100));
if (L.bdiPct == null) P.push("BDI/margem: informar o percentual para obter o preço de venda.");
var da = e(K.areaM2, 0);
var ea = { custoMaterial: h(S), custoMaoDeObra: h(V), custoConsumiveis: h(Y), custo: aa, bdiPct: L.bdiPct, precoVenda: ca, horasTotal: i(W),
kg: N.kg, ton: N.ton, areaM2: da > 0 ? da : null, parcial: ba || L.bdiPct == null,
custoPorKg: N.kg > 0 && aa > 0 ? h(aa / N.kg) : null,
vendaPorKg: ca != null && N.kg > 0 ? h(ca / N.kg) : null,
custoPorM2: da > 0 && aa > 0 ? h(aa / da) : null,
vendaPorM2: ca != null && da > 0 ? h(ca / da) : null };
if (!(da > 0)) O.push("Área construída não informada: o R$/m² fica pendente (informe a área em m²).");
if (!(N.kg > 0)) O.push("Não há aço no modelo para orçar.");
if (ea.parcial && aa > 0) O.push("Total PARCIAL: os itens pendentes ficaram fora da soma.");
return { material: R, postos: U, consumiveis: X, quantidades: N, resumo: ea, pendencias: P, avisos: O, parametros: L };
}
function D(H, I) {
I = I || {}; var J = H.resumo, K = '<div data-mof="orcamento">';
if (I.obra) K += '<p style="margin:0 0 6px"><b>' + n(I.obra) + "</b></p>";
function L(M) { return M == null ? "—" : m(M); }
K += '<table class="tbl tbl-compacta" data-mof="resumo"><tbody>' +
"<tr><td>Aço do modelo</td><td class=\"num\">" + l(J.kg, 0) + " kg (" + l(J.ton, 3) + " t)</td></tr>" +
"<tr><td>Material (com perda)</td><td class=\"num\">" + m(J.custoMaterial) + "</td></tr>" +
"<tr><td>Mão de obra (" + l(J.horasTotal, 1) + " h)</td><td class=\"num\">" + m(J.custoMaoDeObra) + "</td></tr>" +
"<tr><td>Consumíveis</td><td class=\"num\">" + m(J.custoConsumiveis) + "</td></tr>" +
"<tr style=\"font-weight:600\"><td>Custo" + (J.parcial ? " (parcial)" : "") + "</td><td class=\"num\">" + m(J.custo) + "</td></tr>" +
"<tr><td>BDI / margem</td><td class=\"num\">" + (J.bdiPct == null ? "pendente — informar" : l(J.bdiPct, 2) + " %") + "</td></tr>" +
"<tr style=\"font-weight:600\"><td>Preço de venda" + (J.parcial && J.precoVenda != null ? " (parcial)" : "") + "</td><td class=\"num\">" + L(J.precoVenda) + "</td></tr>" +
"<tr><td>R$/kg (custo · venda)</td><td class=\"num\">" + L(J.custoPorKg) + " · " + L(J.vendaPorKg) + "</td></tr>" +
"<tr><td>R$/m² (custo · venda)</td><td class=\"num\">" + (J.areaM2 ? L(J.custoPorM2) + " · " + L(J.vendaPorM2) : "pendente — informar a área") + "</td></tr></tbody></table>";
K += '<h4 style="margin:10px 0 4px;font-size:13px">Material por família</h4><table class="tbl tbl-compacta" data-mof="material"><thead><tr><th>Família</th><th class="num">Peso (kg)</th><th class="num">Com perda (kg)</th><th class="num">R$/kg</th><th class="num">Custo</th><th>Situação</th></tr></thead><tbody>' +
H.material.map(function (M) { return "<tr><td>" + n(M.nome) + '</td><td class="num">' + l(M.kg, 2) + '</td><td class="num">' + l(M.kgBruto, 2) + '</td><td class="num">' + (M.precoKg == null ? "" : l(M.precoKg, 2)) + '</td><td class="num">' + (M.custo == null ? "" : m(M.custo)) + "</td><td>" + n(M.status) + "</td></tr>"; }).join("") + "</tbody></table>";
K += '<h4 style="margin:10px 0 4px;font-size:13px">Horas por posto</h4><table class="tbl tbl-compacta" data-mof="postos"><thead><tr><th>Posto</th><th>Base de cálculo</th><th class="num">Horas</th><th class="num">R$/h</th><th class="num">Custo</th><th>Situação</th></tr></thead><tbody>' +
H.postos.map(function (M) { return "<tr><td>" + n(M.nome) + "</td><td>" + n(M.drivers.map(function (N) { return l(N.qtd, N.unidade === "t" || N.unidade === "m" || N.unidade === "m²" ? 2 : 0) + " " + N.unidade + " × " + l(N.hPorUn, 3) + " h"; }).join(" + ")) + '</td><td class="num">' + (M.horas == null ? "" : l(M.horas, 2)) + '</td><td class="num">' + (M.hora == null ? "" : l(M.hora, 2)) + '</td><td class="num">' + (M.custo == null ? "" : m(M.custo)) + "</td><td>" + n(M.status) + "</td></tr>"; }).join("") + "</tbody></table>";
K += '<h4 style="margin:10px 0 4px;font-size:13px">Consumíveis (índice por tonelada × aço)</h4><table class="tbl tbl-compacta" data-mof="consumiveis"><thead><tr><th>Consumível</th><th class="num">Qtd</th><th>Unid.</th><th class="num">Preço unit.</th><th class="num">Custo</th><th>Situação</th></tr></thead><tbody>' +
H.consumiveis.map(function (M) { return "<tr><td>" + n(M.descricao) + '</td><td class="num">' + l(M.qtd, 0) + "</td><td>" + n(M.unidade) + '</td><td class="num">' + (M.preco == null ? "" : l(M.preco, 2)) + '</td><td class="num">' + (M.custo == null ? "" : m(M.custo)) + "</td><td>" + n(M.status) + "</td></tr>"; }).join("") + "</tbody></table>";
if (H.pendencias.length) K += '<h4 style="margin:10px 0 4px;font-size:13px">Pendências (' + H.pendencias.length + ")</h4><ul data-mof=\"pendencias\" style=\"font-size:12px;margin:0 0 6px 18px\">" + H.pendencias.map(function (M) { return "<li>" + n(M) + "</li>"; }).join("") + "</ul>";
H.avisos.forEach(function (M) { K += '<p style="font-size:12px;margin:4px 0;color:#a86a10">' + n(M) + "</p>"; });
K += '<p style="font-size:11px;margin:8px 0 0" class="muted">Preços, horas, produtividades e BDI são os da tabela de parâmetros da fábrica (nenhum valor é inventado). Fora deste orçamento: parafusos e chumbadores, tinta, galvanização, içamento e frete — ver o Orçamento da estrutura. Modelagem e fabricação; não é cálculo estrutural.</p>';
return K + "</div>";
}
function E(H, I) {
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Orçamento de fábrica — por kg e hora</title><style>body{font:13px/1.4 Arial,sans-serif;margin:24px;color:#1d2733}table{border-collapse:collapse;width:100%;margin:6px 0}th,td{border:1px solid #9aa7b4;padding:3px 8px;text-align:left}th{background:#dde5ee}.num{text-align:right}</style></head><body><h2>Orçamento de fábrica — por kg e hora</h2>' + D(H, I) + "</body></html>";
}
function F(H, I, J) {
J = J || {}; var K = H.resumo, L = H.parametros;
var M = new I.Workbook(); M.creator = "OrçaPRO"; M.created = J.data ? new Date(J.data) : new Date(0);
var N = "FFDDE5EE", O = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } };
function P(V, W, X) {
var Y = M.addWorksheet(V);
Y.columns = W.map(function (_) { return { header: _[1], key: _[0], width: _[2] || 14 }; });
X.forEach(function (_) { Y.addRow(_); });
var Z = Y.getRow(1); Z.font = { bold: true }; Z.eachCell(function (_) { _.fill = { type: "pattern", pattern: "solid", fgColor: { argb: N } }; _.border = O; });
W.forEach(function (_, $) { if (_[3]) Y.getColumn($ + 1).numFmt = _[3]; });
Y.views = [{ state: "frozen", ySplit: 1 }];
return Y;
}
var Q = M.addWorksheet("Resumo");
Q.columns = [{ width: 44 }, { width: 22 }, { width: 30 }];
Q.getCell("A1").value = "ORÇAMENTO DE FÁBRICA — POR KG E HORA"; Q.getCell("A1").font = { bold: true, size: 14 };
Q.getCell("A2").value = J.obra || "";
var R = [["Aço do modelo (kg)", K.kg, "#,##0.00"], ["Aço do modelo (t)", K.ton, "#,##0.000"], ["Material com perda (R$)", K.custoMaterial, "#,##0.00"],
["Mão de obra (R$)", K.custoMaoDeObra, "#,##0.00"], ["Horas totais", K.horasTotal, "#,##0.00"], ["Consumíveis (R$)", K.custoConsumiveis, "#,##0.00"],
["CUSTO" + (K.parcial ? " (PARCIAL — há pendências)" : "") + " (R$)", K.custo, "#,##0.00"], ["BDI / margem (%)", K.bdiPct, "0.00"], ["PREÇO DE VENDA (R$)", K.precoVenda, "#,##0.00"],
["Custo por kg (R$/kg)", K.custoPorKg, "#,##0.00"], ["Venda por kg (R$/kg)", K.vendaPorKg, "#,##0.00"], ["Área construída (m²)", K.areaM2, "#,##0.00"],
["Custo por m² (R$/m²)", K.custoPorM2, "#,##0.00"], ["Venda por m² (R$/m²)", K.vendaPorM2, "#,##0.00"]];
R.forEach(function (V, W) { var X = 4 + W, Y = Q.getCell("B" + X); Q.getCell("A" + X).value = V[0]; Q.getCell("A" + X).border = O; Y.border = O; if (V[1] == null) { Y.value = o.replace("cotar", "informar"); Y.font = { italic: true }; } else { Y.value = V[1]; Y.numFmt = V[2]; } if (/^(CUSTO|PREÇO)/.test(V[0])) { Q.getCell("A" + X).font = { bold: true }; Y.font = { bold: true }; } });
P("Material", [["nome", "Família", 42], ["pecas", "Peças", 8, "0"], ["kg", "Peso (kg)", 14, "#,##0.00"], ["kgBruto", "Com perda (kg)", 16, "#,##0.00"], ["precoKg", "R$/kg", 12, "#,##0.00"], ["custo", "Custo (R$)", 16, "#,##0.00"], ["status", "Situação", 22]],
H.material.map(function (V) { return { nome: V.nome, pecas: V.pecas, kg: V.kg, kgBruto: V.kgBruto, precoKg: V.precoKg == null ? "" : V.precoKg, custo: V.custo == null ? "" : V.custo, status: V.status }; }));
var S = []; H.postos.forEach(function (V) {
if (!V.drivers.length) S.push({ posto: V.nome, base: "", qtd: "", hun: "", horas: "", hora: V.hora == null ? "" : V.hora, custo: "", status: V.status });
V.drivers.forEach(function (W, X) { S.push({ posto: V.nome, base: W.rotulo, qtd: W.qtd, hun: W.hPorUn, horas: W.horas, hora: X === 0 ? (V.hora == null ? "" : V.hora) : "", custo: X === 0 ? (V.custo == null ? "" : V.custo) : "", status: X === 0 ? V.status : "" }); });
});
P("Mão de obra", [["posto", "Posto", 22], ["base", "Base de cálculo", 36], ["qtd", "Quantidade", 14, "#,##0.00"], ["hun", "h por unidade", 14, "0.000"], ["horas", "Horas", 12, "#,##0.00"], ["hora", "R$/h", 12, "#,##0.00"], ["custo", "Custo (R$)", 16, "#,##0.00"], ["status", "Situação", 34]], S);
P("Consumíveis", [["descricao", "Consumível", 34], ["unidade", "Unid.", 8], ["indice", "Índice por tonelada", 18, "0.000"], ["qtd", "Quantidade", 12, "0"], ["preco", "Preço unit. (R$)", 16, "#,##0.00"], ["custo", "Custo (R$)", 16, "#,##0.00"], ["status", "Situação", 22]],
H.consumiveis.map(function (V) { return { descricao: V.descricao, unidade: V.unidade, indice: V.indice, qtd: V.qtd, preco: V.preco == null ? "" : V.preco, custo: V.custo == null ? "" : V.custo, status: V.status }; }));
P("Pendências", [["t", "O que falta informar / cotar", 100]], H.pendencias.map(function (V) { return { t: V }; }));
var T = []; r.forEach(function (V) { T.push({ g: "Aço (R$/kg)", i: V[1], v: L.aco[V[0]] == null ? "" : L.aco[V[0]] }); });
s.forEach(function (V) { T.push({ g: "Hora (R$/h)", i: V.nome, v: L.hora[V.id] == null ? "" : L.hora[V.id] }); V.drivers.forEach(function (W) { T.push({ g: "Produtividade", i: V.nome + " — " + W[1], v: L.prod[V.id][W[0]] == null ? "" : L.prod[V.id][W[0]] }); }); });
H.consumiveis.forEach(function (V) { T.push({ g: "Consumível (R$/unid.)", i: V.descricao, v: V.preco == null ? "" : V.preco }); });
T.push({ g: "Perda", i: "Perda de material (%)", v: L.perdaPct == null ? "" : L.perdaPct }); T.push({ g: "BDI", i: "BDI / margem (%)", v: L.bdiPct == null ? "" : L.bdiPct });
P("Parâmetros", [["g", "Grupo", 24], ["i", "Item", 60], ["v", "Valor", 14, "#,##0.00##"]], T);
var U = M.addWorksheet("Leia-me");
["NativBIM — Metálica: orçamento de fábrica por kg e hora.",
"Aço por kg (por família de perfil) × peso do modelo, com a perda da fábrica; mão de obra por posto = horas (produtividade × quantidade do modelo) × custo da hora; consumíveis = índice por tonelada (js/metalrelacaofab.js) × aço × preço unitário; BDI/margem sobre o custo.",
"Todos os preços, horas, produtividades e o BDI vêm da tabela de parâmetros da fábrica. Nenhum valor foi inventado: o que está em branco sai 'pendente' e fica fora da soma (total PARCIAL).",
"Metros de solda são ESTIMADOS (comprimento da peça soldada × lados). Fora deste orçamento: parafusos e chumbadores, tinta, galvanização, içamento e frete (ver o Orçamento da estrutura).",
"Modelagem e fabricação — não é cálculo estrutural."].concat(H.avisos).forEach(function (V) { U.addRow([V]); });
U.getColumn(1).width = 150;
return M;
}
var G = {
ENTIDADE: q, STATUS_COTAR: o, STATUS_PROD: p, FAMILIAS: r, POSTOS: s, UNID_DRIVER: t,
vazio: v, normalizar: x, algumPreenchido: y, familiaDe: A, levantar: B, calcular: C,
html: D, htmlDocumento: E, xlsx: F, br: l, postoDe: u
};
a.BimMetalOrcFab = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
