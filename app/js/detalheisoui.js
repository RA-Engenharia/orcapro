/*RA:b954828c9c0625dd1055349464287cbb:92d93fdd440be29402ed4634d5f1ffe3*/
(function (a) {
"use strict";
function b() { return a.BIM; }
function c() { return a.BimModeloVista; }
function d() { return a.Bim2D; }
function e() { return a.DetalheIso; }
function f(j) { return j == null ? j : JSON.parse(JSON.stringify(j)); }
function g(j, k) { try { if (a.UI && a.UI.toast) a.UI.toast(j, k || "info"); } catch (l) {} }
function h(j) { return j && typeof j.id === "string" && j.id.indexOf("di|") === 0; }
var i = {
_c: {},
estado: function () { try { return b().editarEstado().estado; } catch (j) { return null; } },
vista: function (j) { var k = c(), l = k && k.estado ? k.estado().vistas[j] : null; return l && l.iso && l.iso.param ? l : null; },
ehParametrica: function (j) { return !!this.vista(j); },
niveisDe: function (j) {
var k = d(), l = k && k.niveis ? k.niveis() : [], m = null, n = null;
l.forEach(function (o) { if (String(o.id) === String(j)) m = o.y; });
if (m === null) m = l.length ? l[0].y : 0;
l.forEach(function (o) { if (o.y > m + 0.5 && (n === null || o.y < n)) n = o.y; });
return { piso: m, teto: n === null ? m + 3 : n };
},
dados: function () {
var j = { pressao: null, minimo: null, semPressao: "" }, k = a.HidCalcUI, l = null;
try { l = k ? k.estado : null; } catch (t) { l = null; }
if (!l || !l.resultado) { j.semPressao = "o cálculo ainda não foi feito nesta sessão. Use Hidrossanitário › Dimensionar."; return j; }
var m = true;
try { m = !!(k.modeloMudou && k.modeloMudou()) || (l.chave != null && !!k.chaveCalculo && l.chave !== k.chaveCalculo()); } catch (t) { m = true; }
if (m) { j.semPressao = "o modelo mudou depois do cálculo. Dimensione de novo (Hidrossanitário › Dimensionar)."; return j; }
var n = l.resultado; try { if (k.resultadoDocumentos) n = k.resultadoDocumentos() || n; } catch (t) {}
var o = a.HidIsometrico, p = a.HidPranchas, q = null;
try { q = o && o.indicesResultado ? o.indicesResultado(n) : null; } catch (t) { q = null; }
if (!q || !p || !p._int || !p._int.textoPressao) { j.semPressao = "o módulo das pranchas do hidrossanitário não carregou. Abra o Hidrossanitário e tente de novo."; return j; }
var r = { pontoAF: {} }, s = n && n.sistemas && n.sistemas.agua_quente;
((s && s.pontos) || []).forEach(function (t) {
if (t.famInst == null || t.pressaoDinamica_kpa == null) return;
var u = null; (s.trechos || []).forEach(function (v) { if (u == null && v.para === t.no && v.pressaoMontante_kpa != null) u = v.pressaoMontante_kpa; });
r.pontoAF[t.famInst] = { pj_kpa: t.pressaoDinamica_kpa, pm_kpa: u };
});
j.pressao = function (t, u) { var v = p._int.textoPressao(u === "agua_quente" ? r : q, t); return v ? v.split(" / ").join("\n") : null; };
j.minimo = function (t, u) { var v = q[u] && q[u][t]; return v && v.declividadeMin_pct != null ? v.declividadeMin_pct : null; };
return j;
},
chaveDados: function () {
var j = a.HidCalcUI, k = null; try { k = j ? j.estado : null; } catch (l) {}
return k && k.resultado ? "c" + (k.chave || "") + "|" + (k.opsNoCalculo || "") : "-";
},
entrada: function (j, k, l, m, n) {
var o = b(), p = this.estado(); if (!p) return null;
var q = a.BimInst, r = a.HidFichaPeca, s = a.BimAcabamento, t = null;
try { t = q ? q.rede(p, o.familiaAvaliar) : null; } catch (w) { t = null; }
var u = this.niveisDe(j), v = d();
return { estado: p, R: t, ret: k, piso: u.piso, teto: u.teto, escala: m, vista: n, aj: l,
loucas: v && v._loucasDe ? v._loucasDe(p, true) : [],
aparelho: function (w) {
try {
var x = null; (p.familias || []).forEach(function (z) { if (String(z.id) === String(w)) x = z; });
var y = ""; if (x) a.FamiliaUI.biblioteca().forEach(function (z) { if (z.id === x.famId) y = z.nome || ""; });
return y;
} catch (z) { return ""; }
},
fichaDe: function (w) { try { return r ? r.montar(p, o.familiaAvaliar, t, w, null) : null; } catch (x) { return null; } },
acabamento: function (w) { try { return s && s.ambienteNoPonto ? s.ambienteNoPonto(p, w) : null; } catch (x) { return null; } },
dados: this.dados() };
},
_chave: function (j) {
var k = []; try { k = b().editarOps() || []; } catch (m) {}
var l = ""; try { l = JSON.stringify(k[k.length - 1] || ""); } catch (m) {}
return k.length + "|" + l.slice(0, 400) + "|" + l.length + "|" + JSON.stringify(j.iso) + "|" + j.escala + "|" + this.chaveDados();
},
plano: function (j) {
if (!j || !j.iso || !j.iso.param || !e()) return null;
var k = this._chave(j), l = this._c[j.id];
if (l && l.k === k) return l.p;
var m = this.entrada(j.nivelId, j.detRet, j.iso, j.escala, j.id);
var n = m ? e().planejar(m) : { ok: false, motivo: "Abra um modelo primeiro.", itens: [], faltas: [] };
this._c[j.id] = { k: k, p: n };
return n;
},
limpar: function (j) { if (j) delete this._c[j]; else this._c = {}; },
itens: function (j) {
var k = this.vista(j); if (!k) return [];
var l = this.plano(k); return l && l.ok ? l.itens : [];
},
criar: function (j, k, l) {
var m = c(), n = d(), o = n.def(j), p = a.DetalheCorte, q = this.estado();
l = l || {};
if (!m || !o || !q || !e()) { g("O detalhe é marcado numa planta aberta.", "aviso"); return null; }
var r = this.entrada(o.nivel.id, k, {}, null, "");
var s = e().giroInicial(q, k, l.olhar), t = l.escala || null;
var u = [e().listaDe(l.sistemas)];
if (l.sistemas === "cada") {
u = e().sistemasNaRegiao(r.R, k).map(function (J) { return [J]; });
if (!u.length) { g("Nesta região não há tubulação de água, esgoto, ventilação nem pluvial: nada foi criado.", "aviso"); return null; }
}
var v = [], w = "";
for (var x = 0; x < u.length; x++) {
var y = {}; Object.keys(r).forEach(function (J) { y[J] = r[J]; });
y.aj = { giro: s, sis: u[x] }; y.escala = t; y.semAnotacoes = true;
var z = e().planejar(y);
if (z.ok) v.push({ p: z, sis: u[x] }); else w = z.motivo;
}
if (!v.length) { g(w || "Nada para mostrar nesta região.", "aviso"); return null; }
var A = m.proximoDetalhe(), B = m.estado().vistas, C = {};
Object.keys(B).forEach(function (J) { C[String(B[J].nome || "").toLowerCase()] = 1; });
Object.keys(B).some(function (J) {
var K = B[J]; if (!K.detalhe || !p.mesmoRet(K.detRet, k)) return false;
if (v.some(function (L) { return C[e().nomeVista(K.numero, L.sis).toLowerCase()]; })) return false;
A = K.numero; return true;
});
var D = p.linhaDoRet(r.R, k, l.olhar).linha; D.inv = false;
var E = v.map(function (J) {
var K = {}; Object.keys(J.p.ajustes).forEach(function (L) { K[L] = J.p.ajustes[L]; }); K.param = 1; K.sx = J.p.iso.sx; K.sz = J.p.iso.sz;
return { nome: e().nomeVista(A, J.sis), numero: String(A), marca: "D" + A, detalhe: true, detFrente: 0, detPiso: J.p.piso, detRet: { x0: k.x0, z0: k.z0, x1: k.x1, z1: k.z1 },
iso: K, nivelId: o.nivel.id, disciplina: "hidraulica", discExp: true, nivelDetalhe: "alto", escala: J.p.escala, semModelo: true, linha: D,
recorte: { ativo: true, visivel: false, x0: J.p.recorte.x0, y0: J.p.recorte.y0, x1: J.p.recorte.x1, y1: J.p.recorte.y1 } };
});
var F = m.criarDetalhes(E);
if (!F.length) return null;
var G = F[0], H = F.length > 1
? F.length + " vistas criadas (" + F.map(function (J) { return "“" + J.nome + "”"; }).join(", ") + "): estão no Navegador › Vistas de detalhe. Um Ctrl+Z tira todas."
: "“" + G.nome + "” criada (1:" + G.escala + "): está no Navegador › Vistas de detalhe; arraste para a folha.";
var I = n._p6Depois(G, true, H);
this.avisarFaltas(G);
return I;
},
avisarFaltas: function (j) {
var k = this.plano(j);
if (k && k.ok && k.faltas.length) g(k.faltas.join(" "), "aviso");
},
mudar: function (j, k, l) {
var m = c(), n = this.vista(j); if (!n) return false;
var o = this, p = null;
var q = m.mutar(k, [{ a: "vistas", k: j }], function () {
var r = m.estado().vistas[j], s = f(r.iso);
var t = f(r);
if (l(s, t) === false) return false;
t.iso = s;
o.limpar(j);
var u = o.plano(t); o.limpar(j);
if (!u || !u.ok) { g((u && u.motivo) || "Não consegui refazer o isométrico.", "aviso"); return false; }
Object.keys(u.ajustes).forEach(function (v) { t.iso[v] = u.ajustes[v]; }); t.iso.param = 1; t.iso.sx = u.iso.sx; t.iso.sz = u.iso.sz;
t.recorte = { ativo: true, visivel: false, x0: u.recorte.x0, y0: u.recorte.y0, x1: u.recorte.x1, y1: u.recorte.y1 };
t.detPiso = u.piso;
p = o.nomeAutomatico(r, u.ajustes.sis);
if (p) t.nome = p;
m.estado().vistas[j] = m.normVista(t);
});
if (q !== false) {
o.limpar(j);
if (p && m._renomearAba) { m._renomearAba(j, p); try { m._arvore(); } catch (r) {} }
o.esquecerFolha(j); o.redesenhar(j);
}
return q !== false;
},
nomeAutomatico: function (j, k) {
var l = /^Detalhe (\d+) - Isométrico( [a-zA-ZÀ-ÿ ,]+?)?( \(\d+\))?$/.exec(String(j.nome || "")); if (!l) return null;
var m = e().nomeVista(l[1], k), n = e().nomeVista(l[1], j.iso && j.iso.sis);
if (m === n) return null;
var o = {}, p = c().estado().vistas; Object.keys(p).forEach(function (s) { if (s !== j.id) o[String(p[s].nome || "").toLowerCase()] = 1; });
var q = m, r = 2; while (o[q.toLowerCase()]) q = m + " (" + (r++) + ")";
return q;
},
redesenhar: function (j) {
var k = d();
try { if (k && k._cache && k._cache[j]) k.redesenhar(j, true); } catch (l) {}
},
esquecerFolha: function (j) {
try { var k = a.BimFolhaUI && a.BimFolhaUI._desenhos; if (k) Object.keys(k).forEach(function (l) { if (l === j || l.indexOf(j + "@") === 0 || l.indexOf(j + "#") === 0) delete k[l]; }); } catch (l) {}
},
repintar: function () { var j = c(); try { if (j && j._repintarProps) j._repintarProps(); } catch (k) {} },
secoes: function (j, k) {
var l = this, m = e(), n = this.plano(k), o = m.normAjustes(k.iso), p = this.modoDe(j);
function q(z, A, B, C) { return { id: z, rotulo: A, tipo: "botao", rotuloBotao: B, fn: function () { C(); l.repintar(); } }; }
var r = [
{ id: "iso:sis", rotulo: "Sistemas", tipo: "lista", valor: m.idDe(o.sis), opcoes: m.OPCOES },
{ id: "iso:giro", rotulo: "Giro", unidade: "°", tipo: "numero", passo: 5, valor: Math.round(o.giro * 10) / 10 },
{ id: "iso:incl", rotulo: "Inclinação", unidade: "°", tipo: "numero", passo: 5, valor: Math.round(o.incl * 10) / 10 }
];
m.CANTOS.forEach(function (z) {
r.push(q("iso:canto:" + z.giro, "Canto", z.rotulo, function () { l.mudar(j, "Girar o isométrico", function (A) { A.giro = z.giro; A.incl = m.INCL_ISO; }); }));
});
r.push(q("iso:girar", "Com o mouse", p === "girar" ? "Terminar de girar" : "Girar arrastando", function () { l.alternar(j, "girar"); }));
var s = [{ nome: "Isométrico", params: r },
{ nome: "Anotações automáticas", params: m.GRUPOS.map(function (z) { return { id: "iso:g:" + z.id, rotulo: z.rotulo, tipo: "sim-nao", valor: o.grupos[z.id] !== 0 }; }) }];
if (!n || !n.ok) { s.push({ nome: "Atenção", params: [{ id: "iso:erro", rotulo: "Desenho", leitura: true, valor: (n && n.motivo) || "sem desenho" }] }); return s; }
var t = {}, u = n.paredes.filter(function (z) { return z.caixa; }).map(function (z) {
var A = "Parede " + z.lado; t[A] = (t[A] || 0) + 1;
return { id: "iso:par:" + z.id, rotulo: A + (t[A] > 1 ? " " + t[A] : "") + " (" + String(Math.round(z.comprimento * 100) / 100).replace(".", ",") + " m)", tipo: "sim-nao", valor: !!z.vis };
});
if (Object.keys(o.par).length) u.push(q("iso:par-auto", "Escolha feita à mão", "Voltar ao automático", function () { l.mudar(j, "Paredes no automático", function (z) { z.par = {}; }); }));
if (u.length) s.push({ nome: "Paredes", params: u });
var v = n.ret, w = n.caixaPar, x = function (z) { return Math.round(z * 100) / 100; };
var y = [
{ id: "iso:corte:h", rotulo: "Altura da parede", unidade: "m", tipo: "numero", passo: 0.1, valor: x(n.alturaParede) },
{ id: "iso:corte:o", rotulo: "Lado oeste", unidade: "m", tipo: "numero", passo: 0.1, valor: x(v.x0 - w.x0) },
{ id: "iso:corte:l", rotulo: "Lado leste", unidade: "m", tipo: "numero", passo: 0.1, valor: x(w.x1 - v.x1) },
{ id: "iso:corte:n", rotulo: "Lado norte", unidade: "m", tipo: "numero", passo: 0.1, valor: x(v.z0 - w.z0) },
{ id: "iso:corte:s", rotulo: "Lado sul", unidade: "m", tipo: "numero", passo: 0.1, valor: x(w.z1 - v.z1) },
q("iso:alcas", "Na vista", p === "corte" ? "Esconder as alças" : "Ajustar arrastando", function () { l.alternar(j, "corte"); })
];
if (o.corte) y.push(q("iso:corte-auto", "Corte feito à mão", "Voltar ao automático", function () { l.mudar(j, "Corte das paredes no automático", function (z) { z.corte = null; }); }));
s.push({ nome: "Corte das paredes (não corta o tubo)", params: y });
if (n.faltas.length) s.push({ nome: "Atenção", params: n.faltas.map(function (z, A) { return { id: "iso:falta:" + A, rotulo: "Aviso", leitura: true, valor: z }; }) });
return s;
},
prop: function (j, k, l) {
var m = e(), n;
if (k === "iso:sis") return this.mudar(j, "Sistemas do isométrico", function (o) { o.sis = m.listaDe(l); });
if (k === "iso:giro" || k === "iso:incl") {
if (!isFinite(+l)) return false;
return this.mudar(j, "Girar o isométrico", function (o) { o[k.slice(4)] = +l; });
}
if ((n = /^iso:g:(\w+)$/.exec(k))) return this.mudar(j, "Anotações do isométrico", function (o) { o.grupos = f(o.grupos) || {}; o.grupos[n[1]] = l ? 1 : 0; });
if ((n = /^iso:par:(.+)$/.exec(k))) return this.parede(j, n[1], !!l);
if ((n = /^iso:corte:([holns])$/.exec(k))) return this.corte(j, n[1], l);
return false;
},
parede: function (j, k, l) {
return this.mudar(j, l ? "Mostrar parede" : "Esconder parede", function (m) { m.par = f(m.par) || {}; m.par[k] = l ? 1 : 0; });
},
corte: function (j, k, l) {
return this.mudar(j, "Cortar parede", function (m) {
var n = f(m.corte) || {};
if (l === "" || l == null || !isFinite(+l)) delete n[k]; else n[k] = +l;
m.corte = n;
});
},
_modo: null, _arr: null, _pend: null,
modoDe: function (j) { return this._modo && this._modo.id === j ? this._modo.tipo : ""; },
alternar: function (j, k) {
var l = this.modoDe(j);
this.sair();
if (l === k) { this.status("Pronto."); return; }
this._modo = { id: j, tipo: k };
this.ligarEsc();
this.camada(j);
this.status(k === "girar" ? "Arraste na vista para girar (de lado: giro; para cima e para baixo: inclinação). Esc termina."
: "Arraste as alças para cortar a parede: a de cima muda a altura, as do piso mudam os lados. O tubo não é cortado. Esc termina.");
},
sair: function () {
var j = this._modo && this._modo.id;
this._modo = null; this._arr = null; this._pend = null; this.fecharBalao();
if (j) this.camada(j);
},
status: function (j) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(j); } catch (k) {} },
ligarEsc: function () {
var j = this; if (this._esc || !a.document) return;
this._esc = function (k) { if (k.key === "Escape" && (j._modo || j._balao)) { j.sair(); j.repintar(); k.stopPropagation(); } };
a.document.addEventListener("keydown", this._esc, true);
},
_svg: function (j) { var k = d(), l = k && k._cache ? k._cache[j] : null; return l && l.svg ? l : null; },
_el: function (j, k, l) {
var m = a.document.createElementNS("http://www.w3.org/2000/svg", k);
Object.keys(l || {}).forEach(function (n) { m.setAttribute(n, l[n]); });
j.appendChild(m); return m;
},
_limparCamada: function (j) { var k = j.svg.querySelector("g.diso-ui"); if (k) k.parentNode.removeChild(k); },
_px: function (j, k) { var l = d(), m = l && l.escalaTela ? l.escalaTela(j) : 0; return k / (m > 0 ? m : 100); },
camada: function (j) {
var k = this._svg(j); if (!k) return;
this._limparCamada(k);
var l = this.modoDe(j);
k.svg.style.cursor = l === "girar" ? "grab" : "";
if (l !== "corte") return;
var m = this.vista(j), n = m ? this.plano(m) : null; if (!n || !n.ok) return;
this.alcas(j, k, n, n.caixaPar, n.alturaParede);
},
alcas: function (j, k, l, m, n) {
var o = l.cam, p = this._el(k.svg, "g", { "class": "diso-ui" }), q = l.piso, r = l.piso + n, s = this;
function t(C, D, E) { var F = { x: C, y: D, z: E }; return [o.x(F), o.y(F)]; }
var u = [m.x0, m.x1], v = [m.z0, m.z1], w = "";
function x(C, D) { w += "M" + C[0] + " " + C[1] + "L" + D[0] + " " + D[1]; }
[q, r].forEach(function (C) { v.forEach(function (D) { x(t(u[0], C, D), t(u[1], C, D)); }); u.forEach(function (D) { x(t(D, C, v[0]), t(D, C, v[1])); }); });
u.forEach(function (C) { v.forEach(function (D) { x(t(C, q, D), t(C, r, D)); }); });
this._el(p, "path", { d: w, fill: "none", stroke: "#1f6fd6", "stroke-width": "1.2", "stroke-dasharray": "6 4", "vector-effect": "non-scaling-stroke" });
var y = (m.x0 + m.x1) / 2, z = (m.z0 + m.z1) / 2;
var A = { h: t(o.sx > 0 ? m.x0 : m.x1, r, o.sz > 0 ? m.z0 : m.z1), o: t(m.x0, q, z), l: t(m.x1, q, z), n: t(y, q, m.z0), s: t(y, q, m.z1) };
var B = { h: "Altura da parede", o: "Lado oeste", l: "Lado leste", n: "Lado norte", s: "Lado sul" };
Object.keys(A).forEach(function (C) {
var D = s._el(p, "circle", { cx: A[C][0], cy: A[C][1], r: s._px(j, 7), fill: C === "h" ? "#1f6fd6" : "#ffffff", stroke: "#1f6fd6", "stroke-width": "2", "vector-effect": "non-scaling-stroke", "data-diso": C });
D.style.cursor = C === "h" ? "ns-resize" : "move";
s._el(D, "title", {}).textContent = B[C] + " (arraste)";
});
},
previa: function (j, k, l, m, n) {
var o = e(), p = o.camara(m, n), q = k.vb, r;
this._limparCamada(k);
r = this._el(k.svg, "g", { "class": "diso-ui" });
this._el(r, "rect", { x: q.x, y: q.y, width: q.w, height: q.h, fill: "#ffffff" });
var s = l.iso.min, t = l.iso.max, u = { x: (s[0] + t[0]) / 2, y: (s[1] + t[1]) / 2, z: (s[2] + t[2]) / 2 };
var v = q.x + q.w / 2 - p.x(u), w = q.y + q.h / 2 - p.y(u), x = this;
function y(D) { return (p.x(D) + v) + "," + (p.y(D) + w); }
var z = l.caixaTubo;
this._el(r, "polygon", { points: [y({ x: z.x0, y: l.piso, z: z.z0 }), y({ x: z.x1, y: l.piso, z: z.z0 }), y({ x: z.x1, y: l.piso, z: z.z1 }), y({ x: z.x0, y: l.piso, z: z.z1 })].join(" "), fill: "#efefef", stroke: "#a6a6a6", "stroke-width": "1", "vector-effect": "non-scaling-stroke" });
o.paredesVistas(l.paredes, p, l.ajustes.par).forEach(function (D) {
if (!D.vis || !D.caixa) return;
x._el(r, "polygon", { points: o.contorno(D.caixa, p).map(function (E) { return (E[0] + v) + "," + (E[1] + w); }).join(" "), fill: "#f9f8f6", "fill-opacity": "0.6", stroke: "#8e8e8e", "stroke-width": "1", "vector-effect": "non-scaling-stroke" });
});
var A = a.BimInst, B = a.DetalheCorte;
l.dentro.trechos.forEach(function (D) {
var E = A && A.SISTEMAS && A.SISTEMAS[D.t.sistema], F = E && B && B.corCheia ? B.corCheia(E.cor) : "#1f6fd6", G = y(D.a).split(","), H = y(D.b).split(",");
x._el(r, "line", { x1: G[0], y1: G[1], x2: H[0], y2: H[1], stroke: F, "stroke-width": "4", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke" });
});
var C = this._el(r, "text", { x: q.x + this._px(j, 12), y: q.y + this._px(j, 24), "font-size": this._px(j, 14), fill: "#1c1c1c" });
C.textContent = "Giro " + Math.round(m) + "° · Inclinação " + Math.round(n) + "°";
k.svg.style.cursor = "grabbing";
},
_dentro: function (j, k) {
var l = 0;
for (var m = 0; m < j.length; m++) {
var n = j[m], o = j[(m + 1) % j.length], p = (o[0] - n[0]) * (k[1] - n[1]) - (o[1] - n[1]) * (k[0] - n[0]);
if (p > 1e-12) { if (l < 0) return false; l = 1; } else if (p < -1e-12) { if (l > 0) return false; l = -1; }
}
return j.length > 2;
},
paredeEm: function (j, k) {
var l = this.vista(j), m = l && k ? this.plano(l) : null; if (!m || !m.ok) return null;
var n = m.dentro.trechos.some(function (q) {
var r = m.cam.x(q.a), s = m.cam.y(q.a), t = m.cam.x(q.b) - r, u = m.cam.y(q.b) - s, v = t * t + u * u, w = v > 0 ? Math.max(0, Math.min(1, ((k[0] - r) * t + (k[1] - s) * u) / v)) : 0;
var x = r + t * w - k[0], y = s + u * w - k[1]; return x * x + y * y < 0.0036;
});
if (n) return null;
var o = this, p = null;
m.paredes.forEach(function (q) { if (!p && q.vis && q.poly && o._dentro(q.poly, k)) p = q; });
return p;
},
down: function (j, k, l) {
this.fecharBalao();
if (!l || !this.vista(j)) return false;
var m = this.modoDe(j), n = this.vista(j), o = this.plano(n); if (!o || !o.ok) return false;
if (m === "girar") { this._arr = { id: j, tipo: "girar", x: k.clientX, y: k.clientY, g0: o.ajustes.giro, i0: o.ajustes.incl, p: o, g: null }; return true; }
var p = k.target && k.target.getAttribute ? k.target.getAttribute("data-diso") : null;
if (m === "corte" && p) {
var q = o.ret, r = o.caixaPar;
var s = { h: o.alturaParede, o: q.x0 - r.x0, l: r.x1 - q.x1, n: q.z0 - r.z0, s: r.z1 - q.z1 }[p];
this._arr = { id: j, tipo: "corte", lado: p, pt: l, v0: s, valor: null, p: o };
return true;
}
var t = k.target && k.target.closest ? k.target.closest(".a7-item") : null;
var u = a.BimAnot2DUI; if (!t && u && u._pertoUtil) t = u._pertoUtil(j, k, l);
if (!m && !t) { var v = this.paredeEm(j, l); if (v) this._pend = { id: j, parede: v, x: k.clientX, y: k.clientY }; }
return false;
},
move: function (j, k, l) {
var m = this._arr; if (!m || m.id !== j) return false;
var n = this._svg(j); if (!n) return false;
var o = e();
if (m.tipo === "girar") {
var p = k.clientX - m.x, q = k.clientY - m.y;
if (m.g === null && Math.abs(p) + Math.abs(q) < 4) return true;
var r = ((m.g0 - p * 0.4) % 360 + 360) % 360, s = Math.max(0, Math.min(90, m.i0 + q * 0.3));
var t = Math.round(r / 45) * 45; if (Math.abs(r - t) < 3) r = t % 360;
[0, o.INCL_ISO, 90].forEach(function (E) { if (Math.abs(s - E) < 2) s = E; });
m.g = r; m.i = s;
this.previa(j, n, m.p, r, s);
return true;
}
if (!l) return true;
var u = m.p.cam, v = { h: [0, 1, 0], o: [-1, 0, 0], l: [1, 0, 0], n: [0, 0, -1], s: [0, 0, 1] }[m.lado];
var w = { x: v[0], y: v[1], z: v[2] }, x = u.x(w), y = u.y(w), z = x * x + y * y;
if (z < 0.01) { this.status("Neste ângulo essa alça não tem como ser arrastada: gire a vista ou digite o valor em Propriedades."); return true; }
var A = m.v0 + ((l[0] - m.pt[0]) * x + (l[1] - m.pt[1]) * y) / z;
A = Math.round(A * 20) / 20;
if (m.lado === "h") A = Math.max(0.05, A);
m.valor = A;
var B = f(m.p.caixaPar), C = m.p.ret, D = m.p.alturaParede;
if (m.lado === "h") D = A; else if (m.lado === "o") B.x0 = C.x0 - A; else if (m.lado === "l") B.x1 = C.x1 + A; else if (m.lado === "n") B.z0 = C.z0 - A; else B.z1 = C.z1 + A;
this._limparCamada(n);
this.alcas(j, n, m.p, B, D);
this.status((m.lado === "h" ? "Altura da parede: " : "Lado: ") + String(A.toFixed(2)).replace(".", ",") + " m");
return true;
},
up: function (j, k, l, m) {
var n = this._arr; this._arr = null;
if (n && n.id === j) {
if (n.tipo === "girar") {
if (!m && n.g !== null) this.mudar(j, "Girar o isométrico", function (p) { p.giro = n.g; p.incl = n.i; });
this.camada(j);
} else {
if (!m && n.valor !== null && n.valor !== n.v0) this.corte(j, n.lado, n.valor);
else this.camada(j);
}
this.repintar();
return true;
}
var o = this._pend; this._pend = null;
if (o && o.id === j && !m && k && Math.abs(k.clientX - o.x) + Math.abs(k.clientY - o.y) < 4) this.balao(j, o.parede, k);
return false;
},
balao: function (j, k, l) {
var m = this._svg(j), n = this, o = a.document; if (!m || !m.el || !o) return;
this.fecharBalao(); this.ligarEsc();
var p = m.el.getBoundingClientRect(), q = o.createElement("div"), r = o.createElement("button");
q.className = "diso-balao";
q.style.cssText = "position:absolute;z-index:30;left:" + Math.max(4, l.clientX - p.left + 8) + "px;top:" + Math.max(4, l.clientY - p.top + 8) + "px;background:#fff;border:1px solid #8a94a3;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.18);padding:4px";
r.type = "button"; r.textContent = "Esconder esta parede (" + k.lado + ")";
r.style.cssText = "border:0;background:transparent;color:#1c1c1c;font-size:12px;padding:4px 8px;cursor:pointer";
r.onclick = function () { n.fecharBalao(); if (n.parede(j, k.id, false)) { n.repintar(); n.status("Parede escondida. Ela volta em Propriedades › Paredes."); } };
q.addEventListener("pointerdown", function (s) { s.stopPropagation(); });
q.addEventListener("pointerup", function (s) { s.stopPropagation(); });
q.appendChild(r);
if (a.getComputedStyle && a.getComputedStyle(m.el).position === "static") m.el.style.position = "relative";
m.el.appendChild(q); this._balao = q;
},
fecharBalao: function () { var j = this._balao; this._balao = null; if (j && j.parentNode) j.parentNode.removeChild(j); },
aplicarOp: function (j) {
if (!j) return null;
var k = j.op === "lote" ? (j.ops || []) : [j];
if (!k.some(h)) return null;
var l = this, m = c(), n = k.filter(function (s) { return !h(s); }), o = {}, p = false;
k.filter(h).forEach(function (s) { var t = s.id.split("|")[1]; (o[t] = o[t] || []).push(s); });
var q = [];
Object.keys(o).forEach(function (s) {
var t = l.vista(s); if (!t) return;
l.limpar(s);
var u = l.plano(t); if (!u || !u.ok) return;
var v = m._snap("vistas", s), w = f(t.iso); w.aj = w.aj || {};
o[s].forEach(function (z) {
var A = u.itens.filter(function (E) { return E.id === z.id; })[0]; if (!A) return;
var B = A.chaveIso, C = f(w.aj[B]) || {};
if (z.op === "mover") { C.dx = (C.dx || 0) + (+z.dx || 0); C.dy = (C.dy || 0) + (+z.dy || 0); }
else if (z.op === "apagar") C = { apagada: 1 };
else if (z.op === "anot2dAjustar" && z.campos) {
var D = z.campos;
if (D.texto != null) C.texto = String(D.texto);
else if (D.off != null && A.tipo === "cota") C.dx = (C.dx || 0) + (A.off - (+D.off));
else if (D.tmov && A.tipo === "cota" && D.tmov["0"]) { C.dx = (C.dx || 0) + (+D.tmov["0"].x || 0); C.dy = C.dy || 0; }
else p = true;
} else p = true;
w.aj[B] = C;
});
var x = f(t); x.iso = w; m.estado().vistas[s] = m.normVista(x);
var y = m._snap("vistas", s);
if (JSON.stringify(v) !== JSON.stringify(y)) q.push({ a: "vistas", k: s, antes: v, depois: y });
});
if (p) g("Nesta anotação automática dá para mover, reescrever o texto ou apagar.", "info");
var r = true;
if (q.length) {
m.gravar();
if (n.length) r = !!b().b2Op({ op: "lote", id: "dis-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), ops: n, vistaMuda: q });
else r = m._empurrarOp("Anotação do detalhe", q);
} else if (n.length) r = !!b().b2Op(n.length === 1 ? n[0] : { op: "lote", id: "dis-" + Date.now().toString(36), ops: n });
q.forEach(function (s) { l.limpar(s.k); l.redesenhar(s.k); });
return r;
}
};
a.BimAnotDerivadas = function (j, k) { try { return i.itens(k); } catch (l) { return []; } };
a.DetalheIsoUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
