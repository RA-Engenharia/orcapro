/*RA:be43c7231a3b7619adc750e4859cd951:aa4f6b1c6d9334c753a4ee8657d221af*/
(function (a) {
"use strict";
var b = "hid-ficha-peca", c = 700;
function d() { return a.HidFichaPeca || null; }
function e() { return a.BIM || null; }
function f(o) { return Array.isArray(o) ? o : []; }
function g(o) { return String(o == null ? "" : o).replace(/[&<>"]/g, function (p) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[p]; }); }
function h(o) { try { if (a.BimShell && BimShell.status) BimShell.status(o); } catch (p) {} }
function i() {
var o = a.document; if (!o || o.getElementById("hfp-estilo")) return;
var p = o.createElement("style"); p.id = "hfp-estilo";
p.textContent = ".hfp{font-size:13px} .hfp-2{display:grid;grid-template-columns:200px minmax(0,1fr);gap:4px 18px} .hfp-painel[hidden]{display:none}" +
".hfp-abas{display:flex;gap:2px;margin:-4px 0 12px;border-bottom:1px solid var(--linha,rgba(127,127,127,.35))}" +
".hfp-abas button{appearance:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none;color:var(--texto-suave,var(--muted,#5b6b7b));font:600 13px/1.3 inherit;font-family:inherit;padding:7px 12px;cursor:pointer}" +
".hfp-abas button:hover{color:inherit} .hfp-abas button[aria-selected=true]{color:inherit;border-bottom-color:var(--verde,#15803d)} .hfp-abas button:focus-visible{outline:2px solid var(--accent,#1a73e8);outline-offset:-2px}" +
".hfp-des{max-width:320px} .hfp-des img{max-height:220px} .hfp-m caption{caption-side:top;text-align:left;padding:0 0 4px;font-size:12px;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp ul{margin:4px 0 0;padding-left:18px}" +
".hfp-foto{background:#fff;border:1px solid var(--linha,rgba(127,127,127,.35));border-radius:6px;padding:8px;margin:0 0 8px;display:flex;align-items:center;justify-content:center;min-height:120px}" +
".hfp-foto img{display:block;max-width:100%;max-height:170px;object-fit:contain}" +
".hfp-origem{margin:0 0 8px;font-size:11.5px;line-height:1.4;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-origem a{color:inherit}" +
".hfp-origem.so{border:1px dashed var(--linha,rgba(127,127,127,.35));border-radius:6px;padding:24px 12px;text-align:center}" +
".hfp-sis{display:flex;align-items:center;gap:7px;margin:0 0 6px;font-weight:600} .hfp-sis i{width:11px;height:11px;border-radius:3px;flex:0 0 auto}" +
".hfp h4{margin:14px 0 4px;font-size:13px;font-weight:700}" +
".hfp-t{width:100%;border-collapse:collapse} .hfp-t th,.hfp-t td{padding:5px 0;border-bottom:1px solid var(--linha,rgba(127,127,127,.25));vertical-align:top;text-align:left;font-size:13px;background:none}" +
".hfp-t th{width:46%;padding-right:12px;font-weight:400;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-t td{font-weight:600;font-variant-numeric:tabular-nums} .hfp-t small{display:block;font-weight:400;font-size:11.5px;color:var(--texto-suave,var(--muted,#5b6b7b))}" +
".hfp-aviso{margin:10px 0 0;padding:8px 10px;border-radius:6px;background:var(--tinta-aviso,rgba(170,98,0,.13));font-size:12.5px}" +
".hfp-rol{overflow-x:auto} .hfp-props h4:first-child{margin-top:0} .hfp-props .hfp-m{min-width:0} .hfp-props .hfp-m th,.hfp-props .hfp-m td{white-space:normal} .hfp .hfp-lista{padding-left:18px;line-height:1.45} .hfp-lista li{margin:0 0 6px} .hfp-lista small{font-size:11.5px;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-nota{margin:6px 0 0;font-size:11.5px;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-falta td{font-weight:400}" +
".hfp-cor{display:inline-block;width:13px;height:13px;border-radius:3px;border:1px solid var(--linha,rgba(127,127,127,.5));margin-right:7px;vertical-align:-2px} .hfp-fontes{margin:4px 0 0;padding-left:20px;font-size:11.5px;line-height:1.5} .hfp-fontes a{color:inherit}" +
".hfp-m{border-collapse:collapse;min-width:60%} .hfp-m th,.hfp-m td{padding:4px 12px 4px 8px;text-align:right;font-size:12.5px;font-variant-numeric:tabular-nums;border-bottom:1px solid var(--linha,rgba(127,127,127,.25));white-space:nowrap;background:none}" +
".hfp-m th:first-child,.hfp-m td:first-child{text-align:left} .hfp-m tr.atual td{background:var(--tinta-ok,rgba(21,128,61,.14));font-weight:700}" +
".hfp-cfg label{display:grid;grid-template-columns:46% minmax(0,1fr);gap:12px;align-items:center;margin:5px 0} .hfp-cfg select{width:100%} .hfp-bts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}" +
".hfp-bib .hfp-2{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start} .hfp-bib .hfp-fig{flex:1 1 260px;min-width:0} .hfp-bib .hfp-dados{flex:1 1 260px;min-width:0} .hfp-bib .hfp-foto{min-height:200px} .hfp-bib .hfp-foto img{max-height:260px}" +
".hfp-desc{margin:0 0 10px;font-size:13.5px;line-height:1.55} .hfp-svg{background:#fff;border:1px solid var(--linha,rgba(127,127,127,.35));border-radius:6px;padding:6px} .hfp-svg svg{display:block;width:100%;height:auto;max-height:520px}" +
".hfp-topo{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px} .hfp-topo label{display:flex;gap:6px;align-items:center;flex:1 1 240px;min-width:0} .hfp-topo select{flex:1;min-width:0}" +
"@media (max-width:640px){.hfp-2{grid-template-columns:minmax(0,1fr)} .hfp-fig{display:grid;grid-template-columns:1fr 1fr;gap:8px} .hfp-bib .hfp-fig{grid-template-columns:minmax(0,1fr)} .hfp-origem{grid-column:1/-1}}";
o.head.appendChild(p);
}
var j = 640;
var k = 760;
function l(o, p, q) {
f([].slice.call(o.querySelectorAll("[data-hfp-aba]"))).forEach(function (r) { r.setAttribute("aria-selected", String(r === p)); });
f([].slice.call(o.querySelectorAll("[data-hfp-painel]"))).forEach(function (r) { r.hidden = r.getAttribute("data-hfp-painel") !== q; });
}
function m(o) {
var p = f(o.grupos).map(function (q) { return "<h4>" + g(q.nome) + '</h4><table class="hfp-t">' + f(q.linhas).map(function (r) { return "<tr><th>" + g(r[0]) + "</th><td>" + g(r[1]) + (r[2] ? "<small>" + g(r[2]) + "</small>" : "") + "</td></tr>"; }).join("") + "</table>"; }).join("");
return p || '<p class="muted">Esta família não tem outras propriedades além das medidas.</p>';
}
var n = {
VERSAO: 1, _uid: null, _props: null, _acoes: null, _aba: "ficha",
_ativo: function () { var o = a.BimPrevia; if (!o || typeof o.hidro !== "function") return true; try { return !!o.hidro(); } catch (p) { return true; } },
_ctx: function () {
var o = e(), p = null, q = a.BimInst; try { p = o && o.editarEstado ? o.editarEstado() : null; } catch (t) { p = null; }
if (!p || !p.estado || !q) return null;
var r = function (t, u, v) { return o.familiaAvaliar ? o.familiaAvaliar(t, u, v) : null; }, s = null;
try { s = q.rede(p.estado, r); } catch (t) { s = null; }
return { b: o, estado: p.estado, aval: r, R: s };
},
itensMenu: function (o) {
if (!o || !o.uid || !d() || !n._ativo()) return [];
var p = n._ctx(); if (!p || !d().alvo(p.estado, p.R, o.uid)) return [];
var q = String(o.uid);
return [{ id: "hid-ficha", rotulo: "Detalhamento da peça…", topo: true, fn: function () { n.abrir(q); } }];
},
_config: function (o) {
var p = a.BimInstUI, q = null, r = "", s = ""; n._acoes = []; n._props = null;
try { q = p && p.props ? p.props(o) : null; } catch (t) { q = null; }
if (q) {
n._props = q;
f(q.secoes).forEach(function (t) {
if (/^(Obra|Orçamento|Hidráulica)/.test(String(t.nome))) return;
f(t.params).forEach(function (u) {
if (u.leitura) return;
if (u.tipo === "lista") r += "<label><span>" + g(u.rotulo) + '</span><select data-hfp-pid="' + g(u.id) + '">' + f(u.opcoes).map(function (v) { return '<option value="' + g(v.id) + '"' + (String(v.id) === String(u.valor) ? " selected" : "") + ">" + g(v.rotulo) + "</option>"; }).join("") + "</select></label>";
else if (u.tipo === "botao" && typeof u.fn === "function") { n._acoes.push(u.fn); s += '<button type="button" class="btn sm" data-hfp-acao="' + (n._acoes.length - 1) + '">' + g((u.rotulo === "Trocar por" || u.rotulo === "Trocar para" ? u.rotulo + " " : "") + u.rotuloBotao) + "</button>"; }
});
});
}
if (!r && !s) r = '<p class="muted">Esta peça não tem o que configurar aqui. Os demais parâmetros estão em Propriedades.</p>';
return r + (s ? '<div class="hfp-bts">' + s + "</div>" : "");
},
propriedades: function (o, p, q, r) {
var s = a.Carregar; i();
function t() { var v = a.Gestao, w = ""; try { w = r && v && v._pesoFraseAntigoDe ? v._pesoFraseAntigoDe(r) : ""; } catch (x) { w = ""; } return w ? '<p class="hfp-aviso" data-hfp-peso-antigo>' + g(w) + "</p>" : ""; }
function u() { if (o && (!q || q())) o.innerHTML = a.HidProps ? t() + HidProps.html(HidProps.de(p)) : '<p class="hfp-aviso">As propriedades não carregaram. Confira a conexão e abra a ficha de novo.</p>'; }
if (a.HidProps || !s || !s.grupo || !s.temGrupo || !s.temGrupo("hidficha")) { u(); return; }
o.innerHTML = '<p class="muted" role="status">Carregando as propriedades…</p>';
s.grupo("hidficha").then(u, u);
},
abrir: function (o) {
var p = n._ctx(), q = a.JanelasFlut, r = a.HidCalcUI, s = r && r.estado ? r.estado.resultado : null, t = !!(s && r.modeloMudou && r.modeloMudou()); if (!p || !d() || !q) return null;
var u = null; try { u = d().montar(p.estado, p.aval, p.R, o, s, t); } catch (y) { u = null; if (a.console) console.error("ficha da peça", y); }
if (!u) { h("Não achei os dados desta peça."); return null; }
i();
try { var v = p.b.selecao ? f(p.b.selecao().uids) : []; if (v.length !== 1 || v[0] !== u.uid) p.b.selecionar([u.uid], "trocar"); } catch (y) {}
var w = q.abrir({ id: b, tipo: b, titulo: u.titulo, html: d().html(u, { config: n._config(u.uid), props: " ", aba: n._aba }), largura: j, aoFechar: function () { n._uid = null; } });
n._uid = u.uid;
if (w) {
var x = w.querySelector("[data-hfp-painel=props]"); if (x) n.propriedades(x, u.props, function () { return n._uid === u.uid; }, u.uid);
w.addEventListener("change", function (y) {
var z = y.target && y.target.getAttribute ? y.target.getAttribute("data-hfp-pid") : null; if (!z || !n._props || !n._props.onMudar) return;
n._props.onMudar(z, y.target.value); n._depois();
});
w.addEventListener("click", function (y) {
var z = y.target && y.target.closest ? y.target.closest("button") : null; if (!z) return;
var A = z.getAttribute("data-hfp-acao"), B = z.getAttribute("data-hfp-aba");
if (B) { n._aba = B; l(w, z, B); return; }
if (A != null && n._acoes[+A]) { n._acoes[+A](); n._depois(); }
});
}
return u;
},
abrirFamilia: function (o, p, q) {
var r = a.Carregar;
if (!d() && r && r.grupo && r.temGrupo && r.temGrupo("hidro")) { h("Abrindo a ficha…"); r.grupo("hidro").then(function () { h(""); if (a.HidFichaPecaUI) a.HidFichaPecaUI.abrirFamilia(o, p, q); }, function () { h("Não consegui abrir a ficha. Confira a conexão e tente de novo."); }); return null; }
var s = a.FamiliaUI, t = a.FamFicha, u = a.JanelasFlut; if (!s || !t || !d() || !u) return null;
var v = s.obter(o), w = !!(p || (s._tiposSel && s._tiposSel[o])); if (!v) return null;
var x = null; try { x = t.montar(v, p || (s._tiposSel || {})[o] || "", w); } catch (B) { x = null; if (a.console) console.error("ficha da família", B); }
if (!x) { h("Não achei os dados desta família."); return null; }
try { if (a.FamiliaCusto && FamiliaCusto.ficha) x.grupos = FamiliaCusto.ficha(v, x.tipoId).concat(f(x.grupos)); } catch (B) { if (a.console) console.error("custo na ficha", B); }
i();
var y = f(v.tipos).length > 1 ? '<label>Tipo <select data-hfp-tipo>' + f(v.tipos).map(function (B) { return '<option value="' + g(B.id) + '"' + (B.id === x.tipoId ? " selected" : "") + ">" + g(B.nome) + "</option>"; }).join("") + "</select></label>" : "";
var z = '<div class="hfp-topo">' + y + '<button type="button" class="btn sm primary" data-hfp-colocar>Colocar no modelo</button></div>';
var A = u.abrir({ id: b, tipo: b, titulo: x.titulo, html: z + d().html(x, { props: m(x), aba: q || "ficha" }), largura: k, aoFechar: function () { n._fam = null; } });
n._uid = null; n._fam = o;
if (A) {
A.addEventListener("change", function (B) {
if (!B.target || !B.target.hasAttribute || !B.target.hasAttribute("data-hfp-tipo")) return;
var C = B.target.value, D = A.querySelector("[data-hfp-aba][aria-selected=true]"), E = D ? D.getAttribute("data-hfp-aba") : "ficha";
if (s._tiposSel) s._tiposSel[o] = C;
try { if (s._el && s._el.querySelector('.fe-card[data-fam="' + o + '"]')) s.render(); } catch (G) {}
n.abrirFamilia(o, C, E);
var F = a.document.querySelector("#" + b + " [data-hfp-tipo]"); if (F && F.focus) F.focus();
});
A.addEventListener("click", function (B) {
var C = B.target && B.target.closest ? B.target.closest("button") : null; if (!C) return;
var D = C.getAttribute("data-hfp-aba");
if (D) { l(A, C, D); return; }
if (C.hasAttribute("data-hfp-colocar")) { var E = a.document.querySelector("#" + b + " [data-jn-acao=fechar]"); if (E) E.click(); s.colocar(v, x.tipoId); }
});
}
return x;
},
_depois: function () {
setTimeout(function () {
if (!n._uid || !a.document || !document.getElementById(b)) return;
var o = n._ctx(), p = []; try { p = f(e().selecao().uids); } catch (s) {}
var q = o && p.length === 1 && d().alvo(o.estado, o.R, p[0]) ? p[0] : n._uid;
if (o && d().alvo(o.estado, o.R, q)) n.abrir(q);
else { var r = document.querySelector("#" + b + " [data-jn-acao=fechar]"); if (r) r.click(); }
}, c);
}
};
a.HidFichaPecaUI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
