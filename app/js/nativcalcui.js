/*RA:975f89d7fd663ceef43bab7d33a4b444:72658863a2b4d4f27035841501ff1a6b*/
(function (a) {
"use strict";
var b = [["dados", "Dados"], ["cargas", "Cargas"], ["resultados", "Resultados"], ["simulacao", "Simulação"], ["detalhe", "Detalhamento"], ["docs", "Documentos"]];
var c = "raerp:fundacoes:";
var d = {};
function e(G) { return String(G == null ? "" : G).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(G) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(G); else if (a.UI && a.UI.toast) a.UI.toast(G); } catch (H) { } }
function g(G, H) { if (G == null || !isFinite(G)) return "-"; return (Math.round(G * Math.pow(10, H)) / Math.pow(10, H)).toFixed(H).replace(".", ","); }
function h(G) { if (G.semSalvar) return {}; try { return JSON.parse(a.localStorage.getItem((G.chave || c) + G.id) || "{}") || {}; } catch (H) { return {}; } }
function i(G, H) { if (G.semSalvar) return; try { a.localStorage.setItem((G.chave || c) + G.id, JSON.stringify(H)); } catch (I) { } }
function j(G) { return (G.dados || []).concat(G.cargas || []); }
function k(G) { var H = {}; j(G).forEach(function (I) { H[I.k] = I.padrao != null ? I.padrao : (I.tipo === "check" ? false : ""); }); return H; }
function l(G, H) {
var I = "nc-" + G.k, J;
if (G.tipo === "check") return '<label class="nc-check"><input type="checkbox" data-nc-k="' + G.k + '"' + (H ? " checked" : "") + "> " + e(G.rotulo) + "</label>";
if (G.tipo === "sel") J = '<select id="' + I + '" data-nc-k="' + G.k + '">' + (typeof G.opcoes === "function" ? G.opcoes(H) : G.opcoes).map(function (K) { return '<option value="' + e(K[0]) + '"' + (String(H) === String(K[0]) ? " selected" : "") + ">" + e(K[1]) + "</option>"; }).join("") + "</select>";
else J = '<input id="' + I + '" data-nc-k="' + G.k + '" type="text" inputmode="' + (G.tipo === "num" ? "decimal" : "text") + '" value="' + e(H) + '" placeholder="' + e(G.ph || "") + '">';
return '<div class="nc-campo"' + (G.largo ? ' style="grid-column:1/-1"' : "") + '><label for="' + I + '">' + e(G.rotulo) + (G.un ? ' <span class="nc-un">' + e(G.un) + "</span>" : "") + "</label>" + J + (G.ajuda ? '<small>' + e(G.ajuda) + "</small>" : "") + "</div>";
}
function m(G, H) {
var I = [], J = {};
G.forEach(function (K) { if (K.se && !K.se(H)) return; var L = K.grupo || ""; if (!J[L]) { J[L] = []; I.push(L); } J[L].push(K); });
return I.map(function (K) { return (K ? "<h4>" + e(K) + "</h4>" : "") + '<div class="nc-grade">' + J[K].map(function (L) { return l(L, H[L.k]); }).join("") + "</div>"; }).join("");
}
function n(G, H) { return G && G.length ? '<p class="nc-acoes">' + G.map(function (I, J) { return '<button type="button" class="btn ghost sm" data-nc-acao="' + H + ":" + J + '">' + e(I.rotulo) + "</button>"; }).join(" ") + "</p>" : ""; }
function o(G) {
if (!G.verificacoes.length) return "";
var H = { ok: "OK", atencao: "RESSALVA", falha: "NÃO", pendente: "PENDENTE" };
return '<table class="nc-tab"><thead><tr><th>Verificação</th><th>Exigido</th><th>Disponível</th><th></th></tr></thead><tbody>' + G.verificacoes.map(function (I) {
return '<tr class="nc-' + I.sit + '"><td>' + e(I.nome) + (I.obs ? "<small>" + e(I.obs) + "</small>" : "") + "<small>" + e([I.norma, I.item].filter(Boolean).join(" ")) + "</small></td>" +
"<td>" + g(I.solicitante, Math.abs(I.solicitante) < 10 ? 3 : 1) + " " + e(I.unidade) + "</td><td>" + g(I.resistente, Math.abs(I.resistente) < 10 ? 3 : 1) + "</td><td><b>" + H[I.sit] + "</b></td></tr>";
}).join("") + "</tbody></table>";
}
function p(G, H) { return H && H.length ? "<h4>" + e(G) + "</h4><ul>" + H.map(function (I) { return "<li>" + e(I) + "</li>"; }).join("") + "</ul>" : ""; }
function q(G) {
if (typeof document === "undefined") return null;
if (d[G.id]) s(d[G.id]);
var H = { f: G, vals: null, res: null, aba: "dados", visor: null, el: null };
var I = h(G), J = G.migrar ? G.migrar(I) : null;
if (J) { I = J.valores; H.aviso = J.aviso; }
H.vals = k(G); Object.keys(I).forEach(function (Q) { if (Q in H.vals) H.vals[Q] = I[Q]; });
var K = G.abas ? b.filter(function (Q) { return G.abas.indexOf(Q[0]) >= 0; }) : b;
if (G.resultado) H.res = G.resultado();
var L = '<div class="nc" data-nc="' + e(G.id) + '"><div class="nc-topo"><nav class="nc-abas">' + K.map(function (Q) { return '<button type="button" data-nc-aba="' + Q[0] + '">' + e((G.rotulos && G.rotulos[Q[0]]) || Q[1]) + "</button>"; }).join("") + "</nav>" +
(G.resultado ? "" : '<button type="button" class="btn primary sm" data-nc-calcular>Calcular</button>') + '</div><div class="nc-situacao" data-nc-sit></div><div class="nc-corpo" data-nc-pag></div></div>';
var M = a.JanelasFlut, N = null;
if (M && M.abrir) N = M.abrir({ tipo: "nativcalc-" + G.id, id: "nativcalc-" + G.id, titulo: G.titulo, html: L, attrCorpo: "data-nc-caixa", attrFechar: "data-nc-fechar", largura: 760, aoFechar: function () { s(H); delete d[G.id]; } });
if (!N) {
var O = document.getElementById("nativcalc-" + G.id); if (O && O.parentNode) O.parentNode.removeChild(O);
N = document.createElement("div"); N.id = "nativcalc-" + G.id; N.className = "nc-veu";
N.innerHTML = '<div class="nc-caixa" role="dialog" aria-label="' + e(G.titulo) + '"><div class="nc-cab"><strong>' + e(G.titulo) + '</strong><button type="button" class="btn sm" data-nc-fechar>Fechar</button></div>' + L + "</div>";
N.addEventListener("click", function (Q) { if (Q.target && Q.target.hasAttribute && Q.target.hasAttribute("data-nc-fechar")) { s(H); delete d[G.id]; if (N.parentNode) N.parentNode.removeChild(N); } });
document.body.appendChild(N);
}
H.el = N; d[G.id] = H;
var P = N.querySelector("[data-nc]");
P.addEventListener("click", function (Q) { E(H, Q); });
P.addEventListener("input", function (Q) { t(H, Q.target, "input"); });
P.addEventListener("change", function (Q) { t(H, Q.target, "change"); });
z(H, G.resultado ? "resultados" : "dados");
return H;
}
function r(G, H) { return G.el.querySelector(H); }
function s(G) {
if (G && G.olho) { G.olho.disconnect(); G.olho = null; }
if (G && G.visor) { try { G.visor.destruir(); } catch (H) { } G.visor = null; }
}
function t(G, H, I) {
if (!H || !H.getAttribute) return;
var J = H.getAttribute("data-nc-k");
if (J) { G.vals[J] = H.type === "checkbox" ? !!H.checked : H.value;
var K = j(G.f).filter(function (N) { return N.k === J && N.aoMudar; })[0];
if (K) { if (I === "change") { var L = K.aoMudar(G.vals) || {}; Object.keys(L).forEach(function (N) { G.vals[N] = L[N]; }); G.res = null; i(G.f, G.vals); z(G, G.aba); } return; }
i(G.f, G.vals); w(G); if ((H.tagName === "SELECT" || H.type === "checkbox") && j(G.f).some(function (N) { return N.se; })) z(G, G.aba); return; }
var M = H.getAttribute("data-nc-3d"); if (M && G.visor) G.visor.opcao(M, !!H.checked);
}
function u(G) { try { return G.f.entrada(G.vals); } catch (H) { return null; } }
function v(G) { if (G.f.velho) return !!(G.res && G.f.velho()); var H = a.NativCalc; return !!(G.res && H && H.desatualizado(G.res, u(G))); }
function w(G) {
var H = r(G, "[data-nc-sit]"); if (!H) return;
var I = G.res;
if (!I) { H.innerHTML = '<span class="nc-pill" style="background:#66707b">Sem cálculo</span>'; return; }
if (!I.ok) { H.innerHTML = '<span class="nc-pill" style="background:#d93025">Não calculou</span> ' + e(I.motivo); return; }
H.innerHTML = '<span class="nc-pill" style="background:' + I.cor + '">' + e(I.situacao) + "</span>" + (v(G) ? ' <span class="nc-pill nc-velho">DESATUALIZADO — os dados mudaram: calcule de novo</span>' : "");
}
function x(G) {
var H = u(G);
G.res = H ? G.f.calcular(H) : { ok: false, motivo: "Confira os dados informados." };
s(G);
z(G, G.res.ok ? "resultados" : "dados");
if (!G.res.ok) f(G.res.motivo);
}
function y(G) { var H = ""; try { H = G.avisoDados ? G.avisoDados() : ""; } catch (I) { H = ""; } return H ? '<p class="nc-erro" data-nc-aviso>' + H + "</p>" : ""; }
function z(G, H) {
G.aba = H; s(G);
var I = G.f, J = r(G, "[data-nc-pag]"), K = G.res, L = K && K.ok, M = "";
[].forEach.call(G.el.querySelectorAll("[data-nc-aba]"), function (O) { O.className = O.getAttribute("data-nc-aba") === H ? "ativa" : ""; });
var N = '<p class="nc-vazio">' + (I.resultado ? e((K && K.motivo) || "Rode o cálculo da ferramenta e abra esta janela de novo.") : "Preencha as abas <b>Dados</b> e <b>" + e((I.rotulos && I.rotulos.cargas) || "Cargas") + "</b> e clique em <b>Calcular</b>.") + "</p>";
if (H === "dados") M = y(I) + (G.aviso ? '<p class="nc-erro">' + e(G.aviso) + "</p>" : "") + n(I.acoesDados, "dados") + m(I.dados, G.vals) + (K && !K.ok ? '<p class="nc-erro">' + e(K.motivo) + "</p>" : "");
else if (H === "cargas") M = n(I.acoesCargas, "cargas") + m(I.cargas, G.vals);
else if (H === "resultados") M = L ? (I.resumo ? I.resumo(K) : "") + o(K) + p("Pendências", K.pendencias) + p("Avisos", K.avisos) + p("Premissas", K.premissas.map(function (O) { return O.nome + ": " + O.valor; })) : N;
else if (H === "simulacao") M = L ? '<div class="nc-3dbar">' + B(I).map(function (O) { return '<label><input type="checkbox" data-nc-3d="' + O[0] + '"' + (O[2] ? " checked" : "") + "> " + O[1] + "</label>"; }).join("") + '<button type="button" class="btn ghost sm" data-nc-montar>Ver a execução</button></div><div class="nc-3d" data-nc-visor></div>' + (I.legenda3d ? I.legenda3d(K) : "") : N;
else if (H === "detalhe") M = L ? (I.figuras ? I.figuras(K).map(function (O) { return '<figure class="nc-fig">' + O.svg + "<figcaption>" + e(O.titulo) + "</figcaption></figure>"; }).join("") : "") + (I.detalhe ? I.detalhe(K) : "") : N;
else if (H === "docs") M = L ? '<p>' + e(I.docsTexto || "Memorial com premissas, verificações (com norma e fonte), desenhos e tabela de aço.") + '</p><p><label>Obra <input type="text" data-nc-obra></label> <label>Responsável <input type="text" data-nc-rt></label> <label>CREA <input type="text" data-nc-crea></label></p><p><button type="button" class="btn primary sm" data-nc-memorial>Abrir o memorial (imprimir / PDF)</button>' + (I.aplicar ? ' <button type="button" class="btn ghost sm" data-nc-aplicar>' + e(I.aplicarRotulo || "Levar para o modelo 3D") + "</button>" : "") + (I.extras || []).map(function (O, P) { return ' <button type="button" class="btn ghost sm" data-nc-extra="' + P + '">' + e(O.rotulo) + "</button>"; }).join("") + "</p>" : N;
J.innerHTML = M;
w(G);
if (H === "simulacao" && L) C(G);
}
var A = [["concreto", "Transparente", true], ["armadura", "Armadura", true], ["solo", "Solo", true], ["pressao", "Pressão", true], ["cargas", "Cargas", true]];
function B(G) { return G.opcoes3d || A; }
function C(G) {
var H = r(G, "[data-nc-visor]"); if (!H) return;
function I() {
if (G.aba !== "simulacao" || !H.parentNode) return;
var L = G.el.querySelector("[data-nc-caixa]") || G.el.querySelector(".nc-caixa");
function M(O) {
if (!L) return;
var P = Math.min(L.getBoundingClientRect().bottom, a.innerHeight), Q = P - H.getBoundingClientRect().top - 14, R = Math.round(Math.max(240, Math.min(620, Q)));
if (Math.abs(R - parseInt(H.style.height || 0, 10)) > 2) H.style.height = R + "px";
if (O && Q < R) L.scrollTop += R - Q;
}
M(true);
if (L && a.ResizeObserver) { G.olho = new a.ResizeObserver(function () { M(false); }); G.olho.observe(L); }
G.visor = a.Nativ3D.montar(H, G.f.cena(G.res));
if (G.visor) { var N = G.visor.info().grupos; [].forEach.call(G.el.querySelectorAll("[data-nc-3d]"), function (O) { var P = O.getAttribute("data-nc-3d"); if (!O.checked && P !== "concreto") G.visor.opcao(P, false); if (P !== "concreto" && N.indexOf(P) < 0) O.parentNode.style.display = "none"; }); }
}
if (a.Nativ3D) { I(); return; }
H.textContent = "Carregando o 3D…";
var J = 0, K = setInterval(function () { if (a.Nativ3D) { clearInterval(K); H.textContent = ""; I(); } else if (++J > 100) { clearInterval(K); H.textContent = "O 3D não carregou. Feche e abra a janela de novo."; } }, 100);
}
function D(G, H) {
var I = null; try { I = a.open("", "_blank"); } catch (M) { I = null; }
if (I && I.document) { I.document.open(); I.document.write(G + "<script>setTimeout(function(){try{window.print()}catch(e){}},700)<\/script>"); I.document.close(); return; }
try { var J = new a.Blob([G], { type: "text/html" }), K = a.URL.createObjectURL(J), L = document.createElement("a"); L.href = K; L.download = H; L.click(); setTimeout(function () { a.URL.revokeObjectURL(K); }, 4000); } catch (M) { f("Não consegui abrir o memorial: " + (M && M.message)); }
}
function E(G, H) {
var I = H.target && H.target.closest ? H.target.closest("button") : H.target; if (!I || !I.getAttribute) return;
var J = I.getAttribute("data-nc-aba"); if (J) { z(G, J); return; }
if (I.hasAttribute("data-nc-calcular")) { x(G); return; }
if (I.hasAttribute("data-nc-montar")) { if (G.visor) G.visor.montagem(); return; }
var K = I.getAttribute("data-nc-acao");
if (K) {
var L = K.split(":"), M = L[0] === "dados" ? G.f.acoesDados : G.f.acoesCargas, N = M[+L[1]], O = N.fn(G.vals) || {};
if (O.erro) { f(O.erro); var P = r(G, "[data-nc-pag]"); var Q = document.createElement("p"); Q.className = "nc-erro"; Q.textContent = O.erro; P.insertBefore(Q, P.firstChild); return; }
Object.keys(O.valores || {}).forEach(function ($) { G.vals[$] = O.valores[$]; });
i(G.f, G.vals); z(G, G.aba);
if (O.msg) { var R = r(G, "[data-nc-pag]"), S = document.createElement("p"); S.className = "nc-nota"; S.textContent = O.msg; R.insertBefore(S, R.firstChild); }
return;
}
if (I.hasAttribute("data-nc-memorial")) {
if (v(G)) { f("Os dados mudaram: calcule de novo antes do memorial."); return; }
if (G.f.podeMemorial && !G.f.podeMemorial()) return;
var T = a.NativMemorial, U = G.f.memorial(G.res), V = function ($) { var aa = r(G, $); return aa ? aa.value : ""; };
U.resultado = G.res; U.obra = { nome: V("[data-nc-obra]") }; U.responsavel = { nome: V("[data-nc-rt]"), crea: V("[data-nc-crea]") }; U.data = new Date().toLocaleDateString("pt-BR");
var W = T.gerar(U); if (!W.ok) { f(W.motivo); return; }
D(W.html, "memorial-" + G.f.id + ".html"); return;
}
var X = I.getAttribute("data-nc-extra");
if (X != null) { if (v(G)) { f("Os dados mudaram: calcule de novo antes."); return; } G.f.extras[+X].fn(); return; }
if (I.hasAttribute("data-nc-aplicar")) {
if (v(G)) { f("Os dados mudaram: calcule de novo antes de levar para o modelo."); return; }
var Y = G.f.aplicar(G.res, G.vals); f(Y.msg);
var Z = r(G, "[data-nc-pag]"), _ = document.createElement("p"); _.className = Y.ok ? "nc-nota" : "nc-erro"; _.textContent = Y.msg; Z.appendChild(_);
}
}
var F = { abrir: q, aberta: function (G) { return d[G] || null; } };
a.NativCalcUI = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
