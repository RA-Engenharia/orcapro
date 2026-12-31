/*RA:d69f9d162bbf1739ddc6dd32d8f90b50:424f8f8f12a90eec8fc1d247008b6836*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B) { return String(B == null ? "" : B).replace(/[&<>"]/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[C]; }); }
function d(B) { var C = Number(B); return isFinite(C) ? C.toFixed(2).replace(".", ",") : "—"; }
function e(B) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(B); } catch (C) {} }
var f = "raerp:bim:esquadrias-criterios";
var g = "raerp:bim:esquadrias-codigo";
function h() {
var B = a.BIM, C = a.BimEdit;
if (!B || !B.editarOps || !C) return null;
try { return C.aplicar(B.editarOps()); } catch (D) { return null; }
}
function i() { var B = a.BIM; return B && B.familiaAvaliar ? function (C, D, E) { return B.familiaAvaliar(C, D, E); } : null; }
function j(B) {
var C = a.BIM;
if (!C || !C.editarLote) { e("O editor 3D não está aberto."); return false; }
return !!C.editarLote(B);
}
function k() { try { var B = a.localStorage && a.localStorage.getItem(f); return B ? JSON.parse(B) || {} : {}; } catch (C) { return {}; } }
function l(B) { try { if (a.localStorage) a.localStorage.setItem(f, JSON.stringify(B || {})); } catch (C) {} }
function m() { try { var B = a.localStorage && a.localStorage.getItem(g); return B ? JSON.parse(B) || {} : {}; } catch (C) { return {}; } }
function n(B) { try { if (a.localStorage) a.localStorage.setItem(g, JSON.stringify(B || {})); } catch (C) {} }
function o() {
try {
var B = a.Gestao, C = B && B._bimSel && a.Store && a.Auth ? a.Store.obter(a.Auth.empresaId(), "obras", B._bimSel) : null;
return C ? String(C.local || C.endereco || "") : "";
} catch (D) { return ""; }
}
function p() {
var B = m(), C = a.EsqCodigo;
return { municipio: B.municipio != null && B.municipio !== "" ? B.municipio : o(), uso: B.uso || (C ? C.USO_PADRAO : "residencial_unifamiliar"), usoEscolhido: !!B.uso };
}
function q(B) {
if (!B) return "";
var C = a.EsqCodigo, D = C && C.USOS ? C.USOS[B.uso] || B.uso : B.uso;
return '<p style="margin:4px 0 8px;font-size:12px">' + v(B.nivel) + " <b>Código de obras: " + c(B.nome) + "</b> — " + c(B.fonte) + ". Uso: " + c(D) + (B.usoAssumido || !p().usoEscolhido ? " (assumido; mude em Critérios das esquadrias)" : "") + "." +
(B.aviso ? ' <b style="color:#a35a00">' + c(B.aviso) + "</b>" : "") + (B.conferir ? " " + c(B.conferir) : "") + "</p>";
}
function r(B) {
var C = a.BIM, D = []; try { D = (C && C.selecao ? C.selecao().uids : []) || []; } catch (I) { D = []; }
var E = D.map(function (I) { return String(I).replace(/^edit:/, ""); }), F = b(B && B.ambientes).map(function (I) { return String(I.id); });
try { var G = a.BimAmbienteUI, H = G && G.selecionado ? G.selecionado() : null; if (H != null && E.indexOf(String(H)) < 0) E.push(String(H)); } catch (I) {}
return E.filter(function (I) { return F.indexOf(I) >= 0; });
}
function s(B, C) {
if (typeof document === "undefined") return null;
var D = a.JanelasFlut; if (D && D.abrir) { var E = D.abrir({ tipo: "esq", id: "esq-modal", titulo: B, html: C, attrCorpo: "data-esq-caixa", attrFechar: "data-esq-fechar", largura: 600 }); if (E) return E; }
var F = document.getElementById("esq-modal"); if (F && F.parentNode) F.parentNode.removeChild(F);
var G = document.createElement("div"); G.id = "esq-modal";
G.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
G.innerHTML = '<div role="dialog" aria-label="' + c(B) + '" data-esq-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:980px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(B) + '</strong><button type="button" data-esq-fechar class="btn sm">Fechar</button></div>' + C + '</div>';
G.addEventListener("click", function (H) { if (H.target === G || (H.target && H.target.hasAttribute && H.target.hasAttribute("data-esq-fechar"))) { if (G.parentNode) G.parentNode.removeChild(G); } });
document.body.appendChild(G);
return G;
}
function t(B, C) {
C = b(C); if (!C.length) return "";
return '<h4 style="margin:10px 0 4px">' + c(B) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + C.map(function (D) { return "<li>" + c(D) + "</li>"; }).join("") + "</ul>";
}
var u = { A: "#1e7a3c", B: "#a35a00", C: "#2d6a9c", X: "#8a1c1c" };
function v(B) { var C = String(B || "X").charAt(0), D = a.EsqRegras; return '<span title="' + c(D ? D.rotuloNivel(C) : C) + '" style="display:inline-block;min-width:18px;text-align:center;border-radius:4px;padding:0 4px;color:#fff;background:' + (u[C] || "#555") + ';font-weight:700">' + c(C) + "</span>"; }
function w() {
var B = a.EsqRegras; if (!B) return "";
return '<p style="margin:4px 0 8px;font-size:12px">' + ["A", "B", "C"].map(function (C) { return v(C) + " " + c(B.NIVEIS[C]); }).join(" &nbsp; ") + "</p>";
}
function x(B) {
var C = h(), D = a.EsqAuto; if (!C || !D) { e("O editor 3D não está aberto."); return; }
var E = null;
if (B === "sel") { E = r(C); if (!E.length) { e("Selecione um ambiente (clique no ambiente na planta) ou use \"Em todos os ambientes\"."); return; } }
var F = p();
var G = D.gerar({ estado: C, avaliarFam: i(), ambientes: E, criterios: k(), acessivel: B === "acess", municipio: F.municipio, uso: F.uso });
if (!G.ok) { s("Portas e janelas automáticas", "<p>" + c(G.motivo) + "</p>"); e(G.motivo); return; }
var H = G.lote ? j(G.lote) : false;
var I = a.EsqRegras, J = G.itens.filter(function (M) { return M.tipo === "porta" || M.tipo === "janela"; });
var K = J.map(function (M) {
var N = M.sinapi || {};
return "<tr><td>" + c(M.id) + "</td><td>" + c(M.ambienteNome) + "</td><td>" + (M.tipo === "porta" ? "Porta " + d(M.folha) + " × 2,10" + (M.abreEm ? " · abre para " + c(M.abreEm) : "") : "Janela " + d(M.largura) + " × " + d(M.altura) + " · peitoril " + d(M.peitoril)) + "</td><td>" +
(N.codigo ? "SINAPI " + c(N.codigo) + (N.aproximada ? ' <span style="color:#a35a00">(' + c(N.aproximada) + ")</span>" : "") : '<span style="color:#a35a00">sem composição — ' + c(N.motivo || "") + "</span>") + "</td><td style=\"font-size:12px\">" + b(M.regras).map(c).join("<br>") + "</td></tr>";
}).join("");
var L = w() + q(G.codigo) + "<p><b>" + G.resumo.portas + "</b> porta(s) e <b>" + G.resumo.janelas + "</b> janela(s) em " + G.resumo.ambientes + " ambiente(s)" + (H ? " — aplicado num lote (Ctrl+Z desfaz)." : (G.lote ? " — <b>não aplicado</b>." : ": nada a lançar (o que existe já atende).")) + "</p>" +
(K ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Peça</th><th>Ambiente</th><th>O quê</th><th>Orçamento</th><th>Regras aplicadas</th></tr></thead><tbody>' + K + "</tbody></table>" : "") +
'<p style="font-size:12px;margin-top:8px">' + v("B") + " Iluminação pelo VÃO (1/6 e 1/8, art. 53) e ventilação pela área que ABRE (≥ 50 % da iluminação exigida, art. 54): Uberlândia LC 524/2011 — <b>provisório, conferir o texto consolidado</b>; outro município: padrão nacional conservador, conferir o código de obras. " + v("A") + " Divisa 1,50 m: Código Civil art. 1.301 (e, em Uberlândia, art. 47 da LC 524). " + v("A") + " Vão livre 0,80 e banheiro acessível abrindo para fora: NBR 9050:2020. " + v("C") + " Peitoril, verga, boneca e largura por ambiente: critério RA (editável em \"Critérios das esquadrias\").</p>" +
t("Pendências", G.pendencias.map(function (M) { return M.texto; })) + t("Avisos", G.avisos);
s("Portas e janelas automáticas", L);
e("Portas e janelas automáticas: " + G.resumo.portas + " porta(s), " + G.resumo.janelas + " janela(s)" + (G.pendencias.length ? "; " + G.pendencias.length + " pendência(s)" : "") + ".");
return G;
}
function y() {
var B = h(), C = a.EsqAuditor, D = a.ProblemaCard; if (!B || !C) { e("O editor 3D não está aberto."); return; }
var E = p();
var F = C.auditar({ estado: B, avaliarFam: i(), criterios: k(), municipio: E.municipio, uso: E.usoEscolhido ? E.uso : null }), G = F.problemas;
var H = G.filter(function (N) { return N.gravidade === "erro"; }), I = G.filter(function (N) { return N.gravidade !== "erro"; });
var J = { acoes: function (N) { return N && b(N.ops).length ? (N.texto || true) : false; } };
function K(N, O, P) {
if (!N.length) return "";
var Q = {}; Object.keys(J).forEach(function (R) { Q[R] = J[R]; }); Q.titulo = O; Q.gravidade = P; Q.prefixoIndice = P === "aviso" ? "a" : "e";
Q.depois = function (R) { return '<p style="font-size:11px;margin:2px 0 0">' + v(R.nivel) + " " + c(R.nivelRotulo) + "</p>"; };
return D ? D.lista(N, Q) : t(O, N.map(function (R) { return R.titulo; }));
}
var L = w() + q(F.codigo) + (G.length ? "" : "<p><b>Nenhum problema</b> nas portas e janelas do modelo.</p>") + K(H, "Erros (" + H.length + ")", "erro") + K(I, "Avisos (" + I.length + ")", "aviso");
var M = s("Auditar esquadrias", L);
if (M && D) D.ligar(M, {
corrigir: function (N, O) {
var P = String(O).charAt(0) === "a" ? I : H, Q = P[+String(O).slice(1)], R = Q && b(Q.solucoes).filter(function (S) { return S.id === N; })[0];
if (!R || !b(R.ops).length) return;
if (j({ op: "lote", id: "esq-corr-" + Date.now().toString(36), origem: "esquadrias-auditor", pedido: "Corrigir: " + R.texto, ops: R.ops })) { e("Corrigido: " + R.texto + " (Ctrl+Z desfaz)."); y(); }
},
mostrar: function (N) { D.mostrarNo3D(N); }
});
e("Auditar esquadrias: " + H.length + " erro(s), " + I.length + " aviso(s).");
return F;
}
function z() {
var B = a.EsqRegras; if (!B) return;
var C = a.EsqCodigo, D = p(), E = C ? C.resolver(D.municipio) : null, F = B.criterios(k(), E);
var G = Object.keys(F).filter(function (L) { return F[L].valor > 0; }).map(function (L) {
var M = F[L];
return "<tr><td>" + v(M.nivel) + "</td><td>" + c(M.rotulo) + '</td><td><input data-esq-crit="' + c(L) + '" type="number" step="0.01" value="' + (Math.round(M.valor * 10000) / 10000) + '" style="width:80px"></td><td style="font-size:12px">' + c(M.fonte) + "</td></tr>";
}).join("");
var H = C ? C.listaMunicipios().filter(function (L) { return !L.padrao; }).map(function (L) { return '<option value="' + c(L.nome) + '"' + (E && E.reconhecido && E.id === L.id ? " selected" : "") + ">" + c(L.nome) + "</option>"; }).join("") : "";
var I = C ? Object.keys(C.USOS).map(function (L) { return '<option value="' + L + '"' + (D.uso === L ? " selected" : "") + ">" + c(C.USOS[L]) + "</option>"; }).join("") : "";
var J = C ? '<div style="margin:6px 0 10px;padding:8px;border:1px solid var(--border,#ccd);border-radius:8px"><label>Município (código de obras) <select data-esq-mun><option value="">' + (E && !E.reconhecido ? "Padrão nacional conservador" + (D.municipio ? " (\"" + c(D.municipio) + "\" sem regra cadastrada)" : "") : "Padrão nacional conservador") + "</option>" + H + "</select></label> &nbsp; " +
'<label>Uso da edificação <select data-esq-uso>' + I + "</select></label><br>" + q(E ? { nome: E.nome, nivel: E.nivel, fonte: E.fonte, aviso: E.aviso, conferir: E.conferir, uso: D.uso, usoAssumido: !D.usoEscolhido } : null) + "</div>" : "";
var K = s("Critérios das esquadrias", w() + J + '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th>Critério</th><th>Valor</th><th>Fonte</th></tr></thead><tbody>' + G + "</tbody></table>" +
'<p style="font-size:12px">O valor alterado vira critério RA (C) e vale neste aparelho. Peitoril por ambiente: Sala/Quarto 0,90–1,10 · Cozinha/Serviço 1,10–1,20 · Banheiro 1,50–1,60 (C).</p>' +
'<div style="display:flex;gap:8px"><button type="button" class="btn primary sm" data-esq-salvar>Salvar</button><button type="button" class="btn ghost sm" data-esq-padrao>Voltar ao padrão</button></div>');
if (!K) return;
K.addEventListener("click", function (L) {
var M = L.target; if (!M || !M.hasAttribute) return;
if (M.hasAttribute("data-esq-salvar")) { var N = K.querySelector("[data-esq-mun]"), O = K.querySelector("[data-esq-uso]"); if (N && O) n({ municipio: N.value, uso: O.value }); var P = {}; b(K.querySelectorAll("[data-esq-crit]")).forEach(function (Q) { var R = parseFloat(String(Q.value).replace(",", ".")); if (isFinite(R)) P[Q.getAttribute("data-esq-crit")] = R; }); l(P); e("Critérios das esquadrias gravados neste aparelho."); z(); }
if (M.hasAttribute("data-esq-padrao")) { l({}); n({}); e("Critérios das esquadrias: padrão."); z(); }
});
}
var A = {
registrar: function (B) {
var C = a.BimRibbon;
if (!C || !B || !a.EsqAuto) return false;
C.acrescentar("arquitetura", "Arquitetura", "Portas e janelas", [
{ id: "esq-auto", rotulo: "Portas e janelas\nautomáticas", icone: "mais", grande: true, tipo: "menu",
dica: "Lança portas e janelas pelo uso do ambiente e pelo código de obras do município (Uberlândia: LC 524/2011): janela com o vão de iluminação (1/6 e 1/8) e a área que abre para a ventilação (50 % da iluminação), profundidade do ambiente, tamanho comercial, só em parede externa, longe da divisa (1,50 m, Código Civil e art. 47); porta na parede do acesso, boneca no canto, folha sem bater. Um Ctrl+Z desfaz; rodar de novo não duplica.",
itens: [{ id: "esq-auto-sel", rotulo: "No ambiente selecionado", icone: "mais" }, { id: "esq-auto-todos", rotulo: "Em todos os ambientes", icone: "mais" }, { id: "esq-auto-acess", rotulo: "Em todos — projeto acessível (NBR 9050)", icone: "mais" }] },
{ id: "esq-auditar", rotulo: "Auditar\nesquadrias", icone: "calculadora", grande: true, dica: "Confere iluminação (vão) e ventilação (área que abre), profundidade, pé-direito, áreas mínimas, poço de luz, divisa (Código Civil e art. 47 da LC 524), largura e varredura das portas, peitoril e banheiro sem ventilação — cada item com Corrigir e Mostrar no 3D." },
{ id: "esq-criterios", rotulo: "Critérios das\nesquadrias", icone: "regua", grande: true, dica: "Os números usados, com o nível da fonte: lei lida, provisório (conferir) ou critério RA (editável)." }
]);
B["esq-auto"] = function () { return true; };
B["esq-auto-sel"] = function () { x("sel"); return true; };
B["esq-auto-todos"] = function () { x("todos"); return true; };
B["esq-auto-acess"] = function () { x("acess"); return true; };
B["esq-auditar"] = function () { y(); return true; };
B["esq-criterios"] = function () { z(); return true; };
return true;
},
lancar: x, auditar: y, criterios: z, contexto: p
};
a.EsqAutoUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
