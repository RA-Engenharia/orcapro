/*RA:e0173609077e19aa9c91cb3ff50254d0:1275e634d922c2040579799a10c08278*/
(function (a) {
"use strict";
function b(M) { return Array.isArray(M) ? M : []; }
function c(M) { return M == null ? "" : String(M); }
function d(M) { return c(M).replace(/[&<>"]/g, function (N) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[N]; }); }
function e() { return a.IncAcsUI && a.IncAcsUI._ui; }
function f() { return a.ProjLegal; }
function g() { return a.ArqPranchasUI; }
function h(M) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(M); } catch (N) {} }
function i(M, N) { try { if (a.UI && a.UI.toast) a.UI.toast(M, N || "info"); } catch (O) {} }
var j = "Projeto Legal e Segurança", k = "raerp:bim:projlegal", l = ["civil", "hidraulica", "eletrica"], m = 6;
var n = { pronto: ["Pronto", "#1f8a4c"], faltando: ["Faltando", "#b26a00"], erro: ["Erro", "#c62828"], fora: ["Não se aplica", "#5b6b7a"], novo: ["Não conferido", "#5b6b7a"], mudou: ["Mudou", "#b26a00"], conferindo: ["Conferindo…", "#1f6fd1"], desligado: ["Desligado", "#5b6b7a"] };
var o = { erro: "Corrigir", falta: "Falta", aviso: "Melhorar", conferir: "Conferir com o responsável técnico" }, p = { erro: "#c62828", falta: "#b26a00", aviso: "#1f6fd1", conferir: "#5b6b7a" };
var q = { obra: null, cartoes: {}, aberto: null, todos: {}, ocupado: false };
function r() { try { var M = a.Gestao; return M && M._bimSel ? String(M._bimSel) : "geral"; } catch (N) { return "geral"; } }
function s() { try { var M = JSON.parse(a.localStorage.getItem(k) || "{}") || {}; return M[r()] || {}; } catch (N) { return {}; } }
function t(M) { try { var N = JSON.parse(a.localStorage.getItem(k) || "{}") || {}; N[r()] = M; a.localStorage.setItem(k, JSON.stringify(N)); } catch (O) {} }
function u() { try { var M = a.BIM.editarOps(); return M.length + "|" + JSON.stringify(M[M.length - 1] || null).slice(0, 300) + "|" + JSON.stringify(a.IncAcsUI.lerDados()); } catch (N) { return ""; } }
function v() { try { return a.BimFolhaUI && a.BimFolhaUI.registros ? b(a.BimFolhaUI.registros()) : []; } catch (M) { return []; } }
function w() {
var M = a.Prancha, N = []; N.geradas = 0; if (!M || !M.geometriaDe) return N;
v().forEach(function (O) { b(O && O.folhas).forEach(function (P, Q) { if (P.imagemInteira) { N.geradas++; return; } try { N.push({ id: P.id, nome: c(P.codigo || P.nome || P.titulo || Q + 1), geo: M.geometriaDe(O, P) }); } catch (R) {} }); }); return N;
}
function x() {
var M = g(), N = M && M._int, O = N ? N.ctxAtual() : null; if (!O || !O.modelo || !O.modelo.estado) return null;
var P = N.lerMemoria(O.obraKey) || {}, Q = {}; try { Q = a.EsqAutoUI && a.EsqAutoUI.contexto ? a.EsqAutoUI.contexto() : {}; } catch (W) {}
var R = a.IncEstados, S = (P.bombeiro && P.bombeiro.uf) || (R ? R.ufDe(O.obra) : "") || "MG", T = v();
function U(W) { var X = {}, Y; for (Y in P) if (Object.prototype.hasOwnProperty.call(P, Y)) X[Y] = P[Y]; X.jogo = W; if (W === "bombeiro") { var Z = {}; for (Y in (P.bombeiro || {})) Z[Y] = P.bombeiro[Y]; Z.uf = S; X.bombeiro = Z; } return X; }
var V = w(); return { ctx: O, cfg: P, cfgDe: U, modelo: { estado: O.modelo.estado, ops: O.modelo.ops, avaliarFam: O.modelo.avaliarFam }, dados: a.IncAcsUI.lerDados(), uf: S, municipio: Q.municipio, uso: Q.uso, prefeitura: P.legal && P.legal.prefeitura, folhas: V, geradas: V.geradas,
temFolhaBombeiro: P.jogo === "bombeiro" && T.some(function (W) { return W && W.origem === "arq"; }),
gerar: function (W) { return a.ArqPranchas.gerar(O.modelo, N.opcoesDe(O, a.ArqPranchas.normalizarConfig(U(W)))); } };
}
function y(M) { var N = q.cartoes[M]; if (s()[M] === false) return "desligado"; if (!N) return "novo"; if (N.conferindo) return "conferindo"; return N.marca !== u() ? "mudou" : N.r.estado; }
function z(M) { return '<span data-pl-estado="' + M + '" style="display:inline-block;border-radius:10px;padding:1px 9px;font-size:11.5px;font-weight:600;color:#fff;background:' + n[M][1] + '">' + n[M][0] + "</span>"; }
function A(M, N, O) {
var P = b(N.solucoes), Q = P.filter(function (U) { return b(U.ops).length || U.dados; }), R = P.filter(function (U) { return !(b(U.ops).length || U.dados); });
var S = (N.porque ? "<div>" + d(N.fonte ? N.porque.replace(" (" + N.fonte + ")", "") : N.porque) + "</div>" : "") + (N.fonte ? "<div><b>Norma e item:</b> " + d(N.fonte) + (N.grau ? " · " + d(N.grau) : "") + "</div>" : "") + R.map(function (U) { return "<div>" + d(U.texto) + "</div>"; }).join("");
var T = { dados: "Escolher a ocupação", legal: "Preencher", bombeiro: "Preencher", "p11-divisa": "Desenhar a divisa", "acs-banheiro": "Montar o banheiro acessível", "inc-lancar": "Colocar no modelo", "inc-alarme": "Colocar no modelo", acessibilidade: "Preencher", executivo: "Abrir" };
return '<li data-pl-prob="' + M + ":" + O + '" style="list-style:none;border-left:3px solid ' + p[N.nivel] + ';padding:5px 0 5px 10px;margin:6px 0"><div>' + d(N.titulo) + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">' +
Q.map(function (U) { return '<button type="button" class="btn sm primary" data-pl-corrigir="' + d(U.id) + '" title="' + d(U.muda || U.texto) + '">Corrigir' + (Q.length > 1 || U.texto ? ": " + d(U.texto) : "") + "</button>"; }).join("") + (!Q.length && N.tela ? '<button type="button" class="btn sm primary" data-pl-tela="' + d(N.tela) + '">' + (T[N.tela] || "Abrir") + "</button>" : "") + (N.folha ? '<button type="button" class="btn sm" data-pl-folha="' + d(N.folha) + '">Abrir a folha</button>' : "") +
(N.ids.length ? '<button type="button" class="btn sm" data-pl-ver>Mostrar no 3D</button>' : "") + "</div>" + (S ? '<details style="margin-top:3px;font-size:12.5px"><summary>Por quê</summary>' + S + "</details>" : "") + "</li>";
}
function B(M, N) {
var O = N.r, P = ""; ["erro", "falta", "aviso", "conferir"].forEach(function (Q) {
var R = O.problemas.map(function (W, X) { return [W, X]; }).filter(function (W) { return W[0].nivel === Q; }); if (!R.length) return; var S = M + ":" + Q, T = q.todos[S], U = T ? R : R.slice(0, m);
var V = '<ul style="margin:0;padding:0">' + U.map(function (W) { return A(M, W[0], W[1]); }).join("") + "</ul>" + (R.length > U.length ? '<button type="button" class="btn ghost sm" data-pl-todos="' + S + '">Mostrar mais ' + (R.length - U.length) + "</button>" : "");
P += Q === "conferir" ? "<details><summary>" + o[Q] + " (" + R.length + ")</summary>" + V + "</details>" : '<div style="font-weight:600;margin-top:8px;color:' + p[Q] + '">' + o[Q] + " (" + R.length + ")</div>" + V;
});
return P || "<p>Nada a corrigir.</p>";
}
function C(M) {
var N = q.cartoes.bombeiro, O = f().passos(M, N && N.r && y("bombeiro") !== "mudou" ? N.r : null);
return '<div style="font-weight:600;margin-top:12px">Bombeiro em 5 passos</div><ol data-pl-passos style="margin:6px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px">' + O.map(function (P, Q) { return '<li><button type="button" class="btn sm" data-pl-passo="' + P.cmd + '" title="' + d(P.dica) + '" ><b style="color:' + (P.feito ? "#1f8a4c" : "#5b6b7a") + '">' + (P.feito ? "✓" : Q + 1) + "</b> " + d(P.nome) + "</button></li>"; }).join("") + "</ol>";
}
function D(M) {
var N = s(), O = "", P = '<div data-pl="tela"><div style="display:flex;gap:12px;align-items:center;justify-content:space-between;margin-bottom:10px"><span>Confere a obra e gera as folhas de cada órgão. Conferir e gerar não mudam o modelo.</span><button type="button" class="btn primary" style="white-space:nowrap" data-pl-tudo>Conferir tudo</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">';
f().CARTOES.forEach(function (R) {
var S = y(R.id), T = q.cartoes[R.id], U = S === "desligado", V = q.aberto === R.id && T && T.r && !T.conferindo && !U, W = T && T.r && S !== "mudou" && S !== "conferindo" ? T.r.resumo : S === "mudou" ? "O modelo ou os dados mudaram: confira de novo" : S === "novo" ? "Clique em Conferir" : "";
P += '<section data-pl-cartao="' + R.id + '" style="border:1px solid var(--border,#d5dae1);border-radius:10px;padding:12px;' + (V ? "outline:2px solid #1f6fd1;" : "") + (U ? "opacity:.6" : "") + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:15px">' + R.nome + "</b>" + z(S) + '</div><div style="margin:6px 0;min-height:18px">' + d(U ? "Os dados continuam guardados" : W) + "</div>" +
(U ? '<button type="button" class="btn sm" data-pl-ligar="' + R.id + '">Ligar</button>' : '<div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" class="btn sm primary" data-pl-conferir="' + R.id + '">Conferir</button><button type="button" class="btn sm" data-pl-gerar="' + R.id + '"' + (S === "fora" ? " disabled" : "") + ">Gerar tudo</button>" + (T && T.r && T.r.problemas.length && !T.conferindo ? '<button type="button" class="btn ghost sm" data-pl-abrir="' + R.id + '" aria-expanded="' + !!V + '">' + (V ? "Fechar" : "Ver a lista") + "</button>" : "") + "</div>") +
"</section>"; if (V) O = '<section data-pl-lista="' + R.id + '" style="margin-top:12px"><b style="font-size:15px">' + R.nome + ": o que a conferência achou</b>" + B(R.id, T) + "</section>";
});
var Q = y("bombeiro"); if (Q !== "desligado" && Q !== "fora") O = C(M) + O;
return P + '</div>' + O + '<details style="margin-top:12px"><summary>Ligar e desligar nesta obra</summary>' + f().CARTOES.map(function (R) { return '<label style="display:block;margin:3px 0"><input type="checkbox" data-pl-chave="' + R.id + '"' + (N[R.id] === false ? "" : " checked") + "> " + R.nome + "</label>"; }).join("") + '<div class="muted" style="font-size:12px">Desligar esconde a conferência e a geração. Não apaga peça, folha nem dado.</div></details></div>';
}
function E() { return typeof document === "undefined" ? null : document.querySelector('[data-pl="tela"]'); }
function F(M) { var N = E(); if (!N) return; var O = document.createElement("div"); O.innerHTML = D(M || x()); N.parentNode.replaceChild(O.firstChild, N); }
function G(M) {
if (!e() || !f() || !g()) { h("O painel não carregou. Recarregue a página."); return false; } if (q.obra !== r()) q = { obra: r(), cartoes: {}, aberto: null, todos: {}, ocupado: false };
var N = x(); if (!N) { e().janela(j, "<p>Abra o modelo da obra no 3D e volte aqui.</p>"); return false; } if (M) q.aberto = M;
var O = e().janela(j, D(N)); if (!O) return false; if (!O._pl) { O._pl = true; O.addEventListener("click", K); O.addEventListener("change", function (P) { var Q = P.target && P.target.getAttribute && P.target.getAttribute("data-pl-chave"); if (Q) { var R = s(); R[Q] = !!P.target.checked; t(R); F(); } }); } return true;
}
function H(M, N) {
if (q.ocupado) return; M = M.filter(function (P) { return s()[P] !== false; }); if (!M.length) { if (N) N(); return; } q.ocupado = true; M.forEach(function (P) { q.cartoes[P] = { conferindo: true }; }); F(); var O = q;
(function P(Q) {
setTimeout(function () {
if (q !== O || q.obra !== r()) { O.ocupado = false; return; }
var R = u(), S = x(), T = null; try { T = f().conferir(M[Q], S); } catch (U) { T = { id: M[Q], estado: "faltando", contagem: {}, resumo: "A conferência parou", problemas: [{ nivel: "falta", titulo: "A conferência parou: " + c(U && U.message), porque: "", fonte: "", ids: [], solucoes: [] }], folhas: 0 }; }
q.cartoes[M[Q]] = { r: T, marca: R }; if (Q + 1 < M.length) { F(S); P(Q + 1); return; } q.ocupado = false; if (M.length === 1 && T.problemas.length) q.aberto = M[0]; F(S); if (N) N();
}, 30);
})(0);
}
function I(M) {
var N = f().CARTOES.filter(function (Q) { return Q.id === M; })[0], O = x(), P = q.cartoes[M]; if (!N || !O) return;
if (M === "bombeiro" && !c(O.dados.divisao)) { a.IncAcsUI.dados(); return; } if (M === "prefeitura" && !O.prefeitura) { g().abrir(null, "legal"); return; }
Promise.resolve(g().sondarDwg ? g().sondarDwg() : null).then(function (Q) { return !!(Q && Q.disponivel); }, function () { return false; }).then(function (Q) { J(N, O, P, Q); });
}
function J(M, N, O, P) {
var Q = M.id, R = O && O.r && O.marca === u() ? O.r.contagem.erro : 0, S = null; try { S = g().gerar(N.ctx, N.cfgDe(M.jogo), { pdf: true, dxf: true, dwg: P, abas: true }); } catch (T) { S = { ok: false, avisos: [c(T && T.message)] }; }
if (!S || !S.ok) { if (S && S.cancelado) return; i("Não gerou: " + b(S && S.avisos).join(" "), "aviso"); return; }
i(M.nome + ": " + S.folhas.length + (S.folhas.length === 1 ? " folha gerada. " : " folhas geradas. ") + b(S.arquivos).join(", ") + (R ? " Ainda há " + R + (R === 1 ? " erro" : " erros") + " na conferência: corrija antes de protocolar." : ""), R ? "aviso" : "ok"); F();
if (g().abrirResultado) g().abrirResultado(N.ctx, N.cfgDe(M.jogo), S);
}
function K(M) {
var N = M.target; function O(V) { var W = N && N.closest ? N.closest("[" + V + "]") : null; return W ? (W.getAttribute(V) || "sim") : null; } var P, Q, R;
if (O("data-pl-tudo")) { H(f().CARTOES.map(function (V) { return V.id; })); return; } if ((P = O("data-pl-conferir"))) { H([P]); return; } if ((P = O("data-pl-gerar"))) { I(P); return; }
if ((P = O("data-pl-abrir"))) { q.aberto = q.aberto === P ? null : P; F(); return; } if ((P = O("data-pl-todos"))) { q.todos[P] = true; F(); return; } if ((P = O("data-pl-ligar"))) { var S = s(); S[P] = true; t(S); F(); return; }
if ((P = O("data-pl-passo"))) { if (P === "conferir") H(["bombeiro"]); else if (P === "gerar") I("bombeiro"); else if (a.BimShell && a.BimShell.executar) a.BimShell.executar(P); return; }
if ((P = O("data-pl-tela"))) { if (P === "dados") a.IncAcsUI.dados(); else if (/-/.test(P)) a.BimShell.executar(P); else g().abrir(null, P); return; } if ((P = O("data-pl-folha"))) { if (a.BimFolhaUI) a.BimFolhaUI.abrir(P); return; }
Q = N && N.closest ? N.closest("[data-pl-prob]") : null; if (!Q) return; P = Q.getAttribute("data-pl-prob").split(":"); R = q.cartoes[P[0]] && q.cartoes[P[0]].r && q.cartoes[P[0]].r.problemas[+P[1]]; if (!R) return;
if (O("data-pl-ver")) { if (a.ProblemaCard) a.ProblemaCard.mostrarNo3D(R.ids, "proj-legal"); return; }
var T = O("data-pl-corrigir"); if (!T) return; var U = R.solucoes.filter(function (V) { return V.id === T; })[0]; if (!U) return;
if (q.cartoes[P[0]].marca !== u()) { h("O modelo mudou: conferi de novo antes de corrigir."); H([P[0]]); return; }
if (U.dados) { a.IncAcsUI.gravarDados(a.IncAuto.aplicarDados(a.IncAcsUI.lerDados(), U)); h("Corrigido: " + U.texto + ". Muda de volta em Dados da edificação."); H([P[0]]); return; }
if (e().aplicar({ op: "lote", id: "proj-legal-" + Date.now().toString(36), origem: "proj-legal", pedido: "Corrigir: " + U.texto, ops: U.ops }, l)) { h("Corrigido: " + U.texto + ". Ctrl+Z desfaz."); H([P[0]]); }
}
var L = {
registrar: function (M) {
var N = a.BimRibbon; if (!N || !M || !f()) return false;
N.acrescentar("analisar", "Analisar", "Incêndio e acessibilidade", [{ id: "proj-legal", rotulo: "Projeto Legal\ne Segurança", icone: "prancha", grande: true, dica: "Prefeitura, Bombeiro, Acessibilidade e Folhas num painel só: confere, mostra o que corrigir e gera as folhas de cada órgão" }]);
M["proj-legal"] = function () { G(); return true; }; return true;
},
abrir: G, conferir: H, gerar: I, _S: function () { return q; }, _int: { html: D, detalhe: B, contexto: x }
};
a.ProjLegalUI = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
