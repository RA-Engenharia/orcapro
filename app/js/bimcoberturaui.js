/*RA:f02d450c9bb0c41d350480bdd27c110c:41c17da4708eff6b6b44509a5c1fb6d7*/
(function (a) {
"use strict";
function b(M) { return Array.isArray(M) ? M : []; }
function c(M) { return typeof M === "number" && isFinite(M); }
function d(M, N) { var O = Number(M); return isFinite(O) ? O.toFixed(N == null ? 2 : N).replace(".", ",") : "—"; }
function e() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (M) { return false; } }
function f(M) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(M); } catch (N) {} }
function g() { return a.BimTelhado || null; }
function h() { return a.BimCobertura || null; }
function i() { return a.BimTelhadoEstrut || null; }
function j() { return a.BimForroDrywall || null; }
function k(M) { return String(M == null ? "" : M).replace(/[&<>"]/g, function (N) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[N]; }); }
function l() {
var M = a.BIM, N = a.BimEdit;
if (!M || !M.editarOps || !N) return null;
try { return N.aplicar(M.editarOps()); } catch (O) { return null; }
}
function m(M) {
var N = a.BIM;
if (!N || !N.editarLote) { f("O editor 3D não está aberto."); return false; }
return !!N.editarLote(M);
}
function n(M, N) {
if (typeof document === "undefined") return null;
var O = a.JanelasFlut; if (O && O.abrir) { var P = O.abrir({ tipo: "cob", id: "cob-modal", titulo: M, html: N, attrCorpo: "", attrFechar: "data-cob-fechar", largura: 600 }); if (P) return P; }
var Q = document.getElementById("cob-modal"); if (Q && Q.parentNode) Q.parentNode.removeChild(Q);
var R = document.createElement("div"); R.id = "cob-modal";
R.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
R.innerHTML = '<div role="dialog" aria-label="' + k(M) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:920px;width:100%;max-height:86vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + k(M) + '</strong><button type="button" data-cob-fechar class="btn sm">Fechar</button></div>' + N + '</div>';
R.addEventListener("click", function (S) { if (S.target === R || (S.target && S.target.hasAttribute && S.target.hasAttribute("data-cob-fechar"))) { if (R.parentNode) R.parentNode.removeChild(R); } });
document.body.appendChild(R);
return R;
}
function o(M, N) {
N = b(N); if (!N.length) return "";
return '<h4 style="margin:10px 0 4px">' + k(M) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + N.map(function (O) { return "<li>" + k(O) + "</li>"; }).join("") + "</ul>";
}
function p(M) {
var N = l(), O = b(N && N.telhados).filter(function (P) { return P && P.ok; });
if (!O.length) { f("Lance um telhado (Cobertura › Telhado) antes."); return; }
O.forEach(function (P) { M(P, N); });
}
function q(M) {
p(function (N, O) {
var P = i(); if (!P) { f("O motor da estrutura do telhado não carregou."); return; }
var Q = P.gerar(O, N.id, M ? { material: M } : {});
if (!Q.ok) { n("Estrutura do telhado " + N.id, '<p>' + k(Q.motivo) + "</p>"); f(Q.motivo); return; }
if (!m(Q.lote)) { f("Não consegui aplicar a estrutura."); return; }
var R = Q.resumo, S = Q.material === "aco" ? d(R.kgTotal, 0) + " kg de aço" : d(R.m3Total, 3) + " m³ de madeira";
f("Estrutura do telhado " + N.id + " (" + (Q.material === "aco" ? "metálica" : "de madeira") + "): " + R.n + " peças, " + S + " — PRÉ-DIMENSIONADO, confirmar no cálculo.");
n("Estrutura do telhado " + N.id + " — " + (Q.material === "aco" ? "metálica" : "de madeira"),
'<p><b>' + R.n + '</b> peças (terças ' + R.terca.n + ', vigas principais ' + R.viga.n + ', ' + (Q.material === "aco" ? "pilares " : "pontaletes ") + R.pilar.n + '); ' + S + '. <b>Pré-dimensionado — confirmar no cálculo.</b></p>' +
o("Premissas", Q.premissas) + o("Avisos", Q.avisos) +
o("Apoios das vigas", b(Q.apoios).map(function (T) { return T.viga + " (" + T.fim + "): " + T.tipo + (T.obs ? " — " + T.obs : ""); })));
});
}
function r() {
p(function (M, N) {
var O = i(); if (!O) return;
var P = O.verificarAco(N, M.id, {});
if (!P.ok) { n("Cálculo da estrutura de aço — telhado " + M.id, "<p>" + k(P.motivo || "o cálculo não fechou") + "</p>" + o("Avisos", P.avisos)); f("Cálculo da estrutura: " + (P.motivo || "não fechou")); return; }
var Q = P.resultado || {}, R = Q.aprovado === true ? "APROVADA" : "NÃO aprovada";
n("Cálculo da estrutura de aço — telhado " + M.id,
"<p>O módulo Metálica calculou a estrutura desenhada (NBR 8800 / NBR 14762): <b>" + R + "</b>" + (Q.pesoTotal != null ? ", peso " + d(Q.pesoTotal, 0) + " kg" : "") + ".</p>" +
o("O que o cálculo NÃO verificou", b(Q.naoAbrangidos).map(function (S) { return S && (S.tema ? S.tema + ": " + (S.motivo || "") : S); })) + o("Avisos do cálculo", b(Q.avisos).slice(0, 12)) + o("Avisos", P.avisos));
f("Cálculo da estrutura de aço do telhado " + M.id + ": " + R + ".");
});
}
function s(M) {
var N = l(), O = b(N && N.telhados);
if (!O.length) { try { if (a.BimP3UI) a.BimP3UI.mudar("telhado", "b2f:te:tipoId", M, null); } catch (R) {} f("Próximos telhados nascem com o tipo escolhido."); return; }
var P = g(), Q = O.map(function (R) { return P.opTrocarTipo(N, R.id, M); }).filter(Boolean);
if (Q.length && m({ op: "lote", id: "tt-" + M, origem: "tipo-telha", ops: Q })) f("Tipo de telha trocado: " + P.tipo(M).rotulo + ".");
}
function t() {
p(function (M, N) {
var O = h(), P = b(N.platibandas).filter(function (V) { return String(V.telhado) === String(M.id); })[0];
if (P) { m({ op: "lote", id: "pl-x-" + M.id, origem: "platibanda", ops: [{ op: "apagar", id: P.id }] }); f("Platibanda removida."); return; }
var Q = { telhado: M.id, herdar: true }, R = O.baseSugerida(N, M.id); if (R != null) Q.base = R;
var S = O.opPlatibanda("plat-" + M.id, Q); if (!S) { f("Platibanda inválida."); return; }
if (m({ op: "lote", id: "pl-" + M.id, origem: "platibanda", ops: [S] })) {
f("Platibanda herdando a parede de baixo (material, espessura e posição), com rufo de capa e contra-rufo no telhado " + M.id + ". Clique de novo para tirar.");
var T = O.diagnosticarCobertura(l(), {}), U = b(T && T.problemas).filter(function (V) { return V.tipo === "platibanda-sem-parede"; });
if (U.length) x("Platibanda — arestas sem parede embaixo", U);
}
});
}
function u() {
p(function (M, N) {
var O = h(), P = b(N.calhasEmbutidas).filter(function (W) { return String(W.telhado) === String(M.id); })[0];
if (P) { var Q = [{ op: "apagar", id: P.id }]; b(N.condutores).forEach(function (W) { if (String(W.calha) === String(P.id)) Q.push({ op: "apagar", id: W.id }); }); m({ op: "lote", id: "cal-x-" + M.id, origem: "calha", ops: Q }); f("Calha embutida removida."); return; }
var R = b(M.arestasCalc).filter(function (W) { return W.define; }).map(function (W) { return W.orig; });
if (!R.length) { f("O telhado não tem aresta com beiral (todas são oitão)."); return; }
var S = O.opCalha("cal-" + M.id, { telhado: M.id, arestas: R, cotaAuto: true }); if (!S) { f("Calha inválida."); return; }
var T = a.BimEdit, U = T.aplicar(a.BIM.editarOps().concat([S])), V = O.opsCondutores(U, {});
if (m({ op: "lote", id: "cal-" + M.id, origem: "calha", ops: [S].concat(V) })) f("Calha embutida (" + d(0.30) + " × " + d(0.12) + " m) e " + V.length + " descida(s) no telhado " + M.id + ". Confira a seção em \"Calha pela NBR 10844\".");
});
}
function v(M) {
var N = a.ProblemaCard; if (!N || !M.length) return "";
return N.lista(M, { titulo: "Problemas na cobertura (" + M.length + ")", prefixoIndice: "p", acoes: function (O) { return O && b(O.ops).length ? (O.texto || true) : false; } });
}
function w(M, N, O) {
var P = a.ProblemaCard; if (!P || !M) return;
P.ligar(M, { corrigir: function (Q, R) {
var S = N(), T = S[parseInt(String(R).slice(1), 10)], U = T && b(T.solucoes).filter(function (V) { return V.id === Q; })[0];
if (!U || !b(U.ops).length) return;
if (m({ op: "lote", id: "cob-corr-" + T.tipo + "-" + Date.now(), origem: "corrigir-cobertura", ops: U.ops })) { f("Corrigido: " + U.texto + " (Ctrl+Z desfaz)."); if (O) O(); }
} });
}
function x(M, N, O) {
var P = n(M, '<div id="cob-cards">' + v(N) + "</div>");
if (!P) return;
var Q = N;
function R() { if (O) { Q = O(); P.querySelector("#cob-cards").innerHTML = Q.length ? v(Q) : "<p><b>Resolvido.</b></p>"; return; } var S = h().diagnosticarCobertura(l(), {}); Q = b(S && S.problemas).filter(function (T) { return N.some(function (U) { return U.tipo === T.tipo; }); }); P.querySelector("#cob-cards").innerHTML = Q.length ? v(Q) : "<p><b>Resolvido.</b></p>"; }
w(P, function () { return Q; }, R);
}
function y() { B(z); }
function z() {
var M = l(), N = h();
if (!M || !N || !N.listarCalhas(M).length) { f("Lance uma calha (embutida ou de beiral) antes."); return; }
var O = n("Calha pela NBR 10844", '<p>A seção sai do cálculo pluvial do módulo Hidrossanitário (<code>js/hidap.js</code>). A <b>intensidade</b> é da Tabela 5 da norma pela cidade; cidade fora da tabela fica PENDENTE (nada é adotado calado) — ou informe a intensidade <b>com a fonte</b>.</p>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:8px 0">' +
'<label>Cidade (como na Tabela 5)<input id="cob-cid" class="inp" placeholder="ex.: Barbacena/MG" style="width:100%"></label>' +
'<label>Intensidade informada (mm/h)<input id="cob-int" class="inp" style="width:100%"></label>' +
'<label>Fonte da intensidade<input id="cob-fon" class="inp" placeholder="IDF, posto, estudo…" style="width:100%"></label></div>' +
'<button type="button" class="btn" id="cob-calc">Calcular</button><div id="cob-res" style="margin-top:10px"></div><div id="cob-prob" style="margin-top:10px"></div>');
if (!O) return;
var P = [];
function Q(S) {
var T; try { T = N.diagnosticarCobertura(l(), S); } catch (U) { T = null; }
P = b(T && T.problemas);
O.querySelector("#cob-prob").innerHTML = v(P);
}
w(O, function () { return P; }, function () { Q(R()); O.querySelector("#cob-calc").click(); });
function R() {
var S = { ops: a.BIM && a.BIM.editarOps ? a.BIM.editarOps() : [] }, T = O.querySelector("#cob-cid").value.trim(), U = parseFloat(String(O.querySelector("#cob-int").value).replace(",", ".")), V = O.querySelector("#cob-fon").value.trim();
var W = A(); S.obra = W.obra; S.cliente = W.cliente;
if (T) S.cidade = T; if (isFinite(U)) { S.intensidade_mm_h = U; S.fonteIntensidade = V; }
return S;
}
Q({ ops: a.BIM && a.BIM.editarOps ? a.BIM.editarOps() : [], obra: A().obra, cliente: A().cliente });
O.querySelector("#cob-calc").addEventListener("click", function () {
Q(R());
var S = {}, T = O.querySelector("#cob-cid").value.trim(), U = parseFloat(String(O.querySelector("#cob-int").value).replace(",", ".")), V = O.querySelector("#cob-fon").value.trim();
if (T) S.cidade = T; if (isFinite(U)) { S.intensidade_mm_h = U; S.fonteIntensidade = V; }
S.comoGerador = true;
var W = N.dimensionarCalhas(l(), S), X = O.querySelector("#cob-res");
if (!W.ok) { X.innerHTML = "<p>" + k(W.motivo) + "</p>"; return; }
var Y = b(W.calhas).map(function (Z) { return "<tr><td>" + k(Z.id) + "</td><td>" + (Z.vazao_l_min == null ? "—" : d(Z.vazao_l_min, 1)) + "</td><td>" + (Z.vazaoProjeto_l_min == null ? "—" : d(Z.vazaoProjeto_l_min, 1)) + "</td><td>" + (Z.capacidade_l_min == null ? "—" : d(Z.capacidade_l_min, 1)) + "</td><td>" + k(Z.status) + "</td></tr>"; }).join("");
X.innerHTML = "<p><b>Situação: " + k(W.status) + "</b>" + (W.intensidade && W.intensidade.valor_mm_h != null ? " — intensidade " + d(W.intensidade.valor_mm_h, 0) + " mm/h" : " — intensidade PENDENTE") + "</p>" +
'<table style="border-collapse:collapse;width:100%"><thead><tr><th align="left">Calha</th><th align="left">Q (L/min)</th><th align="left">Q de projeto</th><th align="left">Capacidade</th><th align="left">Situação</th></tr></thead><tbody>' + Y + "</tbody></table>" +
o("Pendências", b(W.pendencias).map(function (Z) { return Z.motivo || Z.chave; })) + o("Premissas", W.premissas);
});
}
function A() {
var M = null, N = null;
try {
var O = a.Gestao, P = a.Store, Q = a.Auth;
if (O && O._bimSel && P && Q) { M = P.obter(Q.empresaId(), "obras", O._bimSel) || null; if (M && M.clienteId) N = P.obter(Q.empresaId(), "clientes", M.clienteId) || null; }
} catch (R) { }
return { obra: M, cliente: N };
}
function B(M) {
var N = a.Carregar; if (a.HidNormas || !N || !N.grupo || !N.temGrupo || !N.temGrupo("hidro")) { M(); return; }
f("Carregando as tabelas da NBR 10844…");
N.grupo("hidro").then(function () { f(""); M(); }, function () { f("Não consegui carregar as tabelas da NBR 10844 (sem internet?). Tente de novo."); });
}
function C() { B(D); }
function D() {
var M = l(), N = h();
if (!M || !N || !N.gerarPluvial) { f("O motor da cobertura não carregou."); return; }
if (!b(M.telhados).some(function (S) { return S && S.ok; })) { f("Lance um telhado (Cobertura › Telhado) antes."); return; }
var O = A(), P = N.cidadeDaObra(O.obra, O.cliente), Q = N.listarCalhas(M).length > 0;
var R = n("Rufos, calhas e descidas — NBR 10844", '<p>Gera o <b>rufo e o contrarrufo</b> onde o telhado encosta em parede mais alta que a telha, a <b>calha</b> (embutida existente e, se marcar, a de beiral) e as <b>descidas</b>, dimensionadas pela NBR 10844: área de contribuição com a inclinação e o beiral, intensidade pela cidade da obra (Tabela 5), seção por Manning e condutor pela tabela. Rodar de novo refaz no lugar (um Ctrl+Z desfaz); descida lançada ou posicionada à mão fica onde está e entra na conta. Para mudar o lugar de uma descida: <b>Posicionar descida</b>.</p>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin:8px 0">' +
'<label>Cidade da obra' + (P.origem ? ' <span style="opacity:.7">(lida de: ' + k(P.origem) + ')</span>' : ' <span style="opacity:.7">(a obra não tem endereço)</span>') + '<input id="cob-pl-cid" class="inp" style="width:100%" value="' + k(P.cidade || "") + '" placeholder="ex.: Belo Horizonte/MG"></label>' +
'<label>Chapa do rufo<select id="cob-pl-mat" class="inp" style="width:100%"><option value="galv24">Aço galvanizado nº 24</option><option value="galv26">Aço galvanizado nº 26</option><option value="aluminio">Alumínio</option></select></label>' +
'<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="cob-pl-beiral"' + (Q ? "" : " checked") + '> Calha de beiral nas arestas sem calha</label>' +
'<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="cob-pl-hidro" checked> Descidas no sistema pluvial do hidro</label></div>' +
'<button type="button" class="btn" id="cob-pl-gerar">Gerar</button><div id="cob-pl-res" style="margin-top:10px"></div>');
if (!R) return;
R.querySelector("#cob-pl-gerar").addEventListener("click", function () {
var S = a.BIM, T = R.querySelector("#cob-pl-res");
var U = { obra: O.obra, cliente: O.cliente, material: R.querySelector("#cob-pl-mat").value, calhaBeiral: !!R.querySelector("#cob-pl-beiral").checked, ligarHidro: !!R.querySelector("#cob-pl-hidro").checked };
var V = R.querySelector("#cob-pl-cid").value.trim(); if (V) U.cidade = V;
J._cidadeCalc = { obra: O.obra ? O.obra.id : null, cidade: V };
var W; try { W = N.gerarPluvial(S && S.editarOps ? S.editarOps() : [], U); } catch (Y) { W = { ok: false, motivo: "O cálculo falhou: " + Y.message }; }
if (!W.ok) { T.innerHTML = "<p><b>" + k(W.motivo) + "</b></p>" + o("Avisos", W.avisos); f(W.motivo); return; }
if (!m(W.lote)) { T.innerHTML = "<p>Não consegui aplicar o lote no modelo.</p>"; return; }
var X = 0; W.calhas.forEach(function (Y) { X += Y.descidas.length; });
T.innerHTML = '<p><b>' + W.calhas.length + ' calha(s), ' + X + ' descida(s)' + (W.rufos.length ? ", rufo/contrarrufo em " + W.rufos.reduce(function (Y, Z) { return Y + Z.encontros.length; }, 0) + " encontro(s)" : "") + '.</b> ' + k(W.intensidade.texto) + '.</p>' +
o("Avisos", W.avisos) + '<h4 style="margin:10px 0 4px">Memorial (a conta e a fonte)</h4><div style="white-space:pre-wrap;font:12px/1.5 ui-monospace,monospace;background:var(--surface-2,#f4f4f2);padding:8px;border-radius:6px">' + k(W.memorial.join("\n")) + "</div>" +
o("Premissas", W.premissas) + o("Pendências", b(W.pendencias).map(function (Y) { return Y.motivo || Y.chave; }));
f("Cobertura pela NBR 10844: " + W.calhas.length + " calha(s), " + X + " descida(s)" + (W.avisos.length ? " — ver avisos" : "") + ".");
});
}
function E() {
var M = l(), N = b(M && M.forros).filter(function (Q) { return Q && Q.ok; }), O = j();
if (!N.length) { f("Lance um forro antes (Acabamentos › Forro)."); return; }
var P = [];
N.forEach(function (Q) {
var R = b(M.sancas).filter(function (S) { return String(S.forro) === String(Q.id); })[0];
P.push(R ? { op: "apagar", id: R.id } : O.opSanca("san-" + Q.id, { forro: Q.id }));
});
P = P.filter(Boolean);
if (P.length && m({ op: "lote", id: "san-" + Date.now(), origem: "sanca", ops: P })) f("Sanca com luz indireta alternada (recuo " + d(O.PADRAO.recuo) + " m, profundidade " + d(O.PADRAO.profundidade) + " m — parâmetros adotados).");
}
function F(M, N) {
var O = l(), P = b(O && O.forros).filter(function (Q) { return Q && Q.ok; });
if (!P.length) { f("Lance um forro antes (Acabamentos › Forro)."); return; }
P.forEach(function (Q) { M(Q, O); });
void N;
}
function G() {
F(function (M, N) {
var O = j(), P = O.opsEstruturaForro(N, M.id, {});
if (!P.ok) { f(P.motivo); return; }
if (m(P.lote)) {
f("Estrutura de madeira do forro " + M.id + ": " + P.pecas.length + " peças (espaçamento " + d(P.resumo.espacamento) + " m ADOTADO — não verificado no manual do fabricante).");
n("Estrutura de madeira do forro " + M.id, "<p><b>" + P.pecas.length + "</b> peças: " + P.resumo.sarrafos + " sarrafos, " + P.resumo.barrotes + " barrotes, " + P.resumo.faixa + " da faixa da sanca.</p>" + o("Premissas", P.premissas) + o("Avisos", P.avisos));
}
});
}
function H() {
F(function (M, N) {
var O = j().opsLuminarias(N, M.id, {});
if (!O.ok) { f(O.motivo); return; }
if (m(O.lote)) f(O.n + " luminária(s) embutida(s) no forro " + M.id + " (grade de " + d(j().PADRAO.espLuminarias) + " m, adotada).");
});
}
function I() {
var M = l(), N = h(); if (!M || !N) return;
var O = N.quantitativo(M, {});
if (!O.itens.length) { f("Nada de cobertura ou forro no modelo ainda."); return; }
var P = O.itens.map(function (Q) {
return "<tr><td>" + k(Q.grupo) + "</td><td>" + k(Q.item) + "</td><td>" + k(Q.un) + "</td><td align=\"right\">" + d(Q.qtd, 2) + "</td><td>" + (Q.sinapi ? k(Q.sinapi.codigo) + (Q.sinapi.aproximado ? " (aprox.)" : "") : (Q.refSinapi ? "<i>ref. " + k(Q.refSinapi.codigo) + "</i>" : "<i>orçar à parte</i>")) + "</td><td>" + (Q.compra ? k(d(Q.compra.qtd, Q.compra.qtd % 1 ? 3 : 0)) + " " + k(Q.compra.un) + "<br><small>" + k(Q.compra.regra || "") + "</small>" : "") + "</td><td>" + (Q.somar === false ? "<i>conferência, não somar</i> — " : "") + k(Q.obs || "") + "</td></tr>";
}).join("");
n("Quantitativo da cobertura e do forro", '<p>' + O.comCodigo + ' item(ns) com composição SINAPI (' + k(O.base) + '); ' + O.aParte + ' a orçar à parte. Código só quando existe na base do sistema.' + (O.parcial ? ' <b>Total PARCIAL: ' + O.semPrecoWoodFrame + ' itens Wood Frame sem preço.</b>' : '') + '</p>' +
(O.woodFrameTotal ? '<p><b>Wood Frame — total ' + (O.woodFrameTotal.total != null ? 'R$ ' + d(O.woodFrameTotal.total, 2) : '(preços SINAPI não consultados)') + (O.woodFrameTotal.parcial ? ' PARCIAL' : '') + '</b> — ' + O.woodFrameTotal.comPreco + ' item(ns) com preço, ' + O.woodFrameTotal.semCodigo + ' sem código SINAPI, ' + O.woodFrameTotal.semPrecoNaBase + ' sem preço na base (' + k(O.woodFrameTotal.base) + '). Soma só o que tem código e preço, na unidade de compra.</p>' : '') +
'<table style="border-collapse:collapse;width:100%;font-size:12px"><thead><tr><th align="left">Grupo</th><th align="left">Item</th><th align="left">Un</th><th align="right">Qtd</th><th align="left">SINAPI</th><th align="left">Compra (qtd, un, regra)</th><th align="left">Observação</th></tr></thead><tbody>' + P + "</tbody></table>" + o("Avisos", O.avisos));
}
var J = {
ativo: e,
janela: n, estado: l, cartoes: x,
acoes: { estrutura: q, verificar: r, trocarTipo: s, platibanda: t, calha: u, calhaCalculo: y, pluvial: C, sanca: E, estruturaForro: G, luminarias: H, quantitativo: I },
registrar: function (M, N, O) {
var P = O && O.previa != null ? !!O.previa : e();
var Q = a.BimRibbon, R = g();
if (!P || !Q || !R || !h() || !M) return false;
var S = R.TIPOS.filter(function (U) { return /^fab-/.test(U.id); }).length;
var T = R.TIPOS.filter(function (U) { return !/^fab-/.test(U.id); }).map(function (U) { return { id: "cob-tt-" + U.id, rotulo: U.rotulo, icone: "telhado" }; });
Q.acrescentar("arquitetura", "Arquitetura", "Cobertura completa", [
{ id: "cob-estrutura", rotulo: "Estrutura do\ntelhado", icone: "estrutura", grande: true, tipo: "menu",
dica: "Gera (ou refaz) a estrutura do telhado pelo vão máximo da telha: terças, vigas principais e apoios nas paredes. Metálica (Ue + W) ou de madeira (seções do catálogo). PRÉ-DIMENSIONADO — confirmar no cálculo.",
itens: [{ id: "cob-estr-auto", rotulo: "Pelo tipo da telha (sanduíche = aço, fibrocimento = madeira)", icone: "estrutura" }, { id: "cob-estr-aco", rotulo: "Metálica (terça Ue, viga W)", icone: "estrutura" },
{ id: "cob-estr-madeira", rotulo: "De madeira (terça, viga, pontalete)", icone: "estrutura" }, { id: "cob-estr-verificar", rotulo: "Verificar no cálculo da estrutura de aço", icone: "calculadora" }] },
{ id: "cob-telha", rotulo: "Tipo de\ntelha", icone: "telhado", grande: true, tipo: "menu", dica: (S ? "Mais " + S + " telhas de fabricante (calandrada, multidobra, autoportante, policarbonato, cerâmica, concreto…) na lista Tipo das Propriedades, por família. " : "") + "Troca o tipo de telha do telhado (sanduíche trapezoidal EPS/PIR com face inferior efeito madeira, fibrocimento 6 mm…). Os dados de catálogo trazem a fonte.", itens: T },
{ id: "cob-platibanda", rotulo: "Platibanda\ne rufos", icone: "parede", grande: true, dica: "Platibanda em volta do telhado com rufo de capa no topo e contra-rufo no encontro com a telha. Clique de novo para tirar." },
{ id: "cob-calha", rotulo: "Calha embutida\ne descidas", icone: "regua", grande: true, dica: "Calha embutida atrás da platibanda (na aresta do beiral) e uma descida por calha. Clique de novo para tirar." },
{ id: "cob-calha-calc", rotulo: "Calha pela\nNBR 10844", icone: "calculadora", grande: true, dica: "Vazão e capacidade da calha pela NBR 10844 (cálculo pluvial do módulo Hidrossanitário). Cidade fora da Tabela 5 fica pendente." },
{ id: "cob-pluvial", rotulo: "Rufos, calhas\ne descidas", icone: "regua", grande: true, dica: "Gera e dimensiona pela NBR 10844: rufo e contrarrufo onde o telhado encosta em parede mais alta, calha (embutida e de beiral), descidas e condutores pela cidade do endereço da obra. Rodar de novo refaz no lugar." },
{ id: "cob-descida", rotulo: "Posicionar\ndescida", icone: "regua", grande: true, tipo: "alterna", dica: "Escolha onde o tubo de queda da calha desce: clique a descida e depois o ponto (na planta ou no 3D). Na calha, o bocal corre até lá; fora dela, o tubo vai por um trecho deitado. Perto de uma parede, encaixa no eixo dela." }
]);
Q.acrescentar("arquitetura", "Arquitetura", "Forro completo", [
{ id: "cob-sanca", rotulo: "Sanca com\nluz indireta", icone: "camadas", grande: true, dica: "Rebaixo perimetral no forro (recuo e profundidade configuráveis) com fita de LED escondida. Clique de novo para tirar." },
{ id: "cob-forro-estrutura", rotulo: "Estrutura\ndo forro", icone: "estrutura", grande: true, dica: "Sarrafos e barrotes de madeira do forro de drywall. O espaçamento é ADOTADO: confira o manual do fabricante da chapa." },
{ id: "cob-luminarias", rotulo: "Luminárias\nembutidas", icone: "mais", grande: true, dica: "Grade de spots embutidos no forro (família ra-luminaria)." },
{ id: "cob-quant", rotulo: "Quantitativo da\ncobertura", icone: "calculadora", grande: true, dica: "Telha, estrutura, platibanda, rufos, calha, descidas, forro, sanca e luminárias — com SINAPI só onde existe na base." }
]);
M["cob-estrutura"] = function () { return true; };
M["cob-estr-auto"] = function () { q(null); return true; };
M["cob-estr-aco"] = function () { q("aco"); return true; };
M["cob-estr-madeira"] = function () { q("madeira"); return true; };
M["cob-estr-verificar"] = function () { r(); return true; };
R.TIPOS.forEach(function (U) { M["cob-tt-" + U.id] = function () { s(U.id); return true; }; });
M["cob-telha"] = function () { return true; };
M["cob-platibanda"] = function () { t(); return true; };
if (Q._EXCLUSIVOS && Q._EXCLUSIVOS.indexOf("cob-descida") < 0) Q._EXCLUSIVOS.push("cob-descida");
M["cob-calha"] = function () { u(); return true; };
M["cob-calha-calc"] = function () { y(); return true; };
M["cob-pluvial"] = function () { C(); return true; };
if (a.BimDescidaUI) M["cob-descida"] = function (U) { return a.BimDescidaUI.iniciar(U); };
M["cob-sanca"] = function () { E(); return true; };
M["cob-forro-estrutura"] = function () { G(); return true; };
M["cob-luminarias"] = function () { H(); return true; };
M["cob-quant"] = function () { I(); return true; };
return true;
},
_mat: {},
_m: function (M, N) {
var O = this._mat; if (O[N]) return O[N];
var P = { reboco: { c: 0xe4e0d8, m: 0.02, r: 0.9 }, capa: { c: 0x9aa5ad, m: 0.55, r: 0.45 }, calha: { c: 0xa9b3ba, m: 0.5, r: 0.5 }, pvc: { c: 0xeceae4, m: 0.0, r: 0.6 },
forro: { c: 0xf1eee6, m: 0, r: 0.95 }, led: { c: 0xfff1c9, m: 0, r: 0.4, e: 0xffe3a0 } }[N] || { c: 0xcccccc, m: 0, r: 0.8 };
var Q = { color: P.c, metalness: P.m, roughness: P.r, side: M.DoubleSide };
if (P.e) { Q.emissive = new M.Color(P.e); Q.emissiveIntensity = 1.2; }
O[N] = new M.MeshStandardMaterial(Q);
return O[N];
},
desenhar: function (M, N, O, P, Q, R) {
var S = this, T = function (_) { return new M.Vector2(_[0], _[1]); };
function U(_) { return M.ShapeUtils.area(_.map(T)) < 0 ? _.slice().reverse() : _; }
function V(_) { return _.map(function ($) { return [$.x, $.z]; }); }
function W(_, $, aa) { return Q._prisma(M, U(_), function () { return $; }, function () { return aa; }); }
function X(_, $, aa, ba) { return Q._faces(M, [[[_.x, aa, _.z], [$.x, aa, $.z], [$.x, ba, $.z], [_.x, ba, _.z]]]); }
function Y(_, $, aa, ba) {
O.tipos[$] = (O.tipos[$] || 0) + 1; O.qto[_] = ba;
O.elementos.push({ id: _, uid: "edit:" + _, mid: "edit", arquivo: O.nome, tipo: $, nome: aa, etapa: null, codOrc: null, qto: ba, disciplina: "arquitetura" });
O.nEl++;
}
void R;
b(N.platibandas).forEach(function (_) {
if (!_ || !_.ok) return;
var $ = S._m(M, "reboco"), aa = S._m(M, "capa"), ba = 0, ca = $;
_.segs.forEach(function (da) {
ca = (_.herdar && da.heranca && K(O, da.heranca.parede)) || $;
P(new M.Mesh(W(V(da.quad), _.base, _.topo), ca), _.id, _.ifc, ca); ba++;
if (_.rufoCapa) {
var ea = da.quad, fa = ea[3].x - ea[0].x, ga = ea[3].z - ea[0].z, ha = Math.sqrt(fa * fa + ga * ga) || 1; fa /= ha; ga /= ha;
var ia = _.abaRufoEf, ja = [[ea[0].x - fa * ia, ea[0].z - ga * ia], [ea[1].x - fa * ia, ea[1].z - ga * ia], [ea[2].x + fa * ia, ea[2].z + ga * ia], [ea[3].x + fa * ia, ea[3].z + ga * ia]];
P(new M.Mesh(W(ja, _.topo, _.topo + 0.004), aa), _.id, _.ifc, aa);
}
if (_.contraRufo) {
var ka = a.BimTelhado, la = b(N.telhados).filter(function (sa) { return String(sa.id) === String(_.telhado); })[0];
var ma = da.quad, na = ma[0].x - ma[3].x, oa = ma[0].z - ma[3].z, pa = Math.sqrt(na * na + oa * oa) || 1; na /= pa; oa /= pa;
function yEm(sa) { var ta = ka && la ? ka.alturaEm(la, sa.x + na * 0.05, sa.z + oa * 0.05) : null; return (ta == null ? (la ? la.cotaApoio : _.base) : ta) + (la ? +la.espessura || 0 : 0); }
var qa = yEm(da.a), ra = yEm(da.b);
P(new M.Mesh(Q._faces(M, [[[da.a.x, qa, da.a.z], [da.b.x, ra, da.b.z], [da.b.x, ra + 0.12, da.b.z], [da.a.x, qa + 0.12, da.a.z]]]), aa), _.id, _.ifc, aa);
}
});
if (ba) Y(_.id, _.ifc, "Platibanda (sintético " + _.id + ")", { comprimento: _.comprimento, area: _.area, volume: _.volume, contagem: 1 });
});
b(N.calhasEmbutidas).forEach(function (_) {
if (!_ || !_.ok) return;
var $ = S._m(M, "calha"), aa = 0;
if (_.perfil) aa += L(M, Q, _.perfil, $, P, _.id, _.ifc);
else _.segs.forEach(function (ba) {
var ca = ba.quad, da = ca[0], ea = ca[1], fa = ca[2], ga = ca[3];
P(new M.Mesh(W(V(ca), ba.yFundo, ba.yFundo + 0.004), $), _.id, _.ifc, $);
P(new M.Mesh(X(da, ea, ba.yFundo, ba.yBorda), $), _.id, _.ifc, $);
P(new M.Mesh(X(ga, fa, ba.yFundo, ba.yBorda), $), _.id, _.ifc, $);
P(new M.Mesh(X(da, ga, ba.yFundo, ba.yBorda), $), _.id, _.ifc, $);
P(new M.Mesh(X(ea, fa, ba.yFundo, ba.yBorda), $), _.id, _.ifc, $); aa++;
});
if (aa) Y(_.id, _.ifc, "Calha embutida (sintético " + _.id + ")", { comprimento: _.comprimento, area: _.comprimento * _.desenvolvimento, contagem: 1 });
});
function Z(_, $, aa, ba, ca) {
var da = _.map(function (ea) { return [ea[0] + $ * ca, ea[1] + aa * ca, ea[2] + ba * ca]; });
return Q._faces(M, [_, da, [_[0], _[1], da[1], da[0]], [_[1], _[2], da[2], da[1]], [_[2], _[3], da[3], da[2]], [_[3], _[0], da[0], da[3]]]);
}
b(N.rufosEncontro).forEach(function (_) {
if (!_ || !_.ok || !_.encontros.length) return;
var $ = S._m(M, "capa"), aa = h(), ba = { abaTelha: 0.1, abaParede: 0.15, contraDe: 0.1, contraAte: 0.22 }, ca = 0;
var da = b(N.telhados).filter(function (ea) { return String(ea.id) === String(_.telhado); })[0];
_.encontros.forEach(function (ea) {
var fa = ea.dobras || {}, ga = c(fa.abaTelha) ? fa.abaTelha : ba.abaTelha, ha = c(fa.abaParede) ? fa.abaParede : ba.abaParede,
ia = c(ea.contraDe) ? ea.contraDe : ba.contraDe, ja = c(ea.contraAte) ? ea.contraAte : ba.contraAte, ka = ea.nIn;
ea.segs.forEach(function (la) {
var ma = la.fa, na = la.fb, oa = { x: ma.x + ka.x * ga, z: ma.z + ka.z * ga }, pa = { x: na.x + ka.x * ga, z: na.z + ka.z * ga };
function qa(wa, xa) { var ya = aa && da ? aa.topoTelhaEm(da, wa.x, wa.z) : null; return (ya == null ? xa : ya) + 0.002; }
function ra(wa, xa) { return { x: wa.x + ka.x * xa, z: wa.z + ka.z * xa }; }
if (ea.rufo) {
P(new M.Mesh(Z([[ma.x, la.yA + 0.002, ma.z], [na.x, la.yB + 0.002, na.z], [pa.x, qa(pa, la.yB), pa.z], [oa.x, qa(oa, la.yA), oa.z]], 0, 1, 0, 0.004), $), _.id, _.ifc, $);
var sa = ra(ma, 0.004), ta = ra(na, 0.004);
P(new M.Mesh(Z([[sa.x, la.yA, sa.z], [ta.x, la.yB, ta.z], [ta.x, la.yB + ha, ta.z], [sa.x, la.yA + ha, sa.z]], ka.x, 0, ka.z, 0.004), $), _.id, _.ifc, $);
}
var ua = ra(ma, 0.009), va = ra(na, 0.009);
P(new M.Mesh(Z([[ua.x, la.yA + ia, ua.z], [va.x, la.yB + ia, va.z], [va.x, la.yB + ja, va.z], [ua.x, la.yA + ja, ua.z]], ka.x, 0, ka.z, 0.004), $), _.id, _.ifc, $);
ca++;
});
});
if (ca) Y(_.id, _.ifc, "Rufo e contrarrufo de encontro (sintético " + _.id + ")", { comprimento: _.comprimentoContra, peso: _.kgRufo + _.kgContra, contagem: 1 });
});
b(N.condutores).forEach(function (_) {
if (!_ || !_.ok || !(_.alturaM > 0.05) || _.noHidro) return;
var $ = S._m(M, "pvc"), aa = (_.dnDesenho || 100) / 2000;
var ba = new M.Mesh(new M.CylinderGeometry(aa, aa, _.alturaM, 20), $);
ba.position.set(_.x, _.yBase + _.alturaM / 2, _.z); P(ba, _.id, _.ifc, $);
if (_.desvioCalc) [[_.desvioCalc.bocal, _.desvioCalc.p1], [_.desvioCalc.p1, _.desvioCalc.p2]].forEach(function (ca) {
var da = new M.Vector3(ca[0].x, ca[0].y, ca[0].z), ea = new M.Vector3(ca[1].x, ca[1].y, ca[1].z), fa = da.distanceTo(ea); if (!(fa > 0.001)) return;
var ga = new M.Mesh(new M.CylinderGeometry(aa, aa, fa, 20), $); ga.position.copy(da).add(ea).multiplyScalar(0.5);
ga.quaternion.setFromUnitVectors(new M.Vector3(0, 1, 0), ea.clone().sub(da).normalize()); P(ga, _.id, _.ifc, $);
});
Y(_.id, _.ifc, "Condutor vertical pluvial (sintético " + _.id + ")", { comprimento: _.comprimentoTubo || _.alturaM, contagem: 1 });
});
b(N.sancas).forEach(function (_) {
if (!_ || !_.ok) return;
var $ = S._m(M, "forro"), aa = S._m(M, "led"), ba = _.interno, ca = _.contorno, da = _.espessura || 0.0125, ea, fa = ba.length;
for (ea = 0; ea < fa; ea++) { P(new M.Mesh(X(ba[ea], ba[(ea + 1) % fa], _.cota, _.cotaFaixa + da), $), _.id, "IFCCOVERING", $); }
var ga = U(ca.map(function (xa) { return [xa.x, xa.z]; })), ha = U(ba.map(function (xa) { return [xa.x, xa.z]; })).reverse(), ia = [], ja;
try { ja = M.ShapeUtils.triangulateShape(ga.map(T), [ha.map(T)]); } catch (xa) { ja = []; }
var ka = ga.concat(ha);
ja.forEach(function (xa) { xa.forEach(function (ya) { ia.push(ka[ya][0], _.cotaFaixa, ka[ya][1]); }); });
if (ia.length) P(new M.Mesh(Q._geo(M, ia), $), _.id, "IFCCOVERING", $);
var la = b(N.familias).some(function (xa) { return xa && xa.famId === "ra-ilum-fita" && xa.inst && String(xa.inst.Sanca) === String(_.id); });
if (_.luzEf && !la) for (ea = 0; ea < fa; ea++) {
var ma = ba[ea], na = ba[(ea + 1) % fa], oa = na.x - ma.x, pa = na.z - ma.z, qa = Math.sqrt(oa * oa + pa * pa); if (!(qa > 0.05)) continue;
var ra = -pa / qa, sa = oa / qa, ta = 0.035;
var ua = (ma.x + na.x) / 2 - ra * ta, va = (ma.z + na.z) / 2 - sa * ta, wa = new M.Mesh(new M.BoxGeometry(qa, 0.012, 0.02), aa);
wa.position.set(ua, _.cotaFaixa - 0.015, va); wa.rotation.y = -Math.atan2(pa, oa); P(wa, _.id, "IFCLIGHTFIXTURE", aa);
}
Y(_.id, "IFCCOVERING", "Sanca (sintético " + _.id + ")", { comprimento: _.comprimento, area: _.areaDesenvolvida, contagem: 1 });
});
}
};
function K(M, N) {
var O = M && M.grupo && M.grupo.children ? M.grupo.children : [];
for (var P = 0; P < O.length; P++) { var Q = O[P].userData; if (Q && N != null && String(Q.expressID) === String(N)) return Q.matOrig || O[P].material; }
return null;
}
function L(M, N, O, P, Q, R, S) {
var T = 0, U = b(O && O.subs);
function V(X, Y) { return [X.x, Y, X.z]; }
function W(X, Y) { return Math.sqrt((X.x - Y.x) * (X.x - Y.x) + (X.z - Y.z) * (X.z - Y.z)); }
U.forEach(function (X, Y) {
if (!X.ia || !X.oa) return;
var Z = [[V(X.oa, X.ya), V(X.ob, X.yb), V(X.ib, X.yb), V(X.ia, X.ya)],
[V(X.ia, X.ya), V(X.ib, X.yb), V(X.ib, X.yRim), V(X.ia, X.yRim)],
[V(X.oa, X.ya), V(X.ob, X.yb), V(X.ob, X.yRim), V(X.oa, X.yRim)]], _ = U[Y - 1], $ = U[Y + 1];
if (!_ || W(_.b, X.a) > 1e-6) Z.push([V(X.ia, X.ya), V(X.oa, X.ya), V(X.oa, X.yRim), V(X.ia, X.yRim)]);
if (!$ || W($.a, X.b) > 1e-6) Z.push([V(X.ib, X.yb), V(X.ob, X.yb), V(X.ob, X.yRim), V(X.ib, X.yRim)]);
Q(new M.Mesh(N._faces(M, Z), P), R, S, P); T++;
});
return T;
}
J.trocho = L;
a.BimCoberturaUI = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
