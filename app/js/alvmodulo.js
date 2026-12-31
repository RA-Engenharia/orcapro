/*RA:26bdbca350c11e1fd3d1c6a81733248b:a0bc08526e80dee521509240bcea3b1b*/
(function (a) {
"use strict";
function b(o) { return Array.isArray(o) ? o : []; }
function c(o, p) { var q = Number(o); return isFinite(q) ? q : (p || 0); }
function d(o) { return String(o == null ? "" : o).replace(/[&<>"]/g, function (p) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[p]; }); }
function e(o, p) { var q = Number(o); return isFinite(q) ? q.toFixed(p == null ? 2 : p).replace(".", ",") : "-"; }
function f(o, p, q) { try { if (a.UI && UI.toast) UI.toast(o, p || "info", q); } catch (r) {} }
function g() { var o = a.BIM, p = o && o.editarEstado ? o.editarEstado() : null; return p ? p.estado : { caixas: [] }; }
function h(o) { var p = a.BIM; try { return a.BimEdit && p && p.familiaAvaliar ? BimEdit.vaosDasParedes(o, function (q, r, s) { return p.familiaAvaliar(q, r, s); }) : {}; } catch (q) { return {}; } }
var i = /^ra-alv-/;
function j(o, p, q, r) {
var s = a.AlvAssentamento, t = a.AlvAssentamento3D, u = a.AlvUnidades, v = { paredes: [], marcadas: 0, total: 0, graute: { verga: 0, contraverga: 0, cinta: 0 } };
if (!s || !t || !u || !q || !r) return v;
var w = t.paredesDoEstado(o, p || {}, true, q, r);
var x = {}, y = 0; try { var z = a.AlvEstrutural && AlvEstrutural.doModelo(o, p || {}, {}); x = (z && z.paredes) || {}; } catch (A) {}
b(w).forEach(function (A) {
var B = u.familia(A.fam); if (!B || B.funcao !== "estrutural") return;
var C = s.paginar(A.entrada, A.junta ? { junta: A.junta } : null);
var D = { id: A.id, nome: x[A.id] ? x[A.id].nome : "não marcada " + (++y), familia: B.rotulo || A.fam, marcada: !!(A.c && A.c.graute && A.c.graute.ativo), L: A.entrada.L, ok: !!(C && C.ok), motivo: (C && C.motivo) || "", vergas: [], lajeNoTopo: b(A.entrada.apoios).length > 0, mU: 0, mJ: 0, canaletaJ: null, avisos: b(C && C.avisos).slice() };
v.total++; if (D.marcada) v.marcadas++;
if (D.ok) {
b(C.vergas).forEach(function (F) {
var G = b(A.entrada.vaos)[F.vao] || {};
D.vergas.push({ tipo: F.tipo, vao: G.tipo || "vão", largura: c(G.x1) - c(G.x0), comprimento: F.comprimento, apoio: F.apoio, modo: F.modo, viga: !!F.viga, fonte: typeof F.fonte === "string" ? F.fonte : "" });
});
b(C.pecas).forEach(function (F) { if (!F.cinta) return; if (F.papel === "canaleta-j") D.mJ += c(F.c); else D.mU += c(F.c); });
D.canaletaJ = C.canaletaJ || null;
var E = C.grauteM3Por || {}; v.graute.verga += c(E.verga); v.graute.contraverga += c(E.contraverga); v.graute.cinta += c(E.cinta);
}
v.paredes.push(D);
});
return v;
}
function k(o) {
if (!o.total) return '<p data-alvmod="vazio"><b>Nenhuma parede de bloco estrutural no modelo.</b> Desenhe a parede em Arquitetura › Parede e escolha um tipo dos grupos "Bloco de concreto estrutural" (ou cerâmico estrutural).</p>';
return '<p class="muted" style="margin:0 0 8px">' + o.total + " parede(s) de bloco estrutural; " + o.marcadas + " marcada(s) para o cálculo e o caderno (botão Paredes e graute).</p>";
}
function l(o) {
var p = k(o); if (!o.total) return p;
var q = [];
o.paredes.forEach(function (r) {
r.vergas.forEach(function (s) {
q.push("<tr><td>" + d(r.nome) + "</td><td>" + d(s.vao) + " de " + e(s.largura) + " m</td><td>" + (s.tipo === "verga" ? "Verga" : "Contraverga") + '</td><td class="n">' + e(s.comprimento) + '</td><td class="n">' + e(s.apoio * 100, 0) + "</td><td>" + (s.modo === "concreto" ? "Viga de concreto, escolhida no cálculo" : s.viga ? "Vão grande: é viga, calcule" : s.modo === "canaleta" ? "Canaleta grauteada" : "Pré-moldada") + "</td></tr>");
});
});
if (!q.length) return p + '<p data-alvmod="sem-vaos">Essas paredes não têm porta nem janela: não há verga nem contraverga.</p>';
p += '<p class="muted" style="margin:0 0 8px">Saem sozinhas sobre e sob cada vão, na elevação, no 3D e no caderno.</p>';
p += '<div style="max-height:46vh;overflow:auto"><table class="tbl" data-alvmod="vergas"><thead><tr><th>Parede</th><th>Vão</th><th>Elemento</th><th class="n">Comprimento (m)</th><th class="n">Apoio (cm)</th><th>Como sai</th></tr></thead><tbody>' + q.join("") + "</tbody></table></div>";
p += "<p>Graute das canaletas: verga " + e(o.graute.verga, 3) + " m³; contraverga " + e(o.graute.contraverga, 3) + " m³. O ferro e a verificação saem em Calcular alvenaria.</p>";
return p;
}
function m(o) {
var p = k(o); if (!o.total) return p;
p += '<p class="muted" style="margin:0 0 8px">A última fiada é a cinta, toda em canaleta grauteada. Laje de um lado só no topo (parede de borda): canaleta J, aba alta para fora. Laje dos dois lados ou sem laje: canaleta U. A laje lida é a do modelo.</p>';
p += '<div style="max-height:46vh;overflow:auto"><table class="tbl" data-alvmod="cinta"><thead><tr><th>Parede</th><th>Bloco</th><th>Laje no topo</th><th class="n">Canaleta J (m)</th><th>Peça J</th><th class="n">Canaleta U (m)</th></tr></thead><tbody>';
o.paredes.forEach(function (r) {
p += "<tr><td>" + d(r.nome) + "</td><td>" + d(r.familia) + "</td><td>" + (r.lajeNoTopo ? "De um lado (borda)" : "Não é borda") + '</td><td class="n">' + e(r.mJ) + "</td><td>" + (r.canaletaJ ? d(r.canaletaJ.nome) : "-") + '</td><td class="n">' + e(r.mU) + "</td></tr>";
});
p += "</tbody></table></div>";
var q = [];
o.paredes.forEach(function (r) { if (!r.ok) q.push(r.nome + ": " + (r.motivo || "não paginou")); r.avisos.forEach(function (s) { if (/canaleta|laje|cinta/i.test(s)) q.push(r.nome + ": " + s); }); });
if (q.length) p += '<div data-alvmod="avisos" style="margin-top:8px"><b>Conferir</b><ul>' + q.slice(0, 12).map(function (r) { return "<li>" + d(r) + "</li>"; }).join("") + "</ul></div>";
p += "<p>Graute da cinta: " + e(o.graute.cinta, 3) + " m³.</p>";
return p;
}
var n = {
FILTRO_PECAS: i, levantar: j, htmlVergas: l, htmlCinta: m, _G: null,
registrar: function (o, p) {
var q = this; this._G = p || null;
o["alv-pecas"] = function () { q.pecas(); return true; };
o["alv-vergas"] = function () { q.janela("vergas"); return true; };
o["alv-cinta"] = function () { q.janela("cinta"); return true; };
o["alv-caderno"] = function () { q.caderno(); return true; };
},
pecas: function () {
var o = this._G, p = a.FamiliaUI;
if (!p || !o || !o._famAbrir) { f("A biblioteca de famílias não carregou. Recarregue a página.", "erro"); return false; }
try { if (o._famSync) o._famSync(true); o._famAbrir("biblioteca"); } catch (q) { f("Não consegui abrir a biblioteca de famílias.", "erro"); return false; }
p._filtroId = i; p._filtroRotulo = "Alvenaria estrutural (peças)"; p._busca = "";
try { p.render(); } catch (q) {}
return true;
},
ler: function () {
var o = g(), p = a.BimArq;
return j(o, h(o), p && p.frameDe, p && p.aMundo);
},
janela: function (o) {
var p = this;
if (!a.UI || !a.AlvAssentamento3D || !a.BimArq) { f("O assentamento da alvenaria não carregou. Recarregue a página.", "erro"); return false; }
var q = this.ler(), r = '<div data-alvmod="' + o + '-janela" data-modal-largo="1">' + (o === "cinta" ? m(q) : l(q)) + "</div>";
var s = [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }];
if (q.total) s.unshift({ texto: "Ver no 3D", classe: "ghost", onClick: function () { UI.fecharModal(); p.ver3d(); } }, { texto: "Calcular alvenaria", classe: "ghost", onClick: function () { UI.fecharModal(); setTimeout(function () { if (a.AlvEstruturalUI) AlvEstruturalUI.abrir(); }, 60); } });
UI.modal(o === "cinta" ? "Cinta e canaleta J" : "Vergas e contravergas", r, s);
return true;
},
ver3d: function () {
var o = a.AlvAssentamento3D; if (!o) return false;
var p = o.alternar(true), q = p && p.resumo ? p.resumo.paredes : 0;
f(q ? "Alvenaria assentada ligada: aproxime para ver bloco a bloco (o botão Alvenaria assentada desliga)." : "Nenhuma parede de alvenaria do modelo para assentar.", q ? "ok" : "alerta");
return true;
},
caderno: function () {
var o = a.AlvEstruturalUI;
if (!o) { f("O cálculo da alvenaria não carregou. Recarregue a página.", "erro"); return false; }
if (o.abrir() === false) return false;
o.acao("calcular");
if (!o._x || !o._x.r) { f("O caderno sai depois do cálculo: veja na janela o que falta.", "aviso", 8000); return false; }
o.acao("caderno");
return true;
}
};
a.AlvModulo = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
