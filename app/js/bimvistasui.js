/*RA:8db62c77da88b101e463865ca59f4eb7:ec8e0c56a18644cdf20b97f5c3ca611d*/
(function (a) {
"use strict";
function b(v) { return Array.isArray(v) ? v : []; }
function c(v) { return v == null ? "" : String(v); }
function d(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
function e(v) { return c(v).replace(/[&<>"]/g, function (w) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[w]; }); }
function f() { return a.BimModeloVista; }
function g() { return a.BimVistasMotor; }
function h() { return a.Bim2D; }
function i() { return a.BimSelInst || null; }
var j = { planta: 1, forro: 1, estrutural: 1 };
function k() { var v = f(); return (v && v._G) || a.Gestao || null; }
function l(v) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(v); } catch (w) {} }
function m(v, w) { try { if (a.UI && a.UI.toast) a.UI.toast(v, w || "info"); } catch (x) {} }
function n() { try { var v = f(); return !!(v && v.ativo && v.ativo()); } catch (w) { return false; } }
function o() { return document.getElementById("modal-bg") || document; }
function p(v, w, x) {
var y = x != null ? '<option value="">' + e(x) + "</option>" : "";
Object.keys(v).forEach(function (z) { y += '<option value="' + e(z) + '"' + (String(w) === String(z) ? " selected" : "") + ">" + e(v[z]) + "</option>"; });
return y;
}
function q(v) { var w = '<option value="">Padrão</option>'; for (var x = 1; x <= 16; x++) w += '<option value="' + x + '"' + (String(v) === String(x) ? " selected" : "") + ">" + x + "</option>"; return w; }
function r() {
var v = f().dados(), w = {};
Object.keys(d(v.estilos.padroesLinha)).forEach(function (z) { w[z] = c(v.estilos.padroesLinha[z].nome) || z; });
try {
var x = a.BimAnotP7, y = a.BIM && a.BIM.editarEstado ? a.BIM.editarEstado() : null;
if (x && x.padroesLinha && y && y.estado) x.padroesLinha(y.estado).forEach(function (z) { if (z && z.id && !w[z.id]) w[z.id] = c(z.nome) + (z.ra ? "" : " (projeto)"); });
} catch (z) { }
return w;
}
function s() {
var v = f().dados(), w = {};
Object.keys(d(v.estilos.preenchimentos)).forEach(function (x) { w[x] = c(v.estilos.preenchimentos[x].nome) || x; });
return w;
}
function t(v, w) { return /^#[0-9a-fA-F]{6}$/.test(c(v)) ? c(v) : w; }
var u = {
_ctx: "3d", _tempTick: null, _vgTodas: false, _mvSel: null,
ativo: n,
aoMudar: function () { try { this.atualizar(); } catch (v) {} },
menuVista: function (v, w, x) {
var y = this, z = f(), A = k();
var B = [
{ id: "v-abrir", rotulo: "Abrir", fn: function () { try { if (A && A._d2Abrir) A._d2Abrir(v, w); } catch (C) {} } },
{ id: "v-renomear", rotulo: "Renomear (F2)", fn: function () { y.renomearDlg(v); } },
{ id: "v-dup", rotulo: "Duplicar", fn: function () { z.duplicarVista(v, "so"); } },
{ id: "v-dup-det", rotulo: "Duplicar com detalhes", fn: function () { z.duplicarVista(v, "detalhes"); } },
{ id: "v-dup-dep", rotulo: "Duplicar como dependente", fn: function () { z.duplicarVista(v, "dependente"); } },
{ id: "v-modelo", rotulo: "Aplicar modelo de vista…", fn: function () { y.aplicarModeloDlg(v); } },
{ id: "v-excluir", rotulo: "Excluir…", fn: function () { z.pedirExclusao(v); } }
];
b(x).forEach(function (C) { if (C && C.id !== "vista-duplicar") B.push(C); });
return B;
},
_ligarF2: function () {
var v = this;
if (this._f2 || typeof document === "undefined") return;
this._f2 = function (w) {
if (w.key !== "F2" || !n()) return;
var x = w.target; if (x && /^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName || "") || (x && x.isContentEditable)) return;
var y = document.querySelector(".rv-nav .rv-no[aria-selected=true]");
var z = y ? c(y.getAttribute("data-rv-no")) : "";
if (/^d2:/.test(z)) { w.preventDefault(); w.stopPropagation(); v.renomearDlg(z.slice(3)); }
};
document.addEventListener("keydown", this._f2, true);
},
renomearDlg: function (v) {
var w = f(), x = h(), y = a.UI; if (!w || !x || !y || !y.modal) return false;
var z = x.def(v); if (!z) { m("Vista não encontrada.", "aviso"); return false; }
var A = this;
y.modal("Renomear vista", '<label style="display:block;margin-bottom:6px">Novo nome da vista</label><input id="vv-nome" type="text" data-vv="nome" style="width:100%" maxlength="120" value="' + e(z.nome) + '">' +
'<div class="muted" id="vv-erro" style="margin-top:6px;font-size:11.5px;color:var(--vermelho,#c0392b)"></div>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { y.fecharModal(); } },
{ texto: "Renomear", classe: "primary", onClick: function () { C(); } }
]);
var B = document.getElementById("vv-nome");
function C() {
var D = w.renomearVista(v, B.value);
if (!D.ok) { var E = document.getElementById("vv-erro"); if (E) E.textContent = D.erro || "Não foi possível renomear."; return; }
y.fecharModal(); l("Vista renomeada: “" + D.nome + "”.");
}
if (B) { B.onkeydown = function (D) { if (D.key === "Enter") { D.preventDefault(); C(); } }; setTimeout(function () { try { B.focus(); B.select(); } catch (D) {} }, 0); }
return true;
},
aplicarModeloDlg: function (v) {
var w = f(), x = g(), y = a.UI, z = h(); if (!w || !x || !y || !y.modal || !z) return false;
var A = z.def(v); if (!A) return false;
var B = w.vistaObj(v, A), C = w.estado(), D = this;
var E = w.modelos(C, B.tipo);
var F = '<p class="muted" style="margin:0 0 8px">Vista: <b>' + e(A.nome) + '</b></p><div data-vv="lista" style="max-height:42vh;overflow:auto">' +
'<label style="display:flex;gap:8px;padding:4px 0"><input type="radio" name="vv-modelo" value=""' + (!B.modeloId ? " checked" : "") + "> &lt;Nenhum&gt; (a vista fica com os parâmetros dela)</label>" +
E.map(function (G) { return '<label style="display:flex;gap:8px;padding:4px 0"><input type="radio" name="vv-modelo" value="' + e(G.id) + '"' + (B.modeloId === G.id ? " checked" : "") + "> " + e(G.nome) + (G.ra ? ' <span class="muted">(RA)</span>' : "") + "</label>"; }).join("") + "</div>" +
'<label style="display:flex;gap:8px;margin-top:10px"><input type="checkbox" data-vv="ligar" checked> Ligar à vista (os parâmetros do modelo ficam travados; desmarcado, copia e solta)</label>';
y.modal("Aplicar modelo de vista", F, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { y.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var G = o(), H = G.querySelector('input[name="vv-modelo"]:checked'), I = G.querySelector('[data-vv="ligar"]');
var J = H ? H.value : "";
y.fecharModal();
w.mutar("Modelo de vista", [{ a: "vistas", k: v }], function () {
if (!J) { w.vincularModelo(B, null); return true; }
var K = x.aplicarModelo(C, J, [v], I && I.checked ? "ligar" : "uma vez");
if (!K.ok) { m(K.erro || (K.ignoradas[0] && K.ignoradas[0].motivo) || "Não foi possível aplicar.", "aviso"); return false; }
return true;
});
w._redesenhar(v, true); w._repintarProps();
l(J ? "Modelo de vista aplicado a " + A.nome + "." : "Modelo de vista retirado de " + A.nome + ".");
} }
]);
return true;
},
abrirVG: function (v) {
var w = f(), x = h(), y = x ? x.def(v) : null, z = y ? w.vistaObj(v, y) : null, A = a.UI;
if (!z && w && w.ehVista3d && w.ehVista3d(v) && !(x && x.ehVista2d && x.ehVista2d(v))) return this._vg3dDialogo(v);
if (!z || !A || !A.modal) return false;
var B = this, C = w.efetivo(z, w.estado()), D = C.travados || {};
return this._vgDialogo({
titulo: "Visibilidade/Sobreposição de gráficos — " + y.nome,
nota: "Vale <b>só para esta vista</b> (" + e(y.nome) + "). Cada linha mostra o valor que vale; “Redefinir” volta ao estilo de objeto (Padrão RA ou do projeto).",
vg: C.vg, filtros: C.filtros, anot: C.anot, objProj: C.objProj,
pag: a.BimEstiloVista && j[z.tipo] ? { valor: a.BimEstiloVista.paginacaoVisivel(C) } : null,
trav: { vg: D.vg || "", anot: D.anot || "", filtros: D.filtros || "" },
onAplicar: function (E) {
w.mutar("V/G da vista", [{ a: "vistas", k: v }], function () {
if (!D.vg) z.vg = E.vg;
if (!D.filtros) z.filtros = E.filtros;
if (!D.anot) z.anot = E.anot;
});
w._redesenhar(v, true);
try { if (a.BimVistasUI) a.BimVistasUI.atualizar(); } catch (F) {}
l("V/G desta vista aplicado.");
}
});
},
_vg3dNome: function (v) {
if (!v || v === "3d") return "{3D}";
try { var w = k(), x = w && w._bimVxAchar ? w._bimVxAchar(v) : null; return (x && x.nome) || "{3D}"; } catch (y) { return "{3D}"; }
},
_vg3dDialogo: function (v) {
var w = f(), x = a.UI, y = this; if (!w || !x || !x.modal) return false;
var z = w.dados(), A = !!this._vgTodas3d, B = w.vg3dEfetivo(v), C = B.vg, D = B.trav, E = this._vg3dNome(v);
var F = { contagem: {} }; try { F = a.BIM && a.BIM.vgVista3dInfo ? a.BIM.vgVista3dInfo() : F; } catch (Q) { }
var G = d(F.contagem), H = d(z.estilos.categorias);
var I = Object.keys(H).filter(function (Q) { return A || G[Q] || C[Q]; }).sort(function (Q, R) {
return ((G[R] || 0) > 0) - ((G[Q] || 0) > 0) || c(H[Q].nome).localeCompare(c(H[R].nome), "pt-BR");
});
var J = D ? " disabled" : "";
var K = I.map(function (Q) {
var R = d(C[Q]), S = 'data-vg-cat="' + Q + '"', T = G[Q] || 0;
return '<tr data-vg-linha="' + Q + '"><td>' + e(H[Q].nome) + (T ? ' <span class="muted">(' + T + (T === 1 ? " peça" : " peças") + ")</span>" : ' <span class="muted">(sem peça)</span>') + "</td>" +
'<td style="text-align:center"><input type="checkbox" ' + S + ' data-vg="visivel"' + (R.visivel !== false ? " checked" : "") + J + "></td>" +
'<td style="text-align:center"><input type="checkbox" ' + S + ' data-vg="meioTom"' + (R.meioTom ? " checked" : "") + J + "></td>" +
'<td><input type="color" ' + S + ' data-vg="cor" value="' + t(R.cor, "#808080") + '"' + (R.cor ? "" : ' data-vazio="1"') + J + ' title="Sem escolher, a categoria fica com a cor do modelo"></td>' +
'<td><input type="number" ' + S + ' data-vg="transp" min="0" max="100" step="5" style="width:56px" value="' + (R.transp || 0) + '"' + J + "> %</td>" +
'<td><button type="button" class="btn btn-sm" data-vg-redef="' + Q + '"' + J + ' title="Voltar ao material do modelo nesta categoria">Redefinir</button></td></tr>';
}).join("");
var L = '<p class="muted" style="margin:0 0 6px">Vale <b>só para esta vista</b> (' + e(E) + "). No 3D valem <b>visibilidade, cor, meio-tom e transparência</b>; pena, padrão de linha e preenchimento do corte são do desenho 2D. " +
"Aqui o V/G <b>vence</b> as cores por categoria; “Redefinir” volta ao material do modelo. A exportação (arquivo da RA, planta, corte) sai sem a sobreposição." +
(D ? " <b>Controlado pelo modelo de vista “" + e(D) + "”</b>: tire o modelo para mudar só aqui." : "") + "</p>" +
'<div style="max-height:48vh;overflow:auto"><table class="tbl" data-vg-tabela="categorias" data-vg3d="1" style="width:100%;font-size:12px"><thead><tr><th>Categoria do modelo</th><th>Visível</th><th>Meio-tom</th><th>Cor da superfície</th><th>Transparência</th><th></th></tr></thead><tbody>' +
(K || '<tr><td colspan="6" class="muted">Nenhuma categoria com peça nesta vista. Marque “Mostrar todas as categorias”.</td></tr>') + "</tbody></table></div>" +
'<div style="display:flex;gap:12px;align-items:center;margin:6px 0 4px"><label style="display:flex;gap:6px;align-items:center;font-size:12px"><input type="checkbox" data-vg-todas' + (A ? " checked" : "") + "> Mostrar todas as categorias (" + Object.keys(H).length + ')</label>' +
'<button type="button" class="btn btn-sm" data-vg-redef-tudo' + J + ">Redefinir tudo</button></div>" +
'<p class="muted" style="margin:4px 0 0;font-size:11px">Filtros por conjunto de seleção valem nas vistas 2D (planta, corte, elevação).</p>';
x.modal("Visibilidade/Sobreposição de gráficos — " + e(E), L, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { x.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var Q = D ? null : y._vg3dLer(o(), C);
x.fecharModal();
if (Q) { w.definirVG3d(v, Q); l("V/G da vista " + E + " aplicado."); }
} }
]);
var M = o();
[].forEach.call(M.querySelectorAll('input[type="color"][data-vazio]'), function (Q) { Q.addEventListener("input", function () { Q.removeAttribute("data-vazio"); }); Q.addEventListener("change", function () { Q.removeAttribute("data-vazio"); }); });
function N(Q) {
var R = M.querySelector('[data-vg-linha="' + Q + '"]'); if (!R) return;
[].forEach.call(R.querySelectorAll("[data-vg]"), function (S) {
var T = S.getAttribute("data-vg");
if (T === "visivel") S.checked = true; else if (T === "meioTom") S.checked = false;
else if (T === "transp") S.value = 0; else if (T === "cor") { S.value = "#808080"; S.setAttribute("data-vazio", "1"); }
});
}
[].forEach.call(M.querySelectorAll("[data-vg-redef]"), function (Q) { Q.onclick = function () { N(Q.getAttribute("data-vg-redef")); }; });
var O = M.querySelector("[data-vg-redef-tudo]"); if (O) O.onclick = function () { [].forEach.call(M.querySelectorAll("[data-vg-redef]"), function (Q) { N(Q.getAttribute("data-vg-redef")); }); };
var P = M.querySelector("[data-vg-todas]");
if (P) P.onchange = function () { y._vgTodas3d = this.checked; x.fecharModal(); y._vg3dDialogo(v); };
return true;
},
_vg3dLer: function (v, w) {
var x = JSON.parse(JSON.stringify(d(w))), y = {};
[].forEach.call(v.querySelectorAll("[data-vg-cat]"), function (z) {
var A = z.getAttribute("data-vg-cat"), B = z.getAttribute("data-vg"), C = y[A] || (y[A] = {});
C[B] = z.type === "checkbox" ? z.checked : (z.type === "color" ? (z.hasAttribute("data-vazio") ? "" : z.value) : z.value);
});
Object.keys(y).forEach(function (z) {
var A = y[z], B = {};
if (A.visivel === false) B.visivel = false;
if (A.meioTom === true) B.meioTom = true;
if (A.cor) B.cor = A.cor;
if (+A.transp > 0) B.transp = Math.min(100, Math.round(+A.transp));
var C = a.BimVG3D, D = C ? C.normOv(B) : null;
if (D) x[z] = D; else delete x[z];
});
return x;
},
_ligar3d: function () {
var v = this;
if (this._ev3d || typeof window === "undefined" || !window.addEventListener) return;
this._ev3d = function () { try { if (n()) f().reaplicar3d(); } catch (w) { } };
window.addEventListener("bim:modelos", this._ev3d);
},
_vgDialogo: function (v) {
var w = f(), x = a.UI, y = this, z = w.dados(), A = !!this._vgTodas;
var B = r(), C = s(), D = v.trav || {};
var E = v.objProj || d(w.estado().estilosObj);
var F = w.categoriasVG(A);
function G(V) { return D[V] ? " disabled" : ""; }
var H = F.map(function (V) {
var W = d(d(v.vg)[V.id]), X = w.estiloCategoria(V.id, { vg: {}, objProj: E }, z.estilos, null), Y = 'data-vg-cat="' + V.id + '"', Z = G("vg");
var _ = W.cor || X.cor, $ = W.pcCor || "", aa = W.psCor || "";
return '<tr data-vg-linha="' + V.id + '"><td>' + e(V.nome) + (V.presente ? "" : ' <span class="muted">(sem peça)</span>') + "</td>" +
'<td style="text-align:center"><input type="checkbox" ' + Y + ' data-vg="visivel"' + (W.visivel !== false ? " checked" : "") + Z + "></td>" +
'<td style="text-align:center"><input type="checkbox" ' + Y + ' data-vg="meioTom" data-base="' + (X.meioTom ? 1 : 0) + '"' + ((W.meioTom != null ? W.meioTom : X.meioTom) ? " checked" : "") + Z + "></td>" +
'<td><select ' + Y + ' data-vg="penaProj"' + Z + ">" + q(W.penaProj || "") + '</select> <span class="muted">(' + X.proj + ")</span></td>" +
'<td><select ' + Y + ' data-vg="penaCorte"' + Z + ">" + q(W.penaCorte || "") + '</select> <span class="muted">(' + X.corte + ")</span></td>" +
'<td><input type="color" ' + Y + ' data-vg="cor" value="' + t(_, "#000000") + '"' + (W.cor ? "" : ' data-vazio="1"') + Z + "></td>" +
'<td><select ' + Y + ' data-vg="padrao"' + Z + ">" + p(B, W.padrao || "", "Padrão") + "</select></td>" +
'<td><select ' + Y + ' data-vg="pcPad"' + Z + ">" + p(C, W.pcPad || "", "Padrão") + '</select> <input type="color" ' + Y + ' data-vg="pcCor" value="' + t($, "#000000") + '"' + ($ ? "" : ' data-vazio="1"') + Z + "></td>" +
'<td><select ' + Y + ' data-vg="psPad"' + Z + ">" + p(C, W.psPad || "", "Padrão") + '</select> <input type="color" ' + Y + ' data-vg="psCor" value="' + t(aa, "#000000") + '"' + (aa ? "" : ' data-vazio="1"') + Z + "></td>" +
'<td><input type="number" ' + Y + ' data-vg="transp" min="0" max="100" step="5" style="width:56px" value="' + (W.transp || 0) + '"' + Z + "> %</td>" +
'<td><button type="button" class="btn btn-sm" data-vg-redef="' + V.id + '"' + Z + ' title="Voltar ao estilo de objeto desta categoria">Redefinir</button></td></tr>';
}).join("");
var I = []; try { I = w._conjuntos ? b(w._conjuntos()) : []; } catch (V) { I = []; }
var J = G("filtros");
var K = I.length ? I.map(function (V) {
var W = d(d(v.filtros)[V.id]);
return '<tr><td>' + e(V.nome) + '</td><td style="text-align:center"><input type="checkbox" data-vg-filtro="' + e(V.id) + '" data-vg="usar"' + (d(v.filtros)[V.id] ? " checked" : "") + J + '></td>' +
'<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + e(V.id) + '" data-vg="visivel"' + (W.visivel !== false ? " checked" : "") + J + '></td>' +
'<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + e(V.id) + '" data-vg="meioTom"' + (W.meioTom ? " checked" : "") + J + '></td>' +
'<td><input type="color" data-vg-filtro="' + e(V.id) + '" data-vg="cor" value="' + (W.cor || V.cor || "#2563eb") + '"' + J + "></td></tr>";
}).join("") : '<tr><td colspan="5" class="muted">Nenhum conjunto de seleção nesta obra (Vista › Conjuntos). Filtro de vista usa um conjunto como regra.</td></tr>';
var L = d(v.anot), M = G("anot");
var N = Object.keys(w.ANOT_CATS).map(function (V) {
return '<label style="display:flex;gap:8px;align-items:center;padding:5px 0"><input type="checkbox" data-vg-anot="' + V + '"' + (L[V] === false ? "" : " checked") + M + "> " + e(w.ANOT_CATS[V]) + "</label>";
}).join("");
var O = function (V) { return D[V] ? ' <b>Controlado por “' + e(D[V]) + '”</b>: tire o modelo/a dependência para mudar só aqui.' : ""; };
var P = '<p class="muted" style="margin:0 0 6px">' + (v.nota || "") + "</p>" +
'<div role="tablist" style="display:flex;gap:4px;margin-bottom:6px">' +
'<button type="button" class="btn btn-sm" data-vg-tab="cat" aria-pressed="true">Categorias do modelo</button>' +
'<button type="button" class="btn btn-sm" data-vg-tab="anot" aria-pressed="false">Anotação</button>' +
'<button type="button" class="btn btn-sm" data-vg-tab="filtros" aria-pressed="false">Filtros</button></div>' +
'<div data-vg-aba="cat">' + (v.pag ? '<label style="display:flex;gap:8px;align-items:center;padding:4px 0 8px;font-size:12.5px"><input type="checkbox" data-vg-pag' + (v.pag.valor ? " checked" : "") + G("vg") + '> <b>Paginação de piso</b> <span class="muted">(só aparece por padrão nos estilos Arquitetônica, Paginação de piso e Caderno executivo)</span></label>' : "") + '<p class="muted" style="margin:0 0 6px;font-size:11.5px">Pena: 1 a 16 (mm por escala; entre parênteses a do estilo de objeto). Cor, preenchimento do corte e da superfície só mudam quando você escolhe.' + O("vg") + "</p>" +
'<div style="max-height:44vh;overflow:auto"><table class="tbl" data-vg-tabela="categorias" style="width:100%;font-size:12px"><thead><tr><th>Categoria do modelo</th><th>Visível</th><th>Meio-tom</th><th>Pena projeção</th><th>Pena corte</th><th>Linha: cor</th><th>Linha: padrão</th><th>Preench. do corte</th><th>Preench. da superfície</th><th>Transp.</th><th></th></tr></thead><tbody>' + H + "</tbody></table></div>" +
'<div style="display:flex;gap:12px;align-items:center;margin:6px 0 4px"><label style="display:flex;gap:6px;align-items:center;font-size:12px"><input type="checkbox" data-vg-todas' + (A ? " checked" : "") + "> Mostrar todas as categorias (" + Object.keys(d(z.estilos.categorias)).length + ')</label>' +
'<button type="button" class="btn btn-sm" data-vg-redef-tudo' + G("vg") + ">Redefinir tudo</button></div></div>" +
'<div data-vg-aba="anot" hidden><p class="muted" style="margin:0 0 6px;font-size:11.5px">Mostrar ou esconder cada tipo de anotação só nesta vista.' + O("anot") + "</p>" + N + "</div>" +
'<div data-vg-aba="filtros" hidden><p class="muted" style="margin:0 0 6px;font-size:11.5px">Um filtro usa um conjunto de seleção como regra.' + O("filtros") + '</p><table class="tbl" data-vg-tabela="filtros" style="width:100%;font-size:12px"><thead><tr><th>Conjunto</th><th>Usar</th><th>Visível</th><th>Meio-tom</th><th>Cor</th></tr></thead><tbody>' + K + "</tbody></table></div>";
var Q = v.voltar;
x.modal(v.titulo, P, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { x.fecharModal(); if (Q) Q(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { var V = y._vgLer(o(), v, z, E); x.fecharModal(); v.onAplicar(V); if (Q) Q(); } }
]);
var R = o();
[].forEach.call(R.querySelectorAll("[data-vg-tab]"), function (V) {
V.onclick = function () {
var W = V.getAttribute("data-vg-tab");
[].forEach.call(R.querySelectorAll("[data-vg-tab]"), function (X) { X.setAttribute("aria-pressed", X === V ? "true" : "false"); });
[].forEach.call(R.querySelectorAll("[data-vg-aba]"), function (X) { X.hidden = X.getAttribute("data-vg-aba") !== W; });
};
});
[].forEach.call(R.querySelectorAll('input[type="color"][data-vazio]'), function (V) { V.addEventListener("input", function () { V.removeAttribute("data-vazio"); }); V.addEventListener("change", function () { V.removeAttribute("data-vazio"); }); });
function S(V) {
var W = R.querySelector('[data-vg-linha="' + V + '"]'); if (!W) return;
var X = w.estiloCategoria(V, { vg: {}, objProj: E }, z.estilos, null);
[].forEach.call(W.querySelectorAll("[data-vg]"), function (Y) {
var Z = Y.getAttribute("data-vg");
if (Z === "visivel") Y.checked = true;
else if (Z === "meioTom") Y.checked = !!X.meioTom;
else if (Z === "transp") Y.value = 0;
else if (Y.type === "color") { Y.value = Z === "cor" ? t(X.cor, "#000000") : "#000000"; Y.setAttribute("data-vazio", "1"); }
else Y.value = "";
});
}
[].forEach.call(R.querySelectorAll("[data-vg-redef]"), function (V) { V.onclick = function () { S(V.getAttribute("data-vg-redef")); }; });
var T = R.querySelector("[data-vg-redef-tudo]"); if (T) T.onclick = function () { [].forEach.call(R.querySelectorAll("[data-vg-redef]"), function (V) { S(V.getAttribute("data-vg-redef")); }); };
var U = R.querySelector("[data-vg-todas]");
if (U) U.onchange = function () { y._vgTodas = this.checked; x.fecharModal(); y._vgDialogo(v); };
return true;
},
_vgLer: function (v, w, x, y) {
var z = f(), A = JSON.parse(JSON.stringify(d(w.vg))), B = {};
[].forEach.call(v.querySelectorAll("[data-vg-cat]"), function (G) {
var H = G.getAttribute("data-vg-cat"), I = G.getAttribute("data-vg"), J = B[H] || (B[H] = {});
J[I] = G.type === "checkbox" ? G.checked : (G.type === "color" ? (G.hasAttribute("data-vazio") ? "" : G.value) : G.value);
if (I === "meioTom") J._base = G.getAttribute("data-base") === "1";
});
Object.keys(B).forEach(function (G) {
var H = B[G], I = {};
var J = a.BimEstiloVista, K = J && J.visivelLido ? J.visivelLido(d(w.vg)[G], H.visivel) : H.visivel === false ? false : undefined; if (K !== undefined) I.visivel = K;
if (H.meioTom !== undefined && !!H.meioTom !== !!H._base) I.meioTom = !!H.meioTom;
if (H.penaProj) I.penaProj = +H.penaProj; if (H.penaCorte) I.penaCorte = +H.penaCorte;
if (H.cor) I.cor = H.cor; if (H.padrao) I.padrao = H.padrao;
if (H.pcPad) I.pcPad = H.pcPad; if (H.pcCor) I.pcCor = H.pcCor; if (H.psPad) I.psPad = H.psPad; if (H.psCor) I.psCor = H.psCor;
if (+H.transp > 0) I.transp = Math.min(100, Math.round(+H.transp));
var L = z.normOv(I); if (L) A[G] = L; else delete A[G];
});
var C = v.querySelector("[data-vg-pag]");
if (C && !C.disabled && a.BimEstiloVista) A[a.BimEstiloVista.CHAVE_PAG] = { visivel: !!C.checked };
var D = JSON.parse(JSON.stringify(d(w.filtros))), E = {};
[].forEach.call(v.querySelectorAll("[data-vg-filtro]"), function (G) {
var H = G.getAttribute("data-vg-filtro"), I = G.getAttribute("data-vg"), J = E[H] || (E[H] = {});
J[I] = G.type === "checkbox" ? G.checked : G.value;
});
Object.keys(E).forEach(function (G) {
if (!E[G].usar) { delete D[G]; return; }
D[G] = z.normOv({ visivel: E[G].visivel !== false, meioTom: !!E[G].meioTom, cor: E[G].cor }) || { visivel: true };
});
var F = {};
[].forEach.call(v.querySelectorAll("[data-vg-anot]"), function (G) { if (!G.checked) F[G.getAttribute("data-vg-anot")] = false; });
return { vg: A, filtros: D, anot: F };
},
abrirModelos: function (v) {
var w = this, x = f(), y = g(), z = a.UI, A = h(); if (!x || !y || !z || !z.modal) return false;
var B = x.estado(), C = v && A ? A.def(v) : null, D = C ? x.vistaObj(v, C) : null;
var E = x.modelos(B, null);
if (!this._mvSel || !x.modelo(B, this._mvSel)) this._mvSel = E.length ? E[0].id : null;
var F = x.modelo(B, this._mvSel);
var G = E.map(function (Q) {
var R = [Q.valores.escala ? "1:" + Q.valores.escala : "", Q.valores.nivelDetalhe ? x.NIVEIS_DETALHE[Q.valores.nivelDetalhe] : ""].filter(Boolean).join(" · ");
var S = y.usoDoModelo(B, Q.id).length;
return '<tr data-mv-linha="' + e(Q.id) + '"' + (Q.id === w._mvSel ? ' style="background:var(--rv-ativo,#dbe9f7)"' : "") + '><td><a href="#" data-mv-ir="' + e(Q.id) + '"><b>' + e(Q.nome) + "</b></a>" + (Q.ra ? ' <span class="muted">(RA, só leitura)</span>' : "") +
'<br><span class="muted" style="font-size:11px">' + e(x.TIPOS[Q.tipoVista]) + (R ? " · " + e(R) : "") + (S ? " · em uso por " + S : "") + "</span></td></tr>";
}).join("");
var H = F ? this._mvPainel(F, B, D) : '<p class="muted">Escolha um modelo.</p>';
var I = '<div data-modal-largo style="display:grid;grid-template-columns:minmax(220px,300px) 1fr;gap:14px;align-items:start">' +
'<div><div style="max-height:56vh;overflow:auto"><table class="tbl" data-mv-lista style="width:100%;font-size:12px"><tbody>' + G + "</tbody></table></div>" +
'<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn btn-sm" data-mv-novo>Novo…</button>' +
'<button type="button" class="btn btn-sm" data-mv-dup>' + (F && F.ra ? "Duplicar para editar" : "Duplicar") + "</button>" +
'<button type="button" class="btn btn-sm" data-mv-ren' + (F && !F.ra ? "" : " disabled") + ">Renomear…</button>" +
'<button type="button" class="btn btn-sm" data-mv-exc' + (F && !F.ra ? "" : " disabled") + ">Excluir…</button></div></div>" +
'<div data-mv-painel>' + H + "</div></div>";
var J = [{ texto: "Fechar", classe: "ghost", onClick: function () { z.fecharModal(); } }];
if (D) J.push({ texto: "Criar modelo desta vista…", onClick: function () {
w._pedirTexto("Criar modelo de vista", "Nome do modelo de vista", C.nome + " (modelo)", function (Q) {
var R = String(Q || "").trim(); if (!R) return "Informe o nome.";
var S = "mv-" + Date.now().toString(36), T = false, U = "";
x.mutar("Criar modelo de vista", [{ a: "modelos", k: S }], function () {
if (!y.nomeModeloLivre(B, R)) { U = "Já existe um modelo de vista chamado “" + R + "”."; return false; }
var V = x.modeloDaVista(x.efetivo(D, B), R, S); B.modelos[S] = V; T = true; return true;
});
if (!T) return U;
w._mvSel = S; m("Modelo de vista “" + R + "” criado a partir desta vista.", "ok"); return "";
}, function () { w.abrirModelos(v); });
} });
z.modal("Modelos de vista", I, J);
var K = o();
[].forEach.call(K.querySelectorAll("[data-mv-ir]"), function (Q) { Q.onclick = function (R) { R.preventDefault(); w._mvSel = Q.getAttribute("data-mv-ir"); z.fecharModal(); w.abrirModelos(v); }; });
var L = function (Q) { return K.querySelector(Q); };
L("[data-mv-novo]").onclick = function () {
w._mvNovoDlg(v);
};
L("[data-mv-dup]").onclick = function () {
if (!F) return; var Q = "mv-" + Date.now().toString(36), R = null;
x.mutar("Duplicar modelo de vista", [{ a: "modelos", k: Q }], function () { R = y.duplicarModelo(B, F.id, Q, ""); return R.ok; });
if (!R || !R.ok) { m(R && R.erro || "Não foi possível duplicar.", "aviso"); return; }
w._mvSel = Q; z.fecharModal(); w.abrirModelos(v);
m("Modelo duplicado: “" + R.modelo.nome + "”. Agora dá para editar.", "ok");
};
L("[data-mv-ren]").onclick = function () {
if (!F || F.ra) return;
w._pedirTexto("Renomear modelo de vista", "Novo nome", F.nome, function (Q) {
var R = null; x.mutar("Renomear modelo de vista", [{ a: "modelos", k: F.id }], function () { R = y.renomearModelo(B, F.id, Q); return R.ok; });
if (!R.ok) return R.erro; return "";
}, function () { w.abrirModelos(v); });
};
L("[data-mv-exc]").onclick = function () { if (F && !F.ra) w._mvExcluirDlg(F.id, v); };
var M = L("[data-mv-salvar]"); if (M) M.onclick = function () { w._mvSalvar(F, v); };
var N = L("[data-mv-vg]"); if (N) N.onclick = function () { w._mvVG(F, v, "vg"); };
var O = L("[data-mv-anot]"); if (O) O.onclick = function () { w._mvVG(F, v, "anot"); };
var P = L("[data-mv-aplicar]"); if (P) P.onclick = function () { w._mvAplicarDlg(F, v); };
[].forEach.call(K.querySelectorAll("[data-mv-ligar],[data-mv-uma]"), function (Q) {
Q.onclick = function () {
if (!D || !F) return;
var R = Q.hasAttribute("data-mv-ligar");
x.mutar("Modelo de vista", [{ a: "vistas", k: v }], function () { return y.aplicarModelo(B, F.id, [v], R ? "ligar" : "uma vez").ok; });
z.fecharModal(); x._redesenhar(v, true); x._repintarProps();
l(R ? "Modelo “" + F.nome + "” ligado a " + C.nome + "." : "Propriedades de “" + F.nome + "” aplicadas a " + C.nome + " (sem ligar).");
};
});
return true;
},
_mvPainel: function (v, w, x) {
var y = f(), z = !v.ra, A = z ? "" : " disabled", B = v.campos, C = v.valores, D = v.tipoVista;
function E(P, Q, R) {
var S = y.CAMPOS[P].so; if (S && !S[D]) return "";
return '<tr><td style="white-space:nowrap"><label><input type="checkbox" data-mv-campo="' + P + '"' + (B[P] ? " checked" : "") + A + "> " + e(Q) + '</label></td><td data-mv-val="' + P + '">' + R + "</td></tr>";
}
var F = C.faixa || y.FAIXA_PADRAO[D] || {};
var G = {}; Object.keys(y.DISCIPLINAS).forEach(function (P) { G[P] = y.DISCIPLINAS[P]; });
var H = a.BimFases, I = null; try { I = a.BIM && a.BIM.editarEstado ? a.BIM.editarEstado().estado : null; } catch (P) { I = null; }
var J = {}; if (H && I) H.lista(I).forEach(function (P) { J[P] = P; });
var K = {}; if (H) H.FILTROS.forEach(function (P) { K[P.id] = P.nome; });
var L = {}; y.ESCALAS.forEach(function (P) { L[P] = "1:" + P; }); if (C.escala && !L[C.escala]) L[C.escala] = "1:" + C.escala;
var M = Object.keys(d(C.vg)).length, N = Object.keys(d(C.anot)).length;
var O = '<h4 style="margin:0 0 4px">' + e(v.nome) + (v.ra ? ' <span class="muted">(RA — duplique para editar)</span>' : "") + '</h4>' +
'<p class="muted" style="margin:0 0 8px;font-size:11.5px">Marque o que o modelo <b>trava</b> na vista: o parâmetro marcado fica cinza nas Propriedades da vista que usa o modelo.</p>' +
'<table class="tbl" style="width:100%;font-size:12px"><tbody>' +
E("escala", "Escala", '<select data-mv-in="escala"' + A + ">" + p(L, C.escala || 50) + "</select>") +
E("nivelDetalhe", "Nível de detalhe", '<select data-mv-in="nivelDetalhe"' + A + ">" + p(y.NIVEIS_DETALHE, C.nivelDetalhe || "medio") + "</select>") +
E("disciplina", "Disciplina", '<select data-mv-in="disciplina"' + A + ">" + p(G, C.disciplina || "arquitetura") + "</select>") +
E("estiloVisual", "Estilo visual", '<select data-mv-in="estiloVisual"' + A + ">" + p(y.ESTILOS_VISUAIS, C.estiloVisual || "linhasOcultas") + "</select>") +
E("faixa", "Faixa da vista (m)", ["sup", "corte", "inf", "prof"].map(function (P) { return '<label style="font-size:11px">' + P + ' <input type="number" step="0.05" style="width:62px" data-mv-faixa="' + P + '" value="' + (F[P] != null ? F[P] : 0) + '"' + A + "></label>"; }).join(" ")) +
E("vg", "V/G (categorias)", '<button type="button" class="btn btn-sm" data-mv-vg' + (v.ra ? "" : "") + ">" + (v.ra ? "Ver…" : "Editar…") + '</button> <span class="muted">' + (M ? M + " categoria(s) com sobreposição" : "sem sobreposição") + "</span>") +
E("anot", "Anotação (V/G)", '<button type="button" class="btn btn-sm" data-mv-anot>' + (v.ra ? "Ver…" : "Editar…") + '</button> <span class="muted">' + (Object.keys(d(C.anot)).length ? "com categorias desligadas" : "tudo visível") + "</span>") +
E("fase", "Fase", '<select data-mv-in="fase"' + A + ">" + p(J, C.fase || "", "<Do aparelho>") + "</select>") +
E("filtroFase", "Filtro de fase", '<select data-mv-in="filtroFase"' + A + ">" + p(K, C.filtroFase || "", "<Do aparelho>") + "</select>") +
"</tbody></table>" +
'<div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">' +
(z ? '<button type="button" class="btn btn-sm primary" data-mv-salvar>Salvar alterações</button>' : "") +
'<button type="button" class="btn btn-sm" data-mv-aplicar>Aplicar a vistas…</button>' +
(x && y.modelos(w, x.tipo).some(function (P) { return P.id === v.id; }) ? '<button type="button" class="btn btn-sm" data-mv-ligar>Ligar à vista aberta</button><button type="button" class="btn btn-sm" data-mv-uma>Aplicar uma vez</button>' : "") + "</div>";
return O;
},
_mvSalvar: function (v, w) {
var x = f(), y = g(), z = a.UI, A = x.estado(), B = o(), C = {}, D = {};
if (!v || v.ra) return;
[].forEach.call(B.querySelectorAll("[data-mv-campo]"), function (H) { C[H.getAttribute("data-mv-campo")] = !!H.checked; });
[].forEach.call(B.querySelectorAll("[data-mv-in]"), function (H) { var I = H.getAttribute("data-mv-in"); D[I] = I === "escala" ? +H.value : H.value; });
var E = {}; [].forEach.call(B.querySelectorAll("[data-mv-faixa]"), function (H) { E[H.getAttribute("data-mv-faixa")] = parseFloat(String(H.value).replace(",", ".")); });
if (Object.keys(E).length) {
var F = x.validarFaixa(E, v.tipoVista);
if (!F.ok) { m(F.erro, "aviso"); return; }
D.faixa = F.faixa;
}
var G = null;
x.mutar("Editar modelo de vista", [{ a: "modelos", k: v.id }], function () { G = y.editarModelo(A, v.id, { campos: C, valores: D }); return G.ok; });
if (!G || !G.ok) { m(G && G.erro || "Não foi possível salvar.", "aviso"); return; }
x._redesenharAbertas(true); x._repintarProps();
z.fecharModal(); this.abrirModelos(w);
m("Modelo “" + v.nome + "” salvo: as vistas que o usam já seguem os novos valores.", "ok");
},
_mvVG: function (v, w, x) {
var y = this, z = f(), A = g(), B = z.estado();
if (!v) return;
var C = !v.ra;
this._vgDialogo({
titulo: "V/G do modelo de vista — " + v.nome, nota: "Vale para todas as vistas que usam o modelo <b>“" + e(v.nome) + "”</b> e travam o parâmetro.",
vg: v.valores.vg, filtros: v.valores.filtros, anot: v.valores.anot, objProj: d(B.estilosObj),
trav: C ? {} : { vg: "modelo da RA (só leitura)", anot: "modelo da RA (só leitura)", filtros: "modelo da RA (só leitura)" },
voltar: function () { y.abrirModelos(w); },
onAplicar: function (D) {
if (!C) return;
z.mutar("V/G do modelo de vista", [{ a: "modelos", k: v.id }], function () {
var E = A.editarModelo(B, v.id, { campos: { vg: true, filtros: true, anot: true }, valores: { vg: D.vg, filtros: D.filtros, anot: D.anot } });
return E.ok;
});
z._redesenharAbertas(true); z._repintarProps();
l("V/G do modelo “" + v.nome + "” salvo.");
}
});
},
_mvNovoDlg: function (v) {
var w = this, x = f(), y = g(), z = a.UI, A = x.estado();
var B = '<label style="display:block;margin-bottom:4px">Nome</label><input type="text" data-vv="mv-nome" style="width:100%" value="Modelo de vista">' +
'<label style="display:block;margin:8px 0 4px">Tipo de vista</label><select data-vv="mv-tipo" style="width:100%">' + p(x.TIPOS, "planta") + "</select>" +
'<div class="muted" id="vv-erro" style="margin-top:6px;font-size:11.5px;color:var(--vermelho,#c0392b)"></div>';
z.modal("Novo modelo de vista", B, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { z.fecharModal(); w.abrirModelos(v); } },
{ texto: "Criar", classe: "primary", onClick: function () {
var C = o(), D = C.querySelector('[data-vv="mv-nome"]').value, E = C.querySelector('[data-vv="mv-tipo"]').value, F = "mv-" + Date.now().toString(36), G = null;
x.mutar("Novo modelo de vista", [{ a: "modelos", k: F }], function () { G = y.criarModelo(A, D, E, F); return G.ok; });
if (!G.ok) { var H = C.querySelector("#vv-erro"); if (H) H.textContent = G.erro; return; }
w._mvSel = F; z.fecharModal(); w.abrirModelos(v);
} }
]);
},
_mvExcluirDlg: function (v, w) {
var x = this, y = f(), z = g(), A = a.UI, B = y.estado(), C = y.modelo(B, v);
var D = z.usoDoModelo(B, v);
function E(G) {
var H = null;
y.mutar("Excluir modelo de vista", [{ a: "modelos", k: v }].concat(D.map(function (I) { return { a: "vistas", k: I }; })), function () { H = z.excluirModelo(B, v, G); return H.ok; });
if (!H.ok) { m(H.erro, "aviso"); return; }
A.fecharModal(); x._mvSel = null; y._redesenharAbertas(true); y._repintarProps(); x.abrirModelos(w);
m("Modelo “" + C.nome + "” excluído" + (D.length ? "; " + D.length + (D.length === 1 ? " vista passou" : " vistas passaram") + (G ? " ao substituto." : " a guardar os parâmetros dele.") : "."), "ok");
}
if (!D.length) {
A.modal("Excluir o modelo “" + e(C.nome) + "”?", "<p>Nenhuma vista usa este modelo. Ctrl+Z devolve.</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { A.fecharModal(); x.abrirModelos(w); } },
{ texto: "Excluir modelo", classe: "danger", onClick: function () { E(undefined); } }]);
return;
}
var F = y.modelos(B, B.vistas[D[0]].tipo).filter(function (G) { return G.id !== v && D.every(function (H) { return y.modelos(B, B.vistas[H].tipo).some(function (I) { return I.id === G.id; }); }); });
A.modal("O modelo “" + e(C.nome) + "” está em uso", "<p>" + D.length + (D.length === 1 ? " vista usa" : " vistas usam") + " este modelo. Escolha o <b>substituto</b>:</p>" +
'<select data-vv="mv-sub" style="width:100%"><option value="">&lt;Nenhum&gt; — cada vista guarda os parâmetros que o modelo dava</option>' + F.map(function (G) { return '<option value="' + e(G.id) + '">' + e(G.nome) + "</option>"; }).join("") + "</select>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { A.fecharModal(); x.abrirModelos(w); } },
{ texto: "Excluir modelo", classe: "danger", onClick: function () { var G = o().querySelector('[data-vv="mv-sub"]'); E(G ? G.value : ""); } }]);
},
_mvAplicarDlg: function (v, w) {
var x = this, y = f(), z = g(), A = a.UI, B = y.estado(); if (!v) return;
var C = y.itensVistas().filter(function (E) { return y.modelos(B, E.tipo).some(function (F) { return F.id === v.id; }); });
var D = '<p class="muted" style="margin:0 0 6px">Vistas que aceitam o modelo <b>' + e(v.nome) + '</b> (as dependentes seguem a mãe e ficam de fora):</p><div style="max-height:40vh;overflow:auto" data-vv="vistas">' +
(C.length ? C.map(function (E) { return '<label style="display:flex;gap:8px;padding:3px 0"><input type="checkbox" data-vv-vista="' + e(E.id) + '"' + (E.id === w ? " checked" : "") + "> " + e(E.nome) + "</label>"; }).join("") : '<p class="muted">Nenhuma vista deste tipo.</p>') + "</div>" +
'<label style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" data-vv="ligar" checked> Ligar (travar os parâmetros do modelo)</label>';
A.modal("Aplicar “" + e(v.nome) + "” a vistas", D, [
{ texto: "Voltar", classe: "ghost", onClick: function () { A.fecharModal(); x.abrirModelos(w); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var E = o(), F = [], G = E.querySelector('[data-vv="ligar"]').checked;
[].forEach.call(E.querySelectorAll("[data-vv-vista]"), function (J) { if (J.checked) F.push(J.getAttribute("data-vv-vista")); });
if (!F.length) { m("Marque ao menos uma vista.", "aviso"); return; }
var H = h(); F.forEach(function (J) { try { y.vistaObj(J, H.def(J)); } catch (K) {} });
var I = null;
y.mutar("Aplicar modelo de vista", F.map(function (J) { return { a: "vistas", k: J }; }), function () { I = z.aplicarModelo(B, v.id, F, G ? "ligar" : "uma vez"); return I.ok; });
A.fecharModal(); y._redesenharAbertas(true); y._repintarProps();
if (I && I.ok) m("Modelo “" + v.nome + "” " + (G ? "ligado a " : "aplicado a ") + I.aplicadas.length + (I.aplicadas.length === 1 ? " vista" : " vistas") + (I.ignoradas.length ? "; " + I.ignoradas.length + " ficaram de fora (" + I.ignoradas[0].motivo + ")." : "."), "ok");
else m((I && I.erro) || "Nenhuma vista recebeu o modelo.", "aviso");
} }
]);
},
_pedirTexto: function (v, w, x, y, z) {
var A = a.UI; if (!A || !A.modal) return;
A.modal(v, '<label style="display:block;margin-bottom:4px">' + e(w) + '</label><input type="text" data-vv="txt" style="width:100%" value="' + e(x) + '"><div class="muted" id="vv-erro" style="margin-top:6px;font-size:11.5px;color:var(--vermelho,#c0392b)"></div>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { A.fecharModal(); } },
{ texto: "OK", classe: "primary", onClick: function () { C(); } }]);
var B = o().querySelector('[data-vv="txt"]');
function C() { var D = y(B.value); if (D) { var E = o().querySelector("#vv-erro"); if (E) E.textContent = D; } else { A.fecharModal(); if (z) z(); } }
if (B) { B.onkeydown = function (D) { if (D.key === "Enter") { D.preventDefault(); C(); } }; setTimeout(function () { try { B.focus(); B.select(); } catch (D) {} }, 0); }
},
abrirEstilos: function () {
var v = this, w = f(), x = g(), y = a.UI; if (!w || !x || !y || !y.modal) return false;
var z = w.dados(), A = d(z.estilos.categorias), B = w.estado(), C = B.estilosObj || {}, D = r(), E = s();
var F = function (S) { var T = a.Desenho2D && a.Desenho2D.P6; return T ? String(T.penaMm(z.penas, S, 50)).replace(".", ",") : ""; };
var G = Object.keys(A).sort(function (S, T) { return c(A[S].nome).localeCompare(c(A[T].nome), "pt-BR"); });
function H(S, T, U, V, W) {
var X = x.estiloObjetoEfetivo(z.estilos, C, U, V), Y = 'data-eo="' + e(S) + '"', Z = X.mexido;
return '<tr data-eo-linha="' + e(S) + '"' + (V ? ' data-eo-sub="' + e(U) + '"' : "") + (Z ? ' class="rv-eo-mexido"' : "") + ">" +
'<td style="padding-left:' + (W ? 22 : 4) + 'px">' + (!V && Object.keys(d(A[U].subcategorias)).length ? '<a href="#" data-eo-abrir="' + e(U) + '" title="Subcategorias">▸</a> ' : "") + e(T) + (Z ? ' <span class="muted" title="Mexido neste projeto">●</span>' : "") + "</td>" +
'<td><select ' + Y + ' data-eo-k="penaProj">' + q(C[S] && C[S].penaProj || "") + '</select> <span class="muted">(' + X.penaProj + " · " + F(X.penaProj) + " mm)</span></td>" +
'<td><select ' + Y + ' data-eo-k="penaCorte">' + q(C[S] && C[S].penaCorte || "") + '</select> <span class="muted">(' + X.penaCorte + " · " + F(X.penaCorte) + " mm)</span></td>" +
'<td><input type="color" ' + Y + ' data-eo-k="cor" value="' + t(X.cor, "#000000") + '"' + (C[S] && C[S].cor ? "" : ' data-vazio="1"') + "></td>" +
'<td><select ' + Y + ' data-eo-k="padraoLinha">' + p(D, C[S] && C[S].padraoLinha || "", "Padrão RA") + "</select></td>" +
'<td>' + (V ? "" : '<select ' + Y + ' data-eo-k="preenchimento">' + p(E, C[S] && C[S].preenchimento || "", "Padrão RA") + "</select>") + "</td>" +
'<td><button type="button" class="btn btn-sm" data-eo-redef="' + e(S) + '" title="Voltar ao Padrão RA">Redefinir para RA</button></td></tr>';
}
var I = G.map(function (S) { return H(S, A[S].nome, S, null, false); }).join("");
var J = (z.penas.escalas || []).map(function (S) { return "<tr><td>1:" + S + "</td>" + b(z.penas.tabela[String(S)]).map(function (T) { return "<td>" + String(T).replace(".", ",") + "</td>"; }).join("") + "</tr>"; }).join("");
var K = ""; for (var L = 1; L <= 16; L++) K += "<th>" + L + "</th>";
var M = '<p class="muted" style="margin:0 0 6px">Estilos de objeto <b>deste projeto</b>: pena de projeção e de corte, cor, padrão de linha e preenchimento por categoria e subcategoria (▸). Valem em todas as vistas que <b>não sobrepõem</b> a categoria no V/G; entre parênteses, o que vale agora. ● marca o que foi mexido. “Redefinir para RA” volta ao Padrão RA (NBR 6492 e NBR 8403).</p>' +
(w.padraoGrafico && a.BimGrafico ? '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap"><label for="rv-eo-grafico"><b>Padrão gráfico</b></label><select id="rv-eo-grafico" data-eo-grafico>' +
'<option value="hierarquia"' + (w.padraoGrafico() === "hierarquia" ? " selected" : "") + '>Hierarquia de cinzas (o cortado em preto, o visto mais claro)</option><option value="preto"' + (w.padraoGrafico() === "preto" ? " selected" : "") + '>Tudo preto (como era antes)</option></select>' +
'<span class="muted">Vale neste computador, na tela e nas folhas.</span></div>' : "") +
'<div style="display:flex;gap:8px;margin-bottom:6px"><input type="search" data-eo-busca placeholder="Filtrar categoria…" style="flex:1"><button type="button" class="btn btn-sm" data-eo-redef-tudo>Redefinir tudo para RA</button></div>' +
'<div style="max-height:44vh;overflow:auto"><table class="tbl" data-eo-tabela style="width:100%;font-size:12px"><thead><tr><th>Categoria</th><th>Pena projeção</th><th>Pena corte</th><th>Cor</th><th>Padrão de linha</th><th>Preenchimento do corte</th><th></th></tr></thead><tbody>' + I + "</tbody></table></div>" +
'<details style="margin-top:8px"><summary>Penas (mm de papel)</summary><div style="overflow:auto"><table class="tbl" style="font-size:11px"><thead><tr><th>Escala</th>' + K + "</tr></thead><tbody>" + J + "</tbody></table></div></details>";
y.modal("Estilos de objeto", M, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { y.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { v._eoAplicar(o()); } }
]);
var N = o();
function O(S) {
[].forEach.call(S.querySelectorAll('input[type="color"][data-vazio]'), function (U) { U.addEventListener("input", function () { U.removeAttribute("data-vazio"); }); });
var T = S.querySelector("[data-eo-redef]");
if (T) T.onclick = function () {
[].forEach.call(S.querySelectorAll("[data-eo-k]"), function (U) {
if (U.type === "color") { var V = x.estiloObjetoEfetivo(z.estilos, {}, U.getAttribute("data-eo").split("/")[0], U.getAttribute("data-eo").split("/")[1]); U.value = t(V.cor, "#000000"); U.setAttribute("data-vazio", "1"); } else U.value = "";
});
S.setAttribute("data-eo-zerar", "1");
};
}
[].forEach.call(N.querySelectorAll("[data-eo-linha]"), O);
function P(S, T) {
var U = N.querySelector('[data-eo-linha="' + S + '"]'), V = N.querySelectorAll('[data-eo-sub="' + S + '"]');
if (V.length) { [].forEach.call(V, function (Z) { Z.parentNode.removeChild(Z); }); T.textContent = "▸"; return; }
var W = Object.keys(d(A[S].subcategorias)), X = document.createElement("tbody");
X.innerHTML = W.map(function (Z) { return H(S + "/" + Z, Z, S, Z, true); }).join("");
var Y = U.nextSibling; [].slice.call(X.children).forEach(function (Z) { U.parentNode.insertBefore(Z, Y); O(Z); });
T.textContent = "▾";
}
[].forEach.call(N.querySelectorAll("[data-eo-abrir]"), function (S) { S.onclick = function (T) { T.preventDefault(); P(S.getAttribute("data-eo-abrir"), S); }; });
var Q = N.querySelector("[data-eo-busca]");
if (Q) Q.oninput = function () { var S = Q.value.toLowerCase().trim(); [].forEach.call(N.querySelectorAll("[data-eo-linha]"), function (T) { T.style.display = !S || (T.textContent || "").toLowerCase().indexOf(S) >= 0 ? "" : "none"; }); };
var R = N.querySelector("[data-eo-redef-tudo]");
if (R) R.onclick = function () { [].forEach.call(N.querySelectorAll("[data-eo-redef]"), function (S) { S.onclick && S.onclick(); }); };
return true;
},
_eoAplicar: function (v) {
var w = f(), x = g(), y = a.UI, z = w.estado(), A = w.dados(), B = {}, C = {};
[].forEach.call(v.querySelectorAll("[data-eo-linha]"), function (H) { if (H.getAttribute("data-eo-zerar")) C[H.getAttribute("data-eo-linha")] = 1; });
[].forEach.call(v.querySelectorAll("[data-eo]"), function (H) {
var I = H.getAttribute("data-eo"), J = H.getAttribute("data-eo-k"); if (!J) return;
var K = B[I] || (B[I] = {});
if (H.type === "color") { if (!H.hasAttribute("data-vazio")) K[J] = H.value; }
else if (H.value) K[J] = J === "penaProj" || J === "penaCorte" ? +H.value : H.value;
});
var D = {}; Object.keys(z.estilosObj || {}).forEach(function (H) { D[H] = 1; }); Object.keys(B).forEach(function (H) { D[H] = 1; });
var E = Object.keys(D).map(function (H) { return { a: "estilosObj", k: H }; });
var F = v.querySelector("[data-eo-grafico]"), G = F ? F.value : "";
y.fecharModal();
if (G && w.padraoGrafico) w.padraoGrafico(G);
w.mutar("Estilos de objeto", E, function () {
Object.keys(B).forEach(function (H) {
z.estilosObj = z.estilosObj || {};
var I = w.normEstiloObj(B[H]);
if (I) z.estilosObj[H] = I; else delete z.estilosObj[H];
});
Object.keys(C).forEach(function (H) { if (!B[H] || !w.normEstiloObj(B[H])) delete (z.estilosObj || {})[H]; });
});
w._redesenharAbertas(true); w._repintarProps();
l("Estilos de objeto do projeto aplicados: valem nas vistas que não sobrepõem a categoria.");
},
montarBarra: function (v, w, x) {
var y = this, z = f();
if (!v || v.querySelector("[data-rv-vb2d]")) return;
var A = v.querySelector(".rv-vb-rot"); if (A) A.setAttribute("data-rv-vb-rot", "1");
v.setAttribute("data-ctx", "3d");
var B = w("span", "rv-vb-ctx2d"); B.setAttribute("data-rv-vb2d", "1");
function C(M, N, O, P, Q, R) {
var S = w("button", "rv-vb"); S.type = "button"; S.setAttribute("data-rv-vb", M); S.title = P; S.setAttribute("aria-label", P);
S.innerHTML = (N ? x(N, 14) : "") + (O ? "<span>" + e(O) + "</span>" : "");
if (R) S.setAttribute("aria-pressed", "false");
S.onclick = function (T) { T.stopPropagation(); Q(S); };
return S;
}
var D = w("span", "rv-vb-mini", "Escala"); D.style.cssText = "font-size:11px;margin-left:6px;color:var(--rv-tx-fraco)";
var E = w("select", "rv-vb-sel"); E.setAttribute("data-rv-vb", "escala-vista"); E.title = "Escala da vista (grava na vista)"; E.setAttribute("aria-label", "Escala da vista");
E.style.cssText = "height:20px;font-size:11px;max-width:74px";
E.onchange = function () { var M = y._vista2d(); if (M) { z.mudar(M, "escala", E.value); y.atualizar(); } };
B.appendChild(D); B.appendChild(E);
B.appendChild(C("recorte-ativo", "corte", "Recorte", "Recortar a vista (liga/desliga a região de recorte desta vista)", function (M) {
var N = y._vista2d(); if (!N) return; var O = z.efetivo(z.vistaObj(N, h().def(N)), z.estado()); z.mudar(N, "p6:rec:ativo", !(O.recorte && O.recorte.ativo)); y.atualizar();
}, true));
B.appendChild(C("recorte-visivel", "olho", "Mostrar recorte", "Mostrar a região de recorte da vista", function (M) {
var N = y._vista2d(); if (!N) return; var O = z.efetivo(z.vistaObj(N, h().def(N)), z.estado()); z.mudar(N, "p6:rec:visivel", !(O.recorte && O.recorte.visivel)); y.atualizar();
}, true));
B.appendChild(C("subjacente", "pavimentos", "Subjacente", "Subjacente: mostrar o pavimento de baixo em meio-tom, por trás desta planta", function () { y.alternarSubjacente(); }, true));
if (a.InfMapaPlantaUI) B.appendChild(a.InfMapaPlantaUI.botaoBarra(w, x));
var F = w("span", "rv-vb-mais"); F.setAttribute("data-rv-vb", "temp"); var G = w("button", "rv-vb rv-vb-mais-bt"); G.type = "button"; G.setAttribute("data-rv-vb", "temp-menu");
G.title = "Ocultar/isolar temporário: esconde elementos ou categorias só para trabalhar; Redefinir traz tudo de volta"; G.setAttribute("aria-haspopup", "menu"); G.setAttribute("aria-expanded", "false");
G.innerHTML = x("olho", 14) + "<span>Temporário ▾</span>";
var H = w("div", "rv-vb-mais-menu"); H.hidden = true; H.setAttribute("role", "menu");
var I = [
["ocultar-elem", "Ocultar elemento", function () { y._temp("ocultar", false); }],
["ocultar-cat", "Ocultar categoria", function () { y._temp("ocultar", true); }],
["isolar-elem", "Isolar elemento", function () { y._temp("isolar", false); }],
["isolar-cat", "Isolar categoria", function () { y._temp("isolar", true); }],
["revelar", "Revelar ocultos", function () { var M = i(); if (M) M.revelar(); y.atualizar(); }],
["reexibir", "Reexibir seleção (com os ocultos revelados)", function () { var M = i(); if (M && M.revelando()) M.reexibir(M.alvos()); else m("Ligue “Revelar ocultos” primeiro e selecione o que quer reexibir.", "aviso"); y.atualizar(); }],
["redefinir", "Redefinir temporário", function () { y._redefinirTemp(); }]
];
I.forEach(function (M) {
var N = w("button", null, M[1]); N.type = "button"; N.setAttribute("data-rv-vb", "tmi-" + M[0]); N.setAttribute("role", "menuitem");
N.onclick = function (O) { O.stopPropagation(); H.hidden = true; G.setAttribute("aria-expanded", "false"); y._ultimaAcao = M[0]; M[2](); };
H.appendChild(N);
});
G.onclick = function (M) {
M.stopPropagation(); H.hidden = !H.hidden; G.setAttribute("aria-expanded", H.hidden ? "false" : "true");
if (!H.hidden) { var N = G.getBoundingClientRect(); H.style.position = "fixed"; H.style.left = Math.max(4, N.left) + "px"; H.style.top = "auto"; H.style.bottom = Math.max(4, (a.innerHeight || 800) - N.top + 4) + "px"; H.style.zIndex = "10060"; }
};
document.addEventListener("pointerdown", function (M) { if (!H.hidden && !F.contains(M.target)) { H.hidden = true; G.setAttribute("aria-expanded", "false"); } }, true);
F.appendChild(G); F.appendChild(H); B.appendChild(F);
var J = C("temp-redefinir", "ciclo", "Redefinir temporário", "Redefinir temporário: tudo o que foi ocultado ou isolado volta a aparecer", function () { y._redefinirTemp(); });
J.hidden = true; B.appendChild(J);
var K = C("revelar-ocultos", "olho", "Revelar ocultos", "Revelar ocultos: o que está oculto aparece em magenta para ser reexibido", function () { var M = i(); if (M) M.revelar(); y.atualizar(); }, true);
K.hidden = true; B.appendChild(K);
var L = w("span", "rv-vb-temp-aviso", "Modo temporário ativo"); L.setAttribute("data-rv-vb", "temp-aviso"); L.hidden = true; B.appendChild(L);
v.insertBefore(B, A ? A.nextSibling : v.firstChild);
if (!this._tempTick) this._tempTick = setInterval(function () { if (y._ctx === "2d") y._pintarTemp(); }, 700);
setTimeout(function () { y.atualizar(); }, 0);
},
_vista2d: function () {
var v = k(), w = h(), x = v && v._bimVxEst ? v._bimVxEst() : null;
return x && w && w.ehVista2d && w.ehVista2d(x.ativa) ? x.ativa : null;
},
contexto: function () {
var v = k(), w = v && v._bimVxEst ? v._bimVxEst() : null; if (!w) return "3d";
var x = v._bimVxAchar ? v._bimVxAchar(w.ativa) : null;
if (x && (x.tipo === "folha" || x.tipo === "delim")) return "folha";
if (this._vista2d()) return "2d";
return "3d";
},
aoAtivarVista: function () { this.atualizar(); },
_opcoesEstilo: function (v, w, x) {
var y = !v.estilo && !v.modeloId;
return (x && !y ? "" : '<option value="" selected>' + (y ? "Sem estilo escolhido" : "(outro modelo de vista)") + "</option>") +
w.map(function (z) { return '<option value="' + e(z.id) + '"' + (z.id === x && !y ? " selected" : "") + ">" + e(z.rotulo) + "</option>"; }).join("");
},
_pintarEstilo: function () {
var v = typeof document !== "undefined" ? document.querySelector("[data-rv-estilo-caixa]") : null, w = v ? v.querySelector("[data-rv-estilo]") : null; if (!v || !w) return;
var x = f(), y = a.BimEstiloVista, z = this._vista2d(), A = h(), B = z && A ? A.def(z) : null, C = B && x ? x.vistaObj(z, B) : null, D = y && C ? y.opcoes(C) : [];
if (!D.length || B.p6 === "chamada") { v.hidden = true; return; }
var E = x.efetivo(C, x.estado()), F = y.estiloDe(E), G = E.travados || {};
w.innerHTML = this._opcoesEstilo(E, D, F);
w.disabled = !!C.depId; w.title = C.depId ? "Vista dependente: segue o estilo da vista-mãe" : "Estilo da vista: troca o modelo de vista, a disciplina, o V/G e o desenho desta vista na hora (Ctrl+Z desfaz)";
v.hidden = false;
},
mudarEstilo: function (v) {
var w = f(), x = this._vista2d(); if (!w || !x || !v) { this._pintarEstilo(); return false; }
var y = w.mudarEstilo(x, v); this._pintarEstilo(); return y;
},
atualizar: function () {
try { this._pintarEstilo(); } catch (P) {}
try { if (a.BimVisualUI) a.BimVisualUI.pintar(); } catch (P) {}
try { if (a.BimVistaCab) a.BimVistaCab.atualizar(); } catch (P) {}
try { if (a.BimRecorteArr) a.BimRecorteArr.sincronizar(); } catch (P) {}
var v = typeof document !== "undefined" ? document.querySelector(".rv-vistabar") : null; if (!v) return false;
var w = f(), x = this, y = this.contexto(); this._ctx = y;
v.setAttribute("data-ctx", y);
var z = v.querySelector("[data-rv-vb-rot]") || v.querySelector(".rv-vb-rot");
if (z) z.textContent = this.rotulo(y);
if (y === "2d") {
var A = this._vista2d(), B = h(), C = A && B ? B.def(A) : null, D = C ? w.vistaObj(A, C) : null;
if (D) {
var E = w.efetivo(D, w.estado()), F = E.travados || {}, G = v.querySelector('[data-rv-vb="escala-vista"]');
if (G) {
var H = w.ESCALAS.filter(function (P) { return P >= 20; }); if (H.indexOf(+E.escala) < 0) H.push(+E.escala); H.sort(function (P, Q) { return P - Q; });
G.innerHTML = H.map(function (P) { return '<option value="' + P + '"' + (P === +E.escala ? " selected" : "") + ">1:" + P + "</option>"; }).join("");
G.disabled = !!F.escala; G.title = F.escala ? "Escala controlada: " + F.escala : "Escala da vista (grava na vista)";
}
var I = E.recorte || {}, J = v.querySelector('[data-rv-vb="recorte-ativo"]'), K = v.querySelector('[data-rv-vb="recorte-visivel"]');
var L = C.p6 === "chamada";
if (J) { J.setAttribute("aria-pressed", I.ativo ? "true" : "false"); J.disabled = L || !!F.recorte; }
if (K) { K.setAttribute("aria-pressed", I.visivel ? "true" : "false"); K.disabled = L || !!F.recorte || !I.ativo; }
var M = v.querySelector('[data-rv-vb="subjacente"]');
if (M) {
var N = this._subjacenteAlvo(A, C, D), O = !!(E.subj && E.subj.nivelId != null);
M.hidden = !N.planta;
M.setAttribute("aria-pressed", O ? "true" : "false");
M.disabled = !!F.subj || (!O && !N.id);
M.title = F.subj ? "Subjacente controlado pelo modelo de vista “" + F.subj + "”" :
O ? "Subjacente ligado: " + this._nomeNivel(E.subj.nivelId) + " em meio-tom por trás desta planta. Clique para desligar (Propriedades › Subjacente troca o nível)." :
N.id ? "Subjacente: mostrar " + this._nomeNivel(N.id) + " em meio-tom, por trás desta planta" : "Subjacente: a obra só tem este nível";
M.setAttribute("aria-label", M.title);
}
}
if (a.InfMapaPlantaUI) { try { a.InfMapaPlantaUI.pintarBarras(); } catch (P) {} }
this._pintarTemp();
} else this._marcarTemp(false);
return true;
},
_subjacenteAlvo: function (v, w, x) {
var y = !!(x && { planta: 1, forro: 1, estrutural: 1 }[x.tipo] && w && w.p6 !== "chamada"), z = null;
if (y) {
var A = a.BimFavoritos, B = [];
try { B = (h().niveis() || []).map(function (D) { return { id: D.id, elevacao: D.elevacao != null ? +D.elevacao : +D.y }; }); } catch (D) { B = []; }
var C = x.nivelId != null ? x.nivelId : (w.nivel ? w.nivel.id : null);
z = A && C != null ? A.nivelSubjacente(B, C) : null;
}
return { planta: y, id: z };
},
_nomeNivel: function (v) { var w = null; try { (h().niveis() || []).some(function (x) { if (String(x.id) === String(v)) { w = x; return true; } return false; }); } catch (x) {} return w ? w.nome : "o nível " + v; },
alternarSubjacente: function () {
var v = f(), w = h(), x = this._vista2d(), y = x && w ? w.def(x) : null, z = y && v ? v.vistaObj(x, y) : null; if (!z) return null;
var A = v.efetivo(z, v.estado()), B = this._subjacenteAlvo(x, y, z);
if (!B.planta) return null;
if (A.subj && A.subj.nivelId != null) {
if (!v.mudar(x, "p6:subj", "")) { this.atualizar(); return null; }
try { a.BimShell.status("Subjacente desligado."); } catch (C) {}
this.atualizar(); this._repintarPropsVista(x); return "";
}
if (!B.id) { m("A obra só tem este nível: não há pavimento para mostrar por baixo.", "aviso"); return null; }
if (!v.mudar(x, "p6:subj", B.id)) { this.atualizar(); return null; }
try { a.BimShell.status("Subjacente: " + this._nomeNivel(B.id) + " em meio-tom por trás da planta. Para trocar o nível: Propriedades da vista › Subjacente."); } catch (C) {}
this.atualizar(); this._repintarPropsVista(x); return String(B.id);
},
_repintarPropsVista: function (v) { try { var w = f(); if (w && w._repintarProps) w._repintarProps(v); } catch (x) {} },
rotulo: function (v) {
var w = f(), x = k();
if (v === "folha") { var y = null; try { y = x._bimVxAchar(x._bimVxEst().ativa); } catch (G) { y = null; } return y && y.tipo === "delim" ? "Delimitar revestimento" : "Folha"; }
if (v === "2d") {
var z = this._vista2d(), A = h(), B = z && A ? A.def(z) : null, C = B && w ? w.vistaObj(z, B) : null;
if (C) { if (C.depId) return (w.TIPOS[C.tipo] || "Vista") + " · dependente"; return w.TIPOS[C.tipo] || "Vista 2D"; }
return B && B.tipo === "corte" ? "Corte" : "Planta de piso";
}
var D = false; try { var E = x._bimVxEst(), F = a.BIM; D = E.ativa === "3d" ? !!(F && F.ortogonalAtivo && F.ortogonalAtivo()) : !!(F && F.vistaOrtoAtivo && F.vistaOrtoAtivo(E.ativa)); } catch (G) { D = false; }
return D ? "Vista 3D · Ortogonal" : "Vista 3D · Perspectiva";
},
_temp: function (v, w) {
var x = i(); if (!x) { m("O seletor de instâncias não está carregado.", "aviso"); return false; }
var y = x.alvos(); if (!y.length) { m("Selecione um elemento na vista primeiro.", "aviso"); return false; }
if (!w) { if (v === "ocultar") x.ocultar(y); else x.isolar(y); }
else {
var z = x.itens(null), A = x._porUid ? x._porUid(z) : {}, B = null;
y.forEach(function (C) { if (!B && A[C]) B = A[C].cat; });
if (!B) { m("Não achei a categoria do elemento selecionado.", "aviso"); return false; }
if (v === "ocultar") x.ocultarCategoria(B);
else x.isolar(z.filter(function (C) { return C.cat === B; }).map(function (C) { return C.uid; }));
}
this.atualizar(); return true;
},
_redefinirTemp: function () { var v = i(); if (v) v.mostrarTodos(); this.atualizar(); },
_pintarTemp: function () {
var v = document.querySelector(".rv-vistabar"); if (!v) return;
var w = i(), x = w && w.estado ? w.estado() : { ocultos: 0, isolado: false }, y = (x.ocultos || 0) > 0;
var z = v.querySelector('[data-rv-vb="temp-redefinir"]'), A = v.querySelector('[data-rv-vb="revelar-ocultos"]'), B = v.querySelector('[data-rv-vb="temp-aviso"]');
var C = !!(w && w.revelando && w.revelando());
if (z) z.hidden = !y;
if (A) { A.hidden = !y; A.setAttribute("aria-pressed", C ? "true" : "false"); }
if (B) { B.hidden = !y; B.textContent = (x.isolado ? "Isolar" : "Ocultar") + " temporário ativo — " + x.ocultos + (x.ocultos === 1 ? " peça" : " peças") + (C ? " · revelando" : ""); }
this._marcarTemp(y);
},
_marcarTemp: function (v) {
var w = k(), x = document.querySelector(".rv-vistabar"); if (x) { if (v) x.setAttribute("data-temp", "1"); else x.removeAttribute("data-temp"); }
try {
[].forEach.call(document.querySelectorAll(".bim-tela[data-rv-temp]"), function (z) { z.removeAttribute("data-rv-temp"); });
if (v && w && w._bimVxTela) { var y = w._bimVxTela(this._vista2d()); if (y) y.setAttribute("data-rv-temp", "1"); }
} catch (z) {}
},
registrar: function () { this._ligarF2(); this._ligar3d(); return true; }
};
a.BimVistasUI = u;
if (typeof document !== "undefined") { try { u._ligarF2(); u._ligar3d(); } catch (v) {} }
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
