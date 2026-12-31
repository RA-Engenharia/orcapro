/*RA:aa32b7182fe2800eccf84bdea0f77b42:a699e3a475cfd62aa0efb46947db91c2*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c(E) { return a[E] || null; }
function d(E) { return Array.isArray(E) ? E : []; }
function e(E) { return String(E == null ? "" : E).replace(/[&<>"']/g, function (F) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[F]; }); }
function f(E, F) { try { if (a.UI && UI.toast) UI.toast(E, F || "info"); } catch (G) {} }
function g() { var E = new Date(); function F(G) { return (G < 10 ? "0" : "") + G; } return F(E.getDate()) + "/" + F(E.getMonth() + 1) + "/" + E.getFullYear(); }
var h = { html: "text/html;charset=utf-8", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pdf: "application/pdf", zip: "application/zip" };
var i = { ultimo: null, ocupado: false };
function j() { var E = c("HidCalcUI"), F = E && E.dadosEmpresa ? E.dadosEmpresa() : { obra: {} }; return "orcapro:hid:docs:" + String(F.obra.id || F.obra.nome || "obra"); }
function k() { try { var E = JSON.parse(a.localStorage.getItem(j()) || "null"); return E && typeof E === "object" ? E : { revisoes: [], portal: "" }; } catch (F) { return { revisoes: [], portal: "" }; } }
function l(E, F) { try { a.localStorage.setItem(F || j(), JSON.stringify(E)); } catch (G) {} }
function m(E, F, G) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var H = TesteModulo.marcarArquivo(E, F, G, "modela:hidraulica"); if (!H) return false; E = H.nome; F = H.dados; }
if (!b) return false;
try { var I = new Blob([F], { type: G }), J = URL.createObjectURL(I), K = b.createElement("a"); K.href = J; K.download = E; b.body.appendChild(K); K.click(); K.remove(); setTimeout(function () { URL.revokeObjectURL(J); }, 5000); return true; } catch (L) { return false; }
}
function n(E) {
if (a.TesteModulo && TesteModulo.marcarHtml) { E = TesteModulo.marcarHtml(E, "modela:hidraulica"); if (E == null) return false; }
var F = null;
try { F = a.open("", "_blank"); } catch (G) { F = null; }
if (!F) { f("O navegador bloqueou a janela de impressão. Libere pop-ups para este endereço ou abra o HTML baixado e imprima.", "aviso"); return false; }
F.document.open(); F.document.write(E.replace("</body>", "<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body>")); F.document.close();
return true;
}
function o() {
var E = c("Carregar");
return a.HidManualPecas || !E || !E.grupo || !E.temGrupo || !E.temGrupo("hidficha") ? Promise.resolve() : E.grupo("hidficha").then(function () {}, function () {});
}
function p(E) {
var F = c("HidPeso"), G = F && E.modeloAtual ? E.modeloAtual() : null, H = []; if (!G) return null;
try { H = (c("BimEdit") && a.BimEdit.niveisAtuais && a.BimEdit.niveisAtuais()) || []; } catch (I) { H = []; }
try { return F.modelo({ estado: G.estado, avaliarFam: G.avaliarFam, niveis: H }); } catch (I) { return null; }
}
var q = null;
function r() { var E = c("OrcModeloUI"); q = null; return E && E.precosSinapi ? E.precosSinapi().then(function (F) { q = F; }, function () {}) : Promise.resolve(); }
function s(E) { var F = E.modeloAtual ? E.modeloAtual() : null, G = {}; d(F && F.estado && F.estado.ambientes).forEach(function (H) { if (H && H.id && H.nome) G[H.id] = H.nome; }); return G; }
function t(E) {
var F = c("HidCalcUI"), G = F ? F.estado : null;
if (F && F.travaDn) { var H = F.travaDn(); if (H.bloqueia) return { erro: H.texto, trava: true }; }
var I = F && F.resultadoDocumentos ? F.resultadoDocumentos() : (G && G.resultado);
if (!I) return { erro: "Dimensione primeiro: sem resultado não há documento a gerar." };
if (F.modeloMudou && F.modeloMudou()) return { erro: "O modelo mudou desde o cálculo — clique em Dimensionar de novo antes de gerar os documentos." };
var J = F.dadosEmpresa ? F.dadosEmpresa() : { d: {}, obra: {}, logo: null }, K = c("ClimCalcUI");
var L = K && K.estado && K.estado.resultado && Array.isArray(K.estado.resultado.ambientes) ? K.estado.resultado : null;
var M = c("HidPecas");
var N = { resultado: I, clima: L, pecas: M && M.comPrecos ? M.comPrecos(F.listaMaterial() || [], q) : F.listaMaterial() || [], nomesAmbientes: s(F), icones: M ? M.iconesEmCache(M.TAMANHOS[0]) : {}, pranchas: [], arquivoPranchas: "projeto-hidrossanitario.pdf", portal: { url: E.portal }, peso: p(F) };
var O = k(), P = d(O.revisoes).filter(function (R) { return R.rev !== E.rev; }).concat([{ rev: E.rev, data: E.data, descricao: E.descricao || "Emissão", por: J.d.responsavel || "" }]);
var Q = { obra: { nome: J.obra.nome || "", endereco: J.obra.local || "", cidade: J.obra.cidade || "", proprietario: J.obra.clienteNome || "", contratante: J.obra.clienteNome || "" },
responsavel: { nome: J.d.responsavel || "", titulo: J.d.titulo || "", crea: J.d.crea || "", empresa: J.d.nome || "", cnpj: J.d.cnpj || "" },
documento: { numero: E.numero || "", revisao: E.rev, data: E.data }, revisoes: P, logos: { ra: J.logo || "" }, local: J.obra.cidade || J.obra.local || "",
materiaisProjeto: F.materiaisProjeto ? F.materiaisProjeto() : null };
return { en: N, op: Q, revs: P, hist: O, em: J };
}
function u(E) {
E = E || {};
var F = c("HidDocumentos"), G = c("Docx");
if (!F) return Promise.reject(new Error("módulo não carregado (js/hiddocumentos.js)"));
var H = t(E);
if (H.erro) return Promise.reject(new Error(H.erro));
var I = c("HidCalcUI"), J = c("HidPecas"), K = [], L = [];
var M = null, N = null, O = false, P = E._tentativa || 0;
return o().then(r).then(function () { return new Promise(function (Q) { if (I.comIcones) I.comIcones(J && J.TAMANHOS ? J.TAMANHOS[0] : null, Q); else Q(); }); }).then(function () {
H = t(E);
if (H.erro) throw new Error(H.erro);
M = I.chaveCalculo ? I.chaveCalculo() : null;
N = j();
if (J) H.en.icones = J.iconesEmCache(J.TAMANHOS[0]);
var Q = c("HidPranchas");
if (E.pranchasProntas) {
H.en.pranchas = d(E.pranchasProntas.folhas).map(function (aa) { return { id: aa.id, numero: aa.numero, titulo: aa.titulo }; });
K = K.concat(d(E.pranchasProntas.arquivos));
} else if (E.pranchas !== false && Q && Q.gerar) {
try {
var R = I.modeloAtual ? I.modeloAtual() : null, S = H.em, T = c("HidPranchasUI"), U = null;
if (R && T && T.montar) {
var V = a.Gestao, W = String((V && V._bimSel) || "");
U = T.montar({ resultado: H.en.resultado, modelo: { estado: R.estado, avaliarFam: R.avaliarFam }, pavimentos: I.pavimentos ? I.pavimentos() : [], empresa: S.d || {}, obra: S.obra || {}, logo: S.logo || null,
obraKey: W || "geral", obraId: W }, { revisao: E.rev });
} else if (R) U = Q.gerar(H.en.resultado, { estado: R.estado, avaliarFam: R.avaliarFam }, { pavimentos: I.pavimentos ? I.pavimentos() : [], empresa: S.d && S.d.nome ? S.d : "", responsavel: S.d.responsavel || "", registro: S.d.crea || "", tituloProfissional: S.d.titulo || "", obra: S.obra.nome || "", proprietario: S.obra.clienteNome || "", contratante: S.obra.clienteNome || "", local: S.obra.local || "", logo: S.logo || null, revisao: E.rev });
if (U && U.ok) {
H.en.pranchas = U.folhas.map(function (aa) { return { id: aa.id, numero: aa.numero, titulo: aa.titulo }; });
var X = Q.exportar(U, "pdf");
if (X) K.push({ nome: "projeto-hidrossanitario.pdf", dados: X, mime: h.pdf, tipo: "pranchas" });
else L.push("pranchas geradas, mas o conversor para PDF (js/svgpdf.js) não está disponível");
} else L.push("pranchas: " + (d(U && U.avisos).join(" ") || "não geradas"));
} catch (aa) { L.push("pranchas: " + (aa && aa.message ? aa.message : aa)); }
}
var Y = F.gerar(H.en, H.op);
if (!Y.ok && !Y.memorial) throw new Error(Y.motivo || d(Y.avisos).join("; "));
L = L.concat(d(Y.avisos));
var Z = E.documentos || { memorial: true, descritivo: true, manual: true };
["memorial", "descritivo", "manual"].forEach(function (aa) {
var ba = Y[aa]; if (!Z[aa] || !ba || !ba.ok) return;
if (I.comRessalva) ba.html = I.comRessalva(ba.html);
if (E.html !== false) K.push({ nome: ba.nome + ".html", dados: ba.html, mime: h.html, tipo: aa, formato: "html" });
if (E.word !== false && G && G.deHtml) {
try { var ca = G.deHtml(ba.html, { titulo: ba.titulo, corTitulo: "#00406A", corDestaque: "#00406A", fonteTexto: "Segoe UI" }); K.push({ nome: ba.nome + ".docx", dados: ca.bytes, mime: h.docx, tipo: aa, formato: "docx" }); if (d(ca.avisos).length) L.push(aa + " (Word): " + ca.avisos[0]); }
catch (da) { L.push(aa + " (Word): " + (da && da.message ? da.message : da)); }
}
});
i.ultimo = { resultado: Y, arquivos: K, avisos: L, cfg: E };
var _ = c("HidPlanilhas"), $ = typeof a.ExcelOrc !== "undefined" ? a.ExcelOrc : null;
if (E.planilhas === false || !_ || !_.escrever || !$ || !$.ensureExcelJS) { if (E.planilhas !== false) L.push("planilhas: gerador de planilha não disponível"); return i.ultimo; }
return new Promise(function (aa, ba) {
$.ensureExcelJS(function () {
if (I.chaveCalculo && I.chaveCalculo() !== M) {
if (P >= 2) { i.ultimo = null; ba(new Error("o modelo está mudando durante a geração: nada foi baixado. Gere de novo")); return; }
var ca = {}; Object.keys(E).forEach(function (ga) { ca[ga] = E[ga]; }); ca._tentativa = P + 1; delete ca.pranchasProntas; O = true; aa(u(ca)); return;
}
var da = I.modeloAtual ? I.modeloAtual() : null, ea = c("BimInst"), fa = null;
try { fa = da && ea ? ea.qto(da.estado, da.avaliarFam) : null; } catch (ga) { fa = null; }
_.escrever(I.resultadoDocumentos ? I.resultadoDocumentos() : I.estado.resultado, fa, { conferenciaDn: I.conferenciaDn && da ? I.conferenciaDn(da) : null, ressalva: I.ressalvaAF ? I.ressalvaAF() : null, nomesAmbientes: s(I), ExcelJS: a.ExcelJS, familias: da ? d(da.estado.familias) : [], materiais: H.en.pecas, obra: H.op.obra, responsavel: H.op.responsavel, documento: { numero: H.op.documento.numero || "PL-HID", revisao: H.op.documento.revisao, data: H.op.documento.data }, icones: J ? J.iconesEmCache(J.TAMANHOS[0]) : {} }).then(function (ga) {
K.push({ nome: "planilhas-hidrossanitario-" + E.rev + ".xlsx", dados: new Uint8Array(ga), mime: h.xlsx, tipo: "planilhas", formato: "xlsx" }); aa(i.ultimo);
}, function (ga) { L.push("planilhas: " + (ga && ga.message ? ga.message : ga)); aa(i.ultimo); });
});
});
}).then(function (Q) {
if (O || E.orcamento === false) return Q;
return v(H).then(function (R) {
if (I.chaveCalculo && I.chaveCalculo() !== M) { L.push("orçamento: o modelo mudou durante a geração, gere de novo para levar o orçamento"); return Q; }
K.push(R.arquivo); if (R.semPreco) L.push("orçamento: " + R.semPreco + " item(ns) sem preço, o total está parcial"); if (R.fora) L.push("orçamento: " + R.fora + " serviço(s) sem composição ficaram de fora (ver Orçamento do modelo)");
return Q;
}, function (R) { L.push("orçamento: " + (R && R.message ? R.message : R)); return Q; });
}).then(function (Q) {
if (!O) l({ revisoes: H.revs, portal: E.portal || "" }, N);
return Q;
});
}
function v(E) {
var F = c("OrcModeloUI"); if (!F || !F.planilhaXlsx) return Promise.reject(new Error("o orçamento do modelo não carregou"));
return F.planilhaXlsx(["Hidrossanitário", "Gás", "Piscina"].concat(E.en.clima ? ["Climatização"] : [])).then(function (G) {
return { semPreco: G.semPreco, fora: G.fora, arquivo: { nome: "orcamento-hidrossanitario.xlsx", dados: G.bytes, mime: h.xlsx, tipo: "orcamento", formato: "xlsx" } };
});
}
function w(E) {
var F = c("Docx"); if (!F || !F.zip || !E || !E.arquivos.length) return "";
var G = B(E); return m(G, F.zip(E.arquivos.map(function (H) { return { nome: H.nome, dados: H.dados }; })), h.zip) ? G : "";
}
function x(E) { var F = { rev: "R00", data: g(), descricao: "", portal: "" }; Object.keys(E || {}).forEach(function (G) { if (E[G] != null) F[G] = E[G]; }); return u(F).then(function (G) { G.zip = w(G); return G; }); }
function y() {
var E = k(), F = c("HidCalcUI"), G = F ? F.estado : null, H = d(E.revisoes)[d(E.revisoes).length - 1];
var I = H ? "R" + (function (N) { return (N < 10 ? "0" : "") + N; })((parseInt(String(H.rev).replace(/\D/g, ""), 10) || 0) + 1) : "R00";
var J = c("ClimCalcUI"), K = !!(J && J.estado && J.estado.resultado);
var L = c("HidPranchasUI"), M = (F && F.resultadoDocumentos ? F.resultadoDocumentos() : null) || (G && G.resultado);
return '<div data-hid-docs="tela" style="font-size:13px">' +
(L && L.errosCalculoHtml ? L.errosCalculoHtml(M) : "") +
(!G || !G.resultado ? '<p class="muted" data-hid-docs="sem-resultado">Dimensione o hidrossanitário primeiro: os documentos saem do modelo e do cálculo atual.</p>' : "") +
'<p style="margin:0 0 8px">Os documentos saem do modelo e do dimensionamento atual' + (K ? " (com a climatização)" : "") + ". Tudo num arquivo .zip; o botão <b>PDF</b> de cada documento abre a impressão (Salvar como PDF mantém os links).</p>" +
'<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:0 0 8px"><legend>Documentos</legend>' +
['memorial|Memorial de cálculo único (todos os sistemas)', 'descritivo|Memorial descritivo (especificação por desempenho, peças com ícone)', 'manual|Manual de execução e uso (com links, checklists e manutenção)', 'planilhas|Planilhas (.xlsx)', 'orcamento|Orçamento detalhado por sistema (.xlsx, base SINAPI do estado)', 'pranchas|Pranchas (PDF) — o manual aponta para as folhas'].map(function (N) { var O = N.split("|"); return '<label style="display:block"><input type="checkbox" data-hid-docs-doc="' + O[0] + '" checked> ' + e(O[1]) + "</label>"; }).join("") + "</fieldset>" +
'<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:0 0 8px"><legend>Formatos</legend><label><input type="checkbox" data-hid-docs-fmt="word" checked> Word (.docx)</label> &nbsp; <label><input type="checkbox" data-hid-docs-fmt="html" checked> HTML (abre e imprime em PDF)</label></fieldset>' +
'<div style="display:grid;grid-template-columns:90px 1fr;gap:6px 10px;align-items:center">' +
'<label>Nº do doc.</label><input class="input" data-hid-docs-campo="numero" placeholder="ex.: HID-001">' +
'<label>Revisão</label><input class="input" data-hid-docs-campo="rev" value="' + e(I) + '">' +
'<label>Data</label><input class="input" data-hid-docs-campo="data" value="' + e(g()) + '">' +
'<label>Descrição</label><input class="input" data-hid-docs-campo="descricao" value="' + e(H ? "Revisão" : "Emissão inicial") + '">' +
'<label>Portal (QR)</label><input class="input" data-hid-docs-campo="portal" placeholder="https://… (opcional: endereço do portal da obra)" value="' + e(E.portal || "") + '"></div>' +
(d(E.revisoes).length ? '<details style="margin-top:8px"><summary>Histórico de revisões (' + E.revisoes.length + ")</summary><table class=\"tbl\"><thead><tr><th>Rev.</th><th>Data</th><th>Descrição</th></tr></thead><tbody>" + E.revisoes.map(function (N) { return "<tr><td>" + e(N.rev) + "</td><td>" + e(N.data) + "</td><td>" + e(N.descricao) + "</td></tr>"; }).join("") + "</tbody></table></details>" : "") +
'<div data-hid-docs="resumo" style="margin-top:10px"></div></div>';
}
function z(E) {
function F(I) { var J = E.querySelector('[data-hid-docs-campo="' + I + '"]'); return J ? String(J.value || "").trim() : ""; }
function G(I) { var J = E.querySelector(I); return !!(J && J.checked); }
var H = F("portal");
return { numero: F("numero"), rev: F("rev") || "R00", data: F("data") || g(), descricao: F("descricao"), portal: /^https:\/\/\S+$/i.test(H) ? H : "",
documentos: { memorial: G('[data-hid-docs-doc="memorial"]'), descritivo: G('[data-hid-docs-doc="descritivo"]'), manual: G('[data-hid-docs-doc="manual"]') },
planilhas: G('[data-hid-docs-doc="planilhas"]'), orcamento: G('[data-hid-docs-doc="orcamento"]'), pranchas: G('[data-hid-docs-doc="pranchas"]'), word: G('[data-hid-docs-fmt="word"]'), html: G('[data-hid-docs-fmt="html"]'), portalInvalido: !!H && !/^https:\/\/\S+$/i.test(H) };
}
function A(E) {
var F = E.resultado, G = [];
["memorial", "descritivo", "manual"].forEach(function (I) {
var J = F[I]; if (!J || !J.ok) return;
var K = { memorial: "Memorial de cálculo", descritivo: "Memorial descritivo", manual: "Manual de execução e uso" }[I];
G.push("<tr><td><b>" + K + "</b><br><span class=\"muted\">" + d(J.secoes).length + " seções · " + (J.links ? d(J.links.externos).length : 0) + " links externos · " + d(J.pendencias).length + " pendência(s)</span></td>" +
'<td style="white-space:nowrap"><button class="btn sm" data-hid-docs-pdf="' + I + '">PDF</button> <button class="btn sm ghost" data-hid-docs-baixar="' + I + ':docx">Word</button> <button class="btn sm ghost" data-hid-docs-baixar="' + I + ':html">HTML</button></td></tr>');
});
var H = F.situacao ? String(F.situacao.txt).replace(/<[^>]+>/g, "") : "";
return '<div data-hid-docs="pronto" style="border:1px solid ' + (F.situacao && F.situacao.ok ? "#2e9e5b" : "#e0a100") + ';border-radius:8px;padding:6px 10px">' +
"<div><b>Documentos gerados</b> — " + e(H) + "</div><table class=\"tbl\" style=\"margin-top:6px\"><tbody>" + G.join("") + "</tbody></table>" +
(E.avisos.length ? '<ul class="muted" style="margin:6px 0 0;font-size:12px">' + E.avisos.slice(0, 6).map(function (I) { return "<li>" + e(I) + "</li>"; }).join("") + "</ul>" : "") +
(F.links && F.links.falhos.length ? '<p class="muted" style="font-size:12px;margin:6px 0 0">' + F.links.falhos.length + " link(s) não conferido(s) saíram como texto e estão nas pendências do documento.</p>" : "") + "</div>";
}
function B(E) { var F = E.resultado, G = (F.memorial && F.memorial.nome) || "documentos"; return G.replace(/^memorial-de-calculo-/, "documentos-hidrossanitario-") + ".zip"; }
function C() {
if (!a.UI || !UI.modal) return false;
UI.modal("Gerar documentos — hidrossanitário e climatização", y(), [
{ texto: "Gerar documentos", classe: "primary", onClick: function () { D(); } },
{ texto: "Fechar", classe: "ghost", onClick: function () { try { UI.fecharModal(); } catch (F) {} } }
]);
var E = b && b.querySelector('[data-hid-docs="tela"]');
if (E) E.addEventListener("click", function (F) {
var G = F.target && F.target.closest ? F.target.closest("[data-hid-docs-pdf],[data-hid-docs-baixar]") : null; if (!G || !i.ultimo) return;
var H = i.ultimo.resultado;
if (G.hasAttribute("data-hid-docs-pdf")) { var I = H[G.getAttribute("data-hid-docs-pdf")]; if (I && I.html) n(I.html); return; }
var J = G.getAttribute("data-hid-docs-baixar").split(":"), K = i.ultimo.arquivos.filter(function (L) { return L.tipo === J[0] && L.formato === J[1]; })[0];
if (K) m(K.nome, K.dados, K.mime); else f("Esse formato não foi gerado (marque-o e gere de novo).", "aviso");
});
return true;
}
function D() {
var E = b && b.querySelector('[data-hid-docs="tela"]'); if (!E || i.ocupado) return null;
var F = z(E), G = E.querySelector('[data-hid-docs="resumo"]');
if (F.portalInvalido) { G.innerHTML = '<p class="muted" style="color:#b45309">O endereço do portal precisa começar com https:// — deixe em branco para sair sem QR.</p>'; return null; }
i.ocupado = true; G.innerHTML = '<p class="muted" data-hid-docs="gerando">Gerando os documentos…</p>';
return u(F).then(function (H) {
i.ocupado = false;
w(H);
G.innerHTML = A(H);
try { G.scrollIntoView({ block: "nearest" }); } catch (I) {}
f("Documentos gerados: " + H.arquivos.length + " arquivo(s) no .zip.", H.avisos.length ? "aviso" : "ok");
return H;
}, function (H) {
i.ocupado = false;
G.innerHTML = '<p data-hid-docs="erro" style="color:#d33a2c">Não foi possível gerar: ' + e(H && H.message ? H.message : H) + "</p>";
return null;
});
}
i.abrir = C; i.gerar = u; i.pacote = x; i.acaoGerar = D; i.abrirPdf = n; i.montarEntrada = t;
a.HidDocumentosUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
