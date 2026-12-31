/*RA:1c6431e85c6ba3637300546b7bb8a94b:e7179b732bfd86495b4d21e65eb2a743*/
(function (a) {
"use strict";
function b(i) { return String(i == null ? "" : i).replace(/[&<>"']/g, function (j) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[j]; }); }
function c(i, j, k) { try { if (a.UI && UI.toast) UI.toast(i, j || "info", k); } catch (l) {} }
function d(i) { try { return a.Icones && Icones.get ? Icones.get(i, 15) : ""; } catch (j) { return ""; } }
function e(i) { i = String(i || ""); return i.charAt(0).toUpperCase() + i.slice(1) + (/[.!?]$/.test(i) ? "" : "."); }
var f = 2, g = 120000;
var h = {
_st: null,
_prev: null,
ligado: function () { try { return !!(a.BimPrevia && BimPrevia.modelador()); } catch (i) { return false; } },
IA: function () { return a.IAFamilia; },
_ctx: function (i) {
var j = a.Familia, k = (i && typeof i.familias === "function" ? i.familias() : (i && i.familias)) || [];
var l = a.BimModelar ? BimModelar.catalogo(k, j) : [];
var m = {}; k.forEach(function (n) { if (n && n.id) m[n.id] = n; });
return { catalogo: l, base: i && isFinite(i.base) ? +i.base : 0,
avaliarFam: function (n, o, p) { var q = m[n]; try { return q && j ? j.avaliar(q, o, p || {}) : null; } catch (r) { return null; } } };
},
pedir: function (i, j) {
var k = this, l = this.IA(), m = this._ctx(j);
if (!l || !a.BimModelar) return Promise.resolve({ ok: false, erro: "A modelagem por comando não carregou neste aparelho." });
var n = { pedido: i.pedido || "", imagens: i.imagens || [], catalogo: m.catalogo,
contexto: { base: m.base, existentes: (j && j.existentes) || 0 } };
return l.post("/ia/modelar", n, g).then(function (o) {
if (o.status !== 200 || !o.j || !o.j.ok) return { ok: false, erro: l.recado(o, "a modelagem por comando"), recusadas: (o.j && o.j.recusadas) || [], cota: o.j && o.j.cota };
var p = BimModelar.normalizar(o.j.ops, m);
var q = (o.j.recusadas || []).concat(p.recusadas.map(function (r) { r.motivo = r.motivo + " (conferência do aparelho)"; return r; }));
if (!p.ok) return { ok: false, erro: "As operações que chegaram não passaram na conferência do OrçaPRO e foram descartadas.", recusadas: q };
return { ok: true, ops: p.ops, recusadas: q, avisos: (o.j.avisos || []).concat(p.avisos), premissas: o.j.premissas || [], resumo: BimModelar.resumo(p.ops, m),
cota: o.j.cota || null, modelo: o.j.model || "", croqui: !!o.j.croqui };
});
},
abrir: function (i) {
var j = this;
if (!this.ligado()) { c("A modelagem por comando está na prévia do modelador (?previa=modelador).", "aviso"); return false; }
if (!a.UI || !UI.modal) return false;
i = i || {};
var k = this._st = { ctx: i, imagens: [], enviando: false };
var l = '<div class="iam" data-ia="modelar">' +
'<p class="muted" style="margin:0 0 8px;font-size:12.5px">Escreva o que é para modelar — medidas, ambientes, pé-direito, laje e telhado — ou anexe o <b>croqui</b>. A IA monta as paredes, lajes, cobertura, portas e janelas, o OrçaPRO confere cada uma e você vê a <b>prévia</b> antes de aplicar.</p>' +
'<div class="field"><label>Pedido</label><textarea id="iam-pedido" rows="4" maxlength="2000" placeholder="Ex.: casa térrea 8 x 10 m com 2 quartos, sala, cozinha e banheiro, pé-direito 2,80, laje e telhado 2 águas 30%">' + b(i.pedidoInicial || "") + "</textarea></div>" +
'<div class="field"><label>Croqui (até ' + f + ' imagens)</label><input type="file" id="iam-arq" accept="image/png,image/jpeg,image/webp" multiple></div>' +
'<div id="iam-imgs"></div>' +
'<p class="muted" style="font-size:11.5px;margin:6px 0 0">A IA só cria: não apaga nem mexe no que já existe, e o código de orçamento fica com você. Medidas em metros.</p>' +
'<div id="iam-cota" class="muted" style="font-size:11.5px;margin-top:4px"></div>' +
'<div id="iam-msg" style="margin-top:8px"></div></div>';
UI.modal(d("ia") + " Modelar por comando", l, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { j._st = null; UI.fecharModal(); } },
{ texto: "Gerar prévia", classe: "primary", onClick: function () { j._gerar(this); } }
]);
var m = document.getElementById("iam-arq");
if (m) m.onchange = function () { j._anexar(m.files); m.value = ""; };
var n = this.IA();
if (n && n.cota) n.cota().then(function (o) {
var p = document.getElementById("iam-cota"); if (!p || j._st !== k || !o || !o.modelar) return;
p.textContent = "Neste mês: " + o.modelar.usado + " de " + o.modelar.teto + " modelagens por comando usadas" + (o.modelar.resta === 0 ? " — cota esgotada" : "") + ".";
});
return true;
},
_anexar: function (i) {
var j = this, k = this._st, l = this.IA(); if (!k || !l) return;
var m = Array.prototype.slice.call(i || []);
if (k.imagens.length + m.length > f) c("No máximo " + f + " imagens; fiquei com as primeiras.", "aviso");
m = m.slice(0, Math.max(0, f - k.imagens.length));
m.reduce(function (n, o) {
return n.then(function () { return l.lerArquivo(o); }).then(function (p) { return l.reduzir(p); }).then(function (p) { if (p && j._st === k) k.imagens.push({ dados: p, nome: o.name }); })["catch"](function (p) { c(String(p && p.message || p), "erro"); });
}, Promise.resolve()).then(function () { j._pintarImagens(); });
},
_pintarImagens: function () {
var i = this._st, j = document.getElementById("iam-imgs"), k = this;
if (!i || !j) return;
j.innerHTML = i.imagens.map(function (l, m) {
return '<div class="iam-img" data-i="' + m + '" style="display:flex;gap:8px;align-items:center;margin:4px 0"><img src="' + b(l.dados) + '" alt="" style="width:64px;height:48px;object-fit:cover;border-radius:var(--raio-sm);border:1px solid var(--linha)">' +
'<span class="muted" style="font-size:12px">' + b(l.nome || "croqui") + '</span><button class="btn sm ghost" data-iam="tirar">Tirar</button></div>';
}).join("");
j.onclick = function (l) { var m = l.target.closest ? l.target.closest('[data-iam="tirar"]') : null; if (!m) return; i.imagens.splice(+m.closest(".iam-img").getAttribute("data-i"), 1); k._pintarImagens(); };
},
_gerar: function (i) {
var j = this, k = this._st; if (!k || k.enviando) return;
var l = String((document.getElementById("iam-pedido") || {}).value || "").trim(), m = document.getElementById("iam-msg");
if (l.length < 3 && !k.imagens.length) { if (m) m.innerHTML = '<div class="fe-erro">Descreva o que é para modelar ou anexe o croqui.</div>'; return; }
k.enviando = true; if (i) i.disabled = true;
if (m) m.innerHTML = '<div class="muted">A IA está modelando e o OrçaPRO confere cada operação. Pode levar até 2 minutos.</div>';
this.pedir({ pedido: l, imagens: k.imagens.map(function (n) { return { dados: n.dados }; }) }, k.ctx).then(function (n) {
if (j._st !== k) return;
k.enviando = false; if (i) i.disabled = false;
if (!n.ok) {
if (m) m.innerHTML = '<div class="fe-erro">' + b(n.erro) + (n.recusadas && n.recusadas.length ? "<br><small>" + n.recusadas.slice(0, 6).map(function (o) { return b(o.op + " " + o.id + ": " + o.motivo); }).join("<br>") + "</small>" : "") + "</div>";
return;
}
j._st = null; UI.fecharModal();
j.mostrarPrevia(n, l, k.ctx);
});
},
mostrarPrevia: function (i, j, k) {
var l = a.BIM, m = (k && typeof k.opsExistentes === "function") ? k.opsExistentes() : [];
var n = BimModelar.proximoLote(m), o = BimModelar.lote(i.ops, n, j);
this.descartar(true);
this._prev = { ops: o.ops, lote: o, recusadas: i.recusadas || [], avisos: i.avisos || [], premissas: i.premissas || [], resumo: i.resumo, pedido: j, ctx: k };
var p = l && l.editarPrevia ? l.editarPrevia(o.ops) : { ok: false };
this._prev.malhas = p && p.malhas || 0;
this._barra(p && p.ok);
},
_barra: function (i) {
var j = this._prev, k = this; if (!j) return;
var l = document.getElementById("iam-barra");
if (!l) { l = document.createElement("div"); l.id = "iam-barra"; l.className = "iam-barra"; l.setAttribute("role", "region"); l.setAttribute("aria-label", "Prévia da modelagem por comando"); document.body.appendChild(l); }
l.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9000;max-width:min(860px,calc(100vw - 32px));background:var(--surface);color:var(--texto);" +
"border:1px solid var(--linha-forte);border-radius:var(--raio);box-shadow:var(--sombra-lg);padding:10px 14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:var(--t-peq)";
var m = j.recusadas.length;
l.innerHTML = '<div style="flex:1 1 320px;min-width:0"><b>Prévia da IA</b>' + (i ? " (em azul no 3D)" : "") + ': <span data-iam="resumo">' + b(BimModelar.textoResumo(j.resumo)) + "</span>" +
(m ? ' · <span style="color:var(--vermelho)" data-iam="nrec">' + m + (m > 1 ? " operações recusadas" : " operação recusada") + "</span>" : "") + "</div>" +
'<button class="btn sm ghost" data-iam="detalhes">Detalhes</button><button class="btn sm ghost" data-iam="descartar">Descartar</button><button class="btn sm primary" data-iam="aplicar">Aplicar ao modelo</button>';
l.onclick = function (n) {
var o = n.target.closest ? n.target.closest("[data-iam]") : null; if (!o) return;
var p = o.getAttribute("data-iam");
if (p === "aplicar") k.aplicar(); else if (p === "descartar") k.descartar(); else if (p === "detalhes") k.detalhes();
};
},
detalhes: function () {
var i = this._prev; if (!i || !a.UI) return;
var j = this._ctx(i.ctx), k = {};
(j.catalogo || []).forEach(function (n) { (n.tipos || []).forEach(function (o) { if (o.largura) k[n.id + "|" + o.id] = o.largura; }); });
var l = BimModelar.plantaSvg(i.ops, { larguraVao: function (n) { return k[n.famId + "|" + n.tipoId] || 0.8; } });
function m(n, o) { return o.length ? "<h4 style=\"margin:10px 0 4px\">" + n + "</h4><ul style=\"margin:0;padding-left:18px\">" + o.map(function (p) { return "<li>" + b(p) + "</li>"; }).join("") + "</ul>" : ""; }
UI.modal("Prévia da modelagem por comando", '<div data-iam="det">' +
'<p style="margin:0 0 6px">' + b(BimModelar.textoResumo(i.resumo)) + ".</p>" +
(l ? '<div style="max-height:46vh;overflow:auto;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:6px;background:var(--surface)">' + l + "</div>" : "") +
m("Recusadas pelo OrçaPRO", i.recusadas.map(function (n) { return n.op + " " + n.id + ": " + e(n.motivo); })) +
m("Premissas da IA", i.premissas.map(e)) + m("Avisos", i.avisos.map(e)) + "</div>", [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
]);
},
aplicar: function () {
var i = this._prev, j = a.BIM; if (!i) return false;
if (!j || !j.editarLote) { c("O visualizador 3D não está aberto.", "erro"); return false; }
var k = j.editarLote(i.lote);
this.descartar(true);
if (k) c("Modelo aplicado: " + BimModelar.textoResumo(i.resumo) + ". Desfaz de uma vez com Ctrl+Z.", "ok", 7000);
else c("Não consegui aplicar a prévia ao modelo.", "erro");
return k;
},
descartar: function (i) {
var j = a.BIM, k = !!this._prev;
if (j && j.editarPrevia) { try { j.editarPrevia(null); } catch (m) {} }
var l = document.getElementById("iam-barra"); if (l && l.parentNode) l.parentNode.removeChild(l);
this._prev = null;
if (k && !i) c("Prévia descartada — nada foi gravado.", "info");
}
};
a.IAModelar = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
