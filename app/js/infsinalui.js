/*RA:5a3c16431f98eff164636c988a9d2bd4:9593e63937a7143266cd8a71abcf7ad4*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) {} } return null; }
function c() { return b("InfSinal", "./infsinal.js"); }
function d() { return b("InfSinalDados", "./infsinaldados.js"); }
function e(s) { return Array.isArray(s) ? s : []; }
function f(s) { return s == null ? "" : String(s); }
function g(s) { return typeof s === "number" && isFinite(s); }
function h(s, t) { if (s == null || s === "") return t; var u = Number(String(s).replace(",", ".")); return isFinite(u) ? u : t; }
function i(s, t) { return s != null && s !== "" && g(Number(s)) ? (Math.round(Number(s) * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ",") : "—"; }
function j(s, t) { try { if (a.UI && a.UI.toast) a.UI.toast(s, t || "ok"); } catch (u) {} }
function k() { var s = a.BIM, t = s && s.editarEstado ? s.editarEstado() : null; return t ? t.estado : null; }
function l() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (s) { return false; } }
function m(s) { return s == null || (typeof s === "number" && !isFinite(s)) ? "" : String(s).replace(".", ","); }
function n(s) { return JSON.parse(JSON.stringify(s)); }
var o = [["nenhum", "Nenhuma"], ["LFO-1", "LFO-1 (simples contínua)"], ["LFO-2", "LFO-2 (simples seccionada)"], ["LFO-3", "LFO-3 (dupla contínua)"]];
var p = {
trechos: { rot: "Marca de eixo por trecho", novo: { s0: "", s1: "", eixo: "LFO-1", t: "", e: "", l: "", d: "" }, cols: [["s0", "De (m)", 55], ["s1", "Até (m)", 55], ["eixo", "Marca", 0, o], ["t", "Traço (m)", 45], ["e", "Espaço (m)", 45], ["l", "Largura (m)", 50], ["d", "Distância LFO-3 (m)", 55]] },
intersecoes: { rot: "Interseções (FTP, LRE e PARE)", novo: { id: "", s: "", hw2: "3,5", papel: "secundaria", apr: "IS", ftp: true, lre: true, pare: true, placa: true }, cols: [["id", "Id", 50], ["s", "Estaca (m)", 55], ["hw2", "Meia pista transv. (m)", 55], ["papel", "Via", 0, [["secundaria", "Secundária"], ["principal", "Principal"], ["", "—"]]], ["apr", "Aproximações", 0, [["IS", "As duas"], ["I", "Vinda das estacas menores"], ["S", "Vinda das estacas maiores"]]], ["ftp", "FTP", 0, "chk"], ["lre", "LRE", 0, "chk"], ["pare", "PARE", 0, "chk"]] },
setas: { rot: "Setas (em frente)", novo: { s: "", off: "", sent: "1", a: "5" }, cols: [["s", "Estaca (m)", 55], ["off", "Posição na pista (m)", 60], ["sent", "Sentido", 0, [["1", "Estacas crescentes"], ["-1", "Estacas decrescentes"]]], ["a", "Comprimento (m)", 0, [["5", "5,00 m"], ["7,5", "7,50 m"]]]] },
placas: { rot: "Placas (código CONTRAN)", novo: { cod: "R-1", s: "", lado: "D", valor: "" }, cols: [["cod", "Código", 0, "PLACAS"], ["s", "Estaca (m)", 55], ["lado", "Lado", 0, [["D", "Direito"], ["E", "Esquerdo"]]], ["valor", "Velocidade (km/h, R-19)", 60]] },
lombadas: { rot: "Ondulações transversais", novo: { s: "", tipo: "A" }, cols: [["s", "Estaca (m)", 55], ["tipo", "Tipo", 0, [["A", "Tipo A"], ["B", "Tipo B"]]]] },
faixasElevadas: { rot: "Faixas elevadas de pedestres", novo: { s: "", L1: "", rampa: "", H: "" }, cols: [["s", "Estaca (m)", 55], ["L1", "Plataforma L1 (m)", 60], ["rampa", "Rampa (%)", 50], ["H", "Altura H (m)", 50]] }
};
function q() { return { nome: "", eixoId: "", s0: "", s1: "", v: "", via: "urbana", sentido: "duplo", criterioPlaca: "minima", pareAreaM2: "", bordoAtivo: false, bordoDist: "", ftpL: "", ftpD: "", ftpExt: "", lreL: "", tachaEixo: false, tachaBordo: false, tachaSit: "normal", pintL: "", pintE: "",
trechos: [], intersecoes: [], setas: [], placas: [], lombadas: [], faixasElevadas: [] }; }
var r = {
_ui: null, _painel: null, _id: null, _f: q(), _msg: [], _cache: null, _grp0: null, _T3: null,
ativo: l,
_el: function (s, t, u) {
var v = (this._painel && this._painel.ownerDocument) || a.document, w = v.createElement(s), x;
if (t) for (x in t) { if (x === "style") w.style.cssText = t[x]; else if (x === "texto") w.textContent = t[x]; else if (x.indexOf("on") === 0) w[x] = t[x]; else w.setAttribute(x, t[x]); }
e(u).forEach(function (y) { if (y == null) return; w.appendChild(typeof y === "string" ? v.createTextNode(y) : y); });
return w;
},
_ops: function () { var s = a.BIM; try { return s && s.editarOps ? s.editarOps() : []; } catch (t) { return []; } },
_enviar: function (s) { var t = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(s); return !!(t && t.instOp && t.instOp(s)); },
_baixar: function (s, t, u) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(s, t, u); return false; },
novoId: function () { return "sin" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
resolvidos: function (s) {
var t = s && s.infSinal && s.infSinal.ops; if (!t || !t.length || !c()) return [];
if (this._cache && this._cache.ref === t) return this._cache.res;
var u = []; try { u = c().resolverTodas(t).filter(function (v) { return v && v.ok; }); } catch (v) { u = []; }
this._cache = { ref: t, res: u }; return u;
},
contar: function (s) { return this.resolvidos(s).length; },
registrar: function (s, t) {
this._ui = t; var u = this, v = a.BimRibbon;
if (!s || !l() || !c()) return false;
if (v && v.acrescentar) v.acrescentar("massa-terreno", "Massa e terreno", "Iluminação e sinalização", [{ id: "inf-sinal-abrir", rotulo: "Sinalização", icone: "tabela", grande: true, dica: "Sinalização viária pelo Manual Brasileiro de Sinalização de Trânsito (CONTRAN): marca de eixo por trecho, bordas, faixa de pedestres, retenção, PARE e setas nas interseções, placas com código CONTRAN, tachas, ondulações e faixa elevada; m² de tinta por tipo, memorial e pranchas." }], "anotar");
s["inf-sinal-abrir"] = function () { u.abrirPainel(); return true; };
return true;
},
eixos: function () { var s = a.InfEixoUI, t = k(); if (!s || !s.eixosDasOps) return []; return s.eixosDasOps(this._ops()).map(function (u) { return s.dadosDe(u, t); }).filter(function (u) { return u && u.A && u.A.ok; }); },
_opDoForm: function (s) {
var t = c(), u = this._f; if (!t || !u.eixoId) return null;
return t.opSinal({ id: s || this._id || this.novoId(), nome: u.nome, eixoId: u.eixoId, s0: u.s0, s1: u.s1, v: u.v, via: u.via, sentido: u.sentido, criterioPlaca: u.criterioPlaca, pareAreaM2: u.pareAreaM2,
trechos: u.trechos, bordo: { ativo: u.bordoAtivo, dist: u.bordoDist }, ftp: { l: u.ftpL, d: u.ftpD, ext: u.ftpExt }, lre: { l: u.lreL }, intersecoes: u.intersecoes, setas: u.setas, placas: u.placas,
tachas: { eixo: u.tachaEixo, bordo: u.tachaBordo, situacao: u.tachaSit }, lombadas: u.lombadas, faixasElevadas: u.faixasElevadas, pintLombada: { l: u.pintL, e: u.pintE } });
},
_formDaOp: function (s) {
var t = q(), u = s.bordo || {}, v = s.tachas || {}, w = s.ftp || {}, x = s.lre || {}, y = s.pintLombada || {};
t.nome = s.nome || ""; t.eixoId = s.eixoId; t.s0 = m(s.s0); t.s1 = m(s.s1); t.v = m(s.v); t.via = s.via; t.sentido = s.sentido; t.criterioPlaca = s.criterioPlaca; t.pareAreaM2 = m(s.pareAreaM2);
t.bordoAtivo = !!u.ativo; t.bordoDist = m(u.dist); t.ftpL = m(w.l); t.ftpD = m(w.d); t.ftpExt = m(w.ext); t.lreL = m(x.l); t.tachaEixo = !!v.eixo; t.tachaBordo = !!v.bordo; t.tachaSit = v.situacao || "normal"; t.pintL = m(y.l); t.pintE = m(y.e);
["trechos", "intersecoes", "setas", "placas", "lombadas", "faixasElevadas"].forEach(function (z) { t[z] = e(s[z]).map(function (A) { var B = {}, C; for (C in A) B[C] = typeof A[C] === "number" ? m(A[C]) : A[C]; return B; }); });
return t;
},
lista: function () { var s = c(); return s ? s.ultimas(this._ops()) : []; },
previa: function () {
var s = c(), t = this._opDoForm(this._id || "previa"); if (!s || !t) return null;
var u = this._ops().concat([t]); try { return s.resolver(t, u); } catch (v) { return null; }
},
sugerirIntersecoes: function () {
var s = c(), t = this._f; if (!s || !t.eixoId) { this._aviso(["Escolha o eixo da via."]); return false; }
var u = s.sugerirIntersecoes(this._ops(), t.eixoId); if (!u.length) { this._aviso(["Nenhum cruzamento com outro eixo encontrado: informe as interseções à mão."]); return false; }
var v = {}; t.intersecoes.forEach(function (x) { v[String(x.id)] = 1; }); var w = 0;
u.forEach(function (x) {
if (v[x.id]) return; w++;
t.intersecoes.push({ id: x.id, s: m(x.s), hw2: m(x.hw2), papel: x.papel, apr: x.apr, ftp: !!x.ftp, lre: !!x.lre, pare: !!x.pare, placa: !!x.placa });
if (x.placa && x.pare) (x.apr === "I" ? ["I"] : (x.apr === "S" ? ["S"] : ["I", "S"])).forEach(function (y) { t.placas.push({ cod: "R-1", s: m(y === "I" ? x.s - x.hw2 - 3 : x.s + x.hw2 + 3), lado: y === "I" ? "D" : "E", valor: "" }); });
});
this._msg = [w + " interseção(ões) sugerida(s) (PARE na via secundária pelas ops de via). Confira a hierarquia, as aproximações e as placas: tudo é editável."]; this.render(); return true;
},
salvar: function () {
var s = c(), t = this._opDoForm(this._id); if (!t || s.valida(t) !== true) { this._aviso(["Faltam dados (eixo) ou há valor fora da faixa: nada foi criado."]); return false; }
this._enviar(t); this._id = t.id; this._msg = ["Sinalização " + f(t.nome || t.id) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
},
apagar: function (s) { this._enviar(c().opApagar(s)); if (String(this._id) === String(s)) this._id = null; this._refrescar(); },
editar: function (s) { var t = this.lista().filter(function (u) { return String(u.id) === String(s); })[0]; if (!t) return false; this._id = t.id; this._f = this._formDaOp(t); this.render(); return true; },
novo: function () { this._id = null; this._f = q(); this._msg = []; this.render(); },
memorial: function (s) {
var t = a.InfSinalMemorial, u = this.previa(); if (!t || !u || !u.ok) { this._aviso(["Complete o projeto (eixo e marcas) para gerar o memorial."]); return false; }
var v = t.gerar({ sinal: u }, {}); if (!v.ok) { this._aviso([v.motivo]); return false; }
if (s !== false) { try { var w = a.open("", "_blank"); if (w) { w.document.write(v.html); w.document.close(); } else this._baixar("memorial-sinalizacao.html", v.html, "text/html"); } catch (x) { this._baixar("memorial-sinalizacao.html", v.html, "text/html"); } }
this._msg = ["Memorial gerado: " + v.pendencias.length + " pendência(s) listada(s)."]; this.render(); return v;
},
pranchas: function () {
var s = a.InfSinalPranchas, t = this.previa(); if (!s || !t || !t.ok) { this._aviso(["Complete o projeto para gerar as pranchas."]); return false; }
var u = s.gerar({ sinal: t }, { codigo: "SIN-" + f(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
if (!u.ok) { this._aviso(u.avisos); return false; }
var v = a.SvgPdf; if (!v) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
this._baixar("pranchas-sinalizacao-" + f(this._id || "novo") + ".pdf", v.pdf(u.folhas.map(function (w) { return w.svg; }), { titulo: "Sinalização viária" }), "application/pdf");
this._msg = ["Pranchas geradas: " + u.folhas.length + " folha(s)."].concat(e(u.avisos)); this.render(); return u;
},
_aviso: function (s) { this._msg = e(s); j(e(s)[0] || "", "erro"); this.render(); },
_refrescar: function () { var s = this; if (this._painel) { this.render(); setTimeout(function () { if (s._painel) s.render(); }, 80); } },
anotarPlanta: function () {
var s = [], t = k();
try {
this.resolvidos(t).forEach(function (u) {
var v = [], w = [];
u.elementos.forEach(function (x) { var y = x.pts, z; for (z = 0; z < y.length; z++) { var A = y[(z + 1) % y.length]; v.push(y[z][0], y[z][1], A[0], A[1]); } });
u.placas.forEach(function (x) { v.push(x.x - 0.3, x.z, x.x + 0.3, x.z, x.x, x.z - 0.3, x.x, x.z + 0.3); w.push([x.x, x.z + 1.1, x.cod + (x.valor != null ? " " + x.valor : "")]); });
u.textos.forEach(function (x) { w.push([x.x, x.z, "PARE"]); });
s.push({ id: "inf-sinal-" + u.id, seg: v, tx: w });
});
} catch (u) { }
return s;
},
registrarQto: function (s, t) {
var u = 0; if (!s || !t) return u;
this.resolvidos(s).forEach(function (v) {
var w = "IFCBUILDINGELEMENTPROXY", x = "sinal-" + v.id, y = v.quadro.reduce(function (A, B) { return A + B.m2; }, 0), z = { tinta: Math.round(y * 1000) / 1000, placas: v.placas.length, tachas: v.tachas.reduce(function (A, B) { return A + B.qtd; }, 0), ondulacoes: v.lombadas.length, contagem: 1 };
t.tipos[w] = (t.tipos[w] || 0) + 1; t.qto[x] = z;
t.elementos.push({ id: x, uid: "edit:" + x, mid: "edit", arquivo: t.nome, tipo: w, nome: "Sinalização viária — " + f(v.nome) + " (" + x + ")", etapa: null, codOrc: null, qto: z, disciplina: "arquitetura" });
t.nEl++; u++;
});
return u;
},
_dados: function (s) { return this.eixos().filter(function (t) { return String(t.eixo.id) === String(s); })[0] || null; },
_yDe: function (s, t, u) {
try {
var v = a.InfEixo, w = s && s.A && v ? v.estacaDe(s.A, t, u) : null, x = w ? w.s : null;
if (s && s.G && s.G.ok && a.InfEixoPerfil && x != null) { var y = a.InfEixoPerfil.cota(s.G, x); if (y != null && isFinite(y)) return y; }
if (s && s.S && a.BimTerreno && a.BimTerreno.cota) { var z = a.BimTerreno.cota(s.S, t, u); if (z != null && isFinite(z)) return z; }
} catch (A) {}
return 0;
},
desenhar3d: function (s, t, u) {
var v = this.resolvidos(u); this._T3 = t; this._grp0 = s; if (!v.length || !t || !s) return;
var w = new t.Group(), x = this; w.name = "inf-sinalizacao"; w.userData.infSinalizacao = true; s.add(w);
function y(B) { B.raycast = function () {}; return B; }
var z = {};
function A(B) { return z[B] || (z[B] = new t.MeshLambertMaterial({ color: B, side: t.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); }
try {
v.forEach(function (B) {
var C = x._dados(B.op.eixoId), D = {}, E;
function F(G, H) { return x._yDe(C, G, H) + 0.03; }
B.elementos.forEach(function (G) {
var H = G.pts, I = H.length, J = [], K = [], L;
H.forEach(function (R) { J.push(R[0], F(R[0], R[1]), R[1]); });
if (I === 3) K = [0, 1, 2]; else for (L = 0; L < I / 2 - 1; L++) { var M = L, N = L + 1, O = I - 2 - L, P = I - 1 - L; K.push(M, N, O, M, O, P); }
var Q = new t.BufferGeometry(); Q.setAttribute("position", new t.Float32BufferAttribute(J, 3)); Q.setIndex(K); Q.computeVertexNormals(); w.add(y(new t.Mesh(Q, A(G.cor))));
});
B.placas.forEach(function (G) {
var H = x._yDe(C, G.x, G.z), I = 2.2, J = new t.Vector3(0, 1, 0), K = a.InfEixo, L = K.dirDe(G.az);
var M = new t.Mesh(new t.CylinderGeometry(0.03, 0.03, I + G.dim, 8), new t.MeshLambertMaterial({ color: 0x6b7280 })); M.position.set(G.x, H + (I + G.dim) / 2, G.z); w.add(y(M));
var N = G.dim / 2, O, P = H + I + G.dim / 2, Q = new t.Vector3(L[0], 0, L[1]);
function R(S, T, U, V) { var W = new t.Mesh(new t.CylinderGeometry(S, S, 0.02, T), new t.MeshLambertMaterial({ color: U })); W.position.set(G.x - L[0] * (0.05 + V), P, G.z - L[1] * (0.05 + V)); W.quaternion.setFromUnitVectors(J, Q); return y(W); }
if (G.forma === "octogonal") { w.add(R(N / 0.924, 8, 0xc8102e, 0)); w.add(R(N * 0.82, 8, 0xffffff, 0.011)); }
else if (G.forma === "triangular") { w.add(R(N * 1.25, 3, 0xc8102e, 0)); w.add(R(N * 0.85, 3, 0xffffff, 0.011)); }
else if (G.forma === "circular") { if (G.cor === "#ffffff") { w.add(R(N, 32, 0xc8102e, 0)); w.add(R(N * 0.78, 32, 0xffffff, 0.011)); } else { w.add(R(N, 32, 0x0057b8, 0)); w.add(R(N * 0.7, 32, 0xffffff, 0.011)); } }
else { w.add(R(N * 0.707 * 1.0, 4, 0xffd100, 0)); }
});
});
} catch (B) { }
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
abrirPainel: function (s) {
var t = a.document; if (!t) return false; if (s != null) this.editar(s);
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { this.render(); return true; }
if (!this._painel) { var u = this._el("div", { id: "inf-sinal-painel", style: "position:fixed;right:14px;top:96px;width:760px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" }); t.body.appendChild(u); this._painel = u; }
this.render(); return true;
},
_campo: function (s, t, u, v, w) {
var x = this, y = this._el.bind(this), z = this._f, A;
if (w) A = y("select", { "data-sinal-campo": t, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, w.map(function (B) { var C = y("option", { value: B[0], texto: B[1] }); if (String(z[t]) === String(B[0])) C.setAttribute("selected", "selected"); return C; }));
else A = y("input", { type: "text", "data-sinal-campo": t, value: z[t], style: "width:" + (u || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
A.onchange = function () { z[t] = A.value; x.render(); };
return y("label", { title: v || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [y("span", { texto: s }), A]);
},
_check: function (s, t, u) {
var v = this, w = this._el.bind(this), x = this._f, y = w("input", { type: "checkbox", "data-sinal-campo": t }); if (x[t]) y.setAttribute("checked", "checked");
y.onchange = function () { x[t] = y.checked; v.render(); };
return w("label", { title: u || "", style: "display:inline-flex;align-items:center;gap:4px;margin:3px 10px 3px 0;color:#374151" }, [y, w("span", { texto: s })]);
},
_lista: function (s) {
var t = this, u = this._el.bind(this), v = p[s], w = this._f, x = d(), y = u("div", { "data-sinal-lista": s, style: "margin:4px 0 8px" });
y.appendChild(u("div", { style: "display:flex;align-items:center;gap:8px;margin-bottom:2px" }, [u("b", { texto: v.rot }), u("button", { type: "button", "data-sinal-add": s, style: "padding:0 8px;cursor:pointer", texto: "+ adicionar", onclick: function () { w[s].push(n(v.novo)); t.render(); } })]));
w[s].forEach(function (z, A) {
var B = u("div", { style: "display:flex;gap:6px;align-items:flex-end;flex-wrap:wrap;padding:2px 0;border-bottom:1px solid #eef0f3" });
v.cols.forEach(function (C) {
var D;
if (C[3] === "chk") { D = u("input", { type: "checkbox" }); if (z[C[0]]) D.setAttribute("checked", "checked"); D.onchange = function () { z[C[0]] = D.checked; t.render(); }; }
else if (C[3]) { var E = C[3] === "PLACAS" ? Object.keys(x.PLACAS).map(function (F) { return [F, F + " — " + x.PLACAS[F].nome]; }) : C[3]; D = u("select", { style: "padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, E.map(function (F) { var G = u("option", { value: F[0], texto: F[1] }); if (String(z[C[0]]) === String(F[0])) G.setAttribute("selected", "selected"); return G; })); D.onchange = function () { z[C[0]] = D.value; t.render(); }; }
else { D = u("input", { type: "text", value: f(z[C[0]]), style: "width:" + C[2] + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" }); D.onchange = function () { z[C[0]] = D.value; t.render(); }; }
B.appendChild(u("label", { style: "display:inline-flex;flex-direction:column;color:#374151" }, [u("span", { style: "font-size:10px", texto: C[1] }), D]));
});
B.appendChild(u("button", { type: "button", "data-sinal-del": s + ":" + A, style: "padding:0 6px;cursor:pointer;color:#7f1d1d", texto: "x", onclick: function () { w[s].splice(A, 1); t.render(); } }));
y.appendChild(B);
});
return y;
},
render: function () {
var s = this, t = this._painel, u = c(); if (!t || !u) return;
var v = t.scrollTop, w = this._f, x = this._el.bind(this); t.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(t, { tipo: "inf-sinal", titulo: "Sinalização viária", rolar: true, aoFechar: function () { s.fechar(); }, aoRedimensionar: function () { if (s._painel) s.render(); } }); } catch (M) {}
var y = x("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); y.appendChild(x("b", { texto: "Sinalização viária" }));
var z = this.lista(), A = x("select", { "data-sinal-sel": "1", style: "max-width:240px", onchange: function () { if (A.value === "") s.novo(); else s.editar(A.value); } }, [x("option", { value: "", texto: "— novo projeto —" })].concat(z.map(function (M) { var N = x("option", { value: M.id, texto: f(M.nome) || M.id }); if (String(M.id) === String(s._id)) N.setAttribute("selected", "selected"); return N; })));
y.appendChild(A); t.appendChild(y);
var B = x("div", { style: "padding:10px 12px" }); t.appendChild(B);
B.appendChild(x("div", { style: "color:#6b7280;margin-bottom:6px", texto: "As medidas são as do Manual Brasileiro de Sinalização de Trânsito (CONTRAN), com a página no resultado. A velocidade, a marca de eixo de cada trecho e os dados do estêncil do PARE são DADOS DO PROJETISTA: o que falta vira \"pendente\", nunca um valor assumido." }));
var C = this.eixos(); if (!w.eixoId && C.length) w.eixoId = String(C[0].eixo.id);
B.appendChild(x("h4", { style: "margin:8px 0 2px", texto: "1. Via" }));
var D = x("div", null);
D.appendChild(x("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [x("span", { texto: "Eixo da via" }), x("select", { "data-sinal-eixo": "1", onchange: function () { w.eixoId = this.value; s.render(); } }, C.map(function (M) { var N = x("option", { value: M.eixo.id, texto: f(M.eixo.nome) || M.eixo.id }); if (String(M.eixo.id) === String(w.eixoId)) N.setAttribute("selected", "selected"); return N; }))]));
D.appendChild(this._campo("Nome", "nome", 120)); D.appendChild(this._campo("Velocidade regulamentada (km/h)", "v", 60, "Define largura das linhas, cadência e espaçamento das tachas"));
D.appendChild(this._campo("Tipo de via", "via", 0, "", [["urbana", "Urbana"], ["estrada", "Estrada"], ["rodovia", "Rodovia"]])); D.appendChild(this._campo("Sentido", "sentido", 0, "", [["duplo", "Duplo"], ["unico", "Único"]]));
D.appendChild(this._campo("Dimensão das placas", "criterioPlaca", 0, "O manual dá a mínima e a recomendada", [["minima", "Mínima"], ["recomendada", "Recomendada"]]));
D.appendChild(this._campo("Estaca inicial (m)", "s0", 55, "Vazio = início do eixo")); D.appendChild(this._campo("Estaca final (m)", "s1", 55)); D.appendChild(this._campo("Área do estêncil PARE (m²)", "pareAreaM2", 60, "O manual não dá a área: informe a do fornecedor"));
B.appendChild(D);
if (!C.length) B.appendChild(x("div", { style: "color:#b00020", texto: "Nenhum eixo de via no projeto. Crie o eixo (aba Terreno › Eixos e greides)." }));
B.appendChild(x("h4", { style: "margin:10px 0 2px", texto: "2. Marcas horizontais" })); B.appendChild(this._lista("trechos"));
var E = x("div", null); E.appendChild(this._check("Linhas de bordo (LBO)", "bordoAtivo")); E.appendChild(this._campo("Distância do limite da pista (m)", "bordoDist", 60, "0,10 a 0,20 m")); E.appendChild(this._campo("FTP: largura l (m)", "ftpL", 50, "0,30 a 0,40 m")); E.appendChild(this._campo("FTP: espaço d (m)", "ftpD", 50, "0,30 a 0,80 m")); E.appendChild(this._campo("FTP: extensão (m)", "ftpExt", 50, "mín. 3,00; recomendada 4,00")); E.appendChild(this._campo("LRE: largura (m)", "lreL", 50, "0,30 a 0,60 m")); B.appendChild(E);
B.appendChild(x("div", null, [x("button", { type: "button", "data-sinal-sugerir": "1", style: "padding:3px 9px;cursor:pointer", texto: "Sugerir interseções (cruzamento de eixos)", onclick: function () { s.sugerirIntersecoes(); } })]));
B.appendChild(this._lista("intersecoes")); B.appendChild(this._lista("setas"));
B.appendChild(x("h4", { style: "margin:10px 0 2px", texto: "3. Placas, tachas e dispositivos" })); B.appendChild(this._lista("placas"));
var F = x("div", null); F.appendChild(this._check("Tachas no eixo", "tachaEixo")); F.appendChild(this._check("Tachas nas bordas", "tachaBordo")); F.appendChild(this._campo("Situação", "tachaSit", 0, "Tabela 4.6 do Vol. VI", [["normal", "Normal"], ["especial", "Especial"]])); B.appendChild(F);
B.appendChild(this._lista("lombadas")); B.appendChild(this._lista("faixasElevadas"));
var G = x("div", null); G.appendChild(this._campo("Pintura da ondulação: faixa (m)", "pintL", 55, "Vol. VI, p. 66")); G.appendChild(this._campo("Pintura da ondulação: espaço (m)", "pintE", 55)); B.appendChild(G);
B.appendChild(x("h4", { style: "margin:10px 0 2px", texto: "4. Resultado" }));
var H = this.previa(), I = x("div", { "data-sinal-resultado": "1", style: "padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" }); B.appendChild(I);
if (!H || !H.ok) { I.appendChild(x("div", { texto: "Escolha o eixo e as marcas para ver a pintura." })); e(H && H.pendencias).slice(0, 3).forEach(function (M) { I.appendChild(x("div", { style: "color:#b00020", texto: M })); }); }
else {
var J = x("table", { "data-sinal-quadro": "1", style: "border-collapse:collapse;width:100%" }); J.appendChild(x("tr", null, ["Marca", "Cor", "Qtd", "Un.", "Tinta (m²)"].map(function (M) { return x("th", { style: "text-align:left;border-bottom:1px solid #d1d5db;padding:2px 4px", texto: M }); })));
var K = 0; H.quadro.forEach(function (M) { K += M.m2; J.appendChild(x("tr", null, [M.tipo, M.cor, i(M.qtd, 2), M.un, i(M.m2, 3)].map(function (N) { return x("td", { style: "padding:2px 4px;border-bottom:1px solid #eef0f3", texto: N }); }))); });
J.appendChild(x("tr", null, ["Total de tinta", "", "", "", i(K, 3)].map(function (M) { return x("td", { style: "padding:2px 4px;font-weight:bold", texto: M }); }))); I.appendChild(J);
if (H.quadroPlacas.length) I.appendChild(x("div", { style: "margin-top:4px", texto: "Placas: " + H.quadroPlacas.map(function (M) { return M.cod + (M.valor != null ? " " + M.valor : "") + " (" + i(M.dim, 2) + " m) × " + M.qtd; }).join(" · ") }));
if (H.tachas.length) I.appendChild(x("div", { texto: "Tachas: " + H.tachas.map(function (M) { return M.qtd + " (" + M.onde + ")"; }).join(" · ") }));
e(H.pendencias).forEach(function (M) { I.appendChild(x("div", { style: "color:#b00020", texto: "pendente: " + M.replace(/^pendente:\s*/, "") })); });
e(H.avisos).forEach(function (M) { I.appendChild(x("div", { style: "color:#92400e", texto: "• " + M })); });
}
var L = x("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
[[this._id ? "Atualizar projeto" : "Criar projeto", function () { s.salvar(); }, "data-sinal-salvar"], ["Memorial", function () { s.memorial(); }, "data-sinal-memorial"], ["Pranchas (PDF)", function () { s.pranchas(); }, "data-sinal-pranchas"]].forEach(function (M) { L.appendChild(x("button", { type: "button", style: "padding:4px 10px;cursor:pointer", texto: M[0], onclick: M[1] })); L.lastChild.setAttribute(M[2], "1"); });
if (this._id) L.appendChild(x("button", { type: "button", "data-sinal-apagar": "1", style: "padding:4px 10px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar", onclick: function () { if (!a.confirm || a.confirm("Apagar o projeto de sinalização?")) s.apagar(s._id); } }));
L.appendChild(x("button", { type: "button", "data-fechar": "1", style: "padding:4px 10px;cursor:pointer", texto: "Fechar", onclick: function () { s.fechar(); } })); B.appendChild(L);
this._msg.forEach(function (M) { B.appendChild(x("div", { style: "color:#374151;margin-top:4px", texto: M })); });
t.scrollTop = v;
}
};
a.InfSinalUI = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
