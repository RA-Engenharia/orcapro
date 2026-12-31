/*RA:c071f9abdc91cf701840dde7cf2cfa35:ecf4081be35391ae81517a9e205f21c6*/
(function (a) {
"use strict";
function b() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (B) { return false; } }
function c() { return a.BIM || null; }
function d() { return a.BimPlano || null; }
function e() { return a.BimGraute || null; }
function f(B) { return String(B == null ? "" : B).replace(/[&<>"]/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[C]; }); }
function g(B, C) { var D = Number(B); if (!isFinite(D)) return "—"; C = C == null ? 2 : C; return D.toFixed(C).replace(".", ","); }
function h(B) { var C = String(B == null ? "" : B).trim().replace(/\s/g, ""); if (!C) return null; C = C.replace(",", "."); var D = Number(C); return isFinite(D) ? D : NaN; }
function i(B, C) { try { if (a.UI && UI.toast) UI.toast(B, C || "info"); } catch (D) {} }
function j(B) { try { if (a.BimShell && BimShell.status) BimShell.status(B); } catch (C) {} }
function k() { var B = c(), C = B && B.editarEstado ? B.editarEstado() : null; return C ? C.estado : { caixas: [] }; }
function l(B) { var C = c(); try { return a.BimEdit && C && C.familiaAvaliar ? BimEdit.vaosDasParedes(B, function (D, E, F) { return C.familiaAvaliar(D, E, F); }) : {}; } catch (D) { return {}; } }
function m(B, C) {
var D = c(); if (!D || !B.length) return false;
if (B.length === 1) return D.b2Op ? D.b2Op(B[0]) : false;
return D.editarLote ? D.editarLote({ op: "lote", id: "emb-" + Date.now().toString(36), origem: "graute", pedido: String(C || "").slice(0, 300), ops: B }) : false;
}
function n() {
try {
var B = a.BimShell, C = B && B.raiz ? B.raiz() : null; if (!C) return;
var D = C.querySelector(".rv-status-dir"); if (!D) return;
var E = D.querySelector('[data-rv-st="plano"]');
if (!b()) { if (E) E.remove(); return; }
if (!E) { E = document.createElement("span"); E.setAttribute("data-rv-st", "plano"); D.insertBefore(E, D.firstChild); }
E.textContent = d() ? d().rotulo() : "";
} catch (F) {}
}
var o = '<defs><pattern id="emb-hach" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="1.1"/></pattern></defs>';
function p(B) {
if (!B || !B.planta) return "";
var C = B.planta.parede.slice(); B.planta.furos.forEach(function (M) { C = C.concat(M.pts); });
var D = Math.min.apply(null, C.map(function (M) { return M.x; })), E = Math.max.apply(null, C.map(function (M) { return M.x; }));
var F = Math.min.apply(null, C.map(function (M) { return M.z; })), G = Math.max.apply(null, C.map(function (M) { return M.z; }));
var H = 560, I = 14, J = Math.min((H - 2 * I) / Math.max(E - D, 0.01), 140 / Math.max(G - F, 0.01)), K = Math.max(40, (G - F) * J + 2 * I);
function L(M) { return M.map(function (N) { return (I + (N.x - D) * J).toFixed(1) + "," + (I + (N.z - F) * J).toFixed(1); }).join(" "); }
return '<svg data-emb="planta" viewBox="0 0 ' + H + " " + K.toFixed(0) + '" width="100%" style="max-width:' + H + 'px;color:var(--texto,#222);background:var(--card,#fff)" role="img" aria-label="Planta da parede com os furos grauteados">' + o +
'<polygon points="' + L(B.planta.parede) + '" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
B.planta.furos.map(function (M) { return '<polygon points="' + L(M.pts) + '" fill="url(#emb-hach)" stroke="currentColor" stroke-width="0.8"' + (M.compartilhado ? ' stroke-dasharray="2 2" opacity="0.6"' : "") + '/>'; }).join("") + "</svg>";
}
function q(B) {
if (!B || !B.elevacao) return "";
var C = B.elevacao, D = 560, E = 16, F = Math.max(C.H, Math.max.apply(null, C.barras.map(function (N) { return N.y1; }).concat([C.H])));
var G = Math.min((D - 2 * E) / Math.max(C.L, 0.01), 220 / Math.max(F, 0.01)), H = F * G + 2 * E + 14;
function I(N) { return (E + N * G).toFixed(1); } function J(N) { return (E + (F - N) * G).toFixed(1); }
var K = '<svg data-emb="elevacao" viewBox="0 0 ' + D + " " + H.toFixed(0) + '" width="100%" style="max-width:' + D + 'px;color:var(--texto,#222);background:var(--card,#fff)" role="img" aria-label="Elevação da parede com o graute e as barras">' + o;
K += '<rect x="' + I(0) + '" y="' + J(C.H) + '" width="' + (C.L * G).toFixed(1) + '" height="' + (C.H * G).toFixed(1) + '" fill="none" stroke="currentColor" stroke-width="1.6"/>';
C.faixas.forEach(function (N) { K += '<rect x="' + I(N.s0) + '" y="' + J(C.H) + '" width="' + ((N.s1 - N.s0) * G).toFixed(1) + '" height="' + (C.H * G).toFixed(1) + '" fill="url(#emb-hach)" stroke="currentColor" stroke-width="0.6"' + (N.compartilhado ? ' opacity="0.45"' : "") + "/>"; });
C.vaos.forEach(function (N) { K += '<rect x="' + I(N.s0) + '" y="' + J(N.y1) + '" width="' + ((N.s1 - N.s0) * G).toFixed(1) + '" height="' + ((N.y1 - N.y0) * G).toFixed(1) + '" fill="var(--card,#fff)" stroke="currentColor" stroke-width="1.2"/>'; });
var L = B.resumo && B.resumo.cfg && B.resumo.cfg.bitola, M = a.FerroCores && L ? a.FerroCores.cor(L) : "var(--vermelho,#c0392b)";
C.barras.forEach(function (N) {
K += '<line x1="' + I(N.s) + '" y1="' + J(0) + '" x2="' + I(N.s) + '" y2="' + J(C.H) + '" stroke="' + M + '" stroke-width="1.8"/>';
if (N.y1 > C.H + 1e-6) K += '<line x1="' + I(N.s) + '" y1="' + J(C.H) + '" x2="' + I(N.s) + '" y2="' + J(N.y1) + '" stroke="' + M + '" stroke-width="1.4" stroke-dasharray="4 3"/>';
});
K += '<text x="' + I(0) + '" y="' + (H - 4).toFixed(0) + '" font-size="11" fill="currentColor">0</text><text x="' + I(C.L) + '" y="' + (H - 4).toFixed(0) + '" font-size="11" text-anchor="end" fill="currentColor">' + g(C.L) + ' m</text>';
return K + "</svg>";
}
var r = "orcapro:bim:alv:ferro", s = null, t = null, u = null;
var v = { ferro: { selecao: "alv-ferro-sel", sempre: "alv-ferro-sempre", nunca: "alv-ferro-nunca" },
blocos: { estilo: "alv-blocos-estilo", sempre: "alv-blocos-sempre", nunca: "alv-blocos-nunca" } };
function w() {
if (s == null) { try { s = a.localStorage.getItem(r); } catch (B) {} if (s !== "sempre" && s !== "nunca") s = "selecao"; }
return s;
}
function x() {
var B = a.BimRibbon, C = a.AlvAssentamento3D; if (!B || !B.setAtivo) return;
var D = { ferro: w(), blocos: C && C.blocos ? C.blocos() : "estilo" };
Object.keys(v).forEach(function (E) { Object.keys(v[E]).forEach(function (F) { try { B.setAtivo(v[E][F], D[E] === F); } catch (G) {} }); });
}
function y(B) {
if (B === "selecao" || B === "sempre" || B === "nunca") { s = B; try { a.localStorage.setItem(r, B); } catch (C) {} if (t) t(); x(); }
return w();
}
function z(B) {
var C = { selecao: "A ferragem aparece só na parede selecionada.", sempre: "A ferragem aparece em todas as paredes.", nunca: "Ferragem das paredes oculta no 3D.",
estilo: "Os blocos acompanham o estilo: aparecem com cor e somem no branco.", sempreB: "Os blocos aparecem em todos os estilos, de perto.", nuncaB: "Parede lisa: os blocos não aparecem no 3D." };
var D = a.BimRibbon;
if (D && D.acrescentar) D.acrescentar("vista", "Vista", "Exibir", [
{ id: "alv-ver", rotulo: "Blocos e\nferragem", icone: "camadas", tipo: "menu", requer: "modelo",
dica: "O que a parede de bloco mostra no 3D: a ferragem (só na parede selecionada, em todas ou em nenhuma) e os blocos (conforme o estilo de vista, sempre ou parede lisa).",
itens: [
{ id: "alv-ferro-sel", rotulo: "Ferragem: só na parede selecionada", icone: "armadura", tipo: "alterna", persistente: true },
{ id: "alv-ferro-sempre", rotulo: "Ferragem: em todas as paredes", icone: "armadura", tipo: "alterna", persistente: true },
{ id: "alv-ferro-nunca", rotulo: "Ferragem: ocultar", icone: "armadura", tipo: "alterna", persistente: true },
{ id: "alv-blocos-estilo", rotulo: "Blocos: conforme o estilo de vista", icone: "bloco", tipo: "alterna", persistente: true },
{ id: "alv-blocos-sempre", rotulo: "Blocos: mostrar em todos os estilos", icone: "bloco", tipo: "alterna", persistente: true },
{ id: "alv-blocos-nunca", rotulo: "Blocos: ocultar (parede lisa)", icone: "bloco", tipo: "alterna", persistente: true }
] }
]);
B["alv-ver"] = function () { return true; };
Object.keys(v.ferro).forEach(function (E) { B[v.ferro[E]] = function () { y(E); i(C[E], "ok"); return true; }; });
Object.keys(v.blocos).forEach(function (E) { B[v.blocos[E]] = function () {
var F = a.AlvAssentamento3D; if (!F || !F.blocos) return false;
F.blocos(E); x(); i(C[E === "estilo" ? E : E + "B"], "ok"); return true;
}; });
x();
}
var A = {
verFerragem: y,
ferragemNaTela: function () { return u ? u() : null; },
svgPlanta: p, svgElevacao: q,
registrar: function (B, C) {
var D = this;
this._G = C || null;
z(B);
B.combinar = function () {
var E = c(); if (!E || !E.editarArmar) return false;
if (!b()) { i("Igualar tipo está na prévia do modelador (?previa=modelador).", "aviso"); return true; }
var F = C && C._bimSelecao && /^edit:/.test(String(C._bimSelecao.uid || "")) ? String(C._bimSelecao.uid).slice(5) : null;
E.editarArmar("corresp-tipo", {});
var G = E.precisao && E.precisao();
if (G && F) { try { G.selecionar([F]); } catch (H) {} }
j(F ? "Igualar tipo: a peça selecionada é a origem — clique cada peça que passa a ser do tipo dela. Esc encerra." : "Igualar tipo: clique a peça de ORIGEM e depois cada peça que passa a ser do tipo dela (mesma categoria). Esc encerra.");
return true;
};
B["plano-trabalho"] = function () {
if (!b()) { i("O plano de trabalho está na prévia do modelador (?previa=modelador).", "aviso"); return true; }
D.abrirPlano(); return true;
};
B.graute = function () {
if (!b()) { i("Graute e armadura está na prévia do modelador (?previa=modelador).", "aviso"); return true; }
D.abrirGraute(); return true;
};
if (d() && !this._ouvindoStatus) { this._ouvindoStatus = true; d().ouvir(n); }
setTimeout(n, 0);
},
_niveis: function () {
try {
if (a.BimArqUI && BimArqUI.niveis) { var B = BimArqUI.niveis(); if (B && B.length) return B; }
var C = this._G; return C && C._nivLer && a.Niveis ? Niveis.listar(C._nivLer()) : [];
} catch (D) { return []; }
},
abrirPlano: function () {
var B = this, C = d(); if (!C || !a.UI) return false;
var D = this._niveis(), E = k(), F = (E.eixos || []).filter(function (M) { return M && M.x0 != null; });
var G = C.ativo();
var H = '<div data-emb="plano">' +
'<p class="muted" style="margin:0 0 10px">O plano de trabalho é onde o próximo elemento é desenhado (parede, laje, volume, família, linhas). Agora: <b data-emb="plano-atual">' + f(C.rotulo()) + "</b>.</p>" +
'<fieldset style="border:1px solid var(--borda,#ccd);border-radius:8px;padding:8px 10px;margin:0 0 10px"><legend>Por nível</legend>' +
(D.length ? '<label>Nível <select data-emb="nivel" class="inp">' + D.map(function (M) { return '<option value="' + f(M.id) + '"' + (G && G.nivelId === String(M.id) ? " selected" : "") + ">" + f(M.nome) + " (" + g(M.elevacao) + " m)</option>"; }).join("") + "</select></label> " +
'<label>Deslocamento <input data-emb="desloc" class="inp" inputmode="decimal" style="width:70px" value="' + (G && G.tipo === "nivel" ? g(G.desloc) : "0,00") + '"> m</label> ' +
'<button type="button" class="btn sm" data-emb="usar-nivel">Usar este nível</button>'
: '<span class="muted">Esta obra ainda não tem níveis (Arquitetura › Níveis).</span>') + "</fieldset>" +
'<fieldset style="border:1px solid var(--borda,#ccd);border-radius:8px;padding:8px 10px;margin:0 0 10px"><legend>Pela geometria</legend>' +
'<div style="display:flex;gap:6px;flex-wrap:wrap">' +
'<button type="button" class="btn sm" data-emb="pegar-face">Face de uma peça (clique no 3D)</button>' +
'<button type="button" class="btn sm" data-emb="pegar-peca">Pegar o plano de uma peça</button>' +
'<button type="button" class="btn sm" data-emb="pegar-linha">Linha de referência (dois cliques)</button></div>' +
(F.length ? '<div style="margin-top:8px"><label>Eixo <select data-emb="eixo" class="inp">' + F.map(function (M) { return '<option value="' + f(M.id) + '">' + f(M.nome || M.id) + "</option>"; }).join("") + '</select></label> <button type="button" class="btn sm" data-emb="usar-eixo">Plano vertical pelo eixo</button></div>' : "") +
"</fieldset>" +
'<label><input type="checkbox" data-emb="grade"' + (C.grade() ? " checked" : "") + "> Mostrar a grade do plano</label>" +
'<p class="muted" data-emb="plano-erro" style="color:var(--vermelho,#c0392b);min-height:1.2em;margin:8px 0 0"></p></div>';
UI.modal("Plano de trabalho", H, [
{ texto: "Voltar ao nível ativo", classe: "ghost", onClick: function () { C.limpar(); UI.fecharModal(); j("Plano de trabalho: o nível ativo."); } },
{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }
]);
var I = document.querySelector('[data-emb="plano"]'); if (!I) return true;
function J(M) { var N = I.querySelector('[data-emb="plano-erro"]'); if (N) N.textContent = M || ""; }
function K(M) { if (!M.ok) { J(M.erro); return; } UI.fecharModal(); j(C.rotulo() + "."); }
function L(M, N) { var O = c(); if (!O || !O.editarArmar) return; UI.fecharModal(); O.editarArmar(M, {}); j(N); }
I.addEventListener("click", function (M) {
var N = M.target && M.target.closest ? M.target.closest("[data-emb]") : null; if (!N) return;
var O = N.getAttribute("data-emb");
if (O === "usar-nivel") {
var P = I.querySelector('[data-emb="nivel"]').value, Q = D.filter(function (W) { return String(W.id) === String(P); })[0];
var R = h(I.querySelector('[data-emb="desloc"]').value);
if (R == null) R = 0; if (!isFinite(R)) { J("Deslocamento inválido."); return; }
K(C.definir({ tipo: "nivel", nivel: Q, desloc: R }));
} else if (O === "usar-eixo") {
var S = I.querySelector('[data-emb="eixo"]').value, T = F.filter(function (W) { return String(W.id) === String(S); })[0];
if (!T) { J("Escolha um eixo."); return; }
var U = c(), V = U && U.editarBase ? U.editarBase() : 0;
K(C.definir({ tipo: "linha", a: [T.x0, T.z0], b: [T.x1, T.z1], y: V, rotulo: "eixo " + (T.nome || T.id) }));
} else if (O === "pegar-face") L("plano-face", "Plano de trabalho: clique numa FACE plana (topo da laje, face da parede, face de um volume).");
else if (O === "pegar-peca") L("plano-pegar", "Plano de trabalho: clique numa peça criada aqui — laje, pilar e viga dão o topo; parede, o plano do eixo; volume, o plano do contorno.");
else if (O === "pegar-linha") L("plano-linha", "Plano de trabalho: clique os dois pontos da linha de referência — o plano é vertical, por ela.");
});
I.addEventListener("change", function (M) { if (M.target && M.target.getAttribute("data-emb") === "grade") C.grade(!!M.target.checked); });
return true;
},
_grSel: null,
abrirGraute: function () {
if (!a.UI) return false;
UI.modal("Graute e armadura — alvenaria estrutural", '<div data-emb="graute" data-modal-largo="1"></div>', [
{ texto: "Orçamento do modelo", classe: "ghost", onClick: function () { UI.fecharModal(); try { BimShell.executar("orc-modelo"); } catch (D) {} } },
{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }
]);
this.pintarGraute();
var B = this, C = document.querySelector('[data-emb="graute"]');
if (C) {
C.addEventListener("change", function (D) {
var E = D.target; if (!E || !E.getAttribute) return;
if (E.getAttribute("data-emb") === "estrutural") {
var F = m([{ op: "graute", id: E.getAttribute("data-id"), campos: { ativo: !!E.checked } }], "Alvenaria estrutural");
if (!F) i("Não consegui marcar a parede.", "erro");
B._grSel = E.getAttribute("data-id");
setTimeout(function () { B.pintarGraute(); }, 60);
}
});
C.addEventListener("click", function (D) {
var E = D.target && D.target.closest ? D.target.closest("[data-emb]") : null; if (!E) return;
var F = E.getAttribute("data-emb");
if (F === "ver") { B._grSel = E.getAttribute("data-id"); B.pintarGraute(); }
else if (F === "aplicar") B.aplicarParametros();
else if (F === "todas") {
var G = k(), H = (G.caixas || []).filter(function (I) { return I.tipo === "parede" && !(I.graute && I.graute.ativo); }).map(function (I) { return { op: "graute", id: I.id, campos: { ativo: true } }; });
if (!H.length) { i("Todas as paredes já estão marcadas.", "info"); return; }
m(H, "Todas as paredes como alvenaria estrutural"); setTimeout(function () { B.pintarGraute(); }, 60);
}
});
}
return true;
},
pintarGraute: function () {
var B = document.querySelector('[data-emb="graute"]'), C = e(); if (!B || !C) return;
var D = k(), E = l(D), F = C.calcular(D, E), G = (D.caixas || []).filter(function (T) { return T.tipo === "parede"; });
var H = this._grSel && G.some(function (T) { return String(T.id) === String(this._grSel); }, this) ? this._grSel : (G.filter(function (T) { return T.graute && T.graute.ativo; })[0] || G[0] || {}).id;
this._grSel = H;
var I = G.filter(function (T) { return String(T.id) === String(H); })[0], J = I ? C.config(I) : C.config(null);
var K = C.NORMA;
var L = '<p class="muted" style="margin:0 0 8px">Marque as paredes de <b>alvenaria estrutural</b>: o graute vai nos furos dos cantos, encontros, bordas de vão e bordas livres, e a cada espaçamento máximo do projeto, com a armadura vertical. ' +
"O volume (m³) e o aço (kg) entram no Orçamento do modelo.</p>" +
'<p data-emb="norma" style="margin:0 0 10px;padding:6px 8px;border-left:3px solid var(--amarelo,#d99a1e);background:var(--fundo-2,rgba(0,0,0,.03))"><b>Conferir ' + f(K.referencia) + "</b> — " + f(K.situacao) + ". Parâmetros do projeto com padrão a conferir: " + K.itens.map(function (T) { return f(T.rotulo.toLowerCase()); }).join(", ") + ".</p>";
if (!G.length) { B.innerHTML = L + '<p>Nenhuma parede criada aqui. Desenhe as paredes (Arquitetura › Parede) e volte.</p>'; return; }
L += '<table class="tbl" data-emb="tabela" style="width:100%"><thead><tr><th>Parede</th><th>Estrutural</th><th style="text-align:right">Comprimento</th><th style="text-align:right">Pontos</th><th style="text-align:right">Graute (m³)</th><th style="text-align:right">Aço (kg)</th><th></th></tr></thead><tbody>' +
G.map(function (T) {
var U = F.paredes[T.id], V = !!(T.graute && T.graute.ativo);
return '<tr data-emb-linha="' + f(T.id) + '"' + (String(T.id) === String(H) ? ' style="background:var(--fundo-2,rgba(0,0,0,.04))"' : "") + "><td>" + f(T.id) + '</td><td><input type="checkbox" data-emb="estrutural" data-id="' + f(T.id) + '"' + (V ? " checked" : "") + ' aria-label="Parede ' + f(T.id) + ' é de alvenaria estrutural"></td>' +
'<td style="text-align:right">' + g(T.comprimento) + ' m</td><td style="text-align:right" data-emb="n">' + (U ? U.n : "—") + '</td><td style="text-align:right" data-emb="vol">' + (U ? g(U.volume, 4) : "—") + '</td><td style="text-align:right" data-emb="kg">' + (U ? g(U.acoKg, 2) : "—") + "</td>" +
'<td><button type="button" class="btn sm ghost" data-emb="ver" data-id="' + f(T.id) + '">Ver desenho</button></td></tr>';
}).join("") +
'</tbody><tfoot><tr><td colspan="3"><b>Total</b></td><td style="text-align:right" data-emb="tot-n">' + F.total.n + '</td><td style="text-align:right" data-emb="tot-vol">' + g(F.total.volume, 4) + '</td><td style="text-align:right" data-emb="tot-kg">' + g(F.total.acoKg, 2) + "</td><td></td></tr></tfoot></table>" +
'<div style="margin:6px 0 12px"><button type="button" class="btn sm" data-emb="todas">Marcar todas as paredes</button></div>';
var M = (I && I.graute) || {};
function N(T, U, V, W, X, Y) {
return '<label style="display:inline-flex;gap:4px;align-items:center;margin:0 10px 6px 0">' + f(U) + ' <input class="inp" data-emb-par="' + T + '" inputmode="decimal" style="width:74px" value="' + (W == null ? "" : f(String(W).replace(".", ","))) + '" placeholder="' + f(X) + '">' + (V ? " " + f(V) : "") + (Y ? ' <span title="' + f(Y) + '" style="color:var(--amarelo,#d99a1e)">(conferir)</span>' : "") + "</label>";
}
function O(T, U, V, W) { return '<label style="display:inline-flex;gap:4px;align-items:center;margin:0 10px 6px 0">' + f(U) + ' <select class="inp" data-emb-par="' + T + '">' + V.map(function (X) { return '<option value="' + f(X[0]) + '"' + (String(W) === String(X[0]) ? " selected" : "") + ">" + f(X[1]) + "</option>"; }).join("") + "</select></label>"; }
if (I) {
L += '<fieldset style="border:1px solid var(--borda,#ccd);border-radius:8px;padding:8px 10px;margin:0 0 10px"><legend>Parâmetros da parede ' + f(I.id) + "</legend>" +
O("familia", "Família do bloco", C.FAMILIAS.map(function (T) { return [T, T]; }), J.familia) +
N("espacamento", "Espaçamento máximo", "m", M.espacamento, g(C.PADRAO.espacamento), "padrão do projeto — conferir NBR 16868-1") +
O("bitola", "Bitola", C.BITOLAS.map(function (T) { return [String(T), g(T, 1) + " mm"]; }), J.bitola) +
N("barras", "Barras por ponto", "", M.barras, String(C.PADRAO.barras), "dimensionamento do projeto — conferir NBR 16868-1") +
O("fgk", "fgk do graute", C.FGKS.map(function (T) { return [String(T), T + " MPa"]; }), J.fgk) +
N("transpasse", "Transpasse", "× φ", M.transpasse, J.transpasse != null ? g(J.transpasse, 1) : "", "padrão ABCP pelo fgk — conferir NBR 16868-1") +
N("areaFuro", "Área do furo", "m²", M.areaFuro, J.areaFuro != null ? g(J.areaFuro, 4) : "", "derivada da ABCP — vale a ficha do fornecedor") +
'<div style="margin-top:4px"><label><input type="checkbox" data-emb-par="cantos"' + (J.cantos ? " checked" : "") + "> cantos</label> " +
'<label><input type="checkbox" data-emb-par="encontros"' + (J.encontros ? " checked" : "") + "> encontros (T e X)</label> " +
'<label><input type="checkbox" data-emb-par="bordasVao"' + (J.bordasVao ? " checked" : "") + "> bordas de vão</label> " +
'<label><input type="checkbox" data-emb-par="bordasLivres"' + (J.bordasLivres ? " checked" : "") + "> bordas livres</label></div>" +
'<div style="margin-top:6px"><button type="button" class="btn sm primary" data-emb="aplicar">Aplicar à parede ' + f(I.id) + "</button> " +
'<span class="muted">Vazio = o padrão (marcado "conferir"). Um Ctrl+Z desfaz.</span></div></fieldset>';
var P = F.paredes[I.id];
if (P) {
var Q = C.composicao("graute", P.cfg), R = C.composicao("aco", P.cfg);
L += '<p data-emb="resumo" style="margin:0 0 6px"><b>Parede ' + f(I.id) + ":</b> " + f(C.resumoTexto(P)) + " — módulo " + g((P.modulo || 0) * 100, 0) + " cm, barra de " + g(P.comprimentoBarra) + " m (altura " + g(P.altura) + " m + transpasse " + g(P.transpasseM || 0) + " m).</p>" +
'<p class="muted" style="margin:0 0 6px">Composições: graute ' + (Q.codigo ? f(Q.codigo) + (Q.descricao ? " — " + f(Q.descricao) : "") : '<b style="color:var(--vermelho,#c0392b)">pendente</b> (' + f(Q.motivo) + ")") +
"; aço " + (R.codigo ? f(R.codigo) + (R.descricao ? " — " + f(R.descricao) : "") : '<b style="color:var(--vermelho,#c0392b)">pendente</b> (' + f(R.motivo) + ")") + ".</p>" +
(P.avisos.length ? '<p style="color:var(--amarelo,#d99a1e);margin:0 0 6px">' + f(P.avisos.join(" · ")) + "</p>" : "");
var S = C.desenho(D, E, I.id);
L += '<div style="display:grid;gap:10px"><div><b>Planta</b> (furos grauteados hachurados)' + p(S) + "</div><div><b>Elevação</b> (graute hachurado, barras na cor da bitola, transpasse tracejado)" + q(S) + "</div></div>";
} else L += '<p class="muted">Parede ' + f(I.id) + " não está marcada como alvenaria estrutural.</p>";
}
B.innerHTML = L;
},
aplicarParametros: function () {
var B = document.querySelector('[data-emb="graute"]'), C = e(), D = this._grSel; if (!B || !C || D == null) return false;
var E = {}, F = null;
B.querySelectorAll("[data-emb-par]").forEach(function (I) {
var J = I.getAttribute("data-emb-par"), K;
if (I.type === "checkbox") K = !!I.checked;
else if (I.tagName === "SELECT") K = I.value;
else { var L = h(I.value); if (L == null) { E[J] = null; return; } if (!isFinite(L)) { F = "Número inválido em " + J + "."; return; } K = L; }
var M = C.normalizar(J, K);
if (M === undefined) { F = F || "Valor fora da faixa em \"" + J + "\"."; return; }
E[J] = M;
});
if (F) { i(F, "erro"); return false; }
var G = m([{ op: "graute", id: D, campos: E }], "Parâmetros do graute");
if (!G) { i("Não consegui aplicar os parâmetros.", "erro"); return false; }
var H = this; setTimeout(function () { H.pintarGraute(); }, 60);
return true;
},
montar3d: function (B) {
if (!B || !B.THREE || !B.scene) return null;
var C = B.THREE, D = B.edit, E = null, F = new C.Group(), G = null;
F.name = "graute-barras"; F.renderOrder = 996; B.scene.add(F);
var H = {}, I = {};
function J(W) { return H[W] || (H[W] = new C.LineBasicMaterial({ color: a.FerroCores ? a.FerroCores.num(W) : 0xc0392b, depthTest: false, transparent: true, opacity: 0.95 })); }
var K = new C.LineBasicMaterial({ color: 0x7f8c8d, depthTest: false, transparent: true, opacity: 0.8 });
function L(W) { if (B.hint) B.hint(W); }
function M() { if (E) { B.scene.remove(E); if (E.geometry) E.geometry.dispose(); if (E.material) E.material.dispose(); E = null; } }
function N() {
M();
var W = d(), X = W && W.ativo();
if (!X || !b() || !W.grade()) return;
var Y = new C.GridHelper(24, 48, 0x1f6fb2, 0x7fa7c9);
Y.material.transparent = true; Y.material.opacity = 0.35; Y.material.depthWrite = false;
Y.name = "plano-trabalho-grade"; Y.renderOrder = 1;
var Z = new C.Vector3(X.n[0], X.n[1], X.n[2]).normalize();
Y.quaternion.setFromUnitVectors(new C.Vector3(0, 1, 0), Z);
var _ = B.alvo ? B.alvo() : null, $ = new C.Vector3(X.o[0], X.o[1], X.o[2]);
if (_) { var aa = new C.Vector3().subVectors(_, $); $.add(aa.sub(Z.clone().multiplyScalar(aa.dot(Z)))); }
Y.position.copy($);
B.scene.add(Y); E = Y;
}
if (d()) d().ouvir(function (W) {
try { if (W && W.horizontal) D.base = W.o[1]; else if (!W && B.baseNivel) D.base = B.baseNivel(); } catch (X) {}
N(); n();
});
var O = {}, P = null, Q = {};
function R(W) {
O = {}; P = null;
var X = e(); if (!X || !b()) return;
if (!(W.caixas || []).some(function (Z) { return Z.graute && Z.graute.ativo; })) return;
var Y = X.calcular(W, B.vaos ? B.vaos(W) : {});
(W.caixas || []).forEach(function (Z) {
var _ = Y.paredes[Z.id]; if (!_) return;
var $ = (+Z.cy || 0) - (+Z.altura || 0) / 2, aa = +Z.altura || 0, ba = (_.modulo || 0.2) * 0.35, ca = Math.cos(+Z.rotY || 0), da = Math.sin(+Z.rotY || 0);
var ea = O[Z.id] = { phi: Number(_.cfg && _.cfg.bitola) || 10, barras: _.barras || 0, kg: _.acoKgExato || 0, lin: [], canto: [], furos: [] };
_.pontos.forEach(function (fa) {
(fa.compartilhado ? ea.canto : ea.lin).push(fa.x, $, fa.z, fa.x, $ + aa + (X.continua(W.caixas, fa.x, fa.z, $ + aa) ? _.transpasseM || 0 : -0.02), fa.z);
[$ + 0.02, $ + aa - 0.02].forEach(function (ga) {
var ha = [[-ba, -ba], [ba, -ba], [ba, ba], [-ba, ba]].map(function (la) { return [fa.x + la[0] * ca + la[1] * da, fa.z - la[0] * da + la[1] * ca]; });
for (var ia = 0; ia < 4; ia++) { var ja = ha[ia], ka = ha[(ia + 1) % 4]; ea.furos.push(ja[0], ga, ja[1], ka[0], ga, ka[1]); }
});
});
});
}
function S() {
var W = Object.keys(O), X = w(), Y = a.BimArmadura3D; if (!W.length || X === "nunca") return [];
if (X === "sempre" || (Y && Y.aMao && Y.aMao())) return W;
var Z = {}; T().forEach(function (_) { _ = String(_); if (_.slice(0, 5) === "edit:") Z[_.slice(5)] = 1; });
return W.filter(function (_) { return Z[_]; });
}
function T() { try { return (B.S && B.S._selAtual ? B.S._selAtual() : null) || []; } catch (W) { return []; } }
function U() {
var W = S(), X = W.join("|"); if (X === P) return false;
var Y = F.children.length; P = X;
F.children.slice().forEach(function (ba) { F.remove(ba); if (ba.geometry) ba.geometry.dispose(); });
I = {};
var Z = {}, _ = [];
function $(ba, ca) { for (var da = 0; da < ca.length; da++) ba.push(ca[da]); }
W.forEach(function (ba) {
var ca = O[ba], da = I[ca.phi] || (I[ca.phi] = { barras: 0, kg: 0 }), ea = Z[ca.phi] || (Z[ca.phi] = []);
da.barras += ca.barras; da.kg += ca.kg; $(ea, ca.lin); $(ea, ca.canto); $(_, ca.furos);
});
function aa(ba, ca) { if (!ba.length) return; var da = new C.BufferGeometry(); da.setAttribute("position", new C.Float32BufferAttribute(ba, 3)); var ea = new C.LineSegments(da, ca); ea.renderOrder = 996; ea.raycast = function () {}; F.add(ea); return ea; }
Object.keys(Z).forEach(function (ba) { var ca = aa(Z[ba], J(ba)); if (ca) { ca.userData.phi = Number(ba); ca.visible = !Q[ba]; } });
aa(_, K);
if (B.S && (Y || W.length)) B.S._cenaMudouEm = a.performance ? a.performance.now() : 0;
return true;
}
function V(W) { R(W); U(); }
t = function () { return U(); };
u = function () { return { paredes: P ? P.split("|") : [], linhas: F.children.filter(function (W) { return W.visible; }).length }; };
if (B.S && B.S._tickExtra) B.S._tickExtra.push(function () {
if (U() && a.BimArmadura3D && a.BimArmadura3D.legenda) a.BimArmadura3D.legenda();
});
return {
clique: function (W, X, Y, Z) {
var _ = d(); if (!_) return false;
if (W === "plano-face" || W === "plano-pegar") {
var $ = B.hits && B.hits()[0];
if (!$ || !$.point) { L("Clique em cima de uma peça."); return true; }
var aa = $.object && $.object.userData || {}, ba;
if (W === "plano-face") {
if (!$.face) { L("Não achei a face clicada: clique numa face plana."); return true; }
var ca = $.face.normal.clone().transformDirection($.object.matrixWorld);
ba = _.definir({ tipo: "face", ponto: [$.point.x, $.point.y, $.point.z], normal: [ca.x, ca.y, ca.z], elementoId: aa.mid === "edit" ? aa.expressID : null,
rotulo: (Math.abs(ca.y) > 0.98 ? "face horizontal" : "face vertical") + (aa.mid === "edit" ? " da peça " + aa.expressID : " do modelo") });
} else {
if (aa.mid !== "edit") { L("Peça do IFC importado: use \"Face de uma peça\"."); return true; }
var da = D.estado || { caixas: [] }, ea = aa.expressID;
var fa = (da.caixas || []).concat(da.volumes || []).filter(function (ha) { return String(ha.id) === String(ea); })[0];
ba = _.definir({ tipo: "elemento", caixa: fa });
}
if (!ba.ok) { L(ba.erro); return true; }
if (B.desarmar) B.desarmar();
L(_.rotulo() + ". As ferramentas de desenho usam este plano; \"Voltar ao nível ativo\" em Plano de trabalho.");
if (B.fechou) B.fechou();
return true;
}
if (W === "plano-linha") {
if (!Z) { L("Não achei o ponto."); return true; }
if (!G) { G = [Z.x, Z.z]; L("Agora o segundo ponto da linha de referência."); return true; }
var ga = _.definir({ tipo: "linha", a: G, b: [Z.x, Z.z], y: D.base, rotulo: "linha de referência" });
G = null;
if (!ga.ok) { L(ga.erro); return true; }
if (B.desarmar) B.desarmar();
L(_.rotulo() + "."); if (B.fechou) B.fechou();
return true;
}
return false;
},
aoSub: function () { G = null; },
dica: function (W) {
return { "plano-face": "Plano de trabalho: clique numa FACE plana (topo da laje, face da parede, face de um volume).",
"plano-pegar": "Plano de trabalho: clique na peça cujo plano você quer usar.",
"plano-linha": "Plano de trabalho: clique os dois pontos da linha de referência (plano vertical)." }[W] || "";
},
aposRebuild: function (W) { try { V(W || { caixas: [] }); } catch (X) {} },
grade: N,
ferro: function () { return I; },
atualizar: function () { U(); },
verBitola: function (W, X) { Q[W] = !X; F.children.forEach(function (Y) { if (Y.userData.phi === Number(W)) Y.visible = !!X; }); },
_estado: function () { return { grade: !!E, barras: F.children.length, paredes: P ? P.split("|") : [], linhaA: G }; }
};
}
};
a.BimEmBreveUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
