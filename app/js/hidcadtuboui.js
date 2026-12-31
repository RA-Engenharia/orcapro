/*RA:ec3a9e9ad49d6d83f040cdbce0323a57:c0c0b848556c706c5170b5763f020fc8*/
(function (a) {
"use strict";
function b(m) { return a[m] || null; }
function c(m) { return Array.isArray(m) ? m : []; }
function d(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function e(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); } catch (n) {} }
function f(m, n, o) { try { if (a.UI && a.UI.toast) a.UI.toast(m, n || "info", o || 7000); } catch (p) {} }
function g(m) { if (m == null) return NaN; var n = Number(String(m).replace(",", ".").trim()); return isFinite(n) ? n : NaN; }
function h(m, n) { return (Math.round(m * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
var i = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"];
var j = { agua_fria: /(^|[^A-Z])AF([^A-Z]|$)|AGUA.?FRIA|FRIA|HID.*AF|AGUA/i, agua_quente: /(^|[^A-Z])AQ([^A-Z]|$)|QUENTE/i, esgoto: /(^|[^A-Z])ES([^A-Z]|$)|ESGOTO|SANIT/i, ventilacao: /(^|[^A-Z])(VE|VT)([^A-Z]|$)|VENT/i, pluvial: /(^|[^A-Z])(AP|PL)([^A-Z]|$)|PLUV|CALHA/i };
var k = { agua_fria: 0.60, agua_quente: 0.60, ventilacao: 2.50 };
var l = {
VERSAO: 1, ultimo: null, opc: null, _sel: {}, _selSegs: null, _pickEnter: null, _realceId: null,
_ctx: function () { var m = b("HidKitUI"); return m && m._ctx ? m._ctx() : null; },
_B2: function () { return b("Bim2D"); },
niveis: function () {
var m = l._B2(); if (!m || !m.niveis || !m.cadLista) return [];
var n = []; try { c(m.niveis()).forEach(function (o) { if (c(m.cadLista(o.id)).length) n.push(o); }); } catch (o) { n = []; }
return n;
},
_nivelPorId: function (m) { return l.niveis().filter(function (n) { return String(n.id) === String(m); })[0] || null; },
_nivelPadrao: function (m) {
var n = null; try { var o = b("BIM"), p = o && o._instCtx ? o._instCtx() : null; if (p && p.edit && isFinite(+p.edit.base)) n = +p.edit.base; } catch (s) {}
if (n == null || !m.length) return m[0] || null;
var q = m[0], r = Infinity; m.forEach(function (s) { var t = Math.abs((+s.y || 0) - n); if (t < r) { r = t; q = s; } });
return q;
},
segsDoNivel: function (m) { var n = l._B2(); if (!n || !n.cadGeometria) return []; try { return c(n.cadGeometria(m, true).segs); } catch (o) { return []; } },
_caixas: function (m) { var n = b("HidCadTubo"); return n ? n.caixasDoEstado(m) : []; },
_defaults: function (m) {
var n = b("BimInst"), o = n && n.SISTEMAS[m], p = o && n.MATERIAIS[o.material], q = b("BimInstUI"), r = q && q.cfg;
var s = r && r.sistema === m && r.dn > 0 ? r.dn : (p && p.dn ? p.dn : 25);
var t = o && o.gravidade ? -((q && q.COBRIMENTO != null ? q.COBRIMENTO : 0.02) + s / 2000) : (k[m] != null ? k[m] : 0.6);
return { dn: s, cota: t, material: o ? o.material : "" };
},
abrir: function (m) {
m = m || {}; var n = a.UI, o = b("HidCadTubo"), p = b("BimInst");
if (!n || !n.modal || !o || !p) { f("Tubos pelas linhas do DWG: abra o BIM (módulos não carregados).", "aviso"); return null; }
var q = l._ctx(); if (!q) { f("Tubos pelas linhas do DWG: abra o modelo 3D (BIM) primeiro.", "aviso"); return null; }
var r = l.niveis();
if (!r.length) {
var s = "Não há desenho CAD vinculado. Vincule o DWG ou DXF do hidráulico em Propriedades › Vínculos CAD (um por pavimento) e escolha este comando de novo.";
l.ultimo = { ok: false, motivo: s }; e(s); f(s, "aviso", 10000); return null;
}
var t = l.opc || (l.opc = {});
var u = l._nivelPorId(t.nivelId) || l._nivelPadrao(r); t.nivelId = u.id;
var v = l.segsDoNivel(u.id);
if (!v.length) {
var w = "O desenho vinculado do pavimento " + (u.nome || u.id) + " não tem linhas que eu consiga ler. Vincule de novo o DWG ou DXF (Propriedades › Vínculos CAD).";
l.ultimo = { ok: false, motivo: w }; e(w); f(w, "aviso", 10000); return null;
}
t.sistema = i.indexOf(t.sistema) >= 0 ? t.sistema : "agua_fria";
var x = l._defaults(t.sistema), y = p.SISTEMAS[t.sistema];
if (t.dn == null || t.sistemaDn !== t.sistema) { t.dn = x.dn; t.cota = x.cota; t.material = x.material; t.sistemaDn = t.sistema; }
var z = o.camadas(v), A = Object.keys(l._sel).length;
if (!c(t.camadas).length && !A) t.camadas = z.filter(function (K) { return j[t.sistema].test(K.nome); }).map(function (K) { return K.nome; });
var B = l._caixas(q.estado);
var C = r.map(function (K) { return '<option value="' + d(K.id) + '"' + (String(K.id) === String(u.id) ? " selected" : "") + ">" + d(K.nome || K.id) + "</option>"; }).join("");
var D = i.map(function (K) { return '<option value="' + K + '"' + (K === t.sistema ? " selected" : "") + ">" + d(p.SISTEMAS[K].nome) + "</option>"; }).join("");
var E = y.materiais.map(function (K) { return '<option value="' + K + '"' + (K === t.material ? " selected" : "") + ">" + d(p.MATERIAIS[K] && p.MATERIAIS[K].nome ? p.MATERIAIS[K].nome : K) + "</option>"; }).join("");
var F = '<option value="auto">Automática: a ponta mais perto de caixa ou ralo' + (B.length ? " (" + B.length + " no projeto)" : " (não há caixa no projeto)") + "</option>" +
'<option value="ponto"' + (t.saidaModo === "ponto" ? " selected" : "") + ">Digitar o ponto de saída (x; y, em metros da planta)</option>";
var G = z.map(function (K, L) {
var M = c(t.camadas).indexOf(K.nome) >= 0;
return '<label style="display:flex;gap:6px;align-items:center;margin:0 0 2px"><input type="checkbox" data-hct-cam="' + d(K.nome) + '"' + (M && !A ? " checked" : "") + (A ? " disabled" : "") + "> <b>" + d(K.nome) + "</b> <span class=\"muted\">" + K.n + " linha" + (K.n > 1 ? "s" : "") + ", " + h(K.comprimento, 1) + " m</span></label>";
}).join("");
var H = '<div id="hct" style="font-size:13px">' +
'<p class="muted" style="margin:0 0 8px">O hidráulico desenhado em 2D no DWG vira tubo ligado no modelo: o que está a até 2 cm junta, as linhas ficam em 45° e 90° (até 3° de erro) e o resto aparece na lista do que não virou tubo.</p>' +
(m.erro ? '<div style="border:1px solid var(--aviso,#c80);border-radius:10px;padding:6px 10px;margin-bottom:8px">' + d(m.erro) + "</div>" : "") +
'<div style="display:grid;grid-template-columns:150px 1fr;gap:6px 8px;align-items:center;margin-bottom:8px">' +
(r.length > 1 ? '<label>Pavimento</label><select id="hct-nivel">' + C + "</select>" : "") +
'<label>Sistema</label><select id="hct-sis">' + D + "</select>" +
'<label>DN (mm)</label><input id="hct-dn" inputmode="decimal" value="' + d(String(t.dn).replace(".", ",")) + '">' +
'<label>Material</label><select id="hct-mat">' + E + "</select>" +
'<label id="hct-cota-r">' + (y.gravidade ? "Cota do início (m do piso)" : "Altura do tubo (m do piso)") + '</label><input id="hct-cota" inputmode="decimal" value="' + d(String(Math.round(t.cota * 1000) / 1000).replace(".", ",")) + '">' +
'<label class="hct-g"' + (y.gravidade ? "" : ' style="display:none"') + ">Declividade (%)</label><input class=\"hct-g\" id=\"hct-decl\" inputmode=\"decimal\" placeholder=\"mínima do DN\" value=\"" + d(t.declividade ? String(t.declividade).replace(".", ",") : "") + '"' + (y.gravidade ? "" : ' style="display:none"') + ">" +
'<label class="hct-g"' + (y.gravidade ? "" : ' style="display:none"') + ">Saída do esgoto</label><span class=\"hct-g\"" + (y.gravidade ? "" : ' style="display:none"') + '><select id="hct-saida">' + F + '</select> <input id="hct-saida-xy" placeholder="x; y" style="width:110px' + (t.saidaModo === "ponto" ? "" : ";display:none") + '" value="' + d(t.saidaTxt || "") + '"></span>' +
"</div>" +
'<div style="margin:6px 0 4px"><b>Linhas do desenho</b></div>' +
(A ? '<div style="margin-bottom:6px">Usando as <b>' + (l._selSegs ? l._selSegs.length : 0) + " linhas escolhidas na planta</b> (" + A + " polilinha" + (A > 1 ? "s" : "") + "). <a href=\"#\" id=\"hct-limpar\">Voltar às camadas</a></div>" : "") +
'<div id="hct-cams" style="max-height:170px;overflow:auto;border:1px solid var(--linha,#ccc);border-radius:8px;padding:6px 8px">' + G + "</div>" +
'<div style="margin-top:6px"><button type="button" id="hct-clicar">Escolher clicando na planta</button> <span class="muted" style="font-size:12px">clique linhas ou polilinhas do desenho; Enter volta aqui</span></div>' +
"</div>";
var I = n.modal("Tubos pelas linhas do DWG", H, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { l._guardar(); n.fecharModal(); l._limparRealce(); } },
{ texto: "Ver prévia", classe: "primary", onClick: function () { l._guardar(); n.fecharModal(); l.previa(); } }
]);
var J = function (K) { return document.getElementById(K); };
if (J("hct-sis")) J("hct-sis").addEventListener("change", function () { l._guardar(); l.opc.sistemaDn = null; l.opc.camadas = []; l.opc.declividade = ""; n.fecharModal(); l.abrir(); });
if (J("hct-nivel")) J("hct-nivel").addEventListener("change", function () { l._guardar(); l._sel = {}; l._selSegs = null; l._limparRealce(); l.opc.camadas = []; n.fecharModal(); l.abrir(); });
if (J("hct-saida")) J("hct-saida").addEventListener("change", function () { var K = J("hct-saida-xy"); if (K) K.style.display = J("hct-saida").value === "ponto" ? "" : "none"; });
if (J("hct-limpar")) J("hct-limpar").addEventListener("click", function (K) { K.preventDefault(); l._guardar(); l._sel = {}; l._selSegs = null; l._limparRealce(); l.opc.camadas = []; n.fecharModal(); l.abrir(); });
if (J("hct-clicar")) J("hct-clicar").addEventListener("click", function () { l._guardar(); n.fecharModal(); l.escolherClicando(); });
return I;
},
_guardar: function () {
var m = l.opc || (l.opc = {}), n = function (p) { return document.getElementById(p); };
if (!n("hct")) return;
if (n("hct-nivel")) m.nivelId = n("hct-nivel").value;
if (n("hct-sis")) m.sistema = n("hct-sis").value;
if (n("hct-dn")) m.dn = g(n("hct-dn").value);
if (n("hct-mat")) m.material = n("hct-mat").value;
if (n("hct-cota")) m.cota = g(n("hct-cota").value);
if (n("hct-decl")) { var o = g(n("hct-decl").value); m.declividade = isFinite(o) ? o : ""; }
if (n("hct-saida")) m.saidaModo = n("hct-saida").value;
if (n("hct-saida-xy")) m.saidaTxt = n("hct-saida-xy").value;
if (n("hct-cams") && !Object.keys(l._sel).length) m.camadas = [].slice.call(document.querySelectorAll("#hct-cams [data-hct-cam]")).filter(function (p) { return p.checked; }).map(function (p) { return p.getAttribute("data-hct-cam"); });
},
_plantaDoNivel: function (m) {
var n = l._B2(), o = b("BimInstUI"), p = null;
if (!n || !n.def) return null;
try { var q = o && o._vistaAtiva ? o._vistaAtiva() : null; if (q && q.tipo === "2d") { var r = n.def(q.id); if (r && r.tipo === "planta" && r.nivel && String(r.nivel.id) === String(m) && n._cache && n._cache[q.id]) p = q.id; } } catch (s) {}
if (!p && n._cache) Object.keys(n._cache).forEach(function (s) { if (p) return; var t = null; try { t = n.def(s); } catch (u) {} if (t && t.tipo === "planta" && t.nivel && String(t.nivel.id) === String(m)) p = s; });
return p;
},
escolherClicando: function () {
var m = l._B2(), n = b("HidCadTubo"), o = l.opc || {}, p = l._nivelPorId(o.nivelId);
if (!m || !m.escolherLinhasCad || !n || !p) return false;
var q = l._plantaDoNivel(p.id);
if (!q) { var r = "Para clicar nas linhas, abra a planta (vista 2D) do pavimento " + (p.nome || p.id) + " com o desenho CAD à vista e use o botão de novo. (Dá para usar as camadas sem a planta.)"; f(r, "aviso", 10000); e(r); l.abrir({ erro: r }); return false; }
var s = l.segsDoNivel(p.id);
var t = function () { var w = m._cache[q], x = 0.1; try { var y = w.svg.getScreenCTM(); if (y && y.a) x = Math.max(0.02, 12 / Math.abs(y.a)); } catch (z) {} return x; };
var u = function () {
var w = Object.keys(l._sel).length, x = l._selSegs ? l._selSegs.length : 0, y = 0;
c(l._selSegs).forEach(function (z) { y += Math.sqrt(Math.pow(z.x2 - z.x1, 2) + Math.pow(z.y2 - z.y1, 2)); });
e(w ? w + " polilinha" + (w > 1 ? "s" : "") + " (" + x + " linhas, " + h(y, 2) + " m) escolhida" + (w > 1 ? "s" : "") + ". Clique mais linhas (clicar de novo numa escolhida tira). Enter volta ao diálogo; Esc cancela." : "Clique uma linha ou polilinha do desenho do hidráulico. Enter volta ao diálogo; Esc cancela.");
};
var v = function () {
var w = []; Object.keys(l._sel).forEach(function (x) { l._sel[x].forEach(function (y) { if (w.indexOf(y) < 0) w.push(y); }); });
l._selSegs = w.sort(function (x, y) { return x - y; }).map(function (x) { return s[x]; });
l._realce(q, l._selSegs);
};
m.escolherLinhasCad(q, function (w) {
var x = n.polilinhaEm(s, w, t());
if (!x) { e("Nenhuma linha do desenho perto do clique. Clique em cima de uma linha do hidráulico."); return; }
var y = x.camada + "#" + Math.min.apply(null, x.indices);
if (l._sel[y]) delete l._sel[y]; else l._sel[y] = x.indices;
v(); u();
});
if (l._pickEnter) document.removeEventListener("keydown", l._pickEnter, true);
l._pickEnter = function (w) {
if (w.key === "Enter" && m._pick && m._pick.modo === "linhas") {
w.preventDefault(); w.stopPropagation(); m.cancelarTraco(true);
document.removeEventListener("keydown", l._pickEnter, true); l._pickEnter = null;
l.abrir();
} else if (w.key === "Escape") { document.removeEventListener("keydown", l._pickEnter, true); l._pickEnter = null; l._sel = {}; l._selSegs = null; l._limparRealce(); }
};
document.addEventListener("keydown", l._pickEnter, true);
v(); u();
return true;
},
_realce: function (m, n) {
var o = l._B2(), p = o && o._cache ? o._cache[m] : null; if (!p || !p.svg) return;
var q = "http://www.w3.org/2000/svg", r = p.svg.querySelector("g.d2-cadsel");
if (!r) { r = document.createElementNS(q, "g"); r.setAttribute("class", "d2-cadsel"); r.setAttribute("pointer-events", "none"); p.svg.appendChild(r); }
while (r.firstChild) r.removeChild(r.firstChild);
c(n).forEach(function (s) {
var t = document.createElementNS(q, "line");
t.setAttribute("x1", s.x1); t.setAttribute("y1", s.y1); t.setAttribute("x2", s.x2); t.setAttribute("y2", s.y2);
t.setAttribute("stroke", "#e6007e"); t.setAttribute("stroke-width", "3"); t.setAttribute("vector-effect", "non-scaling-stroke"); r.appendChild(t);
});
l._realceId = m;
},
_limparRealce: function () {
var m = l._B2(), n = m && m._cache && l._realceId ? m._cache[l._realceId] : null;
if (n && n.svg) { var o = n.svg.querySelector("g.d2-cadsel"); if (o && o.parentNode) o.parentNode.removeChild(o); }
l._realceId = null;
},
_parametros: function (m) {
var n = l.opc || {}, o = l._nivelPorId(n.nivelId); if (!o) return { erro: "Escolha o pavimento." };
var p = l.segsDoNivel(o.id), q = Object.keys(l._sel).length;
var r = q && l._selSegs && l._selSegs.length ? l._selSegs : p, s = q ? [] : c(n.camadas);
if (!q && !s.length) return { erro: "Marque ao menos uma camada do desenho (ou escolha as linhas clicando na planta)." };
if (!isFinite(n.dn) || !(n.dn > 0)) return { erro: "Informe o DN (mm)." };
if (!isFinite(n.cota)) return { erro: "Informe a " + (b("BimInst").SISTEMAS[n.sistema].gravidade ? "cota do início" : "altura do tubo") + " em metros." };
var t = +o.y || 0, u = { sistema: n.sistema, dn: n.dn, material: n.material, cota: t + n.cota, camadas: s, caixas: l._caixas(m.estado), prefixo: "cad" };
if (isFinite(n.declividade) && n.declividade > 0) u.declividade = n.declividade;
if (n.saidaModo === "ponto") {
var v = String(n.saidaTxt || "").split(/[;\s]+/).filter(Boolean).map(g);
if (v.length < 2 || !isFinite(v[0]) || !isFinite(v[1])) return { erro: "Digite o ponto de saída como \"x; y\" em metros (as coordenadas da planta)." };
u.saida = { x: v[0], y: v[1] };
}
return { o: u, segs: r, nv: o };
},
previa: function () {
var m = l._ctx(), n = b("HidCadTubo"), o = b("HidEditarUI");
if (!m || !n) { f("Tubos pelas linhas do DWG: abra o BIM.", "aviso"); return null; }
var p = l._parametros(m); if (p.erro) { l.ultimo = { ok: false, motivo: p.erro }; l.abrir({ erro: p.erro }); return null; }
try { p.o.ops = a.BIM && a.BIM.editarOps ? a.BIM.editarOps() : []; } catch (v) {}
p.o.avaliarFam = m.avaliarFam;
var q = n.criar(m.estado, p.segs, p.o); l.ultimo = q;
try { var r = b("HidPavimentos"), s = a.BimEdit && a.BimEdit.niveisAtuais ? a.BimEdit.niveisAtuais() : []; if (r && r.carimbar && q && q.ok && p.nv) c(q.ops).forEach(function (v) { r.carimbar(v, p.nv.id, m.estado, s); }); } catch (v) { }
q.avisos = c(q.avisos).slice();
c(q.naoVirou).slice(0, 6).forEach(function (v) { q.avisos.push("Não virou tubo" + (v.a ? " (em " + h(v.a.x, 2) + "; " + h(v.a.y, 2) + ")" : "") + ": " + v.texto + "."); });
if (c(q.naoVirou).length > 6) q.avisos.push("… e mais " + (q.naoVirou.length - 6) + " linha(s) que não viraram tubo.");
if (!q.ok) { var t = "Tubos pelas linhas do DWG: " + q.motivo; e(t); f(t, "aviso", 10000); l.abrir({ erro: q.motivo + (c(q.naoVirou).length ? " (" + q.naoVirou.length + " linha(s) ficaram de fora: " + q.naoVirou[0].texto + ")" : "") }); return null; }
var u = o && o._abrir ? o._abrir(m, "Tubos pelas linhas do DWG", function () { return q; }, 1) : null;
if (!u) { f("Tubos pelas linhas do DWG: a prévia do hidro não carregou.", "aviso"); return null; }
l._limparRealce(); l._sel = {}; l._selSegs = null;
return u;
},
registrar: function (m, n) {
n = n || a.BimRibbon; if (!n || !m) return false;
var o = "hid-cad-tubo";
if (!(n.comando && n.comando(o))) try {
n.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [
{ id: o, rotulo: "Tubos pelas\nlinhas do DWG", icone: "grade", grande: true,
dica: "O hidráulico desenhado em 2D no DWG vinculado vira tubo ligado no modelo: escolha o sistema, o DN e a altura (esgoto: cota do início, declividade e saída) e as camadas — ou clique as linhas na planta. Junta pontas a 2 cm, endireita 45° e 90°, o tê e o joelho saem sozinhos, a ponta que cai no tubo que já existe (mesmo sistema, até 5 cm) liga nele — no meio, o existente é dividido sem luva — e o que não virou tubo ou não ligou vem listado com o motivo. Prévia, Enter cria, um Ctrl+Z desfaz." }
]);
} catch (q) {}
m[o] = function () { l.abrir(); return true; };
try { var p = a.BimDisciplinas; if (p && p.declarar) p.declarar([o], "hidraulica"); } catch (q) {}
return true;
},
_registrarTarde: function () {
try {
var m = a.BimRibbon, n = a.BimCmd; if (!m || !n || !m.aba || !m.aba("instalacoes") || (m.comando && m.comando("hid-cad-tubo"))) return false;
var o = {}; l.registrar(o, m); n.registrar(o);
var p = a.BimShell; if (p && p.pintarFita && p._raiz) p.pintarFita();
return true;
} catch (q) { return false; }
}
};
(function m() {
var n = a.HidKitUI; if (!n || n._hidCadTuboEmbrulho) return;
n._hidCadTuboEmbrulho = true;
var o = n.registrar;
if (typeof o === "function") n.registrar = function (p, q) { var r = o.apply(this, arguments); try { l.registrar(p, q); } catch (s) {} return r; };
})();
a.HidCadTuboUI = l;
if (a.document && a.setTimeout) a.setTimeout(function () { l._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
