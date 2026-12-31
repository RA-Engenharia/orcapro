/*RA:285bb288610bb64e50fd003bbc1e06e6:58f5e0a036b80460174dc981b26a5cc5*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("InfEixo", "./infeixo.js"); }
function d() { return b("InfEixoPerfil", "./infeixoperfil.js"); }
function e() { return b("InfEixoSecao", "./infeixosecao.js"); }
function f() { return b("BimTerreno", "./bimterreno.js"); }
function g(z) { return Array.isArray(z) ? z : []; }
function h(z) { return z == null ? "" : String(z); }
function i(z) { return typeof z === "number" && isFinite(z); }
function j(z, A) { if (z == null || z === "") return A; var B = Number(String(z).replace(",", ".")); return isFinite(B) ? B : A; }
function k(z) { return Math.round(z * 1e4) / 1e4; }
function l(z, A) { return i(Number(z)) && z != null ? (Math.round(Number(z) * Math.pow(10, A)) / Math.pow(10, A)).toFixed(A).replace(".", ",") : "—"; }
function m(z) { return z == null ? z : JSON.parse(JSON.stringify(z)); }
var n = 500;
function o(z) { z = z || {}; return { raioMin: j(z.raioMin, null), lsMin: j(z.lsMin, null), tangenteMin: j(z.tangenteMin, null), superelevMax: j(z.superelevMax, null), fonte: h(z.fonte).slice(0, 200) }; }
function p(z) {
z = z || {};
var A = g(z.pis).slice(0, n).map(function (C) { return { x: k(j(C && C.x, 0)), z: k(j(C && C.z, 0)), r: Math.max(0, k(j(C && C.r, 0))), ls: Math.max(0, k(j(C && C.ls, 0))) }; });
if (A.length < 2 || !z.id) return null;
var B = z.secao || {};
return { op: "infEixo", id: String(z.id), nome: h(z.nome).slice(0, 80), pis: A, estacaInicial: j(z.estacaInicial, 0), estaca: j(z.estaca, 20) > 0 ? j(z.estaca, 20) : 20, anguloNorte: j(z.anguloNorte, 0),
topoId: z.topoId == null ? undefined : String(z.topoId), fh: j(z.fh, null), passoNotas: j(z.passoNotas, null) > 0 ? j(z.passoNotas, null) : undefined, criterio: o(z.criterio),
secao: { larguraE: j(B.larguraE, 3.5), larguraD: j(B.larguraD, 3.5), caimento: j(B.caimento, 2), superelevMax: j(B.superelevMax, null),
super: g(B.super).slice(0, n).map(function (C) { return { pi: j(C && C.pi, 0), e: j(C && C.e, 0), lt: j(C && C.lt, 0), fracao: j(C && C.fracao, 0.5), sl: j(C && C.sl, 0) }; }) } };
}
function q(z) {
z = z || {};
var A = g(z.pivs).slice(0, n).map(function (C) { return { s: k(j(C && C.s, 0)), y: k(j(C && C.y, 0)), l: Math.max(0, k(j(C && C.l, 0))), k: Math.max(0, k(j(C && C.k, 0))) }; });
if (A.length < 2 || !z.eixoId) return null;
var B = z.criterio || {};
return { op: "infGreide", id: String(z.id || ("g-" + z.eixoId)), eixoId: String(z.eixoId), pivs: A, criterio: { rampaMax: j(B.rampaMax, null), rampaMin: j(B.rampaMin, null), kMinConvexa: j(B.kMinConvexa, null), kMinConcava: j(B.kMinConcava, null), fonte: h(B.fonte).slice(0, 200) } };
}
function r(z) {
var A = {}, B = {}, C = [];
g(z).forEach(function (E) {
if (!E || typeof E.op !== "string") return;
if (E.op === "infEixo" && E.id != null) { if (!A[E.id]) C.push(String(E.id)); A[E.id] = E; }
else if (E.op === "infGreide" && E.eixoId != null) B[E.eixoId] = E;
else if (E.op === "infEixoApagar" && E.alvo != null) { delete A[E.alvo]; delete B[E.alvo]; C = C.filter(function (F) { return F !== String(E.alvo); }); }
});
var D = {};
return C.filter(function (E) { if (D[E] || !A[E]) return false; D[E] = 1; return true; }).map(function (E) { return { eixo: A[E], greide: B[E] || null }; });
}
function s(z, A) {
var B = c(), C = d(), D = e(), E = f(), F = z.eixo, G = z.greide, H = null;
var I = A && A.terreno, J = I && g(I.topos).filter(function (O) { return F.topoId == null || String(O.id) === String(F.topoId); })[0];
if (J && E) { try { H = E.superficieDe(A, J.id); } catch (O) { H = null; } }
var K = B.calcular(F), L = G && g(G.pivs).length >= 2 ? C.greide(G) : null;
var M = K.ok && L && L.ok ? D.criarVia(K, L, F.secao) : null;
var N = K.ok && H && H.ok ? C.perfilTerreno(K, H) : null;
return { eixo: F, greideOp: G, A: K, G: L, via: M, S: H && H.ok ? H : null, perfil: N, topoId: J ? J.id : null };
}
function t(z, A, B, C, D, E) {
var F = g(z); if (F.length < 2) return null;
return p({ id: C, nome: D, topoId: E, pis: F.map(function (G, H) { return { x: G.x, z: G.z, r: H > 0 && H < F.length - 1 ? j(A, 0) : 0, ls: H > 0 && H < F.length - 1 ? j(B, 0) : 0 }; }) });
}
var u = { "0": [[[0, 0], [3, 0], [3, 5], [0, 5], [0, 0]]], "1": [[[1.5, 0], [1.5, 5], [0.5, 4]]], "2": [[[0, 5], [3, 5], [3, 2.5], [0, 2.5], [0, 0], [3, 0]]], "3": [[[0, 5], [3, 5], [3, 0], [0, 0]], [[0.8, 2.5], [3, 2.5]]],
"4": [[[0, 5], [0, 2.5], [3, 2.5]], [[3, 5], [3, 0]]], "5": [[[3, 5], [0, 5], [0, 2.5], [3, 2.5], [3, 0], [0, 0]]], "6": [[[3, 5], [0, 5], [0, 0], [3, 0], [3, 2.5], [0, 2.5]]], "7": [[[0, 5], [3, 5], [1, 0]]],
"8": [[[0, 0], [3, 0], [3, 5], [0, 5], [0, 0]], [[0, 2.5], [3, 2.5]]], "9": [[[3, 0], [3, 5], [0, 5], [0, 2.5], [3, 2.5]]], "+": [[[0.5, 2.5], [2.5, 2.5]], [[1.5, 1.5], [1.5, 3.5]]], ",": [[[1.3, 0.6], [1, -0.8]]], ".": [[[1, 0], [1.3, 0]]],
"P": [[[0, 0], [0, 5], [3, 5], [3, 2.5], [0, 2.5]]], "I": [[[0.5, 5], [2.5, 5]], [[1.5, 5], [1.5, 0]], [[0.5, 0], [2.5, 0]]], "T": [[[0, 5], [3, 5]], [[1.5, 5], [1.5, 0]]], "S": [[[3, 5], [0, 5], [0, 2.5], [3, 2.5], [3, 0], [0, 0]]],
"C": [[[3, 5], [0, 5], [0, 0], [3, 0]]], "R": [[[0, 0], [0, 5], [3, 5], [3, 2.5], [0, 2.5]], [[1.2, 2.5], [3, 0]]], "N": [[[0, 0], [0, 5], [3, 0], [3, 5]]], "E": [[[3, 5], [0, 5], [0, 0], [3, 0]], [[0, 2.5], [2.2, 2.5]]], " ": [] };
function v(z, A, B, C) {
var D = C / 5, E = [], F = A, G, H, I, J, K;
String(z).toUpperCase().split("").forEach(function (L) {
var M = u[L]; if (M) { for (I = 0; I < M.length; I++) { J = M[I]; for (H = 0; H + 1 < J.length; H++) E.push(F + J[H][0] * D, B - J[H][1] * D, F + J[H + 1][0] * D, B - J[H + 1][1] * D); } }
F += 4 * D;
});
return E;
}
function w(z, A) { return String(z).length * 4 * A / 5; }
function x(z, A) {
var B = c(), C = z.A, D = [], E = [], F;
var G = C.pis.map(function (L) { return L.x; }), H = C.pis.map(function (L) { return L.z; });
var I = Math.max(Math.max.apply(null, G) - Math.min.apply(null, G), Math.max.apply(null, H) - Math.min.apply(null, H), 40), J = Math.min(Math.max(I / 110, 1.2), 12);
var K = B.polilinha(C, A || 2);
for (F = 0; F + 1 < K.length; F++) D.push(K[F].x, K[F].z, K[F + 1].x, K[F + 1].z);
B.estacas(C, C.estaca, false).forEach(function (L) {
var M = Math.round(L.s / C.estaca), N = M % 5 === 0, O = N ? 2.2 : 1.1, P = B.coordenada(C, L.s, -O), Q = B.coordenada(C, L.s, O);
D.push(P.x, P.z, Q.x, Q.z);
if (N) { var R = B.coordenada(C, L.s, O + 1.5 + J * 0.6); D = D.concat(v(L.estaca, R.x - w(L.estaca, J) / 2, R.z + J / 2, J)); }
else { var S = B.coordenada(C, L.s, O + 1.2); E.push([S.x, S.z, L.estaca]); }
});
C.pis.forEach(function (L, M) {
D.push(L.x - 0.8, L.z, L.x + 0.8, L.z, L.x, L.z - 0.8, L.x, L.z + 0.8);
var N = C.curvas.filter(function (U) { return U.pi === M && U.tem; })[0], O = 1, P = -1;
if (N && N.centro) { O = L.x - N.centro[0]; P = L.z - N.centro[1]; var Q = Math.sqrt(O * O + P * P) || 1; O /= Q; P /= Q; }
var R = "PI" + M, S = w(R, J), T = 1.5 + J * 0.4;
D = D.concat(v(R, L.x + O * (T + S / 2 * Math.abs(O)) - S / 2, L.z + P * (T + J / 2 * Math.abs(P)) + J / 2, J));
});
C.notaveis.forEach(function (L) {
if (L.tipo === "INICIO" || L.tipo === "FIM") return;
var M = B.coordenada(C, L.s, 0), N = B.coordenada(C, L.s, -(2.2 + J * 0.6)), O = w(L.rotulo, J * 0.8);
D = D.concat(v(L.rotulo, N.x - O / 2, N.z + J * 0.4, J * 0.8));
D.push(M.x, M.z, B.coordenada(C, L.s, -2.2).x, B.coordenada(C, L.s, -2.2).z);
});
return { seg: D, tx: E, altura: J };
}
var y = {
VERSAO: 1, opEixo: p, opGreide: q, eixosDasOps: r, dadosDe: s, opDeCliques: t, segsEixo: x,
_ui: null, _painel: null, _aba: "perfil", _id: null, _cache: null,
cfg: { r: 100, ls: 40 },
ativo: function () { return !!(a.document && this._ui && this._ui.ativo && this._ui.ativo()); },
_estado: function () { var z = a.BIM, A = z && z.editarEstado ? z.editarEstado() : null; return A ? A.estado : null; },
_ops: function () { var z = a.BIM; try { return z && z.editarOps ? z.editarOps() : []; } catch (A) { return []; } },
lista: function () {
var z = this._estado(), A = this;
return r(this._ops()).map(function (B) { return s(B, z); });
},
atual: function () {
var z = this.lista(), A = this._id, B = z.filter(function (C) { return String(C.eixo.id) === String(A); })[0];
if (!B && z.length) { B = z[z.length - 1]; this._id = B.eixo.id; }
return B || null;
},
novoId: function () { var z = this._ui, A = "eix" + Date.now().toString(36); return A; },
_enviar: function (z) { var A = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(z); return !!(A && A.instOp && A.instOp(z)); },
salvarEixo: function (z) { var A = p(z); if (!A) return false; this._enviar(A); return true; },
salvarGreide: function (z) { var A = q(z); if (!A) return false; this._enviar(A); return true; },
apagar: function (z) { this._enviar({ op: "infEixoApagar", id: "ap" + Date.now().toString(36), alvo: String(z) }); if (String(this._id) === String(z)) this._id = null; },
toast: function (z, A) { try { if (a.UI && a.UI.toast) a.UI.toast(z, A || "ok"); } catch (B) {} },
registrar: function (z, A, B) {
this._ui = B; var C = this;
if (!z || !A) return false;
z.acrescentar("massa-terreno", "Massa e terreno", "Eixos e greides", [
{ id: "p11-eixo", rotulo: "Eixo", icone: "regua", grande: true, tipo: "alterna", dica: "Eixo por PIs: clique os pontos de interseção na planta (ou no 3D) e Enter. O raio e a transição dos PIs novos estão nas Propriedades; depois se edita tudo no painel (Eixo e curvas). Curva circular simples ou com transição em clotoide, estaqueamento de 20 m." },
{ id: "inf-greide", rotulo: "Perfil e\ngreide", icone: "planta", grande: true, dica: "Abre o perfil longitudinal: terreno sob o eixo e o greide por PIVs (arraste o PIV ou use a tabela), com curva vertical parabólica por L ou K, rampas e cota vermelha." },
{ id: "inf-curvas", rotulo: "Eixo e\ncurvas", icone: "tabela", grande: true, dica: "Tabela de PIs e curvas (raio, transição, superelevação, seção da pista, critério de projeto) com todos os elementos: AC, T, D, E, Ls, θs, Xs, Ys, p, q, TS, SC, CS, ST." },
{ id: "inf-notas", rotulo: "Notas de\nserviço", icone: "nota", grande: true, dica: "Notas de serviço por estaca (terreno, greide, cota vermelha, rampa, bordas), volumes de corte e aterro por seção e diagrama de Brückner pelo eixo. CSV com ; ou ,." },
{ id: "inf-prancha", rotulo: "Prancha\nplanta-perfil", icone: "importar", grande: true, dica: "Gera a prancha planta-perfil em série (A1, PDF): planta e perfil por folha com sobreposição e linha de emenda, quadro de curvas, greide e superelevação." }
]);
A["inf-greide"] = function () { C.abrirPainel("perfil"); return true; };
A["inf-curvas"] = function () { C.abrirPainel("eixo"); return true; };
A["inf-notas"] = function () { C.abrirPainel("notas"); return true; };
A["inf-prancha"] = function () { C.abrirPainel("prancha"); return true; };
return true;
},
anotarPlanta: function () {
var z = [], A = c(); if (!A) return z;
try { this.lista().forEach(function (B) { if (!B.A.ok) return; var C = x(B, 2); z.push({ id: "inf-eixo-" + B.eixo.id, seg: C.seg, tx: C.tx });
if (B.via && B.via.ok) { var D = [], E = [], F = B.A; for (var G = F.def.estacaInicial; G <= F.sFim + 1e-6; G += 2) { var H = B.via.secaoNoEixo(Math.min(G, F.sFim)); D.push(H.bordaE.x, H.bordaE.z); E.push(H.bordaD.x, H.bordaD.z); }
var I = []; [D, E].forEach(function (J) { for (var K = 0; K + 3 < J.length; K += 2) I.push(J[K], J[K + 1], J[K + 2], J[K + 3]); }); z.push({ id: "inf-pista-" + B.eixo.id, seg: I, tx: [] }); } }); } catch (B) { }
return z;
},
_verEixo: false,
verLinhas: function (z) { return !!(this._verEixo || this._painel || z); },
ligarVer: function (z) { this._verEixo = !!z; return this._verEixo; },
desenhar3d: function (z, A, B, C) {
var D = c(), E = d(), F = f(); if (!D || !z || !A) return;
var G = new A.Group(); G.name = "inf-eixo-linhas"; G.userData.infEixoLinhas = true; G.visible = this.verLinhas(!!(a.BimTerrenoUI && a.BimTerrenoUI._eixoArmado && a.BimTerrenoUI._eixoArmado())); z.add(G);
try {
this.lista().forEach(function (H) {
if (!H.A.ok) return;
var I = H.A, J = D.polilinha(I, 2), K = [], L = [], M = [];
function N(V, W) { if (!H.S) return null; var X = F.cota(H.S, V, W); return X; }
for (var O = 0; O < J.length; O++) {
var P = J[O], Q = N(P.x, P.z); if (Q == null) Q = H.G && H.G.ok ? E.cota(H.G, P.s) : 0;
K.push([P.x, Q + 0.15, P.z]);
if (H.G && H.G.ok) L.push([P.x, E.cota(H.G, P.s) + 0.05, P.z]);
}
function R(V, W) { if (V.length < 2) return; var X = []; for (var Y = 0; Y + 1 < V.length; Y++) X.push(V[Y][0], V[Y][1], V[Y][2], V[Y + 1][0], V[Y + 1][1], V[Y + 1][2]); var Z = new A.BufferGeometry(); Z.setAttribute("position", new A.Float32BufferAttribute(X, 3)); var _ = new A.LineSegments(Z, new A.LineBasicMaterial({ color: W, depthTest: false })); _.raycast = function () {}; _.renderOrder = 997; G.add(_); }
R(K, 0xf2b01e); R(L, 0x1f6feb);
if (H.via && H.via.ok) [-1, 1].forEach(function (V) { var W = []; for (var X = I.def.estacaInicial; X <= I.sFim + 1e-6; X += 2) { var Y = H.via.secaoNoEixo(Math.min(X, I.sFim)), Z = V < 0 ? Y.bordaE : Y.bordaD; W.push([Z.x, Z.cota + 0.03, Z.z]); } R(W, 0x16a34a); });
var S = []; D.estacas(I, I.estaca, false).forEach(function (V) { var W = D.coordenada(I, V.s, 0), X = N(W.x, W.z); if (X == null) return; var Y = Math.round(V.s / I.estaca) % 5 === 0 ? 2.2 : 1.2; S.push(W.x, X, W.z, W.x, X + Y, W.z); });
if (S.length) { var T = new A.BufferGeometry(); T.setAttribute("position", new A.Float32BufferAttribute(S, 3)); var U = new A.LineSegments(T, new A.LineBasicMaterial({ color: 0xf2b01e, depthTest: false })); U.raycast = function () {}; U.renderOrder = 997; G.add(U); }
});
} catch (H) { }
},
_el: function (z, A, B) {
var C = a.document, D = C.createElement(z), E;
if (A) for (E in A) { if (E === "style") D.style.cssText = A[E]; else if (E === "texto") D.textContent = A[E]; else if (E.indexOf("on") === 0) D[E] = A[E]; else D.setAttribute(E, A[E]); }
g(B).forEach(function (F) { if (F == null) return; D.appendChild(typeof F === "string" ? C.createTextNode(F) : F); });
return D;
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
abrirPainel: function (z, A) {
var B = a.document; if (!B) return false;
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { if (z) this._aba = z; if (A != null) this._id = A; this.render(); try { this._painel.ownerDocument.defaultView.focus(); } catch (D) {} return true; }
if (z) this._aba = z; if (A != null) this._id = A;
if (!this._painel) {
var C = this._el("div", { id: "inf-eixo-painel", style: "position:fixed;right:14px;top:84px;width:980px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:99999;font:12px/1.35 Arial,Helvetica,sans-serif" });
B.body.appendChild(C); this._painel = C;
}
this._posicionar(); this.render(); return true;
},
_posicionar: function () {
var z = this._painel, A = a.document; if (!z || !A) return;
var B = A.querySelector(".rv-area") || A.querySelector(".rv-centro"), C = B && B.getBoundingClientRect ? B.getBoundingClientRect() : null;
if (!C || !(C.width > 200)) { z.style.top = "190px"; return; }
var D = Math.min(980, C.width - 16);
z.style.left = Math.max(C.right - D - 8, 0) + "px"; z.style.right = "auto"; z.style.top = (C.top + 6) + "px"; z.style.width = D + "px"; z.style.maxHeight = Math.max(C.height - 14, 240) + "px";
},
render: function () {
var z = this, A = this._painel; if (!A) return;
var B = A.scrollTop; A.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(A, { tipo: "inf-eixo", titulo: "Eixos e greides", rolar: true, aoFechar: function () { z.fechar(); } }); } catch (I) {}
var C = this.lista(), D = this.atual(), E = this._el.bind(this);
var F = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;position:sticky;top:36px;z-index:2" });
F.appendChild(E("b", { texto: "Eixos e greides" }));
var G = E("select", { style: "margin-left:8px;max-width:220px", onchange: function () { z._id = G.value; z.render(); } }, C.map(function (I) { var J = E("option", { value: I.eixo.id, texto: I.eixo.nome || ("Eixo " + I.eixo.id) }); if (D && String(I.eixo.id) === String(D.eixo.id)) J.selected = true; return J; }));
F.appendChild(G);
[["perfil", "Perfil e greide"], ["eixo", "Eixo e curvas"], ["notas", "Notas de serviço"], ["prancha", "Prancha"]].forEach(function (I) {
F.appendChild(E("button", { type: "button", "data-aba": I[0], style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:" + (z._aba === I[0] ? "#f2b01e" : "#27425d") + ";color:" + (z._aba === I[0] ? "#111" : "#fff"), texto: I[1], onclick: function () { z._aba = I[0]; z.render(); } }));
});
F.appendChild(E("span", { style: "flex:1" }));
if (D) F.appendChild(E("button", { type: "button", style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:#7f1d1d;color:#fff", texto: "Apagar eixo", onclick: function () { if (a.confirm && !a.confirm("Apagar este eixo e o greide dele?")) return; z.apagar(D.eixo.id); z.render(); } }));
F.appendChild(E("button", { type: "button", "data-fechar": "1", style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:#374151;color:#fff", texto: "Fechar", onclick: function () { z.fechar(); } }));
A.appendChild(F);
var H = E("div", { style: "padding:10px 12px" }); A.appendChild(H);
if (!D) { H.appendChild(E("p", { texto: "Nenhum eixo ainda. Use a ferramenta Eixo (aba Massa e terreno › Eixos e greides): clique os PIs na planta ou no 3D e tecle Enter." })); return; }
try {
if (this._aba === "perfil") this._abaPerfil(H, D); else if (this._aba === "eixo") this._abaEixo(H, D); else if (this._aba === "notas") this._abaNotas(H, D); else this._abaPrancha(H, D);
} catch (I) { H.appendChild(E("p", { style: "color:#b00020", texto: "Falha ao montar a aba: " + (I && I.message ? I.message : I) })); }
A.scrollTop = B;
},
_msgs: function (z, A, B) {
var C = this._el.bind(this);
g(A).forEach(function (D) { z.appendChild(C("div", { style: "color:" + (B || "#b00020") + ";margin:2px 0", texto: "• " + D })); });
},
_campo: function (z, A, B, C, D) {
var E = this._el.bind(this), F = E("input", { type: D || "text", value: A == null ? "" : String(A), style: "width:" + (C || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px" });
F.onchange = function () { B(F.value); };
return E("label", { style: "display:inline-flex;flex-direction:column;margin:0 8px 6px 0;font-size:11px;color:#374151" }, [z, F]);
},
_tabela: function (z, A, B) {
var C = this._el.bind(this);
return C("table", { style: "border-collapse:collapse;margin:6px 0;" + (B || "") }, [C("thead", null, [C("tr", null, z.map(function (D) { return C("th", { style: "border:1px solid #cbd5e1;padding:2px 6px;background:#eef2f7;text-align:center;font-weight:600", texto: D }); }))]),
C("tbody", null, A.map(function (D) { return C("tr", null, D.map(function (E) { return C("td", { style: "border:1px solid #e2e8f0;padding:2px 6px;text-align:right" }, [E == null ? "" : (typeof E === "object" ? E : String(E))]); })); }))]);
},
_baixar: function (z, A, B) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(z, A, B); return false; },
_abaPerfil: function (z, A) {
var B = this, C = this._el.bind(this), D = c(), E = d(), F = A.eixo;
if (!A.A.ok) { this._msgs(z, [A.A.motivo || "Eixo inválido"].concat(A.A.avisos)); return; }
var G = A.greideOp ? m(A.greideOp) : { id: "g-" + F.id, eixoId: F.id, pivs: [], criterio: {} };
var H = C("div", { style: "margin-bottom:6px" });
if (!g(G.pivs).length) {
H.appendChild(C("button", { type: "button", "data-criar-greide": "1", style: "padding:4px 10px;cursor:pointer", texto: "Criar greide sobre o terreno (ponto de partida: reta entre as pontas)", onclick: function () {
var na = A.perfil && A.perfil.ok ? A.perfil.pontos.filter(function (qa) { return qa.y != null; }) : [], oa = na.length ? na[0].y : 0, pa = na.length ? na[na.length - 1].y : 0;
G.pivs = [{ s: A.A.def.estacaInicial, y: Math.round(oa * 100) / 100, l: 0, k: 0 }, { s: Math.round(A.A.sFim * 100) / 100, y: Math.round(pa * 100) / 100, l: 0, k: 0 }];
B.salvarGreide(G); B.render();
} }));
H.appendChild(C("span", { style: "margin-left:8px;color:#6b7280", texto: "É só um começo: arraste os PIVs ou edite a tabela." }));
z.appendChild(H); return;
}
var I = A.G; H.appendChild(C("button", { type: "button", style: "padding:3px 9px;cursor:pointer", texto: "+ PIV", onclick: function () { var na = G.pivs, oa = na[na.length - 2], pa = na[na.length - 1], qa = (oa.s + pa.s) / 2; G.pivs.splice(na.length - 1, 0, { s: Math.round(qa * 100) / 100, y: Math.round(((oa.y + pa.y) / 2) * 100) / 100, l: 0, k: 0 }); B.salvarGreide(G); B.render(); } }));
H.appendChild(C("span", { style: "margin-left:10px;color:#6b7280", texto: "Arraste um PIV no gráfico (a estaca e a cota mudam) ou use a tabela." }));
z.appendChild(H);
var J = 940, K = 300, L = 52, M = 10, N = 10, O = 26, P = A.A.def.estacaInicial, Q = A.A.sFim, R = Infinity, S = -Infinity;
var T = A.perfil && A.perfil.ok ? A.perfil.pontos : [];
T.forEach(function (na) { if (na.y != null) { R = Math.min(R, na.y); S = Math.max(S, na.y); } });
G.pivs.forEach(function (na) { R = Math.min(R, na.y); S = Math.max(S, na.y); });
if (!isFinite(R)) { R = 0; S = 10; } var U = Math.max(1, (S - R) * 0.08); R -= U; S += U;
function V(na) { return L + (na - P) / Math.max(Q - P, 1e-6) * (J - L - M); } function W(na) { return N + (S - na) / (S - R) * (K - N - O); }
function X(na) { return P + (na - L) / (J - L - M) * (Q - P); } function Y(na) { return S - (na - N) / (K - N - O) * (S - R); }
var Z = "http://www.w3.org/2000/svg", _ = a.document.createElementNS(Z, "svg"); _.setAttribute("width", J); _.setAttribute("height", K); _.setAttribute("viewBox", "0 0 " + J + " " + K); _.setAttribute("data-perfil", "1"); _.style.cssText = "background:#fafafa;border:1px solid #cbd5e1;touch-action:none";
function $(na, oa) { var pa = a.document.createElementNS(Z, na), qa; for (qa in oa) pa.setAttribute(qa, oa[qa]); _.appendChild(pa); return pa; }
var aa = (S - R) > 40 ? 5 : ((S - R) > 15 ? 2 : 1);
for (var ba = Math.ceil(R / aa) * aa; ba <= S; ba += aa) { $("line", { x1: L, x2: J - M, y1: W(ba), y2: W(ba), stroke: "#e5e7eb" }); var ca = $("text", { x: L - 4, y: W(ba) + 3, "text-anchor": "end", "font-size": 10, fill: "#4b5563" }); ca.textContent = l(ba, 0); }
for (var da = Math.ceil(P / 100) * 100; da <= Q; da += 100) { $("line", { x1: V(da), x2: V(da), y1: N, y2: K - O, stroke: "#eef0f3" }); var ea = $("text", { x: V(da), y: K - 10, "text-anchor": "middle", "font-size": 10, fill: "#4b5563" }); ea.textContent = D.estacaTxt(da, A.A.estaca); }
var fa = []; T.forEach(function (na) { if (na.y == null) { if (fa.length > 1) $("polyline", { points: fa.join(" "), fill: "none", stroke: "#8b6b3d", "stroke-width": 1.4 }); fa = []; } else fa.push(V(na.s).toFixed(1) + "," + W(na.y).toFixed(1)); });
if (fa.length > 1) $("polyline", { points: fa.join(" "), fill: "none", stroke: "#8b6b3d", "stroke-width": 1.4 });
var ga = $("polyline", { fill: "none", stroke: "#1f6feb", "stroke-width": 2 }), ha = [];
function ia(na) { var oa = E.greide({ pivs: na, criterio: G.criterio }); if (!oa.ok) return oa; var pa = []; for (var qa = P; qa <= Q + 1e-6; qa += Math.max(1, (Q - P) / 600)) pa.push(V(qa).toFixed(1) + "," + W(E.cota(oa, Math.min(qa, Q))).toFixed(1)); ga.setAttribute("points", pa.join(" ")); return oa; }
ia(G.pivs);
var ja = [];
G.pivs.forEach(function (na, oa) {
var pa = $("circle", { cx: V(na.s), cy: W(na.y), r: 6, fill: "#f2b01e", stroke: "#111", "stroke-width": 1.2, "data-piv": oa, style: "cursor:grab" });
pa.addEventListener("pointerdown", function (qa) {
qa.preventDefault(); pa.setPointerCapture(qa.pointerId);
var ra = function (ta) { var ua = _.getBoundingClientRect(), va = (ta.clientX - ua.left) * J / ua.width, wa = (ta.clientY - ua.top) * K / ua.height; var xa = oa === 0 || oa === G.pivs.length - 1 ? na.s : Math.min(Math.max(X(va), G.pivs[oa - 1].s + 1), G.pivs[oa + 1].s - 1), ya = Y(wa); na.s = Math.round(xa * 100) / 100; na.y = Math.round(ya * 100) / 100; pa.setAttribute("cx", V(na.s)); pa.setAttribute("cy", W(na.y)); ia(G.pivs); };
var sa = function () { pa.removeEventListener("pointermove", ra); pa.removeEventListener("pointerup", sa); B.salvarGreide(G); B.render(); };
pa.addEventListener("pointermove", ra); pa.addEventListener("pointerup", sa);
});
});
try { if (a.InfBueiroUI && a.InfBueiroUI.anotarPerfil) a.InfBueiroUI.anotarPerfil($, V, W, A); } catch (na) {}
z.appendChild(_);
z.appendChild(C("div", { style: "color:#6b7280;margin:2px 0 6px", texto: "Marrom: terreno sob o eixo (exato: cada estaca e cada cruzamento com a triangulação). Azul: greide. Pontos amarelos: PIVs." }));
var ka = G.pivs.map(function (na, oa) {
var pa = I && I.curvas.filter(function (ta) { return ta.piv === oa && ta.tem; })[0], qa = I && I.rampas[oa];
function ra(ta, ua, va) { var wa = C("input", { type: "text", value: ua, style: "width:70px;text-align:right" }); wa.setAttribute("data-piv-" + ta, oa); if (va) wa.disabled = true; wa.onchange = function () { var xa = j(wa.value, NaN); if (!isFinite(xa)) { B.render(); return; } var ya = m(G); ya.pivs[oa][ta] = xa; if (ta === "l") ya.pivs[oa].k = 0; if (ta === "k") ya.pivs[oa].l = 0; B.salvarGreide(ya); B.render(); }; return wa; }
var sa = oa === 0 || oa === G.pivs.length - 1;
return [String(oa), ra("s", l(na.s, 2).replace(",", "."), false), ra("y", l(na.y, 3).replace(",", "."), false), sa ? "—" : ra("l", na.l ? na.l : (pa ? l(pa.l, 2).replace(",", ".") : ""), false), sa ? "—" : ra("k", na.k ? na.k : "", false), pa ? l(pa.k, 2) : "—", qa ? l(qa.pct, 3) + " %" : "—", pa ? l(pa.pcv, 2) + " / " + l(pa.ptv, 2) : "—", pa && pa.sExt != null ? pa.extremo + " " + l(pa.sExt, 2) + " (cota " + l(pa.yExt, 3) + ")" : "—",
sa || G.pivs.length <= 2 ? "" : C("button", { type: "button", texto: "×", title: "Remover o PIV", onclick: function () { var ta = m(G); ta.pivs.splice(oa, 1); B.salvarGreide(ta); B.render(); } })];
});
z.appendChild(this._tabela(["PIV", "Estaca (m)", "Cota (m)", "L (m)", "K (m/%)", "K efetivo", "Rampa seguinte", "PCV / PTV (m)", "Máx/Mín", ""], ka));
var la = G.criterio || {}, ma = C("div", { style: "margin:4px 0" }, [C("b", { texto: "Critério de projeto do greide (entrada; sem valor padrão): " })]);
[["rampaMax", "Rampa máx. (%)"], ["rampaMin", "Rampa mín. (%)"], ["kMinConvexa", "K mín. convexa"], ["kMinConcava", "K mín. côncava"], ["fonte", "Fonte"]].forEach(function (na) {
ma.appendChild(B._campo(na[1], la[na[0]] == null ? "" : la[na[0]], function (oa) { var pa = m(G); pa.criterio = pa.criterio || {}; pa.criterio[na[0]] = na[0] === "fonte" ? oa : (oa === "" ? null : j(oa, null)); B.salvarGreide(pa); B.render(); }, na[0] === "fonte" ? 190 : 80));
});
z.appendChild(ma);
if (I) { this._msgs(z, I.avisos); this._msgs(z, I.pendencias, "#92400e"); if (!I.ok) this._msgs(z, [I.motivo]); }
},
_abaEixo: function (z, A) {
var B = this, C = this._el.bind(this), D = c(), E = A.eixo;
function F(O) { var P = m(E); O(P); B.salvarEixo(P); B.render(); }
z.appendChild(C("div", { style: "margin-bottom:4px" }, [
this._campo("Nome", E.nome || "", function (O) { F(function (P) { P.nome = O; }); }, 160),
this._campo("Estaca inicial (m)", E.estacaInicial, function (O) { F(function (P) { P.estacaInicial = j(O, 0); }); }, 90),
this._campo("Estaca (m)", E.estaca, function (O) { F(function (P) { P.estaca = j(O, 20); }); }, 60),
this._campo("Ângulo p/ norte verdadeiro (°)", E.anguloNorte, function (O) { F(function (P) { P.anguloNorte = j(O, 0); }); }, 90)]));
var G = E.pis.map(function (O, P) {
var Q = P === 0 || P === E.pis.length - 1;
function R(T, U, V, W) { var X = C("input", { type: "text", value: U, style: "width:" + (W || 70) + "px;text-align:right", "data-pi-campo": T + P }); if (V) X.disabled = true; X.onchange = function () { var Y = j(X.value, NaN); if (!isFinite(Y)) { B.render(); return; } F(function (Z) { Z.pis[P][T] = Y; }); }; return X; }
var S = A.A.pis && A.A.pis[P];
return ["PI" + P, S ? S.estaca : "—", R("x", O.x, false, 90), R("z", O.z, false, 90), Q ? "—" : R("r", O.r, false), Q ? "—" : R("ls", O.ls, false),
Q || E.pis.length <= 2 ? "" : C("button", { type: "button", texto: "×", title: "Remover o PI", onclick: function () { F(function (T) { T.pis.splice(P, 1); }); } })];
});
z.appendChild(this._tabela(["PI", "Estaca", "x (m)", "z (m)", "Raio R (m)", "Ls (m, 0 = circular)", ""], G));
var H = E.secao || {}, I = C("div", { style: "margin:4px 0" }, [C("b", { texto: "Seção da pista: " })]);
[["larguraE", "Largura esquerda (m)"], ["larguraD", "Largura direita (m)"], ["caimento", "Caimento normal (%)"], ["superelevMax", "Superelev. máx. (%)"]].forEach(function (O) {
I.appendChild(B._campo(O[1], H[O[0]] == null ? "" : H[O[0]], function (P) { F(function (Q) { Q.secao = Q.secao || {}; Q.secao[O[0]] = P === "" ? null : j(P, null); }); }, 90));
});
z.appendChild(I);
var J = D.tabelaCurvas(A.A), K = g(H.super);
if (J.length) {
var L = J.map(function (O) {
var P = K.filter(function (R) { return R.pi === O.pi; })[0] || {};
function Q(R, S) { var T = C("input", { type: "text", value: S == null || S === 0 ? "" : S, style: "width:60px;text-align:right" }); T.setAttribute("data-sup-" + R, O.pi); T.onchange = function () { F(function (U) { U.secao = U.secao || {}; var V = g(U.secao.super).filter(function (X) { return X.pi !== O.pi; }), W = m(P) || {}; W.pi = O.pi; W[R] = j(T.value, 0); if (W.fracao == null) W.fracao = 0.5; V.push(W); U.secao.super = V; }); }; return T; }
return ["C" + O.n, "PI" + O.pi, O.sentido, O.estacaTS, O.estacaSC || "—", O.estacaCS || "—", O.estacaST, Q("e", P.e), O.ls > 0 ? "= Ls" : Q("lt", P.lt), O.ls > 0 ? "—" : Q("fracao", P.fracao == null ? 0.5 : P.fracao), Q("sl", P.sl)];
});
z.appendChild(C("div", { style: "margin-top:6px" }, [C("b", { texto: "Superelevação por curva (entrada do projetista): e em %; Lt só na curva circular simples; fração = parte de Lt antes do PC (0 a 1); superlargura em m" })]));
z.appendChild(this._tabela(["Curva", "PI", "Sent.", "TS/PC", "SC", "CS", "ST/PT", "e (%)", "Lt (m)", "Fração", "Superlarg. (m)"], L));
}
var M = E.criterio || {}, N = C("div", { style: "margin:4px 0" }, [C("b", { texto: "Critério de projeto geométrico (entrada; sem valor padrão): " })]);
[["raioMin", "Raio mín. (m)"], ["lsMin", "Ls mín. (m)"], ["tangenteMin", "Tangente mín. (m)"], ["fonte", "Fonte"]].forEach(function (O) {
N.appendChild(B._campo(O[1], M[O[0]] == null ? "" : M[O[0]], function (P) { F(function (Q) { Q.criterio = Q.criterio || {}; Q.criterio[O[0]] = O[0] === "fonte" ? P : (P === "" ? null : j(P, null)); }); }, O[0] === "fonte" ? 220 : 90));
});
z.appendChild(N);
if (A.A.ok && J.length) {
z.appendChild(C("div", { style: "margin-top:6px" }, [C("b", { texto: "Elementos das curvas" })]));
z.appendChild(this._tabela(["Curva", "Estaca PI", "AC", "R", "Ls", "θs (°)", "Xs", "Ys", "p", "q", "Tt", "Dc", "E", "TS/PC", "SC", "CS", "ST/PT"],
J.map(function (O) { return ["C" + O.n, O.estacaPITxt, O.acTxt + " " + O.sentido, l(O.r, 2), O.ls ? l(O.ls, 2) : "—", l(O.thetaGraus, 4), l(O.xs, 3), l(O.ys, 3), l(O.p, 3), l(O.q, 3), l(O.tt, 3), l(O.dc, 3), l(O.e, 3), O.estacaTS, O.estacaSC || "—", O.estacaCS || "—", O.estacaST]; }), "font-size:11px"));
z.appendChild(C("div", null, [C("button", { type: "button", "data-csv-curvas": "1", style: "padding:3px 9px;cursor:pointer;margin-right:6px", texto: "CSV (;)", onclick: function () { B._baixar("curvas-" + E.id + ".csv", "﻿" + D.csvCurvas(A.A, { sep: ";" }), "text/csv;charset=utf-8"); } }),
C("button", { type: "button", style: "padding:3px 9px;cursor:pointer", texto: "CSV (,)", onclick: function () { B._baixar("curvas-" + E.id + "-virgula.csv", "﻿" + D.csvCurvas(A.A, { sep: "," }), "text/csv;charset=utf-8"); } })]));
}
this._msgs(z, A.A.avisos); if (!A.A.ok) this._msgs(z, [A.A.motivo]); this._msgs(z, A.A.pendencias, "#92400e"); if (A.via) { this._msgs(z, A.via.avisos); this._msgs(z, A.via.pendencias, "#92400e"); }
},
notas: function (z) {
if (!z || !z.via || !z.via.ok || !z.S) return null;
var A = z.eixo; return e().notasServico(z.via, z.S, { passo: A.passoNotas, fh: A.fh });
},
_abaNotas: function (z, A) {
var B = this, C = this._el.bind(this), D = A.eixo;
function E(H) { var I = m(D); H(I); B.salvarEixo(I); B.render(); }
z.appendChild(C("div", null, [this._campo("Fh (corte por m³ de aterro)", D.fh == null ? "" : D.fh, function (H) { E(function (I) { I.fh = H === "" ? null : j(H, null); }); }, 90),
this._campo("Passo das estacas (m)", D.passoNotas == null ? "" : D.passoNotas, function (H) { E(function (I) { I.passoNotas = H === "" ? null : j(H, null); }); }, 90)]));
if (!A.via) { this._msgs(z, ["Crie o greide (aba Perfil e greide) para ter notas de serviço."]); return; }
if (!A.S) { this._msgs(z, ["Sem terreno (topossólido): as notas precisam da superfície."]); return; }
var F = this.notas(A); if (!F || !F.ok) { this._msgs(z, [F ? F.motivo : "Sem notas."]); return; }
var G = c();
z.appendChild(C("div", { "data-notas-resumo": "1", style: "margin:4px 0;font-weight:600", texto: "Corte " + l(F.volCorte, 2) + " m³ · Aterro " + l(F.volAterro, 2) + " m³" + (F.resumo && F.resumo.dmt_m != null ? " · DMT " + l(F.resumo.dmt_m, 1) + " m · momento " + l(F.linear.momentoKm, 3) + " m³·km" : "") + (F.linear && F.linear.ok ? (F.linear.fecha ? " · a obra fecha" : " · saldo " + l(F.linear.saldo, 2) + " m³") : "") }));
z.appendChild(C("div", null, [C("button", { type: "button", "data-csv-notas": "1", style: "padding:3px 9px;cursor:pointer;margin-right:6px", texto: "CSV (;)", onclick: function () { B._baixar("notas-servico-" + D.id + ".csv", "﻿" + e().csvNotas(F, { sep: ";" }), "text/csv;charset=utf-8"); } }),
C("button", { type: "button", style: "padding:3px 9px;cursor:pointer", texto: "CSV (,)", onclick: function () { B._baixar("notas-servico-" + D.id + "-virgula.csv", "﻿" + e().csvNotas(F, { sep: "," }), "text/csv;charset=utf-8"); } })]));
z.appendChild(this._tabela(["Estaca", "Ponto", "Terreno", "Greide", "C. vermelha", "Rampa %", "Superel. %", "Cota borda E", "Cota borda D", "Área corte", "Área aterro", "Vol. corte", "Vol. aterro"],
F.linhas.slice(0, 300).map(function (H) { return [H.estaca, H.rotulo || "", l(H.cotaTerreno, 3), l(H.cotaGreide, 3), H.cotaVermelha == null ? "—" : (H.cotaVermelha >= 0 ? "+" : "-") + l(Math.abs(H.cotaVermelha), 3), l(H.rampaPct, 3), l(H.superelevacaoPct, 2), l(H.cotaBordaE, 3), l(H.cotaBordaD, 3), l(H.areaCorte, 3), l(H.areaAterro, 3), l(H.volCorte, 2), l(H.volAterro, 2)]; }), "font-size:11px"));
if (F.linhas.length > 300) z.appendChild(C("div", { texto: "(mostrando 300 de " + F.linhas.length + " linhas; o CSV leva todas)" }));
this._msgs(z, F.avisos); this._msgs(z, F.pendencias, "#92400e");
z.appendChild(C("div", { style: "color:#6b7280;margin-top:4px", texto: F.texto }));
},
pranchas: function (z, A) {
var B = a.InfEixoPranchas; if (!B) return { ok: false, avisos: ["O motor de pranchas do eixo não carregou."] };
if (!z.A.ok || !z.G || !z.G.ok) return { ok: false, avisos: ["Eixo e greide válidos são necessários."] };
return B.gerar({ nome: z.eixo.nome, A: z.A, G: z.G, via: z.via, S: z.S, perfil: z.perfil }, Object.assign({ obra: "", codigo: "EIXO-" + String(z.eixo.id).slice(-4).toUpperCase(), revisao: "R00" }, A || {}));
},
_abaPrancha: function (z, A) {
var B = this, C = this._el.bind(this), D = this._opcPr || (this._opcPr = { escalaH: 0, escalaV: 100, sobreposicao: 30 });
z.appendChild(C("div", null, [this._campo("Escala horizontal 1: (0 = automática)", D.escalaH, function (F) { D.escalaH = j(F, 0); }, 120), this._campo("Escala vertical 1:", D.escalaV, function (F) { D.escalaV = j(F, 100); }, 80), this._campo("Sobreposição (m)", D.sobreposicao, function (F) { D.sobreposicao = j(F, 30); }, 80),
this._campo("Obra", D.obra || "", function (F) { D.obra = F; }, 200), this._campo("Código", D.codigo || "", function (F) { D.codigo = F; }, 100)]));
var E = C("div", { style: "margin:6px 0", "data-prancha-info": "1" });
z.appendChild(C("button", { type: "button", "data-gerar-prancha": "1", style: "padding:5px 12px;cursor:pointer;font-weight:600", texto: "Gerar prancha planta-perfil (PDF, A1)", onclick: function () {
var F = B.pranchas(A, D); E.textContent = ""; if (!F.ok) { E.textContent = "Não gerou: " + (F.avisos[0] || ""); return; }
var G = a.SvgPdf; if (!G) { E.textContent = "O gerador de PDF (js/svgpdf.js) não carregou."; return; }
B._baixar("pranchas-eixo-" + A.eixo.id + ".pdf", G.pdf(F.folhas.map(function (H) { return H.svg; }), { titulo: "Planta e perfil do eixo" }), "application/pdf");
E.textContent = F.folhas.length + " folha(s) geradas (" + F.folhas.map(function (H) { return H.escala; }).join(" | ") + "). " + (F.avisos.length ? "Avisos: " + F.avisos.join(" / ") : "");
} }));
z.appendChild(E);
z.appendChild(C("div", { style: "color:#6b7280", texto: "Folhas em série ao longo do eixo, com sobreposição e linha de emenda; planta em cima (curvas de nível, estacas, curvas) e perfil embaixo (terreno, greide, cota vermelha); última folha com os quadros de curvas, greide e superelevação." }));
}
};
a.InfEixoUI = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
