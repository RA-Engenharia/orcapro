/*RA:23d0cef72a4aa78f48973d83a0793824:90232de0bf7449262a906ebbf00879ae*/
(function (a) {
"use strict";
var b = "hid-alinhar-caixa", c = 14000;
function d(o) { return Array.isArray(o) ? o : []; }
function e(o) { return o == null ? "" : String(o); }
function f(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) {} } return null; }
function g() { return a.BIM || null; }
function h() { return f("HidLigaCaixa", "./hidligacaixa.js"); }
function i(o) { return e(o).replace(/[&<>"]/g, function (p) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[p]; }); }
function j(o) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(o); } catch (p) {} }
function k(o) { j(o); try { if (a.UI && a.UI.toast) a.UI.toast(o, "aviso"); } catch (p) {} }
function l() { try { return a.HidKitUI && a.HidKitUI.parametros ? a.HidKitUI.parametros() : {}; } catch (o) { return {}; } }
function m(o, p) { var q = {}; [o || {}, p || {}].forEach(function (r) { Object.keys(r).forEach(function (s) { q[s] = r[s]; }); }); return q; }
var n = {
VERSAO: 1, ID_CMD: b, trocar: false, _memo: null, _barra: null, motivo: null,
ativo: function () { return !!(h() && a.HidCaixa90 !== undefined && f("HidCaixa90", "./hidcaixa90.js")); },
item: function (o, p) {
var q = h(); if (!q || !o) return null; var r = o;
if (o.tipo === "peca") { r = { tipo: "peca", peca: o.peca, sistema: (p && p.sistema) === "pluvial" ? "pluvial" : "esgoto" }; if (p && p.pecaDn) r.dn = p.pecaDn; if (p && p.tipoCaixa) r.tipoCaixa = p.tipoCaixa; }
return q.aceita(r) ? r : null;
},
pose: function (o, p, q, r) {
var s = h(); n.motivo = null; if (!s || !p || !q || !o || !o.estado) return null;
var t = [q.x, q.z, n.trocar ? 1 : 0, o.ops ? o.ops.length : 0, p.famId || p.peca, p.tipoId || p.sistema, JSON.stringify(p.inst || {}), r && r.yPiso].join("|");
if (n._memo && n._memo.ch === t && n._memo.e === o.estado) { n.motivo = n._memo.m; return n._memo.r; }
var u = null, v = null; try { u = s.propor(o, p, q, m(r, { trocar: n.trocar, parametros: n._par || (n._par = l()) })); } catch (w) { u = null; }
if (u && !u.ok) { v = u.motivo; u = null; }
n._memo = { ch: t, e: o.estado, r: u, m: v }; n.motivo = v; return u;
},
dica: function (o) {
var p = e(h().nome(o.item)), q = o.bocas.filter(function (r) { return r.ligado; })[0];
return p.charAt(0).toUpperCase() + p.slice(1) + " no tubo " + (q ? q.ligado : "") + " pela " + (q && q.papel === "saida" ? "saída" : "entrada") + (o.ligados.length > 1 ? ", e o tubo " + o.ligados[1].t.id + " na outra boca" : "") +
(o.prolongador > 0.005 ? ", com prolongador de " + String(Math.round(o.prolongador * 100)) + " cm" : "") + ". Clique para colocar; " + (o.item.tipo === "familia" ? "Espaço troca entrada e saída; " : "") + "Tab percorre os encaixes; Esc encerra." + (o.avisos.length ? " Atenção: " + o.avisos[0] + "." : "");
},
lote: function (o, p, q) {
var r = m(o, p.opCaixa); r.id = o.id; if (o.nome) r.nome = o.nome;
if (q && q.tipo === "peca") delete r.saidaGirada;
return { op: "lote", id: "liga-" + e(o.id), origem: "hid-liga-caixa", pedido: p.texto, ops: p.ops.concat([r]) };
},
aoColocar: function (o, p, q, r, s, t) {
var u = m(t, { trocar: n.trocar, parametros: l() }), v = { opF: o, item: r, cur: s, o: u, r: p, ctx: { estado: q.estado, avaliarFam: q.avaliarFam, ops: d(q.ops).slice() } };
n.trocar = false; n._memo = null; n._pend = v;
return n.lote(o, p, r);
},
depois: function () {
var o = n._pend; n._pend = null; if (!o) return null; var p = h(), q = null;
function r() { j(o.r.texto + ". Um Ctrl+Z desfaz tudo." + (o.r.avisos.length ? " Atenção: " + o.r.avisos.join("; ") + "." : "")); }
r(); setTimeout(r, 60);
if (o.r.desvio > p.GEO.noEixo) { try { q = p.alternativas(o.ctx, o.item, o.cur, o.o); } catch (s) { q = null; } }
o.alt = q; o.modo = o.r.modo; o.lote = n._topo(); if (!q && !o.r.caimento && !o.r.inverte && !o.r.avisos.length && !o.r.soltos.length) { n.fechar(); return o; }
n._mostrar(o); return o;
},
_topo: function () { var o = g(), p = o && o.editarOps ? o.editarOps() : []; return { n: p.length, id: p.length ? p[p.length - 1].id : null }; },
_regravar: function (o, p, q) {
var r = g(), s = n._topo(); if (!r || !o.lote || s.n !== o.lote.n || s.id !== o.lote.id) { n.fechar(); k(o.html ? "O modelo mudou depois da ligação: a escolha não vale mais. Desfaça com Ctrl+Z, se for o caso." : "O modelo mudou depois da caixa: a escolha não vale mais. Use o botão direito na caixa › Alinhar com a caixa vizinha."); return false; }
if (!r.desfazer()) return false;
var t = o.aplicar ? o.aplicar(p) : n.lote(o.opF, p, o.item), u = r.editarLote(t); if (!u) { k("Não consegui gravar a troca."); return false; }
o.r = p; o.modo = q; o.lote = n._topo(); j(p.texto + ". Um Ctrl+Z desfaz tudo."); n._mostrar(o); return true;
},
escolher: function (o) {
var p = n._barra && n._barra.d, q = h(); if (!p) return false;
if (o === "fechar") { n.fechar(); return true; }
if (p.escolher) return p.escolher(o);
if (o === "caimento" || o === "inverter") {
var r = m(p.o, { modo: p.modo === "outra" ? "ficar" : p.modo }); if (o === "caimento") r.caimento = true; else { if (!p.r.inverte) return false; r.inverter = p.r.inverte.ids; r.trocar = p.r.inverte.trocar; }
if (p.o.inverter && o !== "inverter") r.inverter = p.o.inverter;
var s = null; try { s = q.propor(p.ctx, p.item, p.cur, r); } catch (u) { s = null; }
if (!s || !s.ok) { k(s ? s.motivo : "Não consegui refazer a ligação."); return false; }
p.o = m(p.o, o === "caimento" ? { caimento: true } : { inverter: r.inverter, trocar: r.trocar }); if (p.alt && o === "inverter") { try { p.alt = q.alternativas(p.ctx, p.item, p.cur, p.o); } catch (u) {} }
return n._regravar(p, s, s.modo);
}
var t = p.alt && p.alt[o]; if (!t || !t.ok || o === p.modo) return false;
return n._regravar(p, t.proposta, o);
},
html: function (o) {
if (o.html) return o.html(o) + '<button type="button" class="hlc-x" data-hlc="fechar" aria-label="Fechar" title="Fechar (Esc)">×</button>';
var p = o.alt, q = "", r = [["esta", "Alinhar esta caixa"], ["outra", "Alinhar a outra caixa"], ["ficar", "Deixar como está"]];
if (p) {
r.forEach(function (u) { var v = p[u[0]]; if (!v) return; if (u[0] === "outra" && !p.outraCaixa) u[1] = "Alinhar o outro tubo";
q += '<button type="button" data-hlc="' + u[0] + '"' + (o.modo === u[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + (v.ok ? "" : " disabled") + ' title="' + i(v.ok ? v.proposta.texto : v.motivo) + '">' + i(u[1]) + "</button>"; });
var s = r.map(function (u) { return p[u[0]]; }).filter(function (u) { return u && !u.ok; })[0]; if (s) q += '<span class="hlc-m">' + i(s.motivo) + "</span>";
}
if (o.r.caimento) q += '<button type="button" data-hlc="caimento" title="' + i("O tubo não chega na altura da boca com o caimento que tem. O caimento de um tubo desenhado só muda com o seu sim.") + '">' + i(o.r.caimento.texto) + "</button>";
if (o.r.inverte) q += '<button type="button" data-hlc="inverter" title="' + i("Hoje ele desce ao contrário do que a boca pede. Invertido, guarda o mesmo caimento, para o outro lado.") + '">' + i(o.r.inverte.texto) + "</button>";
var t = o.r.soltos.map(function (u) { return "O tubo " + u.id + " não ligou: " + u.motivo; }).concat(o.r.avisos);
if (t.length) q += '<span class="hlc-m" data-hlc-aviso>' + i(t.slice(0, 2).join(". ")) + ".</span>";
return q + '<button type="button" class="hlc-x" data-hlc="fechar" aria-label="Fechar" title="Fechar (Esc)">×</button>';
},
_estilo: function (o) {
if (o.getElementById("hlc-estilo")) return; var p = o.createElement("style"), q = "var(--rv-linha-forte,var(--border,#c3d0df))"; p.id = "hlc-estilo";
p.textContent = ".hlc{position:fixed;z-index:62;display:flex;flex-wrap:wrap;align-items:center;gap:4px;max-width:min(560px,calc(100vw - 24px));padding:5px 6px;border-radius:8px;border:1px solid " + q + ";background:var(--rv-painel-bg,var(--surface,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));box-shadow:0 6px 20px rgba(0,0,0,.28);font-size:12.5px;line-height:1.3}" +
".hlc button{appearance:none;font:inherit;color:inherit;background:none;border:1px solid " + q + ";border-radius:6px;padding:4px 9px;cursor:pointer} .hlc button:hover:not([disabled]),.hlc button:focus-visible{border-color:var(--aco,#0d6ebd);outline:none;box-shadow:0 0 0 1px var(--aco,#0d6ebd)}" +
".hlc button.on{background:var(--aco,#0d6ebd);border-color:var(--aco,#0d6ebd);color:#fff} .hlc button[disabled]{opacity:.5;cursor:not-allowed} .hlc .hlc-x{border-color:transparent;padding:4px 7px;font-size:15px;line-height:1} .hlc .hlc-m{flex-basis:100%;order:9;padding:2px 4px;color:inherit;font-size:12px}";
o.head.appendChild(p);
},
_lugar: function (o, p) {
var q = g(), r = p.r.pose, s = null, t = o.offsetWidth || 420, u = o.offsetHeight || 40, v = a.innerWidth, w = a.innerHeight, x = a.BimInstColocar && a.BimInstColocar.tela;
function y(D, E) { return !!(E && D && D.width > 1 && D.height > 1 && E.x >= D.left && E.x <= D.right && E.y >= D.top && E.y <= D.bottom); }
try {
var z = a.Bim2D, A = z && z._cache ? z._cache : {};
Object.keys(A).some(function (D) { var E = A[D] && A[D].svg, F = E && E.getClientRects().length && x ? x.naTela2d(D, r) : null; if (y(F && E.getBoundingClientRect(), F)) s = F; return !!s; });
if (!s && q && q.telaDe) { var B = q.telaDe(r.x, r.y, r.z), C = [].slice.call(a.document.querySelectorAll(".bim-revit canvas")).filter(function (D) { return B && y(D.getBoundingClientRect(), B); })[0]; if (B && !B.atras && C) s = B; }
} catch (D) { s = null; }
if (!s) s = { x: v / 2, y: w - 150 };
o.style.left = Math.round(Math.max(8, Math.min(v - t - 8, s.x + 34))) + "px"; o.style.top = Math.round(Math.max(8, Math.min(w - u - 40, s.y + 34))) + "px";
},
_mostrar: function (o) {
var p = a.document; if (!p || !p.body) return; n.fechar(); n._estilo(p);
var q = p.createElement("div"); q.className = "hlc"; q.setAttribute("role", "toolbar"); q.setAttribute("aria-label", o.titulo || "Como alinhar a caixa"); q.setAttribute("data-hid-liga-barra", o.modo || ""); q.innerHTML = n.html(o); (p.querySelector(".bim-revit") || p.body).appendChild(q);
n._barra = { el: q, d: o }; n._lugar(q, o);
q.addEventListener("pointerdown", function (t) { t.stopPropagation(); }); q.addEventListener("click", function (t) { var u = t.target && t.target.closest ? t.target.closest("[data-hlc]") : null; t.stopPropagation(); if (u && !u.disabled) n.escolher(u.getAttribute("data-hlc")); });
n._fora = function (t) { if (n._barra && !n._barra.el.contains(t.target)) n.fechar(); };
n._tecla = function (t) { if (t.key === "Escape" || ((t.ctrlKey || t.metaKey) && /^[zy]$/i.test(t.key || ""))) n.fechar(); };
p.addEventListener("pointerdown", n._fora, true); a.addEventListener("keydown", n._tecla, true);
function r() { if (!n._barra || n._barra.el !== q) return; if (q.matches(":hover") || q.contains(p.activeElement)) { n._tempo = setTimeout(r, 2000); return; } n.fechar(); }
function s() { if (n._barra && n._barra.el === q && !n._tempo) n._tempo = setTimeout(r, c); }
if (a.requestAnimationFrame) a.requestAnimationFrame(function () { a.requestAnimationFrame(s); }); else s();
},
fechar: function () {
var o = n._barra, p = a.document; n._barra = null; if (n._tempo) { clearTimeout(n._tempo); n._tempo = null; }
if (p && n._fora) { p.removeEventListener("pointerdown", n._fora, true); a.removeEventListener("keydown", n._tecla, true); n._fora = null; }
if (o && o.el.parentNode) o.el.parentNode.removeChild(o.el);
},
_ctx: function () { var o = g(), p = null; try { p = o && o.editarEstado ? o.editarEstado() : null; } catch (q) { p = null; } return p && p.estado && h() ? { b: o, estado: p.estado, avaliarFam: o.familiaAvaliar, ops: o.editarOps ? o.editarOps() : [] } : null; },
ehCaixa: function (o) {
var p = n._ctx(), q = e(o).replace(/^edit:/, ""), r = h(); if (!p || !r) return false;
var s = d(p.estado.familias).filter(function (u) { return e(u.id) === q; })[0]; if (s) return r.aceita({ tipo: "familia", famId: s.famId });
var t = d(p.estado.instalacoes && p.estado.instalacoes.pecas).filter(function (u) { return e(u.id) === q; })[0]; return !!t && r.aceita({ tipo: "peca", peca: t.peca });
},
alinhar: function (o) {
var p = n._ctx(), q = g(), r = e(o).replace(/^edit:/, ""); if (!p) { k("Abra o projeto no BIM primeiro."); return null; }
var s = null; try { s = h().alinhar(p, r, { parametros: l() }); } catch (x) { s = { ok: false, motivo: "não consegui fazer a conta (" + (x && x.message) + ")" }; }
if (!s.ok) { k(s.motivo); return s; }
var t = s.alternativas, u = ["esta", "outra"].filter(function (x) { return t[x] && t[x].ok; })[0]; if (!u) { k("Não deu para alinhar: " + (t.esta && t.esta.motivo) + (t.outra && t.outra.motivo ? "; " + t.outra.motivo : "") + "."); return s; }
function v(x) { return { op: "lote", id: "alinha-" + r + "-" + Date.now().toString(36), origem: "hid-liga-caixa", pedido: x.texto, ops: x.ops }; }
var w = t[u].proposta; if (!q.editarLote(v(w))) { k("Não consegui gravar o alinhamento."); return s; }
if (u === "outra") j("Esta caixa não pôde andar (" + t.esta.motivo + "): a outra foi alinhada."); else j(w.texto + ". Um Ctrl+Z desfaz.");
t.ficar = null;
n._mostrar({ r: w, alt: t, modo: u, item: s.item, o: {}, ctx: p, cur: null, lote: n._topo(), aplicar: v }); return s;
},
itensMenu: function (o) {
var p = o && o.uid ? e(o.uid) : ""; if (!p || !n.ehCaixa(p)) return [];
return [{ id: b, rotulo: "Alinhar com a caixa vizinha", topo: true, fn: function () { n.alinhar(p); } }];
}
};
a.HidLigaCaixaUI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
