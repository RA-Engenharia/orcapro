/*RA:a4c5515659020675cbc77a19364f1941:b6f6f80ae8813df1ce5e22a5edbef376*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) {} } return null; }
function c() { return b("InfBueiro", "./infbueiro.js"); }
function d() { return b("InfBueiroHid", "./infbueirohid.js"); }
function e() { return b("InfBueiroBacia", "./infbueirobacia.js"); }
function f() { return b("InfBueiroDados", "./infbueirodados.js"); }
function g(s) { return Array.isArray(s) ? s : []; }
function h(s) { return s == null ? "" : String(s); }
function i(s) { return typeof s === "number" && isFinite(s); }
function j(s, t) { if (s == null || s === "") return t; var u = Number(String(s).replace(",", ".")); return isFinite(u) ? u : t; }
function k(s, t) { return s != null && s !== "" && i(Number(s)) ? (Math.round(Number(s) * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ",") : "—"; }
function l(s, t) { try { if (a.UI && a.UI.toast) a.UI.toast(s, t || "ok"); } catch (u) {} }
function m() { var s = a.BIM, t = s && s.editarEstado ? s.editarEstado() : null; return t ? t.estado : null; }
function n() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (s) { return false; } }
function o(s) {
var t = String(s || "").split(/[;\n]+/).map(function (z) { return z.trim(); }).filter(Boolean), u = [];
for (var v = 0; v < t.length; v++) { var w = t[v].split(/[:\s]+/); if (w.length < 2) return null; var x = j(w[0], NaN), y = j(w[1], NaN); if (!i(x) || !i(y)) return null; u.push(x, y); }
return u.length >= 4 ? u : null;
}
function p(s) { var t = []; for (var u = 0; u + 1 < g(s).length; u += 2) t.push(String(s[u]).replace(".", ",") + ":" + String(s[u + 1]).replace(".", ",")); return t.join("; "); }
function q() {
return { nome: "", forma: "tubular", tipo: "BSTC", dn: "1", B: "", H: "", L: "", angGraus: "", cotaMont: "", cotaJus: "", cotaGreide: "", recobrimentoMin: "", HWadm: "", TW: "", nM: "", keId: "",
Tr: "", K: "", a: "", b: "", c: "", fonte: "", C: "", CN: "", tcMetodo: "padrao", Kdnos: "", pr: "", metodo: "auto", limiteRacionalKm2: "", QManual: "", distribuicao: "nao", tcMinimo: "", tcManual: "", duracaoMin: "", duMin: "", pmMmH: "", metodoHut: "B", tabela: "", folgaGreide: "", carga: "", caixaB: "", caixaC: "", caixaH: "", raio: "10" };
}
var r = {
_ui: null, _painel: null, _id: null, _eixoId: null, _estaca: "", _f: q(), _bacia: null, _x: null, _z: null, _msg: [], _alt: null, _T3: null, _grp0: null,
ativo: n,
_el: function (s, t, u) {
var v = (this._painel && this._painel.ownerDocument) || a.document, w = v.createElement(s), x;
if (t) for (x in t) { if (x === "style") w.style.cssText = t[x]; else if (x === "texto") w.textContent = t[x]; else if (x.indexOf("on") === 0) w[x] = t[x]; else w.setAttribute(x, t[x]); }
g(u).forEach(function (y) { if (y == null) return; w.appendChild(typeof y === "string" ? v.createTextNode(y) : y); });
return w;
},
_ops: function () { var s = a.BIM; try { return s && s.editarOps ? s.editarOps() : []; } catch (t) { return []; } },
_enviar: function (s) { var t = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(s); return !!(t && t.instOp && t.instOp(s)); },
_baixar: function (s, t, u) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(s, t, u); return false; },
novoId: function () { return "bue" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
contar: function (s) { return g(s && s.bueiros).filter(function (t) { return t && t.ok; }).length; },
botoes: function () { return [{ id: "inf-bueiro-abrir", rotulo: "Bueiro", icone: "tabela", grande: true, dica: "Bueiro sob a via: delimita a bacia no cruzamento do eixo com o talvegue, calcula a vazão (racional ou hidrograma unitário), dimensiona o bueiro tubular ou celular do álbum do DNIT (entrada e saída), modela as bocas, a vala e a caixa coletora, e gera quantitativos, memorial e pranchas." }]; },
registrar: function (s, t) {
this._ui = t; var u = this, v = a.BimRibbon;
if (!s || !n() || !c()) return false;
if (v && v.acrescentar) v.acrescentar("massa-terreno", "Massa e terreno", "Bueiros", [{ id: "inf-bueiro-abrir", rotulo: "Bueiro", icone: "tabela", grande: true, dica: "Bueiro sob a via: delimita a bacia no cruzamento do eixo com o talvegue, calcula a vazão (racional ou hidrograma unitário), dimensiona o bueiro tubular ou celular do álbum do DNIT (entrada e saída), modela as bocas, a vala e a caixa coletora, e gera quantitativos, memorial e pranchas." }], "anotar");
s["inf-bueiro-abrir"] = function () { u.abrirPainel(); return true; };
return true;
},
eixos: function () { var s = a.InfEixoUI, t = m(); if (!s || !s.eixosDasOps) return []; return s.eixosDasOps(this._ops()).map(function (u) { return s.dadosDe(u, t); }).filter(function (u) { return u && u.A && u.A.ok; }); },
_eixoAtual: function () { var s = this.eixos(), t = this._eixoId; return s.filter(function (u) { return String(u.eixo.id) === String(t); })[0] || s[0] || null; },
cruzamentosTalvegue: function (s) {
var t = a.InfSuperficie, u = a.InfEixo, v = [], w = this._superficie(); if (!s || !w || !w.S || !t || !u) return v;
var x = t.talvegues(w.S), y = s.A, z = y.def.estacaInicial, A = y.sFim, B = 2, C = null, D;
var E = []; g(x.linhas).forEach(function (R) { for (var S = 0; S + 1 < R.pts.length; S++) E.push([R.pts[S], R.pts[S + 1]]); });
for (D = z; D <= A + 1e-9; D += B) {
var F = u.coordenada(y, Math.min(D, A), 0); if (!F) continue;
if (C) {
for (var G = 0; G < E.length; G++) {
var H = E[G][0], I = E[G][1], J = F.x - C.x, K = F.z - C.z, L = I[0] - H[0], M = I[1] - H[1], N = J * M - K * L;
if (Math.abs(N) < 1e-12) continue;
var O = ((H[0] - C.x) * M - (H[1] - C.z) * L) / N, P = ((H[0] - C.x) * K - (H[1] - C.z) * J) / N;
if (O >= 0 && O <= 1 && P >= 0 && P <= 1) { var Q = C.s + (F.s - C.s) * O; if (!v.length || Math.abs(v[v.length - 1] - Q) > 4) v.push(Q); break; }
}
}
C = F;
}
return v;
},
_opDoForm: function (s) {
var t = c(), u = this._f, v = j(u.angGraus, NaN); if (!t) return null;
var w = { id: s || this._id || this.novoId(), nome: u.nome || "Bueiro", x: this._x, z: this._z, ang: i(v) ? v * Math.PI / 180 : NaN, L: j(u.L, NaN), cotaMont: j(u.cotaMont, NaN), cotaJus: j(u.cotaJus, NaN), forma: u.forma, tipo: u.tipo,
dn: j(u.dn, NaN), B: j(u.B, NaN), H: j(u.H, NaN), keId: u.keId, nM: j(u.nM, null), TW: j(u.TW, null), HWadm: j(u.HWadm, null), cotaGreide: j(u.cotaGreide, null), recobrimentoMin: j(u.recobrimentoMin, null), carga: j(u.carga, null), eixoId: this._eixoId };
if (i(j(u.caixaB, NaN)) && i(j(u.caixaC, NaN)) && i(j(u.caixaH, NaN))) w.caixa = { B: j(u.caixaB, 0), C: j(u.caixaC, 0), H: j(u.caixaH, 0) };
if (this._bacia && this._bacia.ok) w.bacia = { areaKm2: this._bacia.areaKm2, L_km: this._bacia.talvegue.L_km, H_m: this._bacia.talvegue.H_m, exutorio: this._bacia.exutorio, contorno: g(this._bacia.contorno).length <= 4000 ? this._bacia.contorno : [] };
var x = { K: j(u.K, NaN), a: j(u.a, NaN), b: j(u.b, NaN), c: j(u.c, NaN), fonte: u.fonte }, y = j(u.Tr, NaN);
if (i(x.K) || i(y)) w.chuva = { idf: x, Tr: y };
w.hid = { metodo: u.metodo, tcMetodo: u.tcMetodo, K: j(u.Kdnos, NaN), pr: j(u.pr, NaN), C: j(u.C, NaN), CN: j(u.CN, NaN), QManual: j(u.QManual, NaN), limiteRacionalKm2: j(u.limiteRacionalKm2, NaN),
distribuicao: u.distribuicao === "sim", tcMinimo: j(u.tcMinimo, NaN), tcManual: j(u.tcManual, NaN), duracaoMin: j(u.duracaoMin, NaN), duMin: j(u.duMin, NaN), pmMmH: j(u.pmMmH, NaN), metodoHut: u.metodoHut };
var z = o(u.tabela); if (z) { w.chuva = w.chuva || { idf: { K: NaN, a: NaN, b: NaN, c: NaN, fonte: "" }, Tr: y }; w.chuva.tabela = z; }
if (i(j(u.folgaGreide, NaN))) w.folgaGreide = j(u.folgaGreide, 0);
return t.opBueiro(w);
},
_formDaOp: function (s) {
var t = q(), u = s.hid || {}, v = s.chuva || {}, w = v.idf || {};
function x(y) { return y == null || (typeof y === "number" && !isFinite(y)) ? "" : String(y).replace(".", ","); }
t.nome = s.nome || ""; t.forma = s.forma; t.tipo = s.tipo; t.dn = x(s.dn); t.B = x(s.B); t.H = x(s.H); t.L = x(s.L); t.angGraus = x(Math.round(s.ang * 180 / Math.PI * 100) / 100); t.cotaMont = x(s.cotaMont); t.cotaJus = x(s.cotaJus);
t.cotaGreide = x(s.cotaGreide); t.recobrimentoMin = x(s.recobrimentoMin); t.HWadm = x(s.HWadm); t.TW = x(s.TW); t.nM = x(s.nM); t.keId = s.keId || ""; t.carga = x(s.carga);
t.Tr = x(v.Tr); t.K = x(w.K); t.a = x(w.a); t.b = x(w.b); t.c = x(w.c); t.fonte = w.fonte || ""; t.C = x(u.C); t.CN = x(u.CN); t.tcMetodo = u.tcMetodo || "padrao"; t.distribuicao = u.distribuicao === true ? "sim" : "nao"; t.tcMinimo = x(u.tcMinimo); t.tcManual = x(u.tcManual); t.duracaoMin = x(u.duracaoMin); t.duMin = x(u.duMin); t.pmMmH = x(u.pmMmH); t.metodoHut = u.metodoHut || "B"; t.tabela = v.tabela ? p(v.tabela) : ""; t.folgaGreide = x(s.folgaGreide); t.Kdnos = x(u.K); t.pr = x(u.pr); t.metodo = u.metodo || "auto";
t.limiteRacionalKm2 = x(u.limiteRacionalKm2); t.QManual = x(u.QManual); if (s.caixa) { t.caixaB = x(s.caixa.B); t.caixaC = x(s.caixa.C); t.caixaH = x(s.caixa.H); }
return t;
},
lista: function () {
var s = c(); if (!s) return []; var t = m(), u = {}; g(t && t.bueiros).forEach(function (v) { u[String(v.id)] = v; });
return s.ultimas(this._ops()).map(function (v) { return { op: v, el: u[String(v.id)] || null }; });
},
_superficie: function () { var s = c(), t = s && s.superficieExistente ? s.superficieExistente(m()) : null; if (t) return t; var u = this._eixoAtual(); return u && u.S ? { S: u.S, papel: "do eixo", fallback: true } : null; },
_terrenoFn: function () { var s = this._superficie(), t = a.BimTerreno; if (s && s.S && t && t.cota) return function (u, v) { var w = t.cota(s.S, u, v); return w == null || !isFinite(w) ? null : w; }; return null; },
previa: function () {
var s = c(), t = this._opDoForm(this._id || "previa"); if (!s || !t) return null;
var u = this._terrenoFn(); return s.resolver(t, { cota: u });
},
delimitarBacia: function () {
var s = this._eixoAtual(), t = a.InfEixo, u = e(); if (!s || !t || !u) { this._aviso(["Sem eixo da via com terreno: crie o eixo (aba Terreno › Eixos e greides) antes."]); return false; }
var v = this._superficie(); if (!v || !v.S) { this._aviso(["Não há superfície de terreno existente: a bacia precisa do terreno."]); return false; }
var w = j(this._estaca, NaN); if (!i(w)) { this._aviso(["Informe a estaca do cruzamento (ou escolha na lista / clique no perfil)."]); return false; }
var x = t.coordenada(s.A, w, 0); if (!x) { this._aviso(["Estaca fora do eixo."]); return false; }
var y = u.delimitar(v.S, x.x, x.z, { raio: j(this._f.raio, 10) });
if (y.ok && v.fallback) y.avisos = g(y.avisos).concat(["Não há topossólido com papel EXISTENTE: a bacia foi traçada sobre a superfície \"" + h(v.papel) + "\" — confira se é o terreno natural."]);
if (!y.ok) { this._aviso([y.motivo]); this._bacia = null; this.render(); return false; }
this._bacia = y; this._x = x.x; this._z = x.z;
var z = y.talvegue.pts, A = this._f;
if (!A.angGraus && z.length >= 2) { var B = z[z.length - 2], C = z[z.length - 1]; A.angGraus = String(Math.round(Math.atan2(C[1] - B[1], C[0] - B[0]) * 180 / Math.PI * 10) / 10).replace(".", ","); }
var D = j(A.L, NaN), E = j(A.angGraus, NaN) * Math.PI / 180, F = this._terrenoFn();
if (i(D) && i(E) && F) {
var G = F(x.x - Math.cos(E) * D / 2, x.z - Math.sin(E) * D / 2), H = F(x.x + Math.cos(E) * D / 2, x.z + Math.sin(E) * D / 2);
if (!A.cotaMont && G != null) A.cotaMont = String(Math.round(G * 1000) / 1000).replace(".", ","); if (!A.cotaJus && H != null) A.cotaJus = String(Math.round(H * 1000) / 1000).replace(".", ",");
}
if (!A.cotaGreide && s.G && s.G.ok && a.InfEixoPerfil) { var I = a.InfEixoPerfil.cota(s.G, w); if (I != null) A.cotaGreide = String(Math.round(I * 1000) / 1000).replace(".", ","); }
this._msg = ["Bacia delimitada: " + k(y.areaHa, 2) + " ha (" + k(y.areaKm2, 4) + " km²), talvegue " + k(y.talvegue.L_m, 0) + " m, desnível " + k(y.talvegue.H_m, 1) + " m." ].concat(g(y.avisos));
this.render(); return true;
},
usarIdfDaDrenagem: function () {
var s = g(this._ops()).filter(function (w) { return w && w.op === "infDren" && w.modelo; }), t = s[s.length - 1]; if (!t) { this._aviso(["Não há projeto de drenagem com IDF: informe K, a, b, c e a fonte à mão."]); return false; }
var u = t.modelo.idf || {}, v = this._f; ["K", "a", "b", "c"].forEach(function (w) { v[w] = u[w] == null ? "" : String(u[w]).replace(".", ","); }); v.fonte = u.fonte || ""; v.Tr = t.modelo.Tr == null ? "" : String(t.modelo.Tr).replace(".", ",");
this._msg = ["IDF e Tr copiados do projeto de drenagem (" + h(t.nome || t.id) + "). Confira a fonte e o Tr para bueiro (IPR-715: 10 a 20 anos)."]; this.render(); return true;
},
salvar: function () {
var s = c(), t = this._opDoForm(this._id); if (!t || s.valida(t) !== true) { this._aviso(["Faltam dados do bueiro (cruzamento, direção, comprimento, cotas, tipo e seção) ou há valor fora da faixa: nada foi criado."]); return false; }
this._enviar(t); this._id = t.id; this._msg = ["Bueiro " + h(t.nome) + " gravado (Ctrl+Z desfaz)."]; this._refrescar(); return true;
},
apagar: function (s) { var t = c(); this._enviar(t.opApagar(s)); if (String(this._id) === String(s)) this._id = null; this._refrescar(); },
editar: function (s) {
var t = this.lista().filter(function (x) { return String(x.op.id) === String(s); })[0]; if (!t) return false;
this._id = t.op.id; this._f = this._formDaOp(t.op); this._x = t.op.x; this._z = t.op.z; this._eixoId = t.op.eixoId || this._eixoId; var u = t.op.bacia && t.op.bacia.contorno || [], v = []; for (var w = 0; w + 1 < u.length; w += 2) v.push([u[w], u[w + 1]]);
this._bacia = t.op.bacia ? { ok: true, areaKm2: t.op.bacia.areaKm2, areaHa: t.op.bacia.areaKm2 * 100, exutorio: t.op.bacia.exutorio, contorno: v, avisos: [], talvegue: { L_km: t.op.bacia.L_km, L_m: t.op.bacia.L_km * 1000, H_m: t.op.bacia.H_m, pts: [] } } : null;
this._alt = null; this.render(); return true;
},
novo: function () { this._id = null; this._f = q(); this._bacia = null; this._x = null; this._z = null; this._alt = null; this._msg = []; this.render(); },
alternativas: function () {
var s = d(), t = this.previa(); if (!t || !t.avaliacao) return null;
var u = this._f, v = t.hidrologia; if (!v || !v.ok) { this._aviso(["Sem vazão de projeto (bacia, chuva, C ou CN, ou vazão informada): as alternativas não podem ser avaliadas."].concat(g(t.pendencias).slice(0, 3))); return null; }
var w = { forma: u.forma, Q: v.Q, L: j(u.L, NaN), cotaMont: j(u.cotaMont, NaN), cotaJus: j(u.cotaJus, NaN), nM: j(u.nM, 0.015), keId: u.keId, TW: u.TW === "" ? null : j(u.TW, 0), HWadm: j(u.HWadm, NaN), cotaGreide: j(u.cotaGreide, NaN), folgaGreide: j(u.folgaGreide, NaN) };
this._alt = s.alternativas(w); this.render(); return this._alt;
},
memorial: function (s) {
var t = a.InfBueiroMemorial, u = this.previa(); if (!t || !u || !u.ok) { this._aviso(["Complete o bueiro (cruzamento, direção, comprimento, cotas, tipo) para gerar o memorial."]); return false; }
var v = t.gerar({ bueiro: u }, {}); if (!v.ok) { this._aviso([v.motivo]); return false; }
if (s !== false) { try { var w = a.open("", "_blank"); if (w) { w.document.write(v.html); w.document.close(); } else this._baixar("memorial-bueiro.html", v.html, "text/html"); } catch (x) { this._baixar("memorial-bueiro.html", v.html, "text/html"); } }
this._msg = ["Memorial gerado: " + v.pendencias.length + " pendência(s) listada(s)."]; this.render(); return v;
},
pranchas: function () {
var s = a.InfBueiroPranchas, t = this.previa(); if (!s || !t || !t.ok) { this._aviso(["Complete o bueiro para gerar as pranchas."]); return false; }
var u = s.gerar({ bueiro: t, terreno: this._terrenoFn() }, { codigo: "BUE-" + h(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
if (!u.ok) { this._aviso(u.avisos); return false; }
var v = a.SvgPdf; if (!v) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
this._baixar("pranchas-bueiro-" + h(this._id || "novo") + ".pdf", v.pdf(u.folhas.map(function (w) { return w.svg; }), { titulo: "Bueiro" }), "application/pdf");
this._msg = ["Pranchas geradas: " + u.folhas.length + " folha(s)."].concat(g(u.avisos)); this.render(); return u;
},
_aviso: function (s) { this._msg = g(s); l(g(s)[0] || "", "erro"); this.render(); },
_refrescar: function () { var s = this; if (this._painel) { this.render(); setTimeout(function () { if (s._painel) s.render(); }, 80); } },
anotarPlanta: function () {
var s = [], t = m();
try {
g(t && t.bueiros).forEach(function (u) {
if (!u || !u.ok || !u._g) return; var v = u._g, w = [], x;
v.linhas.forEach(function (y) { [v.De / 2, -v.De / 2].forEach(function (z) { w.push(y.ini[0] + v.vx * z, y.ini[1] + v.vz * z, y.fim[0] + v.vx * z, y.fim[1] + v.vz * z); }); });
v.bocas.forEach(function (y) {
for (var z = 0; z < 4; z++) { var A = y.testa[z], B = y.testa[(z + 1) % 4]; w.push(A[0], A[1], B[0], B[1]); }
y.alas.forEach(function (C) { w.push(C.ini[0], C.ini[1], C.fim[0], C.fim[1]); });
});
x = v.M; s.push({ id: "inf-bueiro-" + u.id, seg: w, tx: [[(v.M[0] + v.J[0]) / 2, (v.M[1] + v.J[1]) / 2 - 1.2, h(u.nome) + " — " + h(u.op.tipo) + " " + (u.op.dn ? "Ø" + Math.round(u.op.dn * 100) + " cm" : u.op.B + "x" + u.op.H + " m")]] });
});
} catch (u) { }
return s;
},
anotarPerfil: function (s, t, u, v) {
var w = a.InfEixo; if (!w || !v || !v.A) return 0; var x = 0;
try {
g(m() && m().bueiros).forEach(function (y) {
if (!y || !y.ok || !y._g) return; var z = w.estacaDe(v.A, y.op.x, y.op.z); if (!z || z.dist > 1.5) return;
var A = y._g, B = (y.op.cotaMont + y.op.cotaJus) / 2, C = B + A.Hint / 2, D = Math.abs(t(z.s + A.De / 2) - t(z.s)), E = Math.abs(u(C + A.De / 2) - u(C));
var F = y.op.forma === "celular" ? s("rect", { x: t(z.s) - D, y: u(B + A.Hex), width: D * 2, height: Math.abs(u(B) - u(B + A.Hex)), fill: "none", stroke: "#6b21a8", "stroke-width": 1.6 }) : s("ellipse", { cx: t(z.s), cy: u(C), rx: Math.max(D, 2), ry: Math.max(E, 2), fill: "none", stroke: "#6b21a8", "stroke-width": 1.6 });
F.setAttribute("data-bueiro", y.id);
var G = s("text", { x: t(z.s), y: u(C) + Math.max(E, 2) + 11, "text-anchor": "middle", "font-size": 10, fill: "#6b21a8" }); G.textContent = h(y.nome) + " (" + h(y.op.tipo) + ")"; x++;
});
} catch (y) { }
return x;
},
registrarQto: function (s, t) {
var u = 0; if (!s || !t) return u;
g(s.bueiros).forEach(function (v) {
if (!v || !v.ok) return; var w = v.quantitativos || {}, x = "IFCBUILDINGELEMENTPROXY";
var y = { comprimento: v.op.L, tubo: w.tubo_m || 0, concretoBocas: w.concretoBocas || 0, formaBocas: w.formaBocas || 0, berco: w.berco || 0, escavacao: w.escavacao || 0, reaterro: w.reaterro || 0, contagem: 1 };
t.tipos[x] = (t.tipos[x] || 0) + 1; t.qto[v.id] = y;
t.elementos.push({ id: v.id, uid: "edit:" + v.id, mid: "edit", arquivo: t.nome, tipo: x, nome: "Bueiro — " + h(v.nome) + " (" + v.id + ")", etapa: null, codOrc: null, qto: y, disciplina: "arquitetura" });
t.nEl++; u++;
});
return u;
},
desenhar3d: function (s, t, u) {
var v = g(u && u.bueiros).filter(function (D) { return D && D.ok && D._g; }); this._T3 = t; this._grp0 = s; if (!v.length || !t || !s) return;
var w = new t.Group(); w.name = "inf-bueiros"; w.userData.infBueiros = true; s.add(w);
var x = new t.MeshLambertMaterial({ color: 0xb9b6ae, side: t.DoubleSide }), y = new t.MeshLambertMaterial({ color: 0x8f8c85, side: t.BackSide }), z = new t.LineBasicMaterial({ color: 0x8a5f1f });
function A(D) { D.raycast = function () {}; return D; }
function B(D, E, F, G, H, I, J) { var K = new t.Mesh(new t.BoxGeometry(G, H, I), x); K.position.set(D, E, F); K.rotation.y = -J; return A(K); }
function C(D, E, F, G) {
var H = [], I; for (I = 0; I < 4; I++) H.push([D[I][0], E, D[I][1]]); var J = [F, G, G, F]; for (I = 0; I < 4; I++) H.push([D[I][0], E + J[I], D[I][1]]);
var K = []; H.forEach(function (N) { K.push(N[0], N[1], N[2]); });
var L = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
var M = new t.BufferGeometry(); M.setAttribute("position", new t.Float32BufferAttribute(K, 3)); M.setIndex(L); M.computeVertexNormals(); return A(new t.Mesh(M, x));
}
try {
v.forEach(function (D) {
var E = D._g, F = D.op, G = Math.atan2(E.uz, E.ux), H = F.L, I, J = new t.Vector3(0, 1, 0);
E.linhas.forEach(function (U) {
var V = F.cotaMont + E.Hint / 2, W = F.cotaJus + E.Hint / 2, X = (U.ini[0] + U.fim[0]) / 2, Y = (U.ini[1] + U.fim[1]) / 2, Z = (V + W) / 2, _ = new t.Vector3(U.fim[0] - U.ini[0], W - V, U.fim[1] - U.ini[1]), $ = _.length(); _.normalize();
if (F.forma === "tubular") {
var aa = new t.Mesh(new t.CylinderGeometry(E.De / 2, E.De / 2, $, 28, 1, true), x), ba = new t.Mesh(new t.CylinderGeometry(E.Bint / 2, E.Bint / 2, $, 28, 1, true), y);
[aa, ba].forEach(function (ga) { ga.position.set(X, Z, Y); ga.quaternion.setFromUnitVectors(J, _); w.add(A(ga)); });
} else {
var ca = E.e, da = E.Bint, ea = E.Hint, fa = (F.cotaMont + F.cotaJus) / 2;
w.add(B(X, fa - ca / 2, Y, $, ca, da + 2 * ca, G)); w.add(B(X, fa + ea + ca / 2, Y, $, ca, da + 2 * ca, G));
[1, -1].forEach(function (ga) { w.add(B(X + E.vx * ga * (da / 2 + ca / 2), fa + ea / 2, Y + E.vz * ga * (da / 2 + ca / 2), $, ea, ca, G)); });
}
});
E.bocas.forEach(function (U) {
var V = U.base, W = 0, X = 0; U.testa.forEach(function (_) { W += _[0] / 4; X += _[1] / 4; });
w.add(B(W, V + U.h / 2, X, U.b, U.h, U.a, G));
U.alas.forEach(function (_) {
var $ = _.fim[0] - _.ini[0], aa = _.fim[1] - _.ini[1], ba = Math.sqrt($ * $ + aa * aa) || 1, ca = -aa / ba * _.esp, da = $ / ba * _.esp, ea = (U.P[0] - _.ini[0]) * ca + (U.P[1] - _.ini[1]) * da, fa = ea >= 0 ? 1 : -1;
w.add(C([_.ini, _.fim, [_.fim[0] + ca * fa, _.fim[1] + da * fa], [_.ini[0] + ca * fa, _.ini[1] + da * fa]], V, U.h, U.e));
});
var Y = (U.P[0] + U.sinal * E.ux * (U.b + U.c * Math.cos(Math.PI / 6)) / 2), Z = (U.P[1] + U.sinal * E.uz * (U.b + U.c * Math.cos(Math.PI / 6)) / 2);
w.add(B(Y, V + 0.1, Z, U.b + U.c * Math.cos(Math.PI / 6), 0.2, U.L, G));
});
if (E.caixa) { var K = E.M[0] - E.ux * (E.caixa.C / 2 + 0.2), L = E.M[1] - E.uz * (E.caixa.C / 2 + 0.2); w.add(B(K, F.cotaMont - 0.3 + E.caixa.H / 2, L, E.caixa.C, E.caixa.H, E.caixa.B, G)); }
var M = D.quantitativos || {}, N = (M.larguraVala || E.larguraTotal) / 2, O = i(F.cotaGreide) ? F.cotaGreide : Math.max(F.cotaMont, F.cotaJus) + E.Hex + 1;
var P = []; function Q(U, V, W) { return [E.M[0] + (E.J[0] - E.M[0]) * U + E.vx * V * N, W, E.M[1] + (E.J[1] - E.M[1]) * U + E.vz * V * N]; }
[[0, 1], [1, 1], [1, -1], [0, -1]].forEach(function (U, V, W) { var X = W[(V + 1) % 4]; P.push(Q(U[0], U[1], E.zFundoVala(U[0])), Q(X[0], X[1], E.zFundoVala(X[0])), Q(U[0], U[1], O), Q(X[0], X[1], O), Q(U[0], U[1], E.zFundoVala(U[0])), Q(U[0], U[1], O)); });
var R = []; P.forEach(function (U) { R.push(U[0], U[1], U[2]); }); var S = new t.BufferGeometry(); S.setAttribute("position", new t.Float32BufferAttribute(R, 3)); var T = new t.LineSegments(S, z); T.name = "bueiro-vala"; w.add(A(T));
});
} catch (D) { }
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
abrirPainel: function (s) {
var t = a.document; if (!t) return false; if (s != null) this.editar(s);
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { this.render(); return true; }
if (!this._painel) { var u = this._el("div", { id: "inf-bueiro-painel", style: "position:fixed;right:14px;top:96px;width:700px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" }); t.body.appendChild(u); this._painel = u; }
this.render(); return true;
},
_campo: function (s, t, u, v, w) {
var x = this, y = this._el.bind(this), z = this._f, A;
if (w) { A = y("select", { "data-bue-campo": t, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, w.map(function (B) { var C = y("option", { value: B[0], texto: B[1] }); if (String(z[t]) === String(B[0])) C.setAttribute("selected", "selected"); return C; })); }
else A = y("input", { type: "text", "data-bue-campo": t, value: z[t], style: "width:" + (u || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
A.onchange = function () { z[t] = A.value; if (t === "forma") { z.tipo = A.value === "celular" ? "BSCC" : "BSTC"; z.dn = A.value === "celular" ? "" : "1"; z.B = ""; z.H = ""; x._alt = null; } if (t === "tipo") { x._alt = null; } x.render(); };
return y("label", { title: v || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [y("span", { texto: s }), A]);
},
render: function () {
var s = this, t = this._painel, u = c(); if (!t || !u) return;
var v = t.scrollTop, w = this._f, x = f(), y = this._el.bind(this); t.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(t, { tipo: "inf-bueiro", titulo: "Bueiros", rolar: true, aoFechar: function () { s.fechar(); } }); } catch (Z) {}
var z = y("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); z.appendChild(y("b", { texto: "Bueiros sob a via" }));
var A = this.lista(), B = y("select", { "data-bue-sel": "1", style: "max-width:240px", onchange: function () { if (B.value === "") s.novo(); else s.editar(B.value); } }, [y("option", { value: "", texto: "— novo bueiro —" })].concat(A.map(function (Z) { var _ = y("option", { value: Z.op.id, texto: h(Z.op.nome) || Z.op.id }); if (String(Z.op.id) === String(s._id)) _.setAttribute("selected", "selected"); return _; })));
z.appendChild(B); t.appendChild(z);
var C = y("div", { style: "padding:10px 12px" }); t.appendChild(C);
C.appendChild(y("div", { style: "color:#6b7280;margin-bottom:6px", texto: "Tr, IDF, C ou CN, n de Manning, cota d'água de jusante e HW admissível são DADOS DO PROJETISTA: o campo vazio vira \"pendente\" no resultado, nunca um valor assumido." }));
var D = this.eixos(), E = this._eixoAtual(); if (E && !this._eixoId) this._eixoId = E.eixo.id;
C.appendChild(y("h4", { style: "margin:8px 0 2px", texto: "1. Cruzamento com o eixo da via e bacia" }));
var F = y("div", null);
F.appendChild(y("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [y("span", { texto: "Eixo da via" }), y("select", { "data-bue-eixo": "1", onchange: function () { s._eixoId = this.value; s._bacia = null; s.render(); } }, D.map(function (Z) { var _ = y("option", { value: Z.eixo.id, texto: h(Z.eixo.nome) || Z.eixo.id }); if (E && String(Z.eixo.id) === String(E.eixo.id)) _.setAttribute("selected", "selected"); return _; }))]));
var G = y("input", { type: "text", "data-bue-estaca": "1", value: this._estaca, style: "width:80px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" }); G.onchange = function () { s._estaca = G.value; };
F.appendChild(y("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [y("span", { texto: "Estaca (m)" }), G]));
F.appendChild(this._campo("Raio de busca do exutório (m)", "raio", 60, "O exutório é o vértice mais baixo do terreno dentro deste raio do clique."));
F.appendChild(y("button", { type: "button", "data-bue-bacia": "1", style: "padding:4px 9px;cursor:pointer;margin-left:6px", texto: "Delimitar bacia", onclick: function () { s._estaca = G.value; s.delimitarBacia(); } }));
C.appendChild(F);
if (!D.length) C.appendChild(y("div", { style: "color:#b00020", texto: "Nenhum eixo de via com terreno no projeto. Crie o eixo (aba Terreno › Eixos e greides)." }));
if (E && this._superficie()) {
var H = this.cruzamentosTalvegue(E);
C.appendChild(y("div", { style: "margin:4px 0;color:#374151" }, [y("b", { texto: "Cruzamentos eixo × talvegue: " })].concat(H.length ? H.slice(0, 30).map(function (Z) { return y("button", { type: "button", "data-bue-cruz": Z, style: "margin:1px 3px;padding:1px 6px;cursor:pointer", texto: k(Z, 1), onclick: function () { s._estaca = String(Math.round(Z * 100) / 100).replace(".", ","); s.render(); } }); }) : [y("span", { texto: "nenhum encontrado (ou digite a estaca)" })])));
this._perfilClicavel(C, E);
}
if (this._bacia && this._bacia.ok) {
var I = this._bacia; C.appendChild(y("div", { "data-bue-bacia-res": "1", style: "padding:6px 8px;background:#f3f6fa;border-radius:4px;margin:4px 0" }, [y("div", { texto: "Bacia: " + k(I.areaHa, 2) + " ha (" + k(I.areaKm2, 4) + " km²) · talvegue " + k(I.talvegue.L_m, 0) + " m · desnível " + k(I.talvegue.H_m, 1) + " m · declividade " + k(I.talvegue.declividade != null ? I.talvegue.declividade * 100 : (I.talvegue.H_m / Math.max(I.talvegue.L_m, 1)) * 100, 2) + " %" }), y("div", { texto: "Exutório: x " + k(I.exutorio && I.exutorio[0], 1) + " · z " + k(I.exutorio && I.exutorio[1], 1) + " · cota " + k(I.exutorio && I.exutorio[2], 2) })]));
}
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "2. Bueiro" }));
var J = y("div", null); J.appendChild(this._campo("Nome", "nome", 120));
J.appendChild(this._campo("Forma", "forma", 0, "", [["tubular", "Tubular (BSTC/BDTC/BTTC)"], ["celular", "Celular (BSCC/BDCC/BTCC)"]]));
var K = w.forma === "celular" ? ["BSCC", "BDCC", "BTCC"] : ["BSTC", "BDTC", "BTTC"]; J.appendChild(this._campo("Tipo", "tipo", 0, "", K.map(function (Z) { return [Z, Z]; })));
if (w.forma === "celular") { var L = (x.CELULAR[w.tipo] || { secoes: [] }).secoes; var M = w.B && w.H ? w.B + "x" + w.H : ""; var N = y("select", { "data-bue-secao": "1", style: "padding:2px 3px" }, L.map(function (Z) { var _ = Z[0] + "x" + Z[1], $ = y("option", { value: _, texto: Z[0] + " x " + Z[1] + " m" }); if (_ === M) $.setAttribute("selected", "selected"); return $; })); if (!M && L.length) { w.B = String(L[0][0]); w.H = String(L[0][1]); } N.onchange = function () { var Z = N.value.split("x"); w.B = Z[0]; w.H = Z[1]; s.render(); }; J.appendChild(y("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [y("span", { texto: "Seção" }), N])); }
else { var O = (x.TUBULAR[w.tipo] || { dn: [] }).dn; J.appendChild(this._campo("Diâmetro (m)", "dn", 0, "", O.map(function (Z) { return [String(Z), "Ø " + Math.round(Z * 100) + " cm"]; }))); }
J.appendChild(this._campo("Boca de entrada (Ke)", "keId", 0, "Ke da Tabela 30 do IPR-724 (p. 126)", [["", "padrão da forma"]].concat(x.KE[w.forma === "celular" ? "celular" : "tubular"].map(function (Z) { return [Z.id, Z.rotulo + " (Ke " + Z.ke + ")"]; }))));
["L:Comprimento L (m)", "angGraus:Direção do fluxo (graus, 0 = +x)", "cotaMont:Fundo de montante (m)", "cotaJus:Fundo de jusante (m)", "cotaGreide:Cota do greide (m)", "recobrimentoMin:Recobrimento mín. (m)", "HWadm:HW admissível (m)", "TW:TW jusante (m)", "nM:n de Manning", "carga:Carga do tubo (kN/m)", "folgaGreide:Folga água-greide (m; padrão RA 0,50, premissa editável)"].forEach(function (Z) { var _ = Z.split(":"); J.appendChild(s._campo(_[1], _[0], 70)); });
C.appendChild(J);
C.appendChild(y("div", { style: "color:#6b7280", texto: "Caixa coletora de talvegue (dimensões do projeto; o desenho-tipo da Emenda 3 não foi obtido): " }));
var P = y("div", null); [["caixaB", "Largura (m)"], ["caixaC", "Comprimento (m)"], ["caixaH", "Altura (m)"]].forEach(function (Z) { P.appendChild(s._campo(Z[1], Z[0], 60)); }); C.appendChild(P);
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "3. Chuva e vazão" }));
var Q = y("div", null); [["Tr", "Tr (anos)"], ["K", "IDF K"], ["a", "a"], ["b", "b"], ["c", "c"]].forEach(function (Z) { Q.appendChild(s._campo(Z[1], Z[0], 60)); }); Q.appendChild(this._campo("Fonte da IDF", "fonte", 200));
Q.appendChild(y("button", { type: "button", "data-bue-idf": "1", style: "padding:3px 8px;cursor:pointer;margin-left:6px", texto: "Usar a IDF da drenagem", onclick: function () { s.usarIdfDaDrenagem(); } })); C.appendChild(Q);
var R = y("div", null); R.appendChild(this._campo("Método de tc", "tcMetodo", 0, "Padrão por método (IPR-715, p. 84-86): Racional = Kirpich; hidrograma unitário = Kirpich modificada (+50 %, justificada só para o HUT)", [["padrao", "Padrão do método (racional: Kirpich · HUT: Kirpich modificada)"]].concat(Object.keys(d().TC_FORMULAS).map(function (Z) { return [Z, d().TC_FORMULAS[Z].nome]; }))));
R.appendChild(this._campo("tc informado (min)", "tcManual", 60, "Substitui a fórmula de tc")); R.appendChild(this._campo("tc mínimo (min, só racional)", "tcMinimo", 60));
R.appendChild(this._campo("Fator de distribuição n = A^-0,10", "distribuicao", 0, "IPR-715, p. 127: OPCIONAL, desligado por padrão — os exemplos do manual (p. 126-127) não o aplicam", [["nao", "Não aplicar (padrão)"], ["sim", "Aplicar n = A^-0,10 (IPR-715 p. 127, A > 1 km²)"]]));
R.appendChild(this._campo("K do DNOS", "Kdnos", 50)); R.appendChild(this._campo("pr (George Ribeiro)", "pr", 50));
R.appendChild(this._campo("Vazão por", "metodo", 0, "", [["auto", "Automático (racional)"], ["racional", "Racional"], ["hut", "Hidrograma unitário triangular"]])); R.appendChild(this._campo("C", "C", 50)); R.appendChild(this._campo("CN", "CN", 50));
R.appendChild(this._campo("HUT: metodologia", "metodoHut", 0, "IPR-715, 6.6: A = 5 dias de chuva antecedente (pede a tabela P x D até 16 dias); B = convencional (pede só a IDF)", [["B", "B — convencional (IDF)"], ["A", "A — 5 dias antecedentes (tabela P x D)"]])); R.appendChild(this._campo("DU (min)", "duMin", 50, "Duração unitária; vazio = múltiplo de 5 min perto de tc/7")); R.appendChild(this._campo("Chuva total (min)", "duracaoMin", 60, "Tmax do HUT metodologia B; vazio = o maior entre 120 min e 3 tc")); R.appendChild(this._campo("PM (mm/h)", "pmMmH", 50, "Perda mínima por infiltração; vazio = 0 (conservador)"));
R.appendChild(this._campo("Tabela P x D (min:mm; ...)", "tabela", 260, "Posto pluviográfico, ex.: 5:17; 15:37; 30:58; 60:86. Substitui a IDF quando preenchida"));
R.appendChild(this._campo("Limite do racional (km²)", "limiteRacionalKm2", 60, "O IPR-715 não fixa um limite de área: o projetista pode informar o seu")); R.appendChild(this._campo("Vazão informada (m³/s)", "QManual", 70, "Substitui o cálculo da bacia")); C.appendChild(R);
var S = this.previa(); C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "4. Resultado" }));
var T = y("div", { "data-bue-resultado": "1", style: "padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" }); C.appendChild(T);
if (!S) T.appendChild(y("div", { texto: "Preencha cruzamento, direção, comprimento, cotas e a seção para ver o resultado." }));
else {
var U = S.hidrologia || {}, V = S.avaliacao || {};
T.appendChild(y("div", { texto: U.ok ? "Vazão de projeto: " + k(U.Q, 3) + " m³/s (" + h(U.escolha || U.metodo) + (U.tc && U.tc.tcMin ? "; tc " + k(U.tc.tcMin, 1) + " min" : "") + ")" : "Vazão de projeto: pendente" }));
if (V.ok) {
T.appendChild(y("div", { texto: "Controle de " + V.controle + ": HW = " + k(V.HW, 2) + " m (HW/D " + k(V.HWD, 2) + ") · velocidade de saída " + k(V.V, 2) + " m/s" + (V.dissipador ? " — DISSIPADOR necessário" + (V.deb ? " (" + V.deb + ")" : "") : "") }));
V.verificacoes.forEach(function (Z) { T.appendChild(y("div", { style: "color:" + (Z.ok === true ? "#047857" : (Z.ok === false ? "#b00020" : "#92400e")), texto: (Z.ok === true ? "✔ " : (Z.ok === false ? "✘ " : "• pendente: ")) + Z.texto })); });
}
var W = S.quantitativos; if (W) T.appendChild(y("div", { style: "margin-top:4px", texto: "Quantitativos: tubo " + k(W.tubo_m, 2) + " m · concreto das bocas " + k(W.concretoBocas, 3) + " m³ · berço " + k(W.berco, 3) + " m³ · escavação " + k(W.escavacao, 2) + " m³ · reaterro " + k(W.reaterro, 2) + " m³" }));
g(S.pendencias).forEach(function (Z) { T.appendChild(y("div", { style: "color:#b00020", texto: "pendente: " + Z.replace(/^pendente:\s*/, "") })); });
g(S.avisos).forEach(function (Z) { T.appendChild(y("div", { style: "color:#92400e", texto: "• " + Z })); });
}
if (this._alt) {
var X = y("table", { "data-bue-alt": "1", style: "border-collapse:collapse;width:100%;margin-top:6px" }); X.appendChild(y("tr", null, ["Seção", "HW (m)", "HW/D", "Controle", "V saída (m/s)", "Situação", ""].map(function (Z) { return y("th", { style: "text-align:left;border-bottom:1px solid #d1d5db;padding:2px 4px", texto: Z }); })));
this._alt.lista.slice(0, 40).forEach(function (Z) { X.appendChild(y("tr", { style: Z === s._alt.sugestao ? "background:#ecfdf5" : "" }, [Z.rotulo, k(Z.HW, 2), k(Z.HWD, 2), Z.controle, k(Z.V, 2), Z.aprovado ? "atende" : "não atende", ""].map(function (_, $) { var aa = y("td", { style: "padding:2px 4px;border-bottom:1px solid #eef0f3", texto: _ }); if ($ === 6) aa.appendChild(y("button", { type: "button", style: "padding:0 6px;cursor:pointer", texto: "usar", onclick: function () { w.tipo = Z.tipo; if (Z.forma === "celular") { w.B = String(Z.B); w.H = String(Z.D); } else w.dn = String(Z.D); s._alt = null; s.render(); } })); return aa; }))); });
C.appendChild(X); C.appendChild(y("div", { style: "color:#6b7280", texto: this._alt.sugestao ? "Sugestão (menor seção que atende): " + this._alt.sugestao.rotulo : "Nenhuma seção com projeto-tipo atende: aumente o HW admissível, use mais linhas ou projete a obra especial." }));
}
var Y = y("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
[["Alternativas", function () { s.alternativas(); }, "data-bue-alternativas"], [this._id ? "Atualizar bueiro" : "Criar bueiro", function () { s.salvar(); }, "data-bue-salvar"], ["Memorial", function () { s.memorial(); }, "data-bue-memorial"], ["Pranchas (PDF)", function () { s.pranchas(); }, "data-bue-pranchas"]].forEach(function (Z) { Y.appendChild(y("button", { type: "button", style: "padding:4px 10px;cursor:pointer", texto: Z[0], onclick: Z[1] })); Y.lastChild.setAttribute(Z[2], "1"); });
if (this._id) Y.appendChild(y("button", { type: "button", "data-bue-apagar": "1", style: "padding:4px 10px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar", onclick: function () { if (!a.confirm || a.confirm("Apagar o bueiro?")) s.apagar(s._id); } }));
Y.appendChild(y("button", { type: "button", "data-fechar": "1", style: "padding:4px 10px;cursor:pointer", texto: "Fechar", onclick: function () { s.fechar(); } })); C.appendChild(Y);
this._msg.forEach(function (Z) { C.appendChild(y("div", { style: "color:#374151;margin-top:4px", texto: Z })); });
t.scrollTop = v;
},
_perfilClicavel: function (s, t) {
var u = this, v = t.perfil && t.perfil.ok ? t.perfil.pontos.filter(function (P) { return P.y != null; }) : []; if (v.length < 2) return;
var w = 640, x = 120, y = 40, z = 8, A = 8, B = 16, C = t.A.def.estacaInicial, D = t.A.sFim, E = Infinity, F = -Infinity;
v.forEach(function (P) { E = Math.min(E, P.y); F = Math.max(F, P.y); }); var G = Math.max(0.5, (F - E) * 0.1); E -= G; F += G;
function H(P) { return y + (P - C) / Math.max(D - C, 1e-6) * (w - y - z); } function I(P) { return A + (F - P) / (F - E) * (x - A - B); }
var J = "http://www.w3.org/2000/svg", K = s.ownerDocument, L = K.createElementNS(J, "svg"); L.setAttribute("width", w); L.setAttribute("height", x); L.setAttribute("viewBox", "0 0 " + w + " " + x); L.setAttribute("data-bue-perfil", "1"); L.style.cssText = "background:#fafafa;border:1px solid #e5e7eb;cursor:crosshair;max-width:100%";
function M(P, Q) { var R = K.createElementNS(J, P), S; for (S in Q) R.setAttribute(S, Q[S]); L.appendChild(R); return R; }
M("polyline", { points: v.map(function (P) { return H(P.s).toFixed(1) + "," + I(P.y).toFixed(1); }).join(" "), fill: "none", stroke: "#8b6b3d", "stroke-width": 1.4 });
this.cruzamentosTalvegue(t).forEach(function (P) { M("line", { x1: H(P), x2: H(P), y1: A, y2: x - B, stroke: "#2563eb", "stroke-dasharray": "3 2" }); });
var N = j(this._estaca, NaN); if (i(N)) M("line", { x1: H(N), x2: H(N), y1: A, y2: x - B, stroke: "#dc2626", "stroke-width": 2 });
var O = M("text", { x: y, y: x - 3, "font-size": 9, fill: "#4b5563" }); O.textContent = "Clique no perfil para escolher a estaca (azul tracejado = cruza talvegue)";
L.addEventListener("click", function (P) { var Q = L.getBoundingClientRect(), R = (P.clientX - Q.left) * w / Q.width, S = C + (R - y) / (w - y - z) * (D - C); u._estaca = String(Math.round(Math.min(D, Math.max(C, S)) * 10) / 10).replace(".", ","); u.render(); });
s.appendChild(L);
}
};
a.InfBueiroUI = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
