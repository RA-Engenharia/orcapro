/*RA:debaaa9824cb6f546adbe5b5ed37a6c8:4bc379dccc214b2b52cf3e8b7ecbb094*/
(function (a) {
"use strict";
function b(A) { return Array.isArray(A) ? A : []; }
function c(A) { return String(A == null ? "" : A).replace(/[&<>"]/g, function (B) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[B]; }); }
function d(A) { var B = Number(A); return isFinite(B) ? B.toFixed(2).replace(".", ",") : "—"; }
function e(A) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(A); } catch (B) {} }
var f = "raerp:bim:mobiliario-opcoes";
var g = [["contemporaneo", "Contemporâneo"], ["moderno", "Moderno"], ["industrial", "Industrial"], ["escandinavo", "Escandinavo"], ["minimalista", "Minimalista"]];
var h = [["economico", "Econômico"], ["medio", "Médio"], ["alto", "Alto padrão (fabricante › linha › acabamento)"]];
function i() { var A = a.BIM; try { return A && A.editarOps ? A.editarOps() : null; } catch (B) { return null; } }
function j() { var A = a.BimEdit, B = i(); if (!B || !A) return null; try { return A.aplicar(B); } catch (C) { return null; } }
function k() { var A = a.BIM; return A && A.familiaAvaliar ? function (B, C, D) { return A.familiaAvaliar(B, C, D); } : null; }
function l(A) { var B = a.BIM; if (!B || !B.editarLote) { e("O editor 3D não está aberto."); return false; } return !!B.editarLote(A); }
function m() { try { var A = a.localStorage && a.localStorage.getItem(f), B = A ? JSON.parse(A) || {} : {}; return { estilo: B.estilo || "contemporaneo", padrao: B.padrao || "medio", opcionais: B.opcionais !== false }; } catch (C) { return { estilo: "contemporaneo", padrao: "medio", opcionais: true }; } }
function n(A) { try { if (a.localStorage) a.localStorage.setItem(f, JSON.stringify(A || {})); } catch (B) {} }
function o(A) {
var B = a.BIM, C = []; try { C = (B && B.selecao ? B.selecao().uids : []) || []; } catch (H) { C = []; }
var D = C.map(function (H) { return String(H).replace(/^edit:/, ""); }), E = b(A && A.ambientes).map(function (H) { return String(H.id); });
try { var F = a.BimAmbienteUI, G = F && F.selecionado ? F.selecionado() : null; if (G != null && D.indexOf(String(G)) < 0) D.push(String(G)); } catch (H) {}
return D.filter(function (H) { return E.indexOf(H) >= 0; });
}
function p(A, B) {
if (typeof document === "undefined") return null;
var C = a.JanelasFlut; if (C && C.abrir) { var D = C.abrir({ tipo: "mob", id: "mob-modal", titulo: A, html: B, attrCorpo: "data-mob-caixa", attrFechar: "data-mob-fechar", largura: 600 }); if (D) return D; }
var E = document.getElementById("mob-modal"); if (E && E.parentNode) E.parentNode.removeChild(E);
var F = document.createElement("div"); F.id = "mob-modal";
F.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
F.innerHTML = '<div role="dialog" aria-label="' + c(A) + '" data-mob-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1080px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(A) + '</strong><button type="button" data-mob-fechar class="btn sm">Fechar</button></div>' + B + '</div>';
F.addEventListener("click", function (G) { if (G.target === F || (G.target && G.target.hasAttribute && G.target.hasAttribute("data-mob-fechar"))) { if (F.parentNode) F.parentNode.removeChild(F); } });
document.body.appendChild(F);
return F;
}
function q(A, B) { B = b(B); if (!B.length) return ""; return '<h4 style="margin:10px 0 4px">' + c(A) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + B.map(function (C) { return "<li>" + c(C) + "</li>"; }).join("") + "</ul>"; }
var r = { N: "#1e7a3c", L: "#2d6a9c", S: "#5a6b7a", D: "#6a4c93", P: "#a35a00", "?": "#8a1c1c" };
function s(A) { var B = a.MobRegras, C = String(A || "?"); return '<span title="' + c(B && B.NIVEIS[C] ? B.NIVEIS[C] : C) + '" style="display:inline-block;min-width:16px;text-align:center;border-radius:4px;padding:0 4px;color:#fff;background:' + (r[C] || "#555") + ';font-weight:700;font-size:11px">' + c(C) + "</span>"; }
function t() { var A = a.MobRegras; if (!A) return ""; return '<p style="margin:4px 0 8px;font-size:12px">' + ["N", "L", "S", "D", "P", "?"].map(function (B) { return s(B) + " " + c(A.NIVEIS[B]); }).join(" &nbsp; ") + "</p>"; }
function u(A) { return b(A).map(function (B) { return s(B.nivel) + " " + c(B.texto) + ' <span style="color:#667;font-size:11px" title="' + c(B.fonte) + '">(' + c(B.regra) + ")</span>"; }).join("<br>"); }
function v(A, B) {
var C = j(), D = a.MobAuto; if (!C || !D) { e("O editor 3D não está aberto."); return; }
var E = null, F = m();
if (A === "sel" || A === "refazer") { E = o(C); if (!E.length) { e("Selecione um ambiente (clique no ambiente na planta) ou use \"Em todos os ambientes\"."); return; } }
if (B && B.ids) E = B.ids;
var G = D.gerar({ estado: C, avaliarFam: k(), ambientes: E, estilo: F.estilo, padrao: F.padrao, opcionais: F.opcionais, acessivel: A === "acess", refazer: A === "refazer", ops: i(), tipos: B && B.tipos });
if (!G.ok) { p("Mobiliar ambiente", "<p>" + c(G.motivo) + "</p>"); e(G.motivo); return; }
if (G.lote && B && B.tipos) Object.keys(B.tipos).forEach(function (I) { G.lote.ops.unshift({ op: "ajustarAmbiente", id: I, campos: { params: { Uso_mobiliario: B.tipos[I] } } }); });
var H = G.lote ? l(G.lote) : false;
w(G, H, F);
e("Mobiliar ambiente: " + G.resumo.pecas + " peça(s) em " + G.resumo.ambientes + " ambiente(s)" + (G.pendencias.length ? "; " + G.pendencias.length + " pendência(s)" : "") + ".");
return G;
}
function w(A, B, C) {
var D = a.MobRegras, E = A.itens.filter(function (L) { return L.tipo === "peca"; });
var F = E.map(function (L) {
return "<tr><td>" + c(L.ambienteNome) + "</td><td>" + c(L.nome) + (L.escolha ? '<br><span style="font-size:11px;color:#667">' + c(L.escolha) + "</span>" : "") + "</td><td>" + d(L.L) + " × " + d(L.P) + " × " + d(L.A) + "</td><td>" + c(L.precoTexto) +
(L.provisorio ? ' <span style="color:#a35a00">(provisório — cotar com o fornecedor)</span>' : "") + "</td><td style=\"font-size:12px\">" + u(L.regras) + "</td></tr>";
}).join("");
var G = Object.keys(A.porAmbiente || {}).filter(function (L) { return !A.porAmbiente[L].tipo; });
var H = "";
if (G.length && D) {
var I = Object.keys(D.PROGRAMAS).filter(function (L) { return !D.PROGRAMAS[L].nada; }).map(function (L) { return '<option value="' + c(L) + '">' + c(D.NOMES[L] || L) + "</option>"; }).join("");
H = '<h4 style="margin:10px 0 4px">Ambientes sem tipo reconhecido</h4>' + G.map(function (L) {
var M = (A.leitura && A.leitura.ambientes || []).filter(function (N) { return String(N.id) === String(L); })[0];
return '<div style="display:flex;gap:8px;align-items:center;margin:4px 0">"' + c(M ? M.nome : L) + '" é <select data-mob-tipo="' + c(L) + '"><option value="">— escolha —</option>' + I + '</select><button type="button" class="btn sm" data-mob-tipo-ok="' + c(L) + '">Gravar e mobiliar</button></div>';
}).join("");
}
var J = t() + "<p><b>" + A.resumo.pecas + "</b> peça(s) em " + A.resumo.ambientes + " ambiente(s) — estilo <b>" + c(C.estilo) + "</b>, padrão <b>" + c(C.padrao) + "</b>" +
(B ? " — aplicado num lote (Ctrl+Z desfaz)." : (A.lote ? " — <b>não aplicado</b>." : ": nada a lançar (o que existe já atende).")) + (A.resumo.totalVarejo ? " Peças de varejo: <b>" + c(A.resumo.totalVarejoTexto) + "</b> (o planejado sai pela composição própria, em m²)." : "") + "</p>" +
(F ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Ambiente</th><th>Peça</th><th>L × P × A (m)</th><th>Preço (família)</th><th>Por que ficou ali (regra · fonte)</th></tr></thead><tbody>' + F + "</tbody></table>" : "") +
H + q("Reduções (o que não coube e por quê)", A.reduzidos.map(function (L) { return L.texto; })) + q("Pendências", A.pendencias.map(function (L) { return L.texto; })) +
q("Avisos", A.avisos) + q("Notas", A.itens.filter(function (L) { return L.tipo !== "peca" && L.texto; }).map(function (L) { return L.texto; }));
var K = p("Mobiliar ambiente", J);
if (K) K.addEventListener("click", function (L) {
var M = L.target, N = M && M.getAttribute ? M.getAttribute("data-mob-tipo-ok") : null; if (!N) return;
var O = K.querySelector('[data-mob-tipo="' + N + '"]'), P = O ? O.value : ""; if (!P) { e("Escolha o tipo do ambiente."); return; }
var Q = {}; Q[N] = P; v("todos", { ids: [N], tipos: Q });
});
}
function x() {
var A = j(), B = a.MobAuditor, C = a.ProblemaCard; if (!A || !B) { e("O editor 3D não está aberto."); return; }
var D = B.auditar({ estado: A, avaliarFam: k(), ops: i() }), E = D.problemas;
var F = E.filter(function (L) { return L.gravidade === "erro"; }), G = E.filter(function (L) { return L.gravidade !== "erro"; });
var H = { acoes: function (L) { return L && b(L.ops).length ? (L.texto || true) : false; } };
function I(L, M, N) {
if (!L.length) return "";
var O = { acoes: H.acoes, titulo: M, gravidade: N, prefixoIndice: N === "aviso" ? "a" : "e" };
O.depois = function (P) { return '<p style="font-size:11px;margin:2px 0 0">' + s(P.nivel) + " " + c(P.regra ? P.regra + " — " : "") + c(P.nivelRotulo) + "</p>"; };
return C ? C.lista(L, O) : q(M, L.map(function (P) { return P.titulo; }));
}
var J = t() + (E.length ? "" : "<p><b>Nenhum problema</b> no layout do mobiliário.</p>") + I(F, "Erros (" + F.length + ")", "erro") + I(G, "Avisos (" + G.length + ")", "aviso");
var K = p("Auditar layout do mobiliário", J);
if (K && C) C.ligar(K, {
corrigir: function (L, M) {
var N = String(M).charAt(0) === "a" ? G : F, O = N[+String(M).slice(1)], P = O && b(O.solucoes).filter(function (Q) { return Q.id === L; })[0];
if (!P || !b(P.ops).length) return;
if (l({ op: "lote", id: "mob-corr-" + Date.now().toString(36), origem: (a.MobAuto && a.MobAuto.ORIGEM_AUD) || "mobiliario-auditor", pedido: "Corrigir: " + P.texto, ops: P.ops })) { e("Corrigido: " + P.texto + " (Ctrl+Z desfaz)."); x(); }
},
mostrar: function (L) { C.mostrarNo3D(L); }
});
e("Auditar layout: " + F.length + " erro(s), " + G.length + " aviso(s).");
return D;
}
function y() {
var A = m();
function B(D, E, F) { return '<select data-mob-op="' + D + '">' + E.map(function (G) { return '<option value="' + G[0] + '"' + (G[0] === F ? " selected" : "") + ">" + c(G[1]) + "</option>"; }).join("") + "</select>"; }
var C = p("Estilo e padrão do mobiliário", '<p>Estilo ' + B("estilo", g, A.estilo) + ' &nbsp; Padrão ' + B("padrao", h, A.padrao) + '</p><p><label><input type="checkbox" data-mob-op="opcionais"' + (A.opcionais ? " checked" : "") + '> Lançar também os opcionais (tapete, poltrona, aparador, cômoda, aéreo…) quando couberem</label></p>' +
'<p style="font-size:12px">O estilo filtra o catálogo (sem peça do estilo que caiba, usa a contemporânea — PADROES §5). Econômico = a de menor preço que cabe; médio = a de preço mediano; alto = a linha de arquiteto da categoria (fabricante › linha › acabamento) — preço sob consulta entra como provisório.</p>' +
'<button type="button" class="btn primary sm" data-mob-salvar>Salvar</button>');
if (!C) return;
C.addEventListener("click", function (D) {
if (!D.target || !D.target.hasAttribute || !D.target.hasAttribute("data-mob-salvar")) return;
var E = {}; b(C.querySelectorAll("[data-mob-op]")).forEach(function (F) { var G = F.getAttribute("data-mob-op"); E[G] = F.type === "checkbox" ? !!F.checked : F.value; });
n(E); e("Mobiliário: estilo " + E.estilo + ", padrão " + E.padrao + " (neste aparelho)."); if (C.parentNode) C.parentNode.removeChild(C);
});
}
var z = {
registrar: function (A) {
var B = a.BimRibbon;
if (!B || !A || !a.MobAuto) return false;
B.acrescentar("arquitetura", "Arquitetura", "Mobiliário", [
{ id: "mob-auto", rotulo: "Mobiliar\nambiente", icone: "mais", grande: true, tipo: "menu",
dica: "Lança o mobiliário pelo uso do ambiente (quarto, sala, cozinha, escritório…) com as regras de circulação, porta, janela e encosto — cada peça com preço e a regra que a pôs ali. Um Ctrl+Z desfaz; rodar de novo não duplica; o que você mexeu fica.",
itens: [{ id: "mob-auto-sel", rotulo: "No ambiente selecionado", icone: "mais" }, { id: "mob-auto-todos", rotulo: "Em todos os ambientes", icone: "mais" },
{ id: "mob-auto-refazer", rotulo: "Refazer o automático (selecionado)", icone: "mais" }, { id: "mob-auto-acess", rotulo: "Em todos — projeto acessível (NBR 9050)", icone: "mais" }] },
{ id: "mob-opcoes", rotulo: "Estilo e\npadrão", icone: "regua", grande: true, dica: "Contemporâneo, moderno ou industrial; econômico, médio ou alto padrão (fabricante › linha › acabamento)." },
{ id: "mob-auditar", rotulo: "Auditar\nlayout", icone: "calculadora", grande: true, dica: "Confere circulação, portas, janelas, sobreposição e passagem do layout (automático ou feito à mão) — cada item com Corrigir e Mostrar no 3D." }
]);
A["mob-auto"] = function () { return true; };
A["mob-auto-sel"] = function () { v("sel"); return true; };
A["mob-auto-todos"] = function () { v("todos"); return true; };
A["mob-auto-refazer"] = function () { v("refazer"); return true; };
A["mob-auto-acess"] = function () { v("acess"); return true; };
A["mob-opcoes"] = function () { y(); return true; };
A["mob-auditar"] = function () { x(); return true; };
return true;
},
lancar: v, auditar: x, opcoes: y, lerOpcoes: m, gravarOpcoes: n
};
a.MobAutoUI = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
