/*RA:19ae3bd9656af1960ad667a876fc4efb:e9f4287b19eae2896532c714d09f55af*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
var c = null;
function d(E) { return String(E == null ? "" : E).replace(/[&<>"']/g, function (F) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[F]; }); }
function e(E, F) { var G = Number(E); return isFinite(G) ? G.toFixed(F || 0).replace(".", ",") : "—"; }
function f(E) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(E); } catch (F) {} }
function g() {
if (typeof DecompressionStream === "undefined") return null;
return function (E) { var F = new DecompressionStream("deflate-raw"); return new Response(new Blob([E]).stream().pipeThrough(F)).arrayBuffer().then(function (G) { return new Uint8Array(G); }); };
}
function h(E, F) {
if (!b) return null;
var G = a.JanelasFlut;
if (G && G.abrir) { var H = G.abrir({ tipo: "qib-import", id: "qib-import-modal", titulo: E, html: F, attrCorpo: "", attrFechar: "data-qib-fechar", largura: 760 }); if (H) { i(H); return H; } }
var I = b.getElementById("qib-import-modal"); if (I && I.parentNode) I.parentNode.removeChild(I);
var J = b.createElement("div"); J.id = "qib-import-modal";
J.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
J.innerHTML = '<div role="dialog" aria-label="' + d(E) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:980px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + d(E) + '</strong><button type="button" data-qib-fechar class="btn sm">Fechar</button></div>' + F + "</div>";
J.addEventListener("click", function (K) { if (K.target === J || (K.target.hasAttribute && K.target.hasAttribute("data-qib-fechar"))) { if (J.parentNode) J.parentNode.removeChild(J); } });
b.body.appendChild(J); i(J);
return J;
}
function i(E) {
var F = E && (E.el || E.corpo || E);
if (!F || !F.addEventListener) return;
F.addEventListener("click", function (G) {
var H = G.target; if (!H || !H.getAttribute) return;
if (H.hasAttribute("data-qib-aplicar")) { q(H); }
else if (H.hasAttribute("data-qib-memorial")) { t(); }
else if (H.hasAttribute("data-qib-prancha")) { u(H); }
else if (H.hasAttribute("data-qib-pacote")) { v(H); }
else if (H.hasAttribute("data-qib-carimbo-usar")) { C(H, true); }
else if (H.hasAttribute("data-qib-carimbo-tirar")) { C(H, false); }
});
}
function j(E, F, G) {
var H = new Blob([F], { type: G || "text/html;charset=utf-8" }), I = URL.createObjectURL(H), J = b.createElement("a");
J.href = I; J.download = E; b.body.appendChild(J); J.click();
setTimeout(function () { URL.revokeObjectURL(I); if (J.parentNode) J.parentNode.removeChild(J); }, 1500);
}
function k() {
if (!b) return false;
var E = b.createElement("input"); E.type = "file"; E.accept = ".qibzip,.cad,.qib,.QIB";
E.addEventListener("change", function () { var F = E.files && E.files[0]; if (F) l(F); });
E.click();
return true;
}
function l(E) {
f("Lendo " + E.name + "…");
return E.arrayBuffer().then(function (F) {
var G = new Uint8Array(F);
if (G[0] === 0x50 && G[1] === 0x4B) return n(G, E.name);
return m(G, E.name);
}).catch(function (F) {
var G = "Não consegui ler " + E.name + ": " + (F && F.message ? F.message : F);
h("Importar QiBuilder", "<p>" + d(G) + "</p><p>Envie a <b>cópia de segurança</b> do projeto (.qibzip, menu Arquivo do QiBuilder) ou a folha com o carimbo (.cad).</p>");
f(G);
});
}
function m(E, F) {
var G = a.QibLeitor, H = G.ler(E, { so: ["TConexaoEletrica"] });
if (H.contagem.TConexaoEletrica) return Promise.resolve(o(E, null, F));
if ((H.contagem.TCadText || 0) + (H.contagem.TCadField || 0) > 0) return Promise.resolve(y(G.ler(E), F));
throw new Error("o arquivo não tem projeto elétrico nem carimbo que eu saiba ler");
}
function n(E, F) {
var G = a.QibLeitor, H = g();
if (!H) return Promise.reject(new Error("este navegador não descomprime ZIP (falta DecompressionStream); atualize o OrçaPRO ou use o Chrome/Edge"));
var I = G.zipIndice(E), J = G.zipAchar(I, G.ARQUIVOS.eletrica);
if (!J) {
var K = I.filter(function (Q) { return /\.qib$/i.test(Q.nome) && !/fia[cç][aã]o|arquitet|config|nomenclature|propriedades/i.test(Q.nome); }).map(function (Q) { return Q.nome; });
return Promise.reject(new Error("a cópia de segurança não tem o projeto de fiação (Fiação.QIB)." + (K.length ? " Há " + K.join(", ") + ": o hidrossanitário do QiBuilder ainda não é lido — mande o arquivo para a RA." : "")));
}
var L = I.filter(function (Q) { return /demanda.*\.html?$/i.test(Q.nome); });
var M = {};
var N = Promise.resolve();
L.forEach(function (Q) {
N = N.then(function () { return G.zipExtrair(E, Q, H).then(function (R) { M[Q.nome.split("/").pop()] = G.cp1252(R, 0, R.length); }); });
});
var O = G.zipAchar(I, G.ARQUIVOS.arquitetura), P = null;
if (O) N = N.then(function () { return G.zipExtrair(E, O, H).then(function (Q) { try { P = a.QibEletrica.lerArquitetura(G.ler(Q)); } catch (R) { P = null; } }); });
return N.then(function () { return G.zipExtrair(E, J, H); }).then(function (Q) { var R = o(Q, M, F); if (R) R.arq = P; return R; });
}
function o(E, F, G) {
var H = a.QibLeitor, I = a.QibEletrica;
var J = H.ler(E, { so: I.CLASSES }), K = I.extrair(J), L = {}, M = {};
Object.keys(F || {}).forEach(function (S) { var T = I.lerDemandaHtml(F[S], S); if (T && T.quadro) { L[T.quadro] = T; M[T.quadro] = T.totalKVA; } });
var N = I.quadroDeCargas(K, M), O = I.resumo(K);
c = { M: K, qc: N, demR: L, nome: G, resumo: O };
var P = 0, Q = 0;
N.forEach(function (S) { S.linhas.forEach(function (T) { T.problemas.forEach(function (U) { if (U.nivel === "erro") P++; else Q++; }); }); });
var R = '<div data-qib="eletrico"><p>Lido de <b>' + d(G) + "</b>: " + O.pavimentos + " pavimento(s), quadros <b>" + d(O.quadros.join(", ")) + "</b>, <b>" + O.circuitos +
"</b> circuitos terminais, <b>" + (O.pontos.luz || 0) + "</b> pontos de luz, <b>" + (O.pontos.tomada || 0) + "</b> tomadas/força, <b>" + (O.pontos.comando || 0) + "</b> comandos, " +
e(O.eletrodutos_m, 1) + " m de eletroduto e " + e(O.eletrocalhas_m, 1) + " m de eletrocalha.</p>";
R += '<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th>Quadro</th><th>Alimentado por</th><th>Circuitos</th><th>Instalada (VA)</th><th>Demanda (kVA)</th><th>R / S / T (W)</th></tr></thead><tbody>' +
N.map(function (S) {
return "<tr><td>" + d(S.quadro) + "</td><td>" + d(S.alimentadoPor || "—") + "</td><td>" + S.linhas.length + "</td><td>" + e(S.total.va) + "</td><td>" + (S.demanda ? e(S.demanda.demandaKVA, 2) : "—") +
"</td><td>" + e(S.total.R) + " / " + e(S.total.S) + " / " + e(S.total.T) + "</td></tr>";
}).join("") + "</tbody></table>";
R += "<p><b>Conferência do OrçaPRO:</b> " + P + " não conformidade(s), " + Q + " aviso(s) — detalhe no memorial.</p>";
if (K.avisos.length) R += '<ul style="margin:0 0 0 18px">' + K.avisos.slice(0, 8).map(function (S) { return "<li>" + d(S) + "</li>"; }).join("") + "</ul>";
if (!Object.keys(M).length) R += "<p><b>Sem os relatórios de demanda</b> do QiBuilder: os alimentadores não serão conferidos pela demanda.</p>";
R += '<p style="margin:10px 0 0"><label>I<sub>cc</sub> presumida no ponto de entrega (kA): <input type="number" step="0.1" min="0" data-qib-icc placeholder="da concessionária" style="width:120px"></label>' +
' <span style="font-size:11.5px">vazio = capacidade de interrupção dos disjuntores não conferida</span></p>';
R += '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-qib-aplicar>Colocar no modelo</button>' +
'<button type="button" class="btn sm" data-qib-memorial>Baixar memorial de cálculo</button>' +
'<button type="button" class="btn sm" data-qib-prancha>Gerar prancha elétrica (PDF)</button>' +
'<button type="button" class="btn sm" data-qib-pacote>Gerar documentos (pacote .zip)</button></div>' +
'<p style="font-size:11.5px;margin-top:8px">O dimensionamento é o do QiBuilder; o OrçaPRO refaz as somas, confere I<sub>B</sub> ≤ I<sub>n</sub> e a seção mínima, e lê a queda de tensão do QiBuilder e confere o limite de 4 % nos circuitos terminais. Memorial, quadro de cargas e prancha saem destes dados (não dependem dos ambientes); a prancha leva por baixo a arquitetura que vem no próprio .qibzip.</p></div>';
h("Importar QiBuilder — projeto elétrico", R);
f("QiBuilder: " + O.circuitos + " circuitos e " + ((O.pontos.luz || 0) + (O.pontos.tomada || 0)) + " pontos lidos.");
return c;
}
function p(E, F, G) {
var H = a.BimEdit, I = H && H.achatar ? H.achatar(E) : E, J = {}, K = {};
(E || []).forEach(function (L) {
if (!L || L.op !== "lote" || L.origem !== "qibuilder" || !G || String(L.pedido || "").indexOf("(" + G + ")") < 0) return;
(H && H.achatar ? H.achatar([L]) : (L.ops || [])).forEach(function (M) { if (M && typeof M.id === "string" && M.id.indexOf("qib-") === 0 && M.id.indexOf("qib-arq") !== 0) K[M.id] = 1; });
});
I.forEach(function (L) {
if (!L || typeof L.id !== "string" || L.id.indexOf("qib-") !== 0) return;
if (L.op === "apagar") delete J[L.id]; else J[L.id] = 1;
});
return Object.keys(J).filter(function (L) { return F == null || L.indexOf(F) === 0 || K[L]; });
}
function q(E) {
var F = a.BIM, G = a.QibEletrica;
if (!c) return;
if (!F || !F.editarLote || !F.editarOps) { f("Abra o modelo (BIM) para colocar o projeto importado."); return; }
var H = G.prefixoArquivo(c.nome), I = G.paraOps(c.M, { prefixo: H }), J = p(F.editarOps() || [], H, c.nome).map(function (L) { return { op: "apagar", id: L }; });
var K = !!F.editarLote({ op: "lote", id: "lote-qibuilder-" + Date.now(), origem: "qibuilder", pedido: "Importar projeto elétrico do QiBuilder (" + c.nome + ")", ops: J.concat(I.ops) });
c.pendencias = I.pendencias;
if (E) E.textContent = K ? "No modelo ✓" : "Não aplicou";
f(K ? "Projeto do QiBuilder no modelo: " + I.ops.length + " elemento(s)" + (J.length ? " (substituiu " + J.length + " da importação anterior)" : "") + ". Ctrl+Z desfaz." :
"O editor recusou o lote do QiBuilder.");
}
function r() {
var E = { data: new Date().toLocaleDateString("pt-BR"), arquivo: c ? c.nome : "" };
try { var F = a.Empresa, G = F && F.dados ? F.dados() : {}; E.responsavel = G.responsavel || ""; E.registro = G.crea ? "CREA " + G.crea : ""; E.empresa = G.nome || ""; } catch (H) {}
return E;
}
function s() {
var E = typeof document !== "undefined" ? document.querySelector("[data-qib-icc]") : null, F = E ? String(E.value || "").replace(",", ".") : "";
if (c) c.iccEntregaKA = F !== "" && isFinite(+F) && +F > 0 ? +F : null;
return c ? c.iccEntregaKA : null;
}
function t() {
if (!c) return;
var E = a.QibDocs, F = c.pendencias || a.QibEletrica.paraOps(c.M).pendencias;
var G = E.memorial(c.M, c.qc, c.demR, r(), F, { iccEntregaKA: s(), arq: c.arq || null });
if (!G) { f("Memorial não gerado: o motor do memorial (js/elememorial.js) não carregou."); return; }
j("Memorial de cálculo elétrico - " + String(c.nome || "QiBuilder").replace(/\.[^.]+$/, "") + ".html", G);
f("Memorial baixado (abra no navegador e use Imprimir → Salvar como PDF).");
}
function u(E) {
var F = a.ElePranchaRef, G = a.ElePranchas;
if (!c || !F || !G) { f("Motor de prancha não carregado."); return null; }
var H = r(), I = F.deQiBuilder(c.M, c.qc, { arq: c.arq || null });
var J = F.gerar(I, { obra: H.obra || "", responsavel: H.responsavel, registro: H.registro, empresa: H.empresa, data: H.data });
if (!J.ok) { f("Prancha não gerada: " + J.avisos.join(" ")); return J; }
var K = G.exportar(J, "pdf");
if (!K) { f("Não consegui montar o PDF da prancha."); return J; }
j("Projeto elétrico - " + String(c.nome || "QiBuilder").replace(/\.[^.]+$/, "") + ".pdf", K, "application/pdf");
if (E) E.textContent = "Prancha baixada ✓ (" + J.folhas.length + " folha" + (J.folhas.length > 1 ? "s" : "") + ")";
var L = J.verificacao ? J.verificacao.sobreposicoes : 0;
f("Prancha elétrica: " + J.folhas.length + " folha(s), " + L + " texto(s) sobreposto(s)" + (J.avisos.length ? " · " + J.avisos.slice(0, 2).join(" · ") : "") + (c.arq ? "" : " · sem a arquitetura do QiBuilder no arquivo"));
c.prancha = J;
return J;
}
function v(E) {
var F = a.QibDocs, G = a.Docx;
if (!c || !F || !F.pacote || !G || !G.zip) { f("Motores do pacote não carregados."); return null; }
var H = r(), I = c.pendencias || a.QibEletrica.paraOps(c.M).pendencias;
if (E) { E.disabled = true; E.textContent = "Gerando…"; }
f("Gerando o pacote do projeto elétrico…");
var J = new Promise(function (K) {
var L = a.ExcelOrc;
if (a.ExcelJS || !L || !L.ensureExcelJS) { K(); return; }
var M = setTimeout(K, 20000);
L.ensureExcelJS(function () { clearTimeout(M); K(); });
});
return J.then(function () { return F.pacote(c.M, c.qc, c.demR, H, I, { arq: c.arq || null, iccEntregaKA: s(), ExcelJS: a.ExcelJS }); }).then(function (K) {
var L = G.zip(K.arquivos.map(function (M) { return { nome: M.nome, dados: M.dados }; }));
j(K.base + ".zip", L, "application/zip");
if (E) { E.disabled = false; E.textContent = "Pacote baixado ✓ (" + K.arquivos.length + " arquivos)"; }
f("Pacote: " + K.arquivos.map(function (M) { return M.nome; }).join(", ") + (K.avisos.length ? " · " + K.avisos.join(" · ") : ""));
c.pacote = { arquivos: K.arquivos.map(function (M) { return M.nome; }), avisos: K.avisos, folhas: K.prancha ? K.prancha.folhas.length : 0 };
return K;
}, function (K) { if (E) { E.disabled = false; E.textContent = "Gerar documentos (pacote .zip)"; } f("Pacote não gerado: " + (K && K.message ? K.message : K)); return null; });
}
var w = null;
function x(E) {
var F = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ' + (E.w + 4) + " " + (E.h + 4) + '" style="width:100%;max-height:60vh;background:#fff;border:1px solid #ccc" font-family="Arial">'];
E.faixas.forEach(function (G) { F.push('<rect x="' + G.x + '" y="' + G.y + '" width="' + G.w + '" height="' + G.h + '" fill="#e8e8e8" stroke="#111" stroke-width=".2"/>'); });
E.linhas.forEach(function (G) { F.push('<line x1="' + G.x1 + '" y1="' + G.y1 + '" x2="' + G.x2 + '" y2="' + G.y2 + '" stroke="#111" stroke-width="' + G.pena + '"/>'); });
if (E.logo && E.logoImagem) F.push('<image href="' + E.logoImagem + '" x="' + E.logo.x + '" y="' + E.logo.y + '" width="' + E.logo.w + '" height="' + E.logo.h + '" preserveAspectRatio="xMidYMid meet"/>');
E.textos.forEach(function (G) {
var H = a.QibCarimbo.quebrar(G.campo ? "[" + G.campo + "]" : G.s, G.h, G.largura || 0), I = G.va === 2 ? G.y + G.h : G.y;
H.forEach(function (J, K) { F.push('<text x="' + G.x + '" y="' + (I + K * G.h * 1.6) + '" font-size="' + (G.h / 0.716) + '" fill="' + (G.campo ? "#0a5bd8" : "#111") + '"' + (G.al === "C" ? ' text-anchor="middle"' : "") + ">" + d(J) + "</text>"); });
});
F.push("</svg>");
return F.join("");
}
function y(E, F) {
return B(a.QibCarimbo.extrair(E, { nome: "Carimbo de " + String(F).replace(/\.[^.]+$/, "") }), F, "Importar QiBuilder — carimbo");
}
function z() {
if (!b) return false;
var E = b.createElement("input"); E.type = "file"; E.accept = ".json,.cad";
E.addEventListener("change", function () { var F = E.files && E.files[0]; if (F) A(F); });
E.click();
return true;
}
function A(E) {
if (!/\.json$/i.test(E.name)) return l(E);
f("Lendo " + E.name + "…");
return E.text().then(function (F) { return B(a.QibCarimbo.deArquivo(F), E.name, "Carregar carimbo"); }).then(null, function (F) {
w = null;
var G = F && F.message ? F.message : String(F); f("Carimbo não carregado: " + G);
h("Carregar carimbo", "<p>" + d(G) + "</p><p>O carimbo que está em uso não mudou.</p>");
return null;
});
}
function B(E, F, G) {
w = E;
var H = E.textos.filter(function (K) { return K.campo; }).map(function (K) { return K.campo; });
var I = a.Empresa && a.Empresa.carimboConta ? a.Empresa.carimboConta() : null;
var J = '<div data-qib="carimbo"><p>Carimbo lido de <b>' + d(F) + "</b>: coluna de " + e(E.w, 0) + " × " + e(E.h, 0) + " mm (folha " + e(E.papel.w, 0) + " × " + e(E.papel.h, 0) + " mm), " +
E.linhas.length + " linhas, " + E.textos.length + " textos. Em <span style=\"color:#0a5bd8\">azul</span>, os campos que o OrçaPRO preenche em cada prancha: " + d(H.join(", ")) + ".</p>" +
x(E) +
'<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-qib-carimbo-usar>Usar este carimbo nas pranchas</button>' +
(I ? '<button type="button" class="btn sm" data-qib-carimbo-tirar>Voltar ao carimbo padrão</button>' : "") + "</div>" +
'<p style="font-size:11.5px;margin-top:8px">Vale para todas as pranchas desta conta em folha deitada (paisagem); em pé continua o carimbo padrão. O carimbo fica no cadastro da empresa (⚙ Empresa).' +
(E.logoImagem ? " O logo vai junto com o carimbo." : "") + "</p></div>";
h(G, J);
return E;
}
function C(E, F) {
var G = a.Empresa;
if (!G || !G.salvarCarimboConta) { f("Cadastro da empresa indisponível."); return; }
if (F && w) {
G.salvarCarimboConta(w);
if (E) E.textContent = "Carimbo em uso ✓";
f("Carimbo do escritório gravado: as próximas pranchas saem com ele.");
} else if (!F) {
G.salvarCarimboConta(null);
if (E) E.textContent = "Carimbo padrão ✓";
f("Pranchas de volta ao carimbo padrão.");
}
}
var D = {
registrar: function (E) {
var F = a.BimRibbon; if (!F || !E || !a.QibLeitor) return false;
F.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [
{ id: "qib-importar", rotulo: "Importar\nQiBuilder", icone: "mais", grande: true,
dica: "Lê a cópia de segurança do QiBuilder (.qibzip): pontos, caixas, eletrodutos, eletrocalhas, circuitos e quadros entram no modelo, com quadro de cargas e memorial. A folha .cad traz o carimbo do escritório." },
{ id: "carimbo-carregar", rotulo: "Carregar\ncarimbo", icone: "mais", grande: true,
dica: "Põe nas pranchas o carimbo do escritório ou do arquiteto: escolha o arquivo do carimbo (.json) ou a folha do QiBuilder (.cad), confira a prévia e clique Usar este carimbo. Vale para as pranchas desta conta, no PDF e no DXF." }
]);
E["qib-importar"] = function () { return k(); };
E["carimbo-carregar"] = function () { return z(); };
return true;
},
abrir: k, processar: l, montarEletrico: o, montarCarimbo: y, processarCarimbo: A, ultimo: function () { return c; }, idsImportados: p, aplicar: q, baixarPrancha: u, baixarPacote: v
};
a.QibImportUI = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : this);
