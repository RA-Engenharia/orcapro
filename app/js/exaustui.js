/*RA:612b5f2e4885bf92eb3227f30881c338:bec7acb7461257ca43aafe08e58b0d7c*/
(function (a) {
"use strict";
function b(C) { return Array.isArray(C) ? C : []; }
function c(C) { return C == null ? "" : String(C); }
function d(C) { return c(C).replace(/[&<>"]/g, function (D) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[D]; }); }
function e() { return a.IncAcsUI && a.IncAcsUI._ui; }
function f() { return a.ExaustAuto; }
function g(C) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(C); } catch (D) {} }
var h = "Exaustor de banheiro", i = ["civil", "hidraulica"], j = "raerp:bim:exaustor", k = 900;
function l() { try { var C = a.Gestao; return C && C._bimSel ? String(C._bimSel) : "geral"; } catch (D) { return "geral"; } }
function m() { try { return JSON.parse(a.localStorage.getItem(j) || "{}") || {}; } catch (C) { return {}; } }
function n(C) { try { a.localStorage.setItem(j, JSON.stringify(C)); } catch (D) {} }
function o() { try { var C = a.EsqAutoUI; return C && C.contexto ? C.contexto() : {}; } catch (D) { return {}; } }
function p(C, D) { var E = m(), F = o(); return { estado: C, avaliarFam: e().avaliar(), ambienteId: D, tipo: E.tipo || "auto", acionamento: E.acionamento || "luz", tensao: E.tensao || 127, destino: E.destino || "auto", entrada: E.entrada || "grelha", municipio: F.municipio }; }
function q(C, D) { return b(D).length ? '<h4 style="margin:10px 0 4px">' + d(C) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + D.map(function (E) { return "<li>" + d(E) + "</li>"; }).join("") + "</ul>" : ""; }
var r = null;
function s(C) {
if (!e() || !f()) { g("O exaustor não carregou. Recarregue a página."); return null; } if (e().trancou(h, i)) return null; var D = e().estado(); if (!D) { g("O editor 3D não está aberto."); return null; }
var E = f().varrer({ estado: D, avaliarFam: e().avaliar() }), F = m();
if (!E.length) { e().janela(h, "<p>Não achei nenhum banheiro com nome no modelo. Use o comando <b>Ambiente</b>, clique dentro do cômodo e dê o nome \"Banheiro\". Depois volte aqui.</p>"); return null; }
if (C) r = String(C); if (!E.some(function (N) { return N.id === r; })) r = (E.filter(function (N) { return N.falta; })[0] || E[0]).id;
var G = E.filter(function (N) { return N.id === r; })[0], H = f().resolver(p(D, r)), I = E.filter(function (N) { return N.falta; });
function J(N, O, P, Q) { return "<label>" + d(O) + ' <select data-exa="' + N + '">' + P.map(function (R) { return '<option value="' + d(R[0]) + '"' + (c(R[0]) === c(Q) ? " selected" : "") + ">" + d(R[1]) + "</option>"; }).join("") + "</select></label>"; }
function K(N) { return N.temJanela ? (N.nossos.length ? "tem janela e exaustor" : "tem janela") : N.exaustor.length ? "com exaustor" : "sem janela"; }
var L = '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-bottom:10px">' + J("comodo", "Cômodo", E.map(function (N) { return [N.id, N.nome + " (" + K(N) + ")"]; }), r) +
J("tipo", "Aparelho", [["auto", "o programa escolhe"], ["parede", "na parede"], ["teto", "no forro"], ["luminaria", "no forro, com luminária"], ["linha", "em linha, dentro do forro"]], F.tipo || "auto") + J("destino", "Sai por", [["auto", "o caminho mais curto"], ["fachada", "fachada"], ["cobertura", "cobertura"], ["shaft", "shaft"]], F.destino || "auto") +
J("acionamento", "Liga", [["luz", "com a luz"], ["tempo", "com a luz e desliga depois"], ["sempre", "sempre ligado"]], F.acionamento || "luz") + J("tensao", "Tensão", [["127", "127 V"], ["220", "220 V"]], F.tensao || 127) + J("entrada", "Entrada de ar", [["grelha", "grelha na porta"], ["vao", "vão embaixo da porta"]], F.entrada || "grelha") + "</div>";
if (!H.ok) L += '<p data-exa-motivo><b>' + d(H.motivo) + "</b></p>" + (H.conflitos.length ? '<button type="button" class="btn sm" data-exa-ver>Mostrar no 3D onde bate</button>' : "");
else {
L += '<div style="display:flex;flex-wrap:wrap;gap:16px"><div style="width:230px">' + f().svg(H, 230) + '<div style="font-size:12px;color:var(--muted,#51606f)">Verde: exaustor. Vermelho: por onde o ar sai. Azul: o ar que entra pela porta.</div></div><div style="flex:1;min-width:240px"><div style="font-weight:600;margin-bottom:4px">' + d(H.equipamento.nome) + "</div>" +
'<table class="tbl" style="width:100%;border-collapse:collapse"><tbody>' + H.medidas.map(function (N) { return "<tr><td>" + d(N.texto) + "</td><td><b>" + d(N.valor) + "</b></td></tr>"; }).join("") + "</tbody></table>" + (H.equipamento.link ? '<p style="margin:6px 0"><a href="' + d(H.equipamento.link) + '" target="_blank" rel="noopener">Ficha do fabricante</a></p>' : "") +
'<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><button type="button" class="btn primary sm" data-exa-usar' + (H.lote ? "" : " disabled") + ">" + (H.lote ? (G.nossos.length ? "Atualizar" : "Colocar") : "Já está assim") + "</button>" + (I.length > 1 ? '<button type="button" class="btn sm" data-exa-todos>Colocar nos ' + I.length + " sem janela</button>" : "") + (G.nossos.length ? '<button type="button" class="btn sm" data-exa-tirar>Tirar</button><button type="button" class="btn sm" data-exa-ver>Mostrar no 3D</button>' : "") + "</div></div></div>" +
q("Avisos", H.avisos) + '<details style="margin-top:8px"><summary>Peças e de onde vem cada número</summary>' + q("Peças", H.itens.map(function (N) { return N.nome + (N.fonte ? " (" + N.fonte + ")" : ""); })) + q("Medidas", H.medidas.map(function (N) { return N.texto + ": " + N.valor + " (" + N.fonte + ")"; })) + "</details>";
}
L += '<label style="display:block;margin-top:12px"><input type="checkbox" data-exa="sozinho"' + (F.sozinho === false ? "" : " checked") + "> Colocar sozinho quando eu fizer um banheiro sem janela</label>";
var M = e().janela(h, L); if (!M) return H;
M.addEventListener("change", function (N) { var O = N.target, P = O && O.getAttribute && O.getAttribute("data-exa"); if (!P) return; if (P === "comodo") { s(O.value); return; } var Q = m(); Q[P] = P === "sozinho" ? !!O.checked : O.value; n(Q); if (P !== "sozinho") s(r); });
M.addEventListener("click", function (N) {
function O(U) { return N.target && N.target.closest && N.target.closest(U); }
if (O("[data-exa-usar]")) {
var P = f().resolver(p(e().estado(), r)); if (!P.ok || !P.lote) { s(r); return; } if (e().aplicar(P.lote, i)) g("Exaustor colocado em " + P.ambiente.nome + ". Ctrl+Z desfaz tudo de uma vez."); s(r);
} else if (O("[data-exa-todos]")) {
var Q = e().estado(), R = [], S = []; I.forEach(function (U) { var V = f().resolver(p(Q, U.id)); if (V.ok) R = R.concat(V.ops); else S.push(U.nome + ": " + V.motivo); });
if (R.length) e().aplicar({ op: "lote", id: "exaustor-todos", origem: "exaustor-auto", pedido: "Exaustores dos banheiros sem janela", ops: R }, i); s(r); g(S.length ? "Sem caminho em " + S.join(" / ") : "Exaustores colocados. Ctrl+Z desfaz tudo de uma vez.");
} else if (O("[data-exa-tirar]")) { var T = f().remover({ estado: e().estado(), ambienteId: r }); if (T && e().aplicar(T, i)) g("Exaustor tirado. Ctrl+Z traz de volta."); s(r); }
else if (O("[data-exa-ver]") && a.ProblemaCard) a.ProblemaCard.mostrarNo3D(H.ok ? G.nossos : H.conflitos.map(function (U) { return U.id; }), "exa-auto");
});
return H;
}
function t(C, D) {
if (typeof document === "undefined") return null; var E = document.getElementById("exa-cartao"); if (E && E.parentNode) E.parentNode.removeChild(E); var F = document.createElement("div"); F.id = "exa-cartao"; F.setAttribute("role", "status");
F.setAttribute("style", "position:fixed;left:50%;bottom:54px;transform:translateX(-50%);z-index:99999;max-width:min(640px,94vw);background:var(--surface,#fff);color:var(--text,#16202a);border:1px solid var(--border,#d5dae1);border-left:5px solid #1f8a4c;border-radius:10px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.28);font:13px/1.45 system-ui,sans-serif");
F.innerHTML = "<div>" + d(C) + '</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + D.map(function (G, H) { return '<button type="button" class="btn sm' + (H ? "" : " primary") + '" data-exa-b="' + H + '">' + d(G[0]) + "</button>"; }).join("") + "</div>";
F.addEventListener("click", function (G) { var H = G.target && G.target.closest ? G.target.closest("[data-exa-b]") : null; if (!H) return; if (F.parentNode) F.parentNode.removeChild(F); var I = D[+H.getAttribute("data-exa-b")][1]; if (I) I(); }); document.body.appendChild(F); return F;
}
var u = null, v = null, w = false;
function x(C) { var D = b(C)[0]; try { return JSON.stringify(D || null).slice(0, 400); } catch (E) { return ""; } }
function y(C, D, E) {
var F = !C || C.obra !== D.obra || Math.abs(D.n - C.n) > 3 || (C.n > 0 && D.n > 0 && C.um !== D.um), G = F ? { vistos: {}, perguntado: {} } : C, H = { mem: G, colocar: [], perguntar: [], anotou: F };
G.obra = D.obra; G.n = D.n; G.um = D.um;
E.forEach(function (I) {
var J = G.vistos[I.id] = G.vistos[I.id] || {};
if (!F && I.falta && !J[I.chave]) H.colocar.push(I.id);
if (!F && I.sobra && G.perguntado[I.id] !== I.chave) { G.perguntado[I.id] = I.chave; H.perguntar.push(I.id); }
J[I.chave] = 1;
});
return H;
}
function z() { if (w) return; if (v) clearTimeout(v); v = setTimeout(A, u ? k : 0); }
function A() {
v = null; if (!e() || !f() || !a.BIM || !a.IncAcsUI.liberada(i)) return; var C = null; try { C = a.BIM.editarOps(); } catch (P) { return; }
var D = null; try { var E = a.BIM.editarEstado && a.BIM.editarEstado(); D = E && E.estado; } catch (P) { D = null; } if (!D) D = e().estado();
if (!D) return; var F = b(D.ambientes).some(function (P) { return P && /banh|lavab|wc|sanit|su[ií]te/i.test(c(P.nome)); }), G = F ? f().varrer({ estado: D, avaliarFam: e().avaliar() }) : [];
var H = y(u, { obra: l(), n: b(C).length, um: x(C) }, G); u = H.mem; if (H.anotou || m().sozinho === false) return;
if (H.colocar.length) {
D = e().estado() || D; var I = [], J = [], K = [], L = null; H.colocar.forEach(function (P) { var Q = f().resolver(p(D, P)); if (Q.ok && Q.lote) { K = K.concat(Q.ops); I.push(Q); L = P; } else if (!Q.ok) J.push([P, Q]); });
w = true; try { if (K.length && e().aplicar({ op: "lote", id: "exaustor-" + I.map(function (P) { return P.ambiente.id; }).join("-"), origem: "exaustor-auto", pedido: "Exaustor de banheiro sem janela", ops: K }, i)) {
u.n = b(a.BIM.editarOps()).length; var M = I[0];
t(I.map(function (P) { return P.ambiente.nome; }).join(", ") + " sem janela para fora: coloquei " + (I.length > 1 ? "os exaustores" : "o exaustor (" + M.equipamento.modelo + ", " + M.caminho.nome + ")") + (M.posicao && M.posicao.forroNovo ? ", com forro para esconder o duto" : "") + ".", [["Ver e ajustar", function () { s(L); }], ["Desfazer", function () { if (a.BIM.desfazer) a.BIM.desfazer(); }], ["Está bom", null]]);
} } finally { w = false; }
if (!I.length && J.length) t(J[0][1].ambiente.nome + " ficou sem janela para fora e sem exaustor. " + J[0][1].motivo, [["Ver opções", function () { s(J[0][0]); }], ["Agora não", null]]);
}
if (H.perguntar.length) { var N = H.perguntar[0], O = G.filter(function (P) { return P.id === N; })[0]; t(O.nome + " agora tem janela que abre para fora. Quer tirar o exaustor?", [["Tirar", function () { var P = f().remover({ estado: e().estado(), ambienteId: N }); if (P) e().aplicar(P, i); }], ["Deixar", null]]); }
}
var B = {
registrar: function (C) {
var D = a.BimRibbon; if (!D || !C || !f()) return false;
D.acrescentar("instalacoes", "Instalações", "Ventilação", [{ id: "exa-auto", rotulo: "Exaustor de\nbanheiro", icone: "varinha", grande: true, dica: "Banheiro sem janela para fora: o programa escolhe o exaustor pela vazão, acha o caminho mais curto do duto sem furar viga, põe a grelha na porta, a veneziana do lado de fora e o ponto elétrico ligado com a luz" }]);
C["exa-auto"] = function () { s(); return true; }; return true;
},
abrir: s, aoMudar: z, decidir: y, _reset: function () { u = null; }
};
a.ExaustUI = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
