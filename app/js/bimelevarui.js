/*RA:bb9eb422e981ce908aff48bb84941663:78f39520c766889b9b692bbab818a661*/
(function (a) {
"use strict";
function b() { return a.BIM || null; }
function c() { return a.BimElevar || null; }
function d(k) { return Array.isArray(k) ? k : []; }
function e(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[l]; }); }
function f(k) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(k); } catch (l) {} }
function g(k, l) { try { if (a.UI && a.UI.toast) a.UI.toast(k, l || "info"); } catch (m) {} }
var h = "‹vários›";
var i = { parede: 1, pilar: 1, escada: 1, laje: 1, viga: 1, cobertura: 1 };
var j = {
_G: null, _seq: 0, _ultimo: null, _tecla: "", _teclaT: 0, _ouvindo: false,
estado: function () { var k = b(), l = null; try { l = k && k.editarEstado ? k.editarEstado() : null; } catch (m) { l = null; } return l ? l.estado : null; },
niveis: function () {
try { var k = a.BimArqUI; return k && k.niveis ? k.niveis().map(function (l) { return { id: String(l.id), nome: l.nome, elevacao: +l.elevacao || 0 }; }) : []; } catch (l) { return []; }
},
novoId: function (k) { j._seq++; return (k || "l") + "elv" + Date.now().toString(36) + j._seq; },
selecao: function () {
var k = b(), l = [], m = {};
function n(s) { s = String(s).replace(/^edit:/, ""); if (!m[s]) { m[s] = 1; l.push(s); } }
try { var o = k && k.precisao ? k.precisao() : null; if (o && o.selecao) o.selecao().forEach(n); } catch (s) {}
try { var p = k && k.selecao ? k.selecao().uids : []; d(p).forEach(function (s) { if (/^edit:/.test(String(s))) n(s); }); } catch (s) {}
if (!l.length) { var q = this._G || a.Gestao, r = q && q._bimSelecao && q._bimSelecao.uid; if (r && /^edit:/.test(r)) n(r); }
return l;
},
prontasParciais: function (k, l) {
var m = {}, n = {}, o = [];
l.forEach(function (p) { m[String(p)] = 1; });
d(k && k.caixas).forEach(function (p) { if (p && p.pronta != null) { var q = String(p.pronta); (n[q] = n[q] || []).push(String(p.id)); } });
Object.keys(n).forEach(function (p) {
var q = n[p].filter(function (s) { return m[s]; }).length;
if (q && q < n[p].length) { var r = d(k.caixas).filter(function (s) { return String(s.id) === n[p][0]; })[0]; o.push({ chave: p, nome: (r && (r.prontaNome || (r.metal && r.metal.prontaNome))) || "peça pronta", ids: n[p], nSel: q }); }
});
return o;
},
expandirProntas: function (k, l) {
var m = l.slice(), n = {}; m.forEach(function (o) { n[o] = 1; });
this.prontasParciais(k, l).forEach(function (o) { o.ids.forEach(function (p) { if (!n[p]) { n[p] = 1; m.push(p); } }); });
return m;
},
planejar: function (k, l, m) {
var n = c(), o = this.estado(); l = l || {};
if (!n || !o) return { ok: false, erro: "O editor do modelo não está aberto." };
m = m || this.selecao();
if (!m.length) return { ok: false, erro: "Selecione as peças (clique; Ctrl+clique soma) e use Elevar." };
if (l.prontaInteira) m = this.expandirProntas(o, m);
var p;
if (k === "delta") { var q = typeof l.dy === "number" ? { ok: true, valor: l.dy } : n.lerMetros(l.dy); if (!q.ok) return { ok: false, erro: q.erro }; p = n.planoDelta(o, m, q.valor); }
else if (k === "nivel") { var r = l.desloc == null || l.desloc === "" ? { ok: true, valor: 0 } : (typeof l.desloc === "number" ? { ok: true, valor: l.desloc } : n.lerMetros(l.desloc)); if (!r.ok) return { ok: false, erro: r.erro }; p = n.planoNivel(o, m, l.nivel, { ref: l.ref, desloc: r.valor, niveis: this.niveis() }); }
else if (k === "apoio") p = n.planoApoio(o, m);
else if (k === "campo") p = n.planoCampo(o, m, l.campo, l.bruto, this.niveis());
else return { ok: false, erro: "Modo desconhecido." };
return { ok: !!p.ok, plano: p, ids: m, st: o, erro: p.ok ? null : p.erro };
},
gravar: function (k, l, m) {
m = m || {};
var n = this.planejar(k, l, m.ids), o = c(), p = b();
if (!n.ok) { f(n.erro); this._ultimo = { ok: false, erro: n.erro, plano: n.plano || null }; return this._ultimo; }
var q = a.BimVinculosUI, r = !!(l && l.solto) || (q && (!q.ligado() || q.sozinho(m.evento)));
var s = o.opFinal(n.st, n.plano, { solto: r, novoId: this.novoId, pedido: m.pedido || "Elevar", nome: null });
if (!s.op || !p || !p.editarLote || !p.editarLote(s.op)) { var t = "O editor recusou a mudança."; f(t); this._ultimo = { ok: false, erro: t }; return this._ultimo; }
var u = n.plano.resumo + (r && q && q.ligado() ? " (Alt: só a seleção)" : "");
var v = q && q.falar ? q.falar(s.res, u, function (w) { if (s.res && s.res.avisos.length) g(w, "aviso"); }) : u + " (Ctrl+Z desfaz).";
if (!q) f(v);
this._ultimo = { ok: true, plano: n.plano, op: s.op, res: s.res, texto: v, solto: r };
return this._ultimo;
},
abrir: function () {
var k = a.UI, l = a.document, m = this, n = this.estado(), o = c();
if (!o || !n) { f("Abra o editor do modelo para elevar peças."); return false; }
var p = this.selecao();
if (!p.length) { f("Elevar: selecione as peças (clique; Ctrl+clique soma) e chame Elevar (EL)."); g("Selecione as peças que vão subir ou descer.", "aviso"); return false; }
if (!k || !k.modal) return false;
var q = o.campos(n, p, this.niveis()), r = this.niveis(), s = this.prontasParciais(n, p);
var t = p.length, u = q && isFinite(q.menorBase) ? "base " + (q.base !== undefined ? o.br(q.base) + " m" : "de " + o.br(q.menorBase) + " m (várias cotas)") + (q.topo !== undefined && q.topo != null ? " · topo " + o.br(q.topo) + " m" : "") : "";
var v = r.map(function (D) { return '<option value="' + e(D.id) + '">' + e(D.nome) + " (" + o.sinal(D.elevacao) + " m)</option>"; }).join("");
var w = '<div data-bel="dlg" style="font-size:12.5px;min-width:340px">' +
'<p style="margin:0 0 10px"><b>' + t + (t === 1 ? " peça selecionada" : " peças selecionadas") + "</b>" + (u ? ' <span class="muted">— ' + e(u) + "</span>" : "") + "</p>" +
'<label style="display:flex;gap:8px;align-items:center;margin:0 0 8px"><input type="radio" name="bel-modo" value="delta" data-bel="m-delta" checked> Subir/descer <input data-bel="dy" inputmode="decimal" placeholder="0,50" style="width:6em" aria-label="Distância em metros (negativo desce)"> m <span class="muted">(negativo desce)</span></label>' +
'<label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px"><input type="radio" name="bel-modo" value="nivel" data-bel="m-nivel"' + (r.length ? "" : " disabled") + "> Levar a " +
'<select data-bel="ref" aria-label="Base ou topo"><option value="base">base</option><option value="topo">topo</option></select> ao nível ' +
(r.length ? '<select data-bel="nivel" aria-label="Nível">' + v + "</select>" : '<span class="muted">(a obra não tem níveis)</span>') +
' com deslocamento <input data-bel="desloc" inputmode="decimal" placeholder="0,00" style="width:5em" aria-label="Deslocamento em metros"> m</label>' +
'<label style="display:flex;gap:8px;align-items:center;margin:0 0 10px"><input type="radio" name="bel-modo" value="apoio" data-bel="m-apoio"> Alinhar o topo com o topo da peça de apoio <span class="muted">(viga sobre/entre pilares)</span></label>' +
(s.length ? '<label style="display:flex;gap:8px;align-items:center;margin:0 0 6px"><input type="checkbox" data-bel="pronta" checked> Levar a peça pronta inteira (' + s.map(function (D) { return D.nSel + " de " + D.ids.length + " de " + e(D.nome); }).join("; ") + ")</label>" : "") +
'<label style="display:flex;gap:8px;align-items:center;margin:0 0 8px"><input type="checkbox" data-bel="solto"> Só a seleção — as peças ligadas não acompanham (o mesmo que segurar Alt)</label>' +
'<p data-bel="previa" class="muted" style="margin:6px 0 0;min-height:1.3em" aria-live="polite"></p>' +
'<p data-bel="erro" role="alert" style="margin:4px 0 0;color:var(--erro,#b42318)" hidden></p></div>';
function x(D) { return l.querySelector('[data-bel="' + D + '"]'); }
function y() {
var D = (l.querySelector('input[name="bel-modo"]:checked') || {}).value || "delta";
return { modo: D, par: { dy: (x("dy") || {}).value || "", nivel: (x("nivel") || {}).value, ref: (x("ref") || {}).value, desloc: (x("desloc") || {}).value || "", prontaInteira: !!(x("pronta") && x("pronta").checked), solto: !!(x("solto") && x("solto").checked) } };
}
function z() {
var D = y(), E = x("previa"), F = x("erro"); if (!E) return;
if (D.modo === "delta" && !String(D.par.dy).trim()) { E.textContent = "Digite quanto sobe (negativo desce)."; if (F) F.hidden = true; return; }
var G = m.planejar(D.modo, D.par, p);
E.textContent = G.ok ? "Prévia: " + G.plano.resumo + "." : "";
if (F) { F.textContent = G.ok ? "" : (G.erro || ""); F.hidden = !!G.ok; }
}
function A(D) {
var E = y(), F = m.gravar(E.modo, E.par, { ids: p, evento: D, pedido: "Elevar " + p.length + (p.length === 1 ? " peça" : " peças") });
if (!F.ok) { var G = x("erro"); if (G) { G.textContent = F.erro; G.hidden = false; } return; }
k.fecharModal();
}
k.modal("Elevar", w, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { k.fecharModal(); f("Elevar: nada mudou."); } },
{ texto: "Aplicar", classe: "primary", onClick: function (D) { A(D || a.event); } }
]);
var B = x("dlg");
if (B) {
B.addEventListener("input", z); B.addEventListener("change", z);
B.addEventListener("keydown", function (D) { if (D.key === "Enter" && D.target && D.target.tagName === "INPUT" && D.target.type !== "checkbox" && D.target.type !== "radio") { D.preventDefault(); A(D); } });
["nivel", "ref", "desloc"].forEach(function (D) { var E = x(D); if (E) E.addEventListener("focus", function () { var F = x("m-nivel"); if (F && !F.disabled) F.checked = true; }); });
var C = x("dy"); if (C) { C.addEventListener("focus", function () { var D = x("m-delta"); if (D) D.checked = true; }); try { C.focus(); } catch (D) {} }
}
z();
return true;
},
secao: function (k, l) {
l = l || {};
var m = c(), n = this.estado(); if (!m || !n || !d(k).length) return null;
var o = this.niveis(), p = m.campos(n, k, o); if (!p) return null;
function q(t) { return t === undefined ? "" : (t == null ? "" : m.br(t, 3).replace(/0$/, "")); }
var r = p.n > 1 ? "Várias peças: +0,30 sobe todas 30 cm; um valor sem sinal leva a mais baixa até ele e as outras andam o mesmo tanto." : "Em metros (vírgula); Enter aplica. As peças ligadas acompanham (Alt: só esta).";
var s = [{ id: "elev:base", rotulo: "Elevação da base", unidade: "m", tipo: "texto", valor: q(p.base), placeholder: p.base === undefined ? h : "", title: r }];
if (p.temTopo) s.push({ id: "elev:topo", rotulo: "Elevação do topo", unidade: "m", tipo: "texto", valor: q(p.topo), placeholder: p.topo === undefined ? h : "", title: p.vertical ? "Na peça vertical (pilar, parede) o topo muda a altura; a base fica." : "A peça inteira vai junto." });
if (!l.semNivel && p.comNivel && o.length) {
s.push({ id: "elev:nivel", rotulo: "Nível de referência", tipo: "lista", valor: p.nivel ? String(p.nivel.id) : "", opcoes: (p.nivel ? [] : [{ id: "", rotulo: h }]).concat(o.map(function (t) { return { id: t.id, rotulo: t.nome + " (" + m.sinal(t.elevacao) + " m)" }; })) });
s.push({ id: "elev:desl", rotulo: "Deslocamento", unidade: "m", tipo: "texto", valor: q(p.desloc), placeholder: p.desloc === undefined ? h : "", title: "A base em relação ao nível de referência. " + r });
}
return { nome: "Elevação", params: s };
},
secaoPaleta: function (k) {
var l = this.estado(), m = c(); if (!l || !m) return null;
var n = d(k).map(function (o) { return m.info(l, o); }).filter(function (o) { return o && o.el && !o.motivo && (o.k === "caixa" || o.k === "familia" || o.k === "cobertura"); });
if (!n.length || n.every(function (o) { return m.presa(o.el); })) return null;
return this.secao(n.map(function (o) { return o.id; }), { semNivel: n.some(function (o) { return i[o.el.tipo] || o.k === "cobertura"; }) });
},
mudarCampo: function (k, l, m, n) {
var o = String(l).replace(/^elev:/, "");
if (["base", "topo", "nivel", "desl"].indexOf(o) < 0) return { ok: false, erro: "Campo desconhecido." };
if (o === "nivel" && !m) return { ok: false, erro: "Escolha um nível." };
if (o !== "nivel" && String(m == null ? "" : m).trim() === "") return { ok: false, erro: "Digite a cota." };
var p = this.gravar("campo", { campo: o === "desl" ? "desloc" : o, bruto: m }, { ids: d(k).map(String), evento: n, pedido: "Propriedades — elevação" });
if (!p.ok) { f(p.erro); g(p.erro, "aviso"); }
return p;
},
registrar: function (k, l) {
this._G = l || this._G;
var m = this;
k.elevar = function () { m.abrir(); return true; };
try { var n = a.BimPrecisao; if (n) { n.ATALHOS_CMD = n.ATALHOS_CMD || {}; if (!n.ATALHOS_CMD.EL) n.ATALHOS_CMD.EL = "elevar"; } } catch (o) {}
this._ouvir();
return true;
},
_ouvir: function () {
if (this._ouvindo || typeof document === "undefined") return;
this._ouvindo = true;
var k = this;
document.addEventListener("keydown", function (l) {
if (l.ctrlKey || l.metaKey || l.altKey || !/^[a-zA-Z]$/.test(l.key || "")) return;
var m = l.target || {};
if (/^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName || "") || m.isContentEditable) return;
if (document.getElementById("modal-bg")) return;
var n = a.BimShell, o = n && n._raiz;
if (!o || !document.body.contains(o) || o.offsetParent === null) return;
var p = Date.now(); k._tecla = (p - k._teclaT < 1200 ? k._tecla : "") + l.key.toUpperCase(); k._teclaT = p;
if (k._tecla.slice(-2) !== "EL") return;
k._tecla = "";
if (!k.selecao().length) return;
l.preventDefault();
try { if (n.executar) n.executar("elevar"); else k.abrir(); } catch (q) { k.abrir(); }
});
}
};
a.BimElevarUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
