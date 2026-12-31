/*RA:457bd07d8d541ef28fb6427a64c13ddc:4bb756eddf68752080f58073b2fbc3c4*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
function c() { return b("EleMemorial", "./elememorial.js"); }
function d() { return b("ElePlanilhas", "./eleplanilhas.js"); }
function e() { return b("ElePranchas", "./elepranchas.js"); }
function f(w) { return (w && w.Docx) || b("Docx", "./docx.js"); }
function g(w) { return Array.isArray(w) ? w : []; }
function h(w) { return w == null ? "" : String(w); }
function i() { var w = new Date(), x = function (y) { return ("0" + y).slice(-2); }; return x(w.getDate()) + "/" + x(w.getMonth() + 1) + "/" + w.getFullYear(); }
var j = { html: "text/html;charset=utf-8", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pdf: "application/pdf", dxf: "application/dxf", txt: "text/plain;charset=utf-8", zip: "application/zip" };
function k(w) { var x = h(w); if (x.normalize) x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); return x.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "obra"; }
function l(w) { w = w || {}; return "eletrico-" + k(w.obra) + "-" + k(w.revisao || "R00"); }
function m(w) { return typeof w === "number" && isFinite(w); }
function n(w, x) { var y = Number(w).toFixed(x), z = y.split("."); return z[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (z[1] ? "," + z[1] : ""); }
function o(w) {
if (!w || !w.ok || !w.demanda) return [];
var x = [], y = w.demanda, z = 0, A = null, B = e();
g(w.circuitos).forEach(function (D) { if (D && D.dim && m(D.dim.va)) z += D.dim.va; });
try { A = B && B.colunasCabos ? B.colunasCabos(w) : null; } catch (D) { A = null; }
x.push("NÚMEROS DO PROJETO (os mesmos da prancha, do memorial e da planilha)");
x.push(" - Potência instalada (soma dos circuitos, quadro de cargas): " + n(z, 0) + " VA");
if (m(y.cargaInstalada_kW)) x.push(" - Carga instalada (ND-5.1): " + n(y.cargaInstalada_kW, 2) + " kW");
x.push(" - Demanda provável (CEMIG ND-5.1): " + (m(y.demanda_kVA) ? n(y.demanda_kVA, 2) + " kVA" : "não verificada"));
var C = null; try { C = B && B.iluminacaoResumo ? B.iluminacaoResumo(w) : null; } catch (D) { C = null; }
if (C && C.ambientes.length) {
x.push(" - Iluminação, carga de projeto por ponto em VA inteiro (a mesma da etiqueta da planta, do quadro de cargas, do memorial e da planilha):");
C.ambientes.forEach(function (D) { x.push("     " + D.texto); });
x.push(" - Luminárias colocadas: " + C.totalLuminarias + " ponto(s) em " + C.luminarias.length + " tipo(s) (potência e fluxo no Quadro de Luminárias da prancha, no memorial e na planilha)");
}
x.push(" - Circuitos: " + g(w.circuitos).length + " · DR: " + g(w.drs).length + " · DPS: " + (w.dps && m(w.dps.quantidade) ? w.dps.quantidade : 0) +
(w.geral && w.geral.In ? " · disjuntor geral " + w.geral.In + " A" : ""));
if (m(w.modulos)) x.push(" - Quadro: " + w.modulos + " módulos DIN" + (m(w.reserva) ? " (" + (w.modulos - w.reserva) + " ocupados + " + w.reserva + " de reserva)" : "") +
(w.quadroModelo && m(w.quadroModelo.espacos) ? " · quadro de " + w.quadroModelo.espacos + " espaços" : ""));
if (A && A.colunas && A.colunas.length) x.push(" - Cabos: " + n(A.total, 1) + " m no total" + (A.estimado > 0 ? " (" + n(A.estimado, 1) + " m ESTIMADOS)" : ""));
x.push("");
return x;
}
function p(w, x, y) {
var z = [], A = w.pendencias, B = A.filter(function (D) { return D.nivel === "vermelho"; }), C = A.filter(function (D) { return D.nivel !== "vermelho"; });
z.push("PROJETO ELÉTRICO DE BAIXA TENSÃO — " + (h(x.obra) || "[OBRA]"));
z.push((h(x.numero) ? h(x.numero) + " " : "") + (h(x.revisao) || "R00") + " — " + (h(x.data).trim() || i()));
z.push("");
z.push("SITUAÇÃO: " + w.situacao.texto + ".");
z.push("");
o(y).forEach(function (D) { z.push(D); });
z.push("ARQUIVOS DESTE PACOTE");
w.arquivos.forEach(function (D) { if (D.tipo !== "leiame") z.push(" - " + D.nome); });
g(w.naoGerados).forEach(function (D) { z.push(" - NÃO GERADO: " + D); });
z.push("");
if (B.length) {
z.push("O QUE FICOU PENDENTE — EM VERMELHO (" + B.length + "): sem fonte lida ou a decidir pelo responsável técnico; o projeto não pode ser assinado como está.");
B.forEach(function (D, E) { z.push(" " + (E + 1) + ". " + D.texto + (D.secao ? " (seção " + D.secao + " do memorial)" : "")); });
z.push("");
}
z.push("AVISOS E CRITÉRIOS RA — EM AMARELO (" + C.length + "): conferir com o responsável técnico.");
C.forEach(function (D, E) { z.push(" " + (E + 1) + ". " + D.texto); });
if (w.avisos.length) { z.push(""); z.push("AVISOS DA GERAÇÃO"); w.avisos.forEach(function (D) { z.push(" - " + D); }); }
z.push("");
z.push("EDIÇÃO DA NORMA: valores da NBR 5410:2004, versão corrigida de 2008 (com a Errata 1).");
return z.join("\r\n") + "\r\n";
}
function q(w, x) {
x = x || {};
var y = d(), z = [];
var A = b("EleCaboEst", "./elecaboest.js");
if (A && A.ajustar && w && w.ok) { try { var B = A.ajustar(w); w = B.A; if (B.pontos) z.push("cabos: " + B.pontos + " ponto(s) sem eletroduto até o quadro — percurso ESTIMADO de " + String(Math.round(B.depois * 10) / 10).replace(".", ",") + " m (seria " + String(Math.round(B.antes * 10) / 10).replace(".", ",") + " m com um cabo do quadro a cada ponto); " + B.criterio + ". Trace os eletrodutos para medir."); } catch (E) { z.push("cabos (estimativa): " + (E && E.message ? E.message : E)); } }
var C = null; if (y && w && w.ok) { try { C = y.materiais(w, x); } catch (E) { C = null; z.push("lista de materiais: " + (E && E.message ? E.message : E)); } }
var D = {}; Object.keys(x).forEach(function (E) { D[E] = x[E]; }); if (C) D.materiais = C;
D.data = h(x.data).trim() || i();
return { A: w, mats: C, o2: D, avisos: z };
}
function r(w, x) {
x = x || {};
if (!w || !w.ok) return { ok: false, folhas: [], avisos: [w && w.motivo ? w.motivo : "sem análise de circuitos"] };
if (!w.projetoGravado) return { ok: false, folhas: [], avisos: ["Rode \"Circuitos e quadro\" antes das pranchas (o projeto fica gravado no quadro)."] };
var y = b("ElePranchaRef", "./eleprancharef.js");
if (!y || !y.gerar || !y.deAnalise) return { ok: false, folhas: [], avisos: ["o motor da prancha (js/eleprancharef.js) não carregou — recarregue a página e gere de novo"] };
var z = x.o2 ? x : q(w, x), A;
try { A = y.gerar(y.deAnalise(z.A, { estado: z.o2.estado, legendaCompleta: !!z.o2.legendaCompleta }), z.o2); }
catch (B) { return { ok: false, folhas: [], avisos: ["a prancha não fechou: " + (B && B.message ? B.message : B)] }; }
if (A && z.avisos && z.avisos.length && !x.o2) A.avisos = z.avisos.concat(g(A.avisos));
return A;
}
function s(w, x) {
var y = c(); if (!y) return { ok: false, motivo: "o módulo do memorial (js/elememorial.js) não carregou", html: "", secoes: [] };
var z = q(w, x || {});
return y.gerar(z.A, z.o2);
}
function t(w, x) {
x = x || {};
var y = c(), z = d(), A = e(), B = f(x), C = x.documentos || {}, D = x.formatos || {}, E = l(x);
var F = { ok: false, arquivos: [], memorial: null, planilha: null, pranchas: null, pendencias: [], avisos: [], naoGerados: [], situacao: null, resumo: [], leiame: "" };
if (!w || !w.ok || !g(w.circuitos).length) { F.motivo = w && w.motivo ? w.motivo : "Sem circuitos analisados: rode \"Circuitos e quadro\" antes de gerar os documentos."; return Promise.resolve(F); }
if (!y || !z) { F.motivo = "Módulos não carregados (js/elememorial.js, js/eleplanilhas.js)."; return Promise.resolve(F); }
var G = q(w, x); w = G.A; G.avisos.forEach(function (T) { F.avisos.push(T); });
F.caboEstimado = w.caboEstimado || null;
function H(T) { return C[T] !== false; }
function I(T) { F.naoGerados.push(T); F.avisos.push(T); }
var J = G.mats, K = G.o2;
F.pendencias = y.pendencias(w, K); F.situacao = y.situacao(F.pendencias);
if (H("memorial")) {
try {
var L = y.gerar(w, K); F.memorial = L;
if (!L.ok) I("memorial: " + L.motivo);
else {
if (D.html !== false) F.arquivos.push({ nome: "memorial-" + E + ".html", dados: L.html, mime: j.html, tipo: "memorial", formato: "html" });
if (D.word !== false && B && B.deHtml) {
try { var M = B.deHtml(L.html, { titulo: L.titulo, corTitulo: "#0F2740", corDestaque: "#0F2740", fonteTexto: "Segoe UI" }); F.arquivos.push({ nome: "memorial-" + E + ".docx", dados: M.bytes, mime: j.docx, tipo: "memorial", formato: "docx" }); g(M.avisos).forEach(function (T) { F.avisos.push("memorial (Word): " + T); }); }
catch (T) { F.avisos.push("memorial (Word): " + (T && T.message ? T.message : T)); }
}
if (L.indefinidos) F.avisos.push("memorial: " + L.indefinidos + " valor(es) indefinido(s) trocados por [valor indefinido] — conferir.");
}
} catch (T) { I("memorial: " + (T && T.message ? T.message : T)); }
}
if (H("pranchas")) {
if (!A) I("pranchas: módulo js/elepranchas.js não carregado (exporta o PDF e o DXF)");
else if (!w.projetoGravado) I("pranchas: rode \"Circuitos e quadro\" antes (o projeto fica gravado no quadro) — as pranchas leem o projeto gravado");
else {
try {
var N = r(w, { o2: K, A: w, avisos: [] });
F.pranchas = N;
if (!N.ok) I("pranchas: " + (g(N.avisos).join(" ") || "não geradas"));
else {
var O = A.exportar(N, "pdf");
if (O) F.arquivos.push({ nome: "projeto-" + E + ".pdf", dados: O, mime: j.pdf, tipo: "pranchas", formato: "pdf" }); else F.avisos.push("pranchas: o conversor para PDF (js/svgpdf.js) não está disponível");
if (D.dxf !== false) { var P = A.exportar(N, "dxf"); if (P) F.arquivos.push({ nome: "projeto-" + E + ".dxf", dados: P, mime: j.dxf, tipo: "pranchas", formato: "dxf" }); else F.avisos.push("pranchas: o DXF não foi gerado (js/bimdxf.js)"); }
g(N.avisos).forEach(function (T) { F.avisos.push("pranchas: " + T); });
if (N.verificacao && N.verificacao.sobreposicoes) F.avisos.push("pranchas: " + N.verificacao.sobreposicoes + " texto(s) sobreposto(s) — conferir antes de emitir");
}
} catch (T) { I("pranchas: " + (T && T.message ? T.message : T)); }
}
}
function Q() {
F.ok = F.arquivos.length > 0;
F.resumo = [];
if (F.memorial && F.memorial.ok) F.resumo.push("Memorial: " + F.memorial.secoes.length + " seções, " + F.pendencias.length + " pendência(s) (" + F.situacao.vermelhos + " em vermelho)");
if (F.planilha && F.planilha.ok) F.resumo.push("Planilha: " + F.planilha.abas.length + " abas, " + F.planilha.formulas + " fórmulas, " + g(J).length + " linhas de material (" + g(J).filter(function (T) { return T.situacao === "pendente"; }).length + " sem código SINAPI)");
if (F.pranchas && F.pranchas.ok) F.resumo.push("Pranchas: " + F.pranchas.folhas.length + " folha(s)");
F.leiame = p(F, x, w);
F.arquivos.push({ nome: "LEIA-ME-" + E + ".txt", dados: F.leiame, mime: j.txt, tipo: "leiame", formato: "txt" });
return F;
}
if (!H("planilha")) return Promise.resolve(Q());
var R = {}; Object.keys(K).forEach(function (T) { R[T] = K[T]; }); if (x.ExcelJS) R.ExcelJS = x.ExcelJS;
var S = z.gerar(w, R);
F.planilha = S;
if (!S.ok) { I("planilha: " + S.motivo); return Promise.resolve(Q()); }
return S.workbook.xlsx.writeBuffer().then(function (T) {
F.arquivos.push({ nome: "planilhas-" + E + ".xlsx", dados: new Uint8Array(T), mime: j.xlsx, tipo: "planilha", formato: "xlsx" });
g(S.avisos).forEach(function (U) { F.avisos.push("planilha: " + U); });
return Q();
}, function (T) { I("planilha: " + (T && T.message ? T.message : T)); return Q(); });
}
function u(w, x) {
var y = f(x); if (!y || !y.zip) return null;
return y.zip(g(w).map(function (z) { return { nome: z.nome, dados: z.dados }; }));
}
var v = { VERSAO: 1, gerar: t, preparar: q, pranchas: r, memorial: s, zipar: u, nomeBase: l, leiame: p, MIME: j };
a.EleDocumentos = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
