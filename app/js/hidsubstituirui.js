/*RA:ee9d5a78630987ef2727b0bb0a26710a:3fc18aec6a7bceed4117f3c6b5c88d28*/
(function (a) {
"use strict";
var b = "hid-substituir";
function c() { return a.BIM || null; }
function d() { return a.HidSubstituir || null; }
function e(k) { return Array.isArray(k) ? k : []; }
function f(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[l]; }); }
function g(k) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(k); } catch (l) {} }
function h() {
var k = a.document; if (!k || k.getElementById("hsb-estilo")) return;
var l = k.createElement("style"), m = "var(--linha,rgba(127,127,127,.35))", n = "var(--texto-suave,var(--muted,#5b6b7b))"; l.id = "hsb-estilo";
l.textContent = ".hsb{font-size:13px} .hsb p{margin:0 0 10px;color:" + n + "} .hsb h4{margin:14px 0 6px;font-size:13px;font-weight:700}" +
".hsb-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px}" +
".hsb-c{appearance:none;display:flex;flex-direction:column;min-width:0;padding:0;border:1px solid " + m + ";border-radius:8px;overflow:hidden;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}" +
".hsb-c:hover:not([disabled]),.hsb-c:focus-visible{border-color:var(--aco,#0d6ebd);box-shadow:0 0 0 1px var(--aco,#0d6ebd);outline:none}" +
".hsb-c.atual{border-color:var(--verde,#15803d);box-shadow:0 0 0 1px var(--verde,#15803d);cursor:default}" +
".hsb-c[disabled]{opacity:1;cursor:not-allowed;color:" + n + "} .hsb-c[disabled] .hsb-f img{opacity:.38;filter:grayscale(1)}" +
".hsb-f{height:96px;padding:6px;box-sizing:border-box;background:#fff;color:#5b6b7b;font-size:12px;display:flex;align-items:center;justify-content:center;border-bottom:1px solid " + m + "}" +
".hsb-f img{max-width:100%;max-height:100%;object-fit:contain}" +
".hsb-t{padding:6px 8px 8px} .hsb-t b{display:block;font-size:12.5px;line-height:1.3} .hsb-t span{display:block;margin-top:2px;font-size:11.5px;line-height:1.35;color:" + n + "} .hsb-t em{font-style:normal;font-weight:700;color:var(--verde,#15803d)}" +
".hsb-r{margin-top:12px}";
k.head.appendChild(l);
}
function i(k) {
return '<button type="button" class="hsb-c' + (k.atual ? " atual" : "") + '" data-hsb="' + f(k.id) + '" data-tipo="' + f(k.tipo) + '"' + (k.ok ? "" : " disabled") + (k.atual ? ' aria-current="true"' : "") + ' title="' + f(k.ok ? (k.atual ? "É a peça que está aqui" : "Substituir por " + k.nome) : k.motivo) + '">' +
'<span class="hsb-f">' + (k.foto && k.foto.src ? '<img src="' + f(k.foto.src) + '" alt="">' : "sem foto") + '</span><span class="hsb-t"><b>' + f(k.nome) + "</b>" +
(k.atual ? "<span><em>Está aqui</em></span>" : ((k.ok ? k.faz : k.motivo) ? "<span>" + f(k.ok ? k.faz : k.motivo) + "</span>" : "")) + "</span></button>";
}
var j = {
VERSAO: 1, _no: null,
_ativo: function () { var k = a.BimPrevia; if (!k || typeof k.hidro !== "function") return true; try { return !!k.hidro(); } catch (l) { return true; } },
_ctx: function (k) {
var l = c(), m = a.BimInst, n = null, o = String(k || "").replace(/^edit:/, ""); try { n = l && l.editarEstado ? l.editarEstado() : null; } catch (s) { n = null; }
if (!n || !n.estado || !m) return null;
var p = function (s, t, u) { return l.familiaAvaliar ? l.familiaAvaliar(s, t, u) : null; }, q = null; try { q = m.rede(n.estado, p); } catch (s) { q = null; }
var r = q ? e(q.conexoes).filter(function (s) { return s.id === o; })[0] : null;
return r ? { b: l, estado: n.estado, aval: p, no: r, o: { rede: q, avaliar: p, ops: l.editarOps ? l.editarOps() : [] } } : null;
},
serve: function (k) { var l = a.BimInstUI && a.BimInstUI._ultimaRede, m = String(k || "").replace(/^edit:/, ""), n = l ? e(l.conexoes).filter(function (o) { return o.id === m; })[0] : null; return !!(n && d() && j._ativo() && !/^(eletrica|ar|frigorigeno|bandeja)$/.test(String(n.sistema || ""))); },
itensMenu: function (k) { var l = k && k.uid ? String(k.uid) : ""; return l && j.serve(l) ? [{ id: "hid-substituir", rotulo: "Substituir por…", topo: true, fn: function () { j.abrir(l); } }] : []; },
html: function (k, l) {
var m = k.itens.filter(function (o) { return o.ok; }), n = k.itens.filter(function (o) { return !o.ok; });
return '<div class="hsb"><p>Clique na peça que você quer neste ponto' + (l ? " (DN " + f(l) + ")" : "") + ". A rede, o 3D e o orçamento acompanham.</p>" +
'<div class="hsb-g">' + m.map(i).join("") + "</div>" + (n.length ? '<h4>Não servem neste ponto</h4><div class="hsb-g">' + n.map(i).join("") + "</div>" : "") +
(k.auto ? '<div class="hsb-r"><button type="button" class="btn sm" data-hsb="auto:">Voltar à conexão automática</button></div>' : "") + "</div>";
},
abrir: function (k) {
var l = j._ctx(k), m = a.JanelasFlut; if (!l || !d() || !m) { g("Clique numa conexão da rede para substituir a peça."); return null; }
var n = d().opcoes(l.estado, l.aval, l.no, l.o); if (!n.ok) { g(n.motivo); return null; }
h();
try { var o = l.b.selecao ? e(l.b.selecao().uids) : []; if (o.length !== 1 || o[0] !== "edit:" + l.no.id) l.b.selecionar(["edit:" + l.no.id], "trocar"); } catch (q) {}
var p = m.abrir({ id: b, tipo: b, titulo: "Substituir a conexão", html: j.html(n, l.no.dn2 && l.no.dn2 !== l.no.dn ? l.no.dn + " × " + l.no.dn2 : l.no.dn), largura: 660, aoFechar: function () { j._no = null; } });
j._no = { id: l.no.id, P: { x: l.no.x, y: l.no.y, z: l.no.z } };
if (p) p.addEventListener("click", function (q) { var r = q.target && q.target.closest ? q.target.closest("[data-hsb]") : null; if (r && !r.disabled && !/ atual/.test(r.className)) j.trocar(r.getAttribute("data-hsb")); });
return n;
},
trocar: function (k) {
var l = j._no, m = l ? j._ctx(l.id) : null, n = m && m.no;
if (!n || Math.abs(n.x - l.P.x) + Math.abs(n.y - l.P.y) + Math.abs(n.z - l.P.z) > 0.05) { g("A conexão mudou enquanto a janela estava aberta: clique nela de novo."); j.fechar(); return { ok: false }; }
var o = d().aplicar(m.estado, m.aval, n, k, m.o);
if (!o.ok) { g(o.motivo); return o; }
if (o.op.op === "lote") m.b.editarLote(o.op); else m.b.instOp(o.op);
g("Agora é " + o.nome + ". O orçamento conta a peça nova. Ctrl+Z desfaz.");
j.fechar(); if (a.HidSelecaoUI && a.HidSelecaoUI.reselecionar) a.HidSelecaoUI.reselecionar("edit:" + n.id, o.P);
return o;
},
fechar: function () { var k = a.document, l = k ? k.querySelector("#" + b + " [data-jn-acao=fechar]") : null; if (l) l.click(); }
};
a.HidSubstituirUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
