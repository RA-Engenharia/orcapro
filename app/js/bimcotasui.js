/*RA:fe00094fc374fe178267e75c14637ff6:bba5c6be97dcc6118c926cfcee43de3a*/
(function (a) {
"use strict";
var b = "cota3d";
var c = "orcapro:bim:cotas:cfg:v1";
var d = { "p7-cota-alinhada": "alinhada", "cota-continua": "alinhada", "p7-cota-elevacao": "nivel", "p7-cota-inclinacao": "inclinacao", "cota-coordenada": "coordenada" };
var e = { alinhada: "Cota", nivel: "Cota de nível", inclinacao: "Inclinação", coordenada: "Cota por coordenada", selecionar: "Cotar seleção" };
var f = ["auto", "eixo", "face"];
var g = { auto: "automático (ponto, eixo ou face)", eixo: "eixo e centro", face: "face e ponta" };
var h = { linear: "Linear (cadeia)", alinhada: "Alinhada", coordenada: "Coordenada", nivel: "Nível", inclinacao: "Inclinação" };
function i() { return a.BimCotas || null; }
function j() { return a.BimAnotP7 || null; }
function k() { return a.BimAnot2DUI || null; }
function l() { return a.BIM || null; }
function m() { return a.Bim2D || null; }
function n() { return a.BimRibbon || null; }
function o() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (L) { return false; } }
function p(L, M) { if (L == null || L === "") return M; var N = Number(String(L).replace(",", ".")); return isFinite(N) ? N : M; }
function q(L) { return typeof L === "number" && isFinite(L); }
function r(L) { return String(L == null ? "" : L).replace(/[&<>"]/g, function (M) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[M]; }); }
function s(L) { return L == null ? L : JSON.parse(JSON.stringify(L)); }
function t(L) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(L); } catch (M) {} }
function u(L, M, N) { try { if (a.UI && a.UI.toast) a.UI.toast(L, M || "info", N || 6000); } catch (O) {} }
function v(L, M) {
try { var N = a.getComputedStyle(a.document.documentElement).getPropertyValue(L).trim(); if (N) return N; } catch (O) {}
return M;
}
function w(L) { return Math.round(L * 1e6) / 1e6; }
var x = 0;
function y(L) { x++; return (L || "c3") + Date.now().toString(36) + x.toString(36); }
var z = null;
function A() {
if (z) return z;
var L = null; try { L = JSON.parse(a.localStorage.getItem(c) || "null"); } catch (M) { L = null; }
z = { padrao: "auto", pref: "auto", dir: "auto", encaixe: true, tam: 1, esp3d: 0.3, espPapel: 7, lado: "auto", continua: false, total: false, virar: 20 };
if (L && typeof L === "object") Object.keys(z).forEach(function (M) { if (L[M] != null) z[M] = L[M]; });
return z;
}
function B() { try { a.localStorage.setItem(c, JSON.stringify(A())); } catch (L) {} }
function C() { return a.BimCotaRapida || null; }
function D() { var L = A().padrao; return L === "mm" || L === "cm" ? L : null; }
function E() { try { return a.Gestao && a.Gestao._bimVxEst ? a.Gestao._bimVxEst().ativa : "3d"; } catch (L) { return "3d"; } }
function F() {
var L = E(), M = m();
return M && L && M.ehVista2d && M.ehVista2d(L) && M._cache && M._cache[L] && M._cache[L].el ? L : null;
}
function G(L) {
var M = m(), N = M && M.def ? M.def(L) : null; if (!N) return null;
var O = N.corte; if (O && q(+O.ax) && q(+O.bx)) return { tipo: "corte", ax: +O.ax, az: +O.az, bx: +O.bx, bz: +O.bz, inv: !!O.inv, prof: +O.prof > 0 ? +O.prof : 0 };
if (N.tipo === "planta" || N.nivel || /^d2p-/.test(L)) return { tipo: "planta" };
return null;
}
function H() { var L = l(); try { var M = L && L.editarEstado ? L.editarEstado() : null; return M ? M.estado : null; } catch (N) { return null; } }
function I() {
var L = l(), M = [];
try { ((L && L.selecao ? L.selecao() : null) || { uids: [] }).uids.forEach(function (N) { if (/^edit:/.test(N)) M.push(N.slice(5)); }); } catch (N) {}
return M;
}
function J(L, M) {
var N = l(); if (!N || !L || !L.length) return false;
if (L.length === 1 && N.b2Op) return N.b2Op(L[0]);
return !!(N.editarLote && N.editarLote({ op: "lote", id: y("lc"), origem: "cotas", pedido: String(M || "Cotas").slice(0, 300), ops: L }));
}
var K = {
SUB: b, CMD_MODO: d,
cfg: A,
_3d: null,
mudarCfg: function (L, M) {
var N = String(L).replace(/^bct-/, ""), O = A();
if (N === "encaixe") O.encaixe = M === true || M === "sim" || M === "1" || M === 1;
else if (N === "tam") O.tam = Math.max(0.5, Math.min(3, p(M, 1)));
else if (N === "continua" || N === "total") O[N] = M === true || M === "sim" || M === "1" || M === 1;
else if (N === "virar") O.virar = Math.max(5, Math.min(80, p(M, 20)));
else if (N === "esp3d") O.esp3d = Math.max(0.05, Math.min(5, p(M, 0.3)));
else if (N === "espPapel") O.espPapel = Math.max(2, Math.min(30, p(M, 7)));
else if (N in O) O[N] = String(M);
B();
if (this._3d) { this._3d.redesenhar(); this._3d.limparCache(); }
try { if (k()) k()._candCache = null; } catch (P) {}
this._redesenhar2d();
return true;
},
config: function () { return A(); },
definirContinua: function (L) { A().continua = !!L; B(); },
alternarPref: function () {
var L = A(), M = f.indexOf(L.pref); L.pref = f[(M + 1) % f.length]; B();
if (this._3d) this._3d.limparCache();
return g[L.pref];
},
paramsFerramenta: function () {
var L = A();
return [
{ id: "bct-pref", rotulo: "Encaixe (Tab)", tipo: "lista", valor: L.pref, opcoes: f.map(function (M) { return { id: M, rotulo: g[M] }; }) },
{ id: "bct-padrao", rotulo: "Arredondamento", tipo: "lista", valor: L.padrao, opcoes: [{ id: "auto", rotulo: "Automático (mm na metálica, cm no resto)" }, { id: "mm", rotulo: "Sempre mm" }, { id: "cm", rotulo: "Sempre cm (m com 2 casas)" }] },
{ id: "bct-dir", rotulo: "Direção (3D)", tipo: "lista", valor: L.dir, opcoes: [{ id: "auto", rotulo: "Alinhada (a reta dos pontos)" }, { id: "x", rotulo: "Horizontal X" }, { id: "z", rotulo: "Horizontal Z" }, { id: "y", rotulo: "Vertical" }] },
{ id: "bct-encaixe", rotulo: "Encaixe ligado", tipo: "sim-nao", valor: L.encaixe !== false },
{ id: "bct-continua", rotulo: "Cota contínua (tecla C)", tipo: "sim-nao", valor: !!L.continua },
{ id: "bct-esp3d", rotulo: "Espaçamento no 3D", unidade: "m", tipo: "numero", passo: 0.05, valor: L.esp3d },
{ id: "bct-espPapel", rotulo: "Espaçamento na vista", unidade: "mm no papel", tipo: "numero", passo: 0.5, valor: L.espPapel },
{ id: "bct-lado", rotulo: "Lado da linha", tipo: "lista", valor: L.lado, opcoes: [{ id: "auto", rotulo: "Automático (por fora da peça)" }, { id: "mouse", rotulo: "Lado do mouse" }, { id: "fixo", rotulo: "Fixo (lado padrão)" }] },
{ id: "bct-virar", rotulo: "Cadeia vira acima de", unidade: "°", tipo: "numero", passo: 5, valor: L.virar },
{ id: "bct-total", rotulo: "Total da cadeia", tipo: "sim-nao", valor: !!L.total }
];
},
_redesenhar2d: function () {
var L = m(); if (!L || !L._cache) return;
Object.keys(L._cache).forEach(function (M) { try { if (L._cache[M] && L._cache[M].el) L.redesenhar(M, false); } catch (N) {} });
},
ajustarCota2d: function (L, M, N) {
var O = i(), P = j(); if (!O || !P || !L) return L;
var Q = (L.refs || []).filter(function (U) { return U && U.el != null; }).map(function (U) { return { el: U.el }; });
var R = D() || O.padraoDe(M, Q, A());
if ((L.cota === "linear" || L.cota === "alinhada" || L.cota === "coordenada") && !L.tipoCota && R === "mm") L.tipoCota = "linear-mm";
if (L.cota === "inclinacao") L.graus = true;
if (L.cota === "elevacao" && !L.prefixo && L.refs && L.refs[0] && L.refs[0].el != null) {
var S = L.refs[0], T = O.prefixoNivel(M, { el: S.el });
if (T && (S.k === "topo" || S.r === "topo")) L.prefixo = T + " ";
}
return L;
},
textoPrevia2d: function (L, M, N, O) {
var P = j(), Q = i(); if (!P || !N || !N.def) return "";
var R = N.def.cota, S = (N.refs || []).concat(O ? [O] : []);
try {
if (R === "linear" || R === "alinhada" || R === "coordenada") {
if (S.length < 2) return "";
var T = k() ? k().opcoes() : {}, U = R !== "alinhada" ? (T.orient === "h" || T.orient === "v" ? T.orient : (k() ? k()._orientAuto(L, S, null, /^d2c-/.test(M)) : "h")) : undefined;
var V = { tipo: "cota", cota: R, refs: S, orient: U, vista: M };
this.ajustarCota2d(V, L, M);
var W = P.medirCota(L, V, { corte: /^d2c-/.test(M), vista: M }); if (!W.ok) return "";
var X = P.tipoCotaDe(L, V);
var Y = R === "coordenada" ? W.segs[W.segs.length - 1].valor : W.segs[W.segs.length - 1].valor;
var Z = P.textoCota(V, X, Y, false);
if (R !== "coordenada" && W.segs.length > 1) Z += "  ·  total " + P.textoCota(V, X, W.total, false);
return Z;
}
if (R === "elevacao") {
var _ = { tipo: "cota", cota: "elevacao", refs: [O || {}], vista: M };
this.ajustarCota2d(_, L, M);
var $ = P.indice(L), aa = O ? P.resolverRef($, O, { corte: /^d2c-/.test(M), vista: M }) : null;
if (!aa || !aa.ok) return "";
var ba = q(aa.y) ? aa.y : (/^d2c-/.test(M) ? -aa.p[1] : null); if (!q(ba)) return "";
return P.textoCota(_, P.tipoCotaDe(L, _), ba, false);
}
if (R === "inclinacao") {
if (S.length < 2) return "";
var ca = { tipo: "cota", cota: "inclinacao", refs: S.slice(-2), vista: M, graus: true };
var da = P.medirCota(L, ca, { corte: /^d2c-/.test(M), vista: M }); if (!da.ok) return "";
return P.textoCota(ca, P.tipoCotaDe(L, ca), da.valor, false);
}
} catch (ea) { return ""; }
return "";
},
cotarSelecao: function (L) {
var M = i(), N = H(); if (!M || !N) { u("Abra o editor do modelo primeiro.", "aviso"); return false; }
L = L && L.length ? L : I().concat(this._3d ? this._3d.coleta() : []);
var O = F(), P;
if (O) {
var Q = G(O); if (!Q) { u("Esta vista ainda não aceita cota automática: use a planta ou um corte.", "aviso"); return false; }
P = M.cotarSelecaoVista(N, L, O, Q, { padrao: D(), cfg: A() });
} else P = M.cotarSelecao(N, L, { padrao: D() });
if (!P.ok) {
if (!O && L.length < 2 && this._3d) { this.armar3d("selecionar", "cotar-selecao"); return true; }
u(P.motivo, "aviso"); return false;
}
var R = J(P.ops, "Cotar seleção");
var S = M.PADROES[D() || M.padraoDe(N, L.map(function (U) { return { el: U }; }), A())] || M.PADROES.cm;
var T = (P.cadeias || []).map(function (U) { return U.valores.map(function (V) { return M.fmtComp(V, S); }).join(" + ") + " = " + M.fmtComp(U.total, S); }).join("; ");
if (R) { t("Cotado" + (O ? " na vista" : " no 3D") + ": " + T + (S.unidade === "mm" ? " mm" : " m") + ". Ctrl+Z desfaz."); if (this._3d) this._3d.coletaLimpar(); }
return R;
},
cotarVista: function () {
var L = i(), M = H(); if (!L || !M) { u("Abra o editor do modelo primeiro.", "aviso"); return false; }
var N = F(), O, P = a.BimEdit, Q = !!(P && P.niveisAtuais && (P.niveisAtuais() || []).length);
if (N) {
var R = G(N), S = m(), T = S.def(N), U = S._cache[N], V = a.Desenho2D, W = null;
if (!R) { u("Esta vista ainda não aceita cota automática: use a planta ou um corte.", "aviso"); return false; }
try { W = U && U.dados && V && V.caixa ? V.caixa(U.dados) : null; } catch ($) { W = null; }
var X = Q ? null : (S.niveis() || []).map(function ($) { return { id: $.id, nome: $.nome, elevacao: $.y }; });
O = L.cotarVista(M, N, R, { niveis: X, caixa: W, nivelY: T && T.nivel ? T.nivel.y : null });
} else {
var Y = 0; try { var Z = a.BimArqUI && a.BimArqUI.nivelAtivo ? a.BimArqUI.nivelAtivo() : null; if (Z) Y = Z.elevacao; } catch ($) {}
O = L.cotarVista3d(M, { y: Y, padrao: D() });
}
if (!O.ok) { u(O.motivo, "aviso"); return false; }
var _ = J(O.ops, "Cotar a vista");
if (_ && N) setTimeout(function () { try { var $ = m(); $.redesenhar(N, false); $.ajustar(N); } catch (aa) {} }, 150);
if (_) t("Vista cotada" + (O.resumo && O.resumo.length ? ": " + O.resumo.join("; ") : "") + ". Cotar de novo refaz (não empilha); Ctrl+Z desfaz.");
return _;
},
_vistasArq: function () {
var L = m(), M = [], N = {}, O = null, P = {};
if (!L) return M;
try { O = a.BimModeloVista && a.BimModeloVista.ativo && a.BimModeloVista.ativo() ? a.BimModeloVista : null; P = O ? (O.estado().vistas || {}) : {}; } catch (S) { P = {}; }
var Q = [];
(L.niveis() || []).forEach(function (S) { Q.push(L.idPlanta(S.id)); });
(L.cortes() || []).forEach(function (S) { Q.push(L.idCorte(S.id)); });
var R = a.BimVistasDisc;
Object.keys(P).forEach(function (S) { if (R && R.ehAuto(S)) return; var T = P[S] && P[S].tipo; if (T === "planta" || T === "corte" || T === "elevacao") Q.push(S); });
Q.forEach(function (S) {
if (N[S]) return; N[S] = 1;
var T = L.def(S), U = T ? G(S) : null; if (!T || !U) return;
var V = P[S] || null;
if (U.tipo === "planta") {
if (T.p6 && T.p6 !== "planta") return;
M.push({ id: S, tipoVista: "planta", proj: U, nome: T.nome, nivelY: T.nivel ? T.nivel.y : 0, altura: T.altura });
} else if (T.p6 === "chamada") return;
else M.push({ id: S, tipoVista: T.p6 === "elevacao" && V && !V.interior ? "fachada" : "corte", proj: U, nome: T.nome });
});
return M;
},
_geometria: function (L) {
var M = m(), N = M && M._cache ? M._cache[L] : null, O = N && N.dados, P = [];
if (!O) return P;
function Q(R, S, T, U) {
if (![R, S, T, U].every(function (aa) { return isFinite(+aa); }) || P.length > 8000) return;
var V = Math.sqrt((T - R) * (T - R) + (U - S) * (U - S)), W = Math.max(1, Math.ceil(V / 0.3));
for (var X = 0; X < W; X++) {
var Y = R + (T - R) * X / W, Z = S + (U - S) * X / W, _ = R + (T - R) * (X + 1) / W, $ = S + (U - S) * (X + 1) / W;
P.push({ minx: Math.min(Y, _) - 0.01, maxx: Math.max(Y, _) + 0.01, minz: Math.min(Z, $) - 0.02, maxz: Math.max(Z, $) + 0.02 });
}
}
(O.cortes || []).forEach(function (R) {
var S = R && R.pts ? R.pts : []; if (S.length < 2) return;
for (var T = 0; T + 1 < S.length; T++) Q(S[T][0], S[T][1], S[T + 1][0], S[T + 1][1]);
if (R.fechado !== false && S.length > 2) Q(S[S.length - 1][0], S[S.length - 1][1], S[0][0], S[0][1]);
});
(O.linhas || []).forEach(function (R) { if (R) Q(R[0], R[1], R[2], R[3]); });
((O.inst && O.inst.linhas) || []).forEach(function (R) { var S = R && R.seg; if (S && !R.chamada) Q(S[0], S[1], S[2], S[3]); });
return P;
},
_opcArq: function (L) {
var M = a.BimEdit, N = !!(M && M.niveisAtuais && (M.niveisAtuais() || []).length), O = m(), P = { tipoVista: L.tipoVista };
try { var Q = O.estilo(L.id); if (Q && isFinite(+Q.escala) && +Q.escala > 0) P.escala = +Q.escala; } catch (T) {}
if (!N) P.niveis = (O.niveis() || []).map(function (T) { return { id: T.id, nome: T.nome, elevacao: T.y }; });
if (L.tipoVista === "planta") { P.nivelY = L.nivelY; if (L.altura != null && isFinite(+L.altura)) P.yCorte = L.nivelY + (+L.altura); }
try { if (a.BimAmbienteUI && a.BimAmbienteUI.niveisObra) P.niveisObra = a.BimAmbienteUI.niveisObra(); } catch (T) {}
var R = this.regrasProjeto(); if (R && Object.keys(R).length) P.regras = R;
try { var S = this._geometria(L.id); if (S.length) P.geometria = S; } catch (T) {}
return P;
},
calcularCotasArq: function () {
var L = i(), M = H(); if (!L || !L.cotarVistaArq || !M) return null;
var N = this, O = [], P = [], Q = { vistas: 0, plantas: 0, cortes: 0, fachadas: 0, auto: 0, manuais: 0, ext: 0, int: 0, niv: 0, pulados: 0, declarado: [], semResultado: [] };
this._vistasArq().forEach(function (R) {
var S; try { S = L.cotarVistaArq(M, R.id, R.proj, N._opcArq(R)); } catch (U) { S = { ok: false, motivo: String(U && U.message || U) }; }
if (!S || !S.ok) { Q.semResultado.push((R.nome || R.id) + ": " + ((S && S.motivo) || "sem resultado")); return; }
O = O.concat(S.ops); P.push({ v: R, r: S });
var T = S.resumo || {};
Q.vistas++; Q[R.tipoVista === "planta" ? "plantas" : R.tipoVista === "fachada" ? "fachadas" : "cortes"]++;
Q.auto += (T.apagadas || {}).auto || 0; Q.manuais += (T.apagadas || {}).manuais || 0;
Q.ext += (T.criadas || {}).ext || 0; Q.int += (T.criadas || {}).int || 0; Q.niv += (T.criadas || {}).niv || 0; Q.pulados += T.pulados || 0;
(T.declarado || []).forEach(function (U) { Q.declarado.push((R.nome || R.id) + ": " + U); });
});
return { ops: O, itens: P, tot: Q };
},
cotasAutomaticas: function () {
var L = this, M = this.calcularCotasArq();
if (!M) { u("Abra o editor do modelo primeiro.", "aviso"); return false; }
var N = M.tot;
if (!M.ops.length) { u(N.semResultado.length ? "Nada a cotar: " + N.semResultado[0] : "Nenhuma planta, corte ou fachada com paredes para cotar.", "aviso"); return false; }
function O() {
var P = J(M.ops, "Cotas automáticas");
if (!P) { u("Não consegui aplicar as cotas automáticas.", "erro"); return false; }
L._ultimoArq = N;
var Q = [];
if (N.plantas) Q.push(N.plantas + (N.plantas === 1 ? " planta" : " plantas"));
if (N.cortes) Q.push(N.cortes + (N.cortes === 1 ? " corte" : " cortes"));
if (N.fachadas) Q.push(N.fachadas + (N.fachadas === 1 ? " fachada" : " fachadas"));
t("Cotas automáticas: " + Q.join(", ") + ". Substituídas " + (N.auto + N.manuais) + " (" + N.manuais + " à mão), criadas " + (N.ext + N.int + N.niv) +
" (externas " + N.ext + ", internas " + N.int + ", níveis " + N.niv + ")" + (N.pulados ? ", " + N.pulados + " ambiente(s) sem cota interna" : "") +
(N.declarado.length ? ". " + N.declarado.length + " item(ns) sem dado no modelo" : "") + ". Ctrl+Z desfaz tudo.");
setTimeout(function () { try { L._redesenhar2d(); } catch (R) {} }, 150);
return true;
}
if (N.manuais > 0 && a.UI && a.UI.modal) {
a.UI.modal("Cotas automáticas",
"<p>Vai substituir <b>" + (N.auto + N.manuais) + "</b> cotas (<b>" + N.manuais + "</b> feitas à mão) em <b>" + N.vistas + "</b> vistas (" + N.plantas + " plantas, " + N.cortes + " cortes, " + N.fachadas + " fachadas). Ctrl+Z desfaz.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Substituir", classe: "primary", onClick: function () { a.UI.fecharModal(); O(); } }]);
return true;
}
return O();
},
regrasProjeto: function () { var L = H(); return L && L.cotasRegras && typeof L.cotasRegras === "object" ? L.cotasRegras : {}; },
regrasEfetivas: function () { var L = i(); return L && L.regrasArq ? L.regrasArq({ regras: this.regrasProjeto() }) : null; },
gravarRegras: function (L) {
var M = l(), N = i(); if (!M || !M.b2Op || !N) return false;
return !!M.b2Op({ op: "cotasRegras", regras: N.limparRegras ? N.limparRegras(L || {}) : (L || {}) });
},
regrasDoPainel: function (L) {
var M = function (P, Q) { var R = p(P, NaN); return q(R) && R >= 0 && R <= 20 ? R : Q; };
var N = M(L.afast, 0.8), O = M(L.afastTotal, 1.4);
return {
unidade: L.unidade === "cm" || L.unidade === "mm" ? L.unidade : "m", casas: Math.max(0, Math.min(4, Math.round(p(L.casas, 2)))),
cadeia: { parciais: !!L.parciais, totais: !!L.totais }, nasceCotado: !!L.nasceCotado,
planta: { externas: { ligado: !!(L.parciais || L.totais), afast: N, afastTotal: O },
internas: { ligado: !!L.internas, larg: !!L.larg, prof: !!L.prof, areasExternas: !!L.areasExternas, margem: M(L.margem, 0.25) } },
corte: { niveis: { ligado: !!L.niveis, afast: M(L.afastNiveis, 2.6) },
cadeiaVertical: { ligado: !!L.alturas, afast: N + 0.2, afastTotal: O + 0.3 },
esquadrias: { ligado: !!L.vaos }, cadeiaHorizontal: { ligado: !!(L.parciais || L.totais), eixos: !!L.eixos }, peDireito: { ligado: !!L.peDireito } },
fachada: { niveis: { ligado: !!L.niveis, afast: M(L.afastNiveis, 2.6) }, cadeiaVertical: { ligado: !!L.alturas, afast: N + 0.2, afastTotal: O + 0.3 }, vaos: !!L.vaos, largura: { ligado: !!(L.parciais || L.totais) } }
};
},
dialogoRegras: function () {
var L = this, M = this.regrasEfetivas();
if (!M || !a.UI || !a.UI.modal) return false;
var N = function (R, S, T, U) { return '<label class="bct-op"><input type="checkbox" id="pc-' + R + '"' + (T ? " checked" : "") + "> <b>" + r(S) + "</b>" + (U ? '<br><span class="fraco">' + r(U) + "</span>" : "") + "</label>"; };
var O = function (R, S, T) { return '<label class="bct-op">' + r(S) + ' <input type="number" id="pc-' + R + '" value="' + r(String(T)) + '" min="0" max="20" step="0.05" style="width:5rem"> m</label>'; };
var P = '<div class="bct-dlg" style="max-height:62vh;overflow:auto">' +
"<p><b>Cotas externas</b></p>" + N("parciais", "Parciais (cadeia por lado)", M.cadeia.parciais !== false) + N("totais", "Totais (de ponta a ponta)", M.cadeia.totais !== false) +
"<p><b>Dentro de cada ambiente (face a face)</b></p>" + N("internas", "Cotas internas por ambiente", M.planta.internas.ligado) + N("larg", "Largura", M.planta.internas.larg !== false) + N("prof", "Comprimento", M.planta.internas.prof !== false) + N("areasExternas", "Incluir áreas externas", M.planta.internas.areasExternas !== false) +
"<p><b>No corte e na fachada</b></p>" + N("vaos", "Vãos de porta e janela (peitoril, altura, verga)", M.corte.esquadrias.ligado) + N("eixos", "Eixos (cadeia entre eixos no corte)", M.corte.cadeiaHorizontal.eixos !== false) +
N("niveis", "Níveis (símbolos)", M.corte.niveis.ligado) + N("alturas", "Alturas: piso, laje, forro, platibanda, cumeeira", M.corte.cadeiaVertical.ligado) + N("peDireito", "Pé-direito de cada ambiente", M.corte.peDireito.ligado) +
N("nasceCotado", "Corte e fachada novos já nascem cotados", M.nasceCotado !== false) +
"<p><b>Afastamentos</b></p>" + O("afast", "Cota parcial a", M.planta.externas.afast) + O("afastTotal", "Cota total a", M.planta.externas.afastTotal) + O("margem", "Cota interna: folga da parede", M.planta.internas.margem) + O("afastNiveis", "Símbolo de nível a", M.corte.niveis.afast) +
"<p><b>Unidade e arredondamento</b></p>" +
'<label class="bct-op">Unidade <select id="pc-unidade"><option value="m"' + (M.unidade === "m" ? " selected" : "") + '>metro</option><option value="cm"' + (M.unidade === "cm" ? " selected" : "") + '>centímetro</option><option value="mm"' + (M.unidade === "mm" ? " selected" : "") + ">milímetro</option></select></label>" +
'<label class="bct-op">Casas (em metro) <input type="number" id="pc-casas" value="' + r(String(M.casas)) + '" min="0" max="4" step="1" style="width:4rem"></label>' +
'<p class="fraco">Vale para este projeto (fica gravado nele). Depois de gravar, "Cotas automáticas" refaz as cotas no padrão novo; Ctrl+Z desfaz.</p></div>';
function Q() {
var R = {}, S = function (U) { return document.getElementById("pc-" + U); };
["parciais", "totais", "internas", "larg", "prof", "areasExternas", "vaos", "eixos", "niveis", "alturas", "peDireito", "nasceCotado"].forEach(function (U) { var V = S(U); R[U] = !!(V && V.checked); });
["afast", "afastTotal", "margem", "afastNiveis", "casas"].forEach(function (U) { var V = S(U); R[U] = V ? V.value : ""; });
var T = S("unidade"); R.unidade = T ? T.value : "m";
return L.regrasDoPainel(R);
}
a.UI.modal("Padrão de cotas do projeto", P, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Voltar ao padrão do app", classe: "ghost", onClick: function () { a.UI.fecharModal(); if (L.gravarRegras({})) t("Padrão de cotas: voltou ao padrão do app (Ctrl+Z desfaz)."); } },
{ texto: "Gravar", classe: "primary", onClick: function () { var R = Q(); a.UI.fecharModal(); if (L.gravarRegras(R)) t("Padrão de cotas gravado no projeto. Cotas automáticas refaz as cotas no padrão novo (Ctrl+Z desfaz)."); } },
{ texto: "Gravar e refazer as cotas", classe: "primary", onClick: function () { var R = Q(); a.UI.fecharModal(); if (L.gravarRegras(R)) L.cotasAutomaticas(); } }
]);
return true;
},
cotarNovaVista: function (L) {
var M = i(), N = H(); if (!M || !N) return false;
var O = this.regrasEfetivas(); if (O && O.nasceCotado === false) return false;
var P = this._vistasArq().filter(function (S) { return S.id === L && (S.tipoVista === "corte" || S.tipoVista === "fachada"); })[0]; if (!P) return false;
if (a.BimAnotP7 && a.BimAnotP7.itensDaVista && a.BimAnotP7.itensDaVista(N, L).length) return false;
var Q; try { Q = M.cotarVistaArq(N, L, P.proj, this._opcArq(P)); } catch (S) { Q = null; }
if (!Q || !Q.ok || !Q.ops.length) return false;
var R = J(Q.ops, "Cotas do " + (P.tipoVista === "fachada" ? "fachada" : "corte") + " novo");
if (R) { t((P.tipoVista === "fachada" ? "Fachada" : "Corte") + " já nasceu cotado (níveis, alturas, esquadrias, pé-direito): acrescente o que quiser. Ctrl+Z desfaz."); try { this._redesenhar2d(); } catch (S) {} }
return R;
},
cotarNovaPlanta: function (L) {
var M = i(), N = H(), O = a.BimProjetosUI;
if (!M || !N || !O || !O._proj || !O._proj.cotasAutoNovo) return false;
O._proj.cotasAutoFeito = O._proj.cotasAutoFeito || {};
if (O._proj.cotasAutoFeito[L]) return false;
var P = this._vistasArq().filter(function (S) { return S.id === L && S.tipoVista === "planta"; })[0]; if (!P) return false;
if (a.BimAnotP7 && a.BimAnotP7.itensDaVista && a.BimAnotP7.itensDaVista(N, L).length) { O._proj.cotasAutoFeito[L] = 1; return false; }
var Q = M.cotarVistaArq(N, L, P.proj, this._opcArq(P)); if (!Q || !Q.ok) return false;
O._proj.cotasAutoFeito[L] = 1;
var R = J(Q.ops, "Cotas automáticas (projeto novo)");
if (R) t("Planta cotada no padrão automático (projeto novo). Ctrl+Z desfaz; Anotar › Cotas automáticas refaz todas as vistas.");
return R;
},
furacao: function (L) {
var M = i(), N = H(); if (!M || !N) return false;
var O = L ? [L] : I().concat(this._3d ? this._3d.coleta() : []);
var P = O.filter(function (T) { var U = M.geom(M.acharPeca(N, T)); return U && U.chapa; })[0];
if (!P) { u("Selecione uma CHAPA com furos: a furação é cotada a partir da borda.", "aviso"); return false; }
var Q = F(), R;
if (Q && G(Q) && G(Q).tipo === "planta") R = M.furacaoVista(N, P, Q, G(Q));
else R = M.furacao(N, P);
if (!R.ok) { u(R.motivo, "aviso"); return false; }
var S = J(R.ops, "Furação de chapa");
if (S) t("Furação cotada a partir da borda (mm), nas duas direções da chapa. Ctrl+Z desfaz.");
return S;
},
dialogoPadrao: function () {
var L = this, M = A();
if (!a.UI || !a.UI.modal) return false;
var N = function (P, Q, R) { return '<label class="bct-op"><input type="radio" name="bct-pad" value="' + P + '"' + (M.padrao === P ? " checked" : "") + "> <b>" + r(Q) + "</b><br><span class=\"fraco\">" + r(R) + "</span></label>"; };
var O = '<div class="bct-dlg">' +
N("auto", "Automático", "mm quando a cota pega peça metálica (6000), cm no resto (6,00 = metros com 2 casas, arredondado ao centímetro).") +
N("mm", "Sempre milímetro", "Toda cota nova em mm inteiro (fabricação).") +
N("cm", "Sempre centímetro", "Toda cota nova em metros com 2 casas (arquitetura).") +
'<p class="fraco">Cada cota pode ter a sua unidade e casas em Propriedades. Vale para este aparelho.</p></div>';
a.UI.modal("Arredondamento das cotas", O, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Gravar", classe: "primary", onClick: function () {
var P = document.querySelector('input[name="bct-pad"]:checked'); a.UI.fecharModal();
if (P) { L.mudarCfg("padrao", P.value); t("Arredondamento: " + (P.value === "auto" ? "automático (mm na metálica, cm no resto)" : P.value) + "."); }
} }
]);
return true;
},
irParaCotas: function () {
var L = n(); if (!L || !L.irPara("anotar")) return false;
try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (M) {}
t("Anotar › Cotas: Cota, Cotar seleção, Cotar a vista, Coordenada, Cota de nível (TOS), Inclinação e Furação de chapa.");
return true;
},
armar3d: function (L, M) {
var N = l(); if (!N || !N.editarArmar || !this._3d) return false;
try { if (M === "cota-continua" || M === "p7-cota-alinhada") { A().continua = M === "cota-continua"; B(); } } catch (P) {}
this._3d.preparar(L, M);
var O = N.editarArmar(b);
return O !== false;
},
desarmar3d: function (L) {
var M = l(); if (!this._3d) return;
this._3d.soltarFita = !!L;
try { if (this._3d.armado() && M && M.editarArmar) M.editarArmar(null); } catch (N) {}
this._3d.soltarFita = false;
},
registrar: function (L, M) {
if (!o() || !n() || !i()) return false;
var N = this, O = n();
O.acrescentar("anotar", "Anotar", "Cotas", [
{ id: "cotar-selecao", rotulo: "Cotar\nseleção", icone: "regua", grande: true, dica: "Selecione pilares, eixos, paredes, perfis, vigas ou tubos (Ctrl + clique soma) e clique: sai a cadeia de cotas + o total na direção dominante, e a perpendicular quando há duas filas. No 3D ou na vista 2D ativa. Sem seleção no 3D, clique as peças (eixos e tubos também) e Enter." },
{ id: "cotar-vista", rotulo: "Cotar a\nvista", icone: "planta", grande: true, dica: "Cota a vista inteira de uma vez: na planta, os eixos e os vãos (ou os pilares); no corte, os níveis, as alturas entre eles e os eixos que o corte cruza; no 3D, os eixos e os níveis. Cotar de novo refaz sem empilhar." },
{ id: "cotas-automaticas", rotulo: "Cotas\nautomáticas", icone: "regua", grande: true, dica: "Um clique refaz as cotas de TODAS as plantas, cortes e fachadas do projeto no padrão técnico: cadeia por lado da edificação mais o total, cota interna face a face, níveis, pé-direito e esquadrias, com marca em ponto. Substitui as cotas lineares automáticas e as feitas à mão (nível, ângulo e raio ficam). Um Ctrl+Z desfaz tudo." },
{ id: "cota-furacao", rotulo: "Furação\nde chapa", icone: "alvo", dica: "Selecione uma chapa com furos: a cadeia dos furos a partir da BORDA, nas duas direções da chapa, em mm (como a fábrica fura)." },
{ id: "padrao-cotas-projeto", rotulo: "Padrão\nde cotas", icone: "ajustes", grande: true, dica: "O padrão de cotas DESTE projeto: liga e desliga cada tipo (externas parciais e totais, internas por ambiente, vãos de porta e janela, eixos, níveis e alturas no corte, pé-direito), os afastamentos, a unidade e o arredondamento. Fica gravado no projeto e comanda as Cotas automáticas e o corte novo já cotado." },
{ id: "cotas-padrao", rotulo: "Arredondamento", icone: "ajustes", dica: "O padrão do valor das cotas: automático (mm na metálica, cm no resto), sempre mm ou sempre cm. Cada cota pode mudar em Propriedades." }
]);
try {
var P = O.aba("anotar"), Q = P ? P.paineis.filter(function (S) { return S.nome === "Cotas"; })[0] : null;
if (Q) {
var R = ["p7-cota-alinhada", "cota-continua", "cotar-selecao", "cotar-vista", "cotas-automaticas", "cota-coordenada", "p7-cota-linear", "p7-cota-elevacao", "p7-cota-inclinacao", "cota-furacao",
"p7-cota-angular", "p7-cota-radial", "p7-cota-diametro", "p7-cota-arco", "padrao-cotas-projeto", "cotas-padrao", "p7-tipos"];
Q.comandos.sort(function (S, T) { var U = R.indexOf(S.id), V = R.indexOf(T.id); return (U < 0 ? 99 : U) - (V < 0 ? 99 : V); });
}
} catch (S) {}
if (O.aba("metalica")) {
O.acrescentar("metalica", "Metálica & Mecânica", "Cotas", [
{ id: "met-cotas", rotulo: "Cotas", icone: "regua", grande: true, dica: "Atalho: abre Anotar › Cotas — Cota (encaixa em ponta, meio, centro de furo e eixo, em mm), Cotar seleção, Cota de nível (TOS), Inclinação e Furação de chapa." }
]);
try { if (a.BimDisciplinas && a.BimDisciplinas.declarar) a.BimDisciplinas.declarar(["met-cotas"], "metalica"); } catch (S) {}
}
L["cotar-selecao"] = function () { N.cotarSelecao(); return true; };
L["cotar-vista"] = function () { N.cotarVista(); return true; };
L["cotas-automaticas"] = function () { return N.cotasAutomaticas(); };
L["cota-furacao"] = function () { N.furacao(); return true; };
L["cotas-padrao"] = function () { N.dialogoPadrao(); return true; };
L["padrao-cotas-projeto"] = function () { return N.dialogoRegras(); };
L["met-cotas"] = function () { N.irParaCotas(); return true; };
Object.keys(d).forEach(function (S) {
var T = L[S];
L[S] = function (U) {
if (U && U.ligado === false) { N.desarmar3d(); return T ? T(U) : true; }
if (!F() && N._3d) {
try { if (k() && k()._f) { k()._f = null; k()._limparPrevia(); k()._marcarVistas(false); } } catch (V) {}
return N.armar3d(d[S], S);
}
N.desarmar3d(true);
return T ? T(U) : false;
};
try { if (O._EXCLUSIVOS && O._EXCLUSIVOS.indexOf(S) < 0) O._EXCLUSIVOS.push(S); } catch (U) {}
});
try { if (j() && j().fonteVistas) j().fonteVistas(G); } catch (S) {}
try { if (i().fonteFamilias) i().fonteFamilias(function (S) { var T = l(); return T && T.familiaAvaliar ? T.familiaAvaliar(S.famId, S.tipoId, S.inst) : null; }); } catch (S) {}
this._ganchos2d();
this._dicas();
if (a.BimBarraOpcoes && a.BimBarraOpcoes.declarar) a.BimBarraOpcoes.declarar(b, { rotulo: "Cota" });
return true;
},
_ganchos2d: function () {
var L = k(), M = this; if (!L || L._cotGancho) return;
L._cotGancho = true;
var N = L.clique2d;
try {
var O = m();
if (O && !O._cotAbrirGancho) {
O._cotAbrirGancho = true;
var P = O.abrir;
O.abrir = function (T) { var U = P.apply(this, arguments); if (/^d2[pv]-/.test(String(T))) setTimeout(function () { try { M.cotarNovaPlanta(T); } catch (V) {} }, 700); return U; };
}
if (O && !O._cotNovoGancho) {
O._cotNovoGancho = true;
var Q = O.criarCorte, R = O.criarElevacao, S = function (T) { return !(T && (T.silencioso || T.pvAuto)); };
if (Q) O.criarCorte = function (T, U, V, W, X) { var Y = Q.apply(this, arguments); if (Y && Y.id && S(X)) { var Z = O.idCorte(Y.id); setTimeout(function () { try { M.cotarNovaVista(Z); } catch (_) {} }, 900); } return Y; };
if (R) O.criarElevacao = function (T, U) { var V = R.apply(this, arguments); if (V && V.id && S(U)) { var W = V.id; setTimeout(function () { try { M.cotarNovaVista(W); } catch (X) {} }, 900); } return V; };
}
} catch (T) {}
L.clique2d = function (T, U, V) {
var W = M._3d;
if (!this._f && W && W.armado() && W.cmd() && n() && n().ativo(W.cmd()) && d[W.cmd()]) {
var X = W.cmd(); M.desarmar3d(true);
n().setAtivo(X, true); this.armar(X);
}
return N.call(this, T, U, V);
};
},
_dicas: function () {
var L = a.DicaRica; if (!L || !L.item) return;
var M = function (P) { return '<svg viewBox="0 0 200 92" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.4" style="color:var(--texto,#1d2733)">' + P + "</svg>"; };
var N = function (P, Q, R, S) { return '<path d="M' + P + " " + (R - 8) + "V" + (R + 4) + "M" + Q + " " + (R - 8) + "V" + (R + 4) + "M" + (P - 4) + " " + R + "H" + (Q + 4) + '" style="stroke:var(--aco,#0d6ebd)"/><path d="M' + (P - 3) + " " + (R + 3) + "l6 -6M" + (Q - 3) + " " + (R + 3) + 'l6 -6" style="stroke:var(--aco,#0d6ebd)"/><text x="' + ((P + Q) / 2) + '" y="' + (R - 4) + '" text-anchor="middle" font-size="10" stroke="none" style="fill:var(--aco,#0d6ebd)">' + S + "</text>"; };
var O = function (P) { return '<rect x="' + (P - 5) + '" y="44" width="10" height="10" style="fill:var(--texto-fraco,#8494a6)" stroke="none"/>'; };
L.item("p7-cota-alinhada", { titulo: "Cota", oQueE: "A cota de dois (ou mais) pontos de peça: ponta, meio, face, eixo ou centro de furo. O valor aparece antes do clique; Tab alterna face/eixo.",
ondeUsa: "No 3D, na planta e no corte. Presa às peças: a peça anda, troca de perfil ou de nível e a cota mede de novo; se a peça sumir, a cota fica vermelha (órfã).",
dica: "Mais referências fazem cadeia; o clique no vazio posiciona a linha. Arraste a linha ou o texto depois, com a cota selecionada.",
svg: M(O(40) + O(100) + O(160) + N(40, 100, 30, "6000") + N(100, 160, 30, "6000")) });
L.item("cotar-selecao", { titulo: "Cotar seleção", oQueE: "Um clique cota todas as peças selecionadas: a cadeia + o total na direção dominante e a perpendicular quando há duas filas.",
ondeUsa: "Pilares, eixos, paredes, perfis metálicos, vigas e tubos — no 3D ou na planta/corte aberto.", dica: "Metálica sai em mm (6000), o resto em cm (6,00). Um Ctrl+Z desfaz o grupo inteiro.",
svg: M(O(40) + O(100) + O(160) + N(40, 100, 26, "6,00") + N(100, 160, 26, "6,00") + N(40, 160, 12, "12,00")) });
L.item("cotar-vista", { titulo: "Cotar a vista", oQueE: "A vista inteira cotada de uma vez.", ondeUsa: "Planta: eixos e vãos. Corte: níveis, alturas entre níveis e eixos que o corte cruza. 3D: eixos e níveis.",
dica: "Cotar de novo refaz as automáticas (não empilha).",
svg: M('<path d="M40 70V20M100 70V20M160 70V20" stroke-dasharray="6 3 1 3" style="stroke:var(--texto-fraco,#8494a6)"/>' + N(40, 100, 84, "6,00") + N(100, 160, 84, "6,00")) });
L.item("cotas-automaticas", { titulo: "Cotas automáticas", oQueE: "Um clique cota todas as plantas, cortes e fachadas do projeto no padrão técnico, no lugar das cotas que existem.",
ondeUsa: "Planta: cadeia por lado da edificação + total e cota interna de cada ambiente. Corte: níveis, cadeia vertical, esquadrias, pé-direito e faces das paredes. Fachada: níveis, alturas e largura.",
dica: "Cota de nível, ângulo e raio feitas por você ficam. Os números (afastamentos, liga/desliga) estão em REGRAS_COTA_ARQ. Ctrl+Z desfaz tudo.",
svg: M(O(40) + O(100) + O(160) + N(40, 100, 26, "6,00") + N(100, 160, 26, "6,00") + N(40, 160, 12, "12,00")) });
L.item("cota-coordenada", { titulo: "Cota por coordenada", oQueE: "Cada ponto com a distância até uma ORIGEM (cota ordenada).", ondeUsa: "Furação, locação de pilares e inserts — sem acumular erro de cadeia.",
dica: "Clique a origem, depois os pontos; Enter termina.",
svg: M('<path d="M30 70H180" style="stroke:var(--aco,#0d6ebd)"/><path d="M30 70V30M90 70V30M150 70V30" style="stroke:var(--aco,#0d6ebd)"/><text x="30" y="24" font-size="10" text-anchor="middle" stroke="none" style="fill:var(--aco,#0d6ebd)">0</text><text x="90" y="24" font-size="10" text-anchor="middle" stroke="none" style="fill:var(--aco,#0d6ebd)">600</text><text x="150" y="24" font-size="10" text-anchor="middle" stroke="none" style="fill:var(--aco,#0d6ebd)">1200</text>') });
L.item("p7-cota-elevacao", { titulo: "Cota de nível (TOS/TOL)", oQueE: "A cota de nível do ponto: o topo do aço (TOS), da laje ou do piso (TOL) ou o nível da vista.", ondeUsa: "No 3D, na planta e no corte. A peça muda de nível e a cota acompanha.",
dica: "O prefixo TOS/TOL sai sozinho pelo tipo da peça; troque em Propriedades.",
svg: M('<rect x="40" y="46" width="120" height="12" style="fill:var(--texto-fraco,#8494a6)" stroke="none"/><path d="M100 46l-6 -9h12z" style="stroke:var(--aco,#0d6ebd)"/><path d="M100 37V22H160" style="stroke:var(--aco,#0d6ebd)"/><text x="104" y="18" font-size="10" stroke="none" style="fill:var(--aco,#0d6ebd)">TOS +6,000</text>') });
L.item("p7-cota-inclinacao", { titulo: "Inclinação", oQueE: "A inclinação entre dois pontos, em % e em graus (12,5% (7,1°)).", ondeUsa: "Terça, diagonal, rampa, tubo de esgoto; na planta, a água da cobertura.",
dica: "No 3D e no corte, clique os dois pontos; o desnível vem das peças.",
svg: M('<path d="M30 70L170 30" style="stroke:var(--texto,#1d2733)"/><path d="M60 50L140 28" style="stroke:var(--aco,#0d6ebd)"/><text x="100" y="22" font-size="10" text-anchor="middle" stroke="none" style="fill:var(--aco,#0d6ebd)">28,6% (16,0°)</text>') });
L.item("cota-furacao", { titulo: "Furação de chapa", oQueE: "A cadeia dos furos a partir da BORDA da chapa, nas duas direções, em mm.", ondeUsa: "Chapa de ligação, placa de base, gusset — a medida que a fábrica marca.",
dica: "Selecione a chapa e clique. A cota acompanha a chapa quando ela anda.",
svg: M('<rect x="40" y="30" width="120" height="44" style="stroke:var(--texto,#1d2733)"/><circle cx="60" cy="52" r="5"/><circle cx="100" cy="52" r="5"/><circle cx="140" cy="52" r="5"/>' + N(40, 60, 18, "50") + N(60, 100, 18, "100") + N(100, 140, 18, "100") + N(140, 160, 18, "50")) });
L.item("cotas-padrao", { titulo: "Arredondamento", oQueE: "Como o valor das cotas novas sai: mm na metálica e cm no resto, ou sempre um deles.", ondeUsa: "Cotas do 3D e das vistas 2D.", dica: "A cota já feita muda em Propriedades (unidade e casas)." });
L.item("met-cotas", { titulo: "Cotas (atalho)", oQueE: "Leva ao grupo Anotar › Cotas, com o arredondamento em mm para a metálica.", ondeUsa: "Pilares, vigas, terças, chapas e furação.", dica: "Cotar seleção nos pilares dá a locação 6000 + 6000 num clique." });
},
montar3d: function (L) {
if (!L || !L.THREE || !L.scene) return null;
var M = this, N = L.THREE, O = L.edit;
var P = { modo: null, cmd: null, refs: [], cur: null, t: 0, geo: null, geoSt: null, geoModo: null, sel: null, desenho: {}, arr: null, coleta: [] };
var Q = new N.Group(); Q.name = "cotas3d"; L.scene.add(Q);
var R = new N.Group(); R.name = "cotas3d-previa"; L.scene.add(R);
var S = [];
if (L.S && L.S._tickExtra) L.S._tickExtra.push(function () { for (var Wa = 0; Wa < S.length; Wa++) if (S[Wa].parent) L.reescalar(S[Wa]); });
function T() { return o() && O.on && O.sub === b && L.S.alive !== false; }
function U(Wa, Xa) { var Ya = new N.Color(); try { Ya.set(v(Wa, Xa)); } catch (Za) { Ya.set(Xa); } return Ya; }
function V(Wa) { Wa.children.slice().forEach(function (Xa) { Wa.remove(Xa); if (Xa.geometry) Xa.geometry.dispose(); if (Xa.material) { if (Xa.material.map) Xa.material.map.dispose(); Xa.material.dispose(); } var Ya = S.indexOf(Xa); if (Ya >= 0) S.splice(Ya, 1); }); }
function W(Wa, Xa, Ya, Za, _a) {
if (!Wa.length) return null;
var $a = new N.BufferGeometry(); $a.setAttribute("position", new N.Float32BufferAttribute(Wa, 3));
var ab = _a && N.LineDashedMaterial ? new N.LineDashedMaterial({ color: Xa, depthTest: false, transparent: true, opacity: Ya == null ? 1 : Ya, dashSize: 0.12, gapSize: 0.08 })
: new N.LineBasicMaterial({ color: Xa, depthTest: false, transparent: true, opacity: Ya == null ? 1 : Ya, linewidth: Za || 1 });
var bb = new N.LineSegments($a, ab);
if (_a && bb.computeLineDistances) bb.computeLineDistances();
bb.renderOrder = 997; bb.frustumCulled = false; bb.raycast = function () {};
return bb;
}
function X(Wa, Xa, Ya) {
var Za = document.createElement("canvas"), _a = 40, $a = 12, ab = Za.getContext("2d");
ab.font = "600 " + _a + "px sans-serif"; Za.width = Math.ceil(ab.measureText(Wa).width) + $a * 2; Za.height = _a + $a * 2;
ab = Za.getContext("2d"); ab.font = "600 " + _a + "px sans-serif";
ab.fillStyle = v("--surface", "#ffffff"); ab.globalAlpha = 0.94; ab.fillRect(0, 0, Za.width, Za.height); ab.globalAlpha = 1;
ab.strokeStyle = v(Xa || "--aco", "#0d6ebd"); ab.lineWidth = 5; ab.strokeRect(2.5, 2.5, Za.width - 5, Za.height - 5);
ab.fillStyle = Xa === "--vermelho" ? v("--vermelho", "#d61f26") : v("--texto", "#14273b"); ab.textBaseline = "middle"; ab.fillText(Wa, $a, Za.height / 2 + 2);
var bb = new N.CanvasTexture(Za); bb.minFilter = N.LinearFilter;
if (N.SRGBColorSpace) bb.colorSpace = N.SRGBColorSpace;
var cb = new N.Sprite(new N.SpriteMaterial({ map: bb, depthTest: false, transparent: true }));
cb.userData._ratio = Za.width / Za.height; cb.userData._sc = 0.021 * (Ya || 1); cb.renderOrder = 999; cb.raycast = function () {};
cb.userData.texto = Wa;
S.push(cb);
return cb;
}
function Y() { return O.estado || H(); }
function Z() { try { var Wa = a.BimArqUI && a.BimArqUI.nivelAtivo ? a.BimArqUI.nivelAtivo() : null; if (Wa && q(+Wa.elevacao)) return +Wa.elevacao; } catch (Xa) {} return q(O.base) ? O.base : 0; }
function _(Wa) { var Xa = L.telaDe(Wa[0], Wa[1], Wa[2]); return Xa ? { x: Xa.x, y: Xa.y, atras: Xa.atras } : null; }
function $() {
var Wa = Y(), Xa = A().pref === "face" ? "face" : "auto", Ya = Z();
if (!P.geo || P.geoSt !== Wa || P.geoModo !== Xa || P.geoY !== Ya) { P.geo = i().candidatos(Wa, { y: Ya, modo: Xa }); P.geoSt = Wa; P.geoModo = Xa; P.geoY = Ya; }
return P.geo;
}
function aa(Wa) {
var Xa = i(), Ya = Y(), Za = { x: Wa.clientX, y: Wa.clientY }, _a = Wa.pointerType === "touch" ? 30 : 14, $a = A(), ab = null;
var bb = $a.encaixe !== false && ba(null);
if (bb) ab = Xa.snap(Za, ca(), _, { tol: _a });
if (ab && ab.ref && ab.ref.face) ab.ref = Xa.refDaFace(Ya, ab.ref.el, ab.p);
if (bb && ba("proximo") && $a.pref !== "eixo" && (!ab || ab.tipo === "proximo")) {
var cb = L.raycast ? L.raycast(Wa.clientX, Wa.clientY) : null;
if (cb && cb.point) {
var db = (cb.object && cb.object.userData) || {}, eb = [cb.point.x, cb.point.y, cb.point.z];
var fb = null; try { fb = L.snapMalha ? L.snapMalha(Wa, cb) : null; } catch (nb) { fb = null; }
if (fb && fb.p) eb = [fb.p.x, fb.p.y, fb.p.z];
var gb = db.mid === "edit" && db.expressID != null && Xa.acharPeca(Ya, db.expressID);
var hb = gb ? Xa.refDaFace(Ya, db.expressID, eb) : { r: "p", x: w(eb[0]), y: w(eb[1]), z: w(eb[2]) };
ab = { p: eb, tipo: "face", ref: hb, rotulo: gb ? "face da peça" : "ponto do modelo", id: gb ? db.expressID : null };
}
}
if (ab) {
var ib = s(ab.ref) || { r: "p" };
if (ib.x == null || ib.z == null) { ib.x = w(ab.p[0]); if (ib.y == null) ib.y = w(ab.p[1]); ib.z = w(ab.p[2]); }
return { p: ab.p, ref: ib, tipo: ab.tipo, rotulo: ab.rotulo || Xa.ROT_REF[ib.r] || "ponto", id: ib.el != null ? ib.el : null };
}
var jb = L.planoPonto ? L.planoPonto(Wa.clientX, Wa.clientY) : null; if (!jb) return null;
if ((P.modo === "alinhada" || P.modo === "coordenada") && P.refs.length === 1) {
var kb = da(P.refs[0]), lb = a.BimBarraOpcoes;
if (kb && lb && lb.travar) { var mb = lb.travar({ x: kb[0], z: kb[2] }, { x: jb.x, z: jb.z }, { shift: !!Wa.shiftKey }); if (mb.travado) { jb = { x: mb.p.x, y: jb.y, z: mb.p.z }; } }
}
return { p: [jb.x, jb.y, jb.z], ref: { r: "p", x: w(jb.x), y: w(jb.y), z: w(jb.z) }, tipo: null, vazio: true, rotulo: "livre" };
}
function ba(Wa) { try { var Xa = a.BimBarraOpcoes; return Xa && Xa.snapLigado ? Xa.snapLigado(Wa) : true; } catch (Ya) { return true; } }
function ca() {
var Wa = $(), Xa = a.BimBarraOpcoes; if (!Xa || !Xa.snapLigado) return Wa;
var Ya = (Wa.pontos || []).filter(function (Za) { return !Za.tipo || !(Za.tipo in { fim: 1, meio: 1, centro: 1, intersecao: 1, proximo: 1 }) || Xa.snapLigado(Za.tipo); });
return { pontos: Ya, linhas: Xa.snapLigado("proximo") ? Wa.linhas : [] };
}
function da(Wa) { var Xa = i().resolver(Y(), Wa); return Xa.ok ? Xa.p : (Xa.p || null); }
var ea = document.createElement("div"); ea.className = "bct-vivo"; ea.setAttribute("data-bct", "vivo"); ea.style.display = "none";
function fa() { var Wa = L.host ? L.host() : null; if (Wa && ea.parentNode !== Wa) Wa.appendChild(ea); }
function ga(Wa, Xa) {
fa(); if (!Xa) { ea.style.display = "none"; return; }
var Ya = L.host(), Za = Ya.getBoundingClientRect();
ea.textContent = Xa; ea.style.display = "block";
ea.style.left = (Wa.clientX - Za.left + 18) + "px"; ea.style.top = (Wa.clientY - Za.top + 14) + "px";
}
function ha(Wa) {
var Xa = i(), Ya = A(), Za = P.modo, _a = { k: Za === "alinhada" ? "linear" : Za, refs: Wa, off: 0.6 };
if (Za === "alinhada") {
var $a = Ya.dir === "x" ? [1, 0, 0] : Ya.dir === "z" ? [0, 0, 1] : Ya.dir === "y" ? [0, 1, 0] : null;
if ($a) _a.dir = { x: $a[0], y: $a[1], z: $a[2] };
else if (Wa.length === 2) _a.k = "alinhada";
else { var ab = da(Wa[0]), bb = da(Wa[Wa.length - 1]); if (ab && bb) { var cb = [bb[0] - ab[0], bb[1] - ab[1], bb[2] - ab[2]], db = Math.sqrt(cb[0] * cb[0] + cb[1] * cb[1] + cb[2] * cb[2]) || 1; _a.dir = { x: cb[0] / db, y: cb[1] / db, z: cb[2] / db }; } }
}
if (Za === "coordenada") {
var eb = Ya.dir === "x" ? [1, 0, 0] : Ya.dir === "z" ? [0, 0, 1] : Ya.dir === "y" ? [0, 1, 0] : null;
if (!eb && Wa.length >= 2) { var fb = da(Wa[0]), gb = da(Wa[1]); if (fb && gb) { var hb = [Math.abs(gb[0] - fb[0]), Math.abs(gb[1] - fb[1]), Math.abs(gb[2] - fb[2])]; eb = hb[0] >= hb[1] && hb[0] >= hb[2] ? [1, 0, 0] : hb[2] >= hb[1] ? [0, 0, 1] : [0, 1, 0]; } }
if (eb) _a.dir = { x: eb[0], y: eb[1], z: eb[2] };
}
var ib = D(); if (ib) _a.padrao = ib;
if (Za === "inclinacao") _a.graus = true;
void Xa;
return _a;
}
function ia(Wa) { if (!Wa) return ""; if (Wa._tx == null) Wa._tx = ja(Wa); return Wa._tx; }
function ja(Wa) {
var Xa = i(), Ya = Y(), Za = P.modo; if (!Wa) return "";
if (Za === "selecionar") return P.coleta.length + " peça(s) — clique outra; Enter cota" + (Wa.id != null ? " · " + (Wa.rotulo || "") : "");
if (Za === "nivel") { var _a = { k: "nivel", refs: [ka(Wa)] }, $a = Xa.medir(Ya, _a, { cfg: A() }); return $a.ok ? $a.rotulos[0].texto : ""; }
var ab = P.refs.concat([Wa.ref]);
if (Za === "inclinacao") { if (ab.length < 2) return Wa.rotulo || ""; var bb = Xa.medir(Ya, ha(ab.slice(-2)), { cfg: A() }); return bb.ok ? bb.rotulos[0].texto : ""; }
if (ab.length < 2) return Wa.rotulo || "";
var cb = Xa.medir(Ya, ha(ab), { cfg: A() }); if (!cb.ok) return "";
var db = cb.rotulos[cb.rotulos.length - 1] ? cb.rotulos[cb.rotulos.length - 1].texto : "";
if (Za === "coordenada") return db;
return db + (cb.segs.length > 1 ? "  ·  total " + Xa.fmtComp(cb.total, cb.fmt) : "");
}
function ka(Wa) { return Wa.id != null && i().acharPeca(Y(), Wa.id) ? { el: Wa.id, r: "topo", x: Wa.ref.x, y: Wa.ref.y, z: Wa.ref.z } : Wa.ref; }
function la(Wa) {
V(R);
if (!Wa) return;
var Xa = [], Ya = U("--verde", "#15803d");
P.refs.forEach(function (_a) { var $a = da(_a); if ($a) Xa.push($a[0], $a[1], $a[2], Wa.p[0], Wa.p[1], Wa.p[2]); });
if (P.modo === "selecionar") P.coleta.forEach(function (_a) { var $a = i().geom(i().acharPeca(Y(), _a)); if ($a) Xa.push($a.a[0], $a.a[1], $a.a[2], $a.b[0], $a.b[1], $a.b[2]); });
var Za = W(Xa, Ya, 0.95, 1, P.modo === "alinhada" || P.modo === "coordenada"); if (Za) R.add(Za);
sa(Wa);
if (Wa.tipo && { fim: 1, meio: 1, centro: 1, intersecao: 1, proximo: 1 }[Wa.tipo]) {
try { L.marca({ p: new N.Vector3(Wa.p[0], Wa.p[1], Wa.p[2]), tipo: Wa.tipo, editor: true, cor: { fim: "var(--verde)", intersecao: "var(--vermelho)", meio: "var(--amarelo)", centro: "var(--aco)", proximo: "var(--texto-fraco)" }[Wa.tipo] }); } catch (_a) {}
} else { try { L.marcaEsconder(); } catch (_a) {} }
}
var ma = new N.Group(); ma.name = "cotas3d-valor"; L.scene.add(ma); var na = null, oa = "", pa = null, qa = null;
function ra(Wa) {
if (!na) {
pa = document.createElement("canvas"); pa.width = 384; pa.height = 64;
qa = new N.CanvasTexture(pa); qa.minFilter = N.LinearFilter; if (N.SRGBColorSpace) qa.colorSpace = N.SRGBColorSpace;
na = new N.Sprite(new N.SpriteMaterial({ map: qa, depthTest: false, transparent: true }));
na.userData._ratio = pa.width / pa.height; na.userData._sc = 0.021 * 1.2; na.renderOrder = 999; na.raycast = function () {};
S.push(na); ma.add(na);
}
if (oa !== Wa) {
var Xa = pa.getContext("2d"), Ya = 40; Xa.clearRect(0, 0, pa.width, pa.height); Xa.font = "600 " + Ya + "px sans-serif";
var Za = Math.min(pa.width - 4, Math.ceil(Xa.measureText(Wa).width) + 24), _a = (pa.width - Za) / 2;
Xa.fillStyle = v("--surface", "#ffffff"); Xa.globalAlpha = 0.94; Xa.fillRect(_a, 4, Za, 56); Xa.globalAlpha = 1;
Xa.strokeStyle = v("--verde", "#15803d"); Xa.lineWidth = 4; Xa.strokeRect(_a + 2, 6, Za - 4, 52);
Xa.fillStyle = v("--texto", "#14273b"); Xa.textBaseline = "middle"; Xa.fillText(Wa, _a + 12, 34);
qa.needsUpdate = true; oa = Wa; na.userData.texto = Wa;
}
na.visible = true; return na;
}
function sa(Wa) {
var Xa = P.refs.length ? da(P.refs[P.refs.length - 1]) : null;
if (!Wa || !Xa || (P.modo !== "alinhada" && P.modo !== "coordenada")) { ta(); return; }
var Ya = ia(Wa); if (!Ya) { ta(); return; }
var Za = ra(Ya);
Za.position.set((Xa[0] + Wa.p[0]) / 2, (Xa[1] + Wa.p[1]) / 2, (Xa[2] + Wa.p[2]) / 2); L.reescalar(Za);
}
function ta() { if (na) { na.visible = false; oa = ""; } }
function ua() {
var Wa = $(), Xa = Infinity, Ya = -Infinity, Za = Infinity, _a = -Infinity;
(Wa.pontos || []).forEach(function ($a) { var ab = $a.p; if (!ab) return; if (ab[0] < Xa) Xa = ab[0]; if (ab[0] > Ya) Ya = ab[0]; if (ab[2] < Za) Za = ab[2]; if (ab[2] > _a) _a = ab[2]; });
return isFinite(Xa) ? [(Xa + Ya) / 2, 0, (Za + _a) / 2] : null;
}
function va(Wa, Xa, Ya) {
var Za = C(), _a = A(), $a = da(Wa[0]), ab = da(Wa[Wa.length - 1]);
if (!Za || !$a || !ab) return null;
var bb = ha(Wa);
if (_a.dir === "auto") {
var cb = da(Wa[1]) || ab, db = Za.eixoAuto($a, cb, Ya);
if (db) { bb.k = "linear"; bb.dir = { x: db[0], y: db[1], z: db[2] }; }
else if (Wa.length > 2) { var eb = [cb[0] - $a[0], cb[1] - $a[1], cb[2] - $a[2]], fb = Math.sqrt(eb[0] * eb[0] + eb[1] * eb[1] + eb[2] * eb[2]) || 1; bb.k = "linear"; bb.dir = { x: eb[0] / fb, y: eb[1] / fb, z: eb[2] / fb }; }
else { bb.k = "alinhada"; delete bb.dir; }
}
bb.off = Za.offsetPadrao({ vista: "3d", esp3d: _a.esp3d });
if (_a.lado !== "fixo") {
var gb = bb.dir ? [bb.dir.x, bb.dir.y, bb.dir.z] : [ab[0] - $a[0], ab[1] - $a[1], ab[2] - $a[2]];
var hb = [($a[0] + ab[0]) / 2, ($a[1] + ab[1]) / 2, ($a[2] + ab[2]) / 2];
var ib = Za.ladoFora(gb, hb, _a.lado === "mouse" ? null : ua(), Xa || null);
bb.lado = { x: ib[0], y: ib[1], z: ib[2] };
}
return bb;
}
function wa(Wa, Xa, Ya) {
var Za = va(Wa, Xa, !!(Ya && Ya.shiftKey)); if (!Za) return false;
var _a = Da(Za);
if (_a && A().total && Wa.length > 2) {
var $a = va([Wa[0], Wa[Wa.length - 1]], Xa, !!(Ya && Ya.shiftKey)); if ($a) { $a.off = Za.off * 2; Da($a, "Total"); }
}
return _a;
}
function xa(Wa, Xa) {
var Ya = C(); if (!Ya) return;
if (P.refs.length && JSON.stringify(P.refs[P.refs.length - 1]) === JSON.stringify(Wa.ref)) return;
var Za = P.refs.map(function (bb) { return da(bb); }).filter(function (bb) { return !!bb; });
var _a = Ya.acrescentar({ pts: Za }, Wa.p, A().virar);
if (_a.acao === "ignora") return;
if (_a.acao === "vira") {
var $a = P.refs[P.refs.length - 1], ab = P.refs.slice();
wa(ab, Wa.p, Xa);
P.refs = [$a, Wa.ref]; Ba(); za();
L.hint("Virou de direção: outra cadeia começou no último ponto. Enter termina."); return;
}
P.refs.push(Wa.ref); Ba(); za();
L.hint(Ca());
}
var ya = new N.Group(); ya.name = "cotas3d-prov"; L.scene.add(ya);
function za() {
V(ya);
if (P.modo !== "alinhada" || !A().continua || P.refs.length < 2) return;
var Wa = i(), Xa = va(P.refs, null, false); if (!Xa) return;
var Ya = Wa.medir(Y(), Xa, { cfg: A() }); if (!Ya.ok) return;
var Za = []; Ya.linhas.concat(Ya.marcas).forEach(function ($a) { Za.push($a[0][0], $a[0][1], $a[0][2], $a[1][0], $a[1][1], $a[1][2]); });
var _a = W(Za, U("--aco", "#0d6ebd"), 0.9); if (_a) ya.add(_a);
Ya.rotulos.forEach(function ($a) { var ab = X($a.texto, "--aco", A().tam); ab.position.set($a.p[0], $a.p[1], $a.p[2]); ya.add(ab); L.reescalar(ab); });
}
function Aa() {
if (P.modo === "alinhada" && P.refs.length >= 2) { var Wa = P.refs.slice(); wa(Wa, P.cur ? P.cur.p : null, null); }
P.refs = []; Ba(); V(ya); ta();
}
function Ba() { if (P.refs.length || P.coleta.length) { var Wa = P.refs.length ? da(P.refs[0]) : [0, 0, 0]; if (Wa) O.p1 = new N.Vector3(Wa[0], Wa[1], Wa[2]); } else O.p1 = null; }
function Ca() {
var Wa = P.modo, Xa = P.refs.length;
if (Wa === "alinhada" && A().continua) return Xa < 2 ? "Cota contínua: clique " + (Xa ? "o próximo ponto" : "o 1º ponto") + " (Tab: " + g[A().pref] + "). Cada clique acrescenta um trecho; virou de direção, outra cadeia começa. Enter ou botão direito termina; C volta à cota simples." : "Cota contínua: clique o próximo ponto; Enter ou botão direito termina (" + (Xa - 1) + " trecho(s)). Esc sai.";
if (Wa === "alinhada") return Xa < 1 ? "Cota: clique o 1º ponto (ponta, meio, face, eixo ou furo; Tab: " + g[A().pref] + ") e depois o 2º — a cota já nasce no lugar. C liga a cota contínua." : "Cota: clique o 2º ponto — a cota já nasce afastada " + String(A().esp3d).replace(".", ",") + " m, por fora da peça.";
if (Wa === "nivel") return "Cota de nível: clique no topo da peça (TOS no aço, TOL na laje) ou num ponto. Esc sai.";
if (Wa === "inclinacao") return Xa ? "Inclinação: clique o 2º ponto." : "Inclinação: clique o 1º ponto (a ponta da terça, da diagonal, do tubo).";
if (Wa === "coordenada") return Xa ? "Coordenada: clique o próximo ponto; Enter termina (" + Xa + " ponto(s))." : "Coordenada: clique a ORIGEM.";
if (Wa === "selecionar") return "Cotar seleção: clique as peças (pilares, eixos, paredes, perfis, vigas, tubos); Enter cota. Esc sai.";
return "";
}
function Da(Wa, Xa) {
var Ya = i(); Wa.id = y("c3");
var Za = Ya.opCota3d(Wa); if (!Za.ok) { L.hint(Za.motivo); return false; }
var _a = l(), $a = !!(_a && _a.b2Op && _a.b2Op(Za.op));
if (!$a) { L.hint("O editor recusou a cota."); return false; }
var ab = Ya.medir(Y(), Za.op, { cfg: A() }), bb = ab.ok ? ab.rotulos.map(function (cb) { return cb.texto; }).join(" · ") : "";
L.hint((Xa || e[P.modo]) + " criada" + (bb ? ": " + bb : "") + ". Clique a próxima, ou Esc. Ctrl+Z desfaz."); t((Xa || e[P.modo]) + " criada" + (bb ? ": " + bb : "") + ".");
P.refs = []; Ba(); V(R); V(ya); ta(); ea.style.display = "none";
if (L.fechou) L.fechou();
return true;
}
function Ea(Wa, Xa) {
var Ya = i(), Za = Ya.medir(Y(), Wa, {}); if (!Za.ok || !Za.geo) return Wa;
var _a = Za.geo.d, $a = Za.pts[0];
if (Xa) {
var ab = [Xa[0] - $a[0], Xa[1] - $a[1], Xa[2] - $a[2]], bb = ab[0] * _a[0] + ab[1] * _a[1] + ab[2] * _a[2], cb = [ab[0] - _a[0] * bb, ab[1] - _a[1] * bb, ab[2] - _a[2] * bb];
if (Math.abs(_a[1]) < 0.9) cb[1] = 0;
var db = Math.sqrt(cb[0] * cb[0] + cb[1] * cb[1] + cb[2] * cb[2]);
if (db > 0.02) { Wa.lado = { x: cb[0] / db, y: cb[1] / db, z: cb[2] / db }; Wa.off = Math.round(db * 1e4) / 1e4; }
}
return Wa;
}
function Fa(Wa, Xa) {
var Ya = P.modo, Za = i();
if (Ya === "selecionar") {
var _a = Wa.id != null ? Wa.id : Ia(Xa);
if (_a == null) { L.hint("Clique numa peça (ou num eixo da grade)."); return; }
var $a = P.coleta.indexOf(_a); if ($a >= 0) P.coleta.splice($a, 1); else P.coleta.push(_a);
Ba(); la(Wa); L.hint(Ca() + " (" + P.coleta.length + ")"); return;
}
if (Ya === "nivel") { Da(Ga({ k: "nivel", refs: [ka(Wa)], off: 0.6, padrao: D() || undefined })); return; }
if (Ya === "inclinacao") {
if (Wa.vazio && !P.refs.length) { L.hint("Inclinação: clique num ponto de peça."); }
P.refs.push(Wa.ref); Ba();
if (P.refs.length >= 2) Da(ha(P.refs.slice(0, 2)));
else L.hint(Ca());
return;
}
if (Ya === "coordenada") {
if (P.refs.length >= 2 && (Wa.vazio || Wa.tipo === "proximo" || Wa.tipo === "face")) { Da(Ea(ha(P.refs), Wa.p)); return; }
P.refs.push(Wa.ref); Ba(); L.hint(Ca()); return;
}
if (A().continua) { xa(Wa, Xa); return; }
if (P.refs.length && JSON.stringify(P.refs[0]) === JSON.stringify(Wa.ref)) { L.hint("Esse é o mesmo ponto: clique o outro."); return; }
P.refs.push(Wa.ref); Ba();
if (P.refs.length >= 2) { wa(P.refs.slice(0, 2), Wa.p, Xa); return; }
L.hint(Ca() + (Wa.rotulo ? " (" + Wa.rotulo + ")" : "")); t(Ca());
void Za;
}
function Ga(Wa) { return Wa; }
function Ha() {
var Wa = P.modo;
if (Wa === "selecionar") { var Xa = P.coleta.slice(); if (Xa.length < 2) { L.hint("Escolha pelo menos duas peças."); return true; } P.coleta = []; V(R); O.p1 = null; M.cotarSelecao(Xa); return true; }
if (Wa === "alinhada" && P.refs.length >= 2) { Aa(); return true; }
if (Wa === "coordenada" && P.refs.length >= 2) { Da(ha(P.refs)); return true; }
return false;
}
function Ia(Wa) {
var Xa = Z(), Ya = null;
(Y().eixos || []).forEach(function (Za) {
var _a = _([Za.x0, Xa, Za.z0]), $a = _([Za.x1, Xa, Za.z1]); if (!_a || !$a || _a.atras || $a.atras) return;
var ab = $a.x - _a.x, bb = $a.y - _a.y, cb = ab * ab + bb * bb; if (cb < 1) return;
var db = Math.max(0, Math.min(1, ((Wa.clientX - _a.x) * ab + (Wa.clientY - _a.y) * bb) / cb)), eb = _a.x + ab * db, fb = _a.y + bb * db, gb = Math.sqrt(Math.pow(Wa.clientX - eb, 2) + Math.pow(Wa.clientY - fb, 2));
if (gb < 10 && (!Ya || gb < Ya.d)) Ya = { id: Za.id, d: gb };
});
return Ya ? Ya.id : null;
}
function Ja() {
V(Q); P.desenho = {};
var Wa = Y(), Xa = i(); if (!Wa || !Xa || !o()) return;
Xa.itens(Wa).forEach(function (Ya) {
var Za = Xa.medir(Wa, Ya, { cfg: A() }); if (!Za.ok) return;
var _a = !!Za.orfa, $a = P.sel === Ya.id, ab = _a ? "--vermelho" : $a ? "--aco-claro" : "--aco";
var bb = []; Za.linhas.concat(Za.marcas).forEach(function (eb) { bb.push(eb[0][0], eb[0][1], eb[0][2], eb[1][0], eb[1][1], eb[1][2]); });
var cb = W(bb, U(ab, _a ? "#d61f26" : "#0d6ebd"), 1); if (cb) { cb.userData.cotaId = Ya.id; Q.add(cb); }
var db = Za.rotulos.map(function (eb) {
var fb = X(eb.texto + (_a ? " (órfã)" : ""), ab, p(Ya.tam, 1) * p(A().tam, 1)); fb.position.set(eb.p[0], eb.p[1], eb.p[2]); fb.userData.cotaId = Ya.id; fb.userData.seg = eb.i;
Q.add(fb); L.reescalar(fb); return { p: eb.p, i: eb.i, texto: eb.texto, sp: fb };
});
P.desenho[Ya.id] = { m: Za, rot: db, linhas: Za.linhas, orfa: _a, it: Ya };
});
}
function Ka(Wa, Xa, Ya) { var Za = Ya.x - Xa.x, _a = Ya.y - Xa.y, $a = Za * Za + _a * _a; if ($a < 1e-9) return Math.sqrt(Math.pow(Wa.x - Xa.x, 2) + Math.pow(Wa.y - Xa.y, 2)); var ab = Math.max(0, Math.min(1, ((Wa.x - Xa.x) * Za + (Wa.y - Xa.y) * _a) / $a)); return Math.sqrt(Math.pow(Wa.x - Xa.x - Za * ab, 2) + Math.pow(Wa.y - Xa.y - _a * ab, 2)); }
function La(Wa, Xa) {
var Ya = null, Za = { x: Wa, y: Xa };
Object.keys(P.desenho).forEach(function (_a) {
var $a = P.desenho[_a];
$a.rot.forEach(function (ab) { var bb = _(ab.p); if (!bb || bb.atras) return; var cb = Math.sqrt(Math.pow(bb.x - Wa, 2) + Math.pow(bb.y - Xa, 2)); if (cb < 20 && (!Ya || cb < Ya.d)) Ya = { id: _a, d: cb, modo: "texto", seg: ab.i }; });
$a.linhas.forEach(function (ab) { var bb = _(ab[0]), cb = _(ab[1]); if (!bb || !cb || bb.atras || cb.atras) return; var db = Ka(Za, bb, cb) + 4; if (db < 9 && (!Ya || db < Ya.d)) Ya = { id: _a, d: db, modo: "linha" }; });
});
return Ya;
}
function Ma(Wa) {
P.sel = Wa == null ? null : String(Wa);
Ja();
try { if (a.BimShell) a.BimShell.pintarProps(P.sel ? Oa(P.sel) : null); } catch (Xa) {}
if (P.sel) L.hint("Cota selecionada: arraste a LINHA para afastar, o TEXTO para mover; Propriedades muda texto, unidade e casas; Delete apaga.");
}
function Na(Wa) { var Xa = l(); return !!(Xa && Xa.b2Op && Xa.b2Op(Wa)); }
function Oa(Wa) {
var Xa = i(), Ya = Xa.item(Y(), Wa); if (!Ya) return null;
var Za = Xa.medir(Y(), Ya, { cfg: A() }), _a = P.desenho[Wa];
var $a = function (bb) { return Na({ op: "cota3dAjustar", id: Wa, campos: bb }); };
var ab = [
{ id: "k", rotulo: "Tipo", leitura: true, valor: h[Ya.k] || Ya.k },
{ id: "valor", rotulo: "Valor", leitura: true, valor: Za.ok ? (Za.rotulos.length === 1 ? Za.rotulos[0].texto : Za.rotulos.map(function (bb) { return bb.texto; }).join(" · ")) : "—" },
{ id: "total", rotulo: "Total", leitura: true, valor: Za.ok && q(Za.total) ? Xa.fmtComp(Za.total, Za.fmt) : "—" },
{ id: "refs", rotulo: "Referências", leitura: true, valor: (Ya.refs || []).map(function (bb) { return (Xa.ROT_REF[bb.r] || bb.r || "ponto") + (bb.el != null ? " de " + bb.el : ""); }).join(", ") }
];
if (_a && _a.orfa) ab.unshift({ id: "orfa", rotulo: "Órfã", leitura: true, valor: "a peça a que a cota estava presa foi apagada — Ctrl+Z traz a peça; ou apague a cota" });
ab.push({ id: "txt", rotulo: "Texto substituto", tipo: "texto", valor: Ya.txt || "" });
ab.push({ id: "pre", rotulo: "Prefixo", tipo: "texto", valor: Ya.pre != null ? Ya.pre : (Ya.k === "nivel" && Za.prefixo ? Za.prefixo : "") });
ab.push({ id: "suf", rotulo: "Sufixo", tipo: "texto", valor: Ya.suf || "" });
ab.push({ id: "unidade", rotulo: "Unidade", tipo: "lista", valor: Ya.unidade || "", opcoes: [{ id: "", rotulo: "Do padrão (" + (Za.fmt ? Za.fmt.unidade : "m") + ")" }, { id: "m", rotulo: "m" }, { id: "cm", rotulo: "cm" }, { id: "mm", rotulo: "mm" }] });
ab.push({ id: "casas", rotulo: "Casas decimais", tipo: "lista", valor: Ya.casas == null ? "" : String(Ya.casas), opcoes: [{ id: "", rotulo: "Do padrão" }, { id: "0", rotulo: "0" }, { id: "1", rotulo: "1" }, { id: "2", rotulo: "2" }, { id: "3", rotulo: "3" }] });
if (Ya.k !== "nivel" && Ya.k !== "inclinacao") ab.push({ id: "off", rotulo: "Deslocamento da linha", unidade: "m", tipo: "numero", passo: 0.05, valor: Ya.off });
if (Ya.k === "inclinacao") ab.push({ id: "graus", rotulo: "Também em graus", tipo: "sim-nao", valor: Ya.graus !== false });
ab.push({ id: "tam", rotulo: "Tamanho do texto", tipo: "lista", valor: String(Ya.tam || 1), opcoes: [{ id: "0.75", rotulo: "Pequeno" }, { id: "1", rotulo: "Normal" }, { id: "1.5", rotulo: "Grande" }, { id: "2", rotulo: "Muito grande" }] });
ab.push({ id: "bct-excluir", rotulo: "Cota", tipo: "botao", rotuloBotao: "Excluir", fn: function () { var bb = Wa; Ma(null); Na({ op: "apagar", id: bb }); } });
return { daVista: false, semEditarTipo: true, titulo: "Cota 3D — " + (h[Ya.k] || Ya.k), icone: "regua", secoes: [{ nome: "Cota", params: ab }],
onMudar: function (bb, cb) {
var db = {};
if (bb === "off") db.off = p(cb, Ya.off);
else if (bb === "casas") db.casas = cb === "" ? null : p(cb, 2);
else if (bb === "unidade") db.unidade = cb === "" ? null : String(cb);
else if (bb === "tam") db.tam = p(cb, 1);
else if (bb === "graus") db.graus = !!cb;
else if (bb === "txt" || bb === "pre" || bb === "suf") db[bb] = String(cb);
else return null;
$a(db); return null;
} };
}
function Pa(Wa, Xa, Ya, Za) {
var _a = L.raio ? L.raio(Wa, Xa) : null; if (!_a) return null;
var $a = _a.origem, ab = _a.direcao, bb = ab[0] * Ya[0] + ab[1] * Ya[1] + ab[2] * Ya[2]; if (Math.abs(bb) < 1e-6) return null;
var cb = (Za - ($a[0] * Ya[0] + $a[1] * Ya[1] + $a[2] * Ya[2])) / bb; if (cb < 0) return null;
return [$a[0] + ab[0] * cb, $a[1] + ab[1] * cb, $a[2] + ab[2] * cb];
}
function Qa(Wa, Xa) {
var Ya = P.desenho[Wa.id]; if (!Ya || !Ya.m) return false;
var Za = i().item(Y(), Wa.id); if (!Za) return false;
var _a = Ya.m, $a, ab, bb;
if (Wa.modo === "linha") { if (!_a.geo) return false; $a = _a.geo.W; bb = _a.geo.Q[0]; }
else { var cb = L.camera ? L.camera() : null; if (!cb) return false; var db = new N.Vector3(); cb.getWorldDirection(db); $a = [db.x, db.y, db.z]; var eb = Ya.rot.filter(function (gb) { return gb.i === Wa.seg; })[0] || Ya.rot[0]; bb = eb.p; }
ab = $a[0] * bb[0] + $a[1] * bb[1] + $a[2] * bb[2];
var fb = Pa(Xa.clientX, Xa.clientY, $a, ab); if (!fb) return false;
P.arr = { id: Wa.id, modo: Wa.modo, seg: String(Wa.seg != null ? Wa.seg : 0), n: $a, d0: ab, X0: fb, off: Za.off, tmov: Za.tmov ? s(Za.tmov) : null, x0: Xa.clientX, y0: Xa.clientY, mexeu: false, novo: null,
l0: _a.geo ? _a.geo.L : null, P0: _a.pts ? _a.pts[0] : null };
return true;
}
function Ra(Wa) {
var Xa = P.arr; if (!Xa) return;
if (!Xa.mexeu && Math.abs(Wa.clientX - Xa.x0) + Math.abs(Wa.clientY - Xa.y0) < 4) return;
Xa.mexeu = true;
var Ya = Pa(Wa.clientX, Wa.clientY, Xa.n, Xa.d0); if (!Ya) return;
var Za = i().item(Y(), Xa.id); if (!Za) return;
if (Xa.modo === "linha" && Xa.l0 && Xa.P0) {
var _a = Xa.l0, $a = (Ya[0] - Xa.P0[0]) * _a[0] + (Ya[1] - Xa.P0[1]) * _a[1] + (Ya[2] - Xa.P0[2]) * _a[2];
Za.off = Math.round($a * 1e4) / 1e4; Xa.novo = { off: Za.off };
} else {
var ab = Xa.tmov ? s(Xa.tmov) : {}, bb = ab[Xa.seg] || { x: 0, y: 0, z: 0 };
ab[Xa.seg] = { x: w(p(bb.x, 0) + Ya[0] - Xa.X0[0]), y: w(p(bb.y, 0) + Ya[1] - Xa.X0[1]), z: w(p(bb.z, 0) + Ya[2] - Xa.X0[2]) };
Za.tmov = ab; Xa.novo = { tmov: ab };
}
Ja();
}
function Sa(Wa) {
var Xa = P.arr; if (!Xa) return; P.arr = null;
var Ya = i().item(Y(), Xa.id);
if (Wa || !Xa.mexeu || !Xa.novo) { if (Ya) { Ya.off = Xa.off; if (Xa.tmov) Ya.tmov = Xa.tmov; else delete Ya.tmov; } Ja(); return; }
if (Na({ op: "cota3dAjustar", id: Xa.id, campos: Xa.novo })) { t(Xa.modo === "linha" ? "Linha da cota no lugar novo (Ctrl+Z volta)." : "Texto da cota movido (Ctrl+Z volta)."); }
}
var Ta = L.canvas;
if (Ta) Ta.addEventListener("pointerdown", function (Wa) {
if (!o() || Wa.button !== 0 || !i()) return;
var Xa = k();
if (Xa && Xa._f && d[Xa._f.cmd] && n() && n().ativo(Xa._f.cmd) && !(O.on && O.sub === b)) {
var Ya = Xa._f.cmd; Xa._f = null; try { Xa._limparPrevia(); Xa._marcarVistas(false); } catch (ab) {}
M.armar3d(d[Ya], Ya); return;
}
if (O.on && O.sub) return;
var Za = La(Wa.clientX, Wa.clientY);
if (!Za) { if (P.sel) Ma(null); return; }
Wa.stopPropagation(); Wa.preventDefault();
if (P.sel !== Za.id) { Ma(Za.id); }
if (Qa(Za, Wa)) {
var _a = function (ab) { Ra(ab); }, $a = function () { document.removeEventListener("pointermove", _a, true); document.removeEventListener("pointerup", $a, true); Sa(false); };
document.addEventListener("pointermove", _a, true); document.addEventListener("pointerup", $a, true);
}
}, true);
var Ua = null;
if (Ta) {
Ta.addEventListener("pointerdown", function (Wa) { if (Wa.button === 2) Ua = { x: Wa.clientX, y: Wa.clientY }; }, true);
Ta.addEventListener("contextmenu", function (Wa) {
var Xa = Ua && (Math.abs(Wa.clientX - Ua.x) + Math.abs(Wa.clientY - Ua.y)) > 6; Ua = null;
if (!T() || P.modo !== "alinhada" || !A().continua || P.refs.length < 2 || Xa) return;
Wa.preventDefault(); Aa(); L.hint("Cadeia gravada. Clique o 1º ponto da próxima.");
}, true);
}
document.addEventListener("keydown", function (Wa) {
if (!o()) return;
var Xa = Wa.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(Xa.tagName || "") || Xa.isContentEditable) return;
if (T()) {
if (Wa.key === "Tab") { Wa.preventDefault(); Wa.stopImmediatePropagation(); var Ya = M.alternarPref(); L.hint("Encaixe: " + Ya + ". " + Ca()); t("Encaixe: " + Ya + "."); return; }
if (Wa.key === "Enter") { Ha(); Wa.preventDefault(); Wa.stopImmediatePropagation(); return; }
if ((Wa.key === "c" || Wa.key === "C") && P.modo === "alinhada" && !Wa.ctrlKey && !Wa.metaKey && !Wa.altKey) {
Wa.preventDefault(); Wa.stopImmediatePropagation();
Aa(); A().continua = !A().continua; B();
L.hint(Ca()); t(A().continua ? "Cota contínua ligada." : "Cota contínua desligada."); return;
}
return;
}
if (P.arr && Wa.key === "Escape") { Wa.preventDefault(); Wa.stopImmediatePropagation(); Sa(true); return; }
if (P.sel && (Wa.key === "Delete" || Wa.key === "Del") && !(O.on && O.sub)) {
var Za = P.sel; Wa.preventDefault(); Wa.stopImmediatePropagation(); Ma(null);
if (Na({ op: "apagar", id: Za })) t("Cota apagada (Ctrl+Z volta).");
return;
}
if (P.sel && Wa.key === "Escape") Ma(null);
}, true);
var Va = {
armado: T,
cmd: function () { return P.cmd; },
preparar: function (Wa, Xa) { P.modo = Wa; P.cmd = Xa || null; P.refs = []; if (Wa !== "selecionar") P.coleta = []; },
soltarFita: false,
coleta: function () { return P.coleta.slice(); },
coletaLimpar: function () { P.coleta = []; },
limparCache: function () { P.geo = null; },
dica: function (Wa) { return Wa === b ? Ca() : ""; },
mover: function (Wa) {
if (!T()) return false;
var Xa = performance.now(); if (Xa - P.t < 30) return true; P.t = Xa;
var Ya = aa(Wa); P.cur = Ya;
la(Ya); ga(Wa, ia(Ya));
return true;
},
clique: function (Wa, Xa, Ya) {
if (!T()) return false;
if (Ya) return true;
var Za = aa(Wa); if (!Za) { L.hint("Não achei o ponto: gire a vista ou chegue mais perto."); return true; }
Fa(Za, Wa);
return true;
},
cancelar: function () {
if (P.modo === "alinhada" && A().continua && P.refs.length >= 2 && !P.gravando) { P.gravando = true; try { var Wa = P.refs.slice(); wa(Wa, null, null); } finally { P.gravando = false; } }
P.refs = []; if (P.modo !== "selecionar") P.coleta = []; V(R); V(ya); ta(); ea.style.display = "none";
},
terminarCadeia: Aa,
aoSub: function (Wa) {
if (Wa === b) { P.refs = []; P.geo = null; L.hint(Ca()); try { if (a.BimShell) a.BimShell.pintarProps({ daVista: false, semEditarTipo: true, titulo: e[P.modo] || "Cota", icone: "regua", secoes: [{ nome: "Ferramenta", params: M.paramsFerramenta() }], onMudar: function (Ya, Za) { M.mudarCfg(Ya, Za); return null; } }); } catch (Ya) {} return; }
V(R); ea.style.display = "none"; P.refs = [];
if (P.modo) {
var Xa = P.cmd; P.modo = null; P.cmd = null; P.coleta = [];
if (Xa && n() && n().ativo(Xa) && !Va.soltarFita) { n().setAtivo(Xa, false); try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (Ya) {} }
}
},
aposRebuild: function () { P.geo = null; if (P.sel && !i().item(Y(), P.sel)) P.sel = null; Ja(); if (P.sel) { try { a.BimShell.pintarProps(Oa(P.sel)); } catch (Wa) {} } },
redesenhar: Ja,
selecionar: Ma,
estado: function () {
var Wa = i(), Xa = Y();
return { modo: P.modo, cmd: P.cmd, armado: T(), refs: P.refs.length, cur: P.cur ? { tipo: P.cur.tipo, rotulo: P.cur.rotulo, p: P.cur.p, ref: P.cur.ref } : null, vivo: ea.style.display !== "none" ? ea.textContent : "",
previa: R.children.length, tracejada: R.children.some(function (Ya) { return Ya.material && Ya.material.isLineDashedMaterial; }), valorFlutuante: na && na.visible ? oa : "", provisoria: ya.children.length, sel: P.sel, coleta: P.coleta.slice(), pref: A().pref,
cotas: Object.keys(P.desenho).map(function (Ya) { var Za = P.desenho[Ya]; return { id: Ya, orfa: Za.orfa, textos: Za.rot.map(function (_a) { return _a.sp.userData.texto; }) }; }),
n: Wa && Xa ? Wa.itens(Xa).length : 0 };
},
telaDoRotulo: function (Wa, Xa) { var Ya = P.desenho[Wa]; if (!Ya) return null; var Za = Ya.rot.filter(function (_a) { return _a.i === (Xa || 0); })[0] || Ya.rot[0]; return Za ? _(Za.p) : null; },
telaDaLinha: function (Wa) { var Xa = P.desenho[Wa]; if (!Xa || !Xa.m.geo) return null; var Ya = Xa.m.geo.Q, Za = Ya[0], _a = Ya[Ya.length - 1]; var $a = [(Za[0] + _a[0]) / 2, (Za[1] + _a[1]) / 2, (Za[2] + _a[2]) / 2]; return _([$a[0] * 0.75 + Za[0] * 0.25, $a[1] * 0.75 + Za[1] * 0.25, $a[2] * 0.75 + Za[2] * 0.25]); }
};
this._3d = Va;
setTimeout(Ja, 0);
return Va;
}
};
a.BimCotasUI = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
