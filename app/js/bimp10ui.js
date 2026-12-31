/*RA:7a1c0f473223e654a9f14971a5efe1ba:5187c0549da03f4f4b68c9871f280741*/
(function (a) {
"use strict";
function b() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (p) { return false; } }
function c() { return a.BIM || null; }
function d(p) { return Array.isArray(p) ? p : []; }
function e(p) { return p == null ? "" : String(p); }
function f(p) { return String(p == null ? "" : p).replace(/[&<>"]/g, function (q) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[q]; }); }
function g(p) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(p); } catch (q) {} }
function h(p, q) { try { if (a.UI && a.UI.toast) a.UI.toast(p, q || "info"); } catch (r) {} }
function i(p) { var q = Number(p) || 0; return "R$ " + q.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function j(p) { var q = Number(p); return isFinite(q) ? q.toFixed(2).replace(".", ",") : "—"; }
var k = "orcapro:bim:p10:vista";
function l() {
var p = null; try { p = JSON.parse(a.localStorage.getItem(k) || "null"); } catch (r) { p = null; }
p = p && typeof p === "object" ? p : {};
var q = p.modo && p.modo !== "livre" ? (p.modo === "comparar" ? "depois" : p.modo) : null;
return { fase: p.fase || null, filtro: p.filtro || "tudo", modo: q, realce: !!p.realce, escolha: p.escolha && typeof p.escolha === "object" ? p.escolha : {} };
}
function m(p) { try { a.localStorage.setItem(k, JSON.stringify(p.modo === "livre" ? { fase: p.fase, filtro: p.filtro, modo: null, realce: false, escolha: p.escolha } : p)); } catch (q) {} }
var n = {
ativo: b,
_G: null, _3d: null, _vista: null, _novoN: 0,
vista: function () { if (this._forc) return this._forc; if (!this._vista) this._vista = l(); return this._vista; },
_forc: null,
comTodasAsFases: function (p) {
var q = a.BimFases, r = this.estado();
if (!this._3d || !this._3d.soGraficos || !q || !r || this._forc || !q.faseado(r)) return p();
var s = q.lista(r), t = q.faseNova(s), u = this.vista();
if (u.filtro === "tudo" && this.fase(r) === t && u.modo !== "livre" && u.modo !== "comparar" && !u.realce) return p();
this._forc = { fase: t, filtro: "tudo", modo: null, realce: false, escolha: u.escolha };
try { this._3d.soGraficos(); return p(); }
finally { this._forc = null; this._3d.soGraficos(); }
},
estado: function () { var p = c(), q = p && p.editarEstado ? p.editarEstado() : null; return q ? q.estado : null; },
deps: function () {
var p = c();
return { avaliarFam: p && p.familiaAvaliar ? function (q, r, s) { return p.familiaAvaliar(q, r, s); } : null,
categoriaFam: p && p.familiaCategoria ? function (q) { return p.familiaCategoria(q); } : null,
novoId: function () { n._novoN++; return "p10-" + Date.now().toString(36) + "-" + n._novoN; },
niveis: a.BimArqUI && a.BimArqUI.niveis ? a.BimArqUI.niveis() : [] };
},
fase: function (p) {
var q = a.BimFases; if (!q) return null;
var r = q.lista(p || this.estado()), s = this.vista().fase;
return r.indexOf(s) >= 0 ? s : r[r.length - 1];
},
selecao: function () {
var p = [], q = c();
try { var r = q && q.precisao ? q.precisao() : null; if (r) p = r.selecao().map(String); } catch (u) {}
if (!p.length) { var s = this._G || a.Gestao, t = s && s._bimSelecao && s._bimSelecao.uid; if (t && /^edit:/.test(t)) p = [String(t).slice(5)]; }
return p;
},
enviar: function (p) {
var q = c(); if (!q || !p) return false;
if (p.op === "lote") return !!(q.editarLote && q.editarLote(p));
return !!(q.b2Op && q.b2Op(p));
},
registrar: function (p, q) {
this._G = q || this._G;
if (!b() || !a.BimRibbon || !a.BimFases) return false;
var r = this, s = a.BimRibbon;
s.acrescentar("arquitetura", "Arquitetura", "Grupos e reforma", [
{ id: "demolir", rotulo: "Demolir", icone: "lixeira", grande: true, dica: "Demolir: a peça selecionada ganha a \"Fase demolida\" = a fase da vista. Sai do orçamento de construção e vira serviço de DEMOLIÇÃO (composição SINAPI do mapa, ou pendente). A porta e a janela da parede vão junto." },
{ id: "criar-grupo", rotulo: "Criar\ngrupo", icone: "camadas", grande: true, dica: "Grupo de modelo (banheiro tipo, apartamento tipo): as peças selecionadas viram um grupo. Mudar uma peça do grupo muda todas as cópias." },
{ id: "colar-niveis", rotulo: "Colar nos\nníveis", icone: "copiar", grande: true, dica: "Colar alinhado aos níveis selecionados: o grupo da peça selecionada é colado em cada nível marcado, na mesma posição — a cópia sobe para a altura do nível." },
{ id: "editar-grupo", rotulo: "Editar\ngrupo", icone: "editar", grande: true, dica: "Renomear o grupo, pôr a seleção nele ou tirar peças. Editar uma peça do grupo (ou a cópia dela) já vale para todas as instâncias." },
{ id: "desagrupar", rotulo: "Desagrupar", icone: "expandir", grande: true, dica: "Desagrupar: a cópia selecionada vira peças soltas (deixa de seguir o grupo); na peça do grupo original, o grupo inteiro deixa de existir." }
]);
s.acrescentar("gerenciar", "Gerenciar", "Fases e opções", [
{ id: "fases", rotulo: "Fases", icone: "calendario", grande: true, dica: "As fases do projeto (Existente, Construção nova…), na ordem do tempo: renomear, inserir, combinar; a fase e o filtro de fase da vista; a composição de demolição de cada categoria." },
{ id: "filtro-fase", rotulo: "Filtro\nde fase", icone: "olho", grande: true, dica: "Mostrar tudo, Mostrar somente fase atual, Mostrar demolição, Mostrar completo…: o que aparece no 3D e na planta, com o existente em meio-tom e o demolido tracejado." },
{ id: "opcoes-projeto", rotulo: "Opções de\nprojeto", icone: "ciclo", grande: true, dica: "Alternativas no mesmo modelo (cozinha A ou B, porcelanato ou vinílico): conjunto de opções, opção principal, a seleção para a opção — e o ORÇAMENTO de cada opção, lado a lado." }
]);
s.acrescentar("gerenciar", "Gerenciar", "Consultar", [
{ id: "selecionar-id", rotulo: "Selecionar\npor ID", icone: "buscar", grande: true, dica: "Selecionar por ID: o id da peça, a Marca (P01, PA03) ou o IfcGUID; vários separados por vírgula." },
{ id: "localizar-substituir", rotulo: "Localizar e\nsubstituir", icone: "lista", grande: true, dica: "Procura um texto nos parâmetros (Comentários, Marca, Descrição do tipo, parâmetros do projeto, nome do ambiente) e troca de uma vez — um Ctrl+Z desfaz a troca inteira." },
{ id: "advertencias", rotulo: "Revisar\nadvertências", icone: "checklist", grande: true, dica: "A lista geral das advertências do modelo: canto sem união, ambiente redundante, forro sem contorno, vão sobreposto, marca repetida, nível que sumiu, fase inválida — com o botão de selecionar as peças." },
{ id: "limpar-nao-usados", rotulo: "Limpar não\nutilizados", icone: "estoque", grande: true, dica: "Tira os tipos do projeto sem instância e os grupos sem peça." },
{ id: "vista-inicial", rotulo: "Vista\ninicial", icone: "casa", grande: true, dica: "A vista que abre primeiro nesta obra, neste aparelho." }
]);
p.demolir = function () { r.demolir(); return true; };
p["criar-grupo"] = function () { r.criarGrupo(); return true; };
p["colar-niveis"] = function () { r.colarNiveis(); return true; };
p["editar-grupo"] = function () { r.editarGrupo(); return true; };
p.desagrupar = function () { r.desagrupar(); return true; };
p.fases = function () { r.dialogoFases(); return true; };
p["filtro-fase"] = function () { r.dialogoFiltro(); return true; };
p["opcoes-projeto"] = function () { r.dialogoOpcoes(); return true; };
p["selecionar-id"] = function () { r.dialogoSelecionarId(); return true; };
p["localizar-substituir"] = function () { r.dialogoLocalizar(); return true; };
p.advertencias = function () { r.dialogoAdvertencias(); return true; };
p["limpar-nao-usados"] = function () { r.dialogoLimpar(); return true; };
p["vista-inicial"] = function () { r.dialogoVistaInicial(); return true; };
try { if (a.BimPrecisao && a.BimPrecisao.ATALHOS && !a.BimPrecisao.ATALHOS.GP) a.BimPrecisao.ATALHOS.GP = "criar-grupo"; } catch (t) {}
setTimeout(function () { try { r.aplicarVistaInicial(); } catch (t) {} }, 1500);
return true;
},
demolir: function () {
var p = this.estado(), q = this.selecao(), r = a.BimFases;
if (!p || !r) return false;
var s = r.opDemolir(p, q, this.fase(p), this.deps());
if (!s.ok) { g(s.motivo); h(s.motivo, "aviso"); return false; }
var t = a.FerramaoGeral, u = t ? t.centro(q) : null;
if (!this.enviar(s.op)) { h("O editor recusou a demolição.", "erro"); return false; }
if (u) t.golpe(u);
g("Demolido na fase \"" + s.fase + "\": " + s.ids.join(", ") + " — sai do orçamento de construção e entra como demolição (Ctrl+Z desfaz)." + (s.pulos.length ? " Ficou de fora: " + s.pulos.map(function (v) { return v.id + " (" + v.motivo + ")"; }).join(", ") + "." : ""));
return s;
},
criarGrupo: function (p) {
var q = this.estado(), r = this.selecao(), s = this, t = a.BimGrupos;
if (!q || !t) return false;
if (!r.length) { g("Selecione as peças do grupo (Ctrl+clique soma) e clique Criar grupo."); return false; }
function u(w) {
var x = t.opCriar(q, r, w);
if (!x.ok) { h(x.motivo, "aviso"); return false; }
if (!s.enviar(x.op)) { h("O editor recusou o grupo.", "erro"); return false; }
g("Grupo \"" + x.op.nome + "\" criado com " + x.ids.length + " peça(s). Colar nos níveis põe cópias nos pavimentos.");
return x;
}
if (p != null) return u(p);
var v = "Grupo " + (d(q.grupos).length + 1);
if (!a.UI || !a.UI.modal) return u(v);
a.UI.modal("Criar grupo", '<p style="font-size:12.5px">' + r.length + ' peça(s) selecionada(s). A porta e a janela das paredes vão junto.</p>' +
'<label style="display:block;font-size:12.5px">Nome do grupo <input data-p10="grupo-nome" value="' + f(v) + '" style="width:100%"></label>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Criar", classe: "primary", onClick: function () { var w = (document.querySelector('[data-p10="grupo-nome"]') || {}).value; a.UI.fecharModal(); u(w || v); } }
]);
return true;
},
grupoDaSelecao: function (p) {
var q = a.BimGrupos, r = this.selecao();
for (var s = 0; s < r.length; s++) { var t = q.deQuem(p, r[s]); if (t) return t.grupo; }
return d(p && p.grupos).length === 1 ? p.grupos[0].id : null;
},
colarNiveis: function (p) {
var q = this.estado(), r = a.BimGrupos, s = this; if (!q || !r) return false;
var t = this.grupoDaSelecao(q);
if (!t) { g("Selecione uma peça do grupo a colar."); return false; }
var u = d(q.grupos).filter(function (y) { return y.id === t; })[0];
function v(y) {
var z = r.opColarNiveis(q, t, y, s.deps().novoId);
if (!z.ok) { h(z.motivo, "aviso"); return false; }
if (!s.enviar(z.op)) { h("O editor recusou a colagem.", "erro"); return false; }
g("Grupo \"" + u.nome + "\" colado em " + z.instancias.length + " nível(is): " + z.instancias.join(", ") + ". Mudar uma peça do grupo muda todas as cópias (Ctrl+Z desfaz a colagem).");
return z;
}
if (p) return v(p);
var w = this.deps().niveis;
if (!w.length) { h("A obra não tem níveis: crie os níveis (Arquitetura › Níveis) para colar nos pavimentos.", "aviso"); return false; }
var x = '<p style="font-size:12.5px">Grupo <b>' + f(u.nome) + '</b> (no nível ' + f((w.filter(function (y) { return String(y.id) === String(u.nivelId); })[0] || {}).nome || "—") + '). Marque os níveis onde colar:</p>' +
w.map(function (y) { var z = String(y.id) === String(u.nivelId); return '<label style="display:block;font-size:12.5px"><input type="checkbox" data-p10-nivel="' + f(y.id) + '"' + (z ? " disabled" : "") + '> ' + f(y.nome) + " (" + j(y.elevacao) + " m)" + (z ? " — o do grupo" : "") + "</label>"; }).join("");
a.UI.modal("Colar alinhado aos níveis selecionados", x, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Colar", classe: "primary", onClick: function () {
var y = Array.prototype.map.call(document.querySelectorAll("[data-p10-nivel]:checked"), function (z) { return z.getAttribute("data-p10-nivel"); });
a.UI.fecharModal(); v(y);
} }
]);
return true;
},
editarGrupo: function () {
var p = this.estado(), q = a.BimGrupos, r = this; if (!p || !q) return false;
var s = this.grupoDaSelecao(p);
if (!s) { g("Selecione uma peça do grupo."); return false; }
var t = d(p.grupos).filter(function (y) { return y.id === s; })[0], u = t.membros.slice();
function v() {
var y = document.querySelector('[data-p10="grupo-membros"]'); if (!y) return;
y.innerHTML = u.map(function (z) { return '<li>' + f(z) + ' <button class="btn sm ghost" data-p10-tirar="' + f(z) + '">Tirar</button></li>'; }).join("");
}
var w = '<label style="display:block;font-size:12.5px">Nome <input data-p10="grupo-renomear" value="' + f(t.nome) + '" style="width:100%"></label>' +
'<p class="muted" style="font-size:12px">Editar uma peça do grupo — ou a cópia dela em outro nível — muda TODAS as instâncias (' + (t.instancias.length + 1) + ').</p>' +
'<b style="font-size:12.5px">Peças</b><ul data-p10="grupo-membros" style="font-size:12.5px;margin:4px 0"></ul>' +
'<button class="btn sm" data-p10="grupo-por-selecao">Pôr a seleção no grupo</button>';
var x = a.UI.modal("Editar grupo", w, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var y = (document.querySelector('[data-p10="grupo-renomear"]') || {}).value || t.nome;
a.UI.fecharModal();
if (!u.length) { h("O grupo ficaria sem peças: use Desagrupar.", "aviso"); return; }
var z = { op: "grupo", acao: "editar", id: t.id };
if (y !== t.nome) z.nome = y;
if (u.join("|") !== t.membros.join("|")) z.membros = u;
if (z.nome == null && z.membros == null) return;
if (r.enviar(z)) g("Grupo \"" + (z.nome || t.nome) + "\" editado — todas as instâncias acompanham.");
} }
]);
v();
if (x) x.addEventListener("click", function (y) {
var z = y.target.closest ? y.target.closest("[data-p10-tirar],[data-p10=grupo-por-selecao]") : null; if (!z) return;
if (z.getAttribute("data-p10-tirar")) { var A = z.getAttribute("data-p10-tirar"); u = u.filter(function (B) { return B !== A; }); }
else r.selecao().forEach(function (B) { var C = q.deQuem(p, B); if (!C && u.indexOf(B) < 0) u.push(B); });
v();
});
return true;
},
desagrupar: function () {
var p = this.estado(), q = a.BimGrupos, r = this.selecao(); if (!p || !q) return false;
if (!r.length) { g("Selecione a peça do grupo (ou a cópia) a desagrupar."); return false; }
var s = q.opDesagrupar(p, r[0]);
if (!s.ok) { h(s.motivo, "aviso"); return false; }
if (!this.enviar(s.op)) { h("O editor recusou.", "erro"); return false; }
g(s.op.inst ? "A instância " + s.op.inst + " virou peças soltas (não segue mais o grupo)." : "O grupo deixou de existir: as peças e as cópias ficaram soltas.");
return s;
},
dialogoFases: function () {
var p = this.estado(), q = a.BimFases, r = this; if (!q || !a.UI) return false;
var s = q.lista(p), t = s.map(function (I) { return { nome: I, orig: I }; }), u = {}, v = o((p && p.fases && p.fases.demolicao) || {});
var w = !!(p && p.fases && p.fases.reforma), x = w, y = ((p && p.fases && p.fases.pisoManter) || []).map(String), z = y.slice();
var A = ((p && p.ambientes) || []).filter(function (I) { return I && I.id != null; });
var B = this.vista(), C = ["parede", "laje", "pilar", "viga", "escada", "guarda", "cobertura", "forro", "porta", "janela"];
var D = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", cobertura: "Cobertura", forro: "Forro", porta: "Porta", janela: "Janela" };
function E(I) { var J = q.MAPA_DEMOLICAO[I] || (I === "forro" ? q.MAPA_DEMOLICAO["forro:gesso"] : null); return J ? J.codigo : ""; }
function F() {
return '<table class="tbl" data-p10="tab-fases"><thead><tr><th>#</th><th>Fase (na ordem do tempo)</th><th></th></tr></thead><tbody>' +
t.map(function (I, J) { return '<tr><td>' + (J + 1) + '</td><td><input data-p10-fase="' + J + '" value="' + f(I.nome) + '"></td><td>' + (J > 0 ? '<button class="btn sm ghost" data-p10-combinar="' + J + '">Combinar com a anterior</button>' : "") + "</td></tr>"; }).join("") +
'</tbody></table><button class="btn sm" data-p10="fase-nova">Nova fase (no fim)</button>' +
'<p style="font-size:12.5px;margin-top:10px"><b>Vista</b> — fase <select data-p10="fase-vista">' + t.map(function (I) { return '<option' + (I.orig === r.fase(p) ? " selected" : "") + ">" + f(I.nome) + "</option>"; }).join("") + "</select> · filtro <select data-p10=\"filtro-vista\">" +
q.FILTROS.map(function (I) { return '<option value="' + I.id + '"' + (I.id === B.filtro ? " selected" : "") + ">" + f(I.nome) + "</option>"; }).join("") + "</select></p>" +
'<p style="font-size:12.5px;margin:10px 0 4px"><label><input type="checkbox" data-p10="reforma"' + (x ? " checked" : "") + '> <b>Projeto de reforma</b></label> — peça sem fase marcada vale <b>Existente</b> (nos demais projetos vale Nova) e todo piso vira "remover piso existente + piso novo".</p>' +
(x && A.length ? '<table class="tbl"><thead><tr><th>Ambiente</th><th>Remover o piso existente</th></tr></thead><tbody>' + A.map(function (I) { return "<tr><td>" + f(I.nome || "Ambiente") + '</td><td><input type="checkbox" data-p10-piso="' + f(String(I.id)) + '"' + (z.indexOf(String(I.id)) < 0 ? " checked" : "") + "></td></tr>"; }).join("") + "</tbody></table>" : "") +
'<p style="font-size:12.5px;margin:10px 0 4px"><b>Demolição</b> — a composição SINAPI de cada categoria (vazio = a do mapa; sem composição, a linha sai PENDENTE):</p>' +
'<table class="tbl"><tbody>' + C.map(function (I) { return "<tr><td>" + D[I] + '</td><td><input data-p10-dem="' + I + '" value="' + f(v[I] || "") + '" placeholder="' + f(E(I) || "sem composição no mapa") + '" style="width:120px"></td></tr>'; }).join("") + "</tbody></table>";
}
function G() {
Array.prototype.forEach.call(document.querySelectorAll("[data-p10-fase]"), function (J) { var K = +J.getAttribute("data-p10-fase"); if (t[K]) t[K].nome = J.value.trim(); });
var I = document.querySelector('[data-p10="reforma"]'); if (I) x = !!I.checked;
Array.prototype.forEach.call(document.querySelectorAll("[data-p10-piso]"), function (J) { var K = J.getAttribute("data-p10-piso"), L = z.indexOf(K); if (J.checked && L >= 0) z.splice(L, 1); else if (!J.checked && L < 0) z.push(K); });
}
var H = a.UI.modal("Fases", '<div data-p10="fases-corpo">' + F() + "</div>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
G();
t.forEach(function (Q) { if (Q.orig && Q.orig !== Q.nome) u[Q.orig] = Q.nome; });
var I = {};
Array.prototype.forEach.call(document.querySelectorAll("[data-p10-dem]"), function (Q) { var R = Q.getAttribute("data-p10-dem"), S = Q.value.trim(); if (S) I[R] = S; else if (v[R]) I[R] = null; });
var J = (document.querySelector('[data-p10="fase-vista"]') || {}).value, K = (document.querySelector('[data-p10="filtro-vista"]') || {}).value;
var L = x !== w, M = JSON.stringify(z.slice().sort()) !== JSON.stringify(y.slice().sort());
var N = { renomear: u, demolicao: I };
if (L) N.reforma = x;
if (M) N.pisoManter = z;
var O = q.opFases(t.map(function (Q) { return Q.nome; }), N);
if (!O.ok) { h(O.motivo, "erro"); return; }
a.UI.fecharModal();
var P = JSON.stringify(O.op.lista) !== JSON.stringify(s) || O.op.renomear || O.op.demolicao || L || M;
if (P && !r.enviar(O.op)) { h("O editor recusou as fases.", "erro"); return; }
r.definirVista({ fase: J || null, filtro: K || B.filtro });
g("Fases: " + O.op.lista.join(" → ") + ". Vista na fase \"" + r.fase() + "\", " + q.filtro(r.vista().filtro).nome + ".");
} }
]);
if (H) H.addEventListener("click", function (I) {
var J = I.target.closest ? I.target.closest("[data-p10=reforma]") : null;
if (J) { G(); var K = document.querySelector('[data-p10="fases-corpo"]'); if (K) K.innerHTML = F(); return; }
var L = I.target.closest ? I.target.closest("[data-p10-combinar],[data-p10=fase-nova]") : null; if (!L) return;
G();
if (L.getAttribute("data-p10") === "fase-nova") { var M = t.length + 1, N = "Fase " + M; while (t.some(function (W) { return W.nome === N; })) N = "Fase " + (++M); t.push({ nome: N, orig: null }); }
else {
var O = +L.getAttribute("data-p10-combinar"), P = t[O], Q = t[O - 1];
if (x && t.length <= 2) { h("Projeto de reforma precisa de pelo menos duas fases (Existente e Construção nova): combinando, some a diferença entre construir, demolir e existente.", "erro"); return; }
var R = 0; try { if (P && P.orig) q.pecas(p, r.deps()).forEach(function (W) { if (q.criadaDe(W.el, s) === P.orig || q.demolidaDe(W.el, s) === P.orig) R++; }); } catch (W) { R = 0; }
if (R && typeof a.confirm === "function" && !a.confirm("Combinar \"" + P.nome + "\" com \"" + Q.nome + "\"?\n\n" + R + " peça(s) passam para \"" + Q.nome + "\" e a diferença entre as duas fases deixa de existir nas plantas e no orçamento.")) return;
var S = O, T = P, U = Q; if (T.orig) u[T.orig] = U.orig || U.nome; t.splice(S, 1); }
var V = document.querySelector('[data-p10="fases-corpo"]'); if (V) V.innerHTML = F();
});
return true;
},
dialogoFiltro: function () {
var p = a.BimFases, q = this, r = this.estado(); if (!p || !a.UI) return false;
var s = this.vista();
var t = '<p style="font-size:12.5px">Fase da vista <select data-p10="fase-vista">' + p.lista(r).map(function (v) { return "<option" + (v === q.fase(r) ? " selected" : "") + ">" + f(v) + "</option>"; }).join("") + "</select></p>" +
p.FILTROS.map(function (v) { return '<label style="display:block;font-size:12.5px"><input type="radio" name="p10-filtro" data-p10-filtro="' + v.id + '"' + (v.id === s.filtro ? " checked" : "") + "> " + f(v.nome) + "</label>"; }).join("") +
'<p class="muted" style="font-size:12px">Existente em meio-tom, demolido tracejado e translúcido (Gerenciar › Fases). A planta 2D segue a cena.</p>';
var u = a.UI.modal("Filtro de fase", t, [{ texto: "Fechar", classe: "primary", onClick: function () { a.UI.fecharModal(); } }]);
if (a.UI.modalConsulta) a.UI.modalConsulta();
if (u) u.addEventListener("change", function () {
var v = document.querySelector("[data-p10-filtro]:checked"), w = (document.querySelector('[data-p10="fase-vista"]') || {}).value;
q.definirVista({ filtro: v ? v.getAttribute("data-p10-filtro") : s.filtro, fase: w || null });
g("Filtro de fase: " + p.filtro(q.vista().filtro).nome + " na fase \"" + q.fase() + "\".");
});
return true;
},
definirVista: function (p) {
var q = this.vista();
if (p && p.fase !== undefined) q.fase = p.fase;
if (p && p.filtro) q.filtro = a.BimFases ? a.BimFases.filtro(p.filtro).id : p.filtro;
if (p && (p.fase !== undefined || p.filtro || p.modo !== undefined || p.realce !== undefined)) {
q.realce = p.realce !== undefined ? !!p.realce : false;
q.modo = p.modo !== undefined ? p.modo : null;
var r = a.BimApresentacao, s = this.estado();
if (q.modo == null && r && s) q.modo = r.modoDaVista(s, this.fase(s), q.filtro, q.realce);
}
var t = JSON.stringify(q.escolha || {});
if (p && p.escolha) Object.keys(p.escolha).forEach(function (v) { q.escolha[v] = p.escolha[v]; });
m(q);
if (JSON.stringify(q.escolha || {}) !== t) { try { var u = c(); if (u && u.editarReconstruir) u.editarReconstruir(); } catch (v) {} }
if (this._3d) this._3d.refazer();
this._replantar();
try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (v) {}
try { if (typeof a.dispatchEvent === "function" && typeof a.CustomEvent === "function") a.dispatchEvent(new a.CustomEvent("bim:p10-vista", { detail: { modo: q.modo, fase: this.fase(), filtro: q.filtro } })); } catch (v) {}
return q;
},
_replantar: function () {
var p = a.Bim2D; if (!p || !p.plantasAbertas) return 0;
var q = 0;
try { if (p.mudou) p.mudou(); } catch (r) {}
try {
p.plantasAbertas().forEach(function (r) {
var s = p._cache && p._cache[r]; if (!s) return;
if (p.visivel(r)) { var t = s.vb ? JSON.parse(JSON.stringify(s.vb)) : null; if (p.redesenhar(r, true) && t && p._aplicarVb) p._aplicarVb(r, t); q++; }
else if (p.sujar) p.sujar(r); else s.sujo = true;
});
} catch (r) {}
return q;
},
definirModo: function (p) {
var q = a.BimApresentacao, r = this.estado();
if (!q || !r || !q.temFases(r)) return null;
var s = q.modoVista(r, p); if (!s) return null;
return this.definirVista({ fase: s.fase, filtro: s.filtro, realce: s.realce, modo: s.modo });
},
modo: function () { return this.vista().modo || null; },
propsVista: function (p) {
var q = a.BimFases; if (!b() || !q || !p || !Array.isArray(p.secoes)) return p;
var r = this, s = this.estado(), t = this.vista();
p.secoes.push({ nome: "Fases", params: [
{ id: "p10-fase", rotulo: "Fase", tipo: "lista", valor: this.fase(s), opcoes: q.lista(s).map(function (v) { return { id: v, rotulo: v }; }) },
{ id: "p10-filtro", rotulo: "Filtro da fase", tipo: "lista", valor: t.filtro, opcoes: q.FILTROS.map(function (v) { return { id: v.id, rotulo: v.nome }; }) }
] });
var u = p.onMudar;
p.onMudar = function (v, w) {
if (v === "p10-fase") { r.definirVista({ fase: w }); return a.Gestao && a.Gestao._bimPropsVista ? a.Gestao._bimPropsVista() : p; }
if (v === "p10-filtro") { r.definirVista({ filtro: w }); return a.Gestao && a.Gestao._bimPropsVista ? a.Gestao._bimPropsVista() : p; }
return u ? u(v, w) : p;
};
return p;
},
dialogoOpcoes: function () {
var p = a.BimOpcoes, q = this; if (!p || !a.UI) return false;
function r() {
var u = q.estado(), v = d(u && u.opcoes && u.opcoes.conjuntos), w = q.vista(), x = [];
var y = '<p style="font-size:12.5px"><input data-p10="conj-nome" placeholder="Nome do conjunto (ex.: Cozinha)"> <button class="btn sm" data-p10="conj-novo">Novo conjunto</button></p>';
if (!v.length) y += '<p class="muted" style="font-size:12.5px">Nenhum conjunto de opções. O que está fora de opção é o modelo principal.</p>';
v.forEach(function (A) {
var B = w.escolha[A.id] || A.principal;
y += '<div style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:6px 0" data-p10-conj="' + f(A.id) + '"><b>' + f(A.nome) + '</b> <button class="btn sm ghost" data-p10-acao="opcao-nova" data-p10-id="' + f(A.id) + '">Nova opção</button> <button class="btn sm ghost" data-p10-acao="aceitar" data-p10-id="' + f(A.id) + '">Aceitar principal</button> <button class="btn sm ghost" data-p10-acao="apagar" data-p10-id="' + f(A.id) + '">Apagar conjunto</button>' +
'<table class="tbl"><tbody>' + A.opcoes.map(function (C) {
x.push({ id: C.id, nome: A.nome + " : " + C.nome });
return '<tr data-p10-op="' + f(C.id) + '"><td>' + f(C.nome) + (C.principal ? " <b>(principal)</b>" : "") + '</td><td>' + C.ids.length + ' peça(s)</td><td>' +
'<label><input type="radio" name="p10-vis-' + f(A.id) + '" data-p10-vis="' + f(C.id) + '" data-p10-conjv="' + f(A.id) + '"' + (B === C.id ? " checked" : "") + '> mostrar</label> ' +
(C.principal ? "" : '<button class="btn sm ghost" data-p10-acao="principal" data-p10-id="' + f(C.id) + '">Tornar principal</button> ') +
'<button class="btn sm ghost" data-p10-acao="incluir" data-p10-id="' + f(C.id) + '">Pôr a seleção</button> <button class="btn sm ghost" data-p10-acao="apagar" data-p10-id="' + f(C.id) + '">Apagar</button></td></tr>';
}).join("") + "</tbody></table></div>";
});
y += '<p style="font-size:12.5px"><button class="btn sm ghost" data-p10-acao="retirar">Tirar a seleção das opções</button></p>';
if (x.length >= 2) {
var z = function (A, B) { return '<select data-p10="cmp-' + A + '">' + x.map(function (C, D) { return '<option value="' + f(C.id) + '"' + (D === B ? " selected" : "") + ">" + f(C.nome) + "</option>"; }).join("") + "</select>"; };
y += '<p style="font-size:12.5px;margin-top:8px"><b>Orçamento por opção</b> — ' + z("a", 0) + " × " + z("b", 1) + ' <button class="btn sm primary" data-p10="comparar">Comparar</button></p><div data-p10="comparacao"></div>';
}
return y;
}
var s = a.UI.modal("Opções de projeto", '<div data-p10="opcoes-corpo" data-modal-largo="1">' + r() + "</div>", [{ texto: "Fechar", classe: "primary", onClick: function () { a.UI.fecharModal(); } }]);
if (a.UI.modalConsulta) a.UI.modalConsulta();
function t() { var u = document.querySelector('[data-p10="opcoes-corpo"]'); if (u) u.innerHTML = r(); }
if (s) {
s.addEventListener("click", function (u) {
var v = u.target.closest ? u.target.closest("[data-p10-acao],[data-p10=conj-novo],[data-p10=comparar]") : null; if (!v) return;
var w = q.estado(), x = v.getAttribute("data-p10-acao"), y = v.getAttribute("data-p10-id"), z = null;
if (v.getAttribute("data-p10") === "conj-novo") z = p.opConjunto(w, (document.querySelector('[data-p10="conj-nome"]') || {}).value || "Conjunto");
else if (v.getAttribute("data-p10") === "comparar") { q.comparar((document.querySelector('[data-p10="cmp-a"]') || {}).value, (document.querySelector('[data-p10="cmp-b"]') || {}).value); return; }
else if (x === "opcao-nova") z = p.opOpcao(w, y, "");
else if (x === "incluir") z = p.opIncluir(w, y, q.selecao());
else if (x === "retirar") { var A = q.selecao(); z = A.length ? { ok: true, op: { op: "opcoes", acao: "retirar", ids: A } } : { ok: false, motivo: "Selecione as peças." }; }
else if (x) z = { ok: true, op: { op: "opcoes", acao: x, id: y } };
if (!z) return;
if (!z.ok) { h(z.motivo, "aviso"); return; }
if (!q.enviar(z.op)) { h("O editor recusou.", "erro"); return; }
t(); if (q._3d) q._3d.refazer();
});
s.addEventListener("change", function (u) {
var v = u.target; if (!v.getAttribute || !v.getAttribute("data-p10-vis")) return;
var w = {}; w[v.getAttribute("data-p10-conjv")] = v.getAttribute("data-p10-vis");
q.definirVista({ escolha: w });
g("Opção visível: " + v.getAttribute("data-p10-vis") + ".");
});
}
return true;
},
comparar: function (p, q) {
var r = a.BimOpcoes, s = a.OrcModeloUI, t = this.estado(), u = document.querySelector('[data-p10="comparacao"]');
var v = s && s.base ? s.base() : null;
if (!v) { if (u) u.innerHTML = '<p style="font-size:12.5px;color:var(--amarelo,#b45309)">Carregue a base SINAPI em Quantitativos › Orçamento do modelo para comparar o custo das opções.</p>'; return null; }
var w = s.opcoes ? s.opcoes() : {}, x = r.comparar(t, p, q, this.deps().avaliarFam, v, w);
if (!u) return x;
if (!x.ok) { u.innerHTML = '<p style="font-size:12.5px">' + f(x.motivo) + "</p>"; return x; }
u.innerHTML = '<table class="tbl" data-p10="tab-comparar"><thead><tr><th></th><th>' + f(x.a.nome) + "</th><th>" + f(x.b.nome) + "</th></tr></thead><tbody>" +
'<tr><td>Custo direto</td><td data-p10="total-a">' + i(x.a.total) + '</td><td data-p10="total-b">' + i(x.b.total) + "</td></tr>" +
"<tr><td>MO / MAT / EQ</td><td>" + i(x.a.mo) + " / " + i(x.a.mat) + " / " + i(x.a.eq) + "</td><td>" + i(x.b.mo) + " / " + i(x.b.mat) + " / " + i(x.b.eq) + "</td></tr>" +
'<tr><td>Diferença (B − A)</td><td colspan="2" data-p10="diferenca">' + i(x.diferenca) + "</td></tr></tbody></table>" +
(x.linhas.length ? '<table class="tbl"><thead><tr><th>Código</th><th>Descrição</th><th>Qtd A</th><th>Qtd B</th><th>Dif.</th></tr></thead><tbody>' + x.linhas.map(function (y) { return "<tr><td>" + f(y.codigo) + "</td><td>" + f(String(y.descricao).slice(0, 60)) + "</td><td>" + j(y.qa) + "</td><td>" + j(y.qb) + "</td><td>" + i(y.dif) + "</td></tr>"; }).join("") + "</tbody></table>" : "");
return x;
},
selecionarIds: function (p) {
var q = c(); if (!q || !p.length) return false;
try { var r = q.precisao ? q.precisao() : null; if (r) r.selecionar(p); } catch (s) {}
try { if (q._selecionarUid) q._selecionarUid("edit:" + p[0]); } catch (s) {}
return true;
},
dialogoSelecionarId: function (p) {
var q = a.BimGerenciar, r = this; if (!q) return false;
function s(t) {
var u = q.selecionarPorId(r.estado(), t, r.deps());
if (!u.ok) { h(u.motivo, "aviso"); g(u.motivo); return u; }
r.selecionarIds(u.ids);
g("Selecionado: " + u.ids.join(", ") + (u.naoAchados.length ? " — não achei: " + u.naoAchados.join(", ") : "") + ".");
return u;
}
if (p != null) return s(p);
a.UI.modal("Selecionar por ID", '<label style="display:block;font-size:12.5px">ID, Marca ou IfcGUID (vários: separe por vírgula) <input data-p10="id-texto" style="width:100%"></label>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Selecionar", classe: "primary", onClick: function () { var t = (document.querySelector('[data-p10="id-texto"]') || {}).value; a.UI.fecharModal(); s(t); } }
]);
return true;
},
dialogoLocalizar: function () {
var p = a.BimGerenciar, q = this; if (!p) return false;
var r = null;
function s() {
var v = function (w) { return document.querySelector('[data-p10="' + w + '"]'); };
return { procurar: (v("loc-procurar") || {}).value || "", substituir: (v("loc-substituir") || {}).value, maiusculas: !!(v("loc-mai") || {}).checked, inteira: !!(v("loc-int") || {}).checked,
ids: (v("loc-sel") || {}).checked ? q.selecao() : null };
}
var t = '<label style="display:block;font-size:12.5px">Localizar <input data-p10="loc-procurar" style="width:100%"></label>' +
'<label style="display:block;font-size:12.5px">Substituir por <input data-p10="loc-substituir" style="width:100%"></label>' +
'<label style="font-size:12.5px"><input type="checkbox" data-p10="loc-mai"> diferenciar maiúsculas</label> <label style="font-size:12.5px"><input type="checkbox" data-p10="loc-int"> palavra inteira</label> <label style="font-size:12.5px"><input type="checkbox" data-p10="loc-sel"> só na seleção</label>' +
'<p><button class="btn sm" data-p10="loc-buscar">Localizar</button></p><div data-p10="loc-achados"></div>';
var u = a.UI.modal("Localizar e substituir", t, [
{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Substituir tudo", classe: "primary", onClick: function () {
var v = p.localizarSubstituir(q.estado(), q.deps(), s());
if (!v.op) { h(v.motivo || "Nada a trocar.", "aviso"); return; }
a.UI.fecharModal();
if (q.enviar(v.op)) g("Trocado em " + v.n + " parâmetro(s)" + (v.pulados.length ? " (" + v.pulados.length + " ficou(aram): " + v.pulados[0].motivo + ")" : "") + " — Ctrl+Z desfaz a troca inteira.");
} }
]);
if (u) u.addEventListener("click", function (v) {
var w = v.target.closest ? v.target.closest("[data-p10=loc-buscar]") : null; if (!w) return;
var x = s(); delete x.substituir;
r = p.localizarSubstituir(q.estado(), q.deps(), x);
var y = document.querySelector('[data-p10="loc-achados"]'); if (!y) return;
y.innerHTML = !r.ok ? '<p style="font-size:12.5px">' + f(r.motivo) + "</p>" :
'<table class="tbl" data-p10="tab-achados"><thead><tr><th>Peça</th><th>Parâmetro</th><th>Valor</th></tr></thead><tbody>' + r.achados.map(function (z) { return "<tr><td>" + f(z.id) + "</td><td>" + f(z.nome) + (z.leitura ? " (calculado)" : "") + "</td><td>" + f(z.antes) + "</td></tr>"; }).join("") + "</tbody></table>";
});
return true;
},
dialogoAdvertencias: function () {
var p = a.BimGerenciar, q = this; if (!p) return null;
var r = p.advertencias(this.estado(), this.deps());
var s = !r.length ? '<p style="font-size:12.5px" data-p10="sem-advertencias">Nenhuma advertência no modelo.</p>' :
'<p style="font-size:12.5px">' + r.length + ' advertência(s).</p><table class="tbl" data-p10="tab-advertencias"><thead><tr><th>Origem</th><th>Advertência</th><th></th></tr></thead><tbody>' +
r.map(function (u, v) { return '<tr data-p10-adv="' + v + '"><td>' + f(u.origem) + "</td><td>" + f(u.texto) + "</td><td>" + (u.ids.length ? '<button class="btn sm ghost" data-p10-selecionar="' + v + '">Selecionar</button>' : "") + "</td></tr>"; }).join("") + "</tbody></table>";
var t = a.UI.modal("Revisar advertências", s, [{ texto: "Fechar", classe: "primary", onClick: function () { a.UI.fecharModal(); } }]);
if (a.UI.modalConsulta) a.UI.modalConsulta();
if (t) t.addEventListener("click", function (u) {
var v = u.target.closest ? u.target.closest("[data-p10-selecionar]") : null; if (!v) return;
var w = r[+v.getAttribute("data-p10-selecionar")]; if (!w) return;
a.UI.fecharModal(); q.selecionarIds(w.ids); g("Selecionado: " + w.ids.join(", ") + " — " + w.texto);
});
return r;
},
dialogoLimpar: function () {
var p = a.BimGerenciar, q = this; if (!p) return null;
var r = p.limparNaoUtilizados(this.estado(), this.deps());
if (!r.itens.length) { g("Nada a limpar: todo tipo do projeto tem instância e todo grupo tem peça."); h("Nada a limpar.", "info"); return r; }
var s = '<p style="font-size:12.5px">Sem uso no modelo:</p><ul data-p10="limpar-itens" style="font-size:12.5px">' + r.itens.map(function (t) { return "<li>" + (t.tipo === "grupo" ? "Grupo" : "Tipo (" + f(t.categoria) + ")") + ": " + f(t.nome || t.id) + "</li>"; }).join("") + "</ul>";
a.UI.modal("Limpar não utilizados", s, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Limpar", classe: "primary", onClick: function () { a.UI.fecharModal(); if (q.enviar(r.op)) g(r.itens.length + " item(ns) sem uso tirado(s) (Ctrl+Z volta)."); } }
]);
return r;
},
_chaveVI: function () { var p = this._G || a.Gestao, q = a.BimGerenciar; return q ? q.chaveVistaInicial(p && p._bimSel) : null; },
dialogoVistaInicial: function () {
var p = this._G || a.Gestao, q = this; if (!p || !p._bimVxEst) return false;
var r = [{ id: "3d", nome: "{3D}" }].concat(d(p._bimVxEst().lista).filter(function (t) { return t.tipo !== "delim"; }).map(function (t) { return { id: t.id, nome: t.nome }; }));
var s = null; try { s = a.localStorage.getItem(this._chaveVI()); } catch (t) {}
a.UI.modal("Vista inicial", '<label style="font-size:12.5px">Abrir primeiro <select data-p10="vista-inicial">' + r.map(function (t) { return '<option value="' + f(t.id) + '"' + (t.id === s ? " selected" : "") + ">" + f(t.nome) + "</option>"; }).join("") + "</select></label>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var t = (document.querySelector('[data-p10="vista-inicial"]') || {}).value || "3d";
a.UI.fecharModal();
try { a.localStorage.setItem(q._chaveVI(), t); } catch (u) {}
g("Vista inicial desta obra: " + (r.filter(function (u) { return u.id === t; })[0] || {}).nome + ".");
} }
]);
return true;
},
aplicarVistaInicial: function () {
var p = this._G || a.Gestao, q = null; if (!p || !p._bimVxAtivar) return false;
try { q = a.localStorage.getItem(this._chaveVI()); } catch (r) {}
if (!q || q === "3d" || !p._bimVxAchar || !p._bimVxAchar(q)) return false;
p._bimVxAtivar(q); return true;
},
montar3d: function (p) {
if (!b() || !p || !p.THREE) return null;
var q = p.THREE, r = this, s = new q.Group(), t = {}, u = { st: null, mo: null };
s.name = "p10-fases"; p.scene.add(s);
function v() { s.children.slice().forEach(function (A) { s.remove(A); if (A.geometry) A.geometry.dispose(); }); }
function w(A, B) {
var C = A.uuid + "|" + (B.meioTom ? "m" : "") + "|" + B.opacidade + "|" + (B.tinta || "");
if (t[C]) return t[C];
var D = A.clone();
if (B.meioTom && D.color) D.color.lerp(new q.Color(1, 1, 1), 0.55);
if (B.tinta === "demolir") { if (D.color) D.color.lerp(new q.Color(0xe53935), 0.7); if (D.emissive) { D.emissive.setHex(0xd32f2f); D.emissiveIntensity = 0.75; } }
if (B.tinta === "novo") { if (D.color) D.color.lerp(new q.Color(0x1faa5c), 0.4); if (D.emissive) { D.emissive.setHex(0x16a34a); D.emissiveIntensity = 0.32; } }
if (B.opacidade < 1) { D.transparent = true; D.opacity = B.opacidade; D.depthWrite = false; }
return (t[C] = D);
}
var x = {
tracejada: new q.LineDashedMaterial({ color: 0x404040, dashSize: 0.18, gapSize: 0.12, transparent: true, opacity: 0.95 }),
"traco-ponto": new q.LineDashedMaterial({ color: 0x404040, dashSize: 0.3, gapSize: 0.08, transparent: true, opacity: 0.9 }),
"tracejada-obra": new q.LineDashedMaterial({ color: 0xb71c1c, dashSize: 0.2, gapSize: 0.1, transparent: true, opacity: 1 })
};
function y(A, B) {
u.st = A; u.mo = B; v();
if (!B || !B.grupo) return { n: 0 };
var C = a.BimFases, D = a.BimOpcoes, E = a.BimApresentacao, F = r.vista();
var G = !!(C && A && C.faseado(A)), H = !!(D && A && A.opcoes && d(A.opcoes.conjuntos).length);
var I = !!(G && E && F.modo === "comparar"), J = I ? E.lados(A, r.deps()) : null;
var K = G && E && E.herdeiros ? E.herdeiros(A) : {};
var L = !!(F.realce && F.modo === "obra");
var M = F.modo === "livre";
var N = G && !I && !M ? C.graficosModelo(A, r.fase(A), F.filtro, r.deps()) : null;
var O = {};
if (H) ["caixas", "coberturas", "familias", "volumes", "forros"].forEach(function (R) { d(A[R]).forEach(function (S) { if (S && S.id != null) O[String(S.id)] = S; }); });
var P = { ocultas: 0, meioTom: 0, tracejadas: 0, realcadas: 0, mudou: 0 };
var Q = p.oculta || function () { return false; };
try { if (B.grupo.parent) B.grupo.parent.updateMatrixWorld(true); } catch (R) {}
B.grupo.children.forEach(function (R) {
if (!R.isMesh) return;
if (R.userData._p10orig) { R.material = R.userData._p10orig; delete R.userData._p10orig; }
var S = R.userData, T = !!S._p10oculta, U = S._p10base;
if (T) {
delete S._p10oculta; delete S._p10base;
if ((U !== false || R.visible !== false) && !Q(R) && (S._selOc !== 1 || (r._forc && a.BimModeloVista && a.BimModeloVista._semTemp > 0))) R.visible = true;
}
delete R.userData._fase; delete R.userData._p10lado;
var V = String(R.userData.expressID), W = N ? (N.porId[V] || (K[V] ? E.daMae(N.porId, K, V) : null)) : null;
var X = !H || !O[V] || D.visivel(O[V], A, F.escolha);
var Y = J ? J.porId[V] : null;
if (!X || (W && !W.visivel) || (Y && !Y.a && !Y.d)) { S._p10oculta = true; S._p10base = R.visible !== false || (T ? U !== false : (S._selOc === 1 || Q(R))); R.visible = false; P.ocultas++; if (!T) P.mudou++; return; }
if (T) P.mudou++;
if (Y) { R.userData._p10lado = Y; return; }
if (W && L && W.visivel) {
if (W.status === "demolido") W = { visivel: true, status: W.status, meioTom: false, linha: "tracejada-obra", opacidade: 0.6, tinta: "demolir" };
else if (W.status === "novo") W = { visivel: true, status: W.status, meioTom: false, linha: "continua", opacidade: 1, tinta: "novo" };
}
if (!W || (!W.meioTom && W.opacidade >= 1 && W.linha === "continua" && !W.tinta)) return;
R.userData._p10orig = R.material;
R.material = w(R.material, W);
R.userData._fase = W.status;
if (W.meioTom) P.meioTom++;
if (W.tinta) P.realcadas++;
if (x[W.linha] && R.geometry && !R.userData.revest) {
var Z = new q.LineSegments(new q.EdgesGeometry(R.geometry, 25), x[W.linha]);
Z.applyMatrix4(R.matrixWorld); Z.computeLineDistances(); Z.userData.p10 = V; Z.renderOrder = 3;
s.add(Z); P.tracejadas++;
}
});
r._ult3d = P;
return P;
}
var z = {
aposRebuild: function (A, B) {
var C = null;
try { C = y(A, B); } catch (D) { C = null; }
try { if (a.BimApresentacaoUI && a.BimApresentacaoUI.aoRebuild) a.BimApresentacaoUI.aoRebuild(); } catch (D) {}
return C;
},
refazer: function () { var A = u.mo ? z.aposRebuild(u.st, u.mo) : null; if (A && A.mudou && p.refoco) { try { p.refoco(); } catch (B) {} } return A; },
soGraficos: function () { try { return u.mo ? y(u.st, u.mo) : null; } catch (A) { return null; } },
info: function () { return r._ult3d || null; },
grupo: s
};
this._3d = z;
return z;
}
};
function o(p) { return p == null ? p : JSON.parse(JSON.stringify(p)); }
if (a.BimOpcoes) a.BimOpcoes.escolhaVista = function () { return n.vista().escolha; };
a.BimP10UI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
