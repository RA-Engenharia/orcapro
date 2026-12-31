/*RA:73d063e09e106634aebe14c17d289962:e75e9aac4728519e3e863015886d3035*/
(function (a) {
"use strict";
var b = 30;
function c() { return a.BIM || null; }
function d() { return a.BimIfcConv || null; }
function e(p) { return Array.isArray(p) ? p : []; }
function f(p) { return String(p == null ? "" : p).replace(/[&<>"]/g, function (q) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[q]; }); }
function g(p) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(p); } catch (q) {} }
function h(p, q) { try { if (a.UI && a.UI.toast) a.UI.toast(p, q || "info"); } catch (r) {} }
function i(p, q) { return String(Math.round(p * Math.pow(10, q == null ? 2 : q)) / Math.pow(10, q == null ? 2 : q)).replace(".", ","); }
function j() { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); }
var k = { parede: ["parede", "paredes"], porta: ["porta", "portas"], janela: ["janela", "janelas"], laje: ["piso ou laje", "pisos e lajes"], pilar: ["pilar", "pilares"], viga: ["viga", "vigas"], telhado: ["telhado", "telhados"] };
function l(p, q) { var r = k[p] || [p, p]; return q + " " + (q === 1 ? r[0] : r[1]); }
var m = { parede: "Paredes", porta: "Portas", janela: "Janelas", laje: "Pisos e lajes", pilar: "Pilares", viga: "Vigas", telhado: "Telhados" };
var n = {
parede: "Prisma vertical fino e comprido: eixo, espessura, altura e base saem da geometria. Os vãos da face viram porta/janela.",
porta: "Vão que desce até a base da parede (largura, altura) — hospedada na parede, abrindo o vão.",
janela: "Vão com peitoril na parede (largura, altura, peitoril) — hospedada, abrindo o vão.",
laje: "Placa horizontal: contorno, espessura e cota do topo. Piso fino de 3 cm ou menos só fora dos eixos não vira.",
pilar: "Prisma vertical esbelto: seção (retângulo, círculo, tubo ou perfil I do catálogo), base e altura.",
viga: "Barra horizontal: seção, eixo e topo. Perfil de aço só quando as medidas batem com o catálogo.",
telhado: "Placas inclinadas que formam um retângulo coberto: inclinação, beiral baixo e cota."
};
var o = {
_est: null, _res: null, _lista: [], _i: 0, _cancelar: false, _ocupado: false, _seq: 0, _ultimo: null, _opts: { unir: true, aceitar: {}, materiais: {} }, _ms: {},
novoId: function (p) { o._seq++; return (p || "cv") + "ifc" + Date.now().toString(36) + o._seq; },
estado: function () { return { ocupado: this._ocupado, resultado: this._res, ultimo: this._ultimo, ms: this._ms }; },
analisar: function (p, q) {
p = p || {};
var r = c(), s = d(), t = this;
if (!s || !s.iniciar) { g("O motor de conversão (js/bimifcconv.js) não carregou."); if (q) q(null, "motor"); return false; }
if (!r || !r.ifcConvLista) { g("Abra o BIM para converter."); if (q) q(null, "bim"); return false; }
if (this._ocupado) { g("Já estou analisando — aguarde ou cancele."); return false; }
this._lista = r.ifcConvLista(); this._i = 0; this._cancelar = false; this._ocupado = true; this._res = null; this._ms = { t0: j() };
var u = this._lista.length ? this._lista[0].arq : "";
this._est = s.iniciar({ arquivo: u });
var v = this._lista.length;
if (!v) { this._ocupado = false; if (q) q(null, "vazio"); return true; }
function w() { if (typeof p.progresso === "function") { try { p.progresso(t._i, v); } catch (y) {} } }
function x() {
if (t._cancelar) { t._ocupado = false; t._est = null; if (q) q(null, "cancelado"); return; }
var y = j();
while (t._i < v && j() - y < b) {
var z = t._lista[t._i++], A = null;
try { A = r.ifcConvPeca(z.uid); } catch (C) { A = null; }
if (A) { try { s.acrescentar(t._est, A); } catch (C) { } }
}
w();
if (t._i < v) { a.setTimeout(x, 0); return; }
var B = j();
try { t._res = s.fechar(t._est); } catch (C) { t._ocupado = false; g("Falhou ao fechar a análise: " + C.message); if (q) q(null, "erro"); return; }
t._ms.analise = Math.round(B - t._ms.t0); t._ms.fechar = Math.round(j() - B); t._ms.n = v;
t._ocupado = false;
if (q) q(t._res);
}
a.setTimeout(x, 0);
return true;
},
plano: function () {
if (!this._res) return null;
var p = this._opts, q = d().gerarOps(this._res, { aceitar: p.aceitar, unir: p.unir, materiais: p.materiais, novoId: this.novoId });
return q;
},
aplicar: function () {
var p = c(), q = this.plano();
if (!q || !q.lote) { g("Nada a converter com as categorias marcadas."); return { ok: false, erro: "vazio" }; }
var r = j(), s = false;
try { s = !!(p && p.editarLote && p.editarLote(q.lote)); } catch (y) { s = false; }
var t = Math.round(j() - r);
if (!s) { var u = "O editor recusou a conversão (nada mudou)."; g(u); return { ok: false, erro: u }; }
this._ms.gravar = t;
var v = q.criadas, w = [];
Object.keys(v).forEach(function (y) { w.push(l(y, v[y])); });
var x = "Convertido: " + w.join(", ") + ". " + q.ocultados + " peça(s) genérica(s) ocultada(s) (Ctrl+Z desfaz tudo e o IFC original volta).";
g(x); h(x, "info");
this._ultimo = { ok: true, criadas: v, ocultados: q.ocultados, recusadas: q.recusadas, ops: q.ops.length, ms: t, lote: q.lote.id };
return this._ultimo;
},
_q: function (p) { return a.document.querySelector('[data-cv="' + p + '"]'); },
abrir: function () {
var p = a.UI, q = a.document, r = this, s = c();
if (!p || !p.modal || !s) return false;
if (s.editarEstado && !s.editarEstado()) { try { s.editar(true); } catch (v) {} }
var t = s.ifcConvLista ? s.ifcConvLista() : [];
if (!t.length) {
p.modal("Converter em elementos editáveis", '<p style="font-size:13px;margin:0 0 6px">Não há peça genérica (<b>elemento genérico</b>, IfcBuildingElementProxy) nos modelos abertos.</p>' +
'<p class="muted" style="font-size:12.5px;margin:0">Este comando troca as peças que o SketchUp exporta sem classe por parede, laje, pilar, viga, porta, janela e telhado do modelador. Abra um IFC desse tipo e tente de novo.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { p.fecharModal(); } }]);
g("Nenhuma peça genérica nos modelos abertos."); return true;
}
var u = '<div data-cv="prog" style="min-width:340px;font-size:13px"><p style="margin:0 0 8px" data-cv="txt">Lendo a geometria de ' + t.length + ' peças genéricas…</p>' +
'<div style="height:10px;border-radius:6px;background:var(--borda,#d0d5dd);overflow:hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div data-cv="barra" style="height:100%;width:0%;background:var(--primaria,#2d6a9c);transition:width .1s"></div></div>' +
'<p class="muted" style="margin:8px 0 0;font-size:12px">A página continua livre enquanto isso. Nada é gravado antes de você confirmar.</p></div>';
p.modal("Analisando o modelo", u, [{ texto: "Cancelar", classe: "ghost", onClick: function () { r._cancelar = true; p.fecharModal(); g("Conversão cancelada: nada mudou."); } }]);
this.analisar({
progresso: function (v, w) {
var x = r._q("barra"), y = r._q("txt"); if (x) x.style.width = Math.round(100 * v / w) + "%";
if (y) y.textContent = "Lendo a geometria: " + v + " de " + w + " peças…";
}
}, function (v, w) {
if (!v) { if (w !== "cancelado") { try { p.fecharModal(); } catch (x) {} } return; }
r._mostrarPrevia();
});
return true;
},
_linhaCat: function (p, q) {
var r = this._res.porClasse[p], s = this._res.itens.filter(function (w) { return w.classe === p; }), t = s.filter(function (w) { return w.aplicavel; })[0] || s[0];
var u = [];
if (r.alta) u.push("alta " + r.alta); if (r.media) u.push("média " + r.media); if (r.baixa) u.push("baixa " + r.baixa + " (não aplica)");
var v = s.slice(0, 40).map(function (w) {
return "<li><b>" + f(w.conf) + "</b>" + (w.aplicavel ? "" : " — <i>não aplica" + (w.bloqueio ? ": " + f(w.bloqueio) : "") + "</i>") + " — " + f(w.motivo) + (w.dados && w.dados.perfilRotulo ? " — " + f(w.dados.perfilRotulo) + (w.dados.material ? ", " + f(w.dados.material) + " (" + f(w.dados.materialFonte) + ")" : "") : "") + "</li>";
}).join("") + (s.length > 40 ? "<li>… e mais " + (s.length - 40) + "</li>" : "");
return '<tr data-cv="linha-' + p + '"><td><input type="checkbox" data-cv="cat-' + p + '" ' + (r.aplicaveis ? "checked" : "disabled") + ' aria-label="Converter ' + m[p].toLowerCase() + '"></td>' +
'<td><b>' + m[p] + '</b><div class="muted" style="font-size:11.5px">' + f(n[p]) + '</div></td>' +
'<td style="white-space:nowrap;padding:0 12px">' + r.aplicaveis + ' de ' + r.n + '</td><td style="font-size:12px;padding:0 12px">' + (u.join(" · ") || "—") + '</td>' +
'<td style="font-size:12px">' + (t ? f(t.motivo) : "—") + (s.length ? '<details style="margin-top:4px"><summary style="cursor:pointer">ver os itens</summary><ul style="margin:4px 0 0 16px;padding:0;max-height:140px;overflow:auto">' + v + '</ul></details>' : "") + '</td>' +
'<td>' + (s.length ? '<button class="btn sm ghost" data-cv="ver-' + p + '">Mostrar no 3D</button>' : "") + '</td></tr>';
},
_mostrarPrevia: function () {
var p = a.UI, q = this, r = this._res, s = r.resumoElementos, t = this._opts;
var u = r.ORDEM.filter(function (D) { return r.porClasse[D].n > 0; }).map(function (D) { return q._linhaCat(D); }).join("");
var v = Object.keys(r.motivosGenericos).sort(function (D, E) { return r.motivosGenericos[E] - r.motivosGenericos[D]; }).slice(0, 8);
q._motKeys = v;
var w = v.map(function (D, E) { return "<li style=\"margin:3px 0\">" + r.motivosGenericos[D] + " × " + f(D.replace(/#/g, "…")) + " <button class=\"btn sm ghost\" data-cv=\"vermot-" + E + "\">Mostrar no 3D</button></li>"; }).join("");
var x = r.itens.some(function (D) { return (D.classe === "pilar" || D.classe === "viga") && D.dados.perfil && (D.dados.perfil.forma === "ret" || D.dados.perfil.forma === "circ"); });
function y(D) {
var E = r.itens.filter(function (F) { return F.classe === D && F.dados.perfil && (F.dados.perfil.forma === "ret" || F.dados.perfil.forma === "circ"); })[0];
if (!E) return "";
return '<label style="display:flex;gap:8px;align-items:center;margin:4px 0">Material dos ' + (D === "pilar" ? "pilares" : "vigas") + ' de seção retangular/circular <select data-cv="mat-' + D + '">' +
'<option value="">Automático (' + f(E.dados.material) + ' — ' + f(E.dados.materialFonte) + ')</option><option value="concreto">Concreto armado</option><option value="madeira">Madeira serrada</option><option value="aco">Aço</option></select></label>';
}
var z = '<div data-modal-largo="1" style="font-size:13px">' +
'<p style="margin:0 0 8px"><b>' + s.convertem + ' de ' + s.total + '</b> peças genéricas podem ser trocadas por elemento editável' + (s.parciais ? " (" + s.parciais + " têm só parte reconhecida e ficam como estão)" : "") + '. As outras <b>' + (s.total - s.convertem) + '</b> ficam genéricas — nunca chuto.</p>' +
'<table class="tabela" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th style="text-align:left;padding:0 8px">O que vira</th><th style="padding:0 12px">Peças</th><th style="text-align:left;padding:0 12px">Confiança</th><th style="text-align:left;padding:0 8px">Exemplo e motivo</th><th></th></tr></thead><tbody>' +
(u || '<tr><td colspan="6" class="muted">Nada reconhecido com segurança neste modelo.</td></tr>') + '</tbody></table>' +
'<div style="margin:10px 0 4px"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-cv="unir" ' + (t.unir ? "checked" : "") + '> Unir as paredes nos cantos (como no editor; desmarque para manter cada parede exatamente como está no IFC)</label>' +
(x ? y("pilar") + y("viga") : "") + '</div>' +
'<div data-cv="resumo" class="muted" style="margin:6px 0;font-size:12.5px" aria-live="polite"></div>' +
(w ? '<details><summary style="cursor:pointer">Por que o resto fica genérico</summary><ul style="margin:4px 0 0 16px;padding:0;font-size:12px">' + w + '</ul></details>' : "") +
'<p class="muted" style="margin:8px 0 0;font-size:12px">O arquivo IFC original <b>não é alterado</b>: as peças trocadas ficam ocultas no projeto, e <b>Ctrl+Z desfaz a conversão inteira</b> (o IFC volta). Análise: ' + r.nPecas + ' sólidos em ' + i(q._ms.analise / 1000, 1) + ' s.</p></div>';
p.modal("Converter em elementos editáveis", z, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { p.fecharModal(); g("Conversão: nada mudou."); } },
{ texto: "Converter", classe: "primary", onClick: function () { q._confirmar(); } }
]);
var A = a.document, B = A.querySelector(".modal [data-modal-largo]");
function C() {
var D = {}; r.ORDEM.forEach(function (G) { var H = q._q("cat-" + G); if (H) D[G] = !!H.checked; });
t.aceitar = D; var E = q._q("unir"); t.unir = E ? !!E.checked : true;
var F = {}; ["pilar", "viga"].forEach(function (G) { var H = q._q("mat-" + G); if (H && H.value) F[G] = H.value; }); t.materiais = F;
q._resumo();
}
if (B) { B.addEventListener("change", C); B.addEventListener("click", function (D) {
var E = D.target && D.target.closest ? D.target.closest("[data-cv^='vermot-']") : null;
if (E) { q._mostrar3D(null, r.motivosUids[q._motKeys[+String(E.getAttribute("data-cv")).slice(7)]] || [], "o que fica genérico"); return; }
var F = D.target && D.target.closest ? D.target.closest("[data-cv^='ver-']") : null; if (!F) return;
q._mostrar3D(String(F.getAttribute("data-cv")).slice(4));
}); }
C();
},
_resumo: function () {
var p = this.plano(), q = this._q("resumo"), r = a.document.querySelector("#modal-footer .primary");
if (!p) return;
var s = []; Object.keys(p.criadas).forEach(function (t) { s.push(l(t, p.criadas[t])); });
if (q) q.innerHTML = p.lote ? "Vai criar <b>" + f(s.join(", ")) + "</b> e ocultar <b>" + p.ocultados + "</b> peça(s) genérica(s)." + (p.recusadas.length ? " O editor recusou " + p.recusadas.length + ": " + f(p.recusadas[0].motivo) + (p.recusadas.length > 1 ? " …" : "") : "") : "Nada marcado para converter.";
if (r) { r.disabled = !p.lote; r.textContent = p.lote ? "Converter " + p.ocultados + " peça(s)" : "Converter"; }
},
_mostrar3D: function (p, q, r) {
var s = c(), t = this._res, u = a.document, v = u.getElementById("modal-bg"), w = [], x = {};
if (q) w = q.slice();
else t.itens.forEach(function (z) { if (z.classe === p) z.uids.forEach(function (A) { if (!x[A]) { x[A] = 1; w.push(A); } }); });
if (!w.length || !s) return;
try { if (s.selecionar) s.selecionar(w, "trocar"); if (s.enquadrarUids) s.enquadrarUids(w); } catch (z) {}
if (!v) return;
v.style.display = "none";
var y = u.createElement("div");
y.setAttribute("data-cv", "voltar-bar");
y.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:100000;background:#0f2a3f;color:#fff;border-radius:10px;padding:8px 12px;box-shadow:0 6px 24px rgba(0,0,0,.35);font-size:13px;display:flex;gap:12px;align-items:center";
y.innerHTML = "<span>" + w.length + " peça(s) de <b>" + f(r || m[p].toLowerCase()) + "</b> destacada(s) no 3D</span><button class='btn sm primary' data-cv='voltar'>Voltar à conversão</button>";
u.body.appendChild(y);
y.querySelector("button").onclick = function () { y.remove(); v.style.display = ""; };
},
_confirmar: function () {
var p = a.UI, q = this, r = a.document.querySelector("#modal-footer .primary");
if (r) { r.disabled = true; r.textContent = "Gravando…"; }
g("Gravando a conversão…");
a.setTimeout(function () {
var s = q.aplicar();
if (!s.ok) { if (r) { r.disabled = false; r.textContent = "Converter"; } h(s.erro || "Não foi possível converter.", "erro"); return; }
q._resultado(s);
}, 30);
},
_resultado: function (p) {
var q = a.UI, r = this, s = c(), t = [];
Object.keys(p.criadas).forEach(function (v) { t.push("<li>" + f(l(v, p.criadas[v])) + "</li>"); });
var u = p.recusadas.length ? '<p class="muted" style="font-size:12px">O editor recusou ' + p.recusadas.length + ' item(ns) e os originais deles ficaram como estavam: ' + f(p.recusadas[0].motivo) + '</p>' : "";
q.modal("Conversão concluída", '<div style="font-size:13px"><p style="margin:0 0 6px">Criei:</p><ul style="margin:0 0 8px 18px;padding:0">' + t.join("") + '</ul><p style="margin:0 0 6px">E ocultei <b>' + p.ocultados + '</b> peça(s) genérica(s). Gravado em ' + p.ms + ' ms, num único passo.</p>' + u +
'<p class="muted" style="margin:6px 0 0;font-size:12px">Para comparar: <b>Ver o original</b> desfaz a conversão e o IFC volta inteiro; <b>Voltar à conversão</b> refaz. Ctrl+Z / Ctrl+Y fazem o mesmo.</p></div>',
[{ texto: "Ver o original", classe: "ghost", onClick: function () {
var v = a.document.querySelector("#modal-footer .ghost"), w = v && /original/.test(v.textContent);
if (w) { if (s.desfazer()) { v.textContent = "Voltar à conversão"; g("O IFC original está visível. 'Voltar à conversão' refaz."); } }
else { if (s.refazer()) { v.textContent = "Ver o original"; g("Conversão refeita."); } }
} },
{ texto: "Fechar", classe: "primary", onClick: function () { q.fecharModal(); } }]);
},
registrar: function (p) {
var q = this;
p["converter-ifc"] = function () { q.abrir(); return true; };
return true;
}
};
a.BimIfcConvUI = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
