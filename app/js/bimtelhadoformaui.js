/*RA:9fffdc4b7c10ec7a3cce8aaa7919e59b:66faf07caf4bc79140b832804b280218*/
(function (a) {
"use strict";
function b() { return a.BimTelhadoForma || null; }
function c() { return a.BimTelhado || null; }
function d() { return a.BIM || null; }
function e(o) { return Array.isArray(o) ? o : []; }
function f(o) { return typeof o === "number" && isFinite(o); }
function g(o, p) { p = p == null ? 2 : p; var q = Number(o); return isFinite(q) ? q.toFixed(p).replace(".", ",") : "—"; }
function h(o) { var p = /^edit:(.+)$/.exec(String(o || "")); return p ? p[1] : null; }
function i() { var o = d(), p = o && o.editarEstado ? o.editarEstado() : null; return p ? p.estado : null; }
function j(o) { var p = i(); return p ? e(p.telhados).filter(function (q) { return q && String(q.id) === String(o); })[0] || null : null; }
function k(o, p, q) { return { id: o, rotulo: p, leitura: true, valor: q == null || q === "" ? "—" : q }; }
function l(o) {
var p = d(); if (!p || !p.b2Op) return false;
var q = false; try { q = !!p.b2Op(o); } catch (r) { q = false; }
if (!q) try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Não deu para aplicar: valor fora do permitido para este telhado."); } catch (r) {}
return q;
}
function m(o, p) {
var q = a.PerfisAco, r = [];
if (q && q.buscar) o.forEach(function (s) { e(q.buscar(s)).slice(0, 60).forEach(function (t) { if (r.indexOf(t) < 0) r.push(t); }); });
if (p && r.indexOf(p) < 0) r.unshift(p);
return r.map(function (s) { return { id: s, rotulo: s }; });
}
var n = {
secoes: function (o) {
var p = b(), q = h(o && o.uid), r = q ? j(q) : null;
if (!p || !r) return [];
var s = [], t = c() && c().telha ? c().telha(r.tipoId) : null;
var u = p.paleta(t), v = p.corValida(r.cor) ? r.cor : null, w = "padrao";
if (v) { var x = u.filter(function (K) { return String(K.hex).toUpperCase() === String(v.hex).toUpperCase(); })[0]; w = x ? x.id : "livre"; }
var y = [{ id: "padrao", rotulo: "Padrão do produto" }].concat(u.map(function (K) { return { id: K.id, rotulo: K.nome + (K.ral && String(K.nome).indexOf(K.ral) < 0 ? " — " + K.ral : "") + (K.codigo ? " (" + K.codigo + ")" : ""),
grupo: /^fab-/.test(K.id) ? "Cores de fábrica — " + (t && t.fabricante || "fabricante") : "Paleta de referência" }; })).concat([{ id: "livre", rotulo: "Cor livre (escolha ao lado)" }]);
var z = [
{ id: "tfo:corPaleta", rotulo: "Cor da telha", tipo: "lista", valor: w, opcoes: y },
{ id: "tfo:corLivre", rotulo: "Cor (seletor)", tipo: "cor", valor: v ? v.hex : "#B9BEC2" }
];
if (v) {
var A = u.filter(function (K) { return K.id === w; })[0];
z.push(k("tfo:corInfo", "Cor aplicada", (v.nome || "cor livre") + " · " + v.hex + (v.ral ? " · " + v.ral : "") + (A && A.aproximado ? " (o catálogo só dá o NOME da cor: tom aproximado — confira a amostra do fabricante)" : A && A.hexDeRal ? " (tom do RAL — confira no mostruário do fabricante)" : (A && A.obs ? " (" + A.obs + ")" : ""))));
}
s.push({ nome: "Cor da telha", params: z });
if (t && t.fabricante) {
var B = [k("tfo:tprod", "Telha", (t.produto || "") + " — " + t.fabricante)];
if (e(t.espessurasMm).length) B.push(k("tfo:tesp", "Espessuras de fábrica", t.espessurasMm.map(function (K) { return g(K, 2); }).join(" · ") + " mm (o tipo usa " + g(t.espessuraMm, 2) + ")"));
if (t.curvavel) B.push(k("tfo:traio", "Raio mínimo de curvatura", f(t.raioMinM) ? g(t.raioMinM, 2) + " m" + (t.raioMinPorEspM ? " (" + Object.keys(t.raioMinPorEspM).map(function (K) { return g(Number(K), 2) + " mm: " + g(t.raioMinPorEspM[K], 2) + " m"; }).join(" · ") + ")" : "") : "não verificado — confira com o fabricante"));
B.push(k("tfo:tvao", t.autoportante ? "Vão máximo em arco (autoportante)" : "Vão máximo entre apoios", f(t.vaoMaxEntreApoios) ? g(t.vaoMaxEntreApoios, 2) + " m" : "não verificado"));
if (f(t.pesoKgM2)) B.push(k("tfo:tpeso", "Peso", g(t.pesoKgM2, 2) + " kg/m²"));
if (f(t.inclinacaoMinPct)) B.push(k("tfo:tinc", "Inclinação mínima", g(t.inclinacaoMinPct, 1) + " %"));
if (e(t.coresTexto).length) B.push(k("tfo:tcod", "Outras cores do catálogo", t.coresTexto.join(", ") + " — sem RAL no catálogo: use a cor livre conferindo a amostra"));
if (t.fonte) B.push(k("tfo:tfonte", "Fonte", t.fonte));
s.push({ nome: "Telha do catálogo", params: B });
}
if (!r.forma) {
s.push({ nome: "Forma do telhado", params: [k("tfo:fx", "Forma", "Águas planas (por perímetro ou extrusão)"),
k("tfo:fdica", "Telhado curvo, cúpula, shed…", "Ferramenta Telhado › Forma do telhado: escolha a forma e desenhe o retângulo")] });
return s;
}
var C = p.normalizar(r.forma), D = p.tipo(r.forma.tipo), E = [];
E.push({ id: "tfo:tipo", rotulo: "Forma", tipo: "lista", valor: r.forma.tipo, opcoes: p.TIPOS.filter(function (K) { return K.grupo === D.grupo; }).map(function (K) { return { id: K.id, rotulo: K.rotulo }; }) });
E.push(k("tfo:desc", "Sobre", D.descricao));
if (D.grupo === "perfil") E.push({ id: "tfo:comprimento", rotulo: "Comprimento", unidade: "m", tipo: "numero", passo: "0.1", valor: Math.round((Number(r.fim) - Number(r.inicio)) * 1000) / 1000 });
D.params.forEach(function (K) {
E.push({ id: "tfo:p_" + K.k, rotulo: K.rotulo + (K.un ? " (" + K.un + ")" : ""), tipo: "numero", passo: String(K.passo || 0.05), valor: C.forma[K.k] == null ? "" : C.forma[K.k], title: K.dica || (K.min + " a " + K.max) });
});
E.push({ id: "tfo:ang", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: "1", valor: Math.round(Number(r.ang || 0) * 100) / 100 });
s.push({ nome: "Forma do telhado — " + D.rotulo, params: E });
var F = p.resumo(r), G = [
k("tfo:area", "Área de telha (desenvolvida)", g(r.area, 2) + " m²"),
k("tfo:proj", "Área em projeção", g(r.areaProjecao, 2) + " m²"),
k("tfo:topo", "Cota do topo", g(r.cotaCumeeira, 3) + " m")
];
if (r.cumeeira > 0) G.push(k("tfo:cum", "Cumeeira", g(r.cumeeira, 2) + " m"));
if (F && F.curvatura) G.push(k("tfo:raio", "Menor raio da curva", g(F.curvatura.raioM, 2) + " m (" + F.curvatura.onde + ")"));
if (r.calhaCentral > 0) G.push(k("tfo:calha", "Calha (vale/centro)", g(r.calhaCentral, 2) + " m"));
s.push({ nome: "Medidas", params: G });
var H = p.estrutura(r), I = H.perfis || {}, J = [
{ id: "tfo:estrutura", rotulo: "Desenhar a estrutura", tipo: "lista", valor: r.forma.estrutura === 0 ? "0" : "1", opcoes: [{ id: "1", rotulo: "Sim — treliça seguindo a forma + terças" }, { id: "0", rotulo: "Não — só a telha" }] },
{ id: "tfo:perfilTerca", rotulo: "Terça", tipo: "lista", valor: I.terca || p.PERFIS_PADRAO.terca, opcoes: m(["Ue 1", "Ue 2", "Z "], I.terca) },
{ id: "tfo:perfilBanzo", rotulo: "Banzos da treliça", tipo: "lista", valor: I.banzo || p.PERFIS_PADRAO.banzo, opcoes: m(["Ue 1", "U 1", "TQ ", "2L "], I.banzo) },
{ id: "tfo:perfilDiagonal", rotulo: "Diagonais e montantes", tipo: "lista", valor: I.diagonal || p.PERFIS_PADRAO.diagonal, opcoes: m(["TQ 4", "TQ 5", "TR ", "2L ", "L "], I.diagonal) }
];
if (H.ok) {
J.push(k("tfo:kg", "Aço da estrutura", g(H.kg, 0) + " kg" + (F && f(F.kgPorM2) ? " · " + g(F.kgPorM2, 1) + " kg/m² de telha" : "")));
Object.keys(H.porGrupo).forEach(function (K) { var L = H.porGrupo[K]; J.push(k("tfo:g_" + K, { terca: "Terças", banzoSup: "Banzo superior", banzoInf: "Banzo inferior", montante: "Montantes", diagonal: "Diagonais", apoio: "Vigas de apoio do arco", tirante: "Tirantes" }[K] || K, L.n + " peças · " + g(L.m, 1) + " m · " + (f(L.kgm) ? g(L.kg, 0) + " kg (" + L.perfil + ")" : L.perfil + " — sem peso no catálogo"))); });
J.push(k("tfo:vt", "Espaçamento das terças", "até " + g(H.vaoTerca, 2) + " m no arco — " + H.vaoFonte));
}
e(F ? F.avisos : H.avisos).forEach(function (K, L) { J.push(k("tfo:av" + L, "Aviso", K)); });
s.push({ nome: "Estrutura (pré-lançamento)", params: J });
return s;
},
mudar: function (o, p, q) {
var r = b(), s = h(o), t = s ? j(s) : null, u = String(p).replace(/^tfo:/, "");
if (!r || !t) return false;
if (u === "corPaleta") {
if (q === "padrao") return l({ op: "telhado", id: s, cor: null });
if (q === "livre") return true;
var v = c() && c().telha ? c().telha(t.tipoId) : null, w = r.paleta(v).filter(function (K) { return K.id === q; })[0];
if (!w || !w.hex) return false;
var x = { hex: w.hex, nome: String(w.nome).slice(0, 80), id: w.id }; if (w.ral) x.ral = w.ral; if (w.codigo) x.codigo = w.codigo; if (f(w.transparencia)) x.transparencia = w.transparencia;
return l({ op: "telhado", id: s, cor: x });
}
if (u === "corLivre") { if (!/^#[0-9a-fA-F]{6}$/.test(String(q))) return false; return l({ op: "telhado", id: s, cor: { hex: String(q).toUpperCase(), nome: "Cor livre" } }); }
if (!t.forma) return false;
var y = {}; for (var z in t.forma) if (Object.prototype.hasOwnProperty.call(t.forma, z)) y[z] = t.forma[z];
if (u === "comprimento") { var A = Number(q); if (!(A > 0.3)) return false; return l({ op: "telhado", id: s, fim: Math.round((Number(t.inicio || 0) + A) * 1e6) / 1e6 }); }
if (u === "ang") { var B = Number(q); if (!f(B)) return false; return l({ op: "telhado", id: s, ang: B }); }
if (u === "tipo") {
var C = r.tipo(q); if (!C) return false;
var D = { tipo: C.id }; C.params.forEach(function (K) { if (y[K.k] != null) D[K.k] = y[K.k]; });
["perfilTerca", "perfilBanzo", "perfilDiagonal", "estrutura"].forEach(function (K) { if (y[K] != null) D[K] = y[K]; });
y = D;
} else if (u === "estrutura") y.estrutura = q === "0" ? 0 : 1;
else if (/^perfil(Terca|Banzo|Diagonal)$/.test(u)) y[u] = String(q);
else if (/^p_/.test(u)) { var E = u.slice(2); y[E] = q === "" || q == null || !isFinite(Number(q)) ? null : Number(q); }
else return false;
var F = r.paraOp(y); if (!F) return false;
var G = c(), H = null;
try { var I = G.op("tmp", { modo: "extrusao", origem: t.origem, ang: t.ang, inicio: t.inicio, fim: t.fim, forma: F }); H = I ? I.perfil : null; } catch (K) { H = null; }
var J = { op: "telhado", id: s, forma: F }; if (H) J.perfil = H;
return l(J);
}
};
a.BimTelhadoFormaUI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
