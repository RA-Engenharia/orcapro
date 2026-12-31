/*RA:21e7dff7996e637675c7e7b0a18b475f:336a6bfa9e6b83b53db70954f6f3bdaa*/
(function (a) {
"use strict";
function b(z) { return Array.isArray(z) ? z : []; }
function c(z) { return String(z == null ? "" : z).replace(/[&<>"]/g, function (A) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[A]; }); }
function d(z) { var A = Number(z); return isFinite(A) ? A.toFixed(2).replace(".", ",") : "—"; }
function e(z) { var A = Number(z); if (!isFinite(A)) return "—"; var B = A.toFixed(2).split("."); return "R$ " + B[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + B[1]; }
function f(z) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(z); } catch (A) {} }
var g = "raerp:bim:hid-equipar-opcoes";
var h = [["economico", "Econômico (louça com coluna, pia de inox)"], ["medio", "Médio (bancada de pedra; cuba e torneira de preço mediano)"], ["alto", "Alto padrão (fabricante › linha › acabamento de maior preço)"]];
function i() { var z = a.BIM; try { return z && z.editarOps ? z.editarOps() : null; } catch (A) { return null; } }
function j() { var z = a.BimEdit, A = i(); if (!A || !z) return null; try { return z.aplicar(A); } catch (B) { return null; } }
function k() { var z = a.BIM; return z && z.familiaAvaliar ? function (A, B, C) { return z.familiaAvaliar(A, B, C); } : null; }
function l(z) { var A = a.BIM; if (!A || !A.editarLote) { f("O editor 3D não está aberto."); return false; } return !!A.editarLote(z); }
function m() { try { var z = a.localStorage && a.localStorage.getItem(g), A = z ? JSON.parse(z) || {} : {}; return { padrao: A.padrao || "medio", bacia: A.bacia === "valvula" ? "valvula" : "caixa", acessivel: !!A.acessivel, tracar: A.tracar !== false }; } catch (B) { return { padrao: "medio", bacia: "caixa", acessivel: false, tracar: true }; } }
function n(z) { try { if (a.localStorage) a.localStorage.setItem(g, JSON.stringify(z || {})); } catch (A) {} }
function o(z) {
var A = a.BIM, B = []; try { B = (A && A.selecao ? A.selecao().uids : []) || []; } catch (G) { B = []; }
var C = B.map(function (G) { return String(G).replace(/^edit:/, ""); }), D = b(z && z.ambientes).map(function (G) { return String(G.id); });
try { var E = a.BimAmbienteUI, F = E && E.selecionado ? E.selecionado() : null; if (F != null && C.indexOf(String(F)) < 0) C.push(String(F)); } catch (G) {}
return C.filter(function (G) { return D.indexOf(G) >= 0; });
}
function p(z, A) {
if (typeof document === "undefined") return null;
var B = a.JanelasFlut; if (B && B.abrir) { var C = B.abrir({ tipo: "hid-equipar", id: "hid-equipar-modal", titulo: z, html: A, attrCorpo: "", attrFechar: "data-hq-fechar", largura: 600 }); if (C) return C; }
var D = document.getElementById("hid-equipar-modal"); if (D && D.parentNode) D.parentNode.removeChild(D);
var E = document.createElement("div"); E.id = "hid-equipar-modal";
E.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
E.innerHTML = '<div role="dialog" aria-label="' + c(z) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1080px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.3)">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(z) + '</strong><button type="button" data-hq-fechar class="btn sm">Fechar</button></div>' + A + "</div>";
E.addEventListener("click", function (F) { if (F.target === E || (F.target && F.target.hasAttribute && F.target.hasAttribute("data-hq-fechar"))) { if (E.parentNode) E.parentNode.removeChild(E); } });
document.body.appendChild(E);
return E;
}
function q(z) {
z = b(z); if (!z.length) return "";
return '<h4 style="margin:10px 0 4px">Pendências</h4><ul style="margin:0 0 0 18px;padding:0">' + z.map(function (A) {
return "<li>" + c(A.texto) + (b(A.ids).length ? ' <button type="button" class="btn sm" data-hq-mostrar="' + c(b(A.ids).join(",")) + '">Mostrar no 3D</button>' : "") + "</li>";
}).join("") + "</ul>";
}
function r(z, A) { A = b(A); if (!A.length) return ""; return '<h4 style="margin:10px 0 4px">' + c(z) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + A.map(function (B) { return "<li>" + c(B) + "</li>"; }).join("") + "</ul>"; }
function s(z, A) {
var B = j(), C = a.HidEquipar; if (!B || !C) { f("O editor 3D não está aberto (ou o projeto inteligente do hidro não carregou)."); return null; }
var D = m(), E = null;
if (z === "sel") { E = o(B); if (!E.length) { f("Selecione um ambiente (clique no ambiente na planta) ou use \"Em todos os ambientes\"."); return null; } }
if (A && A.ids) E = A.ids;
f("Equipar ambiente: posicionando as peças e conferindo o traçado…");
var F = C.gerar({ estado: B, avaliarFam: k(), ops: i(), ambientes: E, padrao: D.padrao, bacia: D.bacia, acessivel: D.acessivel, tipos: A && A.tipos });
if (!F.ok) { p("Equipar ambiente", "<p>" + c(F.motivo || "não deu para equipar") + "</p>"); return F; }
var G = F.lote ? l(F.lote) : false;
t(F, G, D);
f("Equipar ambiente: " + F.resumo.pecas + " peça(s) em " + F.resumo.ambientes + " ambiente(s)" + (F.pendencias.length ? "; " + F.pendencias.length + " pendência(s)" : "") + (G ? " (Ctrl+Z desfaz)." : "."));
if (G && D.tracar && a.HidKitUI && a.HidKitUI.tracarAuto) {
var H = Object.keys(F.porAmbiente).filter(function (I) { return F.porAmbiente[I].itens.length; }).map(function (I) { return "edit:" + I; });
try { if (H.length) a.setTimeout(function () { a.HidKitUI.tracarAuto({ uids: H }); }, 0); } catch (I) {}
}
return F;
}
function t(z, A, B) {
var C = z.itens.map(function (F) {
var G = F.preco;
return "<tr><td>" + c(F.ambienteNome) + "</td><td>" + c(F.nome) + (F.escolha ? '<br><span style="font-size:11px;color:#667">' + c(F.escolha) + "</span>" : "") + "</td><td>" +
(G ? (G.valor != null ? c(e(G.valor)) : "pela composição") + '<br><span style="font-size:11px;color:#667">' + c(G.fonte || "") + "</span>" + (G.provisorio ? ' <span style="color:#a35a00">(provisório — cotar com o fornecedor)</span>' : "") : "—") +
'</td><td style="font-size:12px">' + b(F.regras).map(c).join("<br>") + "</td></tr>";
}).join("");
var D = "<p><b>" + z.resumo.pecas + "</b> peça(s) em " + z.resumo.ambientes + " ambiente(s) — padrão <b>" + c(B.padrao) + "</b>, bacia " + (B.bacia === "valvula" ? "com válvula" : "com caixa acoplada") +
(A ? " — aplicado num lote (Ctrl+Z desfaz)." : (z.lote ? " — <b>não aplicado</b>." : ": nada a pôr (o ambiente já tem as peças).")) + (B.tracar && A ? " Em seguida: o Traçar automaticamente (confira a prévia)." : "") + "</p>" +
(C ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Ambiente</th><th>Peça</th><th>Preço (fonte)</th><th>Por que ficou ali (regra · fonte)</th></tr></thead><tbody>' + C + "</tbody></table>" : "") +
r("Já tinha (não mexi)", [].concat.apply([], Object.keys(z.porAmbiente).map(function (F) { var G = z.porAmbiente[F]; return b(G.jaTem).map(function (H) { return (G.nome || F) + ": " + H; }); }))) +
q(z.pendencias) + r("Avisos", z.avisos);
var E = p("Equipar ambiente", D);
if (E) E.addEventListener("click", function (F) {
var G = F.target && F.target.closest ? F.target.closest("[data-hq-mostrar]") : null; if (!G) return;
var H = String(G.getAttribute("data-hq-mostrar") || "").split(",").filter(Boolean), I = a.ProblemaCard;
if (I && I.mostrarNo3D) I.mostrarNo3D(H); else { try { a.BIM.enquadrarUids(H.map(function (J) { return "edit:" + J; })); } catch (J) {} }
});
}
function u() {
var z = j(), A = a.HidEquipar, B = a.ProblemaCard; if (!z || !A) { f("O editor 3D não está aberto."); return null; }
var C = m(), D = A.auditar({ estado: z, avaliarFam: k(), ops: i(), padrao: C.padrao, bacia: C.bacia }), E = D.problemas;
var F = E.filter(function (L) { return L.gravidade === "erro"; }), G = E.filter(function (L) { return L.gravidade !== "erro"; });
function H(L) { return L && (b(L.ops).length || L.acao === "tracar") ? (L.texto || true) : false; }
function I(L, M, N) { if (!L.length) return ""; return B ? B.lista(L, { acoes: H, titulo: M, gravidade: N, prefixoIndice: N === "aviso" ? "a" : "e" }) : r(M, L.map(function (O) { return O.titulo + " — " + O.texto; })); }
var J = (E.length ? "" : "<p><b>Nenhum problema</b> nos ambientes sanitários.</p>") + I(F, "Erros (" + F.length + ")", "erro") + I(G, "Avisos (" + G.length + ")", "aviso");
var K = p("Auditar ambientes sanitários", J);
if (K && B) B.ligar(K, {
corrigir: function (L, M) {
var N = String(M).charAt(0) === "a" ? G : F, O = N[+String(M).slice(1)], P = O && b(O.solucoes).filter(function (Q) { return Q.id === L; })[0];
if (!P) return;
if (P.acao === "tracar" && a.HidKitUI && a.HidKitUI.tracarAuto) { if (K.parentNode) K.parentNode.removeChild(K); a.HidKitUI.tracarAuto({ uids: ["edit:" + P.ambiente] }); return; }
if (!b(P.ops).length) return;
if (l({ op: "lote", id: "hq-corr-" + Date.now().toString(36), origem: "hid-equipar", pedido: "Corrigir: " + P.texto, ops: P.ops })) { f("Corrigido: " + P.texto + " (Ctrl+Z desfaz)."); u(); }
},
mostrar: function (L) { B.mostrarNo3D(L); }
});
f("Auditar ambientes: " + F.length + " erro(s), " + G.length + " aviso(s).");
return D;
}
function v() {
var z = m();
var A = p("Equipar ambiente — opções", '<p>Padrão <select data-hq-op="padrao">' + h.map(function (B) { return '<option value="' + B[0] + '"' + (B[0] === z.padrao ? " selected" : "") + ">" + c(B[1]) + "</option>"; }).join("") + "</select></p>" +
'<p>Bacia <select data-hq-op="bacia"><option value="caixa"' + (z.bacia !== "valvula" ? " selected" : "") + '>com caixa acoplada</option><option value="valvula"' + (z.bacia === "valvula" ? " selected" : "") + ">com válvula de descarga</option></select></p>" +
'<p><label><input type="checkbox" data-hq-op="acessivel"' + (z.acessivel ? " checked" : "") + "> Banheiros acessíveis (NBR 9050: bacia e lavatório PNE, box 0,90 × 0,95, barras, giro de Ø 1,50)</label></p>" +
'<p><label><input type="checkbox" data-hq-op="tracar"' + (z.tracar ? " checked" : "") + "> Em seguida, o Traçar automaticamente (você vê a prévia antes)</label></p>" +
'<p style="font-size:12px">Cada peça é a família paramétrica do OrçaPRO, com os pontos de água e de esgoto e o preço (SINAPI da família; a bancada pelo orçamento da marmoraria). Fica gravado neste aparelho.</p>' +
'<button type="button" class="btn primary sm" data-hq-salvar>Salvar</button>');
if (!A) return;
A.addEventListener("click", function (B) {
if (!B.target || !B.target.hasAttribute || !B.target.hasAttribute("data-hq-salvar")) return;
var C = {}; b(A.querySelectorAll("[data-hq-op]")).forEach(function (D) { var E = D.getAttribute("data-hq-op"); C[E] = D.type === "checkbox" ? !!D.checked : D.value; });
n(C); f("Equipar ambiente: padrão " + C.padrao + " (neste aparelho)."); if (A.parentNode) A.parentNode.removeChild(A);
});
}
var w = "hid-equipar", x = "hid-equipar-auditar";
var y = {
registrar: function (z, A) {
A = A || a.BimRibbon; if (!A || !z) return false;
if (!(A.comando && A.comando(w))) try {
A.acrescentar("instalacoes", "Instalações", "Projeto inteligente", [
{ id: w, rotulo: "Equipar\nambiente", icone: "mais", tipo: "menu",
dica: "Põe as peças sanitárias que faltam pelo nome do ambiente (banheiro, suíte, lavabo, PNE, cozinha, área de serviço, gourmet): bacia, lavatório ou bancada com cuba e torneira, box com chuveiro e ralo, pia, tanque e o ponto da lavadora — paramétricas, com os pontos e o preço, respeitando porta, janela e circulação. Um Ctrl+Z desfaz; rodar de novo não duplica.",
itens: [{ id: w + "-sel", rotulo: "No ambiente selecionado", icone: "mais" }, { id: w + "-todos", rotulo: "Em todos os ambientes", icone: "mais" }, { id: w + "-opcoes", rotulo: "Opções (padrão, bacia, PNE, traçar em seguida)", icone: "regua" }] },
{ id: x, rotulo: "Auditar\nambientes", icone: "calculadora", grande: true, dica: "Ambiente sanitário sem a peça obrigatória, peça de água sem o ponto, torneira não escolhida, ponto sem tubo depois do Traçar — cada um com Corrigir e Mostrar no 3D." }
]);
} catch (C) {}
z[w] = function () { return true; };
z[w + "-sel"] = function () { s("sel"); return true; };
z[w + "-todos"] = function () { s("todos"); return true; };
z[w + "-opcoes"] = function () { v(); return true; };
z[x] = function () { u(); return true; };
try { var B = a.BimDisciplinas; if (B && B.declarar) B.declarar([w, w + "-sel", w + "-todos", w + "-opcoes", x], "hidraulica"); } catch (C) {}
return true;
},
_registrarTarde: function () {
try {
var z = a.BimRibbon, A = a.BimCmd; if (!z || !A || !z.aba || !z.aba("instalacoes") || (z.comando && z.comando(w))) return false;
var B = {}; y.registrar(B, z); A.registrar(B);
var C = a.BimShell; if (C && C.pintarFita && C._raiz) C.pintarFita();
return true;
} catch (D) { return false; }
},
equipar: s, auditar: u, opcoes: v, lerOpcoes: m, gravarOpcoes: n
};
(function z() {
var A = a.HidKitUI; if (!A || A._hidEquiparEmbrulho) return;
A._hidEquiparEmbrulho = true;
var B = A.registrar;
if (typeof B === "function") A.registrar = function (D, E) { var F = B.apply(this, arguments); try { y.registrar(D, E); } catch (G) {} return F; };
var C = A.itensMenu;
if (typeof C === "function") A.itensMenu = function (D) {
var E = b(C.apply(this, arguments));
try {
var F = j(), G = D && D.uid ? String(D.uid).replace(/^edit:/, "") : null;
if (G && b(F && F.ambientes).some(function (H) { return String(H.id) === G; })) E = E.concat([{ id: w + "-ctx", rotulo: "Equipar ambiente (peças sanitárias)", fn: function () { s("ids", { ids: [G] }); } }]);
} catch (H) {}
return E;
};
})();
a.HidEquiparUI = y;
if (a.document && a.setTimeout) a.setTimeout(function () { y._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
