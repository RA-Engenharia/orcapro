/*RA:12f0fae970cdcd9915fb28a5fbf7ebb4:9b4cc1509461e035b48748661ea0b8f1*/
(function (a) {
"use strict";
function b() { return a.MetalElemento || null; }
function c() { return a.BIM || null; }
function d() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (m) { return false; } }
function e(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); } catch (n) {} }
function f(m, n, o) { try { if (a.UI && a.UI.toast) a.UI.toast(m, n || "info", o || 6000); } catch (p) {} }
function g() { var m = c(); try { var n = m && m.editarEstado ? m.editarEstado() : null; return (n && n.estado && n.estado.caixas) || []; } catch (o) { return []; } }
function h() { try { return !!(a.document && a.document.getElementById("modal-bg")); } catch (m) { return false; } }
function i() { var m = c(), n = m && m.host ? m.host() : null; return !!(n && n.isConnected && n.getClientRects().length); }
function j(m, n) {
var o = c(); if (!o || !o.editarLote || !m.length) return false;
return !!o.editarLote({ op: "lote", id: "mel-" + Date.now().toString(36) + Math.round(Math.random() * 1e4).toString(36), origem: "metal-elemento", pedido: String(n || "").slice(0, 300), ops: m });
}
var k = null;
var l = {
ativo: function () { return d() && !!b(); },
estado: function () { return k ? JSON.parse(JSON.stringify(k)) : null; },
expandir: function (m) {
if (!this.ativo() || !m) return m ? [m] : [];
var n = b().expandir(g(), m, k);
k = n.st;
if (k && !k.dentro) { var o = b().painel(g(), m); if (o) e(o.rot + " " + o.tipo + " (" + n.uids.length + " peças) — " + o.texto + ". Tab ou duplo clique entra na peça; Esc sai."); }
return n.uids;
},
duplo: function (m) {
if (!this.ativo() || !m) return false;
var n = b().elemento(g(), m); if (!n || n.n < 2) return false;
k = { chave: n.chave, peca: m, dentro: true };
try { c().selecionar([m], "trocar"); } catch (p) {}
var o = b().painel(g(), m);
e("Peça do " + n.rot.toLowerCase() + " " + n.tipo + " — " + (o ? o.texto : "") + ". Trocar o perfil troca em todos do tipo; Esc sai.");
return true;
},
tecla: function (m) {
if (!k || !this.ativo()) return false;
if (m.key === "Escape") { if (k.dentro) { k = null; e("Saiu do elemento."); } else k = null; return false; }
if (m.key !== "Tab" || m.ctrlKey || m.metaKey || m.altKey || h()) return false;
var n = m.target || {}; if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(n.tagName || "") || n.isContentEditable || !i()) return false;
var o = c(), p = o && o.selecao ? o.selecao().uids || [] : [], q = g(), r = b();
if (!p.length || !p.every(function (t) { var u = q.filter(function (v) { return String(v.id) === r.idDe(t); })[0]; return r.chave(u) === k.chave; })) return false;
var s = r.tab(q, k, !!m.shiftKey); if (!s) return false;
m.preventDefault(); m.stopPropagation();
k = s.st;
try { o.selecionar(s.uids, "trocar"); } catch (t) {}
e(s.texto);
return true;
},
secao: function (m, n) {
if (!this.ativo()) return null;
var o = b(), p = o.painel(g(), m); if (!p) return null;
n = n || "mel:";
var q = this, r = [{ id: n + "tipo", rotulo: p.rot, leitura: true, valor: p.texto }];
if (p.proximo) r.push({ id: n + "separar", rotulo: "Só este elemento", tipo: "botao", rotuloBotao: "Separar este (criar " + p.proximo + ")", fn: function () { q.separar(m); } });
r.push({ id: n + "regra", rotulo: "Regra", leitura: true, valor: p.n > 1 ? "perfil, aço e giro mudam a mesma peça nos " + p.n + " elementos do tipo; posição e comprimento são só desta peça" : "único do tipo: a edição vale só para ele" });
return { nome: "Tipo do elemento", params: r };
},
separar: function (m) {
var n = b().separar(g(), m);
if (!n.ok) { e(n.motivo); f(n.motivo, "aviso"); return false; }
if (!j([n.op], "Separar elemento: " + n.de + " → " + n.tipo)) { e("O editor recusou a separação."); return false; }
var o = "Elemento separado: agora é o tipo " + n.tipo + " (as edições dele não mexem mais no " + n.de + "). Ctrl+Z desfaz.";
e(o); f(o, "ok", 7000);
return true;
},
opsDaEdicao: function (m, n, o) {
if (!this.ativo() || !n || typeof o !== "function") return null;
var p = b(), q = g(), r = q.filter(function (t) { return String(t.id) === String(m); })[0];
if (!r || !r.elemMetal || !Object.keys(n).some(function (t) { return p.CAMPOS_TIPO[t]; })) return null;
var s = p.propagar(q, m, n, o);
if (!s.ops.length) return null;
if (s.erros.length) f(s.erros.length + " peça(s) do tipo recusaram a mudança: " + s.erros.slice(0, 2).join("; "), "aviso", 9000);
return s;
}
};
if (typeof a.addEventListener === "function") a.addEventListener("keydown", function (m) { try { l.tecla(m); } catch (n) {} }, true);
a.MetalElementoUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
