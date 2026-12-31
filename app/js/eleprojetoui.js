/*RA:558ebcab38af64860d5c1ba33e6c269f:e65075d706941ccbf1b515eca0604db2*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c(G) { return Array.isArray(G) ? G : []; }
function d(G) { return String(G == null ? "" : G).replace(/[&<>"']/g, function (H) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[H]; }); }
function e(G) { var H = Number(G); return isFinite(H) ? H.toFixed(1).replace(".", ",") : "—"; }
function f(G) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(G); } catch (H) {} }
var g = "O projeto elétrico faz parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function h() { try { var G = a.BimDisciplinas; return !(G && typeof G.trancada === "function" && G.trancada("eletrica")); } catch (H) { return true; } }
function i(G) { try { var H = a.localStorage && a.localStorage.getItem(G); return H ? JSON.parse(H) || {} : {}; } catch (I) { return {}; } }
function j() { var G = i("raerp:bim:eletrica-criterios"), H = (function () { var K = a.EleCircuitos, L = ""; try { L = String((a.Gestao && a.Gestao._bimSel) || ""); } catch (M) {} return K && K.criteriosGravados ? K.criteriosGravados(L) : i("raerp:bim:eletrica-circuitos-criterios"); })(), I = {}, J; for (J in G) I[J] = G[J]; for (J in H) I[J] = H[J]; if (a.EleAparelhos && a.EleAparelhos.noCriterio) a.EleAparelhos.noCriterio(I); else if (a.EleAparelhos && a.EleAparelhos.cfg && a.EleAparelhos.cfg.mobiliario === false) I.mobiliario = false; return I; }
function k() { var G = a.BIM; return G && G.familiaAvaliar ? function (H, I, J) { return G.familiaAvaliar(H, I, J); } : null; }
function l(G, H) {
if (!b) return null;
var I = a.JanelasFlut; if (I && I.abrir) { var J = I.abrir({ tipo: "ele-proj", id: "ele-proj-modal", titulo: G, html: H, attrCorpo: "", attrFechar: "data-ele-proj-fechar", largura: 600 }); if (J) J.addEventListener("click", function (O) { var P = O.target; if (!P || !P.hasAttribute) return; if (P.hasAttribute("data-ele-proj-docs")) { I.fechar(J); if (a.EleDocumentosUI && a.EleDocumentosUI.abrir) a.EleDocumentosUI.abrir(); return; } if (P.hasAttribute("data-ele-proj-fiacao")) { m(true); P.textContent = "Fiação ligada"; } }); if (J) return J; }
var K = b.getElementById("ele-proj-modal"); if (K && K.parentNode) K.parentNode.removeChild(K);
var L = b.createElement("div"); L.id = "ele-proj-modal";
L.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
L.innerHTML = '<div role="dialog" aria-label="' + d(G) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:900px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + d(G) + '</strong><button type="button" data-ele-proj-fechar class="btn sm">Fechar</button></div>' + H + "</div>";
function M() { if (L.parentNode) L.parentNode.removeChild(L); b.removeEventListener("keydown", N, true); }
function N(O) { if (O && (O.key === "Escape" || O.keyCode === 27)) M(); }
L.addEventListener("click", function (O) {
var P = O.target; if (!P) return;
if (P === L || (P.hasAttribute && P.hasAttribute("data-ele-proj-fechar"))) { M(); return; }
if (P.hasAttribute && P.hasAttribute("data-ele-proj-docs")) { M(); if (a.EleDocumentosUI && a.EleDocumentosUI.abrir) a.EleDocumentosUI.abrir(); return; }
if (P.hasAttribute && P.hasAttribute("data-ele-proj-fiacao")) { m(true); P.textContent = "Fiação ligada"; return; }
});
b.addEventListener("keydown", N, true);
b.body.appendChild(L);
return L;
}
function m(G) {
var H = a.EleFiacao3D; if (!H) { f("A fiação em 3D não carregou."); return false; }
var I = G === undefined ? H.alternar() : H.ligar(!!G);
try { if (a.BimRibbon && a.BimRibbon.setAtivo) a.BimRibbon.setAtivo("ele-fiacao", !!H.ligada()); } catch (J) {}
f(H.ligada() ? "Fiação elétrica em 3D: ligada (fios com a bitola e a cor do projeto dentro do eletroduto)." : "Fiação elétrica em 3D: desligada.");
return I;
}
function n(G, H) {
var I = G.relatorio || {}, J = I.pontosPorTipo || {}, K = I.quadro, L = K && K.montado, M = I.demanda || {}, N = I.auditoria || {}, O = I.circuitos || {};
var P = c(I.porAmbiente).map(function (R) { return "<tr><td>" + d(R.nome || "Fora dos ambientes") + "</td><td>" + R.luz + "</td><td>" + R.interruptor + "</td><td>" + R.tug + "</td><td>" + (R.tue + (R.ld || 0)) + "</td></tr>"; }).join("");
var Q = c(G.pendencias).filter(function (R, S, T) { return T.indexOf(R) === S; });
return '<div data-ele-proj="relatorio">' +
"<p>" + (H ? "<b>Projeto elétrico gerado</b> num lote só — <b>Ctrl+Z</b> desfaz tudo." : (G.lote ? "<b>Não foi possível aplicar</b> o lote no editor." : "<b>Nada a mudar:</b> o projeto elétrico do modelo já está completo (rodar de novo não duplica).")) + "</p>" +
'<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px" data-ele-proj="pontos"><thead><tr><th>Ambiente</th><th>Luz</th><th>Interruptor</th><th>TUG</th><th>TUE / ligação direta</th></tr></thead><tbody>' + P +
'<tr><td><b>Total</b></td><td><b>' + (J.luz || 0) + "</b></td><td><b>" + (J.interruptor || 0) + "</b></td><td><b>" + (J.tug || 0) + "</b></td><td><b>" + ((J.tue || 0) + (J.ld || 0)) + "</b></td></tr></tbody></table>" +
"<p><b>Circuitos:</b> " + (O.total || 0) + " (" + (O.luz || 0) + " de iluminação, " + (O.tug || 0) + " de tomadas, " + (O.tue || 0) + " de uso específico) · <b>DR</b> " + (O.dr || 0) + " · <b>eletrodutos</b> " + e(I.eletrodutosMetros) + " m" + (G.tracado ? ", traçados " + (G.tracado === "parede" ? "pela parede" : "pelo teto") : "") + "</p>" +
"<p><b>Quadro:</b> " + (K ? d(K.id) + " — " + (K.modelo ? K.modelo.espacos + " módulos, " + d(({ aco: "aço" })[K.modelo.material] || K.modelo.material) + " de " + d(K.modelo.instalacao) : "") + (L ? " · montado com " + L.disjuntores + " disjuntor(es), " + L.dr + " DR, " + L.dps + " DPS" + (I.dps && I.dps.classe && L.dps ? " classe " + d(I.dps.classe) : "") + " e o geral" : "") : "sem quadro") + "</p>" +
"<p><b>Demanda</b> " + e(M.demanda_kVA) + " kVA (carga instalada " + e(M.instalada_kW) + " kW) · <b>padrão de entrada</b> " + (I.entrada ? "faixa " + d(I.entrada.faixa) + ", disjuntor " + I.entrada.disjuntor_A + " A" : "não verificado") + (M.tipo ? " (fornecimento tipo " + d(M.tipo) + ", CEMIG ND-5.1)" : "") + "</p>" +
(G.ramal && G.ramal.ok && a.EleRamalUI ? '<p data-ele-proj="ramal"><b>Poste da entrada:</b> ' + d(a.EleRamalUI.resumo(G.ramal)) + "</p>" : "") +
"<p><b>Auditoria:</b> pontos " + (N.pontos ? N.pontos.erros + " erro(s), " + N.pontos.avisos + " aviso(s)" : "—") + " · circuitos " + (N.circuitos ? N.circuitos.erros + " erro(s), " + N.circuitos.avisos + " aviso(s)" : "—") + "</p>" +
(Q.length ? '<h4 style="margin:8px 0 4px;color:#a00">Pendências (' + Q.length + ')</h4><ul style="margin:0 0 0 18px;padding:0" data-ele-proj="pendencias">' + Q.map(function (R) { return "<li>" + d(R) + "</li>"; }).join("") + "</ul>" : "") +
'<p style="font-size:12px;margin-top:6px">NBR 5410:2004, versão corrigida de 2008. Demanda e entrada: CEMIG ND-5.1.</p>' +
'<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-ele-proj-docs>Gerar documentos</button><button type="button" class="btn sm" data-ele-proj-fiacao>Mostrar fiação</button></div></div>';
}
function o(G) {
var H = null; try { H = a.Bases && a.Bases.obter ? a.Bases.obter("SINAPI", G) : null; } catch (I) { H = null; }
try { if (!H && a.Sinapi && a.Sinapi.obter) H = a.Sinapi.obter(G); } catch (I) { H = null; }
return H && Number(H.custoUnitario) > 0 ? Number(H.custoUnitario) : null;
}
function p(G) { var H = Number(G); return isFinite(H) ? H.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—"; }
var q = { teto: "Cada tomada desce do teto por um corte em pé na parede.", parede: "A tomada é puxada da vizinha por um corte deitado na parede, ou desce ao lado da janela ou porta e entra na caixa em diagonal. Só em parede de vedação, nunca em bloco estrutural, e só onde gasta menos eletroduto que descer do teto." };
function r(G) {
function H(J) { return !!(J && G[J] && G[J].ok); }
var I = G.indicada && G.indicada.id;
return H(G.atual) ? G.atual : (H(I) ? I : (H("teto") ? "teto" : "parede"));
}
function s(G) {
var H = r(G), I = G.teto.m, J = G.parede.m, K = [G.teto, G.parede], L = G.indicada || {};
function M(U) { var V = (U.res && U.res.auditoria) || {}; return (V.pontos ? V.pontos.erros : 0) + (V.circuitos ? V.circuitos.erros : 0); }
function N(U, V, W) { return "<tr" + (W ? ' title="' + d(W) + '"' : "") + "><td>" + U + "</td>" + [I, J].map(function (X) { return '<td class="num" style="text-align:right">' + (X ? V(X) : "—") + "</td>"; }).join("") + "</tr>"; }
function O(U) { return function (V) { return e(V[U]) + " m"; }; }
var P = I && J && I.custo && J.custo && (I.custo.completo || J.custo.completo || I.custo.total > 0), Q = P ? I.custo.semPreco.concat(J.custo.semPreco).filter(function (U, V, W) { return W.indexOf(U) === V; }) : [];
var R = (G.parede.res && G.parede.res.parede) || null, S = c(R && R.semUso), T = c(R && R.semTipo);
return '<div data-ele-proj="escolha">' +
"<p>Os pontos, os circuitos e o quadro são os mesmos. Muda o caminho do eletroduto até as tomadas. Nada foi aplicado ainda.</p>" +
(G.atual ? '<p data-ele-proj="atual">Este projeto já está traçado <b>' + (G.atual === "parede" ? "pela parede" : "pelo teto") + "</b>. Trocar refaz os eletrodutos que o sistema traçou, também os que você ajustou depois; os que você desenhou ficam.</p>" : "") +
'<div role="radiogroup" aria-label="Traçado dos eletrodutos" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' + K.map(function (U) {
return '<label style="flex:1 1 220px;border:1px solid var(--linha,#c9d2dc);border-radius:8px;padding:8px 10px;cursor:' + (U.ok ? "pointer" : "not-allowed") + '"><input type="radio" name="ele-proj-tracado" value="' + U.id + '"' + (U.id === H ? " checked" : "") + (U.ok ? "" : " disabled") + "> <b>" + d(U.nome) + "</b>" +
(L.id === U.id ? ' <span class="pill regime-des" data-ele-proj-indicada="' + U.id + '">Indicada</span>' : "") + '<br><span style="font-size:12px">' + d(U.ok ? q[U.id] : "Não calculada: " + U.motivo) + "</span></label>";
}).join("") + "</div>" +
'<p data-ele-proj="motivo"><b>' + (L.id === "parede" ? "Indicada: pela parede." : "Indicada: pelo teto.") + "</b> " + d(L.motivo || "") + "</p>" +
'<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px" data-ele-proj="opcoes"><thead><tr><th></th><th class="num" style="text-align:right">Pelo teto</th><th class="num" style="text-align:right">Pela parede</th></tr></thead><tbody>' +
N("Eletroduto", O("eletroduto"), "Metros de eletroduto do projeto inteiro, com as curvas") +
N("Cabo", O("cabo"), "Metros de cabo de todos os circuitos e do alimentador") +
N("Corte na parede, em pé", O("corteVertical")) + N("Corte na parede, deitado", O("corteHorizontal")) +
((I && I.semCorte > 0) || (J && J.semCorte > 0) ? N("Na parede sem cortar", O("semCorte"), "Drywall e furo do bloco estrutural") : "") +
N("Tomadas ligadas pela parede", function (U) { return String(U.ligacoesParede); }) +
N("Curvas", function (U) { return String(U.curvas); }) + N("Caixas", function (U) { return String(U.caixas); }) +
N("Caixa mais cheia", function (U) { return U.bocas + " eletroduto(s)"; }, "O maior número de eletrodutos chegando na mesma caixa") +
N("Maior queda de tensão", function (U) { return p(U.queda) + " %" + (U.quedaCircuito ? " (" + d(U.quedaCircuito) + ")" : ""); }) +
'<tr><td>Erros na auditoria</td><td class="num" style="text-align:right">' + (G.teto.ok ? M(G.teto) : "—") + '</td><td class="num" style="text-align:right">' + (G.parede.ok ? M(G.parede) : "—") + "</td></tr>" +
(P ? N("<b>Custo do que muda</b>", function (U) { return "<b>R$ " + p(U.custo.total) + "</b>" + (U.custo.completo ? "" : " (incompleto)"); }) : "") + "</tbody></table>" +
'<p style="font-size:12px;margin-top:6px" data-ele-proj="custo">' + (P ? "Custo do que muda: eletroduto, cabo, caixas e o corte da parede com o chumbamento (SINAPI 90447 e 104766), pelo preço da base carregada, sem BDI. O orçamento do modelo ainda não inclui o corte da parede." + (Q.length ? " <b>Falta preço de:</b> " + d(Q.join("; ")) + "." : "") : "Sem custo: não há base de preço carregada. Escolha a base em Tabelas de Preço e refaça.") + "</p>" +
(S.length || T.length ? '<details style="margin:6px 0" data-ele-proj="sem-uso"><summary>Onde a parede não foi usada, e por quê</summary><ul style="margin:4px 0 0 18px;padding:0">' + S.map(function (U) { return "<li><b>" + d(U.nome) + "</b>: " + U.pontos.length + " tomada(s) descem do teto. " + d(U.motivo.charAt(0).toUpperCase() + U.motivo.slice(1)) + (U.estrutural ? " (corte na horizontal é proibido)" : "") + ".</li>"; }).join("") +
(T.length ? "<li>" + T.length + " parede(s) sem o tipo marcado no modelo (" + d(T.slice(0, 8).join(", ")) + (T.length > 8 ? "…" : "") + ") foram lidas como de vedação. Se alguma for de bloco estrutural, marque o tipo dela antes de aplicar.</li>" : "") + "</ul></details>" : "") +
'<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-ele-proj-aplicar>Aplicar a opção marcada</button><button type="button" class="btn sm" data-ele-proj-fechar>Cancelar</button></div></div>';
}
function t() { var G = b && b.getElementById("ele-proj-modal"); return G ? G.querySelector(".jn-corpo") || G.querySelector("[data-ele-proj]") && G.querySelector("[data-ele-proj]").parentNode : null; }
function u(G) { return '<div data-ele-proj="espera" role="status"><p><b>' + d(G) + "</b></p><p>Num projeto grande leva alguns segundos. Nada é aplicado antes de você escolher.</p></div>"; }
var v = "Projeto elétrico completo", w = function (G) { return a.setTimeout ? a.setTimeout(G, 40) : G(); };
var x = null;
function y(G) {
if (!h()) return A();
if (G === undefined) { var H = a.EleRamalUI; if (H && H.perguntar(function (Q) { y(Q || null); })) { f("Projeto elétrico: marque onde fica o poste da entrada."); return null; } }
x = G || null;
var I = a.BIM, J = a.EleOpcoes; if (!I || !I.editarOps || !I.editarLote || !a.EleProjeto || !J || !a.EleParede || !b) return A();
var K = I.editarOps(), L = JSON.stringify(K), M = J.passos({ ops: K, avaliarFam: k(), criterios: j(), preco: o }), N = l(v, u("1 de 2: calculando pelo teto…"));
function O() { return !!(b.getElementById("ele-proj-modal") && t() && t().querySelector('[data-ele-proj="espera"]')); }
function P(Q) { l(v, "<p>" + d("Não foi possível comparar as duas opções: " + (Q && Q.message ? Q.message : Q)) + "</p>"); f("Projeto elétrico: a comparação falhou."); }
f("Projeto elétrico: calculando as duas opções de traçado…");
w(function () {
if (!O()) return; try { M.teto(); } catch (Q) { P(Q); return; } t().innerHTML = u("2 de 2: calculando pela parede…");
w(function () {
if (!O()) return; var Q = null; try { M.parede(); Q = M.fim(); } catch (S) { P(S); return; }
if (!Q.ok) { l(v, "<p>" + d(Q.motivo) + "</p>"); f(Q.motivo); return; }
var R = l(v, s(Q)); f("Projeto elétrico: escolha o traçado e aplique."); if (!R) return;
R.addEventListener("click", function (S) {
var T = S.target && S.target.closest ? S.target.closest("[data-ele-proj-aplicar]") : null; if (!T) return;
var U = R.querySelector('input[name="ele-proj-tracado"]:checked'), V = U ? U.value : r(Q); if (!Q[V] || !Q[V].ok) return;
if (JSON.stringify(I.editarOps()) !== L) A(V); else z(Q[V].res);
});
});
});
return N;
}
function z(G) {
if (x && a.EleRamal) { a.EleRamal.noProjeto(G, { ops: a.BIM.editarOps(), avaliarFam: k(), criterios: j(), entrada: x }); x = null; }
var H = G.lote ? !!a.BIM.editarLote(G.lote) : false;
l(v, n(G, H));
var I = G.relatorio || {}, J = I.pontosPorTipo || {};
f("Projeto elétrico: " + (J.luz || 0) + " luz, " + (J.tug || 0) + " TUG, " + (J.tue || 0) + " TUE, " + (J.interruptor || 0) + " interruptor(es) · " + (I.circuitos ? I.circuitos.total : 0) + " circuito(s)" + (H ? " (Ctrl+Z desfaz tudo)" : "") + ".");
return G;
}
function A(G) {
if (!h()) { f(g); l("Projeto elétrico completo", "<p>" + d(g) + "</p>"); return null; }
var H = a.BIM, I = a.EleProjeto; if (!H || !H.editarOps || !H.editarLote || !I) { f("O editor 3D não está aberto."); return null; }
var J = null;
try { J = I.gerar({ ops: H.editarOps(), avaliarFam: k(), criterios: j(), tracado: G }); } catch (K) { J = { ok: false, motivo: "falhou: " + (K && K.message ? K.message : K) }; }
if (!J.ok) { l("Projeto elétrico completo", "<p>" + d(J.motivo) + "</p>"); f(J.motivo); return J; }
return z(J);
}
function B() {
var G = ["ele-eq-[a-z0-9-]+", "ele-lum-[a-z0-9-]+", "ra-ilum-[a-z0-9-]+", "ra-luminaria", "ra-clim-[a-z0-9-]+", "ra-coz-(geladeira|torre-quente|inferior|ilha|lavadora)", "hid-chuveiro", "hid-ducha-eletrica", "hid-bomba", "hid-aquecedor-eletrico-passagem"];
try { c(a.EleAparelhosDados && a.EleAparelhosDados.aparelhos).forEach(function (H) { c(H.casar && H.casar.fam).forEach(function (I) { if (G.indexOf(I) < 0 && /^[a-z0-9-]+$/.test(I)) G.push(I); }); }); } catch (H) {}
return new RegExp("^(" + G.join("|") + ")$");
}
function C(G, H, I) {
var J = a.FamiliaUI; if (!J) { f("A biblioteca de famílias não carregou."); return false; }
try { if (I && I._famSync) I._famSync(); if (I && I._famAbrir) I._famAbrir("biblioteca"); } catch (K) {}
J._filtroId = G; J._filtroRotulo = H; J._busca = "";
try { J.render(); } catch (K) {}
f("Biblioteca filtrada em " + H + ": escolha o tipo e clique Colocar.");
return true;
}
function D(G) {
var H = a.EletIlumUI; if (!H || !H.abrir) { f("A ligação da iluminação não carregou."); return false; }
var I = null; try { var J = a.BimAmbienteUI; I = J && J.selecionado ? J.selecionado() : null; } catch (K) { I = null; }
return H.abrir(I != null ? String(I) : undefined);
}
var E = "Num clique: pontos (luz, tomadas pelo perímetro, cabeceira da cama, rack, bancada, tomada de cada aparelho, interruptor junto à porta), a ligação da iluminação de cada ambiente, os circuitos, o quadro com disjuntores, DR e DPS, os eletrodutos e a auditoria. Antes, você marca o poste da entrada; antes de aplicar, escolhe o traçado: pelo teto ou pela parede, com os números das duas. Tudo num lote só: Ctrl+Z desfaz. Rodar de novo não duplica nada.";
var F = {
registrar: function (G, H) {
var I = a.BimRibbon; if (!I || !G || !a.EleProjeto) return false;
I.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [
{ id: "ele-projeto", rotulo: "Projeto elétrico\ncompleto", icone: "estrela", grande: true, dica: E },
{ id: "ele-ramal", rotulo: "Poste até\no quadro", icone: "eletroduto", grande: true, dica: "Clique onde fica o poste da entrada e escolha o modelo: o eletroduto, as caixas de passagem e o cabo vão até o quadro, pelo chão ou por cima, e entram na lista de material." },
{ id: "ele-m-caixa", rotulo: "Caixa e\nplaca", icone: "grade", grande: true, dica: "Abre a biblioteca só nas caixas 4×2, 4×4 e octogonal (PVC e metálica), placas e tampas ele-*; escolha o tipo e clique no modelo." },
{ id: "ele-m-aparelhos", rotulo: "Aparelhos e\nluminárias", icone: "familia", grande: true, dica: "Abre a biblioteca só nos aparelhos que pedem o próprio ponto (geladeira, micro-ondas, cooktop, split, chuveiro…) e nas luminárias." },
{ id: "ele-ilum", rotulo: "Ligação da\niluminação", icone: "ima", grande: true, dica: "O painel da ligação da iluminação do ambiente selecionado: caminho do eletroduto, regra dos interruptores, comandos e problemas." },
{ id: "ele-aparelho-ponto", rotulo: "Aparelho\ncria ponto", icone: "mais", grande: true, tipo: "alterna", dica: "Ligado: ao colocar a geladeira, o chuveiro, o split… o ponto elétrico dele nasce junto (um Ctrl+Z desfaz os dois). Desligado: o aparelho entra sozinho." },
{ id: "ele-fiacao", rotulo: "Mostrar\nfiação", icone: "olho", grande: true, tipo: "alterna", dica: "Liga os fios em 3D dentro do eletroduto, com a bitola e a cor do projeto (fase, neutro, retorno, terra). Desligado de fábrica para não pesar." }
]);
G["ele-projeto"] = function () { y(); return true; };
G["ele-ramal"] = function () { return !!(a.EleRamalUI && a.EleRamalUI.soLigar()); };
G["ele-m-caixa"] = function () { return C(/^ele-(caixa|placa|tampa)-/, "caixas, placas e tampas elétricas", H); };
G["ele-m-aparelhos"] = function () { return C(B(), "aparelhos e luminárias", H); };
G["ele-ilum"] = function () { D(H); return true; };
G["ele-aparelho-ponto"] = function (J) {
var K = a.EleAparelhos; if (!K) return false;
var L = !(J && J.ligado === false); K.definir("auto", L);
f(L ? "Aparelho cria ponto: ligado." : "Aparelho cria ponto: desligado (o aparelho entra sem o ponto dele).");
return true;
};
G["ele-fiacao"] = function (J) { m(!(J && J.ligado === false)); return true; };
try { if (a.EleAparelhos && I.setAtivo) I.setAtivo("ele-aparelho-ponto", !!a.EleAparelhos.cfg.auto); } catch (J) {}
return true;
},
projeto: A, escolher: y, escolhaHtml: s, marcadaDe: r, precoBase: o, mostrarFiacao: m, aparelhosRegex: B, liberada: h, relatorioHtml: n
};
a.EleProjetoUI = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
