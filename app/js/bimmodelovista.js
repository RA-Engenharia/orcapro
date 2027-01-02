/*RA:1e1426df5465e07d18c0f593a4b52ed6:8e519dfa2cee911f74b8f8bb06f2e566*/
(function (a) {
"use strict";
function b(T) { return Array.isArray(T) ? T : []; }
function c(T) { return T == null ? "" : String(T); }
function d(T) { return typeof T === "number" && isFinite(T); }
function e(T, U) { if (T == null || T === "") return U; var V = parseFloat(String(T).replace(",", ".")); return isFinite(V) ? V : U; }
function f(T) { return T == null ? T : JSON.parse(JSON.stringify(T)); }
function g(T) { return T && typeof T === "object" && !Array.isArray(T) ? T : {}; }
function h(T) { return Math.round(T * 10000) / 10000; }
function i(T) { for (var U = 1; U < arguments.length; U++) { var V = arguments[U]; if (V && typeof V === "object") for (var W in V) if (Object.prototype.hasOwnProperty.call(V, W)) T[W] = V[W]; } return T; }
function j(T, U) {
if (a[T]) return a[T];
if (typeof require === "function") { try { return require(U); } catch (V) {} }
return null;
}
function k() { return j("Desenho2D", "./desenho2d.js"); }
function l() { return a.Bim2D || null; }
function m() { return j("BimNavegador", "./bimnavegador.js"); }
function n() { return j("BimVistasMotor", "./bimvistasmotor.js"); }
function o() { return j("BimVG3D", "./bimvg3d.js"); }
function p() { return j("BimVisual", "./bimvisual.js"); }
function q(T) {
T = g(T); var U = p(), V = {}, W; if (!U) return null;
if (U.existe(T.id)) V.id = T.id; W = V.id ? U.disciplina(V.id) : "";
["hidraulica", "eletrica"].forEach(function (X) { if (U.existe(T[X]) && U.disciplina(T[X]) === X) V[X] = T[X]; });
if (W) V[W] = V.id; if ((W || !V.id) && U.existe(T.geral) && !U.disciplina(T.geral)) { if (W) V.geral = T.geral; else V.id = T.geral; }
if (!Object.keys(V).length) return null;
if (T.cotas === "sim" || T.cotas === "nao") V.cotas = T.cotas; return V;
}
function r() { return j("BimVistasDisc", "./bimvistasdisc.js"); }
function s() { return j("BimEstiloVista", "./bimestilovista.js"); }
function t(T) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(T); } catch (U) {} }
function u(T, U) { try { if (a.UI && a.UI.toast) a.UI.toast(T, U || "info"); } catch (V) {} }
function v(T) { return String(T == null ? "" : T).replace(/[&<>"]/g, function (U) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[U]; }); }
var w = "orcapro:bim:vistas:";
var x = { planta: "Planta de piso", forro: "Planta de forro", estrutural: "Planta estrutural", corte: "Corte", elevacao: "Elevação", desenho: "Vista de desenho", chamada: "Vista de detalhe" };
var y = { planta: 1, forro: 1, estrutural: 1 };
var z = { baixo: "Baixo", medio: "Médio", alto: "Alto" };
var A = { arquitetura: "Arquitetura", estrutural: "Estrutural", mecanica: "Mecânica", eletrica: "Elétrica", hidraulica: "Hidráulica", coordenacao: "Coordenação" };
var B = { linhasOcultas: "Linhas ocultas", aramado: "Aramado" };
var C = [5, 10, 20, 25, 50, 75, 100, 125, 200, 500];
var D = {
escala: { nome: "Escala da vista" },
nivelDetalhe: { nome: "Nível de detalhe" },
disciplina: { nome: "Disciplina" },
estiloVisual: { nome: "Estilo visual" },
faixa: { nome: "Faixa da vista", so: y },
vg: { nome: "Sobreposições V/G modelo" },
filtros: { nome: "Filtros de sobreposição V/G" },
anot: { nome: "Anotação (V/G)" },
fase: { nome: "Fase" },
filtroFase: { nome: "Filtro de fase" },
convencao: { nome: "Convenção de reforma", so: y }
};
var E = { cotas: "Cotas", textos: "Textos e notas-chave", etiquetas: "Etiquetas (identificadores)", niveis: "Níveis", eixos: "Eixos" };
var F = {
planta: { sup: 2.3, corte: 1.2, inf: 0, prof: -0.05 },
estrutural: { sup: 2.3, corte: 1.2, inf: 0, prof: -0.05 },
forro: { sup: 4.0, corte: 2.3, inf: 0, prof: 0 }
};
var G = { sup: "Superior", corte: "Plano de corte", inf: "Inferior", prof: "Nível de profundidade" };
var H = { OST_Furniture: { visivel: false }, OST_FurnitureSystems: { visivel: false }, OST_Doors: { visivel: false }, OST_Windows: { visivel: false },
OST_PlumbingFixtures: { visivel: false }, OST_PipeCurves: { visivel: false }, OST_PipeFitting: { visivel: false }, OST_PipeAccessory: { visivel: false },
OST_LightingFixtures: { visivel: false }, OST_ElectricalFixtures: { visivel: false }, OST_Rooms: { visivel: false }, OST_Ceilings: { visivel: false },
OST_Casework: { visivel: false }, OST_Roofs: { visivel: false }, OST_Walls: { meioTom: true } };
var I = {
"ra-planta-arq": { id: "ra-planta-arq", nome: "Planta Arquitetônica RA", tipoVista: "planta", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true },
valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", faixa: f(F.planta), vg: {}, filtros: {} } },
"ra-planta-cobertura": { id: "ra-planta-cobertura", nome: "Planta de Cobertura RA", tipoVista: "planta", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true },
valores: { escala: 100, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", faixa: { sup: 40, corte: 39, inf: 0, prof: 0 }, vg: {}, filtros: {} } },
"ra-planta-forro": { id: "ra-planta-forro", nome: "Planta de Forro Refletido RA", tipoVista: "forro", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true, vg: true, filtros: true },
valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", faixa: f(F.forro),
vg: { OST_Furniture: { visivel: false }, OST_PlumbingFixtures: { visivel: false }, OST_Rooms: { visivel: false } }, filtros: {} } },
"ra-planta-estrutural": { id: "ra-planta-estrutural", nome: "Planta Estrutural RA (fôrma)", tipoVista: "estrutural", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true, vg: true, filtros: true },
valores: { escala: 50, nivelDetalhe: "medio", disciplina: "estrutural", estiloVisual: "linhasOcultas", faixa: f(F.estrutural), vg: f(H), filtros: {} } },
"ra-planta-fundacao": { id: "ra-planta-fundacao", nome: "Planta de Fundação RA", tipoVista: "estrutural", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true, vg: true, filtros: true },
valores: { escala: 50, nivelDetalhe: "medio", disciplina: "estrutural", estiloVisual: "linhasOcultas", faixa: { sup: 1.0, corte: 0.1, inf: -3.0, prof: -3.0 }, vg: f(H), filtros: {} } },
"ra-elevacao": { id: "ra-elevacao", nome: "Elevação RA", tipoVista: "elevacao", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, vg: true, filtros: true },
valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", vg: {}, filtros: {} } },
"ra-corte": { id: "ra-corte", nome: "Corte RA", tipoVista: "corte", ra: true,
campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, vg: true, filtros: true },
valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", vg: {}, filtros: {} } },
"ra-detalhe": { id: "ra-detalhe", nome: "Detalhe RA", tipoVista: "chamada", ra: true,
campos: { nivelDetalhe: true, estiloVisual: true },
valores: { escala: 20, nivelDetalhe: "alto", estiloVisual: "linhasOcultas" } },
"ra-desenho": { id: "ra-desenho", nome: "Vista de Desenho RA", tipoVista: "desenho", ra: true,
campos: { escala: true, nivelDetalhe: true },
valores: { escala: 10, nivelDetalhe: "alto" } }
};
(function () { var T = r(); if (!T) return; var U = T.modelos(); Object.keys(U).forEach(function (V) { I[V] = U[V]; }); })();
(function () { var T = s(); if (!T) return; var U = T.modelos(); Object.keys(U).forEach(function (V) { if (!I[V]) I[V] = U[V]; }); })();
var J = { estilos: null, penas: null, carregando: false, erro: "" };
var K = { escalas: [50], tabela: { "50": [0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2, 2.8, 4, 5, 6, 7, 8, 9, 9] }, pxPorMm: 3.7795, pxMinimo: 0.5 };
var L = { categorias: {}, padroesLinha: { continua: { nome: "Contínua", mm: [] } }, preenchimentos: { vazio: { nome: "Sem preenchimento", tipo: "vazio" } }, meioTom: { cor: "#808080" } };
var M = [1, 1, 1, 2, 3, 4, 5, 5, 6, 6, 7, 7, 8, 8, 8, 9], N = 2;
function O(T) {
if (!T || typeof T !== "object") return T;
var U = i({}, T);
["penaProj", "penaCorte"].forEach(function (V) { var W = Math.round(e(U[V], 0)); if (W >= 1 && W <= 16) U[V] = M[W - 1]; });
return U;
}
function P(T) { var U = {}; Object.keys(g(T)).forEach(function (V) { U[V] = O(T[V]); }); return U; }
function Q(T, U) {
if (!U || typeof U !== "object") return U;
if (T === "estilosObj") return O(U);
var V = i({}, U), W;
if (T === "vistas") { if (V.vg) V.vg = P(V.vg); if (V.filtros) V.filtros = P(V.filtros); }
if (T === "modelos" && V.valores) { W = V.valores = i({}, V.valores); if (W.vg) W.vg = P(W.vg); if (W.filtros) W.filtros = P(W.filtros); }
return V;
}
var R = {
penaDaLinha: function (T) { T = Math.round(e(T, 3)); return T >= 1 && T <= 16 ? M[T - 1] : 1; },
CHAVE: w, TIPOS: x, NIVEIS_DETALHE: z, DISCIPLINAS: A, ESTILOS_VISUAIS: B,
ESCALAS: C, ANOT_CATS: E, CAMPOS: D, FAIXA_PADRAO: F, MODELOS_RA: I,
usarDados: function (T, U) {
J.crus = T || null; J.penas = U || null; this._idx = null;
J.estilos = a.BimGrafico ? a.BimGrafico.estilos(J.crus) : J.crus;
return !!(T && U);
},
padraoGrafico: function (T) {
var U = a.BimGrafico; if (!U) return "preto"; if (!T || T === U.modo()) return U.modo();
U.modo(T); this.usarDados(J.crus, J.penas); this._redesenharAbertas(true); return T;
},
dados: function () { return { estilos: J.estilos || L, penas: J.penas || K, prontos: !!(J.estilos && J.penas) }; },
carregarDados: function (T) {
var U = this;
if (J.estilos && J.penas) { if (T) T(true); return true; }
if (typeof window === "undefined" && typeof require === "function") {
try { this.usarDados(require("../data/estilos-objeto-ra.json"), require("../data/penas-ra.json")); if (T) T(true); return true; } catch (V) { return false; }
}
if (J.carregando || typeof fetch !== "function") return false;
J.carregando = true;
Promise.all(["data/estilos-objeto-ra.json", "data/penas-ra.json"].map(function (V) { return fetch(V).then(function (W) { if (!W.ok) throw new Error(V + " " + W.status); return W.json(); }); }))
.then(function (V) { J.carregando = false; U.usarDados(V[0], V[1]); if (T) T(true); U._redesenharAbertas(true); })
.catch(function (V) { J.carregando = false; J.erro = String(V && V.message || V); if (T) T(false); });
return false;
},
vistaPadrao: function (T) {
if (!x[T]) T = "planta";
return {
tipo: T, nome: "", nivelId: null,
escala: T === "chamada" ? 20 : T === "desenho" ? 10 : 50,
nivelDetalhe: T === "chamada" || T === "desenho" ? "alto" : "medio",
disciplina: T === "estrutural" ? "estrutural" : "arquitetura",
estiloVisual: "linhasOcultas",
faixa: y[T] ? f(F[T]) : null,
recorte: { ativo: false, visivel: false, x0: 0, y0: 0, x1: 0, y1: 0 },
vg: {}, filtros: {}, modeloId: null, anot: {}, fase: null, filtroFase: null
};
},
normFaixa: function (T, U) {
var V = F[U] || F.planta, W = {};
["sup", "corte", "inf", "prof"].forEach(function (X) { W[X] = h(e(T && T[X], V[X])); });
return W;
},
validarFaixa: function (T, U) {
var V = this.normFaixa(T, U);
if (V.sup < V.corte) return { ok: false, erro: "O plano Superior tem de ficar acima do Plano de corte." };
if (U !== "forro") {
if (V.corte < V.inf) return { ok: false, erro: "O Plano de corte tem de ficar acima do Inferior." };
if (V.inf < V.prof) return { ok: false, erro: "O Nível de profundidade não pode ficar acima do Inferior." };
}
return { ok: true, faixa: V };
},
normVista: function (T) {
T = g(T);
var U = x[T.tipo] ? T.tipo : "planta", V = this.vistaPadrao(U), W = {};
W.id = c(T.id); W.tipo = U; W.nome = c(T.nome).slice(0, 120);
W.nivelId = T.nivelId == null ? null : c(T.nivelId);
W.escala = Math.max(1, Math.round(e(T.escala, V.escala)));
W.nivelDetalhe = z[T.nivelDetalhe] ? T.nivelDetalhe : V.nivelDetalhe;
W.disciplina = A[T.disciplina] ? T.disciplina : V.disciplina;
if (T.discExp === true) W.discExp = true;
if ({ estudo: 1, legal: 1, executivo: 1, todas: 1 }[T.etapaProj]) W.etapaProj = T.etapaProj;
W.estiloVisual = B[T.estiloVisual] ? T.estiloVisual : V.estiloVisual;
W.faixa = y[U] ? (T.faixa ? this.normFaixa(T.faixa, U) : null) : null;
var X = g(T.recorte);
W.recorte = { ativo: !!X.ativo, visivel: !!X.visivel, x0: e(X.x0, 0), y0: e(X.y0, 0), x1: e(X.x1, 0), y1: e(X.y1, 0) };
W.vg = {}; Object.keys(g(T.vg)).forEach(function (ca) { var da = R.normOv(T.vg[ca]); if (da) W.vg[ca] = da; });
W.filtros = {}; Object.keys(g(T.filtros)).forEach(function (ca) { var da = R.normOv(T.filtros[ca]); if (da) W.filtros[ca] = da; });
W.anot = {}; Object.keys(E).forEach(function (ca) { if (g(T.anot)[ca] === false) W.anot[ca] = false; });
W.fase = T.fase ? c(T.fase).slice(0, 60) : null; W.filtroFase = T.filtroFase ? c(T.filtroFase).slice(0, 30) : null;
if (T.convencao === "reforma" || T.convencao === "construirDemolir") W.convencao = T.convencao;
if (T.depId) W.depId = c(T.depId);
if (T.subj && T.subj.nivelId != null && T.subj.nivelId !== "") W.subj = { nivelId: c(T.subj.nivelId) };
W.modeloId = T.modeloId ? c(T.modeloId) : null;
if (/^[a-z][a-z-]{1,23}$/.test(c(T.estilo))) W.estilo = c(T.estilo);
if (T.linha) { var Y = g(T.linha); W.linha = { ax: e(Y.ax, 0), az: e(Y.az, 0), bx: e(Y.bx, 1), bz: e(Y.bz, 0), inv: !!Y.inv, prof: Math.max(0, e(Y.prof, 0)) }; }
if (T.marca) W.marca = c(T.marca).slice(0, 8);
if (T.visual === "nenhum" || (T.visual && p() && p().existe(T.visual))) W.visual = c(T.visual);
if (T.interior) W.interior = true;
if (T.alvParede) W.alvParede = c(T.alvParede).slice(0, 80);
if (T.detalhe === true && U === "corte") { W.detalhe = true; W.detFrente = Math.max(0, e(T.detFrente, 0)); W.detPiso = e(T.detPiso, 0); if (T.detAcabado === true) W.detAcabado = true;
if (T.detRet && isFinite(+T.detRet.x0) && isFinite(+T.detRet.z1)) W.detRet = { x0: +T.detRet.x0, z0: +T.detRet.z0, x1: +T.detRet.x1, z1: +T.detRet.z1 };
var Z = T.iso;
if (Z && Z.param) {
var _ = a.DetalheIso; W.iso = { param: 1, sx: e(Z.sx, 1), sz: e(Z.sz, 1) };
if (_) { var $ = _.normAjustes(Z); Object.keys($).forEach(function (ca) { W.iso[ca] = $[ca]; }); W.iso.sis = _.idDe($.sis); }
else ["giro", "incl", "sis", "par", "corte", "grupos", "aj"].forEach(function (ca) { if (Z[ca] !== undefined) W.iso[ca] = Z[ca]; });
} else if (Z && Z.V && Z.R && Z.U && Z.min && Z.max) W.iso = { sx: e(Z.sx, 1), sz: e(Z.sz, 1), V: Z.V.slice(0, 3).map(Number), R: Z.R.slice(0, 3).map(Number), U: Z.U.slice(0, 3).map(Number), min: Z.min.slice(0, 3).map(Number), max: Z.max.slice(0, 3).map(Number), paredes: (Z.paredes || []).slice(0, 40).map(String) };
}
if (T.ponto && isFinite(+T.ponto.x) && isFinite(+T.ponto.z)) W.ponto = { x: +T.ponto.x, z: +T.ponto.z };
if (T.paiId) W.paiId = c(T.paiId);
if (T.ret) { var aa = g(T.ret); W.ret = { x0: e(aa.x0, 0), y0: e(aa.y0, 0), x1: e(aa.x1, 1), y1: e(aa.y1, 1) }; }
if (T.numero) W.numero = c(T.numero).slice(0, 8);
if (Array.isArray(T.hidSistemas)) { var ba = T.hidSistemas.filter(function (ca) { return /^(agua_fria|agua_quente|esgoto|pluvial|gas|industrial)$/.test(c(ca)); }); if (ba.length) W.hidSistemas = ba; }
if (T.forma === "circulo" && T.circ && isFinite(+T.circ.cx) && isFinite(+T.circ.cy) && +T.circ.r > 0) { W.forma = "circulo"; W.circ = { cx: +T.circ.cx, cy: +T.circ.cy, r: +T.circ.r }; }
if (T.pvAuto) { W.pvAuto = true; if (/^(norte|sul|leste|oeste)$/.test(c(T.pvDir))) W.pvDir = c(T.pvDir); }
if (T.linhas2d) { W.linhas2d = {}; Object.keys(g(T.linhas2d)).forEach(function (ca) { var da = g(T.linhas2d[ca]); if ([da.x1, da.y1, da.x2, da.y2].every(function (ea) { return isFinite(+ea); })) W.linhas2d[ca] = { x1: +da.x1, y1: +da.y1, x2: +da.x2, y2: +da.y2, pena: Math.max(1, Math.min(16, Math.round(e(da.pena, 3)))) }; }); }
return W;
},
normOv: function (T) {
T = g(T); var U = {}, V = 0;
if (T.visivel === false || T.visivel === true) { U.visivel = T.visivel; V++; }
if (T.meioTom === true || T.meioTom === false) { U.meioTom = T.meioTom; V++; }
["penaProj", "penaCorte"].forEach(function (X) { var Y = Math.round(e(T[X], 0)); if (Y >= 1 && Y <= 16) { U[X] = Y; V++; } });
if (/^#[0-9a-fA-F]{6}$/.test(c(T.cor))) { U.cor = T.cor; V++; }
if (/^[A-Za-z][A-Za-z0-9_-]{1,39}$/.test(c(T.padrao))) { U.padrao = T.padrao; V++; }
["pcPad", "psPad"].forEach(function (X) { if (/^[a-z][a-z0-9_-]{1,29}$/.test(c(T[X]))) { U[X] = T[X]; V++; } });
["pcCor", "psCor"].forEach(function (X) { if (/^#[0-9a-fA-F]{6}$/.test(c(T[X]))) { U[X] = T[X]; V++; } });
if (T.transp != null && T.transp !== "") { var W = Math.round(e(T.transp, 0)); if (W >= 1 && W <= 100) { U.transp = W; V++; } }
return V ? U : null;
},
normEstiloObj: function (T) {
T = g(T); var U = {}, V = 0;
["penaProj", "penaCorte"].forEach(function (W) { var X = Math.round(e(T[W], 0)); if (X >= 1 && X <= 16) { U[W] = X; V++; } });
if (/^#[0-9a-fA-F]{6}$/.test(c(T.cor))) { U.cor = T.cor; V++; }
if (/^[A-Za-z][A-Za-z0-9_-]{1,39}$/.test(c(T.padraoLinha))) { U.padraoLinha = T.padraoLinha; V++; }
if (/^[a-z][a-z0-9_-]{1,29}$/.test(c(T.preenchimento))) { U.preenchimento = T.preenchimento; V++; }
if (/^#[0-9a-fA-F]{6}$/.test(c(T.corPreench))) { U.corPreench = T.corPreench; V++; }
return V ? U : null;
},
normModelo: function (T) {
T = g(T); var U = this, V = x[T.tipoVista] ? T.tipoVista : "planta";
var W = { id: c(T.id), nome: c(T.nome).slice(0, 80) || "Modelo de vista", tipoVista: V, ra: !!T.ra, campos: {}, valores: {} };
var X = this.normVista(i({ tipo: V }, g(T.valores), { faixa: g(T.valores).faixa || (y[V] ? F[V] : null) }));
Object.keys(D).forEach(function (Y) {
if (!g(T.campos)[Y]) return;
if (D[Y].so && !D[Y].so[V]) return;
if (Y === "convencao" && !X[Y]) return;
W.campos[Y] = true; W.valores[Y] = f(X[Y]);
});
return W;
},
modelos: function (T, U) {
var V = Object.keys(I).map(function (X) { return I[X]; });
var W = g(T && T.modelos);
Object.keys(W).forEach(function (X) { V.push(W[X]); });
return V.filter(function (X) { return !U || X.tipoVista === U || (y[U] && y[X.tipoVista]) || (U === "elevacao" && X.tipoVista === "corte") || (U === "corte" && X.tipoVista === "elevacao"); });
},
modelo: function (T, U) {
if (!U) return null;
if (I[U]) return I[U];
return g(T && T.modelos)[U] || null;
},
efetivo: function (T, U, V) {
var W = f(T), X = this.modelo(U, T && T.modeloId), Y = {};
if (X) Object.keys(X.campos).forEach(function (fa) {
if (!X.campos[fa] || X.valores[fa] === undefined) return;
if (fa === "faixa" && !y[W.tipo]) return;
W[fa] = f(X.valores[fa]); Y[fa] = X.nome;
});
if (!Y.disciplina && W.discExp !== true && a.BimFoco && a.BimDisciplinas && a.BimDisciplinas.atual) {
try { W.disciplina = a.BimFoco.paraVista(a.BimFoco.daFita(a.BimDisciplinas.atual())); } catch (fa) { }
}
if (!Y.disciplina && W.discExp !== true && W.disciplina === "coordenacao" && !W.detalhe) {
var Z = (T && T.visual) || g(g(U && U.visual).obra).id; if (Z && Z !== "nenhum" && p() && p().existe(Z)) { W.disciplina = p().disciplina(Z) || "arquitetura"; W.discExp = true; }
}
if (T && T.depId && !V) {
var _ = g(U && U.vistas)[T.depId];
if (_ && _.id !== T.id && !_.depId) {
var $ = this.efetivo(_, U, 1);
["escala", "nivelDetalhe", "disciplina", "estiloVisual", "faixa", "vg", "filtros", "anot", "fase", "filtroFase", "convencao", "recorte", "subj"].forEach(function (fa) {
if (fa === "faixa" && !y[W.tipo]) return;
W[fa] = f($[fa]); Y[fa] = "Dependente de " + c(_.nome);
});
W.depDe = c(_.nome);
if ($.estilo) { W.estilo = $.estilo; W.modeloId = $.modeloId; } else delete W.estilo;
if (y[W.tipo] && y[$.tipo] && W.tipo !== $.tipo) W.tipo = $.tipo;
}
}
try { var aa = s(), ba = aa && aa.vgSoArquitetura ? aa.vgSoArquitetura(W) : null; if (ba) W.vg = i({}, g(W.vg), ba); } catch (fa) { }
try {
var ca = s(), da = !Y.disciplina && W.discExp !== true && !c(W.estilo);
if (ca && ca.semVigaDoPiso && !(da && this._semRealce) && ca.semVigaDoPiso(W)) W.semVigaPiso = true;
if (ca && ca.semPilar && !(da && this._semRealce) && g(g(W.vg)[ca.PILAR]).visivel !== true && ca.semPilar(W)) { var ea = {}; ea[ca.PILAR] = i({}, g(g(W.vg)[ca.PILAR]), { visivel: false, regra: true }); W.vg = i({}, g(W.vg), ea); }
} catch (fa) { }
W.objProj = g(U && U.estilosObj);
W.travados = Y;
return W;
},
aplicarModelo: function (T, U) {
if (!T || !U) return T;
Object.keys(U.campos).forEach(function (V) {
if (!U.campos[V]) return;
if (V === "faixa" && !y[T.tipo]) return;
T[V] = f(U.valores[V]);
if (V === "disciplina") T.discExp = true;
});
return T;
},
vincularModelo: function (T, U) { if (T) T.modeloId = U || null; return T; },
modeloDaVista: function (T, U, V) {
var W = {}, X = {};
Object.keys(D).forEach(function (Y) {
if (D[Y].so && !D[Y].so[T.tipo]) return;
if ((Y === "fase" || Y === "filtroFase" || Y === "convencao") && !T[Y]) return;
W[Y] = true; X[Y] = f(T[Y]);
});
if (y[T.tipo] && !X.faixa) X.faixa = f(F[T.tipo]);
return this.normModelo({ id: V, nome: U, tipoVista: T.tipo, campos: W, valores: X });
},
_indiceIfc: function (T) {
if (this._idx && this._idx.de === T) return this._idx.mapa;
var U = {}, V = g(T && T.categorias);
Object.keys(V).forEach(function (W) { b(V[W].ifc).forEach(function (X) { if (!U[X]) U[X] = W; }); });
this._idx = { de: T, mapa: U };
return U;
},
categoriaDe: function (T, U) {
var V = c(T).toUpperCase(), W = this._indiceIfc(U);
return W[V] || (V === "IFCWALLSTANDARDCASE" ? W.IFCWALL : null) || "OST_GenericModel";
},
estiloCategoria: function (T, U, V, W) {
var X = g(g(V && V.categorias)[T]), Y = g(g(U && U.vg)[T]), Z = g(W), _ = g(g(U && U.objProj)[T]);
var $ = { proj: _.penaProj || X.penaProj || 2, corte: _.penaCorte || X.penaCorte || 3, cor: _.cor || X.cor || "#000000", padrao: _.padraoLinha || X.padraoLinha || "continua",
preench: _.preenchimento || X.preenchimento || "vazio", meioTom: !!X.meioTom, visivel: true };
if (_.corPreench) $.corPreench = _.corPreench;
if (Y.pcPad) $.preench = Y.pcPad; if (Y.pcCor) $.corPreench = Y.pcCor;
if (Y.psPad) $.preenchSup = Y.psPad; if (Y.psCor) $.corPreenchSup = Y.psCor;
if (Y.transp) $.transp = Y.transp;
if (Y.visivel === false) $.visivel = false;
if (Y.meioTom != null) $.meioTom = !!Y.meioTom;
if (Y.penaProj) $.proj = Y.penaProj; if (Y.penaCorte) $.corte = Y.penaCorte;
if (Y.cor) $.cor = Y.cor; if (Y.padrao) $.padrao = Y.padrao;
if (Z.visivel === false) $.visivel = false;
if (Z.meioTom != null) $.meioTom = !!Z.meioTom;
if (Z.penaProj) $.proj = Z.penaProj; if (Z.penaCorte) $.corte = Z.penaCorte;
if (Z.cor) $.cor = Z.cor; if (Z.padrao) $.padrao = Z.padrao;
if (Y.cor || Z.cor) $.corMao = 1;
if (X.corCorte && $.cor === X.cor) { if (a.BimGrafico) $.cor = a.BimGrafico.corDaVista(T, U && U.tipo, $.cor); $.corCorte = X.corCorte; $.corBase = $.cor; }
return $;
},
realceNaTela: function (T, U) {
if (this._semRealce && !U) return null;
try { var V = a.BimFocoUI; return V && V.realceDaVista ? V.realceDaVista(T) : null; } catch (W) { return null; }
},
DISC_CAT: [[/Pipe|Plumbing|Sprinkler/, "hidraulica"], [/Conduit|Cable|Electrical|Lighting|DataDevices|Communication/, "eletrica"], [/Duct|Mechanical/, "mecanica"], [/Structural|Rebar|Foundation/, "estrutural"]],
discDaCategoria: function (T) { for (var U = 0; U < this.DISC_CAT.length; U++) if (this.DISC_CAT[U][0].test(c(T))) return this.DISC_CAT[U][1]; return "arquitetura"; },
_efTela: function (T) {
var U = T && T.id ? this.realceNaTela(T.id) : null, V = this;
if (!U) return T;
var W = s(), X = W && W.estiloDe ? W.estiloDe(T) : null, Y = X && W.estilo ? g((W.estilo(X) || {}).vg) : {}, Z = W && W.vgSoArquitetura ? g(W.vgSoArquitetura(T)) : {}, _ = !!(T.travados && T.travados.vg);
var $ = function (da) { return _ || g(g(T.vg)[da]).regra || g(Y[da]).visivel === false || g(Z[da]).visivel === false; };
var aa = {}, ba = false;
Object.keys(g(T.vg)).forEach(function (da) {
var ea = T.vg[da]; aa[da] = ea;
if (ea && ea.visivel === false && $(da) && (U === "coordenacao" || V.discDaCategoria(da) === U)) { var fa = {}; Object.keys(ea).forEach(function (ga) { if (ga !== "visivel") fa[ga] = ea[ga]; }); aa[da] = fa; ba = true; }
});
if (!ba) return T;
var ca = {}; Object.keys(T).forEach(function (da) { ca[da] = T[da]; }); ca.vg = aa; return ca;
},
semRealce: function (T) { this._semRealce = (this._semRealce || 0) + 1; try { return T(); } finally { this._semRealce--; } },
_fundoDeDisciplina: function (T, U) {
var V = T && T.id ? this.realceNaTela(T.id) : null;
var W = a.BimFoco, X = V || (T && T.disciplina), Y = typeof U === "function" ? U : W && W[U || "fundoNaVista"];
if (V && U === "ocultaNaVista") return null;
if (T && T.detalhe && !V && (U || "fundoNaVista") === "fundoNaVista") return null;
if (!W || !Y || !X || W.daVista(X) === "coordenacao") return null;
if (U === "ocultaNaVista" && !(W.OCULTA_EM && W.OCULTA_EM[W.daVista(X)])) return null;
var Z = null;
function _() {
if (Z) return Z;
Z = {};
try { b(a.BIM && a.BIM.elementos).forEach(function ($) { if ($ && $.uid != null && $.disciplina) Z[$.uid] = $.disciplina; }); } catch ($) { Z = {}; }
return Z;
}
return function ($, aa) { return Y(X, $, aa != null ? _()[aa] : ""); };
},
_ocultaDeDisciplina: function (T) {
return this._fundoDeDisciplina(T, this._foraDaArq(T, T && T.id ? this.realceNaTela(T.id) : null) || "ocultaNaVista");
},
_foraDaArq: function (T, U) {
var V = a.BimGrafico, W = a.BimFoco;
return !V || !W || !V.foraDaArquitetura || (U && U !== "arquitetura" && U !== "estrutural") ? null : V.foraDaArquitetura(T, W);
},
ocultador: function (T, U, V) {
var W = this, X = g(T && T.vg), Y = g(T && T.filtros), Z = {};
return function (_) {
_ = _ || {};
var $ = c(_.tipo), aa = Z[$] || (Z[$] = W.categoriaDe($, U));
if (g(X[aa]).visivel === false) return true;
if (V) {
var ba = _.expressID != null ? c(_.mid) + ":" + _.expressID : "", ca = ba ? V(ba) : null;
if (ca && g(Y[ca]).visivel === false) return true;
}
return false;
};
},
materialDe: null,
_semTemp: 0,
_convForcada: false,
semTemporario: function (T) {
var U = null; try { var V = a.BIM; U = V && V.selOcSuspender ? V.selOcSuspender() : null; } catch (W) { U = null; }
this._semTemp++;
try { return T(); } finally { this._semTemp--; if (U) { try { U(); } catch (W) { } } }
},
temporarioAtivo: function () {
var T = a.BimSelInst; if (!T) return false;
try { return !!((T.meioTom && T.meioTom().length) || (T.revelando && T.revelando()) || (T.ocultos && T.ocultos().length)); } catch (U) { return false; }
},
classificar: function (T, U, V, W) {
var X = this, Y = {}, Z = {}, _ = typeof this.materialDe === "function" ? this.materialDe : null, $ = this._fundoDeDisciplina(U), aa = this._ocultaDeDisciplina(U), ba = this._convForcada || (U && U.convencao) ? null : this._faseDe(U);
var ca = this._semTemp > 0;
var da = null; try { da = !ca && a.BimSelInst && a.BimSelInst.revelando && a.BimSelInst.revelando() ? a.BimSelInst.ocultosMapa() : null; } catch (oa) { da = null; }
var ea = null; try { ea = !ca && a.BimSelInst && a.BimSelInst.meioTomMapa ? a.BimSelInst.meioTomMapa() : null; if (ea && !Object.keys(ea).length) ea = null; } catch (oa) { ea = null; }
var fa = {};
var ga = U && U.id ? this.realceNaTela(U.id) : null, ha = ga !== "estrutural" && !!this._foraDaArq(U, ga); if (ha) $ = null;
function ia(oa) {
var pa = oa && oa.inst && oa.inst.k ? oa.inst : null;
var qa = oa ? c(oa.t) + "\u0001" + (oa.u == null ? "" : oa.u) + "\u0001" + (pa ? (pa.fundo ? "f:" : "i:") + pa.k : "") : "\u0002";
var ra = fa[qa]; if (ra !== undefined) return ra;
return (fa[qa] = ja(oa));
}
function ja(oa) {
oa = oa || {};
var pa = c(oa.t), qa = Z[pa] || (Z[pa] = X.categoriaDe(pa, V)), ra = W && oa.u ? W(oa.u) : null;
var sa = ga && oa.inst && /(^|:)eletrica(:|$)/.test(c(oa.inst.k)) ? "IFCCABLECARRIERSEGMENT" : pa, ta = $ ? $(sa, oa.u) : false;
var ua = aa ? aa(pa, oa.u) : false; if (ua) ta = false;
if (ta && X.estiloCategoria(qa, U, V, ra ? g(U.filtros)[ra] : null).meioTom) ta = false;
var va = null; if (_ && oa.u) { try { va = _(oa.u); } catch (Aa) { va = null; } }
var wa = oa.inst && oa.inst.k ? oa.inst : null;
var xa = ba && oa.u != null ? ba(oa.u) : null, ya = "";
if (xa) ya = !xa.visivel ? "|fhide" : xa.meioTom ? "|fmt" : (xa.linha && xa.linha !== "continua") || xa.opacidade < 1 ? "|fdem" : "";
if (da && oa.u != null && da[oa.u]) ya = "|rev";
else if (ea && oa.u != null && ea[oa.u] && ya !== "|fhide") ya = "|ctx";
var za = qa + (ra ? "|" + ra : "") + (ua ? "|doculto" : ta ? "|dfundo" : "") + (va ? "|mat:" + va.id : "") + ya + (wa ? (wa.fundo ? "|fundo:" : "|inst:") + wa.k : "");
if (!Y[za]) {
Y[za] = X.estiloCategoria(qa, U, V, ra ? g(U.filtros)[ra] : null);
if (va && va.preench) { Y[za].preench = va.preench; if (va.cor) Y[za].corPreench = va.cor; }
if (wa) {
if (wa.pena) Y[za].proj = Y[za].corte = wa.pena; if (wa.cor) Y[za].cor = wa.cor; if (wa.padrao) Y[za].padrao = wa.padrao;
if (wa.meioTom && !ha && !(U && U.detalhe)) Y[za].meioTom = true;
if (wa.oculto) Y[za].oculto = true;
if (wa.preench) { Y[za].preench = wa.preench; if (wa.corPreench) Y[za].corPreench = wa.corPreench; }
}
if (ya === "|rev") { Y[za].cor = "#c2185b"; Y[za].meioTom = false; Y[za].visivel = true; Y[za].padrao = "continua"; Y[za].proj = Math.max(Y[za].proj, 5); Y[za].corte = Math.max(Y[za].corte, 6); }
else if (ya === "|ctx") Y[za].meioTom = true;
else if (ya === "|fhide") Y[za].visivel = false;
else if (ya === "|fmt") Y[za].meioTom = true;
else if (ya === "|fdem") { Y[za].padrao = "demolido"; Y[za].transp = Math.max(1, Math.min(95, Math.round((1 - (xa.opacidade || 1)) * 100))); }
if (ta) Y[za].meioTom = true;
if (ua) Y[za].visivel = false;
}
return za;
}
b(T && T.cortes).forEach(function (oa) { oa.k = ia({ t: oa.t, u: oa.u, inst: oa.inst }); });
var ka = [], la = b(T && T.linhasUd), ma = U && U.semVigaPiso && !(ga === "estrutural") ? "OST_StructuralFraming" : null, na = ma + "|doculto";
if (ma) { Y[na] = this.estiloCategoria(ma, U, V, null); Y[na].visivel = false; }
b(T && T.linhas).forEach(function (oa, pa) { var qa = la[pa]; if (ma && qa && (Z[c(qa.t)] || (Z[c(qa.t)] = X.categoriaDe(c(qa.t), V))) === ma) { ka.push(na); return; } ka.push(ia(qa ? { t: qa.t, u: qa.u, inst: qa.inst } : null)); });
if (T) T.linhasK = ka;
b(T && T.portas).forEach(function (oa) { if (oa) oa.k = ia({ t: oa.t || "IFCDOOR", u: oa.u }); });
b(T && T.escadas).forEach(function (oa) { if (oa) oa.k = ia({ t: oa.t || "IFCSTAIR", u: oa.u }); });
if (!Y._) Y._ = this.estiloCategoria("OST_GenericModel", U, V, null);
return Y;
},
pacoteDesenho: function (T, U, V) {
var W = V || this.dados(), X = W.estilos.padroesLinha;
try {
var Y = a.BimAnotP7, Z = a.BIM, _ = Z && Z.editarEstado ? Z.editarEstado() : null;
if (Y && Y.padroesLinha && _ && _.estado) {
X = i({}, X);
Y.padroesLinha(_.estado).forEach(function (ca) { if (ca && ca.id && !X[ca.id]) X[ca.id] = { nome: ca.nome, mm: b(ca.mm).slice() }; });
}
} catch (ca) { }
var $ = a.FolhaNorma, aa = a.BimFolhaUI, ba = $ && aa && aa.normaDaObra && aa.normaDaObra() ? $.penasNaNorma(W.penas) : W.penas;
return { escala: T.escala, nivelDetalhe: T.nivelDetalhe, penas: ba, padroes: X, preenchimentos: W.estilos.preenchimentos, estilos: U || {} };
},
_faseDe: function (T) {
var U = a.BimFases, V = a.BIM;
if (!T || !T.fase || !U || !U.graficosModelo) return null;
var W = null; try { W = V && V.editarEstado ? V.editarEstado().estado : null; } catch (Z) { W = null; }
if (!W) return null;
var X = {}; try { if (a.BimP10UI && a.BimP10UI.deps) X = a.BimP10UI.deps(); } catch (Z) { X = {}; }
var Y = null; try { Y = U.graficosModelo(W, T.fase, T.filtroFase || "tudo", X); } catch (Z) { Y = null; }
if (!Y || !Y.porId) return null;
return function (Z) { var _ = Y.porId[String(Z == null ? "" : Z).replace(/^edit:/, "")]; return _ || null; };
},
posAnotacao: function (T, U) {
if (!U) return U;
var V = null; try { V = this.estado().vistas[T]; } catch (ba) { V = null; }
if (!V) return U;
var W = this.efetivo(V, this.estado()), X = g(W.anot), Y = s(), Z = !!(Y && c(W.estilo));
if (Z && U.ambientes && U.ambientes.paginacao && !Y.paginacaoVisivel(W)) delete U.ambientes.paginacao;
if (Z && U.ambientes && U.ambientes.acab && !Y.paraDesenho(W)) delete U.ambientes.acab;
if (Z && Y.soArquitetura && Y.soArquitetura(W)) {
var _ = this.realceNaTela(T), $ = function (ba) { ba = c(ba); return _ === "coordenacao" || (ba === "eletrica" ? "eletrica" : (ba === "ar" || ba === "frigorigeno" || ba === "dreno" ? "mecanica" : "hidraulica")) === _; };
if (!_ || _ === "arquitetura" || _ === "estrutural") { delete U.inst; delete U.instImagens; }
else {
if (U.inst) U.inst = i({}, U.inst, { linhas: b(U.inst.linhas).filter(function (ba) { return ba && $(ba.sistema); }), simbolos: b(U.inst.simbolos).filter(function (ba) { return ba && $(ba.sistema); }) });
if (_ !== "coordenacao" && U.instImagens) U.instImagens = U.instImagens.filter(function (ba) { return !(ba && ba.fundo); });
}
if (_ !== "eletrica") delete U.eleRef;
}
if (W.detalhe) { U.eixos = []; U.cotasModelo = []; U.niveis = []; U.anotacao = null; delete U.ambientes; }
if (X.eixos === false) U.eixos = [];
if (X.etiquetas === false) U.anotacao = null;
if (X.cotas === false) U.cotasModelo = [];
if (X.niveis === false && Array.isArray(U.niveis)) U.niveis = [];
var aa = U.anotP7;
if (aa && Array.isArray(aa.itens)) {
aa.itens = aa.itens.filter(function (ba) {
var ca = ba && ba.it && ba.it.tipo;
if (X.cotas === false && ca === "cota") return false;
if (X.textos === false && (ca === "texto" || ca === "notaChave")) return false;
if (X.niveis === false && ca === "nivelCota") return false;
return true;
});
}
return U;
},
recortar: function (T, U) {
if (!T || !U) return T;
var V = Math.min(U.x0, U.x1), W = Math.max(U.x0, U.x1), X = Math.min(U.y0, U.y1), Y = Math.max(U.y0, U.y1);
if (!(W - V > 1e-6) || !(Y - X > 1e-6)) return T;
var Z = [], _ = ["linhasK", "linhasUd", "linhasIfc", "linhasCor"].filter(function (fa) { return Array.isArray(T[fa]); }), $ = {}, aa = [];
_.forEach(function (fa) { $[fa] = []; });
b(T.linhas).forEach(function (fa, ga) {
var ha = R._clipSeg(fa[0], fa[1], fa[2], fa[3], V, X, W, Y); if (!ha) return;
Z.push(ha); _.forEach(function (ia) { $[ia].push(T[ia][ga]); });
});
function ba(fa, ga, ha, ia) {
var ja = {}; Object.keys(fa).forEach(function (ka) { if (ka !== "arcos") ja[ka] = fa[ka]; });
ja.pts = ga; ja.fechado = ha; if (ia) ja[ia] = true;
return ja;
}
var ca = 1e-7;
function da(fa, ga) {
return (Math.abs(fa[0] - V) < ca && Math.abs(ga[0] - V) < ca) || (Math.abs(fa[0] - W) < ca && Math.abs(ga[0] - W) < ca) ||
(Math.abs(fa[1] - X) < ca && Math.abs(ga[1] - X) < ca) || (Math.abs(fa[1] - Y) < ca && Math.abs(ga[1] - Y) < ca);
}
b(T.cortes).forEach(function (fa) {
var ga = b(fa.pts);
if (!fa.fechado) {
for (var ha = 0; ha + 1 < ga.length; ha++) {
var ia = R._clipSeg(ga[ha][0], ga[ha][1], ga[ha + 1][0], ga[ha + 1][1], V, X, W, Y);
if (ia) aa.push(ba(fa, [[ia[0], ia[1]], [ia[2], ia[3]]], false));
}
return;
}
var ja = R._clipPoly(ga, V, X, W, Y);
if (ja.length < 3) return;
var ka = ga.every(function (pa) { return pa[0] >= V - ca && pa[0] <= W + ca && pa[1] >= X - ca && pa[1] <= Y + ca; });
if (ka) { aa.push(fa); return; }
aa.push(ba(fa, ja, true, "semContorno"));
var la = null;
for (var ma = 0; ma < ja.length; ma++) {
var na = ja[ma], oa = ja[(ma + 1) % ja.length];
if (da(na, oa)) { if (la) { aa.push(ba(fa, la, false, "doRecorte")); la = null; } continue; }
if (!la) la = [na.slice()];
la.push(oa.slice());
}
if (la) aa.push(ba(fa, la, false, "doRecorte"));
});
var ea = {}; Object.keys(T).forEach(function (fa) { ea[fa] = T[fa]; });
ea.linhas = Z; ea.cortes = aa;
if (T.instImagens) {
ea.instImagens = b(T.instImagens).filter(function (fa) {
var ga = (+fa.ang || 0) * Math.PI / 180, ha = Math.cos(ga), ia = Math.sin(ga), ja = [Infinity, Infinity, -Infinity, -Infinity];
[[fa.x, fa.y], [fa.x + fa.w, fa.y], [fa.x, fa.y + fa.h], [fa.x + fa.w, fa.y + fa.h]].forEach(function (ka) { var la = ka[0] * ha - ka[1] * ia, ma = ka[0] * ia + ka[1] * ha; ja[0] = Math.min(ja[0], la); ja[1] = Math.min(ja[1], ma); ja[2] = Math.max(ja[2], la); ja[3] = Math.max(ja[3], ma); });
return ja[2] >= V && ja[0] <= W && ja[3] >= X && ja[1] <= Y;
});
ea.instClip = [V, X, W, Y];
}
if (T.acima) ea.acima = b(T.acima).map(function (fa) {
if (!fa) return null;
var ga = {}; Object.keys(fa).forEach(function (ia) { ga[ia] = fa[ia]; });
if (fa.segs) {
ga.segs = b(fa.segs).map(function (ia) { return R._clipSeg(ia[0], ia[1], ia[2], ia[3], V, X, W, Y); }).filter(Boolean);
return ga.segs.length ? ga : null;
}
var ha = b(fa.pts); if (ha.length < 3) return null;
ga.pts = R._clipPoly(ha, V, X, W, Y);
if (ga.pts.length < 3) return null;
if (ga.eixo && !(ga.eixo.cx >= V && ga.eixo.cx <= W && ga.eixo.cy >= X && ga.eixo.cy <= Y)) ga.eixo = null;
return ga;
}).filter(Boolean);
_.forEach(function (fa) { ea[fa] = $[fa]; });
if (T.portas) ea.portas = b(T.portas).filter(function (fa) {
var ga = fa && fa.arcos && fa.arcos[0] ? fa.arcos[0].c : (fa && fa.folhas && fa.folhas[0] ? fa.folhas[0][0] : null);
return !!ga && ga[0] >= V - ca && ga[0] <= W + ca && ga[1] >= X - ca && ga[1] <= Y + ca;
});
if (T.escadas) ea.escadas = b(T.escadas).map(function (fa) {
if (!fa) return null;
var ga = {}, ha = function (ia, ja) { return ia >= V - ca && ia <= W + ca && ja >= X - ca && ja <= Y + ca; }; Object.keys(fa).forEach(function (ia) { ga[ia] = fa[ia]; });
["trac", "corte", "eixo"].forEach(function (ia) { ga[ia] = b(fa[ia]).map(function (ja) { return R._clipSeg(ja[0], ja[1], ja[2], ja[3], V, X, W, Y); }).filter(Boolean); });
ga.numeros = b(fa.numeros).filter(function (ia) { return ha(ia.x, ia.y); });
if (fa.inicio && !ha(fa.inicio[0], fa.inicio[1])) ga.inicio = null; if (fa.seta && !ha(fa.seta[0], fa.seta[1])) ga.seta = null; if (fa.palavra && !ha(fa.palavra.x, fa.palavra.y)) ga.palavra = null;
return ga.numeros.length || ga.eixo.length || ga.trac.length ? ga : null;
}).filter(Boolean);
return ea;
},
_clipSeg: function (T, U, V, W, X, Y, Z, _) {
var $ = 0, aa = 1, ba = V - T, ca = W - U, da = [-ba, ba, -ca, ca], ea = [T - X, Z - T, U - Y, _ - U];
for (var fa = 0; fa < 4; fa++) {
if (Math.abs(da[fa]) < 1e-15) { if (ea[fa] < 0) return null; continue; }
var ga = ea[fa] / da[fa];
if (da[fa] < 0) { if (ga > aa) return null; if (ga > $) $ = ga; } else { if (ga < $) return null; if (ga < aa) aa = ga; }
}
if (aa - $ < 1e-12) return null;
return [T + ba * $, U + ca * $, T + ba * aa, U + ca * aa];
},
_clipPoly: function (T, U, V, W, X) {
var Y = [
{ dentro: function (_) { return _[0] >= U; }, cruza: function (_, $) { var aa = (U - _[0]) / ($[0] - _[0]); return [U, _[1] + ($[1] - _[1]) * aa]; } },
{ dentro: function (_) { return _[0] <= W; }, cruza: function (_, $) { var aa = (W - _[0]) / ($[0] - _[0]); return [W, _[1] + ($[1] - _[1]) * aa]; } },
{ dentro: function (_) { return _[1] >= V; }, cruza: function (_, $) { var aa = (V - _[1]) / ($[1] - _[1]); return [_[0] + ($[0] - _[0]) * aa, V]; } },
{ dentro: function (_) { return _[1] <= X; }, cruza: function (_, $) { var aa = (X - _[1]) / ($[1] - _[1]); return [_[0] + ($[0] - _[0]) * aa, X]; } }
];
var Z = T.map(function (_) { return [_[0], _[1]]; });
Y.forEach(function (_) {
var $ = Z; Z = [];
for (var aa = 0; aa < $.length; aa++) {
var ba = $[(aa - 1 + $.length) % $.length], ca = $[aa];
if (_.dentro(ca)) { if (!_.dentro(ba)) Z.push(_.cruza(ba, ca)); Z.push(ca); }
else if (_.dentro(ba)) Z.push(_.cruza(ba, ca));
}
});
return Z;
},
raioAteCorte: function (T, U, V) {
var W = Infinity, X = V[0], Y = V[1];
b(T).forEach(function (Z) {
var _ = b(Z.pts), $ = _.length, aa = Z.fechado ? $ : $ - 1;
for (var ba = 0; ba < aa; ba++) {
var ca = _[ba], da = _[(ba + 1) % $], ea = da[0] - ca[0], fa = da[1] - ca[1], ga = X * fa - Y * ea;
if (Math.abs(ga) < 1e-12) continue;
var ha = ((ca[0] - U[0]) * fa - (ca[1] - U[1]) * ea) / ga, ia = ((ca[0] - U[0]) * Y - (ca[1] - U[1]) * X) / ga;
if (ha > 1e-6 && ia >= -1e-9 && ia <= 1 + 1e-9 && ha < W) W = ha;
}
});
return W;
},
nomeUnico: function (T, U, V, W) {
var X = {};
Object.keys(g(T && T.vistas)).forEach(function ($) { if ($ !== V) X[c(T.vistas[$].nome).toLowerCase()] = 1; });
b(W).forEach(function ($) { X[c($).toLowerCase()] = 1; });
var Y = c(U).trim() || "Vista", Z = Y, _ = 1;
while (X[Z.toLowerCase()]) Z = Y + " " + (++_);
return Z;
},
renomear: function (T, U, V, W) {
var X = g(T && T.vistas)[U], Y = c(V).trim();
if (!X) return { ok: false, erro: "Vista não encontrada." };
if (!Y) return { ok: false, erro: "O nome da vista não pode ficar vazio." };
if (Y.length > 120) Y = Y.slice(0, 120);
var Z = Y.toLowerCase(), _ = Object.keys(T.vistas).some(function ($) { return $ !== U && c(T.vistas[$].nome).toLowerCase() === Z; }) ||
b(W).some(function ($) { return c($).toLowerCase() === Z; });
if (_) return { ok: false, erro: "Já existe uma vista chamada “" + Y + "”. Os nomes das vistas não se repetem." };
X.nome = Y;
return { ok: true, nome: Y };
},
duplicar: function (T, U, V, W) {
var X = this.normVista(f(U));
X.id = V;
var Y = c(U.nome) || x[X.tipo], Z = 1, _ = Y + " Cópia " + Z;
var $ = {}; Object.keys(g(T.vistas)).forEach(function (aa) { $[c(T.vistas[aa].nome).toLowerCase()] = 1; });
b(W).forEach(function (aa) { $[c(aa).toLowerCase()] = 1; });
while ($[_.toLowerCase()]) _ = Y + " Cópia " + (++Z);
X.nome = _;
if (X.tipo === "corte") X.marca = null;
return X;
},
novoId: function () { return "d2v-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36); },
TIPOS_PLANTA: [
{ id: "planta", rotulo: "Planta de piso", tipo: "planta", modelo: "ra-planta-arq", nome: "Planta de piso" },
{ id: "estrutural", rotulo: "Planta estrutural (fôrma)", tipo: "estrutural", modelo: "ra-planta-estrutural", nome: "Planta estrutural" },
{ id: "forro", rotulo: "Planta de forro", tipo: "forro", modelo: "ra-planta-forro", nome: "Planta de forro" },
{ id: "fundacao", rotulo: "Planta de fundação", tipo: "estrutural", modelo: "ra-planta-fundacao", nome: "Planta de fundação" },
{ id: "cobertura", rotulo: "Planta de cobertura", tipo: "planta", modelo: "ra-planta-cobertura", nome: "Planta de cobertura" }
].concat((r() ? r().KITS : []).filter(function (T) { return T.tipo === "planta"; }).map(function (T) { return { id: T.id, rotulo: T.nome, tipo: "planta", modelo: T.modelo, nome: T.nome }; })),
MARCA_NIVEL: "{nível}",
tipoPlanta: function (T) { return this.TIPOS_PLANTA.filter(function (U) { return U.id === T; })[0] || null; },
tipoPlantaDe: function (T) {
T = g(T);
if (T.tipo === "estrutural" && T.modeloId === "ra-planta-fundacao") return "fundacao";
if (T.tipo === "planta" && T.modeloId === "ra-planta-cobertura") return "cobertura";
if (T.tipo === "planta" && T.modeloId && r()) { var U = r().kitDaVista("", T); if (U) return U; }
return y[T.tipo] ? T.tipo : null;
},
nomePlanta: function (T, U) {
var V = c(T).trim() || "Planta";
return V.indexOf(this.MARCA_NIVEL) >= 0 ? V.split(this.MARCA_NIVEL).join(c(U)) : V;
},
planejarPlantas: function (T, U, V) {
U = g(U);
var W = this, X = this.tipoPlanta(U.tipoId);
if (!X) return { ok: false, erro: "Escolha o tipo de planta." };
var Y = {}; b(U.nivelIds).forEach(function (ea) { Y[String(ea)] = 1; });
var Z = b(U.niveis).filter(function (ea) { return ea && Y[String(ea.id)]; });
if (!Z.length) return { ok: false, erro: "Marque pelo menos um nível." };
var _ = U.modeloId === undefined ? X.modelo : (U.modeloId ? c(U.modeloId) : null);
if (_ && !this.modelo(T, _)) return { ok: false, erro: "Modelo de vista não encontrado." };
var $ = _ ? this.modelo(T, _) : null;
var aa = Math.max(1, Math.round(e(U.escala, 50)));
if ($ && $.campos && $.campos.escala && $.valores && $.valores.escala) aa = $.valores.escala;
var ba = {};
Object.keys(g(T && T.vistas)).forEach(function (ea) { ba[c(T.vistas[ea].nome).toLowerCase()] = 1; });
b(V).forEach(function (ea) { ba[c(ea).toLowerCase()] = 1; });
var ca = c(U.nome).trim() || (X.nome + " — " + this.MARCA_NIVEL);
var da = Z.map(function (ea) {
var fa = W.nomePlanta(ca, ea.nome).slice(0, 110), ga = fa, ha = 1;
while (ba[ga.toLowerCase()]) ga = fa + " (" + (++ha) + ")";
ba[ga.toLowerCase()] = 1;
var ia = null;
Object.keys(g(T && T.vistas)).forEach(function (ja) {
var ka = T.vistas[ja];
if (!ia && ka && ka.tipo === X.tipo && String(ka.nivelId) === String(ea.id) && (ka.modeloId || null) === _) ia = ka.nome;
});
return { nivelId: String(ea.id), nivelNome: ea.nome, tipo: X.tipo, tipoId: X.id, modeloId: _, escala: aa, nome: ga, repetida: ga !== fa, igual: ia };
});
return { ok: true, itens: da, tipo: X, modeloId: _, escala: aa };
},
trocarTipoPlanta: function (T, U, V, W) {
var X = g(T && T.vistas)[U], Y = this.tipoPlanta(V);
if (!X || !y[X.tipo]) return { ok: false, erro: "Só as plantas trocam de tipo." };
if (!Y) return { ok: false, erro: "Tipo de planta desconhecido." };
var Z = this.tipoPlanta(this.tipoPlantaDe(X));
if (Z && Z.id === Y.id) return { ok: true, msg: "A vista já é " + Y.rotulo + "." };
if ((X.tipo === "forro") !== (Y.tipo === "forro")) X.faixa = f(F[Y.tipo]);
if (X.modeloId && Z && X.modeloId === Z.modelo) X.modeloId = Y.modelo;
else if (Y.id === "fundacao" || (r() && Y.tipo === "planta" && r().kit(Y.id))) X.modeloId = Y.modelo;
X.tipo = Y.tipo; delete X.convencao;
X.disciplina = Y.tipo === "estrutural" ? "estrutural" : "arquitetura";
var _ = this.TIPOS_PLANTA.concat([{ nome: "Planta baixa" }]).filter(function (ba) { return c(X.nome).indexOf(ba.nome + " — ") === 0; })[0];
if (_) {
var $ = Y.nome + c(X.nome).slice(_.nome.length), aa = this.renomear(T, U, $, W);
if (!aa.ok) this.renomear(T, U, this.nomeUnico(T, $, U, W), W);
}
return { ok: true, msg: "A vista agora é " + Y.rotulo + (X.modeloId ? ", com o modelo de vista “" + ((this.modelo(T, X.modeloId) || {}).nome || X.modeloId) + "”" : "") + "." };
},
trocarNivelPlanta: function (T, U, V, W, X) {
var Y = g(T && T.vistas)[U];
if (!Y || !y[Y.tipo]) return { ok: false, erro: "Só as plantas têm nível associado." };
var Z = b(W), _ = Z.filter(function (ea) { return String(ea.id) === String(V); })[0];
if (!_) return { ok: false, erro: "Nível não encontrado." };
var $ = Z.filter(function (ea) { return String(ea.id) === String(Y.nivelId); })[0];
Y.nivelId = String(_.id);
var aa = $ ? " — " + $.nome : null, ba = c(Y.nome);
if (aa && ba.length > aa.length && ba.slice(-aa.length) === aa) {
var ca = ba.slice(0, -aa.length) + " — " + _.nome, da = this.renomear(T, U, ca, X);
if (!da.ok) this.renomear(T, U, this.nomeUnico(T, ca, U, X), X);
}
return { ok: true, msg: "A planta agora corta o " + _.nome + "." };
},
GRUPOS: [
{ id: "g-plantas", tipos: { planta: 1 }, rotulo: "Plantas de piso", icone: "planta" },
{ id: "g-arquitetura", kit: "arquitetura", tipos: {}, rotulo: "Plantas de arquitetura", icone: "planta" },
{ id: "g-cd", kit: "cd", tipos: {}, rotulo: "Plantas de construir e demolir", icone: "construirDemolir" },
{ id: "g-forros", tipos: { forro: 1 }, rotulo: "Plantas de forro", icone: "planta" },
{ id: "g-estruturais", tipos: { estrutural: 1 }, rotulo: "Plantas estruturais", icone: "estrutura" },
{ id: "g-metalica", kit: "metalica", tipos: {}, rotulo: "Plantas de estrutura metálica", icone: "guindaste" },
{ id: "g-madeira", kit: "madeira", tipos: {}, rotulo: "Plantas de estrutura de madeira", icone: "estrutura" },
{ id: "g-hidro", kit: "hidro", tipos: {}, rotulo: "Plantas hidrossanitárias", icone: "link" },
{ id: "g-eletrica", kit: "eletrica", tipos: {}, rotulo: "Plantas elétricas", icone: "vento" },
{ id: "g-clima", kit: "clima", tipos: {}, rotulo: "Plantas de climatização", icone: "vento" },
{ id: "g-elevacoes", tipos: { elevacao: 1 }, so: "exterior", rotulo: "Elevações (Elevação da construção)", icone: "casa" },
{ id: "g-elevacoes-int", tipos: { elevacao: 1 }, so: "interior", rotulo: "Elevações (Elevação interior)", icone: "casa" },
{ id: "g-cortes", tipos: { corte: 1 }, rotulo: "Cortes (Corte da construção)", icone: "corte" },
{ id: "g-detalhes", tipos: { chamada: 1 }, rotulo: "Vistas de detalhe (Detalhe)", icone: "alvo" },
{ id: "g-desenhos", tipos: { desenho: 1 }, rotulo: "Vistas de desenho (Detalhe)", icone: "regua" }
],
arvoreVistas: function (T, U) {
var V = this;
function W(aa, ba) { try { return c(aa.nome).localeCompare(c(ba.nome), "pt-BR", { numeric: true, sensitivity: "base" }); } catch (ca) { return aa.nome < ba.nome ? -1 : 1; } }
function X(aa) { var ba = a.BimDisciplinas; return ba && ba.pontoVista ? ba.pontoVista(aa) : ""; }
function Y(aa) {
var ba = { id: "d2:" + aa.id, rotulo: aa.nome, icone: aa.icone || "planta", vistaId: aa.id }, ca = X(aa);
if (ca) ba.disc = ca;
if (aa.tipo === "planta" || aa.tipo === "corte") ba.arrastar = aa.id;
if (aa.nivelId != null && y[aa.tipo]) ba.nivelId = aa.nivelId;
return ba;
}
function Z(aa, ba) {
var ca = [];
V.GRUPOS.forEach(function (da) {
var ea = aa.filter(function (ka) { if (ka.detalhe) return da.id === "g-detalhes"; return (ka.kit && ka.tipo === "planta" ? da.kit === ka.kit : !da.kit && da.tipos[ka.tipo]) && (!da.so || (da.so === "interior") === !!ka.interior); }).sort(W);
if (!ea.length) return;
var fa;
if (U === "nivel" && (da.kit || da.tipos.planta || da.tipos.forro || da.tipos.estrutural)) {
var ga = {}, ha = [];
ea.forEach(function (ka) { var la = ka.nivel || "Sem nível"; if (!ga[la]) { ga[la] = []; ha.push(la); } ga[la].push(ka); });
fa = ha.map(function (ka) { return { id: ba + da.id + ":" + ka, rotulo: ka, icone: "niveis", n: ga[ka].length, filhos: ga[ka].map(Y) }; });
} else fa = ea.map(Y);
var ia = { id: ba + da.id, rotulo: da.rotulo, icone: da.icone, n: ea.length, filhos: fa };
var ja = X(ea[0]); if (ja && ea.every(function (ka) { return X(ka) === ja; })) ia.disc = ja;
if (da.kit || (ea.length && ea.every(function (ka) { return ka.auto; }))) ia.aberto = false;
ca.push(ia);
});
return ca;
}
if (U === "disciplina") {
var _ = {}, $ = [];
T.forEach(function (aa) { var ba = A[aa.disciplina] ? aa.disciplina : "arquitetura"; if (!_[ba]) { _[ba] = []; $.push(ba); } _[ba].push(aa); });
$.sort(function (aa, ba) { return Object.keys(A).indexOf(aa) - Object.keys(A).indexOf(ba); });
return $.map(function (aa) { return { id: "disc:" + aa, rotulo: A[aa], icone: "pasta", disc: X({ disciplina: aa }), n: _[aa].length, filhos: Z(_[aa], aa + ":") }; });
}
return Z(T, "");
},
_obra: "geral", _local: null, _normDe: null, _G: null,
configurar: function (T) {
T = T || {};
if (T.obraKey && String(T.obraKey) !== this._obra) { this._obra = String(T.obraKey); this._local = null; }
if (T.G) this._G = T.G;
if (typeof T.conjuntos === "function") this._conjuntos = T.conjuntos;
if (typeof T.elementos === "function") this._elementos = T.elementos;
},
_chave: function () { return w + this._obra; },
_norm: function (T) {
T = g(T);
if (!(e(T.v, 0) >= N)) {
T = i({}, T);
["vistas", "modelos", "estilosObj"].forEach(function (_) { var $ = {}; Object.keys(g(T[_])).forEach(function (aa) { $[aa] = Q(_, T[_][aa]); }); T[_] = $; });
}
var U = { v: N, vistas: {}, modelos: {}, estilosObj: {}, vg3d: {}, seq: g(T.seq) }, V = this;
try { var W = o(), X = W ? W.normEntrada(g(T.vg3d)["3d"]) : null; if (X) U.vg3d["3d"] = X; } catch (_) { }
var Y = q(g(T.visual).obra); if (Y) U.visual = { obra: Y };
Object.keys(g(T.estilosObj)).forEach(function (_) { var $ = V.normEstiloObj(T.estilosObj[_]); if ($ && /^[A-Za-z0-9_]+(\/[^\/]{1,60})?$/.test(_)) U.estilosObj[_] = $; });
Object.keys(g(T.vistas)).forEach(function (_) { U.vistas[_] = V.normVista(i({}, T.vistas[_], { id: _ })); });
Object.keys(g(T.modelos)).forEach(function (_) { if (!I[_]) U.modelos[_] = V.normModelo(i({}, T.modelos[_], { id: _ })); });
var Z = r(); if (Z) { U.auto = Z.normAuto(T.auto); Z.ligarGravar(U); }
return U;
},
_completando: false,
completarAuto: function (T) {
var U = r(), V = l(); if (!U || !V || this._completando || !this.ativo()) return null;
var W = []; try { W = V._cfg && V._cfg.niveis ? b(V._cfg.niveis()) : []; } catch (_) { W = []; }
if (!W.length) return null;
var X = this, Y = T || this.estado(), Z = V.estado();
this._completando = true;
try {
return U.completar(Y, W, function (_) { return X.normVista(_); }, {
escalaDe: function (_) { var $ = U.idNativa(_), aa = Y.vistas[$], ba = g(Z && Z.estilos)[$]; return (aa && aa.escala) || (ba && ba.escala) || 0; },
nomes: W.map(function (_) { return "Planta baixa — " + _.nome; })
});
} catch (_) { return null; } finally { this._completando = false; }
},
estado: function () {
var T = l(), U;
if (T && T.estado) U = T.estado();
else {
if (!this._local) { var V = null; try { V = JSON.parse((a.localStorage && a.localStorage.getItem(this._chave())) || "null"); } catch (W) { V = null; } this._local = { p6: V }; }
U = this._local;
}
if (!U.p6 || U.p6 !== this._normDe) { U.p6 = this._norm(U.p6); this._normDe = U.p6; this.completarAuto(U.p6); }
return U.p6;
},
gravar: function () {
var T = l();
if (T && T._gravar) { this.estado(); T._gravar(); return true; }
try { if (a.localStorage) a.localStorage.setItem(this._chave(), JSON.stringify(this.estado())); return true; }
catch (U) { u("Não consegui guardar as vistas neste aparelho (armazenamento cheio).", "erro"); return false; }
},
vistaObj: function (T, U) {
var V = this.estado(), W = V.vistas[T];
if (W) return W;
if (!/^d2[pc]-/.test(c(T))) return null;
var X = /^d2p-/.test(T) ? "planta" : "corte", Y = l(), Z = null;
try { Z = Y && Y.estado ? Y.estado().estilos[T] : null; } catch (_) { Z = null; }
W = this.normVista(i(this.vistaPadrao(X), { id: T, nome: "", nivelId: U && U.nivel ? U.nivel.id : null, faixa: null }, Z && Z.escala ? { escala: Z.escala } : {}));
V.vistas[T] = W;
return W;
},
_nomesNativos: function () {
var T = l(), U = [];
try { if (T) { T.niveis().forEach(function (V) { U.push("Planta baixa — " + V.nome); }); T.cortes().forEach(function (V) { U.push("Corte " + V.letra); }); } } catch (V) {}
return U;
},
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && k() && l()); } catch (T) { return false; } },
nomear: function (T, U) {
if (!U) return U;
var V = this.estado().vistas[T];
if (V && V.nome) U.nome = V.nome;
return U;
},
sobreporEstilo: function (T, U) {
var V = this.estado().vistas[T], W = s();
if (!V) return U;
var X = this.efetivo(V, this.estado());
U.escala = X.escala;
if (W) { var Y = c(X.estilo) ? W.paraDesenho(X) : ""; if (Y) U.estiloVista = Y; else delete U.estiloVista; if (c(X.estilo)) U.estiloEscolhido = true; else delete U.estiloEscolhido; }
if (X.convencao && y[V.tipo]) { U.convencao = X.convencao; delete U.corCotas; }
if (V.tipo === "desenho") { U.cotas = false; U.niveis = false; U.marcasCorte = false; }
if (g(X.anot).cotas === false) U.cotas = false;
if (g(X.anot).niveis === false) U.niveis = false;
return U;
},
visualDe: function (T, U) {
var V = this.estado(), W = g(g(V.visual).obra), X = T != null ? V.vistas[T] : null, Y, Z;
if (X && X.depId && V.vistas[X.depId]) X = V.vistas[X.depId];
Y = X && !U && X.visual; if (Y) return this._visualOk(Y, W);
Z = X ? this._discEscolhida(X, V) : "";
return Z && Z !== "coordenacao" ? this.visualDaDisciplina(Z) : this._visualOk(W.id, W);
},
_visualOk: function (T, U) { var V = p(); return T && T !== "nenhum" && V && V.existe(T) ? { id: T, cotas: U.cotas === "sim" ? true : U.cotas === "nao" ? false : undefined } : null; },
visualDaDisciplina: function (T) {
var U = g(g(this.estado().visual).obra), V = p(), W = V && U.id && !V.disciplina(U.id) ? U.id : U.geral;
return this._visualOk(U[T === "hidraulica" || T === "eletrica" ? T : ""] || W, U);
},
_discEscolhida: function (T, U) { var V = T.modeloId ? this.modelo(U, T.modeloId) : null; if (V && g(V.campos).disciplina && g(V.valores).disciplina) return V.valores.disciplina; return T.discExp === true ? c(T.disciplina) : ""; },
vestirVisual: function (T, U) {
var V = this.visualDe(T), W = this.estado().vistas[T], X = W ? W.tipo : /^d2[ce]-/.test(c(T)) ? "corte" : "planta";
if (!V || X === "desenho" || (W && W.detalhe)) return U;
var Y = i({}, U); delete Y.visualTudo; Y.visual = V.id; Y.visualTipo = X === "elevacao" || /^d2e-/.test(c(T)) ? "elevacao" : X === "corte" ? "corte" : "planta"; if (V.cotas !== undefined) Y.visualCotas = V.cotas; if (this.realceNaTela(T)) Y.visualTudo = true;
return Y;
},
escolherVisual: function (T, U, V) {
var W = p(), X = this.estado(), Y = this, Z = W ? W.nome(T) : ""; if (!W || (T && !W.existe(T))) return false;
if (U) {
var _ = l(), $ = this.vistaObj(U, _ && _.def ? _.def(U) : null); if (!$) return false;
if ($.depId && X.vistas[$.depId]) { U = $.depId; $ = X.vistas[U]; }
this.mutar("Modelo de vista: " + Z, [{ a: "vistas", k: U }], function () { var da = g(g(X.visual).obra); if (T && T !== da.id) $.visual = T; else if (!T && da.id) $.visual = "nenhum"; else delete $.visual; });
} else {
var aa = T ? W.disciplina(T) : V && V !== "geral" ? V : "", ba = Object.keys(X.vistas).filter(function (da) { var ea; if (!X.vistas[da].visual) return false; if (!aa) return true; ea = Y._discEscolhida(X.vistas[da], X); return !ea || ea === "coordenacao" || ea === aa; }).slice(0, 190);
this.mutar("Modelo de vista: " + Z, [{ a: "visual", k: "obra" }].concat(ba.map(function (da) { return { a: "vistas", k: da }; })), function () {
if (!X.visual) X.visual = {};
var da = g(X.visual.obra), ea = da.id && !W.disciplina(da.id) ? da.id : da.geral, fa = T || V ? { id: T, geral: ea, hidraulica: da.hidraulica, eletrica: da.eletrica, cotas: da.cotas } : {}, ga;
if (!T && V) { delete fa[V]; fa.id = da.id && (W.disciplina(da.id) || "geral") !== V ? da.id : fa.geral || ""; }
ga = q(fa); if (ga) X.visual.obra = ga; else delete X.visual.obra;
ba.forEach(function (ha) { delete X.vistas[ha].visual; });
});
}
if (T) try { if (a.BimFocoUI && a.BimFocoUI.modeloEscolhido) a.BimFocoUI.modeloEscolhido(); } catch (da) { }
var ca = T ? W.disciplina(T) : V && V !== "geral" ? V : "";
this._visualMudou(); t("Modelo de vista: " + Z + (U ? " (só nesta vista)" : ca ? " no 3D, na coordenação, nas vistas e nas folhas de " + (ca === "eletrica" ? "elétrica" : "hidrossanitário") : " no projeto inteiro") + ". Folha já gerada em imagem muda quando for gerada de novo. Ctrl+Z desfaz."); return true;
},
cotasVisual: function (T) {
var U = this.estado(); if (!g(U.visual).obra) return false;
this.mutar("Cotas e níveis do modelo de vista", [{ a: "visual", k: "obra" }], function () { var V = i({}, U.visual.obra); if (T === "sim" || T === "nao") V.cotas = T; else delete V.cotas; U.visual.obra = V; });
this._visualMudou(); return true;
},
_visualMudou: function () { try { if (a.BimFocoUI && a.BimFocoUI._pintarCaixa) a.BimFocoUI._pintarCaixa(); } catch (T) { } this._redesenharAbertas(true); try { if (a.BimVisualUI && a.BimVisualUI.aplicar3d) a.BimVisualUI.aplicar3d(); } catch (T) { } try { if (a.BimFolhaUI && a.BimFolhaUI.visualMudou) a.BimFolhaUI.visualMudou(); } catch (T) { } },
_filtroDe: function (T) {
var U = Object.keys(g(T.filtros)); if (!U.length || (!this._conjuntos && !a.BimInstPadrao)) return null;
var V = {}, W = [];
try { W = this._conjuntos ? b(this._conjuntos()) : []; } catch (Z) { W = []; }
try { if (a.BimInstPadrao && a.BimInstPadrao.conjuntos) W = W.concat(a.BimInstPadrao.conjuntos()); } catch (Z) { }
var X = []; try { X = this._elementos ? b(this._elementos()) : []; } catch (Z) { X = []; }
var Y = a.BimSet;
U.forEach(function (Z) {
var _ = W.filter(function (ba) { return ba && ba.id === Z; })[0]; if (!_ || !Y || !Y.resolver) return;
var $ = null; try { $ = Y.resolver(_, X); } catch (ba) { $ = null; }
var aa = {}; b($ && $.chaves).forEach(function (ba) { aa[ba] = 1; });
X.forEach(function (ba) { if (ba && aa[ba.chave] && ba.uid && !V[ba.uid]) V[ba.uid] = Z; });
});
return function (Z) { return V[Z] || null; };
},
defExtracao: function (T) {
var U = this.estado().vistas[T] || this.vistaPadrao(/^d2c-/.test(c(T)) ? "corte" : "planta");
var V = this._efTela(this.efetivo(U, this.estado())), W = this.dados();
return { p6Tag: true, p6Ocultar: this.ocultador(V, W.estilos, this._filtroDe(V)), p6Aramado: V.estiloVisual === "aramado", nivelInst: V.nivelDetalhe, escalaInst: V.escala, semJuntaPiso: V.semVigaPiso === true };
},
_semRegistro: function (T) {
var U = this.estado(), V = g(g(U.visual).obra).id;
if (!V || !p() || !p().existe(V)) return this.efetivo(this.vistaPadrao("planta"), U);
return this.efetivo(this.vistaPadrao(/^d2c-/.test(c(T)) ? "corte" : "planta"), U);
},
disciplinaDaFolha: function (T) {
var U = a.BimFoco; if (!U || !U.daVista) return "";
var V = null; try { V = this.estado().vistas[T] || null; } catch (Y) { V = null; }
var W = V ? this.efetivo(V, this.estado()) : this._semRegistro(T), X = W.discExp === true || !!(W.travados && W.travados.disciplina);
if (!X || !W.disciplina || U.daVista(W.disciplina) === "coordenacao") return "";
return W.disciplina;
},
fundoDeSistema: function (T, U, V) {
var W = a.BimFoco; if (!W || !W.fundoNaVista) return null;
var X = null; try { X = this.estado().vistas[T] || null; } catch (aa) { X = null; }
var Y = X ? this.efetivo(X, this.estado()) : this._semRegistro(T);
if (U && !(Y.discExp === true || (Y.travados && Y.travados.disciplina))) return null;
var Z = U ? null : this.realceNaTela(T);
var _ = Z || Y.disciplina; if (!_ || W.daVista(_) === "coordenacao") return null;
if (Y.detalhe && !Z && (V || "fundoNaVista") === "fundoNaVista") return null;
if (V === "ocultaNaVista" && this._foraDaArq(Y, Z)) return function () { return true; };
if (Z && V === "ocultaNaVista") return null;
var $ = W[V || "fundoNaVista"]; if (!$) return null;
if (V === "ocultaNaVista" && !(W.OCULTA_EM && W.OCULTA_EM[W.daVista(_)])) return null;
return function (aa) {
var ba = c(aa), ca = ba === "eletrica" ? "eletrica" : (ba === "ar" || ba === "frigorigeno" || ba === "dreno" ? "climatizacao" : "hidrossanitario");
return $(_, "", ca);
};
},
instLeve: function (T) {
var U = a.BimFoco, V = a.BimGrafico; if (!U || !U.daVista || !V || this.realceNaTela(T)) return false;
var W = null; try { W = this.estado().vistas[T] || null; } catch (X) { W = null; }
return V.instLeve(this.efetivo(W || this.vistaPadrao("planta"), this.estado()), U.daVista);
},
ocultaDeSistema: function (T, U) { return this.fundoDeSistema(T, U, "ocultaNaVista"); },
posExtracao: function (T, U, V) {
if (!U || !U.ok) return U;
var W = this.estado().vistas[T], X = W ? this._efTela(this.efetivo(W, this.estado())) : this._semRegistro(T), Y = this.dados();
U.p6Estilos = this.classificar(U, X, Y.estilos, this._filtroDe(X));
try {
var Z = this._fundoDeDisciplina(X), _ = Z ? this._ocultaDeDisciplina(X) : null;
if (Z && b(U.instImagens).length) {
var $ = {};
b(U.linhasUd).forEach(function (ga, ha) { if (ga && ga.u != null && !$[ga.u]) $[ga.u] = c(ga.t || (U.linhasIfc && U.linhasIfc[ha])); });
b(U.cortes).forEach(function (ga) { if (ga && ga.u != null && !$[ga.u]) $[ga.u] = c(ga.t || ga.ifc); });
U.instImagens = U.instImagens.map(function (ga) {
if (!ga || ga.u == null) return ga;
var ha = Z($[ga.u] || "IFCPIPESEGMENT", ga.u); if (!ha) return ga;
var ia = {}; Object.keys(ga).forEach(function (ja) { ia[ja] = ga[ja]; }); ia.fundo = true;
if (_ && _($[ga.u] || "IFCPIPESEGMENT", ga.u)) ia.discOc = true;
return ia;
});
}
} catch (ga) { }
if (X.subj && X.subj.nivelId != null && y[X.tipo] && String(X.subj.nivelId) !== String(X.nivelId)) { var aa = this._subjacente(X.subj.nivelId); if (aa) U.subj = aa; }
var ba = V || (X.recorte && X.recorte.ativo && Math.abs(X.recorte.x1 - X.recorte.x0) > 0.01 && Math.abs(X.recorte.y1 - X.recorte.y0) > 0.01 ? X.recorte : null);
var ca = X.tipo; if (!W) try { ca = (l().def(T) || X).tipo; } catch (ga) {}
var da = !ba && a.BimGrafico && !X.detalhe && !X.iso ? a.BimGrafico.fimDoSolo(U, ca, X.disciplina) : null;
if (ca === "corte" && a.BimGrafico && !X.detalhe && X.disciplina !== "estrutural") U = this._chaoDoCorte(U, ba);
if (da != null) { var ea = this.recortar(U, { x0: -1e5, y0: -1e5, x1: 1e5, y1: da }); ea.p6Estilos = U.p6Estilos; U = ea; }
if (ba) { var fa = this.recortar(U, ba); fa.p6Estilos = U.p6Estilos; fa.p6Recorte = { x0: ba.x0, y0: ba.y0, x1: ba.x1, y1: ba.y1 }; return fa; }
return U;
},
_chaoDoCorte: function (T, U) {
var V = a.BimGrafico, W = V.chao(T); if (!W) return T;
var X = {}, Y = ["linhasK", "linhasUd", "linhasIfc", "linhasCor"].filter(function (_) { return Array.isArray(T[_]); });
Object.keys(T).forEach(function (_) { X[_] = T[_]; });
X.linhas = []; Y.forEach(function (_) { X[_] = []; });
b(T.linhas).forEach(function (_, $) {
if (T.linhasIfc && V.enterrada(_, T.linhasIfc[$], W)) return;
X.linhas.push(_); Y.forEach(function (aa) { X[aa].push(T[aa][$]); });
});
X.cortes = b(T.cortes).filter(function (_) { return W.terra.indexOf(_) < 0; });
var Z = W.segs;
if (U) Z = Z.map(function (_) { return R._clipSeg(_[0], _[1], _[2], _[3], Math.min(U.x0, U.x1), Math.min(U.y0, U.y1), Math.max(U.x0, U.x1), Math.max(U.y0, U.y1)); }).filter(Boolean);
X.chao = Z.length ? { segs: Z, tira: W.tira } : null;
return X;
},
_subjCache: {},
_subjacente: function (T) {
var U = l(), V = a.BIM; if (!U || !V || !V.vista2d) return null;
var W = U._ger || 0, X = this._subjCache[T];
if (X && X.ger === W) return X.s;
var Y = null;
try {
var Z = U.def(U.idPlanta(T));
if (Z && Z.nivel) {
var _ = V.vista2d({ tipo: "planta", yCorte: Z.nivel.y + Z.altura, yFundo: Z.nivel.y - Z.abaixo });
if (_ && _.ok) Y = { nivelId: String(T), linhas: b(_.linhas).length <= 6000 ? b(_.linhas) : [], cortes: b(_.cortes).map(function ($) { return { pts: $.pts, fechado: !!$.fechado, arcos: $.arcos }; }) };
}
} catch ($) { Y = null; }
this._subjCache[T] = { ger: W, s: Y };
return Y;
},
extraSvg: function (T, U, V) {
var W = this.estado().vistas[T], X = this.dados();
if (!X.prontos) { this.carregarDados(); return V; }
var Y = W ? this._efTela(this.efetivo(W, this.estado())) : this._semRegistro(T);
V.p6 = this.pacoteDesenho(Y, (U && U.p6Estilos) || {}, X);
return V;
},
estenderProps: function (T, U, V) {
if (!V || !U) return V;
var W = this, X = this.estado(), Y = this.vistaObj(T, U); if (!Y) return V;
var Z = this.efetivo(Y, X), _ = Z.travados || {};
function $(ta) { return _[ta] ? "controlado pelo modelo de vista “" + _[ta] + "”" : ""; }
function aa(ta) { return Object.keys(ta).map(function (ua) { return { id: ua, rotulo: ta[ua] }; }); }
var ba = V.secoes || [];
var ca = ba.filter(function (ta) { return ta.nome === "Gráficos"; })[0];
if (ca) {
ca.params = ca.params.filter(function (ta) { return ta.id !== "padraodet"; });
ca.params.forEach(function (ta) {
if (ta.id === "convencao" && _.convencao) { ta.leitura = true; ta.valor = (k() && k().CONVENCOES[Z.convencao]) || Z.convencao; ta.motivo = $("convencao"); return; }
if (ta.id !== "escala") return;
ta.valor = String(Z.escala);
ta.opcoes = C.map(function (ua) { return { id: String(ua), rotulo: "1:" + ua }; });
if (_.escala) { ta.leitura = true; ta.valor = "1:" + Z.escala; ta.motivo = $("escala"); }
});
var da = [
_.nivelDetalhe ? { id: "p6:nd", rotulo: "Nível de detalhe", leitura: true, valor: z[Z.nivelDetalhe], motivo: $("nivelDetalhe") }
: { id: "p6:nd", rotulo: "Nível de detalhe", tipo: "lista", valor: Z.nivelDetalhe, opcoes: aa(z) },
_.disciplina ? { id: "p6:disc", rotulo: "Disciplina", leitura: true, valor: A[Z.disciplina], motivo: $("disciplina") }
: { id: "p6:disc", rotulo: "Disciplina", tipo: "lista", valor: Z.disciplina, opcoes: aa(A) },
_.estiloVisual ? { id: "p6:ev", rotulo: "Estilo visual", leitura: true, valor: B[Z.estiloVisual], motivo: $("estiloVisual") }
: { id: "p6:ev", rotulo: "Estilo visual", tipo: "lista", valor: Z.estiloVisual, opcoes: aa(B) },
(m() && m().ETAPAS_VISTA ? { id: "p6:etapa", rotulo: "Etapa do projeto", tipo: "lista", valor: Y.etapaProj || "auto", opcoes: aa(m().ETAPAS_VISTA),
dica: "Em qual etapa esta vista aparece no Navegador (filtro Etapa). Automática: plantas de piso em todas; cortes, fachadas e planta de cobertura no legal e no executivo; o resto no executivo." } : null),
{ id: "p6:vg", rotulo: "Visibilidade/Sobreposição de gráficos", tipo: "botao", rotuloBotao: _.vg ? "Ver… (do modelo)" : "Editar…", fn: function () { W.abrirVG(T); } }
];
ca.params = da.filter(Boolean).concat(ca.params);
}
var ea = ba.filter(function (ta) { return /^Extensões/.test(ta.nome); })[0];
if (ea && y[Y.tipo] !== undefined && U.tipo === "planta" && U.p6 !== "chamada") {
var fa = Z.faixa || this.normFaixa({ corte: U.altura, inf: -U.abaixo, prof: -U.abaixo, sup: 2.3 }, Y.tipo);
ea.nome = "Extensões (faixa da vista)";
ea.params = ["sup", "corte", "inf", "prof"].map(function (ta) {
return _.faixa ? { id: "p6:faixa:" + ta, rotulo: G[ta], unidade: "m", leitura: true, valor: String(fa[ta]).replace(".", ","), motivo: $("faixa") }
: { id: "p6:faixa:" + ta, rotulo: G[ta], unidade: "m", tipo: "numero", passo: 0.05, valor: fa[ta] };
});
}
if (ea && U.p6 === "elevacao") ea.params = ea.params.filter(function (ta) { return ta.id !== "inv"; });
if (ea && U.p6 === "chamada") {
var ga = l() && U.pai ? l().def(U.pai) : null;
ea.nome = "Extensões";
ea.params = [{ id: "p6:pai", rotulo: "Vista-mãe", leitura: true, valor: ga ? ga.nome : "—" }];
}
var ha = Z.recorte || {}, ia = [
{ id: "p6:rec:ativo", rotulo: "Recortar vista", tipo: "sim-nao", valor: !!ha.ativo },
{ id: "p6:rec:visivel", rotulo: "Região de recorte visível", tipo: "sim-nao", valor: !!ha.visivel }
];
if (ha.ativo) ["x0", "y0", "x1", "y1"].forEach(function (ta) { ia.push({ id: "p6:rec:" + ta, rotulo: "Recorte " + ta.toUpperCase(), unidade: "m", tipo: "numero", passo: 0.1, valor: h(ha[ta]) }); });
ia.push({ id: "p6:rec:desenhar", rotulo: "Região", tipo: "botao", rotuloBotao: "Desenhar região de recorte", fn: function () { W.armarPick(T, "recorte"); } });
if (U.p6 !== "chamada") ba.push({ nome: "Região de recorte", params: ia });
if (a.InfMapaPlantaUI) { var ja = a.InfMapaPlantaUI.paramsProps(T); if (ja.length) ba.push({ nome: "Fundo (mapa)", params: ja }); }
var ka = a.BimFases, la = a.BimP10UI, ma = null;
try { ma = a.BIM && a.BIM.editarEstado ? a.BIM.editarEstado().estado : null; } catch (ta) { ma = null; }
if (ka && ma && U.p6 !== "chamada") {
var na = ka.lista(ma), oa = null; try { oa = la && la.vista ? { fase: la.fase(ma), filtro: la.vista().filtro } : null; } catch (ta) { oa = null; }
ba.push({ nome: "Fases", params: [
_.fase ? { id: "p6:fase", rotulo: "Fase", leitura: true, valor: Z.fase || "(do aparelho)", motivo: $("fase") }
: { id: "p6:fase", rotulo: "Fase", tipo: "lista", valor: Z.fase || "", opcoes: [{ id: "", rotulo: "<Do aparelho" + (oa && oa.fase ? ": " + oa.fase : "") + ">" }].concat(na.map(function (ta) { return { id: ta, rotulo: ta }; })) },
_.filtroFase ? { id: "p6:filtrofase", rotulo: "Filtro de fase", leitura: true, valor: Z.filtroFase ? ka.filtro(Z.filtroFase).nome : "(do aparelho)", motivo: $("filtroFase") }
: { id: "p6:filtrofase", rotulo: "Filtro de fase", tipo: "lista", valor: Z.filtroFase || "", opcoes: [{ id: "", rotulo: "<Do aparelho>" }].concat(ka.FILTROS.map(function (ta) { return { id: ta.id, rotulo: ta.nome }; })) }
] });
}
if (y[Y.tipo] && U.p6 !== "chamada") {
var pa = []; try { pa = l() ? l().niveis() : []; } catch (ta) { pa = []; }
ba.push({ nome: "Subjacente", params: [ _.subj ? { id: "p6:subj", rotulo: "Subjacente", leitura: true, valor: "(do modelo ou da mãe)", motivo: $("subj") }
: { id: "p6:subj", rotulo: "Nível subjacente", tipo: "lista", valor: Z.subj ? String(Z.subj.nivelId) : "", opcoes: [{ id: "", rotulo: "<Nenhum>" }].concat(pa.filter(function (ta) { return String(ta.id) !== String(Y.nivelId); }).map(function (ta) { return { id: String(ta.id), rotulo: ta.nome }; })) } ] });
}
var qa = ba.filter(function (ta) { return ta.nome === "Identidade"; })[0];
if (qa) {
var ra = this.modelos(X, Y.tipo);
qa.params = qa.params.filter(function (ta) { return ta.id !== "nome" && !(Y.tipo !== "planta" && Y.tipo !== "corte" && ta.id === "excluir") && !(/^d2v-/.test(T) && ta.id === "excluir"); });
qa.params.unshift(
{ id: "p6:nome", rotulo: "Nome da vista", tipo: "texto", valor: U.nome },
{ id: "p6:modelo", rotulo: "Modelo de vista", tipo: "lista", valor: Y.modeloId || "", opcoes: [{ id: "", rotulo: "<Nenhum>" }].concat(ra.map(function (ta) { return { id: ta.id, rotulo: ta.nome }; })) },
{ id: "p6:modelos", rotulo: "Modelos de vista", tipo: "botao", rotuloBotao: "Gerenciar modelos de vista…", fn: function () { W.abrirModelos(T); } },
p() && !Y.detalhe ? { id: "p6:visual", rotulo: "Modelo pronto", tipo: "lista", valor: Y.visual || "", opcoes: [{ id: "", rotulo: "Do projeto (" + p().nome((W.visualDe(T, true) || {}).id) + ")" }, { id: "nenhum", rotulo: "Nenhum nesta vista" }].concat(p().lista().slice(1).map(function (ta) { return { id: ta.id, rotulo: ta.nome }; })) } : null,
{ id: "p6:duplicar", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar vista", fn: function () { W.duplicarVista(T, "so"); } },
{ id: "p6:duplicar-det", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar com detalhes", fn: function () { W.duplicarVista(T, "detalhes"); } },
{ id: "p6:duplicar-dep", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar como dependente", fn: function () { W.duplicarVista(T, "dependente"); } }
);
qa.params = qa.params.filter(function (ta) { return !!ta; });
if (Y.depId) qa.params.unshift({ id: "p6:dep", rotulo: "Vista dependente", leitura: true, valor: "Dependente de " + (Z.depDe || "—"), motivo: "segue o V/G, a escala, o recorte e as anotações da vista-mãe" });
if (y[Y.tipo] && U.p6 !== "chamada") {
var sa = []; try { sa = l() ? l().niveis() : []; } catch (ta) { sa = []; }
if (/^d2v-/.test(T)) {
qa.params.splice(1, 0,
{ id: "p6:tipo", rotulo: "Tipo de vista", tipo: "lista", valor: this.tipoPlantaDe(Y) || Y.tipo, opcoes: this.TIPOS_PLANTA.map(function (ta) { return { id: ta.id, rotulo: ta.rotulo }; }) },
{ id: "p6:nivel", rotulo: "Nível associado", tipo: "lista", valor: Y.nivelId != null ? String(Y.nivelId) : "", opcoes: sa.map(function (ta) { return { id: String(ta.id), rotulo: ta.nome }; }) });
} else if (U.nivel) {
qa.params.splice(1, 0,
{ id: "p6:tipo", rotulo: "Tipo de vista", leitura: true, valor: "Planta de piso (a planta do nível)", motivo: "a planta do nível é fixa; para outro tipo, Vista › Criar › Planta… (ou Duplicar vista e trocar o tipo na cópia)" },
{ id: "p6:nivel", rotulo: "Nível associado", leitura: true, valor: U.nivel.nome });
}
}
if (/^d2v-/.test(T)) qa.params.push({ id: "p6:excluir", rotulo: "Vista", tipo: "botao", rotuloBotao: "Excluir esta vista", fn: function () { W.pedirExclusao(T); } });
}
if (Y.iso && Y.iso.param && a.DetalheIsoUI) {
V.secoes = a.DetalheIsoUI.secoes(T, Y).concat(ba.filter(function (ta) { return !/^(Extensões|Região de recorte)/.test(ta.nome); }));
}
V.titulo = U.nome;
return V;
},
propsDesenho: function (T, U) {
var V = this, W = this.vistaObj(T, U), X = this.efetivo(W, this.estado()), Y = X.travados || {};
var Z = Object.keys(g(W.linhas2d)).length;
var _ = [
{ nome: "Gráficos", params: [
Y.escala ? { id: "escala", rotulo: "Escala", leitura: true, valor: "1:" + X.escala }
: { id: "escala", rotulo: "Escala", tipo: "lista", valor: String(X.escala), opcoes: C.map(function (aa) { return { id: String(aa), rotulo: "1:" + aa }; }) },
{ id: "p6:nd", rotulo: "Nível de detalhe", tipo: "lista", valor: X.nivelDetalhe, opcoes: Object.keys(z).map(function (aa) { return { id: aa, rotulo: z[aa] }; }) }
] },
{ nome: "Linhas de detalhe", params: [
{ id: "p6:linhas", rotulo: "Linhas", leitura: true, valor: Z + (Z === 1 ? " linha" : " linhas") },
{ id: "p6:desenhar", rotulo: "Linha", tipo: "botao", rotuloBotao: "Desenhar linhas (2 cliques)", fn: function () { V.armarPick(T, "linha"); } },
{ id: "p6:limpar", rotulo: "Limpar", tipo: "botao", rotuloBotao: "Apagar todas as linhas", fn: function () { W.linhas2d = {}; V.gravar(); V._redesenhar(T, true); V._repintarProps(); } }
] },
{ nome: "Identidade", params: [
{ id: "p6:nome", rotulo: "Nome da vista", tipo: "texto", valor: U.nome },
{ id: "p6:modelo", rotulo: "Modelo de vista", tipo: "lista", valor: W.modeloId || "", opcoes: [{ id: "", rotulo: "<Nenhum>" }].concat(this.modelos(this.estado(), "desenho").map(function (aa) { return { id: aa.id, rotulo: aa.nome }; })) },
{ id: "p6:duplicar", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar vista", fn: function () { V.duplicarVista(T); } },
{ id: "p6:excluir", rotulo: "Vista", tipo: "botao", rotuloBotao: "Excluir esta vista", fn: function () { V.pedirExclusao(T); } }
] }
];
var $ = l();
return { daVista: true, semEditarTipo: true, titulo: U.nome, icone: "regua", secoes: _,
onMudar: function (aa, ba) { if ($) $._mudar(T, aa, ba); return $ ? $.props(T) : null; } };
},
mudar: function (T, U, V) {
var W = this;
if (/^iso:/.test(String(U)) && a.DetalheIsoUI) { a.DetalheIsoUI.prop(T, U, V); return true; }
return this.mutar("Propriedades da vista", [{ a: "vistas", k: T }], function () { return W._mudar0(T, U, V); });
},
_mudar0: function (T, U, V) {
var W = l(), X = W ? W.def(T) : null; if (!X) return false;
if (/^p6:mapa/.test(U) && a.InfMapaPlantaUI) return a.InfMapaPlantaUI.mudarProp(T, U, V);
var Y = this.estado(), Z = this.vistaObj(T, X); if (!Z) return false;
var _ = this.efetivo(Z, Y), $ = _.travados || {};
function aa(oa) { if (!$[oa]) return false; u("Este parâmetro é controlado pelo modelo de vista “" + $[oa] + "”. Tire o modelo (Modelo de vista: <Nenhum>) para mudar só nesta vista.", "aviso"); return true; }
var ba;
if (U === "escala") { if (aa("escala")) return true; Z.escala = Math.max(1, Math.round(e(V, Z.escala))); this.gravar(); this._redesenhar(T, false); return true; }
if (U === "p6:nd") {
if (aa("nivelDetalhe")) return true; if (z[V]) Z.nivelDetalhe = V; this.gravar(); this._redesenhar(T, true);
try { if (a.BimFolhaUI && a.BimFolhaUI._desenhos) { var ca = a.BimFolhaUI._desenhos; Object.keys(ca).forEach(function (oa) { if (oa === T || oa.indexOf(T + "@") === 0 || oa.indexOf(T + "#") === 0) delete ca[oa]; }); } } catch (oa) {}
try { if (a.BimInstUI && a.BimInstUI._pintarBotaoNivel) a.BimInstUI._pintarBotaoNivel(); } catch (oa) {}
return true;
}
if (U === "p6:etapa") {
if (V && V !== "auto" && { estudo: 1, legal: 1, executivo: 1, todas: 1 }[V]) Z.etapaProj = V; else delete Z.etapaProj;
this.gravar(); this._arvore();
return true;
}
if (U === "p6:disc") {
if (aa("disciplina")) return true;
if (A[V]) { Z.disciplina = V; Z.discExp = true; }
this.gravar(); this._arvore();
this._redesenhar(T, true);
try { if (a.BimFolhaUI && a.BimFolhaUI._desenhos) { var da = a.BimFolhaUI._desenhos; Object.keys(da).forEach(function (oa) { if (oa === T || oa.indexOf(T + "@") === 0 || oa.indexOf(T + "#") === 0) delete da[oa]; }); } } catch (oa) {}
try { if (a.BimFocoUI && a.BimFocoUI.vistaMudou) a.BimFocoUI.vistaMudou(T); } catch (oa) {}
return true;
}
if (U === "convencao") { if (aa("convencao")) return true; delete Z.convencao; return false; }
if (U === "p6:fase") { if (aa("fase")) return true; Z.fase = V ? c(V) : null; if (!V) Z.filtroFase = Z.filtroFase || null; this.gravar(); this._redesenhar(T, true); this._repintarProps(); return true; }
if (U === "p6:filtrofase") { if (aa("filtroFase")) return true; Z.filtroFase = V ? c(V) : null; this.gravar(); this._redesenhar(T, true); return true; }
if (U === "p6:subj") { if (aa("subj")) return true; Z.subj = V ? { nivelId: c(V) } : undefined; if (!V) delete Z.subj; this.gravar(); this._redesenhar(T, true); return true; }
if (U === "p6:ev") { if (aa("estiloVisual")) return true; if (B[V]) Z.estiloVisual = V; this.gravar(); this._redesenhar(T, true); return true; }
if (U === "p6:visual") {
this.mutar("Modelo de vista só nesta vista", [{ a: "vistas", k: T }], function () { if (V) Z.visual = c(V); else delete Z.visual; });
this._redesenhar(T, true); this._repintarProps(); return true;
}
if (U === "p6:modelo") {
var ea = this.modelo(Y, V);
this.vincularModelo(Z, ea ? ea.id : null); this.gravar(); this._redesenhar(T, true);
t(ea ? "Modelo de vista “" + ea.nome + "” ligado: os parâmetros dele ficam travados nesta vista." : "Vista sem modelo de vista: os parâmetros voltam a ser desta vista.");
return true;
}
if ((U === "p6:tipo" || U === "p6:nivel") && /^d2v-/.test(T) && y[Z.tipo]) {
var fa = U === "p6:tipo" ? this.trocarTipoPlanta(Y, T, V, this._nomesNativos()) : this.trocarNivelPlanta(Y, T, V, W.niveis(), this._nomesNativos());
if (!fa.ok) { u(fa.erro, "aviso"); return true; }
this.gravar(); this._renomearAba(T, Z.nome); this._redesenhar(T, true); this._arvore(); this._repintarProps();
t(fa.msg);
return true;
}
if (U === "p6:nome") {
var ga = this.renomear(Y, T, V, this._nomesNativos().filter(function (oa) { return oa !== X.nome; }));
if (!ga.ok) { u(ga.erro, "aviso"); return true; }
this.gravar(); this._renomearAba(T, ga.nome); this._redesenhar(T, false); return true;
}
if ((ba = /^p6:faixa:(sup|corte|inf|prof)$/.exec(U))) {
if (aa("faixa")) return true;
var ha = f(_.faixa || this.normFaixa({ corte: X.altura, inf: -X.abaixo, prof: -X.abaixo, sup: 2.3 }, Z.tipo));
ha[ba[1]] = e(V, ha[ba[1]]);
var ia = this.validarFaixa(ha, Z.tipo);
if (!ia.ok) { u(ia.erro, "aviso"); return true; }
Z.faixa = ia.faixa; this.gravar(); this._redesenhar(T, true); return true;
}
if ((ba = /^p6:rec:(ativo|visivel|x0|y0|x1|y1)$/.exec(U))) {
var ja = Z.recorte || (Z.recorte = { ativo: false, visivel: false, x0: 0, y0: 0, x1: 0, y1: 0 });
if (ba[1] === "ativo" || ba[1] === "visivel") ja[ba[1]] = !!V; else ja[ba[1]] = e(V, ja[ba[1]]);
if (ba[1] === "ativo" && ja.ativo && !(Math.abs(ja.x1 - ja.x0) > 0.01 && Math.abs(ja.y1 - ja.y0) > 0.01)) {
var ka = W._cache[T], la = ka && ka.dados && k() ? k().caixa(ka.dados) : null;
if (la) { var ma = 0.5; ja.x0 = h(la.x0 - ma); ja.y0 = h(la.y0 - ma); ja.x1 = h(la.x1 + ma); ja.y1 = h(la.y1 + ma); }
}
this.gravar(); this._redesenhar(T, true); return true;
}
if (/^d2v-/.test(T)) {
if ((U === "prof" || U === "inv") && Z.linha) { Z.linha[U] = U === "inv" ? !!V : Math.max(0, e(V, 0)); this.gravar(); this._redesenhar(T, true); this._redesenharPlantas(); return true; }
if (U === "altura" || U === "abaixo") {
var na = f(_.faixa || F[Z.tipo] || F.planta);
if (U === "altura") na.corte = e(V, na.corte); else { na.inf = -Math.abs(e(V, 0)); na.prof = na.inf; }
Z.faixa = this.normFaixa(na, Z.tipo); this.gravar(); this._redesenhar(T, true); return true;
}
}
return false;
},
criar: function (T, U) {
var V = this.estado(), W = this.novoId(), X = this.normVista(i(this.vistaPadrao(T), g(U), { id: W, tipo: T }));
if (!X.modeloId) { var Y = { forro: "ra-planta-forro", estrutural: "ra-planta-estrutural", elevacao: "ra-elevacao", chamada: "ra-detalhe", desenho: "ra-desenho" }[T]; if (Y && U && U.semModelo !== true) X.modeloId = Y; }
X.nome = this.nomeUnico(V, X.nome || x[T], W, this._nomesNativos());
if (!X.fase && !(U && U.semFase)) {
try {
var Z = a.BimP10UI, _ = a.BimFases;
if (Z && Z.ativo && Z.ativo() && _ && Z.vista) { var $ = Z.vista(), aa = _.lista(Z.estado()); if (aa && aa.length > 1) { X.fase = Z.fase(Z.estado()) || null; X.filtroFase = $.filtro || "tudo"; } }
} catch (ba) { }
}
this.mutar("Criar vista", [{ a: "vistas", k: W }], function () { V.vistas[W] = X; });
return X;
},
proximoDetalhe: function () {
var T = {}, U = this.estado().vistas, V = 1;
Object.keys(U).forEach(function (W) { T[c(U[W].nome).toLowerCase()] = 1; if (U[W].detalhe && U[W].numero) T["detalhe " + U[W].numero] = 1; });
while (T["detalhe " + V]) V++;
return V;
},
criarDetalhe: function (T, U) {
var V = this.estado(), W = this.novoId(), X = this.normVista(i(this.vistaPadrao("corte"), g(T), { id: W, tipo: "corte" })), Y = this._snap("vistas", W);
V.vistas[W] = X;
this.gravar();
var Z = [{ a: "vistas", k: W, antes: Y, depois: this._snap("vistas", W) }], _ = b(U ? U(X) : []), $ = a.BIM, aa = false;
if (_.length && $ && $.b2Op) { try { aa = !!$.b2Op({ op: "lote", id: "det-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), ops: _, vistaMuda: Z }); } catch (ba) { aa = false; } }
if (!aa) this._empurrarOp("Detalhe", Z);
return X;
},
criarDetalhes: function (T) {
var U = this, V = this.estado(), W = [], X = b(T);
X.forEach(function () { var Y = U.novoId(); while (W.indexOf(Y) >= 0 || V.vistas[Y]) Y = Y + "x"; W.push(Y); });
this.mutar(X.length > 1 ? "Detalhes isométricos" : "Detalhe isométrico", W.map(function (Y) { return { a: "vistas", k: Y }; }), function () {
X.forEach(function (Y, Z) { V.vistas[W[Z]] = U.normVista(i(U.vistaPadrao("corte"), g(Y), { id: W[Z], tipo: "corte" })); });
});
return W.map(function (Y) { return V.vistas[Y]; }).filter(function (Y) { return !!Y; });
},
duplicarVista: function (T, U) {
U = U || "so";
var V = l(), W = V ? V.def(T) : null; if (!W) return null;
var X = this, Y = n(), Z = this.estado(), _ = this.vistaObj(T, W), $ = f(_);
if (/^d2p-/.test(T)) { $.tipo = "planta"; $.nivelId = W.nivel.id; if (!$.faixa) $.faixa = this.normFaixa({ corte: W.altura, inf: -W.abaixo, prof: -W.abaixo, sup: 2.3 }, "planta"); }
if (/^d2c-/.test(T)) { $.tipo = "corte"; $.linha = { ax: W.corte.ax, az: W.corte.az, bx: W.corte.bx, bz: W.corte.bz, inv: !!W.corte.inv, prof: W.corte.prof || 0 }; }
$.nome = W.nome; $.id = T;
var aa = [];
if (U === "detalhes") { try { var ba = a.BIM && a.BIM.editarEstado ? a.BIM.editarEstado().estado : null, ca = a.BimAnotP7; if (ba && ca && ca.itensDaVista) aa = ca.itensDaVista(ba, T).filter(function (la) { return !la.chaveIso; }); } catch (la) { aa = []; } }
var da = 0, ea = Date.now().toString(36);
var fa;
if (Y) fa = Y.duplicar(Z, $, U, this.novoId(), { extras: this._nomesNativos(), anotacoes: aa, novoIdAnot: function (la) { return "an-" + ea + "-" + (++da) + "-" + la; } });
else { var ga = this.duplicar(Z, $, this.novoId(), this._nomesNativos()); fa = { ok: true, vista: ga, opsAnot: [] }; }
if (!fa.ok) { u(fa.erro, "aviso"); return null; }
var ha = fa.vista;
if (ha.tipo === "corte" && V && k()) ha.marca = this.proximaLetraCorte();
if (ha.detalhe) { var ia = this.proximoDetalhe(); ha.nome = "Detalhe " + ia + (ha.iso ? " - Isométrico" : ""); ha.numero = String(ia); ha.marca = "D" + ia; }
var ja = [{ a: "vistas", k: ha.id }]; if (U === "dependente") ja.push({ a: "vistas", k: ha.depId });
if (fa.opsAnot && fa.opsAnot.length && a.BIM && a.BIM.b2Op) { try { a.BIM.b2Op({ op: "lote", id: "dup-" + ea, ops: fa.opsAnot }); } catch (la) {} }
this.mutar(Y && Y.MODOS_DUP[U] || "Duplicar vista", ja, function () {
if (U === "dependente" && Z.vistas[ha.depId] && !Z.vistas[ha.depId].faixa && y[ha.tipo]) Z.vistas[ha.depId].faixa = $.faixa || null;
Z.vistas[ha.id] = ha;
});
this._arvore();
if (V) V.abrir(ha.id);
var ka = { so: "com os mesmos parâmetros e V/G próprio", detalhes: "com os mesmos parâmetros e " + (fa.opsAnot ? fa.opsAnot.length : 0) + " anotação(ões) 2D copiada(s)", dependente: "dependente de “" + ($.nome || "") + "”: segue o V/G, a escala, o recorte e as anotações da mãe" }[U];
t("Vista duplicada: “" + ha.nome + "”, " + ka + ".");
return ha;
},
raizAnotacao: function (T) { try { var U = n(), V = r(), W = U ? U.raizAnotacao(this.estado(), T) : T, X = V && V.ehAuto(W) ? V.raizAnotacao(W, this.estado().vistas[W]) : null; return X || W; } catch (Y) { return T; } },
renomearVista: function (T, U) {
var V = l(), W = V ? V.def(T) : null; if (!W) return { ok: false, erro: "Vista não encontrada." };
var X = this.vistaObj(T, W); if (!X) return { ok: false, erro: "Vista não encontrada." };
var Y = { ok: false }, Z = this, _ = this.estado();
this.mutar("Renomear vista", [{ a: "vistas", k: T }], function () {
Y = Z.renomear(_, T, U, Z._nomesNativos().filter(function ($) { return $ !== W.nome; }));
return Y.ok ? true : false;
});
if (!Y.ok) return Y;
this._renomearAba(T, Y.nome); this._redesenhar(T, false); this._arvore(); this._repintarProps();
return Y;
},
proximaLetraCorte: function () {
var T = l(), U = [];
try { U = T.cortes().map(function (W) { return W.letra; }); } catch (W) { U = []; }
var V = this.estado().vistas; Object.keys(V).forEach(function (W) { if (V[W].tipo === "corte" && V[W].marca && !V[W].detalhe) U.push(V[W].marca); });
return k().proximaLetra(U);
},
excluir: function (T) {
var U = this.estado(); if (!U.vistas[T]) return false;
var V = n(), W = V ? V.idsDaExclusao(U, T) : [T];
this.mutar("Excluir vista", W.map(function (X) { return { a: "vistas", k: X }; }), function () { W.forEach(function (X) { delete U.vistas[X]; if (r()) r().marcarFora(U, X, true); }); });
this.gravar();
return true;
},
_ctxExclusao: function (T) {
var U = this._G, V = null; try { V = U && U._bimVxEst ? U._bimVxEst().ativa : null; } catch (X) { V = null; }
var W = this.itensVistas().filter(function (X) { return X.tipo === "planta"; }).map(function (X) { return { id: X.id, nivelId: X.nivelId, tipo: X.tipo }; });
return { nativa: /^d2[pc]-/.test(c(T)), ativa: V, plantas: W };
},
pedirExclusao: function (T) {
var U = this, V = this.estado(), W = V.vistas[T], X = n();
var Y = X ? X.podeExcluir(V, T, this._ctxExclusao(T)) : { ok: !!W };
var Z = W ? W.nome : T;
var _ = function () {
var ba = X ? X.idsDaExclusao(V, T) : [T];
try { ba.forEach(function (ca) { if (U._G && U._G._bimVxAchar && U._G._bimVxAchar(ca)) U._G._bimVxFechar(ca); }); } catch (ca) {}
U.excluir(T); U._arvore(); U._redesenharPlantas(); u("“" + Z + "” excluída.", "ok");
try { if (a.BimVistasUI && a.BimVistasUI.aoMudar) a.BimVistasUI.aoMudar(); } catch (ca) {}
};
if (!Y.ok) {
if (Y.codigo === "ativa" && a.UI && a.UI.modal) {
a.UI.modal("Excluir a vista “" + v(Z) + "”?", "<p>" + v(Y.motivo) + "</p><p>Posso trocar para o {3D} e excluir em seguida.</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Trocar para o {3D} e excluir", classe: "danger", onClick: function () { a.UI.fecharModal(); try { U._G._bimVxAtivar("3d"); } catch (ba) {} _(); } }
]);
return false;
}
u(Y.motivo || "Esta vista não pode ser excluída.", "aviso"); return false;
}
var $ = Y.ids || [T], aa = $.length - 1;
if (!a.UI || !a.UI.modal) { _(); return true; }
a.UI.modal("Excluir a vista “" + v(Z) + "”?", "<p>A vista e a marca dela saem" + (aa ? " — junto com " + aa + (aa === 1 ? " vista dependente ou de detalhe dela" : " vistas dependentes ou de detalhe dela") : "") + ". O modelo não muda. Ctrl+Z devolve.</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Excluir vista", classe: "danger", onClick: function () { a.UI.fecharModal(); _(); } }
]);
return true;
},
definirVG: function (T, U, V) {
var W = l(), X = W ? W.def(T) : null, Y = this.vistaObj(T, X); if (!Y) return false;
var Z = this.efetivo(Y, this.estado());
if (Z.travados && Z.travados.vg) return false;
this.mutar("V/G da vista", [{ a: "vistas", k: T }], function () {
var _ = g(Y.vg[U]), $ = R.normOv(i({}, _, g(V)));
if ($) Y.vg[U] = $; else delete Y.vg[U];
});
this._redesenhar(T, true);
return true;
},
redefinirVG: function (T, U) {
var V = l(), W = V ? V.def(T) : null, X = this.vistaObj(T, W); if (!X) return false;
var Y = this.efetivo(X, this.estado()); if (Y.travados && Y.travados.vg) return false;
this.mutar("Redefinir V/G", [{ a: "vistas", k: T }], function () { delete X.vg[U]; });
this._redesenhar(T, true); return true;
},
definirAnot: function (T, U, V) {
var W = l(), X = W ? W.def(T) : null, Y = this.vistaObj(T, X); if (!Y || !E[U]) return false;
var Z = this.efetivo(Y, this.estado()); if (Z.travados && Z.travados.anot) return false;
this.mutar("V/G · Anotação", [{ a: "vistas", k: T }], function () { Y.anot = Y.anot || {}; if (V === false) Y.anot[U] = false; else delete Y.anot[U]; });
this._redesenhar(T, true); return true;
},
definirFiltro: function (T, U, V) {
var W = l(), X = W ? W.def(T) : null, Y = this.vistaObj(T, X); if (!Y) return false;
var Z = this.efetivo(Y, this.estado());
if (Z.travados && Z.travados.filtros) return false;
var _ = V === null ? null : this.normOv(i({}, g(Y.filtros[U]), g(V)));
this.mutar("Filtro da vista", [{ a: "vistas", k: T }], function () { if (_) Y.filtros[U] = _; else delete Y.filtros[U]; });
this._redesenhar(T, true);
return true;
},
categoriasVG: function (T) {
var U = this.dados(), V = g(U.estilos.categorias), W = this, X = {};
try { b(this._elementos ? this._elementos() : []).forEach(function (Y) { X[W.categoriaDe(Y && Y.tipo, U.estilos)] = 1; }); } catch (Y) {}
return Object.keys(V).filter(function (Y) { return T || X[Y] || b(V[Y].ifc).length; })
.map(function (Y) { return { id: Y, nome: V[Y].nome, presente: !!X[Y], estilo: V[Y] }; })
.sort(function (Y, Z) { return (Z.presente - Y.presente) || Y.nome.localeCompare(Z.nome, "pt-BR"); });
},
abrirVG: function (T) {
if (a.BimVistasUI && a.BimVistasUI.abrirVG) return a.BimVistasUI.abrirVG(T);
var U = this, V = l(), W = V ? V.def(T) : null, X = this.vistaObj(T, W); if (!X || !a.UI || !a.UI.modal) return false;
var Y = this.efetivo(X, this.estado()), Z = !!(Y.travados && Y.travados.vg), _ = this.dados(), $ = !!this._vgTodas;
var aa = '<option value="">Padrão</option>'; for (var ba = 1; ba <= 16; ba++) aa += '<option value="' + ba + '">' + ba + "</option>";
var ca = '<option value="">Padrão</option>' + Object.keys(g(_.estilos.padroesLinha)).map(function (ka) { return '<option value="' + ka + '">' + v(_.estilos.padroesLinha[ka].nome) + "</option>"; }).join("");
function da(ka, la) { return ka.replace('value="' + la + '"', 'value="' + la + '" selected'); }
var ea = this.categoriasVG($).map(function (ka) {
var la = g(Y.vg[ka.id]), ma = la.visivel !== false, na = la.meioTom != null ? la.meioTom : !!ka.estilo.meioTom, oa = Z ? " disabled" : "";
return '<tr data-vg-linha="' + ka.id + '"><td>' + v(ka.nome) + (ka.presente ? "" : ' <span class="muted">(sem peça)</span>') + "</td>" +
'<td style="text-align:center"><input type="checkbox" data-vg-cat="' + ka.id + '" data-vg="visivel"' + (ma ? " checked" : "") + oa + "></td>" +
'<td style="text-align:center"><input type="checkbox" data-vg-cat="' + ka.id + '" data-vg="meioTom"' + (na ? " checked" : "") + oa + "></td>" +
'<td><select data-vg-cat="' + ka.id + '" data-vg="penaProj"' + oa + ">" + da(aa, la.penaProj || "") + "</select> <span class=\"muted\">(" + ka.estilo.penaProj + ")</span></td>" +
'<td><select data-vg-cat="' + ka.id + '" data-vg="penaCorte"' + oa + ">" + da(aa, la.penaCorte || "") + "</select> <span class=\"muted\">(" + ka.estilo.penaCorte + ")</span></td>" +
'<td><select data-vg-cat="' + ka.id + '" data-vg="padrao"' + oa + ">" + da(ca, la.padrao || "") + "</select></td></tr>";
}).join("");
var fa = []; try { fa = this._conjuntos ? b(this._conjuntos()) : []; } catch (ka) { fa = []; }
var ga = fa.length ? fa.map(function (ka) {
var la = g(Y.filtros[ka.id]), ma = Z || (Y.travados && Y.travados.filtros) ? " disabled" : "";
return '<tr><td>' + v(ka.nome) + '</td><td style="text-align:center"><input type="checkbox" data-vg-filtro="' + v(ka.id) + '" data-vg="usar"' + (Y.filtros[ka.id] ? " checked" : "") + ma + '></td>' +
'<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + v(ka.id) + '" data-vg="visivel"' + (la.visivel !== false ? " checked" : "") + ma + '></td>' +
'<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + v(ka.id) + '" data-vg="meioTom"' + (la.meioTom ? " checked" : "") + ma + '></td>' +
'<td><input type="color" data-vg-filtro="' + v(ka.id) + '" data-vg="cor" value="' + (la.cor || ka.cor || "#2563eb") + '"' + ma + "></td></tr>";
}).join("") : '<tr><td colspan="5" class="muted">Nenhum conjunto de seleção nesta obra (Vista › Conjuntos). Filtro de vista usa um conjunto como regra.</td></tr>';
var ha = '<p class="muted" style="margin:0 0 8px">Vale <b>só para esta vista</b> (' + v(W.nome) + "). Pena: índice da tabela RA (1 a 16, mm por escala); entre parênteses, a do estilo de objeto RA." +
(Z ? " <b>Controlado pelo modelo de vista “" + v(Y.travados.vg) + "”</b>: tire o modelo para mudar só aqui." : "") + "</p>" +
'<div style="max-height:46vh;overflow:auto"><table class="tbl" data-vg-tabela="categorias" style="width:100%;font-size:12px"><thead><tr><th>Categoria do modelo</th><th>Visível</th><th>Meio-tom</th><th>Pena projeção</th><th>Pena corte</th><th>Padrão de linha</th></tr></thead><tbody>' + ea + "</tbody></table></div>" +
'<label style="display:flex;gap:6px;align-items:center;margin:6px 0 10px;font-size:12px"><input type="checkbox" data-vg-todas' + ($ ? " checked" : "") + "> Mostrar todas as categorias (137)</label>" +
'<h4 style="margin:6px 0">Filtros</h4><table class="tbl" data-vg-tabela="filtros" style="width:100%;font-size:12px"><thead><tr><th>Conjunto</th><th>Usar</th><th>Visível</th><th>Meio-tom</th><th>Cor</th></tr></thead><tbody>' + ga + "</tbody></table>";
var ia = a.UI.modal("Visibilidade/Sobreposição de gráficos — " + v(W.nome), ha, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { var ka = document.querySelector("#modal-body") || document; if (!Z) U._lerVG(T, ka); a.UI.fecharModal(); t("V/G desta vista aplicado."); } }
]);
try {
var ja = (ia && ia.querySelector ? ia : document).querySelector("[data-vg-todas]");
if (ja) ja.onchange = function () { U._vgTodas = this.checked; a.UI.fecharModal(); U.abrirVG(T); };
} catch (ka) {}
return true;
},
_lerVG: function (T, U) {
var V = this, W = l(), X = W ? W.def(T) : null, Y = this.vistaObj(T, X); if (!Y) return;
var Z = {}, _ = this.dados(), $ = s(), aa = g(this.efetivo(Y, this.estado()).vg);
[].forEach.call(U.querySelectorAll("[data-vg-cat]"), function (ca) {
var da = ca.getAttribute("data-vg-cat"), ea = ca.getAttribute("data-vg"), fa = Z[da] || (Z[da] = {});
fa[ea] = ca.type === "checkbox" ? ca.checked : ca.value;
});
Object.keys(Z).forEach(function (ca) {
var da = g(g(_.estilos.categorias)[ca]), ea = Z[ca], fa = {};
var ga = $ && $.visivelLido ? $.visivelLido(aa[ca], ea.visivel) : ea.visivel === false ? false : undefined; if (ga !== undefined) fa.visivel = ga;
if (ea.meioTom !== undefined && !!ea.meioTom !== !!da.meioTom) fa.meioTom = !!ea.meioTom;
if (ea.penaProj) fa.penaProj = +ea.penaProj; if (ea.penaCorte) fa.penaCorte = +ea.penaCorte; if (ea.padrao) fa.padrao = ea.padrao;
var ha = V.normOv(fa); if (ha) Y.vg[ca] = ha; else delete Y.vg[ca];
});
var ba = {};
[].forEach.call(U.querySelectorAll("[data-vg-filtro]"), function (ca) {
var da = ca.getAttribute("data-vg-filtro"), ea = ca.getAttribute("data-vg"), fa = ba[da] || (ba[da] = {});
fa[ea] = ca.type === "checkbox" ? ca.checked : ca.value;
});
Object.keys(ba).forEach(function (ca) {
if (!ba[ca].usar) { delete Y.filtros[ca]; return; }
Y.filtros[ca] = V.normOv({ visivel: ba[ca].visivel !== false, meioTom: !!ba[ca].meioTom, cor: ba[ca].cor }) || { visivel: true };
});
this.gravar();
this._redesenhar(T, true);
},
ehVista3d: function (T) {
if (!T || T === "3d") return true;
var U = l(), V = this._G, W = null;
if (U && U.ehVista2d && U.ehVista2d(T)) return false;
try { W = V && V._bimVxAchar ? V._bimVxAchar(T) : null; } catch (X) { W = null; }
return !!W && W.tipo !== "folha" && W.tipo !== "2d" && W.tipo !== "delim";
},
vg3dEfetivo: function (T) { var U = o(); return U ? U.efetivo(this.estado(), T, this) : { vg: {}, trav: "" }; },
definirVG3d: function (T, U, V) {
var W = o(); if (!W) return false;
var X = this, Y = this.estado(); if (!Y.vg3d) Y.vg3d = {};
if (this.vg3dEfetivo(T).trav) return false;
this.mutar(V || "V/G da vista 3D", [{ a: "vg3d", k: T }], function () {
var Z = g(Y.vg3d[T]), _ = W.normEntrada({ vg: U, modeloId: Z.modeloId });
if (_) Y.vg3d[T] = _; else delete Y.vg3d[T];
});
return this.aplicar3d(T);
},
definirModelo3d: function (T, U) {
var V = o(), W = this.estado(); if (!V) return false;
if (U && !this.modelo(W, U)) return false;
if (!W.vg3d) W.vg3d = {};
this.mutar("Modelo de vista da vista 3D", [{ a: "vg3d", k: T }], function () {
var X = g(W.vg3d[T]), Y = V.normEntrada({ vg: X.vg, modeloId: U || "" });
if (Y) W.vg3d[T] = Y; else delete W.vg3d[T];
});
return this.aplicar3d(T);
},
aplicar3d: function (T) {
var U = a.BIM; if (!U || !U.vgVista3d) return false;
var V = this.dados();
if (!V.prontos) this.carregarDados(function (X) { try { if (X && U.vgVista3dReaplicar) U.vgVista3dReaplicar(); } catch (Y) {} });
var W = U.vgVista3d(T || "3d", this.vg3dEfetivo(T || "3d").vg);
return !!(W && W.ok);
},
reaplicar3d: function () {
var T = this.estado(), U = a.BIM;
var V = !!(T.vg3d && T.vg3d["3d"]), W = !!(U && U.vgVista3dOn && U.vgVista3dOn());
if (!V && !W) return false;
return this.aplicar3d("3d");
},
abrirModelos: function (T) {
if (a.BimVistasUI && a.BimVistasUI.abrirModelos) return a.BimVistasUI.abrirModelos(T);
var U = this, V = this.estado(), W = l(), X = T && W ? W.def(T) : null, Y = X ? this.vistaObj(T, X) : null;
if (!a.UI || !a.UI.modal) return false;
var Z = this.modelos(V, null);
var _ = Z.map(function (da) {
var ea = Object.keys(da.campos).filter(function (ha) { return da.campos[ha]; }).map(function (ha) { return D[ha].nome; }).join(", ");
var fa = [da.valores.escala ? "1:" + da.valores.escala : "", da.valores.nivelDetalhe ? z[da.valores.nivelDetalhe] : ""].filter(Boolean).join(" · ");
var ga = Y && U.modelos(V, Y.tipo).some(function (ha) { return ha.id === da.id; });
return '<tr><td><b>' + v(da.nome) + "</b>" + (da.ra ? ' <span class="muted">(RA)</span>' : "") + '<br><span class="muted" style="font-size:11px">' + v(x[da.tipoVista]) + " · " + v(fa) + "</span></td>" +
'<td style="font-size:11px">' + v(ea) + "</td><td style=\"white-space:nowrap\">" +
(ga ? '<button class="btn btn-sm" data-mv-ligar="' + v(da.id) + '">Ligar à vista</button> <button class="btn btn-sm" data-mv-aplicar="' + v(da.id) + '">Aplicar uma vez</button>' : '<span class="muted" style="font-size:11px">outro tipo de vista</span>') +
(da.ra ? "" : ' <button class="btn btn-sm" data-mv-excluir="' + v(da.id) + '">Excluir</button>') + "</td></tr>";
}).join("");
var $ = '<p class="muted" style="margin:0 0 8px"><b>Ligar</b> = os parâmetros do modelo ficam travados na vista (o "Modelo de vista"). <b>Aplicar uma vez</b> = copia e solta (o "Aplicar propriedades do modelo"). Os modelos RA seguem o Padrão RA de detalhamento.</p>' +
'<div style="max-height:50vh;overflow:auto"><table class="tbl" style="width:100%;font-size:12px"><thead><tr><th>Modelo</th><th>Controla</th><th></th></tr></thead><tbody>' + _ + "</tbody></table></div>";
var aa = [{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }];
if (Y) aa.push({ texto: "Criar modelo desta vista…", onClick: function () {
var da = a.prompt ? a.prompt("Nome do modelo de vista:", X.nome + " (modelo)") : X.nome + " (modelo)";
if (!da) return;
var ea = U.modeloDaVista(U.efetivo(Y, V), da, "mv-" + Date.now().toString(36));
V.modelos[ea.id] = ea; U.gravar(); a.UI.fecharModal(); U.abrirModelos(T);
u("Modelo de vista “" + ea.nome + "” criado a partir desta vista.", "ok");
} });
var ba = a.UI.modal("Modelos de vista", $, aa);
var ca = ba && ba.querySelector ? ba : document;
[].forEach.call(ca.querySelectorAll("[data-mv-ligar],[data-mv-aplicar],[data-mv-excluir]"), function (da) {
da.onclick = function () {
var ea = da.getAttribute("data-mv-ligar") || da.getAttribute("data-mv-aplicar") || da.getAttribute("data-mv-excluir"), fa = U.modelo(V, ea);
if (da.hasAttribute("data-mv-excluir")) {
delete V.modelos[ea];
Object.keys(V.vistas).forEach(function (ga) { if (V.vistas[ga].modeloId === ea) V.vistas[ga].modeloId = null; });
U.gravar(); a.UI.fecharModal(); U.abrirModelos(T); return;
}
if (!fa || !Y) return;
if (da.hasAttribute("data-mv-ligar")) U.vincularModelo(Y, fa.id); else { U.aplicarModelo(Y, fa); }
U.gravar(); a.UI.fecharModal(); U._redesenhar(T, true); U._repintarProps();
t(da.hasAttribute("data-mv-ligar") ? "Modelo “" + fa.nome + "” ligado a " + X.nome + "." : "Propriedades de “" + fa.nome + "” aplicadas a " + X.nome + " (sem ligar).");
};
});
return true;
},
abrirEstilos: function () {
if (a.BimVistasUI && a.BimVistasUI.abrirEstilos) return a.BimVistasUI.abrirEstilos();
if (!a.UI || !a.UI.modal) return false;
var T = this.dados(), U = g(T.estilos.categorias), V = function (_) { var $ = k() && k().P6; return $ ? String($.penaMm(T.penas, _, 50)).replace(".", ",") : ""; };
var W = Object.keys(U).map(function (_) {
var $ = U[_];
return "<tr><td>" + v($.nome) + "</td><td>" + $.penaProj + ' <span class="muted">(' + V($.penaProj) + " mm)</span></td><td>" + $.penaCorte + ' <span class="muted">(' + V($.penaCorte) + " mm)</span></td><td>" +
v(g(g(T.estilos.padroesLinha)[$.padraoLinha]).nome || $.padraoLinha) + "</td><td>" + v(g(g(T.estilos.preenchimentos)[$.preenchimento]).nome || "") + "</td></tr>";
}).join("");
var X = (T.penas.escalas || []).map(function (_) { return "<tr><td>1:" + _ + "</td>" + b(T.penas.tabela[String(_)]).map(function ($) { return "<td>" + String($).replace(".", ",") + "</td>"; }).join("") + "</tr>"; }).join("");
var Y = ""; for (var Z = 1; Z <= 16; Z++) Y += "<th>" + Z + "</th>";
a.UI.modal("Estilos de objeto RA", '<p class="muted" style="margin:0 0 8px">Padrão RA de detalhamento (NBR 6492 e NBR 16861:2020): pena de projeção e de corte por categoria (mm a 1:50 entre parênteses). Vale em todas as vistas; a Visibilidade/Sobreposição de cada vista muda só nela.</p>' +
'<div style="max-height:36vh;overflow:auto"><table class="tbl" style="width:100%;font-size:12px"><thead><tr><th>Categoria</th><th>Projeção</th><th>Corte</th><th>Padrão de linha</th><th>Preenchimento</th></tr></thead><tbody>' + W + "</tbody></table></div>" +
'<h4 style="margin:10px 0 4px">Penas (mm de papel)</h4><div style="overflow:auto"><table class="tbl" style="font-size:11px"><thead><tr><th>Escala</th>' + Y + "</tr></thead><tbody>" + X + "</tbody></table></div>",
[{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }]);
return true;
},
abrirOrganizacao: function () {
var T = this, U = m(); if (!U || !a.UI || !a.UI.modal) return false;
var V = U.organizacao(), W = r(), X = this.estado(), Y = W && this.ativo() ? (X.auto || (X.auto = W.normAuto(null))) : null;
var Z = !Y ? "" : '<fieldset style="border:1px solid var(--linha,#ccc);border-radius:6px;padding:8px 10px;margin-top:12px"><legend><b>Plantas automáticas de cada nível</b></legend><p class="muted" style="margin:0 0 6px;font-size:11.5px">Nascem com o nível, já configuradas. Desmarque as que este projeto não usa.</p>' +
W.KITS.map(function ($) { return '<label style="display:flex;gap:8px;align-items:center;padding:3px 0"><input type="checkbox" data-vd-kit="' + $.id + '"' + (Y.desl[$.id] ? "" : " checked") + "> " + v($.grupo) + "</label>"; }).join("") +
(Object.keys(Y.fora).length ? '<label style="display:flex;gap:8px;align-items:center;padding:6px 0 0"><input type="checkbox" data-vd-voltar> Trazer de volta as ' + Object.keys(Y.fora).length + " que foram excluídas</label>" : "") + "</fieldset>";
var _ = '<p class="muted" style="margin:0 0 10px">Organização do navegador: agrupa as vistas do Navegador de projeto. Fica guardado neste aparelho.</p>' +
Object.keys(U.ORGANIZACOES).map(function ($) { return '<label style="display:flex;gap:8px;align-items:center;padding:5px 0"><input type="radio" name="p6-org" value="' + $ + '"' + ($ === V ? " checked" : "") + "> " + v(U.ORGANIZACOES[$]) + "</label>"; }).join("") + Z;
a.UI.modal("Organização do navegador", _, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { var $ = document.querySelector('input[name="p6-org"]:checked');
if (Y) { [].forEach.call(document.querySelectorAll("[data-vd-kit]"), function (ba) { var ca = ba.getAttribute("data-vd-kit"); if (ba.checked) delete Y.desl[ca]; else Y.desl[ca] = 1; }); var aa = document.querySelector("[data-vd-voltar]"); if (aa && aa.checked) Y.fora = {}; T.gravar(); T.completarAuto(X); }
a.UI.fecharModal(); if ($) { U.definirOrganizacao($.value); T._arvore(); t("Navegador organizado: " + U.ORGANIZACOES[$.value] + "."); } } }
]);
return true;
},
_pick: null,
armarPick: function (T, U) {
var V = l(); if (!V || !V._cache[T] || !V._cache[T].el) { u("Abra a vista primeiro.", "aviso"); return false; }
this._pick = { id: T, modo: U, pts: [] };
V._cache[T].el.setAttribute("data-d2-pick", "1");
var W = { recorte: "Região de recorte: clique dois cantos.", chamada: "Chamada de detalhe: clique dois cantos da região.", "chamada-circulo": "Chamada circular: clique o CENTRO e depois um ponto da borda do círculo.", linha: "Linha de detalhe: clique o início e o fim (Esc encerra).", interior: "Elevação interior: clique dentro do cômodo, perto da parede que quer ver.", detalhe: "Detalhe: marque o retângulo (dois cantos, ou aperte, arraste e solte)." }[U];
t(W + " Esc cancela.");
var X = this;
if (!this._esc && typeof document !== "undefined") {
this._esc = function (Y) { if (Y.key === "Escape" && X._pick) { X.cancelarPick(); Y.stopPropagation(); } };
document.addEventListener("keydown", this._esc, true);
}
return true;
},
cancelarPick: function () {
var T = l(), U = this._pick; if (!U) return;
try { if (T && T._cache[U.id] && T._cache[U.id].el) T._cache[U.id].el.removeAttribute("data-d2-pick"); } catch (W) {}
this._pick = null;
if (U.modo === "detalhe") {
try { var V = T._cache[U.id].el.querySelector(".d2-det-pick"); if (V) V.parentNode.removeChild(V); } catch (W) {}
this._barraDetalhe(false);
}
t("Ferramenta encerrada.");
},
clique2d: function (T, U, V) {
var W = this._pick; if (!W || W.id !== T || !V || (U && U.button !== 0)) return false;
W.pts.push(V);
var X = l();
if (W.modo === "detalhe") return this._cliqueDetalhe(T, U);
if (W.modo === "interior") { this.cancelarPick(); if (X && X.criarElevacaoInterior) X.criarElevacaoInterior(T, V); return true; }
if (W.pts.length < 2) { t("Agora o segundo ponto."); return true; }
var Y = W.pts[0], Z = W.pts[1];
if (W.modo === "linha") {
var _ = this.estado().vistas[T];
if (_) { _.linhas2d = _.linhas2d || {}; _.linhas2d["l" + Date.now().toString(36) + Math.floor(Math.random() * 1e3)] = { x1: h(Y[0]), y1: h(Y[1]), x2: h(Z[0]), y2: h(Z[1]), pena: 3 }; this.gravar(); this._redesenhar(T, true); this._repintarProps(); }
W.pts = [Z]; t("Linha gravada. Próximo ponto (Esc encerra)."); return true;
}
this.cancelarPick();
if (W.modo === "chamada-circulo") {
var $ = Math.sqrt(Math.pow(Z[0] - Y[0], 2) + Math.pow(Z[1] - Y[1], 2));
if ($ < 0.05) { u("Círculo pequeno demais: clique a borda mais longe do centro.", "aviso"); return true; }
if (X && X.criarChamada) X.criarChamada(T, { x0: h(Y[0] - $), y0: h(Y[1] - $), x1: h(Y[0] + $), y1: h(Y[1] + $) }, { forma: "circulo", circ: { cx: h(Y[0]), cy: h(Y[1]), r: h($) } });
return true;
}
if (Math.abs(Z[0] - Y[0]) < 0.1 || Math.abs(Z[1] - Y[1]) < 0.1) { u("Região pequena demais: clique dois cantos mais afastados.", "aviso"); return true; }
if (W.modo === "recorte") {
var aa = this.vistaObj(T, X.def(T));
aa.recorte = { ativo: true, visivel: true, x0: h(Math.min(Y[0], Z[0])), y0: h(Math.min(Y[1], Z[1])), x1: h(Math.max(Y[0], Z[0])), y1: h(Math.max(Y[1], Z[1])) };
this.gravar(); this._redesenhar(T, true); this._repintarProps(); t("Região de recorte definida."); return true;
}
if (W.modo === "chamada" && X && X.criarChamada) X.criarChamada(T, { x0: Math.min(Y[0], Z[0]), y0: Math.min(Y[1], Z[1]), x1: Math.max(Y[0], Z[0]), y1: Math.max(Y[1], Z[1]) });
return true;
},
_det: { tipo: "corte", olhar: "auto", escala: "auto" },
armarDetalhe: function () {
var T = l(), U = this._G, V = U && U._bimVxEst ? U._bimVxEst() : null, W = V && T && T.ehVista2d(V.ativa) ? V.ativa : null, X = W ? T.def(W) : null;
if (!X || X.tipo !== "planta") {
var Y = U && U._d2PlantaPadrao ? U._d2PlantaPadrao() : null;
if (!Y) { u("Abra um modelo primeiro.", "aviso"); return false; }
U._d2Abrir(Y, (T.def(Y) || {}).nome || "Planta baixa"); W = Y;
}
try { if (a.BIM && a.BIM.editarArmar) a.BIM.editarArmar(null); } catch ($) {}
this.cancelarPick();
if (!this.armarPick(W, "detalhe")) return false;
try { var Z = a.BimInst, _ = a.BIM; this._pick.R = Z && _ && _.editarEstado ? Z.rede(_.editarEstado().estado, _.familiaAvaliar) : null; } catch ($) { this._pick.R = null; }
this._barraDetalhe(true);
return true;
},
_barraDetalhe: function (T) {
var U = a.BimBarraOpcoes, V = this, W = this._det;
if (!U || !U.externa) return;
if (!T) { U.externa(null); return; }
var X = [
{ id: "tipo", rotulo: "Detalhe em", valor: W.tipo, dica: "Corte: vista em corte com chamadas e cota H. Planta: a chamada de detalhe (entra na numeração das pranchas).",
opcoes: [{ id: "corte", rotulo: "Corte" }, { id: "iso", rotulo: "Isométrico" }, { id: "planta", rotulo: "Planta" }] },
{ id: "olhar", rotulo: "Olhar", valor: W.olhar, dica: "Para onde o corte olha, na planta.",
opcoes: [{ id: "auto", rotulo: "Automático" }, { id: "cima", rotulo: "\u2191" }, { id: "baixo", rotulo: "\u2193" }, { id: "esq", rotulo: "\u2190" }, { id: "dir", rotulo: "\u2192" }] },
{ id: "escala", rotulo: "Escala", valor: W.escala, dica: "Automática: a maior em que o desenho cabe em 180 \u00D7 150 mm.",
opcoes: [{ id: "auto", rotulo: "Automática" }, { id: "5", rotulo: "1:5" }, { id: "10", rotulo: "1:10" }, { id: "20", rotulo: "1:20" }, { id: "25", rotulo: "1:25" }] }
];
if (W.tipo === "iso" && a.DetalheIso) X.splice(1, 0, { id: "sistemas", rotulo: "Sistemas", valor: W.sistemas || "", dica: "O que o isométrico mostra. \"Uma vista para cada\" cria uma por sistema que existir na região.",
opcoes: a.DetalheIso.OPCOES.concat([{ id: "cada", rotulo: "Uma vista para cada" }]) });
U.externa({ rotulo: "Detalhe", campos: X, mudar: function (Y, Z) { W[Y] = Z; if (Y === "tipo") V._barraDetalhe(true); V._mostrarDetalhe(); } });
},
_cliqueDetalhe: function (T, U) {
var V = this._pick, W = l(), X = this._det;
if (U) V.tela = { x: U.clientX, y: U.clientY };
if (V.pts.length < 2) { t("Agora o canto oposto (ou arraste e solte)."); return true; }
var Y = V.pts[0], Z = V.pts[1], _ = { x0: h(Math.min(Y[0], Z[0])), z0: h(Math.min(Y[1], Z[1])), x1: h(Math.max(Y[0], Z[0])), z1: h(Math.max(Y[1], Z[1])) };
if (_.x1 - _.x0 < 0.1 || _.z1 - _.z0 < 0.1) { V.pts.pop(); u("Região pequena demais: marque o canto oposto mais longe.", "aviso"); return true; }
this.cancelarPick();
if (X.tipo === "planta") { if (W && W.criarChamada) W.criarChamada(T, { x0: _.x0, y0: _.z0, x1: _.x1, y1: _.z1 }); return true; }
if (W && W.criarDetalheArea) W.criarDetalheArea(T, _, { tipo: X.tipo, olhar: X.olhar, escala: X.escala === "auto" ? null : X.escala, sistemas: X.sistemas || "" });
return true;
},
mover2d: function (T, U, V) {
var W = this._pick; if (!W || W.modo !== "detalhe" || W.id !== T || !V) return;
W.ult = V; this._mostrarDetalhe();
},
solta2d: function (T, U, V) {
var W = this._pick; if (!W || W.modo !== "detalhe" || W.id !== T || !V || !U || U.button !== 0 || W.pts.length !== 1 || !W.tela) return false;
if (Math.abs(U.clientX - W.tela.x) + Math.abs(U.clientY - W.tela.y) < 10) return false;
W.pts.push(V); return this._cliqueDetalhe(T, null);
},
_mostrarDetalhe: function () {
var T = this._pick, U = l(), V = a.DetalheCorte;
if (!T || T.modo !== "detalhe" || !T.pts.length || !T.ult || !U || !V) return;
var W = U._cache[T.id]; if (!W || !W.svg || typeof document === "undefined") return;
var X = T.pts[0], Y = T.ult, Z = "http://www.w3.org/2000/svg", _ = W.svg.querySelector(".d2-det-pick");
if (!_) { _ = document.createElementNS(Z, "g"); _.setAttribute("class", "d2-det-pick"); _.setAttribute("style", "pointer-events:none"); W.svg.appendChild(_); }
var $ = Math.min(X[0], Y[0]), aa = Math.max(X[0], Y[0]), ba = Math.min(X[1], Y[1]), ca = Math.max(X[1], Y[1]);
var da = '<rect x="' + $ + '" y="' + ba + '" width="' + (aa - $) + '" height="' + (ca - ba) + '" style="fill:var(--d2-sel,#1c6fd6);fill-opacity:.08;stroke:var(--d2-sel,#1c6fd6);stroke-width:1.5;stroke-dasharray:6 4" vector-effect="non-scaling-stroke"/>';
if (this._det.tipo === "corte" && aa - $ > 0.05 && ca - ba > 0.05) {
var ea = V.linhaDoRet(T.R, { x0: $, z0: ba, x1: aa, z1: ca }, this._det.olhar), fa = ea.linha, ga = null;
try { ga = W.svg.getScreenCTM(); } catch (ka) { ga = null; }
var ha = ga && ga.a ? 1 / Math.abs(ga.a) : 0.01;
var ia = ea.olhar === "dir" ? 1 : ea.olhar === "esq" ? -1 : 0, ja = ea.olhar === "baixo" ? 1 : ea.olhar === "cima" ? -1 : 0;
da += '<line x1="' + fa.ax + '" y1="' + fa.az + '" x2="' + fa.bx + '" y2="' + fa.bz + '" style="stroke:var(--d2-sel,#1c6fd6);stroke-width:2.5" vector-effect="non-scaling-stroke" class="d2-det-linha"/>';
[[fa.ax, fa.az], [fa.bx, fa.bz]].forEach(function (ka) {
var la = ka[0] + ia * 16 * ha, ma = ka[1] + ja * 16 * ha, na = -ja * 6 * ha, oa = ia * 6 * ha;
da += '<path d="M' + la + " " + ma + "L" + (ka[0] + na) + " " + (ka[1] + oa) + "L" + (ka[0] - na) + " " + (ka[1] - oa) + 'Z" class="d2-det-seta" data-olhar="' + ea.olhar + '" style="fill:var(--d2-sel,#1c6fd6)"/>';
});
}
_.innerHTML = da;
},
registrar: function (T, U) {
this._G = U || this._G;
if (!this.ativo() || !a.BimRibbon) return false;
var V = this, W = a.BimRibbon;
this.carregarDados();
W.acrescentar("vista", "Vista", "Criar", [
{ id: "planta-nova", rotulo: "Planta…", icone: "planta", grande: true, dica: "Planta de QUALQUER nível: escolha o(s) nível(is), o tipo (piso, estrutural/fôrma, forro, fundação), o modelo de vista RA, a escala e o nome. Uma vista por nível, sem trocar o Nível atual." },
{ id: "elevacao-vista", rotulo: "Elevação", icone: "casa", grande: true, dica: "Elevação da construção (Norte, Sul, Leste, Oeste): a marca fica na planta, a vista abre numa aba e entra no Navegador › Elevações." },
{ id: "elevacao-interior", rotulo: "Elevação\ninterior", icone: "casa", dica: "Clique dentro do cômodo, perto da parede: a elevação interior olha para ela, recortada pelas paredes do cômodo." },
{ id: "planta-forro", rotulo: "Planta\nde forro", icone: "planta", dica: "Planta de forro refletido do nível de trabalho: corte a 2,30 m olhando para CIMA, desenhada como a planta (o forro, as vigas e a laje acima)." },
{ id: "planta-estrutural", rotulo: "Planta\nestrutural", icone: "estrutura", dica: "Planta estrutural (fôrma) do nível de trabalho, com o modelo de vista Planta Estrutural RA: sem mobiliário, portas e instalações; paredes em meio-tom." },
{ id: "chamada-detalhe", rotulo: "Chamada de\ndetalhe", icone: "alvo", dica: "Desenhe um retângulo na planta ou no corte: a região vira uma vista de detalhe em escala maior (1:20), com a marca na vista-mãe (bolha com o número e, quando a vista está numa folha, o número da folha). Na vista de detalhe, Anotar › texto, nota-chave, linha de detalhe e cota." },
{ id: "chamada-circular", rotulo: "Chamada\ncircular", icone: "alvo", dica: "Chamada de detalhe em CÍRCULO: clique o centro e um ponto da borda. Mesma vista de detalhe (escala própria, anotações, folha), com a marca redonda na vista-mãe." },
{ id: "vista-desenho", rotulo: "Vista de\ndesenho", icone: "regua", dica: "Vista de desenho: um papel em branco em escala, para detalhe típico com linhas de detalhe (sem o modelo)." },
{ id: "duplicar-vista", rotulo: "Duplicar\nvista", icone: "copiar", dica: "Duplica a vista 2D ativa com os mesmos parâmetros e V/G próprio." }
]);
W.acrescentar("vista", "Vista", "Gráficos", [
{ id: "modelos-vista", rotulo: "Modelos\nde vista", icone: "camadas", dica: "Modelos de vista RA (planta arquitetônica, forro, estrutural, fundação, elevação, corte, detalhe, desenho): ligar à vista trava os parâmetros." },
{ id: "visual-pronto", rotulo: "Modelos\nprontos", icone: "pincel", dica: "Modelos de vista prontos, com miniatura: Humanizado, Executivo Leve, Técnico em Cinza e outros. Muda a planta, o corte, a fachada, o 3D e a folha." },
{ id: "vg-vista", rotulo: "Visibilidade/\nGráficos", icone: "olho", dica: "Visibilidade/Sobreposição de gráficos (VV): mostrar, meio-tom, pena e padrão por categoria e por filtro — só nesta vista." },
{ id: "estilos-objeto", rotulo: "Estilos de\nobjeto", icone: "pincel", dica: "Estilos de objeto RA: a pena de projeção e de corte de cada categoria, o padrão de linha e o preenchimento por material (Padrão RA de detalhamento)." },
{ id: "navegador-org", rotulo: "Organizar\nnavegador", icone: "lista", dica: "Organização do navegador: vistas por tipo, por disciplina ou por nível." }
]);
function X() {
var $ = V._G, aa = $ && $._bimVxEst ? $._bimVxEst() : null, ba = l();
return aa && ba && ba.ehVista2d(aa.ativa) ? aa.ativa : null;
}
function Y() {
var $ = X(), aa = l(), ba = $ && aa ? aa.def($) : null;
if (ba && ba.tipo === "planta" && ba.nivel) return ba.nivel;
try { var ca = V._G && V._G._d2PlantaPadrao ? V._G._d2PlantaPadrao() : null, da = ca ? aa.def(ca) : null; return da ? da.nivel : null; } catch (ea) { return null; }
}
T["planta-nova"] = function () { V.abrirCriarPlanta({}); return true; };
T["elevacao-vista"] = function () { V.escolherElevacao(); return true; };
T["elevacao-interior"] = function () {
var $ = X(), aa = l(), ba = $ ? aa.def($) : null;
if (!ba || ba.tipo !== "planta") { var ca = V._G && V._G._d2PlantaPadrao ? V._G._d2PlantaPadrao() : null; if (!ca) { u("Abra um modelo primeiro.", "aviso"); return true; } V._G._d2Abrir(ca, (aa.def(ca) || {}).nome || "Planta baixa"); $ = ca; }
V.armarPick($, "interior"); return true;
};
T["planta-forro"] = function () { var $ = Y(); if (!$) { u("Abra um modelo primeiro: a planta de forro é cortada dele.", "aviso"); return true; } l().criarPlantaP6("forro", $); return true; };
T["planta-estrutural"] = function () { var $ = Y(); if (!$) { u("Abra um modelo primeiro.", "aviso"); return true; } l().criarPlantaP6("estrutural", $); return true; };
T["chamada-detalhe"] = function () {
var $ = X(), aa = l(), ba = $ ? aa.def($) : null;
if (!ba || ba.tipo === "desenho") { u("Abra uma planta, corte ou elevação 2D e use a Chamada de detalhe nela.", "aviso"); return true; }
V.armarPick($, "chamada"); return true;
};
try { W.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-detalhe", rotulo: "Detalhe", icone: "alvo", dica: "Desenhe um retângulo na planta em volta do trecho: sai o detalhe em corte, com chamadas e cota H. Na barra de opções, \"Planta\" faz a chamada de detalhe numerada das pranchas (no Gerar pranchas você escolhe os sistemas de cada uma)." }]); } catch ($) { }
try { var Z = a.BimDisciplinas; if (Z && Z.declarar) Z.declarar(["hid-detalhe"], "hidraulica"); } catch ($) { }
try { W.acrescentar("vista", "Vista", "Criar", [{ id: "detalhe-area", rotulo: "Detalhe por\nretângulo", icone: "alvo", dica: "Desenhe um retângulo na planta: sai o detalhe em corte, com a parede, o piso, a tubulação inteira, as chamadas e a cota H. Vai para o Navegador e você arrasta para a folha." }]); } catch ($) {}
T["detalhe-area"] = function () { V.armarDetalhe(); return true; };
T["hid-detalhe"] = function () { V.armarDetalhe(); return true; };
T["chamada-circular"] = function () {
var $ = X(), aa = l(), ba = $ ? aa.def($) : null;
if (!ba || ba.tipo === "desenho") { u("Abra uma planta, corte ou elevação 2D e use a Chamada circular nela.", "aviso"); return true; }
V.armarPick($, "chamada-circulo"); return true;
};
T["vista-desenho"] = function () { l().criarDesenhoP6(); return true; };
T["duplicar-vista"] = function () { var $ = X(); if (!$) { u("Ative uma vista 2D (planta, corte, elevação) para duplicar.", "aviso"); return true; } V.duplicarVista($); return true; };
T["modelos-vista"] = function () { V.abrirModelos(X()); return true; };
T["visual-pronto"] = function () { if (a.BimVisualUI) a.BimVisualUI.abrir(); return true; };
T["vg-vista"] = function () {
var $ = X();
if (!$) {
var aa = V._G, ba = aa && aa._bimVxEst ? aa._bimVxEst() : null, ca = ba && ba.ativa ? ba.ativa : "3d";
if (V.ehVista3d(ca)) { V.abrirVG(ca); return true; }
u("A Visibilidade/Gráficos vale nas vistas 2D (planta, corte, elevação) e na vista 3D: abra uma delas.", "aviso"); return true;
}
V.abrirVG($); return true;
};
T["estilos-objeto"] = function () { V.abrirEstilos(); return true; };
T["navegador-org"] = function () { V.abrirOrganizacao(); return true; };
try { var _ = a.BimPrecisao; if (_ && !(_.ATALHOS && _.ATALHOS.VV)) { _.ATALHOS_CMD = _.ATALHOS_CMD || {}; if (!_.ATALHOS_CMD.VV) _.ATALHOS_CMD.VV = "vg-vista"; } } catch ($) {}
this._registrarRamos();
return true;
},
escolherElevacao: function () {
var T = l(); if (!T || !a.UI || !a.UI.modal) return false;
var U = { norte: "Norte", sul: "Sul", leste: "Leste", oeste: "Oeste" };
function V(W) { a.UI.fecharModal(); var X = null; W.forEach(function (Y) { X = T.criarElevacao(Y, { abrir: false }) || X; }); if (X) T.abrir(X.id); }
a.UI.modal("Elevação", '<p class="muted" style="margin:0">A marca fica fora do modelo, olhando para ele; a vista abre numa aba e entra em Navegador › Elevações. Norte = para cima na planta.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }].concat(Object.keys(U).map(function (W) { return { texto: U[W], onClick: function () { V([W]); } }; }))
.concat([{ texto: "As quatro", classe: "primary", onClick: function () { V(["norte", "leste", "oeste", "sul"]); } }]));
return true;
},
abrirCriarPlanta: function (T) {
T = T || {};
var U = this, V = l(), W = a.UI;
if (!V || !W || !W.modal) return false;
var X = []; try { X = V.niveis(); } catch (da) { X = []; }
if (!X.length) { u("Esta obra ainda não tem níveis: crie os níveis (Arquitetura › Referência › Níveis) e volte aqui.", "aviso"); return false; }
var Y = {}; b(T.nivelIds).forEach(function (da) { Y[String(da)] = 1; });
if (!Object.keys(Y).length) {
var Z = null; try { Z = a.BimArqUI && a.BimArqUI.nivelAtivo ? a.BimArqUI.nivelAtivo() : null; } catch (da) { Z = null; }
Y[String(Z ? Z.id : X[0].id)] = 1;
}
var _ = this.tipoPlanta(T.tipoId) || this.TIPOS_PLANTA[0];
var $ = this._plDlg = { nomeMexido: false };
var aa = '<div class="pl6" style="display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:start;font-size:12.5px">' +
'<b style="padding-top:2px">Nível(is)</b><div data-pl6="niveis" style="max-height:170px;overflow:auto;border:1px solid var(--borda,#ccc);border-radius:6px;padding:4px 8px">' +
X.slice().sort(function (da, ea) { return (+ea.y || 0) - (+da.y || 0); }).map(function (da) {
return '<label style="display:flex;gap:6px;align-items:center;padding:3px 0"><input type="checkbox" data-pl6-niv="' + v(da.id) + '"' + (Y[String(da.id)] ? " checked" : "") + "> " +
v(da.nome) + ' <span class="muted">' + ((+da.y || 0) >= 0 ? "+" : "") + (+da.y || 0).toFixed(2).replace(".", ",") + " m</span></label>";
}).join("") + "</div>" +
'<label for="pl6-tipo"><b>Tipo</b></label><select id="pl6-tipo" data-pl6="tipo">' +
this.TIPOS_PLANTA.map(function (da) { return '<option value="' + da.id + '"' + (da.id === _.id ? " selected" : "") + ">" + v(da.rotulo) + "</option>"; }).join("") + "</select>" +
'<label for="pl6-modelo"><b>Modelo de vista</b></label><select id="pl6-modelo" data-pl6="modelo"></select>' +
'<label for="pl6-escala"><b>Escala</b></label><div><select id="pl6-escala" data-pl6="escala">' + C.map(function (da) { return '<option value="' + da + '"' + (da === 50 ? " selected" : "") + ">1:" + da + "</option>"; }).join("") + "</select>" +
' <span class="muted" data-pl6="escala-nota" style="font-size:11px"></span></div>' +
'<label for="pl6-nome"><b>Nome</b></label><div><input id="pl6-nome" data-pl6="nome" type="text" style="width:100%" value="' + v(_.nome + " — " + this.MARCA_NIVEL) + '">' +
'<div class="muted" style="font-size:10.5px;margin-top:2px">' + v(this.MARCA_NIVEL) + " vira o nome de cada nível marcado.</div></div>" +
"</div>" +
'<div data-pl6="previa" class="bim-aviso bim-aviso-info" style="margin-top:10px;font-size:12px"></div>' +
'<p class="muted" style="margin:8px 0 0;font-size:11px">Uma vista por nível marcado, sem trocar o Nível atual. A vista abre numa aba e entra no Navegador no grupo do tipo; depois, em Propriedades, dá para trocar o tipo, o modelo de vista, a faixa da vista e o nome.</p>';
W.modal("Planta", aa, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { W.fecharModal(); } },
{ texto: "Criar", classe: "primary", onClick: function () { U._plCriarDoDialogo(); } }
]);
var ba = document.querySelector("#modal-bg .modal"); if (!ba) return true;
var ca = function (da) { return ba.querySelector('[data-pl6="' + da + '"]'); };
ca("tipo").onchange = function () { U._plTipoMudou(ba, true); };
ca("modelo").onchange = function () { U._plTipoMudou(ba, false); };
ca("escala").onchange = function () { U._plPrevia(ba); };
ca("nome").oninput = function () { $.nomeMexido = true; U._plPrevia(ba); };
ba.querySelectorAll("[data-pl6-niv]").forEach(function (da) { da.onchange = function () { U._plPrevia(ba); }; });
this._plTipoMudou(ba, true);
return true;
},
_plLer: function (T) {
var U = function (Y) { return T.querySelector('[data-pl6="' + Y + '"]'); }, V = l(), W = [];
try { W = V.niveis(); } catch (Y) { W = []; }
var X = []; T.querySelectorAll("[data-pl6-niv]").forEach(function (Y) { if (Y.checked) X.push(Y.getAttribute("data-pl6-niv")); });
return { niveis: W.map(function (Y) { return { id: Y.id, nome: Y.nome }; }), nivelIds: X, tipoId: U("tipo").value, modeloId: U("modelo").value || null, escala: U("escala").value, nome: U("nome").value };
},
_plTipoMudou: function (T, U) {
var V = this, W = this.estado(), X = function (aa) { return T.querySelector('[data-pl6="' + aa + '"]'); };
var Y = this.tipoPlanta(X("tipo").value) || this.TIPOS_PLANTA[0];
if (U) {
var Z = this.modelos(W, Y.tipo);
X("modelo").innerHTML = '<option value="">&lt;Nenhum&gt;</option>' + Z.map(function (aa) { return '<option value="' + v(aa.id) + '"' + (aa.id === Y.modelo ? " selected" : "") + ">" + v(aa.nome) + "</option>"; }).join("");
if (!this._plDlg || !this._plDlg.nomeMexido) X("nome").value = Y.nome + " — " + this.MARCA_NIVEL;
}
var _ = this.modelo(W, X("modelo").value), $ = !!(_ && _.campos && _.campos.escala && _.valores && _.valores.escala);
if ($) X("escala").value = String(_.valores.escala);
X("escala").disabled = $;
X("escala-nota").textContent = $ ? "controlada pelo modelo de vista (escolha <Nenhum> para outra)" : "";
this._plPrevia(T);
},
_plPrevia: function (T) {
var U = T.querySelector('[data-pl6="previa"]'); if (!U) return null;
var V = this.planejarPlantas(this.estado(), this._plLer(T), this._nomesNativos());
if (!V.ok) { U.className = "bim-aviso bim-aviso-alerta"; U.textContent = V.erro; return V; }
U.className = "bim-aviso bim-aviso-info";
U.innerHTML = "<b>Vai criar " + V.itens.length + (V.itens.length === 1 ? " vista" : " vistas") + ":</b> " + V.itens.map(function (W) {
return v(W.nome) + (W.igual ? ' <span style="color:var(--amarelo)">(já existe uma igual: “' + v(W.igual) + "”)</span>" : "");
}).join("; ");
return V;
},
_plCriarDoDialogo: function () {
var T = document.querySelector("#modal-bg .modal"); if (!T) return null;
var U = this.planejarPlantas(this.estado(), this._plLer(T), this._nomesNativos());
if (!U.ok) { u(U.erro, "aviso"); return null; }
if (a.UI && a.UI.fecharModal) a.UI.fecharModal();
return this.criarPlantas(U.itens);
},
criarPlantas: function (T) {
var U = this, V = l(); if (!V) return [];
var W = b(T).map(function (Z) {
return U.criar(Z.tipo, { nome: Z.nome, nivelId: Z.nivelId, modeloId: Z.modeloId || null, semModelo: !Z.modeloId, escala: Z.escala });
});
if (!W.length) return W;
try { Object.keys(V._cache || {}).forEach(function (Z) { var _ = V.def(Z); if (_ && _.tipo !== "desenho") V.redesenhar(Z, false); }); } catch (Z) {}
try { V._avisarMudou(); } catch (Z) {}
W.forEach(function (Z) { try { V.abrir(Z.id); } catch (_) {} });
var X = b(T).filter(function (Z) { return Z.repetida || Z.igual; });
var Y = (W.length === 1 ? "“" + W[0].nome + "” criada" : W.length + " plantas criadas (" + W.map(function (Z) { return Z.nome; }).join("; ") + ")") + ": está no Navegador › Vistas.";
u(Y, "ok"); t(Y);
if (X.length) u("Já existia vista com o mesmo nome ou igual: " + X.map(function (Z) { return "“" + Z.nome + "”" + (Z.igual ? " (igual a “" + Z.igual + "”)" : ""); }).join("; ") + ". As novas ficaram com (2), (3)…", "aviso");
return W;
},
_registrarRamos: function () {
var T = m(), U = this; if (!T || this._ramosOk) return;
this._ramosOk = true;
T.registrar({ id: "vistas", montar: function (V) { return U.ativo() ? U.ramoVistas(V) : null; } });
T.registrar({ id: "legendas", depois: "vistas", montar: function () {
return U.ativo() ? { id: "legendas", rotulo: "Legendas", icone: "lista", aberto: false, filhos: [{ id: "leg:vazio", rotulo: "Nenhuma — chegam com a anotação (P7); use uma vista de desenho", icone: "regua", fn: function () { var V = l(); if (V) V.criarDesenhoP6(); } }] } : null;
} });
T.registrar({ id: "fam", montar: function () { return U.ativo() ? U.ramoFamilias() : null; } });
T.registrar({ id: "grupos", depois: "fam", montar: function () {
return U.ativo() ? { id: "grupos", rotulo: "Grupos", icone: "camadas", aberto: false, filhos: [{ id: "grp:vazio", rotulo: "Nenhum — grupos chegam na P10; conjuntos de seleção em Vista › Conjuntos", icone: "camadas", acao: "conjuntos" }] } : null;
} });
},
itensVistas: function () {
var T = this._itensVistas0();
var U = this.estado();
T.forEach(function (V) { var W = U && U.vistas ? U.vistas[V.id] : null; if (!W) return; if (W.modeloId) V.modeloId = W.modeloId; if (W.etapaProj) V.etapa = W.etapaProj; });
return T;
},
_itensVistas0: function () {
var T = l(), U = this.estado(), V = [], W = this; if (!T) return V;
this.completarAuto(U);
var X = r(), Y = a.BimPrevia, Z = {}, _ = []; try { _ = T.niveis(); } catch (ba) { _ = []; }
function $(ba) {
if (g(U.auto && U.auto.desl)[ba]) return false;
if (Z[ba] == null) { try { Z[ba] = !Y || !Y.disciplina || !!Y.disciplina(X.kit(ba).disc); } catch (ca) { Z[ba] = true; } }
return Z[ba];
}
_.forEach(function (ba) { var ca = T.idPlanta(ba.id), da = U.vistas[ca]; V.push({ id: ca, tipo: "planta", nome: (da && da.nome) || "Planta baixa — " + ba.nome, disciplina: da ? da.disciplina : "arquitetura", nivel: ba.nome, nivelId: ba.id, icone: "planta" }); });
var aa = []; try { aa = T.cortes(); } catch (ba) { aa = []; }
aa.forEach(function (ba) { var ca = T.idCorte(ba.id), da = U.vistas[ca]; V.push({ id: ca, tipo: "corte", nome: (da && da.nome) || "Corte " + ba.letra, disciplina: da ? da.disciplina : "arquitetura", icone: "corte" }); });
Object.keys(U.vistas).forEach(function (ba) {
if (!/^d2v-/.test(ba)) return;
var ca = U.vistas[ba], da = _.filter(function (ea) { return String(ea.id) === String(ca.nivelId); })[0];
if (X && X.ehAuto(ba) && (!da || !$(X.kitDoId(ba)))) return;
V.push({ id: ba, kit: X ? X.kitDaVista(ba, ca) : null, auto: !!(X && X.ehAuto(ba)), tipo: ca.tipo, nome: ca.nome, disciplina: W.efetivo(ca, U).disciplina, nivel: da ? da.nome : "", nivelId: da ? da.id : null, interior: !!ca.interior, detalhe: !!ca.detalhe,
icone: { forro: "planta", estrutural: "estrutura", elevacao: "casa", corte: "corte", chamada: "alvo", desenho: "regua" }[ca.tipo] || "planta" });
});
return V;
},
ramoVistas: function (T) {
var U = this, V = (T && T.G) || this._G, W = m(), X = W ? W.organizacao() : "tipo";
var Y = this.itensVistas(), Z = W && W.etapa ? W.etapa() : "todas";
if (Z !== "todas" && W.filtrarEtapa) Y = W.filtrarEtapa(Y, Z);
var _ = this.arvoreVistas(Y, X);
(function ca(da) { da.forEach(function (ea) {
if (ea.vistaId) {
var fa = ea.vistaId, ga = ea.rotulo; ea.fn = function () { if (V && V._d2Abrir) V._d2Abrir(fa, ga); };
if (ea.nivelId != null && V && V._nivMenu) ea.menu = V._nivMenu(ea.nivelId).concat([{ id: "vista-duplicar", rotulo: "Duplicar esta vista", fn: function () { U.duplicarVista(fa); } }]);
if (a.BimVistasUI && a.BimVistasUI.menuVista) ea.menu = a.BimVistasUI.menuVista(fa, ga, ea.menu);
}
if (ea.filhos) ca(ea.filhos);
}); })(_);
var $ = { id: "p6:criar", rotulo: "+ Criar vista", icone: "mais", aberto: false, filhos: [
{ id: "p6:c:planta", rotulo: "+ Planta… (nível, tipo, modelo)", icone: "planta", fn: function () { U.abrirCriarPlanta({}); } },
{ id: "p6:c:elev", rotulo: "+ Elevação (N, S, L, O)", icone: "casa", fn: function () { U.escolherElevacao(); } },
{ id: "p6:c:forro", rotulo: "+ Planta de forro", icone: "planta", fn: function () { try { a.BimShell.executar("planta-forro"); } catch (ca) {} } },
{ id: "p6:c:estr", rotulo: "+ Planta estrutural", icone: "estrutura", fn: function () { try { a.BimShell.executar("planta-estrutural"); } catch (ca) {} } },
{ id: "p6:c:corte", rotulo: "+ Corte (traçar na planta)", icone: "corte", fn: function () { try { a.BimShell.executar("corte-2d"); } catch (ca) {} } },
{ id: "p6:c:des", rotulo: "+ Vista de desenho", icone: "regua", fn: function () { var ca = l(); if (ca) ca.criarDesenhoP6(); } }
] };
var aa = { id: "v3d", rotulo: "Vistas 3D", icone: "cubo", filhos: b(T && T.v3d) };
var ba = _.concat([aa]);
if (T && T.pontosDeVista) ba.push(T.pontosDeVista);
ba.push($);
return { id: "vistas", rotulo: "Vistas (" + (W ? W.ORGANIZACOES[X] : "todas") + ")", icone: "planta", filhos: ba };
},
ramoFamilias: function () {
var T = [], U = {}, V = [];
try { var W = a.FamiliasRA; T = W && W.lista ? b(W.olharLista ? W.olharLista(false, true) : W.listaMenu ? W.listaMenu() : W.lista()) : []; } catch (_) { T = []; }
var X = a.Familia, Y = (X && X.CATEGORIAS) || {};
T.forEach(function (_) { var $ = _.categoria || "generico"; if (!U[$]) { U[$] = []; V.push($); } U[$].push(_); });
var Z = V.sort().map(function (_) {
var $ = typeof Y[_] === "string" ? Y[_] : (Y[_] && Y[_].rotulo) || (_.charAt(0).toUpperCase() + _.slice(1));
return { id: "famc:" + _, rotulo: $, icone: "familia", n: U[_].length, aberto: false,
filhos: U[_].map(function (aa) { return { id: "fam:" + aa.id, rotulo: aa.nome, icone: "familia", acao: "familias-param" }; }) };
});
if (!Z.length) return { id: "fam", rotulo: "Famílias", icone: "tabela", acao: "familias" };
Z.push({ id: "fam:bib", rotulo: "Abrir a biblioteca de famílias…", icone: "familia", acao: "familias-param" });
return { id: "fam", rotulo: "Famílias", icone: "tabela", aberto: false, filhos: Z };
},
_redesenhar: function (T, U) { var V = l(); if (!V || !V._cache[T]) return; try { if (U) V.atualizar(T); else V.redesenhar(T, false); } catch (W) {} },
_redesenharAbertas: function (T) { var U = l(), V = this; if (!U) return; Object.keys(U._cache || {}).forEach(function (W) { V._redesenhar(W, T); }); },
_redesenharPlantas: function () { var T = l(); if (!T) return; Object.keys(T._cache || {}).forEach(function (U) { var V = T.def(U); if (V && V.tipo === "planta") { try { T.redesenhar(U, false); } catch (W) {} } }); },
mudarEstilo: function (T, U) {
var V = s(), W = l(), X = W && W.def ? W.def(T) : null; if (!V || !X) return false;
var Y = this.vistaObj(T, X); if (!Y || !V.estilo(U)) return false;
var Z = false, _ = this;
this.mutar("Estilo da vista", [{ a: "vistas", k: T }], function () { Z = V.aplicar(Y, U, { faixaPadrao: F }); if (!Z) return false; });
if (!Z) return false;
this._redesenhar(T, true); this._arvore(); this._repintarProps();
try { if (a.BimVistasUI && a.BimVistasUI.aoMudar) a.BimVistasUI.aoMudar(); } catch ($) {}
t("Estilo da vista: " + V.estilo(U).rotulo + ". Ctrl+Z desfaz.");
return true;
},
_arvore: function () { try { if (this._G && this._G._nivArvore) this._G._nivArvore(); } catch (T) {} },
_repintarProps: function () { try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (T) {} },
_renomearAba: function (T, U) {
var V = this._G; if (!V) return;
try {
var W = V._bimVxAchar && V._bimVxAchar(T); if (W) W.nome = U;
var X = V._bimVxTela && V._bimVxTela(T), Y = X ? X.querySelector(".bim-tela-rot") : null; if (Y) Y.textContent = U;
if (V._bimVxDocs) V._bimVxDocs();
} catch (Z) {}
this._arvore();
},
OP: "vistaAjuste",
ehOp: function (T) { return T === "vistaAjuste"; },
opValida: function (T) {
if (!T || T.op !== "vistaAjuste" || T.id == null || !Array.isArray(T.muda) || !T.muda.length || T.muda.length > 200) return false;
var U = { vistas: 1, modelos: 1, estilosObj: 1, vg3d: 1, visual: 1 };
return T.muda.every(function (V) {
return !!V && typeof V === "object" && U[V.a] === 1 && typeof V.k === "string" && V.k.length > 0 && V.k.length < 120 &&
(V.antes == null || (typeof V.antes === "object" && !Array.isArray(V.antes))) && (V.depois == null || (typeof V.depois === "object" && !Array.isArray(V.depois))) &&
!S(V.antes) && !S(V.depois);
});
},
_snap: function (T, U) { var V = g(this.estado()[T]); return V[U] != null ? f(V[U]) : null; },
mutar: function (T, U, V) {
var W = this, X = b(U), Y = X.map(function ($) { return W._snap($.a, $.k); });
var Z = V();
if (Z === false) return Z;
var _ = [];
X.forEach(function ($, aa) {
var ba = W._snap($.a, $.k);
if (JSON.stringify(Y[aa]) !== JSON.stringify(ba)) _.push({ a: $.a, k: $.k, pv: N, antes: Y[aa], depois: ba });
});
if (!_.length) return Z === undefined ? true : Z;
this.gravar();
this._empurrarOp(T, _);
try { if (a.BimVistasUI && a.BimVistasUI.aoMudar) a.BimVistasUI.aoMudar(); } catch ($) {}
return Z === undefined ? true : Z;
},
_empurrarOp: function (T, U) {
var V = a.BIM; if (!V || !V.b2Op) return false;
var W = { op: "vistaAjuste", id: "va-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), rotulo: c(T).slice(0, 80), muda: U };
try { return !!V.b2Op(W); } catch (X) { return false; }
},
restaurar: function (T, U) {
var V = this.estado(), W = this, X = false, Y = [], Z = [], _ = [], $ = false;
b(T).forEach(function (ba) {
if (ba.a === "vg3d" && !V.vg3d) V.vg3d = {};
if (ba.a === "visual") { if (!V.visual) V.visual = {}; $ = true; }
var ca = V[ba.a]; if (!ca) return;
var da = ba[U === "antes" ? "antes" : "depois"];
if (da && !(e(ba.pv, 0) >= N)) da = Q(ba.a, da);
if (ba.a === "vistas" && r()) r().marcarFora(V, ba.k, da == null);
if (da == null) { delete ca[ba.k]; if (ba.a === "vistas") Z.push(ba.k); }
else {
ca[ba.k] = ba.a === "vistas" ? W.normVista(i({}, da, { id: ba.k })) : ba.a === "modelos" ? W.normModelo(i({}, da, { id: ba.k })) : ba.a === "vg3d" ? o().normEntrada(da) : ba.a === "visual" ? q(da) : W.normEstiloObj(da);
if ((ba.a === "vg3d" || ba.a === "visual") && !ca[ba.k]) delete ca[ba.k];
if (ba.a === "vistas") Y.push(ba.k);
}
if (ba.a === "vg3d") _.push(ba.k);
else if (ba.a === "visual") return;
else if (ba.a !== "vistas") X = true;
});
this.gravar();
_.forEach(function (ba) { try { W.aplicar3d(ba); } catch (ca) {} });
if ($) this._visualMudou();
var aa = l();
Z.forEach(function (ba) { try { var ca = W._G; if (ca && ca._bimVxAchar && ca._bimVxAchar(ba)) ca._bimVxFechar(ba); } catch (da) {} });
if (X) this._redesenharAbertas(true);
else b(T).forEach(function (ba) { if (ba.a === "vistas") W._redesenhar(ba.k, true); });
Y.forEach(function (ba) { try { var ca = V.vistas[ba]; if (ca && ca.nome) W._renomearAba(ba, ca.nome); } catch (da) {} });
this._arvore(); this._repintarProps();
try { if (a.BimVistasUI && a.BimVistasUI.aoMudar) a.BimVistasUI.aoMudar(); } catch (ba) {}
return true;
}
};
function S(T) {
if (Array.isArray(T)) return true;
if (T && typeof T === "object") { for (var U in T) { if (S(T[U])) return true; } }
return false;
}
(function T() {
var U = a.BimEdit; if (!U && typeof require === "function") { try { U = require("./bimedit.js"); } catch (V) { U = null; } }
if (!U || !U.estender) return;
U.estender({ nome: "vistaAjuste",
aplicar: function (V) { return !!(V && V.op === "vistaAjuste"); },
valida: function (V) { return V && V.op === "vistaAjuste" ? R.opValida(V) : undefined; } });
})();
a.BimModeloVista = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
