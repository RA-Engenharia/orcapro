/*RA:a95c34f3b38c87d9b44a4522a6902186:7c08c446a371a8cbcee6a4ea37390acc*/
(function (a) {
"use strict";
function b() { return a.MetalLigAuto || null; }
function c() { return a.BimMetalUI || null; }
function d(K, L) { if (K == null || K === "") return L; var M = Number(String(K).replace(",", ".")); return isFinite(M) ? M : L; }
function e(K) { return Array.isArray(K) ? K : []; }
function f(K) { return String(K == null ? "" : K).replace(/[&<>"]/g, function (L) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[L]; }); }
function g(K, L) { if (K == null || !isFinite(K)) return "—"; L = L == null ? 1 : L; return (Math.round(K * Math.pow(10, L)) / Math.pow(10, L)).toFixed(L).replace(".", ","); }
function h(K) { return g(d(K, 0) * 100, 0) + " %"; }
function i(K) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(K); } catch (L) {} }
function j(K, L, M) { try { if (a.UI && a.UI.toast) a.UI.toast(K, L || "info", M || 7000); } catch (N) {} }
function k() { var K = c(), L = K && K.estado ? K.estado() : null; return (L && L.caixas) || []; }
function l() { var K = c(); return K && K.novoId ? K.novoId() : "mla-" + Date.now().toString(36) + "-" + Math.round(Math.random() * 1e6).toString(36); }
function m(K, L) {
var M = c(); if (!M || !M.enviar || !K.length) return false;
return !!M.enviar({ op: "lote", id: l(), origem: "metal-lig-auto", pedido: String(L || "").slice(0, 300), ops: K });
}
function n() { try { var K = a.MetalLigSugUI; var L = K && K.materiais ? K.materiais() : null; return L && Object.keys(L).length ? L : null; } catch (M) { return null; } }
function o() { try { var K = a.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return (K && K.fundacoes) || []; } catch (L) { return []; } }
var p = "orcapro:metal:ligauto:";
function q() { var K = a.Gestao; return String((K && K._bimSel) || "geral"); }
var r = {};
function s() {
var K = q(); if (r[K]) return r[K];
var L = null; try { L = JSON.parse(a.localStorage.getItem(p + K) || "null"); } catch (M) { L = null; }
r[K] = b() ? b().cfgOk(L) : { aoLancar: "parafusada", aposCalculo: "ajustar" };
return r[K];
}
function t(K, L) {
var M = s(), N = {}; Object.keys(M).forEach(function (O) { N[O] = M[O]; }); N[K] = L;
N = b() ? b().cfgOk(N) : N; r[q()] = N;
try { a.localStorage.setItem(p + q(), JSON.stringify(N)); } catch (O) { }
i(K === "aoLancar" ? "Ligações ao lançar (esta obra): " + (b() ? b().MEIOS[N.aoLancar] : N.aoLancar) + "." : "Depois do cálculo (esta obra): " + (N.aposCalculo === "sugerir" ? "só sugerir" : "ajustar sozinho") + ".");
return N;
}
function u() {
if (typeof document === "undefined" || document.getElementById("mla-css")) return;
var K = document.createElement("style"); K.id = "mla-css";
K.textContent = ".mla{display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--texto)}.mla p{margin:0}" +
".mla-nota{font-size:11.5px;color:var(--texto-fraco)}.mla-crit{border:2px solid var(--vermelho);border-radius:8px;padding:8px 10px;color:var(--vermelho);font-weight:600}" +
".mla-cargas{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}.mla-cargas input{width:5em;min-height:30px}" +
".mla-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}" +
".mla-op{border:1px solid var(--linha);border-radius:10px;background:var(--card-bg,var(--surface));padding:10px;display:flex;flex-direction:column;gap:6px;min-width:0}" +
".mla-op.ok{border-color:var(--verde)}.mla-op.nok{border-color:var(--vermelho)}.mla-op.na{opacity:.8}.mla-op.aplicada{box-shadow:0 0 0 2px var(--aco,var(--verde))}" +
".mla-op h3{font-size:14px;margin:0}.mla-chips{display:flex;flex-wrap:wrap;gap:4px}.mla-chip{font-size:11px;border:1px solid var(--linha);border-radius:999px;padding:1px 8px;color:var(--texto-fraco)}" +
".mla-chip.ok{color:var(--verde);border-color:var(--verde)}.mla-chip.nok{color:var(--vermelho);border-color:var(--vermelho)}" +
".mla-op ul{margin:0;padding-left:16px;font-size:11.5px}.mla-op table{width:100%;border-collapse:collapse;font-size:11px}.mla-op td{border-top:1px solid var(--linha);padding:2px 4px;vertical-align:top}" +
".mla-op .acoes{margin-top:auto;display:flex;gap:6px;flex-wrap:wrap}" +
".mla-perg{position:fixed;left:16px;bottom:56px;z-index:45;max-width:min(420px,calc(100vw - 32px));background:var(--surface);color:var(--texto);border:1px solid var(--aco,var(--linha));border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:10px 12px;display:flex;flex-direction:column;gap:6px;font-size:13px}" +
".mla-perg p{margin:0}.mla-perg .acoes{display:flex;gap:6px;flex-wrap:wrap}" +
"@media (max-width:760px){.mla-ops{grid-template-columns:1fr}}";
document.head.appendChild(K);
}
var v = { ultimoLancar: null, ultimoBalanco: null, ultimoAplicado: null, ultimoCalculo: null };
function w(K, L) {
var M = b(); if (!M) return null;
var N = M.aoLancar(K || k(), L, { meio: s().aoLancar, novoId: l, materiais: n() });
v.ultimoLancar = N;
return N;
}
function x(K) {
if (!K) return;
if (K.pendentes.length) j(K.pendentes.map(function (L) { return L.texto; }).join(" "), "aviso", 9000);
if (K.balanco && K.balanco.perguntar) A(K.viga, K.balanco.ponta);
else if (K.balanco && K.balanco.marcada) E(K.viga, { ponta: K.balanco.ponta, aplicarMelhor: true });
}
var y = null;
function z() { if (y && y.parentNode) y.parentNode.removeChild(y); y = null; }
function A(K, L) {
if (typeof document === "undefined" || !document.body) return false;
u(); z();
var M = document.createElement("div"); M.className = "mla-perg"; M.setAttribute("data-mla", "pergunta"); M.setAttribute("data-mla-viga", String(K)); M.setAttribute("role", "alertdialog");
M.innerHTML = "<p>A " + (L === "a" ? "ponta inicial" : "ponta final") + " da viga não encosta em nada. Ela é <b>livre (balanço)</b>?</p>" +
'<p class="mla-nota">Se for: engaste, mão-francesa e tirante/consolo comparados pelo peso próprio + a carga que você declarar; a melhor é aplicada e você troca. Balanço com ligação rotulada é mecanismo.</p>' +
'<div class="acoes"><button class="btn primary sm" data-mla-sim>É balanço — ver as soluções</button><button class="btn ghost sm" data-mla-nao>Não — vou apoiar depois</button></div>';
M.addEventListener("click", function (N) {
var O = N.target && N.target.closest ? N.target.closest("[data-mla-sim],[data-mla-nao]") : null; if (!O) return;
z();
if (O.hasAttribute("data-mla-sim")) E(K, { ponta: L, aplicarMelhor: true });
else i("Ponta sem apoio: se ficar assim, o cálculo acusa (balanço com ligação rotulada = mecanismo).");
});
document.body.appendChild(M); y = M;
setTimeout(function () { if (y === M) z(); }, 25000);
return true;
}
function B(K) { var L = k().filter(function (N) { return String(N.id) === String(K); })[0], M = L && L.metal && L.metal.cria && L.metal.cria.servico; return M ? { q: d(M.q, 0), P: d(M.P, 0) } : { q: 0, P: 0 }; }
function C(K, L) {
var M = !K.aplicavel ? "na" : K.passa ? "ok" : "nok", N = !!K.pilarAConfirmar;
return '<div class="mla-op ' + M + (L ? " aplicada" : "") + '" data-mla-sol="' + f(K.id) + '"><h3>' + K.rank + "º " + f(K.nome) + "</h3>" +
'<div class="mla-chips"><span class="mla-chip ' + (K.passa ? "ok" : "nok") + '" data-mla="sit">' + (K.aplicavel ? (K.passa ? "passa (pré-dim.)" : N ? "pilar a confirmar no cálculo" : "não passa") + " · " + h(K.aproveitamento) : "não se aplica") + "</span>" +
(K.aplicavel ? '<span class="mla-chip" data-mla="custo">' + g(K.custo.kg, 1) + " kg de aço · índice " + g(K.custo.indice, 1) + (K.custo.rel != null ? " · custo relativo " + g(K.custo.rel, 2) : "") + "</span>" : "") +
(L ? '<span class="mla-chip ok" data-mla="aplicada">aplicada</span>' : "") + '<span class="mla-chip nok">' + f(b().TXT_AC) + "</span></div>" +
"<p>" + f(K.situacao) + "</p>" +
(K.precisa.length ? "<p><b>Precisa:</b></p><ul>" + K.precisa.map(function (O) { return "<li>" + f(O) + "</li>"; }).join("") + "</ul>" : "") +
(K.verificacoes.length ? "<details><summary>Verificações (" + K.verificacoes.length + ")</summary><table>" + K.verificacoes.map(function (O) { return "<tr><td>" + f(O.nome) + (O.item ? '<br><span class="mla-nota">' + f(O.item) + "</span>" : "") + '</td><td style="text-align:right;white-space:nowrap;color:' + (O.razao <= 1 + 1e-9 ? "var(--verde)" : "var(--vermelho)") + '">' + h(O.razao) + "</td></tr>"; }).join("") +
K.ligacoes.map(function (O) { return "<tr><td>Ligação " + f(O.rotulo) + ": " + f(O.nome || O.motivo || "") + (O.resumo ? '<br><span class="mla-nota">' + f(O.resumo) + "</span>" : "") + '</td><td style="text-align:right;color:' + (O.ok ? "var(--verde)" : "var(--vermelho)") + '">' + (O.ok ? h(O.razao) : "não passa") + "</td></tr>"; }).join("") + "</table></details>" : "") +
(K.naoVerificado.length ? '<ul class="mla-nota">' + K.naoVerificado.map(function (O) { return "<li>Não verificado aqui: " + f(O) + "</li>"; }).join("") + "</ul>" : "") +
'<div class="acoes">' + (K.aplicavel && (K.passa || N) ? '<button class="btn ' + (L ? "ghost" : "primary") + ' sm" data-mla-aplicar="' + f(K.id) + '">' + (L ? "Aplicar de novo" : "Aplicar esta") + "</button>" : '<span class="mla-nota" data-mla="bloq">' + f(!K.aplicavel ? K.motivo : "não passa no pré-dimensionamento: não aplicável") + "</span>") + "</div></div>";
}
function D(K, L) {
var M = K.cargas;
return '<div class="mla" data-mla="painel-balanco" data-modal-largo data-mla-viga="' + f(K.viga) + '" data-mla-melhor="' + f(K.melhor || "") + '">' +
"<p><b>Viga " + f(K.viga) + "</b> em balanço a partir do pilar " + f(K.apoio) + " (" + f(K.face) + ") — " + f(M.texto) + ".</p>" +
'<div class="mla-cargas"><label>Carga de serviço no balanço <input data-mla="q" inputmode="decimal" value="' + f(g(M.q, 2)) + '"> kN/m</label><label>Carga na ponta <input data-mla="P" inputmode="decimal" value="' + f(g(M.P, 1)) + '"> kN</label><button class="btn ghost sm" data-mla="recalcular">Recalcular</button></div>' +
(K.critico ? '<div class="mla-crit" data-mla="critico">' + f(K.texto) + "</div>" : '<p data-mla="melhor">' + f(K.texto) + "</p>") +
'<div class="mla-ops">' + K.opcoes.map(function (N) { return C(N, N.id === L); }).join("") + "</div>" +
'<p class="mla-nota">' + f(K.criterio) + " O pré-dimensionamento não aprova: calcule a estrutura (Cálculo › Estrutura desenhada) — as ligações são confirmadas ou ajustadas com os esforços da análise.</p></div>";
}
function E(K, L) {
L = L || {};
var M = b(); if (!M || !a.UI) return null;
u();
var N = L.servico || B(K);
var O = M.balanco(k(), K, { ponta: L.ponta, servico: N, meio: s().aoLancar, materiais: n() });
v.ultimoBalanco = O;
if (!O.ok) { j("Balanço: " + O.motivo, "aviso", 8000); i("Balanço: " + O.motivo); return O; }
var P = null;
if (L.aplicarMelhor && O.melhor) { var Q = F(K, O.melhor, { servico: N, ponta: O.ponta, silencioso: true }); if (Q && Q.ok) { P = O.melhor; O = M.balanco(k(), K, { ponta: O.ponta, servico: N, meio: s().aoLancar, materiais: n() }); v.ultimoBalanco = O; } }
else { var R = k().filter(function (T) { return String(T.id) === String(K); })[0]; P = R && R.metal && R.metal.cria && R.metal.cria.balanco ? R.metal.cria.balanco.solucao : null; }
UI.modal("Viga em balanço — 3 soluções", D(O, P), [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var S = document.querySelector("[data-mla='painel-balanco']");
if (S) S.addEventListener("click", function (T) {
var U = T.target && T.target.closest ? T.target.closest("[data-mla-aplicar],[data-mla='recalcular']") : null; if (!U) return;
T.preventDefault();
var V = d((S.querySelector("[data-mla='q']") || {}).value, 0), W = d((S.querySelector("[data-mla='P']") || {}).value, 0);
if (U.getAttribute("data-mla") === "recalcular") { UI.fecharModal(); E(K, { ponta: O.ponta, servico: { q: V, P: W } }); return; }
var X = U.getAttribute("data-mla-aplicar"), Y = F(K, X, { servico: { q: V, P: W }, ponta: O.ponta });
if (Y && Y.ok) { UI.fecharModal(); E(K, { ponta: O.ponta, servico: { q: V, P: W } }); }
});
i("Balanço da viga " + K + ": " + O.texto);
if (O.critico) j(O.texto, "erro", 10000);
return O;
}
function F(K, L, M) {
M = M || {};
var N = b(); if (!N) return null;
var O = N.aplicarBalanco(k(), K, L, { ponta: M.ponta, servico: M.servico, meio: s().aoLancar, novoId: l, materiais: n() });
v.ultimoAplicado = O;
if (!O.ok) { j("Balanço: " + O.motivo, "aviso", 9000); return O; }
if (!m(O.ops, "Balanço — " + O.solucao.nome)) { j("O editor recusou a solução do balanço.", "erro"); return { ok: false, motivo: "editor recusou" }; }
var P = O.resumo + (O.pendentes.length ? " " + O.pendentes.join(" ") : "") + " Ctrl+Z desfaz.";
i(P); if (!M.silencioso) j(P, O.pendentes.length ? "aviso" : "ok", 8000);
return O;
}
function G(K) {
var L = b(); if (!L || !K || !K.ok) { v.ultimoCalculo = null; return null; }
var M = s(), N = L.aposCalculo(K, k(), { modo: M.aposCalculo, meio: M.aoLancar !== "nao" ? M.aoLancar : null, novoId: l, materiais: n(), fundacoes: o() });
N.enviado = false;
if (N.ops.length) {
N.enviado = m(N.ops, "Ligações ajustadas pelo cálculo — " + N.resumo);
if (!N.enviado) N.resumo += " (o editor recusou a troca)";
N.familiaMudou = N.itens.some(function (O) { return O.familiaMudou && O.acao === "ajustada"; });
}
v.ultimoCalculo = N;
if (N.itens.length || N.criticos.length) i("Ligações e cálculo: " + N.resumo);
return N;
}
var H = { confirmada: "confirmada", ajustada: "ajustada", sugerida: "sugestão", critico: "CRÍTICO", pendente: "a confirmar" };
function I(K) {
if (!K) return "";
var L = "";
if (K.criticos.length) L += '<div class="ml-prob" data-ml="balanco-critico"><h4 style="margin:0 0 6px">Balanço com ligação rotulada</h4>' + K.criticos.map(function (N) { return "<p><b>" + f(N.texto) + "</b></p>"; }).join("") + "</div>";
if (K.itens.length) {
var M = K.itens.filter(function (N) { return N.acao !== "confirmada"; });
L += '<div class="ml-card" data-ml="lig-ajustadas"><h4>Ligações ajustadas pelo cálculo</h4><p class="ml-nota" style="margin-top:0">' + f(K.resumo) + (K.modo === "sugerir" ? " Modo \"só sugerir\": nada mudou no modelo." : K.enviado ? " A troca entrou no modelo num lote só — Ctrl+Z desfaz." : "") +
(K.familiaMudou ? " A família de alguma ligação mudou para combinar com o nó que o cálculo considerou." : "") + "</p>" +
'<table class="ml-t"><thead><tr><th>Ligação</th><th>Situação</th><th>Antes</th><th>Depois</th><th>Razão</th></tr></thead><tbody>' +
K.itens.map(function (N) { return '<tr data-ml-lig="' + f(N.lig) + '" data-ml-acao-lig="' + f(N.acao) + '"><td>' + f(N.pecas.join(" × ")) + '</td><td style="color:' + (N.acao === "critico" ? "var(--ml-erro)" : N.acao === "confirmada" || N.acao === "ajustada" ? "var(--ml-ok)" : "var(--ml-aviso)") + '"><b>' + f(H[N.acao] || N.acao) + "</b></td><td>" + f(N.antes) + "</td><td>" + f(N.depois || "—") + '</td><td class="ml-nota">' + f(N.razao) + "</td></tr>"; }).join("") +
"</tbody></table>" + (M.length ? "" : '<p class="ml-nota">Todas passaram como foram desenhadas.</p>') +
'<p class="ml-nota">Depois do cálculo <select data-ml-campo="ligAutoModo"><option value="ajustar"' + (K.modo === "ajustar" ? " selected" : "") + '>ajustar sozinho</option><option value="sugerir"' + (K.modo === "sugerir" ? " selected" : "") + ">só sugerir</option></select> (vale para esta obra, a partir do próximo cálculo)</p></div>";
}
if (K.travamentos.length) L += '<div class="ml-card" data-ml="travamento"><h4>Travamento sugerido (flambagem lateral com torção)</h4><ul class="ml-l">' + K.travamentos.map(function (N) { return '<li class="' + (N.reprova ? "ml-aviso" : "ml-nota") + '">' + f(N.texto) + " <b>" + f(N.sugestao) + "</b></li>"; }).join("") + "</ul></div>";
return L;
}
var J = {
cfg: s, definir: t, aoLancar: w, depoisDeLancar: x, perguntarBalanco: A, fecharPergunta: z, balanco: E, aplicar: F,
aposCalculo: G, quadroHtml: I,
ultimo: function () { return v; },
_zerar: function () { r = {}; v = { ultimoLancar: null, ultimoBalanco: null, ultimoAplicado: null, ultimoCalculo: null }; }
};
a.MetalLigAutoUI = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
