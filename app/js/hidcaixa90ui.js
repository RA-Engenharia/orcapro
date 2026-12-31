/*RA:06e63703dbe3e709aac55ee4642c1679:d2fe840f747b83e97fd45ca6ca94151b*/
(function (a) {
"use strict";
var b = "hid-trocar-caixa";
function c(o) { return Array.isArray(o) ? o : []; }
function d(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) {} } return null; }
function e() { return a.BIM || null; }
function f() { return d("HidCaixa90", "./hidcaixa90.js"); }
function g(o) { return String(o == null ? "" : o).replace(/[&<>"]/g, function (p) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[p]; }); }
function h(o) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(o); } catch (p) {} }
function i(o) { h(o); try { if (a.UI && a.UI.toast) a.UI.toast(o, "aviso"); } catch (p) {} }
var j = { inspecao: { famId: "hid-caixa-inspecao" }, gordura: { famId: "hid-caixa-gordura" }, sifonada: { tipo: "caixa_sifonada", material: "pvc_esgoto" }, areia: null };
function k(o) { var p = d("HidGaleria", "./hidgaleria.js"), q = null; try { q = p && j[o] ? p.foto(j[o]) : null; } catch (r) { q = null; } return q ? q.src : null; }
function l() {
var o = a.document; if (!o || o.getElementById("hcx-estilo")) return;
var p = o.createElement("style"), q = "var(--linha,rgba(127,127,127,.35))", r = "var(--texto-suave,var(--muted,#5b6b7b))"; p.id = "hcx-estilo";
p.textContent = ".hcx{font-size:13px} .hcx p{margin:0 0 10px;color:" + r + "}" +
".hcx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}" +
".hcx-c{appearance:none;display:flex;flex-direction:column;min-width:0;padding:0;border:1px solid " + q + ";border-radius:8px;overflow:hidden;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}" +
".hcx-c:hover:not([disabled]),.hcx-c:focus-visible{border-color:var(--aco,#0d6ebd);box-shadow:0 0 0 1px var(--aco,#0d6ebd);outline:none}" +
".hcx-c[disabled]{opacity:1;cursor:not-allowed;color:" + r + "} .hcx-c[disabled] .hcx-f img{opacity:.38;filter:grayscale(1)}" +
".hcx-f{height:96px;padding:6px;box-sizing:border-box;background:#fff;color:#5b6b7b;font-size:12px;display:flex;align-items:center;justify-content:center;text-align:center;border-bottom:1px solid " + q + "}" +
".hcx-f img{max-width:100%;max-height:100%;object-fit:contain}" +
".hcx-t{padding:6px 8px 8px} .hcx-t b{display:block;font-size:12.5px;line-height:1.3} .hcx-t span{display:block;margin-top:2px;font-size:11.5px;line-height:1.35;color:" + r + "}";
o.head.appendChild(p);
}
function m(o) {
var p = k(o.id), q = o.cabe ? (o.n === 1 ? "1 caixa" : o.n + " caixas, uma em cada ponto") + (o.motivo ? ". " + o.motivo : "") : o.motivo;
return '<button type="button" class="hcx-c" data-hcx="' + g(o.id) + '"' + (o.cabe ? "" : " disabled") + ' title="' + g(o.cabe ? "Pôr " + o.nome.toLowerCase() + " (mostra a prévia antes)" : o.motivo) + '">' +
'<span class="hcx-f">' + (p ? '<img src="' + g(p) + '" alt="">' : g(o.nome)) + '</span><span class="hcx-t"><b>' + g(o.nome) + "</b><span>" + g(q) + "</span></span></button>";
}
var n = {
VERSAO: 1, ID_CMD: b, _aberto: null,
_ativo: function () { var o = a.BimPrevia; if (!o || typeof o.hidro !== "function") return true; try { return !!o.hidro(); } catch (p) { return true; } },
_sel: function () { var o = e(); try { return c(o && o.selecao ? o.selecao().uids : []); } catch (p) { return []; } },
_ctx: function () {
var o = e(), p = null; try { p = o && o.editarEstado ? o.editarEstado() : null; } catch (q) { p = null; }
return p && p.estado && f() ? { b: o, estado: p.estado, avaliarFam: o.familiaAvaliar, ops: o.editarOps ? o.editarOps() : [] } : null;
},
temConexao: function (o) {
var p = c(o || n._sel()).map(String); if (!p.length) return false;
if (p.some(function (t) { return /^edit:cx\d/.test(t); })) return true;
if (p.length < 2) return false;
var q = n._ctx(), r = {}, s = 0; if (!q) return false;
c(q.estado.instalacoes && q.estado.instalacoes.trechos).forEach(function (t) { if (t.sistema === "esgoto" || t.sistema === "pluvial") r["edit:" + t.id] = 1; });
p.forEach(function (t) { if (r[t]) s++; }); return s > 1;
},
opcoes: function (o) {
var p = n._ctx(); if (!p) return { ok: false, motivo: "Abra o projeto no BIM primeiro." };
var q = f(), r = a.BimInst, s = null; try { s = r ? r.rede(p.estado, p.avaliarFam) : null; } catch (v) { s = null; }
var t = q.vertices(p.estado, p.avaliarFam, c(o).length ? o : n._sel(), s);
if (!t.lista.length) return { ok: false, motivo: t.ignoradas ? "As conexões da seleção são de água, gás ou ventilação: a caixa entra só no esgoto e na água pluvial." : "Selecione a conexão (ou uma área com ela dentro): clique no joelho, ou arraste uma janela em volta dos tubos." };
var u = {}; try { u = a.HidKitUI && a.HidKitUI.parametros ? a.HidKitUI.parametros() : {}; } catch (v) { u = {}; }
return { ok: true, c: p, vertices: t.lista, ignoradas: t.ignoradas, opcoes: q.opcoes(p, t.lista, { rede: s, parametros: u }) };
},
html: function (o) {
var p = o.vertices.length;
return '<div class="hcx"><p>' + (p === 1 ? "1 ponto da rede na seleção" : p + " pontos da rede na seleção (as curvas encostadas contam como um)") + ". Escolha a caixa: a conexão sai, os tubos entram nela e a altura é acertada.</p>" +
'<div class="hcx-g">' + o.opcoes.filter(function (q) { return q.cabe; }).concat(o.opcoes.filter(function (q) { return !q.cabe; })).map(m).join("") + "</div></div>";
},
abrir: function (o) {
var p = n.opcoes(o), q = a.JanelasFlut; if (!p.ok) { i(p.motivo); return p; }
n._aberto = p; if (!q || !q.abrir) return p;
l();
var r = q.abrir({ id: b, tipo: b, titulo: "Trocar conexão por caixa", html: n.html(p), largura: 680, aoFechar: function () { n._aberto = null; } });
if (r) r.addEventListener("click", function (s) { var t = s.target && s.target.closest ? s.target.closest("[data-hcx]") : null; if (t && !t.disabled) n.escolher(t.getAttribute("data-hcx")); });
h("Trocar conexão por caixa: escolha a caixa. A que não cabe neste ponto aparece apagada, com o motivo.");
return p;
},
escolher: function (o) {
var p = n._aberto, q = a.HidKitUI, r = a.HidCorrigir || (a.HidCriterios && a.HidCriterios.corrigir), s = n._ctx(); if (!p || !s) return null;
if (s.ops.length !== p.c.ops.length) { n.fechar(); i("O modelo mudou enquanto a janela estava aberta: selecione a conexão de novo."); return null; }
var t = p.opcoes.filter(function (y) { return y.id === o; })[0], u = t && t.proposta; if (!u || !u.ok) { i(t ? t.nome + ": " + t.motivo : "Caixa desconhecida."); return u || null; }
if (r && r._int && r._int.naoPiora) { var v = r._int.naoPiora({ estado: s.estado, avaliarFam: s.avaliarFam, ops: s.ops }, u.ops, "caixa90", null); if (!v.ok) { i(t.nome + ": " + v.motivo + ". Nada foi mudado."); return { ok: false, motivo: v.motivo }; } }
n.fechar();
if (!q || !q._planoCorrigir) { i("A prévia do hidrossanitário não carregou."); return null; }
var w = u.recusas.map(function (y) { return { titulo: "ponto que fica como está", texto: y.motivo, ids: y.vertice.pontas.map(function (z) { return z.id; }) }; });
var x = q._planoCorrigir(q._ctx(), { ops: u.ops, texto: u.texto, mudados: u.mudados.concat(u.caixas.map(function (y) { return y.id; })), apagados: u.apagados, restam: w }, t.nome + " no lugar da conexão");
q._plano = x; q._planoUids = []; q._previa(x.ops); q._cardMostrar(x);
h("Prévia: " + u.texto + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
return x;
},
fechar: function () { var o = a.document, p = o ? o.querySelector("#" + b + " [data-jn-acao=fechar]") : null; n._aberto = null; if (p) p.click(); },
itensMenu: function (o) {
var p = o && o.uid ? String(o.uid) : "", q = n._sel(), r = p && q.indexOf(p) >= 0 && q.length > 1 ? q : (p ? [p] : q); if (!n._ativo() || !n.temConexao(r)) return [];
if (r.length === 1) { var s = a.BimInstUI && a.BimInstUI._ultimaRede, t = r[0].replace(/^edit:/, ""), u = s ? c(s.conexoes).filter(function (v) { return v.id === t; })[0] : null; if (u && u.sistema && u.sistema !== "esgoto" && u.sistema !== "pluvial") return []; }
return [{ id: b, rotulo: "Trocar conexão por caixa…", topo: true, fn: function () { n.abrir(r); } }];
},
registrar: function (o, p) {
p = p || a.BimRibbon; if (!p || !o) return false;
if (!(p.comando && p.comando(b))) try {
p.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-trocar-caixa", rotulo: "Conexão\npor caixa", icone: "conexao",
dica: "Selecione a conexão do esgoto (ou uma área com tubos e conexões) e escolha a caixa: inspeção, gordura, sifonada ou de areia. A conexão sai, os tubos entram na caixa e a altura e o caimento são acertados. Mostra a prévia; Enter aplica, um Ctrl+Z desfaz." }]);
} catch (r) {}
o[b] = function () { n.abrir(); return true; };
try { var q = a.BimDisciplinas; if (q && q.declarar) q.declarar([b], "hidraulica"); } catch (r) {}
return true;
},
_registrarTarde: function () {
try {
var o = a.BimRibbon, p = a.BimCmd; if (!o || !p || !o.aba || !o.aba("instalacoes") || (o.comando && o.comando(b))) return false;
var q = {}; n.registrar(q, o); p.registrar(q);
var r = a.BimShell; if (r && r.pintarFita && r._raiz) r.pintarFita();
return true;
} catch (s) { return false; }
}
};
(function o() {
var p = a.HidKitUI; if (!p || p._hidCaixa90Embrulho) return;
p._hidCaixa90Embrulho = true;
var q = p.registrar;
if (typeof q === "function") p.registrar = function (r, s) { var t = q.apply(this, arguments); try { n.registrar(r, s); } catch (u) {} return t; };
})();
a.HidCaixa90UI = n;
if (a.document && a.setTimeout) a.setTimeout(function () { n._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
