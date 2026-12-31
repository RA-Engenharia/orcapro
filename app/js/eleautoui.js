/*RA:156ce24fdc828698a7816cbefdc83693:79ce7bcf35717e704c5d2feef8f4aec4*/
(function (a) {
"use strict";
function b(z) { return Array.isArray(z) ? z : (z && typeof z !== "string" && typeof z.length === "number" ? Array.prototype.slice.call(z) : []); }
function c(z) { return String(z == null ? "" : z).replace(/[&<>"]/g, function (A) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[A]; }); }
function d(z) { var A = Number(z); return isFinite(A) ? A.toFixed(2).replace(".", ",") : "—"; }
function e(z) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(z); } catch (A) {} }
var f = "raerp:bim:eletrica-criterios";
function g() { var z = a.BIM, A = a.BimEdit; if (!z || !z.editarOps || !A) return null; try { return A.aplicar(z.editarOps()); } catch (B) { return null; } }
function h() { var z = a.BIM; return z && z.familiaAvaliar ? function (A, B, C) { return z.familiaAvaliar(A, B, C); } : null; }
var i = "Os pontos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function j() { try { var z = a.BimDisciplinas; return !(z && typeof z.trancada === "function" && z.trancada("eletrica")); } catch (A) { return true; } }
function k(z) { if (j()) return false; e(i); p(z, "<p>" + c(i) + "</p>"); return true; }
function l(z) { var A = a.BIM; if (!j()) { e(i); return false; } if (!A || !A.editarLote) { e("O editor 3D não está aberto."); return false; } return !!A.editarLote(z); }
function m() { try { var z = a.localStorage && a.localStorage.getItem(f); return z ? JSON.parse(z) || {} : {}; } catch (A) { return {}; } }
function n(z) { try { if (a.localStorage) a.localStorage.setItem(f, JSON.stringify(z || {})); } catch (A) {} }
function o(z) {
var A = a.BIM, B = []; try { B = (A && A.selecao ? A.selecao().uids : []) || []; } catch (G) { B = []; }
var C = B.map(function (G) { return String(G).replace(/^edit:/, ""); }), D = b(z && z.ambientes).map(function (G) { return String(G.id); });
try { var E = a.BimAmbienteUI, F = E && E.selecionado ? E.selecionado() : null; if (F != null && C.indexOf(String(F)) < 0) C.push(String(F)); } catch (G) {}
return C.filter(function (G) { return D.indexOf(G) >= 0; });
}
function p(z, A) {
if (typeof document === "undefined") return null;
var B = a.JanelasFlut; if (B && B.abrir) { var C = B.abrir({ tipo: "ele", id: "ele-modal", titulo: z, html: A, attrCorpo: "data-ele-caixa", attrFechar: "data-ele-fechar", largura: 600 }); if (C) return C; }
var D = document.getElementById("ele-modal"); if (D && D.parentNode) D.parentNode.removeChild(D);
var E = document.createElement("div"); E.id = "ele-modal";
E.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
E.innerHTML = '<div role="dialog" aria-label="' + c(z) + '" data-ele-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1080px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(z) + '</strong><button type="button" data-ele-fechar class="btn sm">Fechar</button></div>' + A + '</div>';
E.addEventListener("click", function (F) { if (F.target === E || (F.target && F.target.hasAttribute && F.target.hasAttribute("data-ele-fechar"))) { if (E.parentNode) E.parentNode.removeChild(E); } });
document.body.appendChild(E);
return E;
}
function q(z, A) {
A = b(A); if (!A.length) return "";
return '<h4 style="margin:10px 0 4px">' + c(z) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + A.map(function (B) { return "<li>" + c(B) + "</li>"; }).join("") + "</ul>";
}
var r = { A: "#1e7a3c", N: "#1e5a7a", S: "#a35a00", C: "#2d6a9c", X: "#8a1c1c" };
function s(z) { var A = String(z || "X").charAt(0), B = a.EleRegras; return '<span title="' + c(B ? B.rotuloNivel(A) : A) + '" style="display:inline-block;min-width:18px;text-align:center;border-radius:4px;padding:0 4px;color:#fff;background:' + (r[A] || "#555") + ';font-weight:700">' + c(A) + "</span>"; }
function t() {
var z = a.EleRegras; if (!z) return "";
return '<p style="margin:4px 0 6px;font-size:12px">' + ["N", "A", "C", "X"].map(function (A) { return s(A) + " " + c(z.NIVEIS[A]); }).join(" &nbsp; ") + "</p>" +
'<p data-ele-aviso-norma style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:rgba(30,90,122,.10);font-size:12px"><b>NBR 5410:2004</b> conferida no item (versão corrigida de 2008). Alturas, posição do interruptor e número de luminárias não são da norma: saem como critério RA ou sem fonte. Circuitos, quadro e condutor: Instalações › Circuitos e quadro.</p>';
}
var u = { tomada: "Tomada", interruptor: "Interruptor", luminaria: "Luminária", direta: "Ligação direta" };
function v(z) {
if (k("Lançar pontos elétricos")) return;
var A = g(), B = a.EleAuto; if (!A || !B) { e("O editor 3D não está aberto."); return; }
var C = null;
if (z === "sel") { C = o(A); if (!C.length) { e("Selecione um ambiente (clique no ambiente na planta) ou use \"Em todos os ambientes\"."); return; } }
var D = m(); if (a.EleAparelhos && a.EleAparelhos.noCriterio) a.EleAparelhos.noCriterio(D); else if (a.EleAparelhos && a.EleAparelhos.cfg.mobiliario === false) D.mobiliario = false;
var E = B.gerar({ estado: A, avaliarFam: h(), ambientes: C, criterios: D });
if (!E.ok) { p("Lançar pontos elétricos", "<p>" + c(E.motivo) + "</p>"); e(E.motivo); return; }
var F = E.lote ? l(E.lote) : false, G = E.resumo;
var H = E.porAmbiente.map(function (K) {
return "<tr><td>" + c(K.nome) + "</td><td>" + c(K.grupoRotulo) + "</td><td>" + d(K.area) + " / " + d(K.perimetro) + "</td><td>" + K.luz.existente + " + " + K.luz.lancado + " <small>(mín. " + K.luz.exigidoNorma + "; RA " + K.luz.sugeridoRA + "; " + K.luz.vaMinimo + " VA)</small></td><td>" +
K.tug.existente + " + " + K.tug.lancado + " <small>(mín. " + K.tug.exigido + "; " + K.tug.va + " VA)</small></td><td>" + (K.tue.length ? K.tue.map(function (L) { return c(L.nome) + (L.potencia_W ? " " + L.potencia_W + " W" : "") + (L.existente ? " (já tem)" : L.lancado ? "" : " (pendente)"); }).join("<br>") : "—") + "</td><td>" + K.interruptores.existente + " + " + K.interruptores.lancado + "</td></tr>";
}).join("");
var I = E.itens.map(function (K) {
return "<tr><td>" + c(K.id) + "</td><td>" + c(K.ambienteNome) + "</td><td>" + c(u[K.tipo] || K.tipo) + (K.uso ? " " + c(K.uso) : "") + (K.tipoId ? " · " + c(K.tipoId) : "") + " · " + d(K.altura) + " m</td><td style=\"font-size:12px\">" + b(K.regras).map(c).join("<br>") + "</td></tr>";
}).join("");
var J = t() + "<p><b>" + G.luminarias + "</b> ponto(s) de luz, <b>" + G.tug + "</b> tomada(s) de uso geral, <b>" + G.tue + "</b> de uso específico e <b>" + G.interruptores + "</b> interruptor(es) em " + G.ambientes + " ambiente(s)" +
(F ? " — aplicado num lote (Ctrl+Z desfaz)." : (E.lote ? " — <b>não aplicado</b>." : ": nada a lançar (o que existe já atende).")) + "</p>" +
'<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th>Ambiente</th><th>Regra</th><th>Área m² / perímetro m</th><th>Luz (tinha + lançou)</th><th>TUG</th><th>TUE</th><th>Interruptor</th></tr></thead><tbody>' + H + "</tbody></table>" +
(I ? '<h4 style="margin:10px 0 4px">Pontos lançados</h4><table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Peça</th><th>Ambiente</th><th>O quê</th><th>Regras aplicadas</th></tr></thead><tbody>' + I + "</tbody></table>" : "") +
'<p style="font-size:12px;margin-top:8px">Orçamento: cada ponto entra com a composição SINAPI do dispositivo (pela altura: baixa 0,30 · média 1,30 · alta 2,00 m) e a da caixa (4×2 na parede, octogonal no teto) — ' + s("A") + " SINAPI MG 06/2026. A base não tem composição \"ponto de tomada\": eletroduto e cabo entram com os circuitos (Circuitos e quadro).</p>" +
q("Pendências", E.pendencias.map(function (K) { return K.texto; })) + q("Avisos", E.avisos);
p("Lançar pontos elétricos", J);
e("Pontos elétricos: " + G.luminarias + " luz, " + G.tug + " TUG, " + G.tue + " TUE, " + G.interruptores + " interruptor(es)" + (E.pendencias.length > 1 ? "; " + (E.pendencias.length - 1) + " pendência(s)" : "") + ".");
return E;
}
function w() {
if (k("Auditar pontos elétricos")) return;
var z = g(), A = a.EleAuditor, B = a.ProblemaCard; if (!z || !A) { e("O editor 3D não está aberto."); return; }
var C = A.auditar({ estado: z, avaliarFam: h(), criterios: m() }), D = C.problemas;
var E = D.filter(function (J) { return J.gravidade === "erro"; }), F = D.filter(function (J) { return J.gravidade !== "erro"; });
function G(J, K, L) {
if (!J.length) return "";
var M = { acoes: function (N) { return N && b(N.ops).length ? (N.texto || true) : false; }, titulo: K, gravidade: L, prefixoIndice: L === "aviso" ? "a" : "e" };
M.depois = function (N) { return '<p style="font-size:11px;margin:2px 0 0">' + s(N.nivel) + " " + c(N.nivelRotulo) + "</p>"; };
return B ? B.lista(J, M) : q(K, J.map(function (N) { return N.titulo; }));
}
var H = t() + (D.length ? "" : "<p><b>Nenhum problema</b> nos pontos elétricos do modelo.</p>") + G(E, "Erros (" + E.length + ")", "erro") + G(F, "Avisos (" + F.length + ")", "aviso");
var I = p("Auditar pontos elétricos", H);
if (I && B) B.ligar(I, {
corrigir: function (J, K) {
var L = String(K).charAt(0) === "a" ? F : E, M = L[+String(K).slice(1)], N = M && b(M.solucoes).filter(function (O) { return O.id === J; })[0];
if (!N || !b(N.ops).length) return;
if (l({ op: "lote", id: "ele-corr-" + Date.now().toString(36), origem: "eletrica-auditor", pedido: "Corrigir: " + N.texto, ops: N.ops })) { e("Corrigido: " + N.texto + " (Ctrl+Z desfaz)."); w(); }
},
mostrar: function (J) { B.mostrarNo3D(J); }
});
e("Auditar pontos elétricos: " + E.length + " erro(s), " + F.length + " aviso(s).");
return C;
}
function x() {
var z = a.EleRegras; if (!z) return;
var A = z.criterios(m());
var B = Object.keys(A).map(function (D) {
var E = A[D], F = E.nivel === "C" || E.nivel === "X";
return "<tr><td>" + s(E.nivel) + "</td><td>" + c(E.rotulo) + (E.item ? " <small>(" + c(E.item) + ")</small>" : "") + '</td><td>' + (F ? '<input data-ele-crit="' + c(D) + '" type="number" step="0.01" value="' + (Math.round(E.valor * 10000) / 10000) + '" style="width:80px">' : c(String(E.valor).replace(".", ","))) + '</td><td style="font-size:12px">' + c(E.fonte) + "</td></tr>";
}).join("");
var C = p("Critérios dos pontos elétricos", t() + '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th>Critério</th><th>Valor</th><th>Fonte</th></tr></thead><tbody>' + B + "</tbody></table>" +
'<p style="font-size:12px">Os números da NBR 5410 (N) e da SINAPI/CEMIG (A) não se editam aqui: mudam com a fonte. Os de critério RA (C) e sem fonte (X) valem neste aparelho.</p>' +
(a.EleAparelhos ? '<p style="font-size:12px;margin:6px 0"><label><input type="checkbox" data-ele-pref="auto"' + (a.EleAparelhos.cfg.auto ? " checked" : "") + '> O aparelho (geladeira, chuveiro, split…) cria o próprio ponto ao ser colocado</label><br><label><input type="checkbox" data-ele-pref="mobiliario"' + (a.EleAparelhos.cfg.mobiliario ? " checked" : "") + '> Lançar também pelo mobiliário (cabeceira da cama, rack de TV, sofá, escrivaninha)</label>' +
'<br><label><input type="checkbox" data-ele-pref="chuveiroTodos"' + (a.EleAparelhos.cfg.chuveiroTodos ? " checked" : "") + '> Todo chuveiro do projeto é elétrico (marca o chuveiro como elétrico e lança o ponto de ligação direta, 6.000 W / 220 V ou a placa; desmarque se o chuveiro for a gás ou solar)</label>' +
'<br><label><input type="checkbox" data-ele-pref="luzExterna"' + (a.EleAparelhos.cfg.luzExterna !== false ? " checked" : "") + '> Iluminação externa (padrão RA): arandela em cada porta que dá para fora e refletores nas áreas externas sem teto</label>' +
'<br><label><input type="checkbox" data-ele-pref="fitaSanca"' + (a.EleAparelhos.cfg.fitaSanca !== false ? " checked" : "") + '> Fita de LED nas sancas com luz (família da fita em cada lado + o ponto do driver)</label></p>' : "") +
'<div style="display:flex;gap:8px"><button type="button" class="btn primary sm" data-ele-salvar>Salvar</button><button type="button" class="btn ghost sm" data-ele-padrao>Voltar ao padrão</button></div>');
if (!C) return;
C.addEventListener("click", function (D) {
var E = D.target; if (!E || !E.hasAttribute) return;
if (E.hasAttribute("data-ele-salvar")) { var F = m(); b(C.querySelectorAll("[data-ele-crit]")).forEach(function (G) { var H = parseFloat(String(G.value).replace(",", ".")); if (isFinite(H)) F[G.getAttribute("data-ele-crit")] = H; }); n(F); b(C.querySelectorAll("[data-ele-pref]")).forEach(function (G) { if (a.EleAparelhos) a.EleAparelhos.definir(G.getAttribute("data-ele-pref"), G.checked); }); e("Critérios dos pontos elétricos gravados neste aparelho."); x(); }
if (E.hasAttribute("data-ele-padrao")) { n({}); e("Critérios dos pontos elétricos: padrão."); x(); }
});
}
var y = {
registrar: function (z) {
var A = a.BimRibbon;
if (!A || !z || !a.EleAuto) return false;
A.acrescentar("instalacoes", "Instalações", "Pontos elétricos", [
{ id: "ele-auto", rotulo: "Lançar pontos\nelétricos", icone: "mais", grande: true, tipo: "menu",
dica: "Pelo uso e pela área do ambiente: ponto de luz no teto, tomadas de uso geral pelo perímetro (cozinha 3,5 m; sala/quarto 5 m; banheiro junto ao lavatório), tomada de uso específico dos aparelhos do modelo (chuveiro elétrico, lavadora, geladeira, forno, cooktop, ar) e interruptor junto à porta, do lado da maçaneta. Nada em vão, atrás da porta, de móvel fixo ou no box. NBR 5410:2004 conferida no item. Um Ctrl+Z desfaz; rodar de novo não duplica.",
itens: [{ id: "ele-auto-sel", rotulo: "No ambiente selecionado", icone: "mais" }, { id: "ele-auto-todos", rotulo: "Em todos os ambientes", icone: "mais" }] },
{ id: "ele-auditar", rotulo: "Auditar pontos\nelétricos", icone: "calculadora", grande: true, dica: "Confere qualquer projeto: luz e interruptor por cômodo, mínimo de tomadas, bancada da pia, tomada dos aparelhos, ponto no vão, atrás da porta ou de móvel, perto do box, caixa — cada item com Corrigir e Mostrar no 3D." },
{ id: "ele-criterios", rotulo: "Critérios dos\npontos", icone: "regua", grande: true, dica: "Os números usados, com o nível da fonte: NBR 5410:2004 (item lido), SINAPI/CEMIG lida, critério RA ou sem fonte." }
]);
z["ele-auto"] = function () { return true; };
z["ele-auto-sel"] = function () { v("sel"); return true; };
z["ele-auto-todos"] = function () { v("todos"); return true; };
z["ele-auditar"] = function () { w(); return true; };
z["ele-criterios"] = function () { x(); return true; };
return true;
},
lancar: v, auditar: w, criterios: x, liberada: j
};
a.EleAutoUI = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
