/*RA:4b0775b5a67acde26273100002cabc8d:5d5d5a9e64a406567619f86d996404d3*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c(J) { return a[J] || null; }
function d(J) { return Array.isArray(J) ? J : []; }
function e(J) { return J == null ? "" : String(J); }
function f(J) { return String(J == null ? "" : J).replace(/[&<>"']/g, function (K) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[K]; }); }
function g(J, K) { try { if (a.UI && a.UI.toast) a.UI.toast(J, K || "info"); } catch (L) {} }
function h(J) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(J); } catch (K) {} }
function i(J) { return (J < 10 ? "0" : "") + J; }
function j() { var J = new Date(); return i(J.getDate()) + "/" + i(J.getMonth() + 1) + "/" + J.getFullYear(); }
var k = "raerp:bim:eletrica-circuitos-criterios";
var l = "modela:eletrica";
var m = "Os documentos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
var n = { ultimo: null, ocupado: false };
function o() { var J = a.BIM, K = a.BimEdit; if (!J || !J.editarOps || !K) return null; try { return K.aplicar(J.editarOps()); } catch (L) { return null; } }
function p() { var J = a.BIM; return J && J.familiaAvaliar ? function (K, L, M) { return J.familiaAvaliar(K, L, M); } : null; }
function q() { try { var J = a.BimDisciplinas; return !(J && typeof J.trancada === "function" && J.trancada("eletrica")); } catch (K) { return true; } }
function r() {
var J = a.EleCircuitos, K = ""; try { K = String((a.Gestao && a.Gestao._bimSel) || ""); } catch (M) {}
if (J && J.criteriosGravados) return J.criteriosGravados(K);
try { var L = a.localStorage && a.localStorage.getItem(k); return L ? JSON.parse(L) || {} : {}; } catch (M) { return {}; }
}
function s() {
var J = {}, K = {}, L = null, M = a.Gestao;
try { if (a.Empresa && a.Empresa.dados) J = a.Empresa.dados() || {}; if (a.Empresa && a.Empresa.logo) L = a.Empresa.logo(); } catch (N) {}
try { if (M && M._bimSel && a.Store && a.Auth) K = a.Store.obter(a.Auth.empresaId(), "obras", M._bimSel) || {}; } catch (N) {}
return { empresa: J.nome ? J : "", responsavel: e(J.responsavel), registro: e(J.crea), tituloProfissional: e(J.titulo), obra: e(K.nome), obraId: e(K.id || (M && M._bimSel) || ""), proprietario: e(K.clienteNome), contratante: e(K.clienteNome), local: e(K.local || K.endereco), logo: L };
}
function t(J) { return "orcapro:ele:docs:" + (J.obraId || J.obra || "obra"); }
function u(J) { try { var K = JSON.parse(a.localStorage.getItem(t(J)) || "null"); return K && typeof K === "object" ? K : { rev: "" }; } catch (L) { return { rev: "" }; } }
function v(J, K) { try { a.localStorage.setItem(t(J), JSON.stringify(K)); } catch (L) {} }
function w(J) { var K = /(\d+)\s*$/.exec(e(J)); return K ? "R" + i((parseInt(K[1], 10) || 0) + 1) : "R00"; }
function x(J, K, L) {
if (a.TesteModulo && a.TesteModulo.marcarArquivo) { var M = a.TesteModulo.marcarArquivo(J, K, L, l); if (!M) return false; J = M.nome; K = M.dados; }
if (!b || typeof Blob === "undefined") return false;
try { var N = new Blob([K], { type: L }), O = URL.createObjectURL(N), P = b.createElement("a"); P.href = O; P.download = J; b.body.appendChild(P); P.click(); P.remove(); setTimeout(function () { URL.revokeObjectURL(O); }, 5000); return true; } catch (Q) { return false; }
}
function y(J) {
if (a.TesteModulo && a.TesteModulo.marcarHtml) { J = a.TesteModulo.marcarHtml(J, l); if (J == null) return false; }
var K = null; try { K = a.open("", "_blank"); } catch (L) { K = null; }
if (!K) { g("O navegador bloqueou a janela de impressão. Libere pop-ups para este endereço ou abra o HTML baixado e imprima.", "aviso"); return false; }
K.document.open(); K.document.write(J.replace("</body>", "<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body>")); K.document.close();
return true;
}
function z(J) {
J = J || {};
if (!q()) return { erro: m };
var K = o(), L = c("EleCircuitos"); if (!K || !L) return { erro: "O editor 3D não está aberto." };
var M = L.analisar({ estado: K, avaliarFam: p(), criterios: r() });
if (!M.ok) return { erro: M.motivo };
var N = s(), O = {}; Object.keys(N).forEach(function (P) { O[P] = N[P]; });
O.numero = J.numero || ""; O.revisao = J.rev || "R00"; O.data = J.data || j(); O.estado = K; O.avaliarFam = p(); O.criterios = r();
O.documentos = J.documentos || {}; O.formatos = J.formatos || {}; if (a.ExcelJS) O.ExcelJS = a.ExcelJS;
return { A: M, op: O, c: N };
}
function A(J, K) {
var L = c("EleDocumentos"); if (!L) return Promise.reject(new Error("módulo não carregado (js/eledocumentos.js)"));
var M = a.Carregar; if (!K && !a.HidPecaReal && M && M.grupo) { var N = function () { return A(J, true); }; return M.grupo("hidro").then(N, N); }
var O = z(J); if (O.erro) return Promise.reject(new Error(O.erro));
return new Promise(function (P) {
var Q = a.ExcelOrc;
if (J.documentos && J.documentos.planilha === false) { P(); return; }
if (a.ExcelJS || !Q || !Q.ensureExcelJS) { P(); return; }
Q.ensureExcelJS(function () { P(); });
}).then(function () {
if (a.ExcelJS) O.op.ExcelJS = a.ExcelJS;
return L.gerar(O.A, O.op);
}).then(function (P) {
var Q = a.OrcModeloUI; if (!P.ok || !Q || !Q.planilhaXlsx || (J.documentos && J.documentos.orcamento === false)) return P;
return Q.planilhaXlsx(["Elétrica"]).then(function (R) {
P.arquivos.push({ nome: "orcamento-eletrico.xlsx", dados: R.bytes, mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", tipo: "orcamento" });
P.resumo.push("Orçamento: " + R.itens + " serviço(s)" + (R.semPreco ? ", " + R.semPreco + " sem preço (total parcial)" : "") + (R.fora ? ", " + R.fora + " sem composição ficaram de fora" : "")); return P;
}, function (R) { P.naoGerados.push("orçamento: " + (R && R.message ? R.message : R)); return P; });
}).then(function (P) {
if (P.ok) v(O.c, { rev: J.rev || "R00", data: J.data || j() });
n.ultimo = { resultado: P, cfg: J, ctx: O.c };
return n.ultimo;
});
}
function B() {
var J = z({}), K = J.c || s(), L = u(K), M = L.rev ? w(L.rev) : "R00";
var N = [["memorial", "Memorial descritivo e de cálculo (14 seções, com as contas)"], ["planilha", "Planilhas (.xlsx): quadro de cargas, circuitos, demanda, eletrodutos e fiação, lista de materiais, pendências"], ["orcamento", "Orçamento detalhado da elétrica (.xlsx, base SINAPI do estado)"], ["pranchas", "Pranchas (PDF e DXF): quadro de cargas, unifilar e planta de pontos e eletrodutos"]];
return '<div data-ele-docs="tela" style="font-size:13px">' +
(J.erro ? '<p class="muted" data-ele-docs="sem-analise" style="color:#a3352b">' + f(J.erro) + "</p>" : (J.A.projetoGravado ? "" : '<p class="muted" data-ele-docs="sem-projeto" style="color:#9a5b12">O projeto dos circuitos ainda não está gravado no quadro: rode <b>Circuitos e quadro</b> antes — sem isso as pranchas não saem (memorial e planilha saem).</p>')) +
'<p style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:rgba(30,90,122,.10);font-size:12px"><b>NBR 5410:2004</b>, versão corrigida de 2008: o pacote sai com a edição da norma e a lista do que ficou pendente (vermelho = sem fonte lida ou a decidir pelo RT).</p>' +
'<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:0 0 8px"><legend>Documentos</legend>' +
N.map(function (O) { return '<label style="display:block"><input type="checkbox" data-ele-docs-doc="' + O[0] + '" checked> ' + f(O[1]) + "</label>"; }).join("") + "</fieldset>" +
'<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:0 0 8px"><legend>Formatos</legend><label><input type="checkbox" data-ele-docs-fmt="word" checked> Word (.docx)</label> &nbsp; <label><input type="checkbox" data-ele-docs-fmt="html" checked> HTML</label> &nbsp; <label><input type="checkbox" data-ele-docs-fmt="dxf" checked> DXF das pranchas</label></fieldset>' +
'<div style="display:grid;grid-template-columns:90px 1fr;gap:6px 10px;align-items:center">' +
'<label>Nº do doc.</label><input class="input" data-ele-docs-campo="numero" placeholder="ex.: ELE-001">' +
'<label>Revisão</label><input class="input" data-ele-docs-campo="rev" value="' + f(M) + '">' +
'<label>Data</label><input class="input" data-ele-docs-campo="data" value="' + f(j()) + '"></div>' +
'<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:8px 0 0"><legend>Para deixar no quadro</legend>' +
'<button class="btn sm" data-ele-painel="A4">Diagrama do painel (A4)</button> <button class="btn sm ghost" data-ele-painel="A5">Diagrama (A5)</button> <button class="btn sm" data-ele-painel="etiquetas">Etiquetas dos disjuntores</button>' +
'<p class="muted" style="font-size:12px;margin:6px 0 0">As etiquetas saem na largura real de cada disjuntor: imprima em 100 %, sem ajustar à página.</p></fieldset>' +
'<div data-ele-docs="resumo" style="margin-top:10px"></div></div>';
}
function C(J) {
function K(M) { var N = J.querySelector('[data-ele-docs-campo="' + M + '"]'); return N ? String(N.value || "").trim() : ""; }
function L(M) { var N = J.querySelector(M); return !!(N && N.checked); }
return { numero: K("numero"), rev: K("rev") || "R00", data: K("data") || j(),
documentos: { memorial: L('[data-ele-docs-doc="memorial"]'), planilha: L('[data-ele-docs-doc="planilha"]'), orcamento: L('[data-ele-docs-doc="orcamento"]'), pranchas: L('[data-ele-docs-doc="pranchas"]') },
formatos: { word: L('[data-ele-docs-fmt="word"]'), html: L('[data-ele-docs-fmt="html"]'), dxf: L('[data-ele-docs-fmt="dxf"]') } };
}
function D(J) {
var K = J.resultado, L = K.pendencias.filter(function (O) { return O.nivel === "vermelho"; }), M = K.pendencias.length - L.length;
var N = K.arquivos.filter(function (O) { return O.tipo !== "leiame"; }).map(function (O) { return '<button class="btn sm ghost" data-ele-docs-baixar="' + f(O.nome) + '">' + f(O.nome) + "</button>"; }).join(" ");
return '<div data-ele-docs="pronto" style="border:1px solid ' + (K.situacao.ok ? "#2e9e5b" : "#e0a100") + ';border-radius:8px;padding:6px 10px">' +
"<div><b>Documentos gerados</b> — " + f(K.situacao.texto) + "</div>" +
'<ul class="muted" style="margin:6px 0 0;font-size:12px">' + K.resumo.map(function (O) { return "<li>" + f(O) + "</li>"; }).join("") + "</ul>" +
'<div style="margin-top:6px">' + N + ' <button class="btn sm" data-ele-docs-pdf="1">Memorial em PDF</button></div>' +
(L.length ? '<p style="font-size:12px;margin:8px 0 2px;color:#a3352b"><b>Pendente em vermelho (' + L.length + "):</b></p><ul style=\"margin:0;font-size:12px\">" + L.slice(0, 8).map(function (O) { return "<li>" + f(O.texto) + "</li>"; }).join("") + (L.length > 8 ? "<li>… e mais " + (L.length - 8) + " no LEIA-ME e na aba Pendências</li>" : "") + "</ul>" : "") +
'<p class="muted" style="font-size:12px;margin:6px 0 0">' + M + " aviso(s) em amarelo no LEIA-ME.</p>" +
(K.naoGerados.length ? '<ul style="margin:6px 0 0;font-size:12px;color:#9a5b12">' + K.naoGerados.map(function (O) { return "<li>Não gerado — " + f(O) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
}
function E(J) { return "documentos-" + c("EleDocumentos").nomeBase({ obra: n.ultimo && n.ultimo.ctx ? n.ultimo.ctx.obra : "", revisao: n.ultimo && n.ultimo.cfg ? n.ultimo.cfg.rev : "" }) + ".zip"; }
function F() {
var J = b && b.querySelector('[data-ele-docs="tela"]'); if (!J || n.ocupado) return null;
var K = C(J), L = J.querySelector('[data-ele-docs="resumo"]');
n.ocupado = true; L.innerHTML = '<p class="muted" data-ele-docs="gerando">Gerando os documentos…</p>';
return A(K).then(function (M) {
n.ocupado = false;
var N = c("EleDocumentos"), O = N.zipar(M.resultado.arquivos);
if (O && M.resultado.arquivos.length) x(E(M.resultado), O, N.MIME.zip);
L.innerHTML = M.resultado.ok ? D(M) : '<p data-ele-docs="erro" style="color:#d33a2c">Nada foi gerado: ' + f(M.resultado.motivo || M.resultado.naoGerados.join("; ")) + "</p>";
try { L.scrollIntoView({ block: "nearest" }); } catch (P) {}
g(M.resultado.ok ? "Documentos elétricos gerados: " + M.resultado.arquivos.length + " arquivo(s) no .zip." + (M.resultado.situacao.ok ? "" : " Há pendências em vermelho: veja o LEIA-ME.") : "Não foi possível gerar os documentos elétricos.", M.resultado.situacao && M.resultado.situacao.ok ? "ok" : "aviso");
h("Documentos elétricos: " + M.resultado.resumo.join(" · "));
return M;
}, function (M) {
n.ocupado = false;
L.innerHTML = '<p data-ele-docs="erro" style="color:#d33a2c">Não foi possível gerar: ' + f(M && M.message ? M.message : M) + "</p>";
return null;
});
}
function G(J, K) {
var L = c("ElePainel"); if (!L) { g("O painel do quadro não carregou (js/elepainel.js).", "aviso"); return false; }
K = K || {};
var M = z(K); if (M.erro) { g(M.erro, "aviso"); return false; }
var N = L.deAnalise(M.A, { estado: M.op.estado, avaliarFam: M.op.avaliarFam, rev: K.rev, data: K.data });
if (!N.ok) { g(N.motivo, "aviso"); return false; }
var O = J === "etiquetas", P = O ? L.svgEtiquetas(N.dados) : L.svgFolha(N.dados, { formato: J });
var Q = L.htmlImpressao(P, { formato: O ? "etiquetas" : J, titulo: (O ? "Etiquetas dos disjuntores " : "Diagrama do painel ") + N.dados.q + " " + N.dados.rev });
d(N.avisos).forEach(function (R) { g(R, "aviso"); });
n.ultimoPainel = { tipo: J, folhas: P.length, html: Q, avisos: N.avisos };
return y(Q);
}
function H() {
if (!q()) { h(m); g(m, "aviso"); return false; }
if (!a.UI || !a.UI.modal) return false;
a.UI.modal("Gerar documentos elétricos", B(), [
{ texto: "Gerar documentos", classe: "primary", onClick: function () { F(); } },
{ texto: "Fechar", classe: "ghost", onClick: function () { try { a.UI.fecharModal(); } catch (K) {} } }
]);
var J = b && b.querySelector('[data-ele-docs="tela"]');
if (J) J.addEventListener("click", function (K) {
var L = K.target && K.target.closest ? K.target.closest("[data-ele-painel]") : null;
if (L) { G(L.getAttribute("data-ele-painel"), C(J)); return; }
var M = K.target && K.target.closest ? K.target.closest("[data-ele-docs-pdf],[data-ele-docs-baixar]") : null; if (!M || !n.ultimo) return;
var N = n.ultimo.resultado;
if (M.hasAttribute("data-ele-docs-pdf")) { if (N.memorial && N.memorial.html) y(N.memorial.html); return; }
var O = M.getAttribute("data-ele-docs-baixar"), P = N.arquivos.filter(function (Q) { return Q.nome === O; })[0];
if (P) x(P.nome, P.dados, P.mime);
});
return true;
}
function I(J) {
var K = a.BimRibbon;
if (!K || !J || !a.EleDocumentos) return false;
K.acrescentar("instalacoes", "Instalações", "Circuitos e quadro", [
{ id: "ele-docs", rotulo: "Gerar documentos\nelétricos", icone: "mais", grande: true, dica: "Num clique: memorial descritivo e de cálculo (14 seções, com as contas passo a passo), planilhas .xlsx (quadro de cargas, circuitos, demanda, eletrodutos e fiação, lista de materiais com SINAPI, pendências), pranchas em PDF e DXF e o LEIA-ME com o que ficou pendente. NBR 5410:2004, versão corrigida de 2008." }
]);
J["ele-docs"] = function () { H(); return true; };
return true;
}
n.abrir = H; n.gerar = A; n.acaoGerar = F; n.registrar = I; n.montar = z; n.abrirPdf = y; n.liberada = q; n.painel = G;
a.EleDocumentosUI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
