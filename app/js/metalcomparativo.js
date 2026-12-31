/*RA:0942590789e060020919e171b46decde:4f6977a8e5e8de970e730f6c35684737*/
(function (a) {
"use strict";
function b(t, u) {
if (a[t]) return a[t];
if (typeof require === "function") { try { return require(u); } catch (v) { return null; } }
return null;
}
function c() { return b("MetalPorticos", "./metalporticos.js"); }
function d() { return b("MetalOrc", "./metalorc.js"); }
function e(t, u) { if (t == null || t === "") return u; var v = Number(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function f(t) { return Array.isArray(t) ? t : []; }
function g(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[u]; }); }
function h(t, u) { u = u == null ? 2 : u; var v = (Math.round(e(t, 0) * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u), w = v.charAt(0) === "-"; if (w) v = v.slice(1); var x = v.split("."); return (w ? "-" : "") + x[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (x[1] ? "," + x[1] : ""); }
function i(t, u) { return Math.sqrt(Math.pow(t[0] - u[0], 2) + Math.pow(t[1] - u[1], 2) + Math.pow(t[2] - u[2], 2)); }
var j = [
{ id: "tercas", rotulo: "Terças", de: ["terca"] },
{ id: "tesouras", rotulo: "Tesouras", de: ["banzoSup", "banzoInf", "montante", "diagonal", "maoFrancesa", "viga", "misula"] },
{ id: "colunas", rotulo: "Colunas", de: ["banzoColuna", "travejamento", "pilar", "pilarInterno"] },
{ id: "escoras", rotulo: "Escoras", de: ["escora"] },
{ id: "tapamento", rotulo: "Tapamento (oitões)", de: ["tapamento"] },
{ id: "contravento", rotulo: "Contraventos e correntes", de: ["contravento", "corrente", "tirante", "pendural"] }
];
function k(t) { for (var u = 0; u < j.length; u++) if (j[u].de.indexOf(t) >= 0) return j[u].id; return "outros"; }
var l = { aprovado: "Aprovado", incompleto: "Atende (falta só o que o motor não verifica: ligações)", reprovado: "REPROVADO", "nao-calculou": "Não calculou" };
function m(t, u, v) {
var w = { id: t.id, rotulo: t.rotulo, par: t.par || {}, ok: !!(u && u.ok), situacao: u ? u.situacao : "nao-calculou", grupos: {}, pesoTotal: 0, area: 0, kgm2: null, criticos: [], naoVerificados: [] };
j.forEach(function (I) { w.grupos[I.id] = 0; }); w.grupos.outros = 0;
if (!w.ok) { w.motivo = u && (u.motivo || (u.r && u.r.motivo)) || "sem cálculo"; return w; }
var x = u.r, y = u.gerado.modelo, z = {};
f(x.modelo && x.modelo.membros).forEach(function (I) { var J = e(I.secao && (I.secao.massa || (I.secao.mm && I.secao.mm.massa)), 0); if (J > 0) z[I.secao.nome] = J; });
var A = {}; Object.keys(u.gerado.mapa || {}).forEach(function (I) { A[u.gerado.mapa[I]] = I; });
var B = {}; Object.keys(x.pecas || {}).forEach(function (I) { B[A[I]] = x.pecas[I].para; });
y.barras.forEach(function (I) {
var J = B[I.id] || I.cat, K = i(y.nos[I.a], y.nos[I.b]) * e(z[J], 0), L = k(I.grupo);
w.grupos[L] += K; w.pesoTotal += K;
});
w.grupos.chapas = 0;
if (x.nosChapa) { w.grupos.chapas = e(x.nosChapa.pesoChapas, 0) + e(x.nosChapa.pesoEspacadores, 0); w.pesoTotal += w.grupos.chapas; w.nosChapa = { n: x.nosChapa.n, reprovados: x.nosChapa.reprovados, pior: x.nosChapa.pior ? x.nosChapa.pior.razao : null }; }
if (x.nosTubo) w.nosTubo = { n: x.nosTubo.n, reprovados: x.nosTubo.reprovados, naoVerificados: x.nosTubo.naoVerificados, pior: x.nosTubo.pior ? x.nosTubo.pior.razao : null };
var C = u.gerado.par || t.par || {};
w.sistema = C.sistemaTrelica || "tubo";
w.area = e(C.vao, 0) * e(C.comprimento, 0);
w.kgm2 = w.area > 0 ? w.pesoTotal / w.area : null;
w.naoVerificados = f(u.naoVerificados).map(function (I) { return I.tema; });
var D = []; Object.keys(x.membros || {}).forEach(function (I) { var J = x.membros[I]; if (isFinite(J.razao)) D.push({ id: I, razao: J.razao, governante: J.governante }); });
D.sort(function (I, J) { return J.razao - I.razao; });
w.criticos = D.slice(0, 3);
if (v && v.ok) {
var E = f(v.linhas).filter(function (I) { return I.provisorio; }), F = f(v.linhas).filter(function (I) { return I.status !== "ok"; });
w.orcamento = { total: e(v.total, 0), provisorios: E.map(function (I) { return { codigo: I.codigo, descricao: I.descricao, total: I.total, motivo: I.provisorio.motivo }; }), semPreco: F.map(function (I) { return { codigo: I.codigo, descricao: I.descricao }; }), linhas: f(v.linhas).length };
w.orcamento.completo = F.length === 0;
} else w.orcamento = { total: null, provisorios: [], semPreco: [], motivo: v ? v.erro || v.motivo || "o orçamento não fechou" : "sem orçamento" };
var G = d(), H = G && f(G.INSUMOS).filter(function (I) { return I.codigo === "PROP-9402"; })[0];
if (w.grupos.chapas > 0 && H && w.orcamento.total != null) { w.orcamento.chapas = { codigo: H.codigo, kg: w.grupos.chapas, preco: H.custoUnitario, total: w.grupos.chapas * H.custoUnitario, nota: "só o material das chapas (PROP-9402); corte e solda das chapas fora" }; w.orcamento.totalComChapas = w.orcamento.total + w.orcamento.chapas.total; }
return w;
}
function n(t, u, v) {
v = v || {};
var w = c(); if (!w) return null;
var x = w.presetVariantes(t), y = x.filter(function (H) { return H.id === u; })[0]; if (!y) return null;
var z = JSON.parse(JSON.stringify(y.par)); z.x0 = 0;
var A = w.PRESETS[t], B = v.sistema && A && A.sistemas && A.sistemas[v.sistema];
if (B) { Object.keys(B).forEach(function (H) { z[H] = JSON.parse(JSON.stringify(B[H])); }); y = { id: y.id + "-" + v.sistema, rotulo: y.rotulo + " — " + (v.sistema === "cantoneira" ? "cantoneira" : "tubo"), tipo: y.tipo, par: z }; }
var C = w.calcular(y.tipo, z, { vento: z.vento, calc: v.calc || {} }), D = null;
var E = d();
if (C && C.ok && E && E.orcar) { try { D = E.orcar({ caixas: C.gerado.pecas }, v.orcamento || {}); } catch (H) { D = { ok: false, erro: H && H.message }; } }
var F = m(y, C, D), G = { v: y, linha: F, orc: D, pecas: C && C.gerado ? C.gerado.pecas : [], situacao: C ? C.situacao : "nao-calculou",
falhas: C && C.r ? C.r.falhas : null, naoVerificados: f(C && C.naoVerificados).map(function (H) { return H.tema; }), pesoMotor: C && C.r ? C.r.peso : null, ok: !!(C && C.ok) };
if (v.manterCalculo) G.calc = C;
return G;
}
function o(t, u) { return t.map(function (v) { return "<td>" + u(v) + "</td>"; }).join(""); }
function p(t, u) {
u = u || {};
var v = '<table class="mcomp" style="border-collapse:collapse;font:13px system-ui,sans-serif;width:100%">';
var w = function (z) { return '<th style="text-align:left;padding:6px 8px;border-bottom:2px solid #00406a;background:#eef4f9">' + z + "</th>"; };
v += "<thead><tr>" + w("") + t.map(function (z) { return w(g(z.rotulo)); }).join("") + "</tr></thead><tbody>";
function x(z, A, B) { v += '<tr><td style="padding:5px 8px;border-bottom:1px solid #dde5ee' + (B ? ";font-weight:600" : "") + '">' + z + "</td>" + t.map(function (C) { return '<td style="padding:5px 8px;border-bottom:1px solid #dde5ee;text-align:right' + (B ? ";font-weight:600" : "") + '">' + A(C) + "</td>"; }).join("") + "</tr>"; }
x("Situação do cálculo", function (z) { return '<span style="color:' + (z.situacao === "reprovado" || !z.ok ? "#b91c1c" : "#15803d") + '">' + g(l[z.situacao] || z.situacao) + "</span>"; }, true);
x("Sistema da treliça", function (z) { return z.sistema === "cantoneira" ? "Cantoneira 2L + chapa de nó" : "Tubo (nó soldado)"; });
x("Nós (verificados / reprovados; pior)", function (z) { var A = z.nosChapa || z.nosTubo; return A ? A.n + " / " + A.reprovados + (A.pior != null ? "; " + h(A.pior, 2) : "") : "—"; });
x("Peso total da estrutura (kg)", function (z) { return z.ok ? h(z.pesoTotal, 0) : "—"; }, true);
x("Taxa (kg/m² de planta)", function (z) { return z.kgm2 != null ? h(z.kgm2, 1) : "—"; }, true);
j.forEach(function (z) { x("&nbsp;&nbsp;" + g(z.rotulo) + " (kg)", function (A) { return A.ok ? h(A.grupos[z.id], 0) : "—"; }); });
x("&nbsp;&nbsp;Chapas de nó e espaçadoras (kg)", function (z) { return z.ok && z.grupos.chapas ? h(z.grupos.chapas, 0) + "*" : "—"; });
x("Preço do orçamento da estrutura (R$)", function (z) {
var A = z.orcamento || {}; if (A.total == null) return '<span title="' + g(A.motivo || "") + '">—</span>';
return "R$ " + h(A.total, 2) + (A.semPreco.length ? ' <b style="color:#b91c1c">+ ' + A.semPreco.length + " item(ns) sem preço</b>" : "") + (A.provisorios.length ? '<br><small style="color:#a16207">' + A.provisorios.length + " item(ns) PROVISÓRIO(S) — cotar com o fornecedor</small>" : "");
}, true);
x("&nbsp;&nbsp;+ material das chapas de nó (R$)", function (z) { var A = z.orcamento && z.orcamento.chapas; return A ? "R$ " + h(A.total, 2) + '<br><small style="color:#a16207">' + h(A.kg, 0) + " kg × R$ " + h(A.preco, 2) + " (" + g(A.codigo) + ", provisório); corte e solda fora</small>" : "—"; });
x("O que governa (pior razão)", function (z) { return z.criticos.length ? g(z.criticos[0].governante || "") + " — " + h(z.criticos[0].razao, 2) : "—"; });
v += "</tbody></table>";
var y = [];
t.forEach(function (z) { (z.orcamento && z.orcamento.provisorios || []).forEach(function (A) { var B = A.codigo + " " + A.descricao + " (" + A.motivo + ")"; if (y.indexOf(B) < 0) y.push(B); }); });
v += '<p style="font:12px system-ui,sans-serif;color:#475569;margin-top:10px">Peso = comprimento de eixo × massa linear do perfil (sem ligações, chapas e parafusos). ' + g(u.nota || "") + "</p>";
if (y.length) v += '<p style="font:12px system-ui,sans-serif;color:#a16207"><b>Itens provisórios (cotar com o fornecedor):</b> ' + y.map(g).join("; ") + "</p>";
return v;
}
function q(t, u) {
u = u || {};
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + g(u.titulo || "Comparativo das variantes") + '</title>' +
'<style>body{margin:24px;background:#fff;color:#0f172a}h1{font:600 20px system-ui,sans-serif;color:#00406a}@media print{body{margin:10mm}}</style></head><body><h1>' + g(u.titulo || "Comparativo das variantes") + "</h1>" +
(u.subtitulo ? '<p style="font:13px system-ui,sans-serif;color:#475569">' + g(u.subtitulo) + "</p>" : "") + p(t, u) + "</body></html>";
}
function r(t, u, v) {
v = v || {};
var w = new u.Workbook(); w.creator = "OrçaPRO"; w.created = v.data ? new Date(v.data) : new Date(0);
var x = w.addWorksheet("Comparativo", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 } }), y = "FF00406A";
x.getCell(1, 1).value = v.titulo || "Comparativo das variantes"; x.getCell(1, 1).font = { bold: true, size: 14, color: { argb: y } };
var z = x.getRow(3); z.getCell(1).value = "Item"; t.forEach(function (C, D) { z.getCell(D + 2).value = C.rotulo; });
z.font = { bold: true, color: { argb: "FFFFFFFF" } }; z.eachCell(function (C) { C.fill = { type: "pattern", pattern: "solid", fgColor: { argb: y } }; });
x.getColumn(1).width = 38; t.forEach(function (C, D) { x.getColumn(D + 2).width = 22; });
var A = [["Situação do cálculo", function (C) { return l[C.situacao] || C.situacao; }], ["Peso total (kg)", function (C) { return C.ok ? Math.round(C.pesoTotal) : null; }, "#,##0"], ["Taxa (kg/m²)", function (C) { return C.kgm2 != null ? Math.round(C.kgm2 * 10) / 10 : null; }, "#,##0.0"]]
.concat(j.map(function (C) { return ["  " + C.rotulo + " (kg)", function (D) { return D.ok ? Math.round(D.grupos[C.id]) : null; }, "#,##0"]; }))
.concat([["Preço do orçamento da estrutura (R$)", function (C) { return C.orcamento && C.orcamento.total != null ? C.orcamento.total : null; }, 'R$ #,##0.00'],
["Itens sem preço", function (C) { return C.orcamento ? C.orcamento.semPreco.length : null; }], ["Itens provisórios (cotar)", function (C) { return C.orcamento ? C.orcamento.provisorios.length : null; }]]);
A.forEach(function (C, D) {
var E = x.getRow(4 + D); E.getCell(1).value = C[0];
t.forEach(function (F, G) { var H = E.getCell(G + 2); H.value = C[1](F); if (C[2]) H.numFmt = C[2]; });
});
var B = x.getRow(5 + A.length); B.getCell(1).value = "Peso = comprimento de eixo × massa linear do perfil (sem ligações). Itens provisórios: preço público mais alto, cotar com o fornecedor.";
return w;
}
var s = { GRUPOS: j, SIT: l, linha: m, calcularVariante: n, html: p, documento: q, xlsx: r };
a.MetalComparativo = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
