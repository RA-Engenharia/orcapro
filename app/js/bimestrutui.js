/*RA:d382dfc215cfeecad61589bfeb0d5419:28395e51a5548db6c43cc60cbbc261b7*/
(function (a) {
"use strict";
function b() { return a.BIM; }
function c() { return a.BimEstrut; }
function d(j, k) { var l = Number(j); return isFinite(l) ? String(Math.round(l * Math.pow(10, k == null ? 2 : k)) / Math.pow(10, k == null ? 2 : k)).replace(".", ",") : "—"; }
function e(j, k, l) { return { id: j, rotulo: k, leitura: true, valor: l == null || l === "" ? "—" : l }; }
function f(j) { try { if (a.BimShell && BimShell.status) BimShell.status(j); } catch (k) {} }
var g = {
rampa: { desnivel: 0.5, inclinacao: 8.33, largura: 1.2, patamar: 1.5, espessura: 0.12, forma: "reta", giro: "direita", vao: 0, guarda: "dois" },
trelica: { tipo: "tesoura", altura: null, paineis: 6, banzoB: 0.06, banzoH: 0.16, almaB: 0.06, almaH: 0.12 }
};
var h = null;
var i = {
cfg: function () { return g; },
registrar: function (j, k) {
h = k || h;
var l = a.BimRibbon, m = this; if (!l || !c()) return false;
l.acrescentar("arquitetura", "Arquitetura", "Circulação", [
{ id: "rampa", rotulo: "Rampa", icone: "regua", grande: true, tipo: "alterna", dica: "Rampa pela NBR 9050: o desnível e a inclinação dão os segmentos (até 8,33 % — 1:12) e os patamares entre eles; reta ou em U; guarda-corpo com corrimão duplo (0,92 e 0,70 m). Volume, área de piso e percurso no quantitativo." },
{ id: "escada-u", rotulo: "Escada\nem U", icone: "niveis", grande: true, tipo: "alterna", dica: "Escada em U (patamar de meia-volta) pelas regras do tipo: o 2º lance volta paralelo ao 1º; o vão entre os lances (o poço) em Propriedades." }
]);
l.acrescentar("estrutura", "Estrutura", "Elementos", [
{ id: "trelica", rotulo: "Treliça", icone: "estrutura", grande: true, tipo: "alterna", dica: "Treliça simples de madeira (tesoura ou banzos paralelos): dois cliques nos apoios. Banzos, montantes e diagonais viram vigas e pilares de madeira, com volume e orçamento." }
], "alvenaria");
["rampa", "escada-u", "trelica"].forEach(function (o) { if (l._EXCLUSIVOS && l._EXCLUSIVOS.indexOf(o) < 0) l._EXCLUSIVOS.push(o); });
function n(o, p) {
return function (q) {
var r = b();
if (q && q.ligado === false) { if (r && r.editarArmar) r.editarArmar(null); f("Ferramenta desligada."); return true; }
if (p) p();
return h ? h.armar(o) : !!(r && r.editarArmar && r.editarArmar(o));
};
}
j.rampa = n("rampa");
j.trelica = n("trelica");
j["escada-u"] = n("escada", function () { if (h && h.cfg) h.cfg().escada.forma = "U"; });
return true;
},
esquema: function (j, k) {
h = k || h;
var l = this, m = c(), n = [];
if (h && h._secNivel) n.push(h._secNivel());
if (j === "rampa") {
var o = g.rampa, p = m ? m.rampaCalc(o.desnivel, o) : null, q = [];
q.push({ id: "b2f:rp:desnivel", rotulo: "Desnível", unidade: "m", tipo: "numero", passo: "0.01", valor: o.desnivel });
q.push({ id: "b2f:rp:inclinacao", rotulo: "Inclinação (até 8,33 %)", unidade: "%", tipo: "numero", passo: "0.01", valor: o.inclinacao });
q.push({ id: "b2f:rp:largura", rotulo: "Largura livre", unidade: "m", tipo: "numero", passo: "0.05", valor: o.largura });
q.push({ id: "b2f:rp:patamar", rotulo: "Comprimento do patamar", unidade: "m", tipo: "numero", passo: "0.05", valor: o.patamar });
q.push({ id: "b2f:rp:espessura", rotulo: "Espessura da laje", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round(o.espessura * 100) });
q.push({ id: "b2f:rp:forma", rotulo: "Forma", tipo: "lista", valor: o.forma, opcoes: [{ id: "reta", rotulo: "Reta (patamares em linha)" }, { id: "L", rotulo: "Em L (patamar no canto)" }, { id: "U", rotulo: "Em U (vai e volta)" }, { id: "curva", rotulo: "Em curva (raio de 3 m ou mais)" }] });
if (o.forma === "curva") q.push({ id: "b2f:rp:raio", rotulo: "Raio interno", unidade: "m", tipo: "numero", passo: "0.10", valor: o.raio || 3 });
if (o.forma !== "reta") {
q.push({ id: "b2f:rp:giro", rotulo: "Volta para a", tipo: "lista", valor: o.giro, opcoes: [{ id: "direita", rotulo: "Direita" }, { id: "esquerda", rotulo: "Esquerda" }] });
if (o.forma === "U") q.push({ id: "b2f:rp:vao", rotulo: "Vão entre os segmentos", unidade: "m", tipo: "numero", passo: "0.05", valor: o.vao });
}
q.push({ id: "b2f:rp:guarda", rotulo: "Guarda-corpo (corrimão 0,92 e 0,70 m)", tipo: "lista", valor: o.guarda, opcoes: [{ id: "dois", rotulo: "Nos dois lados" }, { id: "um", rotulo: "Só de um lado" }, { id: "nenhum", rotulo: "Nenhum" }] });
n.push({ nome: "Rampa", params: q });
var r = [];
if (p && p.ok) {
r.push(e("b2f:rp:seg", "Segmentos", p.segmentos + " de " + d(p.comprimentoSegmento) + " m (" + d(p.h * 100, 1) + " cm de desnível cada)"));
r.push(e("b2f:rp:faixa", "Faixa da NBR 9050", "inclinação " + p.faixa + ": até " + d(p.hMax) + " m por segmento"));
if (p.avisos.length) r.push(e("b2f:rp:av", "Atenção", p.avisos.join(" ")));
r.push(e("b2f:rp:conf", "Conferir", p.conferir.join(" ")));
} else r.push(e("b2f:rp:erro", "Não dá", p ? p.motivo : "motor da rampa não carregado"));
n.push({ nome: "NBR 9050 (regras)", params: r });
} else if (j === "trelica") {
var s = g.trelica, t = [];
t.push({ id: "b2f:tr:tipo", rotulo: "Tipo", tipo: "lista", valor: s.tipo, opcoes: [{ id: "tesoura", rotulo: "Tesoura (duas águas)" }, { id: "paralela", rotulo: "Banzos paralelos" }] });
t.push({ id: "b2f:tr:altura", rotulo: "Altura no meio (vazio = vão ÷ 6)", unidade: "m", tipo: "numero", passo: "0.05", valor: s.altura > 0 ? s.altura : "" });
t.push({ id: "b2f:tr:paineis", rotulo: "Painéis (par)", tipo: "numero", passo: "2", valor: s.paineis });
t.push({ id: "b2f:tr:banzoB", rotulo: "Banzo: largura", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(s.banzoB * 1000) / 10 });
t.push({ id: "b2f:tr:banzoH", rotulo: "Banzo: altura", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(s.banzoH * 1000) / 10 });
t.push({ id: "b2f:tr:almaB", rotulo: "Montante e diagonal: largura", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(s.almaB * 1000) / 10 });
t.push({ id: "b2f:tr:almaH", rotulo: "Montante e diagonal: altura", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(s.almaH * 1000) / 10 });
t.push(e("b2f:tr:nota", "Apoio", "o banzo inferior nasce no topo da parede (plano de trabalho + altura do editor)"));
n.push({ nome: "Treliça de madeira", params: t });
}
return { titulo: "Ferramenta: " + (j === "rampa" ? "Rampa" : "Treliça"), icone: j === "rampa" ? "rampa" : "trelica", semEditarTipo: true, secoes: n,
onMudar: function (u, v) { return l.mudar(j, u, v); } };
},
mudar: function (j, k, l) {
var m = String(k).replace(/^b2f:/, ""), n = parseFloat(String(l).replace(",", "."));
if (m === "nivel" && h && h.mudarFerramenta) return h.mudarFerramenta(j, k, l);
if (m.indexOf("rp:") === 0) {
var o = m.slice(3), p = g.rampa;
if (o === "forma") p.forma = ["L", "U", "curva"].indexOf(l) >= 0 ? l : "reta";
else if (o === "giro") p.giro = l === "esquerda" ? "esquerda" : "direita";
else if (o === "guarda") p.guarda = l === "um" || l === "nenhum" ? l : "dois";
else if (o === "espessura" && isFinite(n) && n > 0) p.espessura = n / 100;
else if (isFinite(n) && n >= 0 && (o === "desnivel" || o === "inclinacao" || o === "largura" || o === "patamar" || o === "vao" || o === "raio")) p[o] = n;
} else if (m.indexOf("tr:") === 0) {
var q = m.slice(3), r = g.trelica;
if (q === "tipo") r.tipo = l === "paralela" ? "paralela" : "tesoura";
else if (q === "altura") r.altura = isFinite(n) && n > 0 ? n : null;
else if (q === "paineis" && isFinite(n)) r.paineis = Math.max(2, Math.round(n / 2) * 2);
else if (isFinite(n) && n > 0 && /^(banzo|alma)[BH]$/.test(q)) r[q] = n / 100;
}
try { if (a.BimShell) BimShell.pintarProps(this.esquema(j)); } catch (s) {}
return true;
},
criar: function (j, k, l, m) {
var n = c(); m = m || {};
if (!n) return { ok: false, motivo: "O motor da estrutura (js/bimestrut.js) não carregou." };
if (j === "rampa") {
var o = g.rampa, p = Math.atan2(l.z - k.z, l.x - k.x);
if (Math.sqrt(Math.pow(l.x - k.x, 2) + Math.pow(l.z - k.z, 2)) < 0.05) return { ok: false, motivo: "Clique a direção um pouco mais longe do primeiro ponto." };
var q = n.rampaCalc(o.desnivel, o); if (!q.ok) return { ok: false, motivo: q.motivo };
var r = n.rampa({ x: k.x, z: k.z, ang: p, base: m.base || 0, desnivel: o.desnivel, largura: o.largura, inclinacao: o.inclinacao, espessura: o.espessura, patamar: o.patamar, forma: o.forma, giro: o.giro, vao: o.vao, guarda: o.guarda, nivelId: m.nivel ? m.nivel.id : null });
if (!r) return { ok: false, motivo: "Parâmetros da rampa inválidos (largura 0,80 a 6 m, espessura 6 a 40 cm)." };
var s = n.opsRampa(r, m.novoId, { guarda: o.guarda });
var t = r.rampa.calc, u = s.ops.length - 1;
return { ok: true, op: s, peca: r, resumo: "Rampa " + d(t.inclinacao) + " %: " + t.segmentos + " segmento(s) de " + d(t.comprimentoSegmento) + " m, " + (t.segmentos - 1) + " patamar(es) de " + d(t.patamar) + " m; " +
d(r.medidas.volume, 3) + " m³, " + d(r.medidas.area) + " m² de piso" + (u ? ", " + u + " guarda-corpo(s) com corrimão duplo" : "") + "." + (t.avisos.length ? " " + t.avisos.join(" ") : "") + " Limites da NBR 9050 a conferir." };
}
if (j === "trelica") {
var v = g.trelica, w = Math.sqrt(Math.pow(l.x - k.x, 2) + Math.pow(l.z - k.z, 2));
var x = { tipo: v.tipo, altura: v.altura > 0 ? v.altura : Math.max(0.3, Math.round(w / 6 * 100) / 100), paineis: v.paineis, base: (m.base || 0) + (m.alt || 0),
banzo: { b: v.banzoB, h: v.banzoH }, alma: { b: v.almaB, h: v.almaH }, nivelId: m.nivel ? m.nivel.id : null };
var y = n.opsTrelica({ x: k.x, z: k.z }, { x: l.x, z: l.z }, x, m.novoId);
if (!y.ok) return { ok: false, motivo: y.motivo };
var z = y.trelica;
return { ok: true, op: y.op, resumo: "Treliça " + (z.tipo === "tesoura" ? "tesoura" : "de banzos paralelos") + ": vão " + d(z.vao) + " m, altura " + d(z.altura) + " m, " + z.barras.length + " barras (" + d(z.comprimento) + " m de madeira)." };
}
return { ok: false, motivo: "Ferramenta desconhecida: " + j + "." };
}
};
a.BimEstrutUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
