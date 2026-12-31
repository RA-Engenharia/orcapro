/*RA:63e95e8d4a6c8954c2bb9cf5d0144bba:09ed5b5282f5f5a638d497edc9e22bb0*/
(function (a) {
"use strict";
function b(D, E) { if (a[D]) return a[D]; if (typeof require === "function") { try { return require(E); } catch (F) {} } return null; }
function c() { return b("BimMetalFab", "./metalfab.js"); }
function d() { return b("BimMetalFixacao", "./metalfixacao.js"); }
function e() { return b("BimMetal", "./metalpeca.js"); }
function f(D) { return Array.isArray(D) ? D : []; }
function g(D, E) { if (D == null || D === "") return E; var F = Number(D); return isFinite(F) ? F : E; }
function h(D) { return D == null ? "" : String(D); }
function i(D) { return Math.round(D * 100) / 100; }
function j(D) { return Math.round(D * 1000) / 1000; }
function k(D, E) { E = E == null ? 2 : E; var F = (Math.round(g(D, 0) * Math.pow(10, E)) / Math.pow(10, E)).toFixed(E), G = F.split("."); return G[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (G[1] ? "," + G[1] : ""); }
function l(D) { return h(D).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var m = [
{ n: 1, nome: "Chumbadores" }, { n: 2, nome: "Pilares e colunas" }, { n: 3, nome: "Contraventos verticais e escoras" }, { n: 4, nome: "Tesouras" },
{ n: 5, nome: "Contraventos da cobertura" }, { n: 6, nome: "Terças" }, { n: 7, nome: "Mãos-francesas" }, { n: 8, nome: "Correntes" }, { n: 9, nome: "Telhas e arremates" }
];
var n = "sequência de montagem: prática de montagem de galpão (chumbadores → pilares → contraventos verticais → tesouras → contraventos de cobertura → terças → correntes → telhas), editável";
var o = "Reserva de obra";
function p(D) { for (var E = 0; E < m.length; E++) if (m[E].n === D) return m[E].nome; return "Outros"; }
function q(D, E) {
var F = h(E).toLowerCase();
if (D === "pilar" || D === "tapamento" || D === "coluna") return 2;
if (D === "escora") return 3;
if (D === "contravento") return /cobertura|telhado|treli/.test(F) ? 5 : 3;
if (D === "tesoura" || D === "viga") return 4;
if (D === "terca") return 6;
if (D === "maoFrancesa") return 7;
if (D === "corrente") return 8;
return 9;
}
var r = { placaBase: "Placa de base", placaBaseColuna: "Placa de base da coluna", clipTerca: "Clip de terça", noTrelica: "Nó de treliça (chapa de nó)", maoFrancesa: "Mão-francesa", porcaBarra: "Ponta da barra redonda (contravento)", barraRedonda: "Contravento em barra redonda" };
function s(D) { var E = h(D).replace(/^lig:/, ""); return r[E] || E || "Avulsa"; }
function t(D) {
var E = D.metal, F = D.elemMetal || {}, G = h(F.slot);
if (E.chumbador) return 1;
if (/clipTerca/.test(G)) return 6;
if (/maoFrancesa/.test(G)) return 7;
if (/noTrelica/.test(G)) return 4;
if (/porcaBarra/.test(G)) return q("contravento", F.rot === "Contravento" ? "" : F.rot);
return q(F.cat, F.rot);
}
function u(D, E, F) {
var G = []; F.forEach(function (I, J) { if (I >= D - 0.35 && I <= E + 0.35) G.push(J + 1); });
if (G.length === 1) return "eixo " + G[0];
if (G.length > 1) return "eixos " + G[0] + "–" + G[G.length - 1];
var H = 0; F.forEach(function (I, J) { if (I < D) H = J + 1; }); return H && H < F.length ? "entre eixos " + H + "–" + (H + 1) : "fora dos eixos";
}
function v(D, E, F, G) {
if (!(G > 0)) return "";
var H = F + G / 2;
if (D < H - 0.3 && E > H + 0.3) return "filas A–B";
return (D + E) / 2 < H ? "fila A" : "fila B";
}
function w(D) {
var E = D.metal;
return { tipo: E.papel, diametro: E.id, comprimento: E.Lmm, classe: E.classe, quantidade: E.soPorca ? 0 : 1, porcas: E.soPorca ? g(E.soPorca, 1) : 1 + g(E.porcaNivel, 0), arruelas: g(E.arrCabeca, 0) + g(E.arrPorca, 0) };
}
function x(D, E) {
E = E || {};
var F = [], G = c(), H = d();
if (!G || !H) return { ok: false, motivo: "Os motores da fabricação (js/metalfab.js, js/metalfixacao.js) não carregaram." };
var I = f(D && D.caixas).filter(function (na) { return na && !na.andaime; });
var J = Math.max(0, g(E.reserva, 0.05));
var K = f(E.posicoes), L = g(E.x0, NaN), M = g(E.vao, NaN), N = g(E.z0, 0);
if (!K.length) I.forEach(function (na) { var oa = na.porticoInfo && na.porticoInfo.par; if (!K.length && oa) { K = f(oa.posicoes); L = g(oa.x0, 0); N = g(oa.z0, 0); M = g(oa.vao, NaN); } });
K = K.map(function (na) { return g(na, 0) + N; });
if (!K.length) { var O = {}; I.forEach(function (na) { if (na.elemMetal && /^k(\d+):/.test(h(na.elemMetal.el))) { var oa = +/^k(\d+):/.exec(na.elemMetal.el)[1]; O[oa] = O[oa] == null ? na.cz : O[oa]; } }); Object.keys(O).sort(function (na, oa) { return na - oa; }).forEach(function (na) { K.push(O[na]); }); }
if (!isFinite(L) || !isFinite(M)) { var P = []; I.forEach(function (na) { if (na.elemMetal && na.elemMetal.cat === "pilar") P.push(na.cx); }); if (P.length) { L = Math.min.apply(null, P); M = Math.max.apply(null, P) - L; } }
var Q = {}, R = [];
I.forEach(function (na) {
if (na.tipo !== "metal" || !na.metal || na.metal.kind === "parafuso") return;
var oa = na.elemMetal; if (!oa || !oa.tipo) return;
if (!Q[oa.tipo]) { Q[oa.tipo] = { marca: oa.tipo, cat: oa.cat, rot: oa.rot, els: {}, ordem: [], massa: 0 }; R.push(oa.tipo); }
var pa = Q[oa.tipo]; if (!pa.els[oa.el]) { pa.els[oa.el] = { pecas: [], x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }; pa.ordem.push(oa.el); }
var qa = pa.els[oa.el]; qa.pecas.push(na); pa.massa += g(na.massa, 0);
var ra = g(na.comprimento, 0) / 2, sa = g(na.espessura, 0) / 2;
if (na.cx - ra < qa.x0) qa.x0 = na.cx - ra; if (na.cx + ra > qa.x1) qa.x1 = na.cx + ra; if (na.cz - sa < qa.z0) qa.z0 = na.cz - sa; if (na.cz + sa > qa.z1) qa.z1 = na.cz + sa;
if (!pa.papel && !oa.anexo) pa.papel = na.metal.papel;
});
var S = e();
var T = R.map(function (na) {
var oa = Q[na], pa = oa.els[oa.ordem[0]], qa = {}, ra = [];
pa.pecas.forEach(function (va) {
var wa = va.metal, xa = wa.kind === "perfil" ? h(wa.perfil && (wa.perfil.cat || wa.perfil.forma)) : wa.kind === "chapa" ? "Chapa " + k(g(wa.t, 0) * 1000, 2) + " mm" : h(wa.papel);
var ya = wa.kind === "perfil" ? g(wa.L, 0) : wa.kind === "chapa" && wa.dim ? Math.max(g(wa.dim.L, 0), g(wa.dim.B, 0)) : 0;
var za = wa.papel + "|" + xa + "|" + Math.round(ya * 1000);
if (!qa[za]) { qa[za] = { papel: wa.papel, perfil: xa, comprimento: j(ya), qtd: 0, massaUn: i(g(va.massa, 0)) }; ra.push(za); }
qa[za].qtd++;
});
var sa = {}, ta = [];
oa.ordem.forEach(function (va) { var wa = oa.els[va], xa = u(wa.z0, wa.z1, K) + (v(wa.x0, wa.x1, L, M) ? ", " + v(wa.x0, wa.x1, L, M) : ""); if (!sa[xa]) { sa[xa] = 0; ta.push(xa); } sa[xa]++; });
var ua = q(oa.cat, oa.papel);
return { marca: oa.marca, descricao: oa.rot || oa.papel || oa.cat, cat: oa.cat, quantidade: oa.ordem.length, pecas: ra.map(function (va) { return qa[va]; }), massaUn: i(oa.massa / oa.ordem.length), massaTotal: i(oa.massa),
fase: ua, faseNome: p(ua), local: ta.slice(0, 6).map(function (va) { return sa[va] > 1 ? va + " (" + sa[va] + ")" : va; }).join("; ") + (ta.length > 6 ? "; …" : "") };
});
var U = {}, V = [];
I.forEach(function (na) { if (!na.metal || na.metal.kind !== "parafuso" || !na.metal.chumbador) return; var oa = na.metal.id + "|" + na.metal.Lmm; if (!U[oa]) { U[oa] = { id: na.metal.id, L: na.metal.Lmm, n: 0, massa: 0, locs: {} }; V.push(oa); } U[oa].n++; U[oa].massa += g(na.massa, 0); U[oa].locs[u(na.cz, na.cz, K) + ", " + v(na.cx, na.cx, L, M)] = 1; });
V.forEach(function (na, oa) { var pa = U[na]; T.push({ marca: "CH-" + (oa + 1), descricao: "Chumbador " + pa.id + " × " + k(pa.L, 1) + " mm (2 porcas + arruela)", cat: "chumbador", quantidade: pa.n, pecas: [{ papel: "Chumbador", perfil: pa.id, comprimento: j(pa.L / 1000), qtd: 1, massaUn: i(pa.massa / pa.n) }], massaUn: i(pa.massa / pa.n), massaTotal: i(pa.massa), fase: 1, faseNome: p(1), local: Object.keys(pa.locs).slice(0, 6).join("; ") + (Object.keys(pa.locs).length > 6 ? "; …" : "") }); });
var W = {}, X = [];
I.forEach(function (na) { if (na.tipo !== "vedacao" || !na.vedacao) return; var oa = h(na.vedacao.papel); if (!W[oa]) { W[oa] = { n: 0, massa: 0, area: 0, nome: na.vedacao.telha && na.vedacao.telha.nome || "" }; X.push(oa); } W[oa].n++; W[oa].massa += g(na.massa, 0); W[oa].area += g(na.vedacao.area, 0); });
X.forEach(function (na, oa) { var pa = W[na]; T.push({ marca: "TL-" + (oa + 1), descricao: na + (pa.nome ? " — " + pa.nome : "") + (pa.area ? " (" + k(pa.area, 1) + " m²)" : ""), cat: "vedacao", quantidade: pa.n, pecas: [], massaUn: i(pa.massa / pa.n), massaTotal: i(pa.massa), fase: 9, faseNome: p(9), local: "cobertura e fechamento" }); });
var Y = function (na) { var oa = /^(.*?)(\d+)$/.exec(na); return oa ? [oa[1], +oa[2]] : [na, 0]; };
T.sort(function (na, oa) { var pa = Y(na.marca), qa = Y(oa.marca); return na.fase - oa.fase || (pa[0] < qa[0] ? -1 : pa[0] > qa[0] ? 1 : pa[1] - qa[1]); });
var Z = G.numerar({ caixas: I }), _ = G.listas({ caixas: I }, Z), $ = {}, aa = [];
function ba(na, oa, pa, qa) {
var ra = na.chave; if (!$[ra]) { $[ra] = { chave: ra, tipo: na.tipo, descricao: na.descricao, qtd: 0, massaUn: na.massa_kg, massaTotal: 0, estado: na.estado, obs: na.obs || "", porFase: {}, porLigacao: {} }; aa.push(ra); }
if (pa == null) { $[ra].qtd += oa; if (na.massa_kg != null) $[ra].massaTotal += na.massa_kg * oa; }
else { $[ra].porFase[pa] = ($[ra].porFase[pa] || 0) + oa; $[ra].porLigacao[qa] = ($[ra].porLigacao[qa] || 0) + oa; }
}
f(_.parafusos).forEach(function (na) {
if (/^Porca e arruela do tirante/.test(h(na.tipo))) { if (na.porcas > 0) ba({ chave: "tirante|" + na.diametro, tipo: "porca", descricao: "PORCA SEXTAVADA " + h(na.diametro), massa_kg: null, estado: "ok" }, na.porcas); return; }
H.itensDoGrupo(na).forEach(function (oa) { if (oa.tipo !== "chumbador-acessorio" && oa.qtd != null) ba(oa, oa.qtd); });
});
I.forEach(function (na) {
if (!na.metal || na.metal.kind !== "parafuso") return;
var oa = p(t(na)), pa = s(na.elemMetal && na.elemMetal.slot);
H.itensDoGrupo(w(na)).forEach(function (qa) { if (qa.tipo !== "chumbador-acessorio" && qa.qtd != null && $[qa.chave]) ba(qa, qa.qtd, oa, pa); });
});
var ca = { parafuso: 1, chumbador: 2, porca: 3, arruela: 4 };
var da = aa.map(function (na) { var oa = $[na]; oa.massaTotal = j(oa.massaTotal); return oa; }).sort(function (na, oa) { return (ca[na.tipo] || 9) - (ca[oa.tipo] || 9) || (na.descricao < oa.descricao ? -1 : 1); });
var ea = o + " (" + k(J * 100, 0) + " % sobre o modelo, arredondado para cima — prática de montagem, editável; NÃO entra na Relação fábrica)";
var fa = J > 0 ? da.filter(function (na) { return na.qtd > 0; }).map(function (na) { return { chave: na.chave, tipo: na.tipo, descricao: na.descricao, qtd: Math.max(1, Math.ceil(na.qtd * J - 1e-9)), rotulo: ea }; }) : [];
da.forEach(function (na) { if (na.estado && na.estado !== "ok") F.push(na.descricao + ": " + na.estado + (na.obs ? " (" + na.obs + ")" : "")); });
var ga = {}, ha = [], ia = b("BimMetalNorma", "./metalnorma.js");
I.forEach(function (na) {
var oa = na.metal; if (!oa) return;
[oa.solda, oa.soldaMont].forEach(function (pa, qa) {
if (!pa || !ia) return;
var ra = (qa ? "Clip soldado na terça" : h(oa.papel)) + "|" + ia.soldaRotulo(pa);
if (!ga[ra]) { ga[ra] = { ligacao: qa ? "Clip de terça soldado na terça" : h(oa.papel) + (oa.soldadaEm ? " soldada no apoio" : ""), cordao: ia.soldaRotulo(pa), n: 0, comprimento: 0 }; ha.push(ra); }
ga[ra].n++; ga[ra].comprimento += g(pa.comprimento, 0) * (pa.lados === "ambos" ? 2 : 1);
});
});
var ja = ha.map(function (na) { var oa = ga[na]; oa.comprimento = i(oa.comprimento); return oa; });
var ka = m.map(function (na) { var oa = T.filter(function (pa) { return pa.fase === na.n; }); return { n: na.n, nome: na.nome, marcas: oa.map(function (pa) { return pa.marca; }), massa: i(oa.reduce(function (pa, qa) { return pa + qa.massaTotal; }, 0)) }; }).filter(function (na) { return na.marcas.length; });
var la = T.filter(function (na) { return na.cat !== "vedacao"; }).reduce(function (na, oa) { return na + (oa.cat === "chumbador" ? 0 : oa.massaTotal); }, 0);
var ma = da.reduce(function (na, oa) { return na + oa.massaTotal; }, 0);
return { ok: true, marcas: T, fixacao: da, reserva: fa, soldas: ja, fases: ka, rotuloSequencia: n, rotuloReserva: ea,
totais: { marcas: T.length, elementos: T.reduce(function (na, oa) { return na + oa.quantidade; }, 0), acoKg: i(la), fixacaoKg: i(ma), parafusos: da.filter(function (na) { return na.tipo === "parafuso"; }).reduce(function (na, oa) { return na + oa.qtd; }, 0) },
avisos: F.concat(f(_.avisos)) };
}
function y(D, E) {
var F = {}, G = {}, H = [], I = 0;
f(D && D.fixacao).forEach(function (J) { if (J.qtd > 0) F[J.descricao] = (F[J.descricao] || 0) + J.qtd; });
f(E && E.parte2).forEach(function (J) { if (/^(parafuso|chumbador|porca|arruela)$/.test(h(J.tipo)) && J.qtd > 0) G[J.descricao] = (G[J.descricao] || 0) + J.qtd; });
Object.keys(F).concat(Object.keys(G)).forEach(function (J) { if (F[J] === undefined && G[J] === undefined) return; I++; if (F[J] !== G[J]) H.push(J + ": montagem " + (F[J] || 0) + " × fábrica " + (G[J] || 0)); F[J] = G[J] = undefined; });
return { ok: H.length === 0 && I > 0, linhas: I, dif: H };
}
function z(D, E) {
E = E || {};
var F = '<div data-mml="lista">';
if (E.obra) F += '<p style="margin:0 0 6px"><b>' + l(E.obra) + "</b></p>";
F += '<p style="font-size:12px;margin:0 0 6px">' + D.totais.marcas + " marcas, " + D.totais.elementos + " elementos, " + k(D.totais.acoKg, 0) + " kg de aço, " + D.totais.parafusos + " parafusos (" + k(D.totais.fixacaoKg, 1) + " kg de fixação). <i>" + l(D.rotuloSequencia) + "</i></p>";
F += '<h4 style="margin:8px 0 4px;font-size:13px">Marcas de montagem (na ordem de montagem)</h4><table class="tbl tbl-compacta" data-mml="marcas"><thead><tr><th>Fase</th><th>Marca</th><th>Descrição</th><th class="num">Qtde</th><th>Peças (perfil × comprimento)</th><th class="num">Massa un. (kg)</th><th class="num">Massa total (kg)</th><th>Localização</th></tr></thead><tbody>' +
D.marcas.map(function (H) { return '<tr data-marca="' + l(H.marca) + '"><td>' + H.fase + " · " + l(H.faseNome) + "</td><td><b>" + l(H.marca) + "</b></td><td>" + l(H.descricao) + '</td><td class="num">' + H.quantidade + "</td><td>" + H.pecas.slice(0, 6).map(function (I) { return I.qtd + "× " + l(I.perfil) + (I.comprimento ? " × " + k(I.comprimento * 1000, 0) + " mm" : ""); }).join("<br>") + (H.pecas.length > 6 ? "<br>…" : "") + '</td><td class="num">' + k(H.massaUn, 1) + '</td><td class="num">' + k(H.massaTotal, 1) + "</td><td>" + l(H.local) + "</td></tr>"; }).join("") + "</tbody></table>";
var G = []; D.fixacao.forEach(function (H) { Object.keys(H.porFase).forEach(function (I) { if (G.indexOf(I) < 0) G.push(I); }); });
F += '<h4 style="margin:12px 0 4px;font-size:13px">Fixação — parafusos, porcas, arruelas e chumbadores (= Relação fábrica)</h4><table class="tbl tbl-compacta" data-mml="fixacao"><thead><tr><th>Item</th><th class="num">Qtde</th><th class="num">Massa un. (kg)</th><th class="num">Massa total (kg)</th><th>Por fase</th><th>Por ligação</th></tr></thead><tbody>' +
D.fixacao.map(function (H) { return "<tr><td>" + l(H.descricao) + '</td><td class="num">' + H.qtd + '</td><td class="num">' + (H.massaUn == null ? "—" : k(H.massaUn, 4)) + '</td><td class="num">' + k(H.massaTotal, 2) + "</td><td>" + Object.keys(H.porFase).map(function (I) { return l(I) + ": " + H.porFase[I]; }).join("<br>") + "</td><td>" + Object.keys(H.porLigacao).map(function (I) { return l(I) + ": " + H.porLigacao[I]; }).join("<br>") + "</td></tr>"; }).join("") + "</tbody></table>";
if (D.reserva.length) F += '<h4 style="margin:12px 0 4px;font-size:13px">' + l(D.rotuloReserva) + '</h4><table class="tbl tbl-compacta" data-mml="reserva"><thead><tr><th>Item</th><th class="num">Reserva</th></tr></thead><tbody>' + D.reserva.map(function (H) { return "<tr><td>" + l(H.descricao) + '</td><td class="num">+' + H.qtd + "</td></tr>"; }).join("") + "</tbody></table>";
if (D.soldas.length) F += '<h4 style="margin:12px 0 4px;font-size:13px">Soldas indicadas</h4><table class="tbl tbl-compacta" data-mml="soldas"><thead><tr><th>Ligação</th><th>Cordão</th><th class="num">Ocorrências</th><th class="num">Comprimento total (m)</th></tr></thead><tbody>' + D.soldas.map(function (H) { return "<tr><td>" + l(H.ligacao) + "</td><td>" + l(H.cordao) + '</td><td class="num">' + H.n + '</td><td class="num">' + k(H.comprimento, 2) + "</td></tr>"; }).join("") + "</tbody></table>";
D.avisos.slice(0, 12).forEach(function (H) { F += '<p style="font-size:12px;margin:4px 0;color:#a86a10">' + l(H) + "</p>"; });
return F + "</div>";
}
function A(D, E) {
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Lista de montagem — estrutura metálica</title><style>body{font:12px/1.4 Arial,sans-serif;margin:18px;color:#1d2733}table{border-collapse:collapse;width:100%;margin:4px 0 10px}th,td{border:1px solid #9aa7b4;padding:3px 5px;vertical-align:top}th{background:#dde5ee;text-align:left}.num{text-align:right}h1{font-size:16px}@media print{@page{size:A4 landscape;margin:10mm}}</style></head><body><h1>LISTA DE MONTAGEM — ESTRUTURA METÁLICA</h1>' + z(D, E) + "</body></html>";
}
function B(D, E, F) {
F = F || {};
var G = new E.Workbook(); G.creator = "OrçaPRO"; G.created = F.data ? new Date(F.data) : new Date(0);
var H = G.addWorksheet("Marcas de montagem", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
H.columns = [{ header: "Fase", width: 30 }, { header: "Marca", width: 9 }, { header: "Descrição", width: 34 }, { header: "Qtde", width: 7 }, { header: "Peça", width: 26 }, { header: "Perfil", width: 34 }, { header: "Comprimento (mm)", width: 16 }, { header: "Qtde/marca", width: 11 }, { header: "Massa un. marca (kg)", width: 18 }, { header: "Massa total (kg)", width: 16 }, { header: "Localização", width: 46 }];
H.getRow(1).font = { bold: true };
D.marcas.forEach(function (M) {
var N = M.pecas.length ? M.pecas : [{ papel: "", perfil: "", comprimento: 0, qtd: "" }];
N.forEach(function (O, P) { H.addRow(P ? ["", "", "", "", O.papel, O.perfil, O.comprimento ? Math.round(O.comprimento * 1000) : "", O.qtd, "", "", ""] : [M.fase + " — " + M.faseNome, M.marca, M.descricao, M.quantidade, O.papel, O.perfil, O.comprimento ? Math.round(O.comprimento * 1000) : "", O.qtd, M.massaUn, M.massaTotal, M.local]); });
});
H.addRow([]); H.addRow([D.rotuloSequencia]);
var I = G.addWorksheet("Fixação");
I.columns = [{ header: "Item", width: 62 }, { header: "Qtde (modelo)", width: 14 }, { header: "Massa un. (kg)", width: 14 }, { header: "Massa total (kg)", width: 16 }, { header: "Por fase", width: 48 }, { header: "Por ligação", width: 56 }, { header: "Situação", width: 18 }];
I.getRow(1).font = { bold: true };
D.fixacao.forEach(function (M) { I.addRow([M.descricao, M.qtd, M.massaUn == null ? "" : M.massaUn, M.massaTotal, Object.keys(M.porFase).map(function (N) { return N + ": " + M.porFase[N]; }).join("; "), Object.keys(M.porLigacao).map(function (N) { return N + ": " + M.porLigacao[N]; }).join("; "), M.estado || "ok"]); });
I.addRow([]); I.addRow(["Quantidades = Relação fábrica (a mesma conta: js/metalfab.js + js/metalfixacao.js). Massa: fabricante onde existe, senão geometria."]);
if (D.reserva.length) {
var J = G.addWorksheet("Reserva de obra");
J.columns = [{ header: "Item", width: 62 }, { header: "Reserva (+)", width: 12 }, { header: "Rótulo", width: 90 }];
J.getRow(1).font = { bold: true };
D.reserva.forEach(function (M) { J.addRow([M.descricao, M.qtd, M.rotulo]); });
}
if (D.soldas.length) {
var K = G.addWorksheet("Soldas");
K.columns = [{ header: "Ligação", width: 44 }, { header: "Cordão", width: 32 }, { header: "Ocorrências", width: 12 }, { header: "Comprimento total (m)", width: 20 }];
K.getRow(1).font = { bold: true };
D.soldas.forEach(function (M) { K.addRow([M.ligacao, M.cordao, M.n, M.comprimento]); });
}
var L = G.addWorksheet("Leia-me");
["NativBIM — Metálica: lista de montagem por marca (fábrica e obra).", D.rotuloSequencia, D.rotuloReserva,
"Parafusos: comprimento = pega + arruela + porca + 3 fios, arredondado ao passo comercial (regra prática de montagem). Número de parafusos por ligação: valor de partida, a conferir.",
"Modelagem e montagem — não é cálculo estrutural."].concat(D.avisos).forEach(function (M) { L.addRow([M]); });
L.getColumn(1).width = 140;
return G;
}
var C = { montar: x, conferirRelacao: y, html: z, htmlDocumento: A, xlsx: B, FASES: m, faseDe: q, ROT_SEQ: n };
a.MetalMontLista = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
