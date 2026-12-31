/*RA:de9b72a3a0f1740f95e66a55fe2d2cda:77d0d4130bff6f7e332cb8303d54a9c4*/
(function (a) {
"use strict";
function b() { return a.FamiliasCat || null; }
function c(l) { return l == null ? "" : String(l); }
function d(l) { return c(l).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
var e = { "ra-mob-sofa-reto": "sofa-3-lugares", "ra-mob-sofa-l": "sofa-canto-chaise", "ra-mob-poltrona": "poltrona", "ra-mob-mesa-centro": "mesa-centro", "ra-mob-rack-tv": "rack-painel-tv",
"ra-mob-aparador": "aparador", "ra-mob-tapete": "tapete", "ra-mob-mesa-jantar": "mesa-jantar-6", "ra-mob-banqueta": "banqueta-bancada", "ra-mob-cama": "cama-queen", "ra-mob-criado": "criado-mudo",
"ra-mob-guarda-roupa": "guarda-roupa-pronto", "ra-mob-escrivaninha": "escrivaninha-home-office", "ra-coz-geladeira": "geladeira", "ra-coz-lavadora": "lava-seca-maquina", "ra-lazer-espreguicadeira": "poltrona-externa-espreguicadeira" };
function f(l) { var m = c(l); if (/^ra-cat-/.test(m)) return m; return e[m] ? "ra-cat-" + e[m] : null; }
function g(l) {
if (!l) return false;
if (l.catalogo && b() && b().encaixeTroca) return b().encaixeTroca(l, l).centroAntes;
return /no centro da peça/.test(c(l.descricao));
}
function h(l, m, n, o, p) {
var q = g(m) ? -(+(n && n.Profundidade) || 0) / 2 : 0, r = g(o) ? -(+(p && p.Profundidade) || 0) / 2 : 0, s = q - r, t = +l.rotY || 0;
return { x: (+l.x || 0) + s * Math.sin(t), z: (+l.z || 0) + s * Math.cos(t), deslocamento: s };
}
function i(l, m, n, o, p, q, r) {
var s = { tipoId: p };
if (o && m && o.id !== m.id) { var t = h(l, m, n, o, q); s.famId = o.id; s.x = t.x; s.z = t.z; }
if (r) s.inst = { Acabamento: r };
return s;
}
var j = { famCatDe: f, encaixe: h, mudanca: i, centroDe: g, LEGADO: e };
var k = {
acoes: function (l) {
var m = a.BIM, n = m && m.instanciaInfo ? m.instanciaInfo(l) : null;
if (!n || !b() || !f(n.instancia.famId) || !b().obter(f(n.instancia.famId))) return [];
var o = this;
return [{ id: "mob-trocar", rotulo: "Trocar", tipo: "botao", rotuloBotao: "Trocar por…", fn: function () { o.abrirTroca(l); } },
{ id: "mob-fabricante", rotulo: "Fabricante", tipo: "botao", rotuloBotao: "Fabricante, linha e acabamento", fn: function () { o.abrirFabricante(l); } }];
},
_contexto: function (l) {
var m = a.BIM, n = m.instanciaInfo(l), o = a.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(n.instancia.famId) : null;
var p = f(n.instancia.famId), q = b().obter(p);
return { B: m, inf: n, famVelha: o || { id: n.instancia.famId }, famNova: q, valVelha: (n.avaliado && n.avaliado.valores) || {} };
},
_aplicar: function (l, m, n) {
var o = this._contexto(l), p = null;
o.famNova.tipos.forEach(function (s) { if (s.id === m) p = s; });
if (!p) return false;
var q = i(o.inf.instancia, o.famVelha, o.valVelha, o.famNova, m, p.valores, n);
var r = o.B.instanciaAlterar(l, q);
try { if (a.UI && UI.toast) UI.toast("Trocado por " + p.nome + " — " + (p.valores.Fonte_preco ? "R$ " + Number(p.valores.Preco_unitario).toFixed(2).replace(".", ",") : "") + (p.valores.Preco_provisorio ? " (PROVISÓRIO — cotar com o fornecedor: " + p.valores.Motivo_preco + ")" : "") + ". Ctrl+Z desfaz.", p.valores.Preco_provisorio ? "alerta" : "ok", 7000); } catch (s) {}
return r;
},
abrirTroca: function (l) {
var m = this._contexto(l), n = this, o = m.famNova.id === m.inf.instancia.famId ? m.inf.instancia.tipoId : (m.famNova.tipos[0] || {}).id;
var p = b().alternativas(m.famNova.id, o, 8);
var q = a.FamiliasMob && FamiliasMob.miniatura ? function (s) { try { return FamiliasMob.miniatura(m.famNova.id, s); } catch (t) { return ""; } } : function () { return ""; };
var r = '<div id="mob-troca" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;max-height:62vh;overflow:auto">' + p.map(function (s) {
var t = q(s.tipoId);
return '<button type="button" class="card" data-tipo="' + d(s.tipoId) + '" style="text-align:left;padding:8px;cursor:pointer;display:flex;gap:8px;align-items:center">' +
(t ? '<img src="' + t + '" width="72" height="72" alt="" style="flex:none;background:#f4f4f2;border-radius:6px">' : '<span style="width:72px;height:72px;flex:none"></span>') +
'<span style="font-size:12px;line-height:1.35"><b>' + d(s.nome.split(" — ")[0]) + '</b><br>' + d(s.fabricante || "") +
'<br>' + (s.largura * 100).toFixed(0) + ' × ' + (s.profundidade * 100).toFixed(0) + ' × ' + (s.altura * 100).toFixed(0) + ' cm<br><b>' + d(s.precoTexto) + '</b>' +
(s.provisorio ? '<br><span data-provisorio="1" title="' + d(s.motivoPreco) + '" style="color:#b45309;font-weight:600">provisório — cotar com o fornecedor</span><br><span style="opacity:.75">' + d(s.motivoPreco) + '</span>' : '') +
(s.altoPadrao ? ' <span style="color:#8a6d1d">· alto padrão</span>' : '') + (s.mesmoEstilo ? ' <span style="opacity:.7">· mesmo estilo</span>' : '') + '</span></button>';
}).join("") + '</div><p style="font-size:12px;opacity:.75;margin-top:8px">A peça nova fica no mesmo lugar e giro. Preço de fornecimento (sem montagem e frete), com a fonte no tipo. Ctrl+Z desfaz.</p>';
UI.modal("Trocar por… — " + m.famNova.nome, r, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
setTimeout(function () {
var s = document.getElementById("mob-troca"); if (!s) return;
s.addEventListener("click", function (t) { var u = t.target.closest ? t.target.closest("[data-tipo]") : null; if (!u) return; UI.fecharModal(); n._aplicar(l, u.getAttribute("data-tipo")); });
}, 0);
},
abrirFabricante: function (l) {
var m = this._contexto(l), n = this, o = b().arvore(m.famNova.id), p = b().ACABAMENTOS, q = m.inf.instancia.tipoId;
var r = 0, s = 0;
o.forEach(function (w, x) { w.linhas.forEach(function (y, z) { y.tipos.forEach(function (A) { if (A.tipoId === q) { r = x; s = z; } }); }); });
function t(w, x, y) { return w.map(function (z, A) { return '<option value="' + A + '"' + (A === x ? " selected" : "") + ">" + d(y(z)) + "</option>"; }).join(""); }
var u = Object.keys(p).map(function (w) { return '<optgroup label="' + d(w) + '">' + p[w].map(function (x) { return '<option value="' + d(x) + '">' + d(x) + "</option>"; }).join("") + "</optgroup>"; }).join("");
var v = '<div id="mob-fab" style="display:grid;gap:8px;min-width:min(520px,90vw)">' +
'<label>Fabricante<select data-f="fab">' + t(o, r, function (w) { return w.fabricante + (w.altoPadrao ? " (alto padrão)" : ""); }) + '</select></label>' +
'<label>Linha / modelo<select data-f="lin"></select></label><label>Peça (medida e preço)<select data-f="tipo"></select></label>' +
'<label>Acabamento da peça colocada<select data-f="acab"><option value="">— o da ficha —</option>' + u + '</select></label>' +
'<div data-f="info" style="font-size:12px;opacity:.8"></div></div>';
UI.modal("Fabricante, linha e acabamento — " + m.famNova.nome, v, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { var w = document.getElementById("mob-fab"); var x = w && w.querySelector('[data-f="tipo"]').value, y = w && w.querySelector('[data-f="acab"]').value; UI.fecharModal(); if (x) n._aplicar(l, x, y || null); } }]);
setTimeout(function () {
var w = document.getElementById("mob-fab"); if (!w) return;
var x = w.querySelector('[data-f="fab"]'), y = w.querySelector('[data-f="lin"]'), z = w.querySelector('[data-f="tipo"]'), A = w.querySelector('[data-f="info"]');
function B(E) { var F = o[+x.value] || o[0]; y.innerHTML = t(F.linhas, E || 0, function (G) { return G.linha; }); C(); }
function C() { var E = o[+x.value] || o[0], F = E.linhas[+y.value] || E.linhas[0]; z.innerHTML = F.tipos.map(function (G) { return '<option value="' + d(G.tipoId) + '"' + (G.tipoId === q ? " selected" : "") + ">" + d(G.nome.split(" — ")[1] || G.nome) + " — " + d(G.precoTexto) + "</option>"; }).join(""); D(); }
function D() { var E = o[+x.value] || o[0], F = E.linhas[+y.value] || E.linhas[0], G = F.tipos.filter(function (H) { return H.tipoId === z.value; })[0] || F.tipos[0]; A.textContent = G ? ("Acabamento da ficha: " + G.acabamento + " · " + G.fonte + (G.provisorio ? " · PREÇO PROVISÓRIO — cotar com o fornecedor: " + G.motivoPreco : "")) : ""; }
x.addEventListener("change", function () { B(0); }); y.addEventListener("change", C); z.addEventListener("change", D);
B(s);
}, 0);
}
};
a.MobTroca = j; a.MobTrocaUI = k;
if (typeof module !== "undefined" && module.exports) module.exports = { MobTroca: j, MobTrocaUI: k };
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
