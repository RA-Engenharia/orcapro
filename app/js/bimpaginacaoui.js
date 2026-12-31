/*RA:221b65add95d3b5be339fe7c3efe962d:d1d774b9bd0dd65535206014102b911e*/
(function (a) {
"use strict";
function b(v) { return Array.isArray(v) ? v : []; }
function c(v) { return v == null ? "" : String(v); }
function d(v) { return typeof v === "number" && isFinite(v); }
function e(v, w) { if (v == null || v === "") return w; var x = Number(String(v).replace(",", ".")); return isFinite(x) ? x : w; }
function f(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (w) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[w]; }); }
function g(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
function h(v) { return Math.round(v * 1e4) / 1e4; }
function i(v, w) {
if (!d(v)) return "—";
var x = a.Desenho2D; if (x && x.fmtNum) return x.fmtNum(v, w);
return v.toFixed(w).replace(".", ",");
}
function j(v) { if (!d(v)) return "—"; var w = v * 100; return i(w, Math.abs(w - Math.round(w)) < 0.05 ? 0 : 1) + " cm"; }
function k() { return a.BimPaginacao || null; }
function l() { return a.Paginacao || null; }
function m() { return a.BimAmbienteUI || null; }
function n() { return a.BIM || null; }
function o() { return a.UI || null; }
function p(v) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(v); } catch (w) {} }
function q(v, w) { try { if (a.UI && a.UI.toast) a.UI.toast(v, w || "info"); } catch (x) {} }
function r(v) { v.raycast = function () {}; return v; }
function s(v, w) {
var x = b(v && v.ambiente); if (!x.length) return "";
var y = Infinity, z = Infinity, A = -Infinity, B = -Infinity;
x.forEach(function (L) { y = Math.min(y, L[0]); A = Math.max(A, L[0]); z = Math.min(z, L[1]); B = Math.max(B, L[1]); });
var C = A - y, D = B - z, E = Math.max(C, D) * 0.04;
function F(L) { return w ? L : z + B - L; }
function G(L) { return b(L).map(function (M, N) { return (N ? "L" : "M") + h(M[0]) + " " + h(F(M[1])); }).join("") + "Z"; }
var H = "", I = "", J = "";
b(v.pecas).forEach(function (L) { var M = G(L.poli); if (L.bolacha) J += M; else if (L.inteira) H += M; else I += M; });
var K = '<svg viewBox="' + h(y - E) + " " + h(z - E) + " " + h(C + 2 * E) + " " + h(D + 2 * E) + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">';
K += '<path d="' + H + I + J + '" fill="none" stroke="#6b7682" stroke-width="0.6" vector-effect="non-scaling-stroke"/>';
b(v.vaos).forEach(function (L) { K += '<path d="' + G([[L.x, L.y], [L.x + L.l, L.y], [L.x + L.l, L.y + L.c], [L.x, L.y + L.c]]) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8" vector-effect="non-scaling-stroke"/>'; });
b(v.furos).forEach(function (L) { K += '<path d="' + G(L) + '" fill="#ffffff" stroke="#0f172a" stroke-width="1" vector-effect="non-scaling-stroke"/>'; });
K += '<path d="' + G(x) + '" fill="none" stroke="#0f172a" stroke-width="1.4" vector-effect="non-scaling-stroke"/>';
return K + "</svg>";
}
var t = {
L: [0.01, 3, "A medida da peça é em METROS: 60 cm é 0,60."], C: [0.01, 3, "A medida da peça é em METROS: 60 cm é 0,60."],
j: [0, 0.05, "A junta é em METROS: 3 mm é 0,003. Acima de 5 cm não é junta de cerâmica."],
rm: [0, 1, "O recorte mínimo é em METROS: 10 cm é 0,10."], esp: [0, 0.1, "A espessura da peça é em METROS: 9 mm é 0,009."],
rs: [0, 100, "A reserva é em %: de 0 a 100."], ang: [-90, 90, "O giro extra é em graus, de −90 a 90."],
H: [0.1, 20, "A altura do revestimento é em METROS, a partir do piso: 1,50 é 1,50."]
};
var u = {
_pz: null, _pw: null, _api: null, _grp: null, _mats: null, _memo: null, _G: null,
_ultPiso: null, _ultParede: null,
ativo: function () { var v = m(); try { return !!(v && v.ativo && v.ativo() && k() && l()); } catch (w) { return false; } },
estado: function () { var v = n(); var w = v && v.editarEstado ? v.editarEstado() : null; return w ? w.estado : null; },
niveis: function () { var v = m(); return v && v.niveisObra ? v.niveisObra() : []; },
ctx: function (v) {
var w = n(), x = a.BimEdit, y = w && w.familiaAvaliar ? function (A, B, C) { return w.familiaAvaliar(A, B, C); } : null;
var z = {}; try { z = x && x.vaosDasParedes && y ? x.vaosDasParedes(v, y) : {}; } catch (A) { z = {}; }
return { niveis: this.niveis(), vaos: z };
},
ambientes: function (v) { return b(v && v.ambientes).filter(function (w) { return w && w.calc && w.calc.estado === "delimitado"; }); },
_amb: function (v, w) { var x = String(w); return b(v && v.ambientes).filter(function (y) { return y && String(y.id) === x; })[0] || null; },
rotuloAmb: function (v) { var w = m(); try { return w && w.rotuloNavegador ? w.rotuloNavegador(v) : c(v && v.nome) || "Ambiente"; } catch (x) { return c(v && v.nome) || "Ambiente"; } },
nomeAmb: function (v) { var w = m(), x = w && w.textoIdentificador ? w.textoIdentificador(v) : null; return x ? (x.numero ? x.numero + " · " : "") + x.nome : c(v && v.nome) || "Ambiente"; },
paredesSelecionadas: function (v) {
var w = n(), x = []; try { x = (w && w.selecao ? w.selecao().uids : []) || []; } catch (z) { x = []; }
var y = {}; b(v && v.caixas).forEach(function (z) { if (z && z.id != null) y[String(z.id)] = z.tipo; });
return x.map(function (z) { return /^edit:/.test(String(z)) ? String(z).slice(5) : null; }).filter(function (z) { return z && y[z] === "parede"; });
},
_invalidar: function () { this._memo = null; },
duploDoDesenho: function (v, w, x) {
if (!v || !this.ativo()) return false;
var y = w && w.target && w.target.closest ? w.target : null, z, A = null, B = null;
if (y) { z = y.closest("g.d2-pag-par"); if (z) B = String(z.getAttribute("data-d2-pag-par") || "").split("|")[0]; else { z = y.closest("g.d2-pag"); if (z) A = z.getAttribute("data-d2-pag"); } }
if (A == null && B == null && x && v.createSVGPoint) {
var C = v.createSVGPoint(); C.x = x[0]; C.y = x[1];
var D = v.querySelectorAll("g.d2-pag"), E, F;
for (E = 0; E < D.length && A == null; E++) { F = D[E].querySelector(".d2-pag-pc"); try { if (F && F.isPointInFill && F.isPointInFill(C)) A = D[E].getAttribute("data-d2-pag"); } catch (G) {} }
}
if (B != null) return this.abrirParede({ ambId: B });
if (A != null) return this.abrirPiso(A);
return false;
},
abrirPiso: function (v) {
if (!this.ativo() || !o()) return false;
var w = this.estado(), x = this.ambientes(w); if (!x.length) return false;
var y = m(), z = v != null ? String(v) : (y && y.selecionado ? y.selecionado() : null);
if (!z || !x.some(function (C) { return String(C.id) === String(z); })) z = String(x[0].id);
this._pz = { ambId: z, prm: this._prmPisoDe(this._amb(w, z)), est: null, estUsuario: false };
var A = k().lerParams(this._amb(w, z), k().CHAVE_PISO); if (A) { this._pz.est = A.est; this._pz.estUsuario = true; }
var B = this;
o().modal("Paginar piso — do ambiente modelado", '<div class="pgm" id="pgm-corpo" data-pgm-tela="piso" data-modal-largo="1">' + this._corpoPiso() + "</div>", [
{ texto: "Medidas digitadas…", classe: "ghost", onClick: function () { o().fecharModal(); var C = B._G || a.Gestao; if (C && C._paginar) C._paginar("piso"); } },
{ texto: "Imprimir prancha", classe: "", onClick: function () { B.prancha(); } },
{ texto: "Remover paginação", classe: "", onClick: function () { B._removerPiso(); } },
{ texto: "Fechar", classe: "", onClick: function () { o().fecharModal(); } },
{ texto: "Aplicar no ambiente", classe: "primary", onClick: function () { B._aplicarPiso(); } }
]);
this._ligar("piso");
return true;
},
_prmPisoDe: function (v) {
var w = v ? k().lerParams(v, k().CHAVE_PISO) : null, x = k().paramsPadrao("piso");
var y = w ? k().prmDoRegistro(w) : (this._ultPiso ? g(this._ultPiso) : null);
if (y) Object.keys(y).forEach(function (z) { if (y[z] != null) x[z] = y[z]; });
return x;
},
_calcPiso: function () {
var v = this._pz, w = this.estado(); if (!v || !w) return { erro: "O modelo não está aberto." };
var x = this._amb(w, v.ambId); if (!x) return { erro: "O ambiente não existe mais no modelo." };
var y = this.ctx(w), z = k().geometriaPiso(w, x, y), A = k().pisoAplicado(w, x, y);
var B = { amb: x, geo: z, ap: A, st: w };
if (!z.ok) { B.erro = z.motivo; return B; }
var C = k().opcoesPiso(z, v.prm);
if (!C.ok) { B.erro = C.motivo; return B; }
var D = null;
if (v.estUsuario) C.opcoes.forEach(function (E) { if (E.id === v.est) D = E; });
if (!D) C.opcoes.forEach(function (E) { if (E.melhor) D = E; });
v.est = D.id;
B.r = C; B.sel = D; B.partida = k().partidaDe(D.res, C.motor, D.id, z);
v.atual = B;
return B;
},
_corpoPiso: function () {
var v = this._pz, w = l(), x = this, y = this.estado(), z = this._calcPiso(), A = v.prm, B = "";
var C = this.ambientes(y).map(function (K) { return '<option value="' + f(K.id) + '"' + (String(K.id) === String(v.ambId) ? " selected" : "") + ">" + f(x.rotuloAmb(K)) + "</option>"; }).join("");
B += '<div class="pgm-topo"><label>Ambiente modelado<select data-pgm="amb">' + C + "</select></label></div>";
if (z.geo && z.geo.ok) {
var D = z.geo;
B += '<p class="pgm-info" data-pgm-geo="1">Contorno lido do modelo, na face da parede: <b>' + i(D.area, 2) + " m²</b> · " + D.contorno.length + " vértices" +
(D.furos.length ? " · <b>" + D.furos.length + "</b> ilha(s) (pilar solto) descontada(s)" : "") +
(D.portas.length ? " · <b>" + D.portas.length + "</b> porta(s): " + D.portas.map(function (K) { return i(K.largura, 2) + " m"; }).join(", ") + " (a soleira do vão é à parte)" : " · sem porta no contorno") +
" · direção de referência " + i(D.ref, 1) + "° (maior lado de parede).</p>";
}
if (z.ap) {
B += z.ap.estado === "ok"
? '<div class="pgm-aviso pgm-aviso-ok" data-pgm-aplicada="ok">Este ambiente já tem paginação aplicada: <b>' + f(z.ap.rotulo) + "</b>, " + f(this._rotEst(z.ap.reg.est)) + ". Aplicar de novo substitui (e o Ctrl+Z volta).</div>"
: '<div class="pgm-aviso pgm-aviso-erro" data-pgm-aplicada="velha"><b>Paginação desatualizada — repaginar.</b> ' + f(z.ap.motivo) + " Escolha a configuração e aplique de novo.</div>";
}
var E = w.FORMATOS.map(function (K) { return '<option value="' + f(K.id) + '"' + (K.id === A.fmt ? " selected" : "") + ">" + f(K.rotulo) + " — " + f(K.uso) + "</option>"; }).join("");
var F = w.ASSENTAMENTOS.map(function (K) { return '<option value="' + f(K.id) + '"' + (K.id === A.as ? " selected" : "") + ">" + f(K.rotulo) + "</option>"; }).join("");
B += '<div class="pgm-campos">' +
'<label>Peça<select data-pgm="fmt">' + E + '<option value="custom"' + (w.formato(A.fmt) ? "" : " selected") + ">Outra medida…</option></select></label>" +
'<label>Largura L (m)<input type="number" step="0.005" min="0" data-pgm="L" value="' + A.L + '"></label>' +
'<label>Comprimento C (m)<input type="number" step="0.005" min="0" data-pgm="C" value="' + A.C + '"></label>' +
'<label>Junta (m)<input type="number" step="0.001" min="0" data-pgm="j" value="' + A.j + '"></label>' +
'<label>Assentamento<select data-pgm="as">' + F + "</select></label>" +
'<label>Sentido da peça<select data-pgm="sen"><option value="longo"' + (A.sen !== "atravessado" ? " selected" : "") + ">C ao longo do maior lado</option>" +
'<option value="atravessado"' + (A.sen === "atravessado" ? " selected" : "") + ">C atravessado ao maior lado</option></select></label>" +
'<label>Giro extra (°)<input type="number" step="1" data-pgm="ang" value="' + e(A.ang, 0) + '"></label>' +
'<label>Reserva / perda (%)<input type="number" step="1" min="0" data-pgm="rs" value="' + e(A.rs, 0) + '"></label>' +
'<label>Recorte mínimo (m)<input type="number" step="0.01" min="0" data-pgm="rm" placeholder="automático" value="' + (A.rm != null ? A.rm : "") + '"></label>' +
"</div>";
if (z.erro) return B + '<div class="pgm-aviso pgm-aviso-erro" data-pgm-erro="1">' + f(z.erro) + "</div>";
B += '<p class="pgm-sec">Ponto de partida — clique na configuração e aplique</p><div class="pgm-cards" role="group" aria-label="Configurações de paginação">';
z.r.opcoes.forEach(function (K) {
var L = K.numeros, M = K.id === z.sel.id;
B += '<button type="button" class="pgm-card" data-pgm-op="' + f(K.id) + '" aria-pressed="' + (M ? "true" : "false") + '"' + (K.melhor ? ' data-pgm-melhor="1"' : "") + ' title="' + f(K.quando) + '">' +
'<span class="pgm-card-cab"><span class="pgm-card-tit">' + f(K.rotulo) + "</span>" + (K.melhor ? '<span class="pgm-melhor">mais eficiente</span>' : "") + "</span>" +
'<span class="pgm-mini">' + s(K.res, true) + "</span>" + x._dl(L) + "</button>";
});
B += "</div>";
B += '<p class="pgm-info">' + f(z.sel.quando) + "</p>";
B += '<div class="pgm-desenho">' + w.svg(z.sel.res, { largura: 820, yBaixo: true, partida: z.partida }) + "</div>";
var G = z.sel.numeros, H = w.rejunte(z.sel.res, { espessura: A.esp }), I = w.colante(z.sel.res, {}), J = w.juntasMovimentacao(z.sel.res, {});
B += '<table class="pgm-tbl"><tbody>' +
this._linha("Área a revestir", i(G.areaCoberta, 2) + " m²", "a que vai para a planilha em m² (sem as ilhas)") +
this._linha("Peças — número seguro", "<b>" + G.pecas + "</b> peças · " + i(G.m2Compra, 2) + " m² de face", "cada recorte gasta uma peça; já com a reserva de " + i(G.reservaPct, 0) + " %") +
this._linha("Peças — com aproveitamento", G.pecasAprov + " peças", "o assentador tira o outro lado do mesmo pedaço — estimativa de bancada") +
this._linha("Perda pelos recortes", i(G.perdaPct, 1) + " %", "medida contra a cerâmica assentada, sem a reserva") +
(H.ok && H.kgM2 > 0 ? this._linha("Rejunte", i(H.kg, 2) + " kg (" + i(H.kgM2, 3) + " kg/m²)", H.nota) : "") +
(I.ok ? this._linha("Argamassa colante", "<b>" + f(I.classe) + "</b> · " + f(I.rotulo) + " · " + I.sacosMin + " a " + I.sacosMax + " sacos de 20 kg", I.porqueClasse) : "") +
(J.ok && J.precisa ? this._linha("Juntas de movimentação", J.linhas.length + " junta(s) · " + i(J.metros, 2) + " m", J.nota) : "") +
"</tbody></table>";
if (I.ok && I.aviso) B += '<div class="pgm-aviso">' + f(I.aviso) + "</div>";
return B;
},
_dl: function (v) {
var w = v.bolachas > 0 || v.rentes > 0;
return '<dl class="pgm-num">' +
"<dt>Menor recorte</dt><dd" + (w ? ' class="pgm-ruim"' : "") + ">" + (v.menorRecorte != null ? j(v.menorRecorte) : "sem recorte") + "</dd>" +
"<dt>Peças</dt><dd>" + v.pecas + "</dd>" +
"<dt>Perda</dt><dd>" + i(v.perdaPct, 1) + " %</dd>" +
"<dt>Cortadas</dt><dd>" + v.cortadas + "</dd>" +
(v.bolachas ? '<dt>Recorte fino</dt><dd class="pgm-ruim">' + v.bolachas + "</dd>" : "") +
(v.rentes ? '<dt>Corte rente</dt><dd class="pgm-ruim">' + v.rentes + "</dd>" : "") + "</dl>";
},
_linha: function (v, w, x) { return "<tr><td><b>" + f(v) + "</b>" + (x ? '<span class="pgm-nota">' + f(x) + "</span>" : "") + '</td><td class="pgm-d">' + w + "</td></tr>"; },
_rotEst: function (v) { return { canto: "peça inteira no canto", central: "centralizada", porta: "peça inteira na porta", otimizada: "otimizada" }[v] || c(v); },
_aplicarPiso: function () {
var v = this._pz, w = v && v.atual;
if (!w || !w.sel || !w.r) { q("Escolha uma configuração válida antes de aplicar.", "aviso"); return false; }
var x = k().registroPiso(w.geo, v.prm, w.sel, w.r.motor), y = k().opAplicarPiso(v.ambId, x);
if (!y.ok) { q(y.motivo, "erro"); return false; }
var z = n(); if (!z || !z.b2Op || !z.b2Op(y.op)) { q("O modelo recusou a paginação (formato do ambiente).", "erro"); return false; }
this._ultPiso = g(v.prm); this._invalidar();
var A = this.nomeAmb(w.amb), B = "Paginação do piso aplicada em " + A + ": " + k().rotuloPeca(v.prm.L, v.prm.C) + ", " + this._rotEst(w.sel.id) + " — " +
w.sel.numeros.pecas + " peças, perda " + i(w.sel.numeros.perdaPct, 1) + " %. Aparece na planta baixa e no 3D; Ctrl+Z desfaz.";
o().fecharModal(); p(B); q("Paginação aplicada em " + A + ".", "ok");
this._redesenhar();
return true;
},
_removerPiso: function () {
var v = this._pz, w = this.estado(), x = v && this._amb(w, v.ambId);
if (!x || !k().lerParams(x, k().CHAVE_PISO)) { q("Este ambiente não tem paginação de piso aplicada.", "aviso"); return false; }
var y = k().opRemoverPiso(v.ambId), z = n();
if (!y.ok || !z || !z.b2Op(y.op)) { q("Não consegui remover a paginação.", "erro"); return false; }
this._invalidar(); o().fecharModal(); p("Paginação do piso removida de " + this.nomeAmb(x) + ". Ctrl+Z devolve."); this._redesenhar();
return true;
},
abrirParede: function (v) {
if (!this.ativo() || !o()) return false;
v = v || {};
var w = this.estado(), x = this.ambientes(w); if (!x.length) return false;
var y = v.paredes && v.paredes.length ? v.paredes.map(String) : (v.ambId != null ? [] : this.paredesSelecionadas(w));
var z = m(), A = v.ambId != null ? String(v.ambId) : (z && z.selecionado ? z.selecionado() : null);
if (!A || !this._amb(w, A)) A = String(x[0].id);
this._pw = { paredes: y, ambId: A, prm: null, est: "melhor", sel: null };
this._pw.prm = this._prmParedeIni(w);
var B = this;
o().modal("Paginar revestimento — paredes do modelo", '<div class="pgm" id="pgm-corpo" data-pgm-tela="parede" data-modal-largo="1">' + this._corpoParede() + "</div>", [
{ texto: "Medidas digitadas…", classe: "ghost", onClick: function () { o().fecharModal(); var C = B._G || a.Gestao; if (C && C._paginar) C._paginar("parede"); } },
{ texto: "Imprimir prancha", classe: "", onClick: function () { B.prancha(); } },
{ texto: "Remover destas faces", classe: "", onClick: function () { B._aplicarParedes(true); } },
{ texto: "Fechar", classe: "", onClick: function () { o().fecharModal(); } },
{ texto: "Aplicar nas faces", classe: "primary", onClick: function () { B._aplicarParedes(false); } }
]);
this._ligar("parede");
return true;
},
_prmParedeIni: function (v) {
var w = k().paramsPadrao("parede"), x = this._pisoDasFaces(v);
if (this._ultParede) { var y = this._ultParede; Object.keys(y).forEach(function (z) { if (y[z] != null) w[z] = y[z]; }); }
else if (x) { w.fmt = x.fmt; w.L = x.L; w.C = x.C; w.j = x.j; if (x.esp != null) w.esp = x.esp; }
return w;
},
_faces: function (v) {
var w = this._pw, x = this.ctx(v);
if (w.prm && w.prm.hm === "info") x.alturaInf = e(w.prm.H, null);
if (w.paredes && w.paredes.length) {
var y = k().facesDasParedes(v, w.paredes, x), z = {};
y.forEach(function (C) { (z[C.ambId] = z[C.ambId] || {})[C.paredeId] = 1; });
var A = Object.keys(z).filter(function (C) { return w.paredes.every(function (D) { return z[C][D]; }); });
if (A.length && A.length < Object.keys(z).length) y = y.filter(function (C) { return A.indexOf(C.ambId) >= 0; });
return { ctx: x, faces: y, comuns: A };
}
var B = this._amb(v, w.ambId);
return { ctx: x, faces: B ? k().facesDoAmbiente(v, B, x) : [] };
},
_pisoDasFaces: function (v) {
var w = this._pw; if (!w) return null;
var x = this._faces(v).faces, y = {}, z = null, A = this;
(x.length ? x.map(function (B) { return B.ambId; }) : [w.ambId]).forEach(function (B) {
if (z || y[B]) return; y[B] = 1;
var C = A._amb(v, B), D = C ? k().lerParams(C, k().CHAVE_PISO) : null; if (D) z = D;
});
return z;
},
_calcParede: function () {
var v = this._pw, w = this.estado(), x = this; if (!v || !w) return { erro: "O modelo não está aberto." };
var y = this._faces(w), z = {}, A = [];
y.faces.forEach(function (C) {
var D = x._amb(w, C.ambId);
if (!(C.ambId in z)) z[C.ambId] = D ? k().pisoAplicado(w, D, y.ctx) : null;
var E = z[C.ambId], F = { face: C, amb: D, pa: E };
if (!C.ok) { F.erro = C.motivo; A.push(F); return; }
F.her = k().herancaPiso(E, C, v.prm);
F.of = k().opcoesFace(C, v.prm, F.her);
if (!F.of.ok) { F.erro = F.of.motivo; A.push(F); return; }
var G = null; F.of.opcoes.forEach(function (H) { if (v.est === "melhor" ? H.melhor : H.id === v.est) G = H; });
F.sel = G || F.of.opcoes.filter(function (H) { return H.melhor; })[0];
F.cj = F.her.herda && E && E.res ? k().conferirJuntas(C, F.sel.res, E.res) : null;
F.ap = D ? k().paredeAplicada(w, D, C.chave, y.ctx, E) : null;
A.push(F);
});
var B = { linhas: A, st: w };
if (!A.length) B.erro = v.paredes && v.paredes.length
? "As paredes selecionadas não delimitam nenhum ambiente: coloque o ambiente do cômodo (Arquitetura › Ambiente) para paginar a face de dentro."
: "Este ambiente não tem face de parede para revestir.";
v.atual = B;
return B;
},
_corpoParede: function () {
var v = this._pw, w = l(), x = this, y = this.estado(), z = this._calcParede(), A = v.prm, B = "";
if (v.paredes && v.paredes.length) {
var C = {}; z.linhas.forEach(function (J) { C[J.face.ambId] = 1; });
B += '<p class="pgm-info" data-pgm-fonte="selecao"><b>' + v.paredes.length + "</b> parede(s) selecionada(s) → <b>" + z.linhas.length + "</b> face(s) voltada(s) para " + Object.keys(C).length + " ambiente(s). " +
"Para trocar, feche, selecione outras (clique, Ctrl+clique ou caixa) e abra de novo — ou escolha um ambiente inteiro:</p>";
}
var D = this.ambientes(y).map(function (J) { return '<option value="' + f(J.id) + '"' + (!(v.paredes && v.paredes.length) && String(J.id) === String(v.ambId) ? " selected" : "") + ">" + f(x.rotuloAmb(J)) + " — todas as paredes</option>"; }).join("");
B += '<div class="pgm-topo"><label>Paredes de<select data-pgm="ambPar">' + (v.paredes && v.paredes.length ? '<option value="" selected>a seleção (' + v.paredes.length + " parede(s))</option>" : "") + D + "</select></label>" +
(this._pisoDasFaces(y) ? '<div class="pgm-acoes"><button type="button" class="btn sm" data-pgm-acao="usarPiso">Usar a peça do piso do ambiente</button></div>' : "") + "</div>";
var E = w.FORMATOS.map(function (J) { return '<option value="' + f(J.id) + '"' + (J.id === A.fmt ? " selected" : "") + ">" + f(J.rotulo) + " — " + f(J.uso) + "</option>"; }).join("");
var F = w.ASSENTAMENTOS.map(function (J) { return '<option value="' + f(J.id) + '"' + (J.id === A.as ? " selected" : "") + ">" + f(J.rotulo) + "</option>"; }).join("");
var G = [["melhor", "A mais eficiente de cada face"], ["canto", "Peça inteira no piso"], ["central", "Centralizada na altura"], ["otimizada", "Otimizada (menor recorte máximo)"]];
B += '<div class="pgm-campos">' +
'<label>Peça<select data-pgm="fmt">' + E + '<option value="custom"' + (w.formato(A.fmt) ? "" : " selected") + ">Outra medida…</option></select></label>" +
'<label>Largura L (m)<input type="number" step="0.005" min="0" data-pgm="L" value="' + A.L + '"></label>' +
'<label>Comprimento C (m)<input type="number" step="0.005" min="0" data-pgm="C" value="' + A.C + '"></label>' +
'<label>Junta (m)<input type="number" step="0.001" min="0" data-pgm="j" value="' + A.j + '"></label>' +
'<label>Assentamento<select data-pgm="as">' + F + "</select></label>" +
'<label>Peça na parede<select data-pgm="ori"><option value="deitada"' + (A.ori !== "em-pe" ? " selected" : "") + ">Deitada (maior lado na horizontal)</option>" +
'<option value="em-pe"' + (A.ori === "em-pe" ? " selected" : "") + ">Em pé (maior lado na vertical)</option></select></label>" +
'<label>Altura<select data-pgm="hm"><option value="auto"' + (A.hm !== "info" ? " selected" : "") + ">Até o forro / teto</option><option value=\"info\"" + (A.hm === "info" ? " selected" : "") + ">Informada</option></select></label>" +
(A.hm === "info" ? '<label>Altura a revestir (m)<input type="number" step="0.05" min="0" data-pgm="H" value="' + (A.H != null ? A.H : 1.5) + '"></label>' : "") +
'<label>Partida na altura<select data-pgm="est">' + G.map(function (J) { return '<option value="' + J[0] + '"' + (v.est === J[0] ? " selected" : "") + ">" + J[1] + "</option>"; }).join("") + "</select></label>" +
'<label>Reserva / perda (%)<input type="number" step="1" min="0" data-pgm="rs" value="' + e(A.rs, 0) + '"></label>' +
"</div>";
B += '<p class="pgm-info">Com a <b>mesma peça e a mesma junta</b> do piso do ambiente, a parede herda a grade do piso: a junta vertical sobe da junta do piso e só a altura é escolhida. Com peça diferente, a parede é paginada sozinha e a linha diz o motivo.</p>';
if (z.erro) return B + '<div class="pgm-aviso pgm-aviso-erro" data-pgm-erro="1">' + f(z.erro) + "</div>";
var H = null; z.linhas.forEach(function (J) { if (v.sel && J.face.chave === v.sel.chave && J.face.ambId === v.sel.ambId) H = J; });
if (!H) H = z.linhas.filter(function (J) { return J.sel; })[0] || z.linhas[0];
if (H) v.sel = { chave: H.face.chave, ambId: H.face.ambId };
var I = { pecas: 0, area: 0, n: 0 };
B += '<table class="pgm-tbl" data-pgm-faces="' + z.linhas.length + '"><thead><tr><th>Face</th><th>Medidas</th><th>Junta com o piso</th><th class="pgm-d">Peças</th><th class="pgm-d">Perda</th><th class="pgm-d">Menor recorte</th></tr></thead><tbody>';
z.linhas.forEach(function (J) {
var K = J.face, L = J === H, M = x.nomeAmb(J.amb) + " · parede " + K.paredeId + " (" + K.face + ")";
var N = J.ap ? (J.ap.estado === "ok" ? ' <span class="pgm-nota">aplicada</span>' : ' <span class="pgm-nota pgm-ruim">aplicada · desatualizada — repaginar</span>') : "";
if (J.erro) { B += '<tr class="pgm-face" data-pgm-face="' + f(K.ambId + "|" + K.chave) + '"><td>' + f(M) + "</td><td colspan=\"5\" class=\"pgm-naoherda\">" + f(J.erro) + "</td></tr>"; return; }
var O = J.sel.numeros; I.pecas += O.pecas; I.area += O.areaCoberta; I.n++;
var P = J.her.herda
? '<span class="pgm-herda" data-pgm-herda="1">Herda o piso' + (J.cj && J.cj.n ? " · " + J.cj.n + " juntas, erro " + i(J.cj.erroMax * 1000, 2) + " mm" : "") + "</span>"
: '<span class="pgm-naoherda" data-pgm-herda="0">Não herda: ' + f(J.her.motivo) + "</span>";
B += '<tr class="pgm-face" tabindex="0" data-pgm-face="' + f(K.ambId + "|" + K.chave) + '" aria-selected="' + (L ? "true" : "false") + '"><td>' + f(M) + N + "</td>" +
"<td>" + i(K.L, 2) + " × " + i(K.H, 2) + " m" + (K.vaos.length ? '<span class="pgm-nota">' + K.vaos.length + " vão(s) descontado(s)</span>" : "") + "</td>" +
"<td>" + P + "</td>" + '<td class="pgm-d">' + O.pecas + '</td><td class="pgm-d">' + i(O.perdaPct, 1) + ' %</td><td class="pgm-d">' + (O.menorRecorte != null ? j(O.menorRecorte) : "—") + "</td></tr>";
});
B += "</tbody></table>";
B += '<p class="pgm-info">' + I.n + " face(s) · <b>" + I.pecas + "</b> peças (número seguro, com a reserva) · " + i(I.area, 2) + " m² a revestir.</p>";
if (H && H.sel) {
B += '<p class="pgm-sec">Elevação — ' + f(x.nomeAmb(H.amb) + " · parede " + H.face.paredeId + " (" + H.face.face + ")") + ", vista de dentro do cômodo</p>";
B += '<div class="pgm-desenho">' + w.svg(H.sel.res, { largura: 760, marcasBase: H.her && H.her.herda ? H.her.juntasPiso : null }) + "</div>";
}
return B;
},
_aplicarParedes: function (v) {
var w = this._pw, x = w && w.atual, y = this;
if (!x || !x.linhas) { q("Nada para gravar.", "aviso"); return false; }
var z = [];
x.linhas.forEach(function (E) {
if (v) { if (E.ap) z.push({ ambId: E.face.ambId, chave: E.face.chave, reg: null }); return; }
if (!E.sel || E.erro) return;
z.push({ ambId: E.face.ambId, chave: E.face.chave, reg: k().registroParede(E.face, w.prm, E.sel, E.her, E.of.motor) });
});
if (!z.length) { q(v ? "Nenhuma destas faces tem paginação aplicada." : "Nenhuma face válida para paginar.", "aviso"); return false; }
var A = k().opsAplicarParedes(z), B = n();
if (!A.ok) { q(A.motivo, "erro"); return false; }
var C = 0; A.ops.forEach(function (E) { if (B && B.b2Op && B.b2Op(E)) C++; });
if (!C) { q("O modelo recusou a paginação.", "erro"); return false; }
if (!v) this._ultParede = g(w.prm);
this._invalidar();
var D = x.linhas.filter(function (E) { return E.her && E.her.herda; }).length;
o().fecharModal();
p(v ? "Paginação removida de " + z.length + " face(s). Ctrl+Z devolve."
: "Revestimento paginado em " + z.length + " face(s) (" + D + " herdando a grade do piso), em " + C + " ambiente(s). Aparece no 3D e na planta; Ctrl+Z desfaz por ambiente.");
q(v ? "Paginação removida." : "Revestimento aplicado em " + z.length + " face(s).", "ok");
y._redesenhar();
return true;
},
_ligar: function (v) {
var w = this, x = document.getElementById("pgm-corpo"); if (!x) return;
function y() { return v === "piso" ? w._pz : w._pw; }
function z() { w._repintar(v); }
function A(C) { q(C, "aviso"); z(); }
function B(C) {
var D = C.target; if (!D || !D.getAttribute) return;
var E = D.getAttribute("data-pgm"); if (!E) return;
var F = y(), G = F.prm;
if (E === "amb") { F.ambId = D.value; F.prm = w._prmPisoDe(w._amb(w.estado(), D.value)); var H = k().lerParams(w._amb(w.estado(), D.value), k().CHAVE_PISO); F.est = H ? H.est : null; F.estUsuario = !!H; return z(); }
if (E === "ambPar") { if (D.value) { F.ambId = D.value; F.paredes = []; } F.sel = null; return z(); }
if (E === "fmt") { var I = l().formato(D.value); if (I) { G.fmt = I.id; G.L = I.l; G.C = I.c; G.j = I.junta; G.esp = I.esp; } else G.fmt = "custom"; return z(); }
if (E === "est" && v === "parede") { F.est = D.value; return z(); }
if (t[E]) {
var J = String(D.value).trim();
if (E === "rm" && J === "") { G.rm = null; return z(); }
var K = e(J, NaN), L = t[E];
if (!d(K) || K < L[0] || K > L[1]) return A(L[2]);
if ((E === "L" || E === "C") && K < 0.02) return A(L[2]);
G[E] = K; if (E === "L" || E === "C") G.fmt = "custom";
return z();
}
G[E] = D.value;
if (E === "hm" && D.value === "info" && G.H == null) G.H = 1.5;
z();
}
x.addEventListener("change", B);
x.addEventListener("click", function (C) {
var D = C.target && C.target.closest ? C.target : null; if (!D) return;
var E = D.closest("[data-pgm-op]");
if (E) { var F = y(); F.est = E.getAttribute("data-pgm-op"); F.estUsuario = true; return z(); }
var G = D.closest("[data-pgm-face]");
if (G && v === "parede") { var H = G.getAttribute("data-pgm-face").split("|"); w._pw.sel = { ambId: H[0], chave: H.slice(1).join("|") }; return z(); }
var I = D.closest("[data-pgm-acao]");
if (I && I.getAttribute("data-pgm-acao") === "usarPiso") {
var J = w._pisoDasFaces(w.estado()); if (!J) return;
var K = w._pw.prm; K.fmt = J.fmt; K.L = J.L; K.C = J.C; K.j = J.j; if (J.esp != null) K.esp = J.esp;
q("Peça do piso: " + k().rotuloPeca(J.L, J.C) + ", junta " + i(J.j * 1000, 1) + " mm — a parede herda a grade.", "ok");
return z();
}
});
x.addEventListener("keydown", function (C) {
if (C.key !== "Enter" && C.key !== " ") return;
var D = C.target && C.target.closest ? C.target.closest("[data-pgm-face]") : null;
if (D && v === "parede") { C.preventDefault(); D.click(); }
});
},
_repintar: function (v) {
var w = document.getElementById("pgm-corpo"); if (!w) return;
var x = document.activeElement, y = x && x.getAttribute ? x.getAttribute("data-pgm") : null;
w.innerHTML = v === "piso" ? this._corpoPiso() : this._corpoParede();
if (y) { var z = w.querySelector('[data-pgm="' + y + '"]'); if (z) { try { z.focus(); } catch (A) {} } }
},
_dados: function (v) {
if (this._memo && this._memo.st === v) return this._memo.d;
var w = { porAmb: {} }, x = this, y = null, z = k();
if (z) b(v && v.ambientes).forEach(function (A) {
if (!A || !A.params || !A.calc || A.calc.estado !== "delimitado") return;
var B = typeof A.params[z.CHAVE_PISO] === "string", C = z.chavesParede(A);
if (!B && !C.length) return;
if (!y) y = x.ctx(v);
var D = null; try { D = B ? z.pisoAplicado(v, A, y) : null; } catch (F) { D = null; }
var E = { amb: A, piso: D && D.res ? D : null, paredes: [] };
C.forEach(function (F) { var G = null; try { G = z.paredeAplicada(v, A, F.slice(z.PREF_PAREDE.length), y, D); } catch (H) { G = null; } if (G && G.res && G.face) E.paredes.push(G); });
w.porAmb[String(A.id)] = E;
});
this._memo = { st: v, d: w };
return w;
},
_juntasBase: function (v) {
var w = v.face, x = e(v.reg && v.reg.j, 0.002), y = [];
b(v.res.pecas).forEach(function (z) {
var A = b(z.poli).some(function (C) { return Math.abs(C[1] - w.vb) < 1e-3; }); if (!A) return;
var B = -Infinity; z.poli.forEach(function (C) { if (C[0] > B) B = C[0]; });
if (B < w.L - 1e-3) y.push(B + x / 2);
});
return y;
},
anotarPlanta: function (v, w, x) {
if (!v || !this.ativo()) return;
var y = {}; b(v.itens).forEach(function (F) { y[String(F.id)] = 1; });
var z = this._dados(w), A = [], B = [], C = this, D = a.BimCodAcabUI, E = {};
try { E = D && D.portasDosAmbientes ? D.portasDosAmbientes(w) : {}; } catch (F) { E = {}; }
Object.keys(z.porAmb).forEach(function (F) {
if (!y[F]) return;
var G = z.porAmb[F], H = G.amb;
if (G.piso) A.push({ id: F, pecas: G.piso.res.pecas.map(function (I) { return { pts: I.poli, t: I.bolacha ? "b" : (I.inteira ? "i" : "r") }; }),
partida: G.piso.partida, contorno: b(H.calc && H.calc.contorno).map(function (I) { return [I.x, I.z]; }), portas: E[F] || [], velha: G.piso.estado !== "ok", aviso: H.ponto ? [e(H.ponto.x, NaN), e(H.ponto.z, NaN)] : null });
G.paredes.forEach(function (I) {
var J = I.face, K = 0.04;
function L(M, N) { return [J.F0[0] + M * J.s[0] + J.n[0] * N, J.F0[1] + M * J.s[1] + J.n[1] * N]; }
B.push({ id: F + "|" + I.chave, a: L(0, K), b: L(J.L, K), velha: I.estado !== "ok",
marcas: C._juntasBase(I).map(function (M) { var N = L(M, 0.015), O = L(M, 0.07); return [N[0], N[1], O[0], O[1]]; }) });
});
});
if (A.length || B.length) v.paginacao = { pisos: A, paredes: B };
},
_redesenhar: function () {
var v = a.Bim2D;
try { if (v && v.plantasAbertas) v.plantasAbertas().forEach(function (x) { try { v.redesenhar(x, false); } catch (y) {} }); } catch (x) {}
var w = this.estado(); if (w) this._desenhar3d(w);
},
montar3d: function (v) {
if (!v || !v.THREE || !v.scene) return;
var w = v.THREE;
if (this._grp && this._grp.parent) this._grp.parent.remove(this._grp);
this._api = v; this._mats = null;
this._grp = new w.Group(); this._grp.name = "pag-paginacao"; v.scene.add(this._grp);
if (v.edit && v.edit.estado) this._desenhar3d(v.edit.estado);
},
aposRebuild: function (v) { this._desenhar3d(v); },
_mat: function (v) {
var w = this._api.THREE, x = this._mats || (this._mats = {});
if (x[v]) return x[v];
var y = { junta: 0x5b6570, velha: 0xd33a2c, rec: 0xf0c27a, bol: 0xe06666 }[v];
x[v] = (v === "junta" || v === "velha") ? new w.LineBasicMaterial({ color: y })
: new w.MeshBasicMaterial({ color: y, transparent: true, opacity: v === "bol" ? 0.62 : 0.5, depthWrite: false, side: w.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
return x[v];
},
_desenhar3d: function (v) {
var w = this._api, x = this._grp; if (!w || !x || !w.THREE) return;
var y = w.THREE, z = this;
x.children.slice().forEach(function (C) { x.remove(C); if (C.geometry) C.geometry.dispose(); });
if (!v || !this.ativo()) return;
var A = this._dados(v);
function B(C, D, E) { if (!C.length) return; var F = new y.BufferGeometry(); F.setAttribute("position", new y.Float32BufferAttribute(C, 3)); var G = r(new y.LineSegments(F, D)); G.renderOrder = 993; G.userData = E; x.add(G); }
Object.keys(A.porAmb).forEach(function (C) {
var D = A.porAmb[C], E = e(D.amb.calc.base, 0);
if (D.piso) {
var F = E + 0.006, G = [];
D.piso.res.pecas.forEach(function (I) {
var J = I.poli, K = J.length, L;
for (L = 0; L < K; L++) { var M = J[L], N = J[(L + 1) % K]; G.push(M[0], F, M[1], N[0], F, N[1]); }
});
var H = { pagAmb: C, tipo: "piso", pecas: D.piso.res.pecas.length, estado: D.piso.estado };
B(G, z._mat(D.piso.estado === "ok" ? "junta" : "velha"), H);
}
D.paredes.forEach(function (I) {
var J = I.face, K = 0.004, L = [];
function M(O) { return [J.F0[0] + O[0] * J.s[0] + J.n[0] * K, E + O[1], J.F0[1] + O[0] * J.s[1] + J.n[1] * K]; }
I.res.pecas.forEach(function (O) {
var P = O.poli.map(M), Q = P.length, R;
for (R = 0; R < Q; R++) { var S = P[R], T = P[(R + 1) % Q]; L.push(S[0], S[1], S[2], T[0], T[1], T[2]); }
});
var N = { pagAmb: C, tipo: "parede", chave: I.chave, pecas: I.res.pecas.length, estado: I.estado };
B(L, z._mat(I.estado === "ok" ? "junta" : "velha"), N);
});
});
},
itensMenu: function (v) {
if (!this.ativo()) return [];
v = v || {};
var w = this.estado(); if (!w || !this.ambientes(w).length) return [];
var x = this, y = [], z = null, A = a.BimAcabamento;
var B = v.ev && v.ev.target && v.ev.target.closest ? v.ev.target.closest("[data-d2-amb]") : null;
if (B) z = this._amb(w, B.getAttribute("data-d2-amb"));
var C = v.ponto;
if (!z && !C && v.ev && this._api && this._api.planoPonto) { try { var D = this._api.planoPonto(v.ev.clientX, v.ev.clientY); if (D) C = [D.x, D.z]; } catch (I) {} }
if (!z && C && A && A.ambienteNoPonto) z = A.ambienteNoPonto(w, { x: C[0], z: C[1] });
var E = this.paredesSelecionadas(w), F = v.uid && /^edit:/.test(String(v.uid)) ? String(v.uid).slice(5) : null;
var G = F && b(w.caixas).some(function (I) { return I && String(I.id) === F && I.tipo === "parede"; });
if (G && E.indexOf(F) < 0) E = [F];
if (E.length) y.push({ id: "pag-parede", rotulo: E.length > 1 ? "Paginar revestimento (" + E.length + " paredes)…" : "Paginar revestimento desta parede…", fn: function () { x.abrirParede({ paredes: E }); } });
if (z && z.calc && z.calc.estado === "delimitado") {
var H = this.nomeAmb(z);
y.push({ id: "pag-piso", rotulo: "Paginar piso — " + H + "…", fn: function () { x.abrirPiso(z.id); } });
if (!E.length) y.push({ id: "pag-parede-amb", rotulo: "Paginar revestimento das paredes — " + H + "…", fn: function () { x.abrirParede({ ambId: z.id }); } });
}
return y;
},
prancha: function () {
var v = this.estado(), w = l(), x = a.App, y = this; if (!v || !w) return false;
var z = this._dados(v), A = Object.keys(z.porAmb); if (!A.length) return false;
var B = "", C = 0;
function D(E, F) {
return '<table style="width:100%;border-collapse:collapse;font-size:12.5px;margin:6px 0 14px">' +
"<tr><td style='padding:4px;border-bottom:1px solid #e2e8f0'>Área a revestir</td><td style='padding:4px;border-bottom:1px solid #e2e8f0'><b>" + i(E.areaCoberta, 2) + " m²</b></td></tr>" +
"<tr><td style='padding:4px;border-bottom:1px solid #e2e8f0'>Peças a comprar (número seguro, com " + i(E.reservaPct, 0) + " % de reserva)</td><td style='padding:4px;border-bottom:1px solid #e2e8f0'><b>" + E.pecas + "</b> · " + i(E.m2Compra, 2) + " m² de face</td></tr>" +
"<tr><td style='padding:4px;border-bottom:1px solid #e2e8f0'>Com aproveitamento de recorte</td><td style='padding:4px;border-bottom:1px solid #e2e8f0'>" + E.pecasAprov + " peças</td></tr>" +
"<tr><td style='padding:4px;border-bottom:1px solid #e2e8f0'>Perda pelos recortes · peças cortadas</td><td style='padding:4px;border-bottom:1px solid #e2e8f0'>" + i(E.perdaPct, 1) + " % · " + E.cortadas + " cortadas · menor recorte " + (E.menorRecorte != null ? j(E.menorRecorte) : "—") + "</td></tr>" +
(F || "") + "</table>";
}
A.forEach(function (E) {
var F = z.porAmb[E], G = F.amb, H = y.nomeAmb(G);
B += '<section style="page-break-after:always">';
B += '<h1 style="margin:0 0 4px">Paginação — ' + f(H) + "</h1>";
if (F.piso) {
var I = F.piso.reg;
if (F.piso.estado !== "ok") C++;
B += "<h2 style='font-size:15px;margin:10px 0 4px'>Piso — " + f(k().rotuloPeca(I.L, I.C)) + " · junta " + i(I.j * 1000, 1) + " mm · " + f(F.piso.res.assentamentoRotulo) + " · " + f(y._rotEst(I.est)) + "</h2>" +
(F.piso.estado !== "ok" ? "<p style='color:#b42318;font-weight:700;margin:0 0 6px'>DESATUALIZADA — REPAGINAR: " + f(F.piso.motivo) + "</p>" : "") +
"<p style='margin:0 0 6px;color:#475569;font-size:12px'>O círculo com a cruz é o ponto de partida: o cruzamento de juntas onde a primeira peça cheia encosta.</p>" +
'<div style="margin:0 0 6px">' + w.svg(F.piso.res, { largura: 720, yBaixo: true, partida: F.piso.partida }) + "</div>" + D(F.piso.numeros);
}
F.paredes.forEach(function (J) {
if (J.estado !== "ok") C++;
var K = null;
if (J.herda && F.piso) { var L = k().herancaPiso(F.piso, J.face, k().prmDoRegistro(J.reg)); if (L.herda) K = L.juntasPiso; }
B += "<h2 style='font-size:15px;margin:14px 0 4px'>Revestimento — parede " + f(J.face.paredeId) + " (face " + f(J.face.face) + "), " + i(J.face.L, 2) + " × " + i(J.face.H, 2) + " m · " + f(J.rotulo) + (J.herda ? " · herda a grade do piso" : "") + "</h2>" +
(J.estado !== "ok" ? "<p style='color:#b42318;font-weight:700;margin:0 0 6px'>DESATUALIZADA — REPAGINAR: " + f(J.motivo) + "</p>" : "") +
'<div style="margin:0 0 6px">' + w.svg(J.res, { largura: 720, marcasBase: K }) + "</div>" + D(J.numeros);
});
B += "</section>";
});
B += "<p style='font-size:11px;color:#64748b;margin:12px 0 0'>Paginação calculada no modelo do OrçaPRO a partir do contorno do ambiente (face da parede). O número seguro considera que cada recorte gasta uma peça; o aproveitamento é estimativa de bancada. Junta de dessolidarização no perímetro sempre; junta de movimentação conforme a NBR 13753 e a ficha do produto.</p>";
if (x && x._abrirPrint) x._abrirPrint("Pranchas de paginação" + (C ? " (" + C + " desatualizada(s))" : ""), B);
p("Pranchas de paginação: " + A.length + " ambiente(s)" + (C ? ", " + C + " desatualizada(s) — repaginar antes de mandar para a obra" : "") + ".");
return true;
},
registrar: function (v) {
this._G = v || this._G;
var w = m(); if (w && w.registrarExtra) w.registrarExtra(this);
return true;
}
};
a.BimPaginacaoUI = u;
try { u.registrar(a.Gestao || null); } catch (v) {}
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
