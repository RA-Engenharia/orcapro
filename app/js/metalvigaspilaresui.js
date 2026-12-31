/*RA:df7e6da708ad32282f0304291b98575c:b9763504a8d35c852bdb22cede83c7c0*/
(function (a) {
"use strict";
var b = "orcapro:metal:vigaspilares:v1";
function c() { return a.MetalVigasPilares || null; }
function d() { return a.BimMetalUI || null; }
function e() { return a.MetalCriarUI || null; }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (w) { return false; } }
function g(w, x) { if (w == null || w === "") return x; var y = Number(String(w).replace(",", ".")); return isFinite(y) ? y : x; }
function h(w) { return String(w == null ? "" : w).replace(/[&<>"]/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]; }); }
function i(w, x) { x = x == null ? 2 : x; return (Math.round(g(w, 0) * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ","); }
function j(w) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(w); } catch (x) {} }
function k(w, x, y) { try { if (a.UI && a.UI.toast) a.UI.toast(w, x || "info", y || 7000); } catch (z) {} }
function l(w) { return Array.isArray(w) ? w : []; }
function m() {
var w = "W250X25.3";
try { var x = e() && e().cfg ? e().cfg().viga : null; if (x && x.cat) w = x.cat; } catch (y) {}
return { x: true, y: true, cat: w, topo: "pilar", nivel: "", desl: 0, cota: 3, tol: 5, max: 12, emenda: "pilar" };
}
var n = null;
function o() {
if (n) return n;
var w = m(), x = null;
try { x = JSON.parse(a.localStorage.getItem(b) || "null"); } catch (y) { x = null; }
if (x && typeof x === "object") Object.keys(w).forEach(function (y) { if (x[y] != null && typeof x[y] === typeof w[y]) w[y] = x[y]; });
n = w; return n;
}
function p() { try { a.localStorage.setItem(b, JSON.stringify(n)); } catch (w) { } }
function q() { var w = d(); try { var x = w && w.estado ? w.estado() : null; return x || { caixas: [] }; } catch (y) { return { caixas: [] }; } }
function r() { try { var w = a.BimArqUI; return w && w.niveis ? w.niveis().map(function (x) { return { id: String(x.id), nome: x.nome, elevacao: +x.elevacao || 0 }; }) : []; } catch (x) { return []; } }
function s() {
var w = d(), x = c(); if (!w || !x) return [];
var y = []; try { y = w.selecao(); } catch (z) { y = []; }
return w.caixas(y).filter(function (z) { return !!x.pilarDe(z); }).map(function (z) { return String(z.id); });
}
function t(w) {
if (w.topo === "pilar") return null;
if (w.topo === "nivel") { var x = r().filter(function (y) { return y.id === w.nivel; })[0] || r()[0]; return x ? x.elevacao + g(w.desl, 0) : null; }
return g(w.cota, null);
}
function u(w) { var x = t(w); return { x: !!w.x, y: !!w.y, cat: w.cat, topo: x == null ? "pilar" : "cota", cota: x, tol: g(w.tol, 5) / 100, max: g(w.max, 12), emenda: w.emenda }; }
var v = {
COMANDO: "met-vigas-pilares",
cfg: function () { return o(); },
registrar: function (w) {
if (!f() || !c()) return false;
var x = this;
w[this.COMANDO] = function () { try { x.dialogo(); } catch (y) { k("Vigas entre pilares: " + (y && y.message ? y.message : y), "erro", 8000); } return true; };
return true;
},
itensMenu: function () {
if (!f() || !c()) return [];
var w = this, x = s();
return x.length >= 2 ? [{ id: this.COMANDO, rotulo: "Lançar vigas entre pilares… (" + x.length + " pilares)", fn: function () { w.dialogo(x); } }] : [];
},
plano: function (w, x) { var y = c(); return y ? y.planoGrade(q().caixas, w, u(x || o())) : null; },
_opDe: u,
_previa: function (w) {
var x = e() && e()._3d, y = c(); if (!x || !x.previaVP) return 0;
if (!w || !y) return x.previaVP(null);
return x.previaVP(y.previa(w, { cat: o().cat }), w.emendas);
},
resumoHtml: function (w) {
if (!w) return '<p class="muted">O motor não carregou.</p>';
var x = '<p data-mvp="conta" style="margin:0 0 6px"><b>' + w.pecas.length + " viga(s)</b>" + (w.pecas.length ? " — " + w.porEixo.x + " em X · " + w.porEixo.y + " em Y" : "") +
(w.existentes ? " · " + w.existentes + " vão(s) já têm viga (não duplica)" : "") + (w.emendas.length ? " · " + w.emendas.length + " emenda(s)" : "") + "</p>";
if (w.pendentes.length) x += '<ul data-mvp="pendentes" style="margin:4px 0;padding-left:18px;color:var(--vermelho)">' + w.pendentes.map(function (y) { return "<li>" + h(y.texto) + "</li>"; }).join("") + "</ul>";
if (w.emendas.length) x += '<ul data-mvp="emendas" style="margin:4px 0;padding-left:18px">' + w.emendas.map(function (y) { return "<li>" + h(y.texto) + "</li>"; }).join("") + "</ul>";
if (w.avisos.length) x += '<ul data-mvp="avisos" style="margin:4px 0;padding-left:18px" class="muted">' + w.avisos.map(function (y) { return "<li>" + h(y) + "</li>"; }).join("") + "</ul>";
x += '<p class="muted" style="margin:6px 0 0">Cada viga vai de eixo a eixo (o nó do cálculo fica no pilar) e para na face — mesa ou alma, conforme o giro do pilar — com a ligação parafusada flexível escolhida pela Ligação inteligente. Sem o cálculo da estrutura ela fica A DIMENSIONAR. Mover o pilar estica a viga.</p>';
return x;
},
dialogo: function (w) {
var x = this, y = a.UI, z = c(); if (!y || !z) return false;
w = l(w).length ? w.map(String) : s();
if (w.length < 2) { k("Selecione dois ou mais pilares (Ctrl + clique ou uma janela de seleção) e chame Vigas entre pilares.", "aviso", 8000); j("Vigas entre pilares: selecione 2 ou mais pilares."); return false; }
var A = o(), B = r();
var C = function (M, N, O) { return '<option value="' + h(M) + '"' + (O ? " selected" : "") + ">" + h(N) + "</option>"; };
var D = 'style="display:flex;flex-direction:column;gap:3px"';
var E = '<div data-mvp="dlg"><p class="muted" style="margin:0 0 10px">' + w.length + " pilares selecionados. O sistema acha os vizinhos alinhados (a diagonal fica de fora) e lança uma viga por vão, travando todos os pilares.</p>" +
'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px 12px">' +
'<div ' + D + '>Sentidos<span style="display:flex;gap:12px"><label><input type="checkbox" data-mvp-c="x"' + (A.x ? " checked" : "") + "> X (horizontal da planta)</label><label><input type=\"checkbox\" data-mvp-c=\"y\"" + (A.y ? " checked" : "") + "> Y (vertical da planta)</label></span></div>" +
'<label ' + D + '>Perfil da viga<input class="inp" data-mvp-c="cat" list="mvp-perfis" autocomplete="off" value="' + h(A.cat) + '"><datalist id="mvp-perfis">' + ["W150X13", "W200X15", "W200X26.6", "W250X25.3", "W250X32.7", "W310X38.7", "W360X44", "W410X53"].map(function (M) { return '<option value="' + M + '">'; }).join("") + "</datalist></label>" +
'<label ' + D + '>Topo da viga<select class="inp" data-mvp-c="topo">' + C("pilar", "No topo de cada pilar", A.topo === "pilar") + (B.length ? C("nivel", "Num nível", A.topo === "nivel") : "") + C("cota", "Numa cota (m)", A.topo === "cota") + "</select></label>" +
(B.length ? '<label ' + D + ' data-mvp="l-nivel">Nível<select class="inp" data-mvp-c="nivel">' + B.map(function (M) { return C(M.id, M.nome + " (" + i(M.elevacao) + " m)", M.id === A.nivel); }).join("") + "</select></label>" : "") +
'<label ' + D + ' data-mvp="l-cota">Cota do topo (m)<input class="inp" data-mvp-c="cota" inputmode="decimal" value="' + h(i(A.cota, 2)) + '"></label>' +
'<label ' + D + '>Tolerância de alinhamento (cm)<input class="inp" data-mvp-c="tol" inputmode="decimal" value="' + h(i(A.tol, 1)) + '"></label>' +
'<label ' + D + '>Comprimento máximo da barra (m)<span style="display:flex;gap:6px"><input class="inp" data-mvp-c="max" inputmode="decimal" style="width:5em" value="' + h(i(A.max, 1)) + '"><button type="button" class="btn sm ghost" data-mvp-max="6">6 m</button><button type="button" class="btn sm ghost" data-mvp-max="12">12 m</button></span></label>' +
'<label ' + D + '>Vão maior que o máximo<select class="inp" data-mvp-c="emenda">' + C("pilar", "Não lançar (avisa)", A.emenda === "pilar") + C("continuidade", "Emenda de continuidade (0,2·L, talas)", A.emenda === "continuidade") + "</select></label>" +
'</div><div data-mvp="resumo" style="margin-top:10px;border-top:1px solid var(--linha);padding-top:8px"></div></div>';
var F = null;
function G() {
var M = document.querySelector('[data-mvp="dlg"]'); if (!M) return;
function N(U) { var V = M.querySelector('[data-mvp-c="' + U + '"]'); return V ? (V.type === "checkbox" ? V.checked : V.value) : null; }
A.x = !!N("x"); A.y = !!N("y");
var O = a.MetalCriar ? MetalCriar.perfilCat(N("cat")) : null; if (O) A.cat = O;
A.topo = N("topo") || "pilar"; if (N("nivel") != null) A.nivel = String(N("nivel"));
var P = g(N("cota"), NaN); if (isFinite(P)) A.cota = P;
var Q = g(N("tol"), NaN); if (Q >= 0 && Q <= 100) A.tol = Q;
var R = g(N("max"), NaN); if (R >= 1 && R <= 60) A.max = R;
A.emenda = N("emenda") === "continuidade" ? "continuidade" : "pilar";
p();
var S = M.querySelector('[data-mvp="l-nivel"]'), T = M.querySelector('[data-mvp="l-cota"]');
if (S) S.style.display = A.topo === "nivel" ? "" : "none"; if (T) T.style.display = A.topo === "cota" ? "" : "none";
H();
}
function H() {
F = x.plano(w, A);
var M = document.querySelector('[data-mvp="resumo"]'); if (M) M.innerHTML = x.resumoHtml(F);
x._previa(F);
var N = document.querySelector('[data-mvp="aplicar"]');
if (N) { N.textContent = F && F.pecas.length ? "Lançar " + F.pecas.length + " viga(s)" : "Nada a lançar"; N.disabled = !(F && F.pecas.length); }
}
y.modal("Lançar vigas entre pilares", E, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { x._previa(null); y.fecharModal(); } },
{ texto: "Lançar", classe: "primary", onClick: function () {
if (!F || !F.pecas.length) return;
var M = x.aplicar(F);
x._previa(null); y.fecharModal();
if (M && M.ok && (M.ex.pendentes.length || M.ex.aDimensionar)) x.mostrarResultado(M.ex);
} }
]);
try {
var I = document.querySelectorAll("#modal-footer button"), J = null;
for (var K = 0; K < I.length; K++) if (/^Lançar/.test(I[K].textContent || "")) J = I[K];
if (J) J.setAttribute("data-mvp", "aplicar");
} catch (M) {}
var L = document.querySelector('[data-mvp="dlg"]');
if (L) {
L.addEventListener("change", G); L.addEventListener("input", function (M) { if (M.target && M.target.getAttribute("data-mvp-c") === "cat") return; G(); });
L.addEventListener("click", function (M) { var N = M.target && M.target.closest ? M.target.closest("[data-mvp-max]") : null; if (!N) return; var O = L.querySelector('[data-mvp-c="max"]'); if (O) O.value = i(N.getAttribute("data-mvp-max"), 1); G(); });
}
G();
return true;
},
aplicar: function (w) {
var x = c(), y = d(); if (!x || !y || !w) return null;
var z = x.executar(q().caixas, w, { cat: o().cat, novoId: y.novoId ? y.novoId.bind(y) : null });
this._ultimo = z;
if (!z.ops.length) { k(z.resumo, "aviso", 8000); j("Vigas entre pilares: " + z.resumo); return { ok: false, ex: z }; }
if (!y.enviar({ op: "lote", id: y.novoId ? y.novoId() : "mvp-" + Date.now().toString(36), origem: "metal-vigas-pilares", pedido: "Vigas entre pilares — " + z.resumo, ops: z.ops })) { k("O editor recusou as vigas.", "erro"); return { ok: false, ex: z }; }
var A = "Vigas entre pilares: " + z.resumo + " Ctrl+Z desfaz.";
j(A); k(A, z.aDimensionar || z.pendentes.length ? "aviso" : "ok", 9000);
return { ok: true, ex: z };
},
mostrarResultado: function (w) {
var x = a.UI; if (!x || !w) return;
var y = '<div data-mvp="resultado"><p>' + h(w.resumo) + "</p>" +
(w.emendas.length ? "<p><b>Emendas</b></p><ul>" + w.emendas.map(function (z) { return "<li>" + h(z.texto) + (z.aDimensionar ? " — " + h(z.aDimensionar) : "") + "</li>"; }).join("") + "</ul>" : "") +
(w.aDimensionar ? "<p><b>A dimensionar</b> — " + w.aDimensionar + " ligação(ões): sem o cálculo da estrutura os esforços são estimados (nenhuma ligação sai aprovada). Calcule a Estrutura desenhada e confira as ligações com os esforços da análise.</p>" : "") +
(w.ligacoes.filter(function (z) { return z.pendente; }).length ? "<ul>" + w.ligacoes.filter(function (z) { return z.pendente; }).map(function (z) { return "<li>" + h(z.aDimensionar) + "</li>"; }).join("") + "</ul>" : "") +
(w.pendentes.length ? "<p><b>Não lançado</b></p><ul>" + w.pendentes.map(function (z) { return '<li style="color:var(--vermelho)">' + h(z.texto) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
x.modal("Vigas entre pilares — resultado", y, [{ texto: "Ok", classe: "primary", onClick: function () { x.fecharModal(); } }]);
},
ultimo: function () { return this._ultimo || null; }
};
a.MetalVigasPilaresUI = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
