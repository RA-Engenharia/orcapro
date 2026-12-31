/*RA:4e0ffd48b85bf6d2133a4ece6d1115c6:3f1691598f0744bd2ed10cc5ea5bc07b*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
var c = null;
function d(B) { return String(B == null ? "" : B).replace(/[&<>"']/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[C]; }); }
function e(B, C) { var D = Number(B); return isFinite(D) ? D.toFixed(C || 0).replace(".", ",") : "—"; }
function f(B) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(B); } catch (C) {} }
function g() {
if (typeof DecompressionStream === "undefined") return null;
return function (B) { var C = new DecompressionStream("deflate-raw"); return new Response(new Blob([B]).stream().pipeThrough(C)).arrayBuffer().then(function (D) { return new Uint8Array(D); }); };
}
function h(B, C) {
if (!b) return null;
var D = a.JanelasFlut;
if (D && D.abrir) { var E = D.abrir({ tipo: "qib-import", id: "qib-import-modal", titulo: B, html: C, attrCorpo: "", attrFechar: "data-qib-fechar", largura: 760 }); if (E) { i(E); return E; } }
var F = b.getElementById("qib-import-modal"); if (F && F.parentNode) F.parentNode.removeChild(F);
var G = b.createElement("div"); G.id = "qib-import-modal";
G.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
G.innerHTML = '<div role="dialog" aria-label="' + d(B) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:980px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + d(B) + '</strong><button type="button" data-qib-fechar class="btn sm">Fechar</button></div>' + C + "</div>";
G.addEventListener("click", function (H) { if (H.target === G || (H.target.hasAttribute && H.target.hasAttribute("data-qib-fechar"))) { if (G.parentNode) G.parentNode.removeChild(G); } });
b.body.appendChild(G); i(G);
return G;
}
function i(B) {
var C = B && (B.el || B.corpo || B);
if (!C || !C.addEventListener) return;
C.addEventListener("click", function (D) {
var E = D.target; if (!E || !E.getAttribute) return;
if (E.hasAttribute("data-qib-aplicar")) { q(E); }
else if (E.hasAttribute("data-qib-memorial")) { t(); }
else if (E.hasAttribute("data-qib-prancha")) { u(E); }
else if (E.hasAttribute("data-qib-pacote")) { v(E); }
else if (E.hasAttribute("data-qib-carimbo-usar")) { z(E, true); }
else if (E.hasAttribute("data-qib-carimbo-tirar")) { z(E, false); }
});
}
function j(B, C, D) {
var E = new Blob([C], { type: D || "text/html;charset=utf-8" }), F = URL.createObjectURL(E), G = b.createElement("a");
G.href = F; G.download = B; b.body.appendChild(G); G.click();
setTimeout(function () { URL.revokeObjectURL(F); if (G.parentNode) G.parentNode.removeChild(G); }, 1500);
}
function k() {
if (!b) return false;
var B = b.createElement("input"); B.type = "file"; B.accept = ".qibzip,.cad,.qib,.QIB";
B.addEventListener("change", function () { var C = B.files && B.files[0]; if (C) l(C); });
B.click();
return true;
}
function l(B) {
f("Lendo " + B.name + "…");
return B.arrayBuffer().then(function (C) {
var D = new Uint8Array(C);
if (D[0] === 0x50 && D[1] === 0x4B) return n(D, B.name);
return m(D, B.name);
}).catch(function (C) {
var D = "Não consegui ler " + B.name + ": " + (C && C.message ? C.message : C);
h("Importar QiBuilder", "<p>" + d(D) + "</p><p>Envie a <b>cópia de segurança</b> do projeto (.qibzip, menu Arquivo do QiBuilder) ou a folha com o carimbo (.cad).</p>");
f(D);
});
}
function m(B, C) {
var D = a.QibLeitor, E = D.ler(B, { so: ["TConexaoEletrica"] });
if (E.contagem.TConexaoEletrica) return Promise.resolve(o(B, null, C));
if ((E.contagem.TCadText || 0) + (E.contagem.TCadField || 0) > 0) return Promise.resolve(y(D.ler(B), C));
throw new Error("o arquivo não tem projeto elétrico nem carimbo que eu saiba ler");
}
function n(B, C) {
var D = a.QibLeitor, E = g();
if (!E) return Promise.reject(new Error("este navegador não descomprime ZIP (falta DecompressionStream); atualize o OrçaPRO ou use o Chrome/Edge"));
var F = D.zipIndice(B), G = D.zipAchar(F, D.ARQUIVOS.eletrica);
if (!G) {
var H = F.filter(function (N) { return /\.qib$/i.test(N.nome) && !/fia[cç][aã]o|arquitet|config|nomenclature|propriedades/i.test(N.nome); }).map(function (N) { return N.nome; });
return Promise.reject(new Error("a cópia de segurança não tem o projeto de fiação (Fiação.QIB)." + (H.length ? " Há " + H.join(", ") + ": o hidrossanitário do QiBuilder ainda não é lido — mande o arquivo para a RA." : "")));
}
var I = F.filter(function (N) { return /demanda.*\.html?$/i.test(N.nome); });
var J = {};
var K = Promise.resolve();
I.forEach(function (N) {
K = K.then(function () { return D.zipExtrair(B, N, E).then(function (O) { J[N.nome.split("/").pop()] = D.cp1252(O, 0, O.length); }); });
});
var L = D.zipAchar(F, D.ARQUIVOS.arquitetura), M = null;
if (L) K = K.then(function () { return D.zipExtrair(B, L, E).then(function (N) { try { M = a.QibEletrica.lerArquitetura(D.ler(N)); } catch (O) { M = null; } }); });
return K.then(function () { return D.zipExtrair(B, G, E); }).then(function (N) { var O = o(N, J, C); if (O) O.arq = M; return O; });
}
function o(B, C, D) {
var E = a.QibLeitor, F = a.QibEletrica;
var G = E.ler(B, { so: F.CLASSES }), H = F.extrair(G), I = {}, J = {};
Object.keys(C || {}).forEach(function (P) { var Q = F.lerDemandaHtml(C[P], P); if (Q && Q.quadro) { I[Q.quadro] = Q; J[Q.quadro] = Q.totalKVA; } });
var K = F.quadroDeCargas(H, J), L = F.resumo(H);
c = { M: H, qc: K, demR: I, nome: D, resumo: L };
var M = 0, N = 0;
K.forEach(function (P) { P.linhas.forEach(function (Q) { Q.problemas.forEach(function (R) { if (R.nivel === "erro") M++; else N++; }); }); });
var O = '<div data-qib="eletrico"><p>Lido de <b>' + d(D) + "</b>: " + L.pavimentos + " pavimento(s), quadros <b>" + d(L.quadros.join(", ")) + "</b>, <b>" + L.circuitos +
"</b> circuitos terminais, <b>" + (L.pontos.luz || 0) + "</b> pontos de luz, <b>" + (L.pontos.tomada || 0) + "</b> tomadas/força, <b>" + (L.pontos.comando || 0) + "</b> comandos, " +
e(L.eletrodutos_m, 1) + " m de eletroduto e " + e(L.eletrocalhas_m, 1) + " m de eletrocalha.</p>";
O += '<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th>Quadro</th><th>Alimentado por</th><th>Circuitos</th><th>Instalada (VA)</th><th>Demanda (kVA)</th><th>R / S / T (W)</th></tr></thead><tbody>' +
K.map(function (P) {
return "<tr><td>" + d(P.quadro) + "</td><td>" + d(P.alimentadoPor || "—") + "</td><td>" + P.linhas.length + "</td><td>" + e(P.total.va) + "</td><td>" + (P.demanda ? e(P.demanda.demandaKVA, 2) : "—") +
"</td><td>" + e(P.total.R) + " / " + e(P.total.S) + " / " + e(P.total.T) + "</td></tr>";
}).join("") + "</tbody></table>";
O += "<p><b>Conferência do OrçaPRO:</b> " + M + " não conformidade(s), " + N + " aviso(s) — detalhe no memorial.</p>";
if (H.avisos.length) O += '<ul style="margin:0 0 0 18px">' + H.avisos.slice(0, 8).map(function (P) { return "<li>" + d(P) + "</li>"; }).join("") + "</ul>";
if (!Object.keys(J).length) O += "<p><b>Sem os relatórios de demanda</b> do QiBuilder: os alimentadores não serão conferidos pela demanda.</p>";
O += '<p style="margin:10px 0 0"><label>I<sub>cc</sub> presumida no ponto de entrega (kA): <input type="number" step="0.1" min="0" data-qib-icc placeholder="da concessionária" style="width:120px"></label>' +
' <span style="font-size:11.5px">vazio = capacidade de interrupção dos disjuntores não conferida</span></p>';
O += '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-qib-aplicar>Colocar no modelo</button>' +
'<button type="button" class="btn sm" data-qib-memorial>Baixar memorial de cálculo</button>' +
'<button type="button" class="btn sm" data-qib-prancha>Gerar prancha elétrica (PDF)</button>' +
'<button type="button" class="btn sm" data-qib-pacote>Gerar documentos (pacote .zip)</button></div>' +
'<p style="font-size:11.5px;margin-top:8px">O dimensionamento é o do QiBuilder; o OrçaPRO refaz as somas, confere I<sub>B</sub> ≤ I<sub>n</sub> e a seção mínima, e lê a queda de tensão do QiBuilder e confere o limite de 4 % nos circuitos terminais. Memorial, quadro de cargas e prancha saem destes dados (não dependem dos ambientes); a prancha leva por baixo a arquitetura que vem no próprio .qibzip.</p></div>';
h("Importar QiBuilder — projeto elétrico", O);
f("QiBuilder: " + L.circuitos + " circuitos e " + ((L.pontos.luz || 0) + (L.pontos.tomada || 0)) + " pontos lidos.");
return c;
}
function p(B, C, D) {
var E = a.BimEdit, F = E && E.achatar ? E.achatar(B) : B, G = {}, H = {};
(B || []).forEach(function (I) {
if (!I || I.op !== "lote" || I.origem !== "qibuilder" || !D || String(I.pedido || "").indexOf("(" + D + ")") < 0) return;
(E && E.achatar ? E.achatar([I]) : (I.ops || [])).forEach(function (J) { if (J && typeof J.id === "string" && J.id.indexOf("qib-") === 0 && J.id.indexOf("qib-arq") !== 0) H[J.id] = 1; });
});
F.forEach(function (I) {
if (!I || typeof I.id !== "string" || I.id.indexOf("qib-") !== 0) return;
if (I.op === "apagar") delete G[I.id]; else G[I.id] = 1;
});
return Object.keys(G).filter(function (I) { return C == null || I.indexOf(C) === 0 || H[I]; });
}
function q(B) {
var C = a.BIM, D = a.QibEletrica;
if (!c) return;
if (!C || !C.editarLote || !C.editarOps) { f("Abra o modelo (BIM) para colocar o projeto importado."); return; }
var E = D.prefixoArquivo(c.nome), F = D.paraOps(c.M, { prefixo: E }), G = p(C.editarOps() || [], E, c.nome).map(function (I) { return { op: "apagar", id: I }; });
var H = !!C.editarLote({ op: "lote", id: "lote-qibuilder-" + Date.now(), origem: "qibuilder", pedido: "Importar projeto elétrico do QiBuilder (" + c.nome + ")", ops: G.concat(F.ops) });
c.pendencias = F.pendencias;
if (B) B.textContent = H ? "No modelo ✓" : "Não aplicou";
f(H ? "Projeto do QiBuilder no modelo: " + F.ops.length + " elemento(s)" + (G.length ? " (substituiu " + G.length + " da importação anterior)" : "") + ". Ctrl+Z desfaz." :
"O editor recusou o lote do QiBuilder.");
}
function r() {
var B = { data: new Date().toLocaleDateString("pt-BR"), arquivo: c ? c.nome : "" };
try { var C = a.Empresa, D = C && C.dados ? C.dados() : {}; B.responsavel = D.responsavel || ""; B.registro = D.crea ? "CREA " + D.crea : ""; B.empresa = D.nome || ""; } catch (E) {}
return B;
}
function s() {
var B = typeof document !== "undefined" ? document.querySelector("[data-qib-icc]") : null, C = B ? String(B.value || "").replace(",", ".") : "";
if (c) c.iccEntregaKA = C !== "" && isFinite(+C) && +C > 0 ? +C : null;
return c ? c.iccEntregaKA : null;
}
function t() {
if (!c) return;
var B = a.QibDocs, C = c.pendencias || a.QibEletrica.paraOps(c.M).pendencias;
var D = B.memorial(c.M, c.qc, c.demR, r(), C, { iccEntregaKA: s(), arq: c.arq || null });
if (!D) { f("Memorial não gerado: o motor do memorial (js/elememorial.js) não carregou."); return; }
j("Memorial de cálculo elétrico - " + String(c.nome || "QiBuilder").replace(/\.[^.]+$/, "") + ".html", D);
f("Memorial baixado (abra no navegador e use Imprimir → Salvar como PDF).");
}
function u(B) {
var C = a.ElePranchaRef, D = a.ElePranchas;
if (!c || !C || !D) { f("Motor de prancha não carregado."); return null; }
var E = r(), F = C.deQiBuilder(c.M, c.qc, { arq: c.arq || null });
var G = C.gerar(F, { obra: E.obra || "", responsavel: E.responsavel, registro: E.registro, empresa: E.empresa, data: E.data });
if (!G.ok) { f("Prancha não gerada: " + G.avisos.join(" ")); return G; }
var H = D.exportar(G, "pdf");
if (!H) { f("Não consegui montar o PDF da prancha."); return G; }
j("Projeto elétrico - " + String(c.nome || "QiBuilder").replace(/\.[^.]+$/, "") + ".pdf", H, "application/pdf");
if (B) B.textContent = "Prancha baixada ✓ (" + G.folhas.length + " folha" + (G.folhas.length > 1 ? "s" : "") + ")";
var I = G.verificacao ? G.verificacao.sobreposicoes : 0;
f("Prancha elétrica: " + G.folhas.length + " folha(s), " + I + " texto(s) sobreposto(s)" + (G.avisos.length ? " · " + G.avisos.slice(0, 2).join(" · ") : "") + (c.arq ? "" : " · sem a arquitetura do QiBuilder no arquivo"));
c.prancha = G;
return G;
}
function v(B) {
var C = a.QibDocs, D = a.Docx;
if (!c || !C || !C.pacote || !D || !D.zip) { f("Motores do pacote não carregados."); return null; }
var E = r(), F = c.pendencias || a.QibEletrica.paraOps(c.M).pendencias;
if (B) { B.disabled = true; B.textContent = "Gerando…"; }
f("Gerando o pacote do projeto elétrico…");
var G = new Promise(function (H) {
var I = a.ExcelOrc;
if (a.ExcelJS || !I || !I.ensureExcelJS) { H(); return; }
var J = setTimeout(H, 20000);
I.ensureExcelJS(function () { clearTimeout(J); H(); });
});
return G.then(function () { return C.pacote(c.M, c.qc, c.demR, E, F, { arq: c.arq || null, iccEntregaKA: s(), ExcelJS: a.ExcelJS }); }).then(function (H) {
var I = D.zip(H.arquivos.map(function (J) { return { nome: J.nome, dados: J.dados }; }));
j(H.base + ".zip", I, "application/zip");
if (B) { B.disabled = false; B.textContent = "Pacote baixado ✓ (" + H.arquivos.length + " arquivos)"; }
f("Pacote: " + H.arquivos.map(function (J) { return J.nome; }).join(", ") + (H.avisos.length ? " · " + H.avisos.join(" · ") : ""));
c.pacote = { arquivos: H.arquivos.map(function (J) { return J.nome; }), avisos: H.avisos, folhas: H.prancha ? H.prancha.folhas.length : 0 };
return H;
}, function (H) { if (B) { B.disabled = false; B.textContent = "Gerar documentos (pacote .zip)"; } f("Pacote não gerado: " + (H && H.message ? H.message : H)); return null; });
}
var w = null;
function x(B) {
var C = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ' + (B.w + 4) + " " + (B.h + 4) + '" style="width:100%;max-height:60vh;background:#fff;border:1px solid #ccc" font-family="Arial">'];
B.faixas.forEach(function (D) { C.push('<rect x="' + D.x + '" y="' + D.y + '" width="' + D.w + '" height="' + D.h + '" fill="#e8e8e8" stroke="#111" stroke-width=".2"/>'); });
B.linhas.forEach(function (D) { C.push('<line x1="' + D.x1 + '" y1="' + D.y1 + '" x2="' + D.x2 + '" y2="' + D.y2 + '" stroke="#111" stroke-width="' + D.pena + '"/>'); });
if (B.logo && B.logoImagem) C.push('<image href="' + B.logoImagem + '" x="' + B.logo.x + '" y="' + B.logo.y + '" width="' + B.logo.w + '" height="' + B.logo.h + '" preserveAspectRatio="xMidYMid meet"/>');
B.textos.forEach(function (D) {
var E = a.QibCarimbo.quebrar(D.campo ? "[" + D.campo + "]" : D.s, D.h, D.largura || 0), F = D.va === 2 ? D.y + D.h : D.y;
E.forEach(function (G, H) { C.push('<text x="' + D.x + '" y="' + (F + H * D.h * 1.6) + '" font-size="' + (D.h / 0.716) + '" fill="' + (D.campo ? "#0a5bd8" : "#111") + '"' + (D.al === "C" ? ' text-anchor="middle"' : "") + ">" + d(G) + "</text>"); });
});
C.push("</svg>");
return C.join("");
}
function y(B, C) {
var D = a.QibCarimbo.extrair(B, { nome: "Carimbo de " + String(C).replace(/\.[^.]+$/, "") });
w = D;
var E = D.textos.filter(function (H) { return H.campo; }).map(function (H) { return H.campo; });
var F = a.Empresa && a.Empresa.carimboConta ? a.Empresa.carimboConta() : null;
var G = '<div data-qib="carimbo"><p>Carimbo lido de <b>' + d(C) + "</b>: coluna de " + e(D.w, 0) + " × " + e(D.h, 0) + " mm (folha " + e(D.papel.w, 0) + " × " + e(D.papel.h, 0) + " mm), " +
D.linhas.length + " linhas, " + D.textos.length + " textos. Em <span style=\"color:#0a5bd8\">azul</span>, os campos que o OrçaPRO preenche em cada prancha: " + d(E.join(", ")) + ".</p>" +
x(D) +
'<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-qib-carimbo-usar>Usar este carimbo nas pranchas</button>' +
(F ? '<button type="button" class="btn sm" data-qib-carimbo-tirar>Voltar ao carimbo padrão</button>' : "") + "</div>" +
'<p style="font-size:11.5px;margin-top:8px">Vale para todas as pranchas desta conta em folha deitada (paisagem); em pé continua o carimbo padrão. O carimbo fica no cadastro da empresa (⚙ Empresa).' +
(D.logoImagem ? " O logo vai junto com o carimbo." : "") + "</p></div>";
h("Importar QiBuilder — carimbo", G);
return D;
}
function z(B, C) {
var D = a.Empresa;
if (!D || !D.salvarCarimboConta) { f("Cadastro da empresa indisponível."); return; }
if (C && w) {
D.salvarCarimboConta(w);
if (B) B.textContent = "Carimbo em uso ✓";
f("Carimbo do escritório gravado: as próximas pranchas saem com ele.");
} else if (!C) {
D.salvarCarimboConta(null);
if (B) B.textContent = "Carimbo padrão ✓";
f("Pranchas de volta ao carimbo padrão.");
}
}
var A = {
registrar: function (B) {
var C = a.BimRibbon; if (!C || !B || !a.QibLeitor) return false;
C.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [
{ id: "qib-importar", rotulo: "Importar\nQiBuilder", icone: "mais", grande: true,
dica: "Lê a cópia de segurança do QiBuilder (.qibzip): pontos, caixas, eletrodutos, eletrocalhas, circuitos e quadros entram no modelo, com quadro de cargas e memorial. A folha .cad traz o carimbo do escritório." }
]);
B["qib-importar"] = function () { return k(); };
return true;
},
abrir: k, processar: l, montarEletrico: o, montarCarimbo: y, ultimo: function () { return c; }, idsImportados: p, aplicar: q, baixarPrancha: u, baixarPacote: v
};
a.QibImportUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : this);
