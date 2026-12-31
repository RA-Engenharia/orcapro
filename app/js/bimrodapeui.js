/*RA:c4bba2b4b84c78ac1a6aa38295a94e36:6d9118ff97264110a0af2d4b5e0d52ee*/
(function (a) {
"use strict";
function b() { return a.BimRodape || null; }
function c() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (r) { return false; } }
function d(r) { return Array.isArray(r) ? r : []; }
function e(r, s) { var t = Number(r); return isFinite(t) ? t.toFixed(s == null ? 2 : s).replace(".", ",") : "—"; }
function f(r, s) { var t = parseFloat(String(r).replace(",", ".")); return isFinite(t) ? t : s; }
function g(r, s, t) { return { id: r, rotulo: s, leitura: true, valor: t == null || t === "" ? "—" : t }; }
var h = { modo: "todas", face: "dentro", embutido: false, altura: 0.07, espessura: 0.015, material: "piso", ultimo: "" };
var i = [{ id: "todas", rotulo: "Todas as paredes sem revestimento (1 clique)" }, { id: "selecionadas", rotulo: "Paredes selecionadas" }, { id: "clicar", rotulo: "Clicar parede a parede" }];
var j = [{ id: "dentro", rotulo: "Dentro" }, { id: "fora", rotulo: "Fora" }, { id: "ambas", rotulo: "Ambas" }];
function k() {
var r = [{ id: "piso", rotulo: "Igual ao piso" }], s = a.BimAcabVis;
if (s) {
s.CATALOGO.forEach(function (t) { if (t.grupo === "piso") r.push({ id: t.rotulo, rotulo: t.rotulo, grupo: "Pisos" }); });
s.CATALOGO.forEach(function (t) { if (t.grupo === "fachada" && /pintura|textura|madeira|ripado/i.test(t.rotulo)) r.push({ id: t.rotulo, rotulo: t.rotulo, grupo: "Pintura e madeira" }); });
}
return r;
}
function l(r) {
var s = {}; d(r && r.rodapeSpecs).forEach(function (u) { s[String(u.id)] = 1; });
d(r && r.caixas).forEach(function (u) { s[String(u.id)] = 1; });
for (var t = 1; t < 100000; t++) if (!s["ro" + t]) return "ro" + t;
return "ro" + Date.now().toString(36);
}
function m() {
return { face: h.face, embutido: !!h.embutido, altura: h.altura, espessura: h.espessura, material: h.material || "piso" };
}
function n(r) { return d(r && r.caixas).filter(function (s) { return s && s.tipo === "parede"; }); }
function o(r) {
var s = [], t = {}; n(r).forEach(function (x) { t[String(x.id)] = 1; });
try {
var u = a.BIM, v = u && u.precisao ? u.precisao() : null;
d(v && v.selecao ? v.selecao() : []).forEach(function (x) { x = String(x); if (t[x] && s.indexOf(x) < 0) s.push(x); });
var w = u && u.selecao ? (u.selecao().uids || []) : [];
d(w).forEach(function (x) { x = String(x); if (/^edit:/.test(x)) { var y = x.slice(5); if (t[y] && s.indexOf(y) < 0) s.push(y); } });
} catch (x) {}
return s;
}
function p(r) {
try {
var s = a.BIM && a.BIM.editarEstado ? a.BIM.editarEstado().estado : null, t = s && s.rodapeResumo && s.rodapeResumo.porConjunto ? s.rodapeResumo.porConjunto[r] : null;
return t && b() ? b().resumoTexto(t) : "";
} catch (u) { return ""; }
}
var q = {
ativo: c, cfg: function () { return JSON.parse(JSON.stringify(h)); },
MODOS: i, FACES: j, proximoId: l, selecionadas: o,
registrar: function (r, s, t) {
var u = t && t.previa != null ? !!t.previa : c(), v = a.BimRibbon;
if (!u || !v || !b() || !r) return false;
var w = "Rodapé 3D: uma peça paramétrica que SEGUE as paredes (esticou a parede, o rodapé acompanha). Em Propriedades: todas as paredes sem revestimento (1 clique), só as selecionadas ou parede a parede; dentro, fora ou ambas; embutido (rente) ou sobreposto; altura, espessura e material \"Igual ao piso\" (o mesmo material do piso em contato, também no Twinmotion). Corta nas portas e não nasce em parede revestida de cerâmica/porcelanato/azulejo. O metro de rodapé do ambiente passa a sair da peça.";
v.acrescentar("arquitetura", "Arquitetura", "Modelador", [{ id: "rodape", rotulo: "Rodapé", icone: "regua", grande: true, tipo: "alterna", dica: w }]);
v.acrescentar("acabamentos", "Acabamentos", "Piso e revestimento", [{ id: "rodape-acab", rotulo: "Rodapé", icone: "regua", grande: true, tipo: "alterna", requer: "modelo", dica: w }]);
["rodape", "rodape-acab"].forEach(function (y) { if (v._EXCLUSIVOS && v._EXCLUSIVOS.indexOf(y) < 0) v._EXCLUSIVOS.push(y); });
var x = function (y) {
if (y && y.ligado === false) { var z = a.BIM; if (z && z.editarArmar) z.editarArmar(null); return true; }
return s && s.armar ? s.armar("rodape") : false;
};
r.rodape = x; r["rodape-acab"] = x;
return true;
},
opLancar: function (r, s) {
var t = b(); if (!t) return { ok: false, motivo: "O motor do rodapé (js/bimrodape.js) não carregou." };
if (!n(r).length) return { ok: false, motivo: "Não há paredes do modelador para receber rodapé." };
var u = m();
if (h.modo === "selecionadas") {
var v = o(r);
if (!v.length) return { ok: false, motivo: "Selecione as paredes (clique, Ctrl+clique ou caixa) e clique em Lançar." };
u.modo = "paredes"; u.paredes = v;
} else { u.modo = "todas"; if (s && s.id != null && d(r && r.caixas).some(function (x) { return x && x.tipo === "parede" && x.nivelId != null; })) u.nivelId = String(s.id); }
var w = t.op(l(r), u);
return w ? { ok: true, op: w } : { ok: false, motivo: "Rodapé inválido: confira altura, espessura e material." };
},
opParede: function (r, s, t) {
var u = b(); if (!u) return { ok: false, motivo: "O motor do rodapé (js/bimrodape.js) não carregou." };
var v = n(r).filter(function (y) { return String(y.id) === String(s); })[0];
if (!v) return { ok: false, motivo: "Clique em cima de uma parede do modelador." };
var w = m(); w.modo = "paredes"; w.paredes = [String(s)];
var x = u.op(t || l(r), w);
return x ? { ok: true, op: x } : { ok: false, motivo: "Rodapé inválido: confira altura, espessura e material." };
},
cliqueParede: function (r, s) {
var t = this.opParede(r, s);
if (!t.ok) return t;
return { ok: true, op: t.op, resumo: "Rodapé na parede " + s + " (" + (h.face === "ambas" ? "dos dois lados" : "lado de " + h.face) + "). Clique em outra parede, ou Esc." };
},
lancar: function (r) {
var s = a.BIM; if (!s || !s.editarEstado || !s.b2Op) return false;
var t = s.editarEstado().estado, u = r && r.nivelAtivo ? r.nivelAtivo() : null, v = this.opLancar(t, u);
if (!v.ok) { h.ultimo = v.motivo; if (s.dica) s.dica(v.motivo); return false; }
var w = s.b2Op(v.op);
var x = w ? p(v.op.id) : "";
h.ultimo = w ? (x ? "Rodapé lançado: " + x + "." : "Rodapé lançado.") : "Não foi possível lançar o rodapé.";
if (s.dica) s.dica(h.ultimo);
return w;
},
esquema: function (r) {
var s = this, t = [];
if (r && r._secNivel) t.push(r._secNivel());
var u = [
{ id: "b2f:ro:modo", rotulo: "Modo", tipo: "lista", valor: h.modo, opcoes: i },
{ id: "b2f:ro:face", rotulo: "Face", tipo: "lista", valor: h.face, opcoes: j },
{ id: "b2f:ro:embutido", rotulo: "Embutido (rente à parede)", tipo: "sim-nao", valor: !!h.embutido },
{ id: "b2f:ro:altura", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.01", valor: h.altura },
{ id: "b2f:ro:espessura", rotulo: "Espessura", unidade: "m", tipo: "numero", passo: "0.005", valor: h.espessura },
{ id: "b2f:ro:material", rotulo: "Material", tipo: "lista", valor: h.material, opcoes: k() }
];
if (h.modo === "clicar") u.push(g("b2f:ro:dica", "Como usar", "Clique em cada parede; Esc termina."));
else u.push({ id: "b2f:ro:lancar", rotulo: h.modo === "todas" ? "Lançar" : "Lançar", tipo: "botao", rotuloBotao: h.modo === "todas" ? "Lançar em todas as paredes sem revestimento" : "Lançar nas paredes selecionadas", fn: function () { s.lancar(r); if (r && a.BimShell) { try { a.BimShell.pintarProps(r.esquemaFerramenta("rodape")); } catch (v) {} } } });
if (h.ultimo) u.push(g("b2f:ro:ultimo", "Último lançamento", h.ultimo));
t.push({ nome: "Rodapé", params: u });
return { titulo: "Ferramenta: Rodapé", icone: "regua", semEditarTipo: true, secoes: t, onMudar: function (v, w) { return s.mudar(v, w, r); } };
},
mudar: function (r, s, t) {
var u = String(r).replace(/^b2f:/, "");
if (u === "nivel" && t && t.mudarFerramenta) return t.mudarFerramenta("rodape", r, s);
if (u === "ro:modo" && i.some(function (x) { return x.id === s; })) h.modo = s;
else if (u === "ro:face" && j.some(function (x) { return x.id === s; })) h.face = s;
else if (u === "ro:embutido") h.embutido = s === true || s === "true" || s === "Sim";
else if (u === "ro:altura") { var v = f(s, h.altura); if (v >= 0.02 && v <= 0.5) h.altura = v; }
else if (u === "ro:espessura") { var w = f(s, h.espessura); if (w >= 0.003 && w <= 0.1) h.espessura = w; }
else if (u === "ro:material") h.material = String(s || "piso");
return this.esquema(t);
}
};
a.BimRodapeUI = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
