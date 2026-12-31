/*RA:c1c64a3353dfc5a7c5b830b7cf3ff90a:09d81aa91ed90df9eb2e2be1f3670ebb*/
(function (a) {
"use strict";
function b(p) { return Array.isArray(p) ? p : []; }
function c(p) { return typeof p === "number" && isFinite(p); }
function d(p) { return String(p == null ? "" : p).replace(/[&<>"]/g, function (q) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[q]; }); }
function e(p) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(p); } catch (q) {} }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (p) { return false; } }
function g() { return a.BimTelhadoParam || null; }
function h() { return a.BIM || null; }
function i() { try { var p = h(); return p && p.editarEstado ? p.editarEstado().estado : null; } catch (q) { return null; } }
function j() {
var p = null, q = null;
try {
var r = a.Gestao, s = a.Store, t = a.Auth;
if (r && r._bimSel && s && t) { p = s.obter(t.empresaId(), "obras", r._bimSel) || null; if (p && p.clienteId) q = s.obter(t.empresaId(), "clientes", p.clienteId) || null; }
} catch (u) { }
return { obra: p, cliente: q };
}
function k() { try { var p = a.Gestao; return p && p._nivLer ? (a.Niveis && a.Niveis.listar ? a.Niveis.listar(p._nivLer()) : p._nivLer()) || [] : []; } catch (q) { return []; } }
function l() {
var p = b(k()).filter(function (q) { return q && c(Number(q.elevacao)); });
p.sort(function (q, r) { return Number(r.elevacao) - Number(q.elevacao); });
return p[0] || null;
}
function m(p) {
var q = -Infinity;
b(p && p.caixas).forEach(function (r) { var s = (+r.cy || 0) + (+r.altura || 0) / 2; if (s > q) q = s; });
b(p && p.telhados).forEach(function (r) { if (r && r.ok && c(+r.cotaCumeeira)) q = Math.max(q, +r.cotaCumeeira); });
return isFinite(q) ? q : null;
}
var n = { "refazer-verificacao": "Refazer a verificação das terças", "inverter-queda": "Inverter queda", "informar-v0": "Informar V0 (campo abaixo)" };
var o = {
ativo: f,
mudar: function (p, q, r) {
var s = String(p || "").replace(/^edit:/, "");
if (q === "tpc:v0") return this.refazer(s, r);
return false;
},
abrirPlantaCobertura: function () {
var p = l(), q = a.Bim2D, r = a.BimModeloVista;
if (!p || !q || !q.criarPlantaCobertura) return null;
var s = r && r.estado ? r.estado() : null, t = null;
if (s && s.vistas) Object.keys(s.vistas).forEach(function (v) { var w = s.vistas[v]; if (w && w.modeloId === "ra-planta-cobertura" && String(w.nivelId) === String(p.id)) t = w; });
try {
if (t && q._p6Depois) { q._p6Depois(t, true, "Planta de cobertura aberta."); return t.nome; }
var u = q.criarPlantaCobertura(p, m(i()));
return u && u.nome ? u.nome : "Planta de cobertura — " + p.nome;
} catch (v) { return null; }
},
iniciar: function (p, q) {
var r = a.BimP3UI;
if (q && q.ligado === false) { if (r && r.conjuntoLigar) r.conjuntoLigar(false); var s = h(); if (s && s.editarArmar) s.editarArmar(null); return true; }
if (!r || !r.conjuntoLigar || !g()) { e("O Telhado paramétrico não carregou."); return false; }
var t = this.abrirPlantaCobertura();
r.conjuntoLigar(true);
var u = p ? p("telhado")(q) : false;
e("Telhado paramétrico" + (t ? " — " + t : "") + ": desenhe o contorno (retângulo, contorno, paredes, edificação ou linhas) e clique a aresta onde cai a água.");
return u !== false;
},
registrar: function (p, q, r, s) {
var t = r && r.previa != null ? !!r.previa : f();
var u = a.BimRibbon;
if (!t || !u || !p || !g()) return false;
u.acrescentar("arquitetura", "Arquitetura", "Telhado", [
{ id: "telhado-param", rotulo: "Telhado\nparamétrico", icone: "telhado", grande: true, tipo: "alterna",
dica: "Telhado paramétrico (uma água, aço): abre a planta de cobertura, você desenha o contorno e clica a aresta onde cai a água. Sai o CONJUNTO vinculado — telhado sanduíche, forro, terças com X e correntes, rufos, calha (sem tubo de queda) e testeira — com a altura e a inclinação lidas da obra, num Ctrl+Z. Só a terça é verificada (NBR 14762); o resto fica a conferir pelo cálculo." }
]);
if (u._EXCLUSIVOS && u._EXCLUSIVOS.indexOf("telhado-param") < 0) u._EXCLUSIVOS.push("telhado-param");
var v = this;
p["telhado-param"] = function (w) { return v.iniciar(s, w); };
return true;
},
entrada: function (p, q, r, s, t) {
var u = j(), v = q.nivel || {}, w = b(s && s.telhados).filter(function (B) { return B && B.ok && !B.conjunto && c(Number(B.inclinacao)); }).map(function (B) { return Number(B.inclinacao); }).sort(function (B, C) { return B - C; });
var x = w.length ? w[Math.floor((w.length - 1) / 2)] : null;
var y = a.BimP3UI, z = {
contorno: q.contorno, arestaQueda: r, tipoId: p.tipoId, forroTipoId: p.forroTipoId, amostras: q.amostras || [], nivel: { id: v.id != null ? v.id : null, elevacao: +v.elevacao || +q.base || 0, peDireito: +v.peDireito > 0 ? +v.peDireito : undefined },
beiral: y && y.beiralEf ? y.beiralEf(p) : p.beiral, v0: p.v0, medianaTelhados: x, obra: u.obra, cliente: u.cliente, ops: t && t.editarOps ? t.editarOps() : []
};
var A = b(k()).map(function (B) { return Number(B && B.elevacao); }).filter(c);
if (A.length) z.cotaBase = Math.min.apply(null, A);
if (p.seguir && p.seguir.ok) z.inclinacaoPeca = p.seguir.inclinacao;
if (p.inclMexida && c(p.inclinacao) && p.inclinacao > 0) z.inclinacao = p.inclinacao;
return z;
},
html: function (p, q) {
var r = { alta: "#c0392b", aviso: "#b9770e", info: "#2471a3" };
var s = '<div data-tp-resumo="1"><p style="margin:0 0 8px"><b>' + d(p.resumo.titulo) + "</b> — " + d(p.id) + ".</p>";
s += '<ul style="margin:0 0 10px 18px;padding:0">' + p.resumo.linhas.map(function (x) { return "<li>" + d(x) + "</li>"; }).join("") + "</ul>";
var t = p.leitura || {};
s += '<div style="font-size:12px;opacity:.85;margin-bottom:8px">Lido da obra — <b>altura necessária no pé da água: ' + d(String(t.alturaNecessaria).replace(".", ",")) + ' m</b> (' + d(t.fonteAltura) + "). Inclinação: <b>" + d(String(t.inclinacaoPct).replace(".", ",")) + " %</b> (" + d(t.fonteInclinacao) + "). Apoios: " + d(t.apoios) + " linha(s) (" + d(t.fonteApoios) + ").</div>";
var u = b(p.pendencias).filter(function (x) { return x.gravidade !== "info"; }), v = b(p.pendencias).filter(function (x) { return x.gravidade === "info"; });
s += '<h4 style="margin:8px 0 4px">Pendências (' + u.length + ')</h4>';
if (!u.length) s += "<p>Nenhuma.</p>";
var w = a.ProblemaCard;
u.forEach(function (x, y) {
if (w) {
var z = x.campo === "v0" ? '<div style="margin-top:4px"><label>V0 (m/s) <input data-tp-v0 inputmode="decimal" style="width:70px" placeholder="35"></label> <button type="button" data-tp-acao="v0">Refazer a verificação com este V0</button></div>' : "";
s += w.html({ tipo: x.tipo, titulo: x.titulo, texto: x.texto, gravidade: x.gravidade === "alta" ? "erro" : "aviso", pecas: [p.id], solucoes: b(x.solucoes).map(function (A) { return { id: A.id, texto: A.texto, muda: A.muda }; }) },
{ attrs: 'data-tp-pend="' + d(x.tipo) + '"', indice: y, acoes: n, depois: function () { return z; } });
return;
}
s += '<div data-tp-pend="' + d(x.tipo) + '" style="border-left:4px solid ' + (r[x.gravidade] || "#888") + ';padding:4px 8px;margin:6px 0;background:rgba(127,127,127,.08)"><b>' + d(x.titulo) + "</b><br><span>" + d(x.texto) + "</span>";
if (x.campo === "v0") s += '<div style="margin-top:4px"><label>V0 (m/s) <input data-tp-v0 inputmode="decimal" style="width:70px" placeholder="35"></label> <button type="button" data-tp-acao="v0">Refazer a verificação com este V0</button></div>';
b(x.solucoes).forEach(function (A) { if (A.id === "inverter-queda") s += ' <button type="button" data-tp-acao="inverter">Inverter queda</button> <small>' + d(A.muda) + "</small>"; else if (A.id !== "informar-v0") s += '<div style="font-size:12px;opacity:.85">› ' + d(A.texto) + (A.muda ? " — " + d(A.muda) : "") + "</div>"; });
s += "</div>"; void y;
});
if (v.length) s += '<details style="margin-top:6px"><summary>Notas (' + v.length + ")</summary>" + v.map(function (x) { return "<p style=\"margin:4px 0\"><b>" + d(x.titulo) + ":</b> " + d(x.texto) + "</p>"; }).join("") + "</details>";
return s + "</div>";
},
mostrarResumo: function (p, q) {
var r = a.BimCoberturaUI, s = this.html(p, q), t = this;
t._ultimo = { r: p, k: q };
if (typeof document === "undefined") return null;
var u = r && r.janela ? r.janela("Telhado paramétrico — resumo", s) : null;
if (!u) { u = document.createElement("div"); u.id = "cob-modal"; u.innerHTML = s; document.body.appendChild(u); }
if (a.ProblemaCard) a.ProblemaCard.ligar(u, { corrigir: function (v) {
if (v === "refazer-verificacao") { var w = u.querySelector("[data-tp-v0]"); t.refazer(p.id, w ? w.value : ""); }
else if (v === "inverter-queda") t.inverter(p.id);
else if (v === "informar-v0") { var x = u.querySelector("[data-tp-v0]"); if (x && x.focus) x.focus(); }
} });
u.addEventListener("click", function (v) {
var w = v.target && v.target.getAttribute ? v.target.getAttribute("data-tp-acao") : null; if (!w) return;
if (w === "v0") { var x = u.querySelector("[data-tp-v0]"); t.refazer(p.id, x ? x.value : ""); }
if (w === "inverter") t.inverter(p.id);
});
return u;
},
refazer: function (p, q) {
var r = h(), s = i(), t = g(); if (!r || !s || !t) return false;
var u = parseFloat(String(q == null ? "" : q).replace(",", "."));
var v = t.refazerVerificacao(s, p, c(u) && u > 0 ? { v0: u } : {});
if (!v.op) { e(v.motivo || "Não deu para refazer a verificação."); return false; }
var w = !!r.editarLote({ op: "lote", id: "tp-verif-" + p + "-" + new Date().getTime(), origem: "telhado-param", ops: [v.op] });
e((v.texto || "") + (w ? "" : " (não gravou)"));
var x = typeof document !== "undefined" ? document.getElementById("cob-modal") : null; if (x && x.parentNode) x.parentNode.removeChild(x);
return w;
},
inverter: function (p) {
var q = a.BimTelhado, r = h(); if (!q || !q.inverterNoModelo || !r) return false;
var s = q.inverterNoModelo(p);
e(s.ok ? "Queda invertida: calha, rufo e testeira foram para a aresta " + (s.para + 1) + ". Refaça a verificação das terças." : (s.erro || "Não deu para inverter."));
var t = typeof document !== "undefined" ? document.getElementById("cob-modal") : null; if (t && t.parentNode) t.parentNode.removeChild(t);
return !!s.ok;
}
};
a.BimTelhadoParamUI = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
