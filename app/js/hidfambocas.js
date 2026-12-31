/*RA:705f5bee8e6b6b2529fdb6efe2cb515b:f24b6fffc11d942e9a79cc6f08ac6d74*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(B) { return Array.isArray(B) ? B : []; }
function e(B, C) { var D = Number(B); return isFinite(D) ? D : C; }
function f(B) { return Math.round(B * 10000) / 10000; }
var g = { "hid-caixa-sifonada": 1, "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-gordura": 1, "hid-caixa-inspecao": 1, "hid-caixa-areia": 1,
"hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
var h = 0.02;
function i(B) { return ((B > 0 ? B : 100) / 2 + 5) / 1000; }
function j(B) { return ((B > 0 ? B : 100) + 16) / 2000; }
function k(B, C) {
var D = b("HidFamilias", "./hidfamilias.js"), E = D && D.porId ? D.porId(B) : null;
return !!(E && !/-ficha$/.test(String(C)) && d(E.tipos).some(function (F) { return F.id === C && F.legado; }));
}
function l(B, C) { return Math.abs(C - B) < 0.0005 ? "só " + m(B) + " m" : "vai de " + m(B) + " a " + m(C) + " m"; }
function m(B) { return (Math.round(B * 1000) / 1000).toFixed(3).replace(".", ","); }
function n(B) { return String(B).replace(/_/g, " "); }
function o(B, C) { return d(B && B.conectores).filter(function (D) { return D.id === C; })[0] || null; }
function p(B, C) {
var D = {}, E = (C && C.valores) || {};
if (!g[B] || !C) return D;
if (B === "hid-caixa-sifonada") {
var F = o(C, "entrada"), G = o(C, "saida");
if (!F || !G) return D;
var H = e(F.dn, 0), I = e(G.dn, 0), J = e(E.Entrada_prof, 0), K = e(E.Altura, 0), L = e(E.Prolongador, 0), M = j(H), N = j(I);
var O = G.y - I / 2000 + H / 2000;
var P = J + (F.y - O);
var Q = f(i(H)) , R = Math.max(Q, f(Math.min(P, K - M)));
D.Entrada_prof = { min: Q, max: R, texto: function (Z) {
return n("Entrada_prof") + " " + l(Q, R) + " nesta caixa (o tubo da entrada fica 5 mm abaixo do topo, como na ficha, e a bolsa tem de caber no corpo, e acima da saída para guardar o fecho hídrico). Para descer a caixa inteira use o Prolongador."; } };
var S = f(N), T = Math.max(S, f(Math.min(K - N, K - J + (I - H) / 2000)));
D.Saida_altura = { min: S, max: T, aceita0: true, texto: function (Z) {
return n("Saida_altura") + " " + l(S, T) + " nesta caixa (ou 0 = no fundo): a bolsa da saída tem de caber no corpo e a entrada ficar acima dela para guardar o fecho hídrico. Para descer a caixa inteira use o Prolongador."; } };
return D;
}
if ((B === "hid-caixa-gordura" || B === "hid-caixa-inspecao") && E.Estilo_tigre) {
var U = e(E.Corpo_altura, 0), V = Math.max(e(E.DN_entrada, 0), e(E.DN_saida, 0), 100), W = V / 2000;
var X = f(W), Y = f(U - W);
if (Y >= X) D.Bocas_abaixo_topo = { min: X, max: Y, aceita0: true, texto: function (Z) {
return n("Bocas_abaixo_topo") + " vai de " + m(X) + " a " + m(Y) + " m (ou 0 = a regra antiga): a boca tem de ficar dentro do corpo de " + m(U) + " m. Para descer a caixa inteira use o Prolongador."; } };
}
return D;
}
function q(B, C) { C = String(C).replace(/^edit:/, ""); return d(B && B.familias).filter(function (D) { return String(D.id) === C; })[0] || null; }
function r(B, C) { try { return B(C.famId, C.tipoId, C.inst || {}); } catch (D) { return null; } }
function s(B, C, D, E, F) {
var G = Number(F); if (F === "" || F == null || !isFinite(G)) return { ok: true };
for (var H = 0; H < d(D).length; H++) {
var I = q(B, D[H]); if (!I || !g[I.famId]) continue;
var J = A.limites(I.famId, r(C, I))[E]; if (!J) continue;
if (G === 0 && J.aceita0) continue;
if (G < J.min - 1e-9 || G > J.max + 1e-9) return { ok: false, erro: J.texto(G) };
}
return { ok: true };
}
function t(B, C, D) {
var E = c(), F = {}; if (!E) return F;
var G = E.rede(B, C);
d(G.ligacoes).forEach(function (H) { if (String(H.famInst) === String(D) && H.alvo) { var I = String(H.alvo).split(":").pop(); (F[I] = F[I] || []).push(H.trecho); } });
return F;
}
function u(B) { return /^entrada/.test(B); }
function v(B) { var C = B.filter(function (D, E, F) { return F.indexOf(D) === E; }); return C.length ? C.slice(0, 6).join(", ") + (C.length > 6 ? " e mais " + (C.length - 6) : "") : ""; }
function w(B, C, D, E) {
if (!D || !g[D.famId]) return null;
var F = { id: D.id, famId: D.famId, tipoId: D.tipoId, inst: JSON.parse(JSON.stringify(D.inst || {})) }, G = F.inst.$tipo = F.inst.$tipo || {};
Object.keys(E || {}).forEach(function (K) { if (E[K] !== "" && E[K] != null) G[String(K).replace(/^fam:/, "")] = E[K]; });
var H = r(C, F) || r(C, D);
var I = A.limites(D.famId, H), J = null;
Object.keys(E || {}).forEach(function (K) {
var L = String(K).replace(/^fam:/, ""), M = I[L], N = Number(E[K]); if (J || !M || !isFinite(N) || E[K] === "" || E[K] == null) return;
if (N === 0 && M.aceita0) return;
if (N < M.min - 1e-9 || N > M.max + 1e-9) J = M.texto(N);
});
return J;
}
function x(B) { return d(B && B.conectores).filter(function (C) { return C.cabe === 0; }); }
function y(B, C, D) {
var E = q(B, D); if (!E || !g[E.famId]) return null;
var F = r(C, E); if (!F) return null;
var G = x(F); if (!G.length) return null;
var H = F.valores || {}, I = /-ficha$/.test(String(E.tipoId));
var J = function (X) { return Math.abs(X.y) < 0.0005 ? "anel no piso" : "anel a " + m(Math.abs(X.y)) + " m " + (X.y > 0 ? "acima" : "abaixo") + " do piso"; };
var K = G.slice(0, 4).map(function (X) { return String(X.nome || X.id) + " (" + J(X) + ")"; }).join("; ");
var L = "Boca fora do corpo: " + K + ". A bolsa dela não cabe inteira entre o piso e o fundo do corpo, então o anel do conector (onde o tubo liga) e a bolsa desenhada (" + (I ? "na altura da ficha" : "onde ela sempre ficou") + ") ficam em cotas diferentes. ";
var M = E.famId === "hid-caixa-sifonada" ? p(E.famId, F).Entrada_prof : null, N = e(H.Entrada_prof, 0), O = e(H.Prolongador, 0);
var P = !!M && !k(E.famId, E.tipoId) && (N > M.max + 1e-6 || N < M.min - 1e-6);
if (!P) {
var Q = G.every(function (X) { return Math.abs(X.y) < 0.0005; });
return { id: E.id, param: null, atual: null, min: null, max: null, desvio: 0, fora: G.map(function (X) { return { id: X.id, y: X.y, dn: X.dn }; }), semBotao: true, nota: true, opcoes: [],
texto: "Posição das bocas: a conferir — " + "a ficha não cota a altura" + "; " + (Q ? "o anel está no piso" : G.slice(0, 4).map(function (X) { return String(X.nome || X.id) + ": " + J(X); }).join("; ")) };
}
var R = t(B, C, E.id), S = [], T = [];
Object.keys(R).forEach(function (X) { (u(X) ? S : T).push.apply(u(X) ? S : T, R[X]); });
var U = f(N - M.max), V = [];
if (N > M.max) {
V.push({ id: "descer", rotulo: "Descer a caixa até a entrada", ops: [{ op: "instancia", id: E.id, inst: { Entrada_prof: M.max, Prolongador: f(O + U) } }], soltos: T,
texto: "a boca de entrada fica na mesma cota; o corpo e a saída descem " + m(U) + " m (Prolongador " + m(O) + " → " + m(O + U) + " m)" + (T.length ? " e os tubos da saída (" + v(T) + ") ficam soltos" : " (nenhum tubo ligado na saída)") });
}
var W = N > M.max ? M.max : M.min;
V.push({ id: "voltar", rotulo: "Voltar a entrada para o corpo", ops: [{ op: "instancia", id: E.id, inst: { Entrada_prof: W } }], soltos: S,
texto: "a entrada " + (W < N ? "sobe " : "desce ") + m(Math.abs(N - W)) + " m (Entrada prof " + m(N) + " → " + m(W) + " m)" + (S.length ? " e os tubos das entradas (" + v(S) + ") ficam soltos" : " (nenhum tubo ligado nas entradas)") });
return { id: E.id, param: "Entrada_prof", atual: N, min: M.min, max: M.max, desvio: U, fora: G.map(function (X) { return { id: X.id, y: X.y, dn: X.dn }; }), semBotao: false,
texto: L + n("Entrada_prof") + " = " + m(N) + " m, mas nesta caixa vai de " + m(M.min) + " a " + m(M.max) + " m. Nada foi alterado: escolha abaixo.",
opcoes: V };
}
function z(B) {
if (d(B).length !== 1 || !a.BIM || !a.BIM.editarEstado) return null;
var C = String(B[0]).replace(/^edit:/, ""), D = null; try { D = a.BIM.editarEstado(); } catch (H) { return null; }
var E = D && D.estado, F = null; if (!E) return null;
try { F = y(E, a.BIM.familiaAvaliar, C); } catch (H) { return null; }
if (!F) return null;
if (F.nota) return { nome: "Bocas da caixa", params: [{ id: "hfb:nota", rotulo: "Posição das bocas", leitura: true, valor: F.texto.replace(/^Posição das bocas: /, "") }] };
var G = [{ id: "hfb:aviso", rotulo: "Aviso", leitura: true, valor: F.texto }];
F.opcoes.forEach(function (H) {
G.push({ id: "hfb:txt-" + H.id, rotulo: H.rotulo, leitura: true, valor: "Ao escolher: " + H.texto + "." });
G.push({ id: "hfb:" + H.id, rotulo: "Corrigir", tipo: "botao", rotuloBotao: H.rotulo, fn: function () {
var I;
try {
var J = a.BimPropsUI && a.BimPropsUI.despachar && a.BimPropsUI.despachar(H.ops, H.rotulo);
I = J ? H.rotulo + ": feito (" + H.texto + "). Ctrl+Z desfaz." : "O editor recusou a correção.";
} catch (K) { I = "Não consegui corrigir (" + K.message + ")."; }
try { if (a.BimShell && a.BimShell.status) a.BimShell.status(I); else if (a.alert) a.alert(I); } catch (K) {}
} });
});
return { nome: "Bocas da caixa", params: G };
}
var A = { FAMILIAS: g, limites: p, validarEdicao: s, validarValoresTipo: w, bocasFora: x, rBolsa: j, eixoTopo: i, diagnostico: y, ligadosPorBoca: t, secaoPaleta: z };
a.HidFamBocas = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
