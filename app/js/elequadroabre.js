/*RA:3c6308cc1ef20bb1df45649bb1d9e4f5:4892bb407d66a6c3208da8c6e0320a32*/
(function (a) {
"use strict";
var b = "ele-quadro", c = "ra-quadro-distribuicao";
var d = null;
function e(M) { return String(M == null ? "" : M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(M) { try { if (a.BimShell) a.BimShell.status(M); } catch (N) {} }
function g(M) { return M === true || M === 1 || M === "1" || M === "sim" || M === "true"; }
function h(M) { var N = /^edit:(.+)$/.exec(String(M == null ? "" : M)); return N ? N[1] : null; }
function i(M, N) {
M = M || {};
if (M.Frente !== undefined && !g(M.Frente)) return "dentro";
return (N == null ? g(M.Porta_aberta) : N) ? "aberto" : "fechado";
}
function j(M, N) {
M = M || {}; var O = M.Frente !== undefined && !g(M.Frente);
if (N === "dentro") return O && g(M.Porta_aberta) ? null : { Frente: false, Porta_aberta: true };
if (N === "aberto") return O ? { Frente: true, Porta_aberta: true } : null;
return O || g(M.Porta_aberta) ? { Frente: true, Porta_aberta: false } : null;
}
function k(M, N, O) { return M + " " + (M === 1 ? N : O); }
function l(M) {
var N = null; try { N = typeof M === "string" ? JSON.parse(M) : M; } catch (T) { N = null; }
var O = N && N.circuitos && N.circuitos.length || 0, P = [], Q = N && N.drs && N.drs.length || 0, R = N && N.dps && +N.dps.quantidade || 0;
if (!O) return { tem: false, texto: "Sem circuitos calculados: os disjuntores saem sem corrente e sem DR." };
if (N.geral && +N.geral.In > 0) P.push("geral de " + N.geral.In + " A");
if (R) P.push(R + " DPS"); if (Q) P.push(Q + " DR"); P.push(k(O, "circuito", "circuitos"));
var S = P.length > 1 ? P.slice(0, -1).join(", ") + " e " + P[P.length - 1] : P[0];
return { tem: true, texto: S.charAt(0).toUpperCase() + S.slice(1) };
}
function m(M) { var N = null; (M || []).forEach(function (O) { N = N || /não comporta o projeto: faltam (\d+)/.exec(O); }); return N ? "Faltam " + N[1] + (N[1] === "1" ? " módulo" : " módulos") + ": nem todos os disjuntores aparecem. Escolha um quadro maior." : ""; }
function n(M, N, O) {
if (M === c) return [["trocar", "ciclo", "Trocar pelo quadro que abre", "Põe no mesmo lugar o quadro montado, com a tampa que abre, os disjuntores, o DR e os barramentos. Ctrl+Z desfaz", true], ["perto", "olho", "Ver de perto", "Leva a câmera para a frente do quadro"]];
var P = N === "fechado" ? [["abrir", "porta", "Abrir a tampa", "Abre a porta: disjuntores, DR e o diagrama dos circuitos colado por dentro (duplo clique)", true]] :
N === "aberto" ? [["fechar", "porta", "Fechar a tampa", "Fecha a porta (duplo clique)", true]] : [["fechar", "porta", "Recolocar a frente", "Põe o espelho e a porta de volta (duplo clique)", true]];
if (N !== "dentro") P.push(["dentro", "raio", "Ver por dentro", "Tira o espelho: trilho, disjuntores inteiros, barramento de fase, barras de neutro e de terra"]);
if (O && N !== "dentro") P.push(["diagrama", "lista", "Ler o diagrama", "Abre a tampa e leva a câmera para a folha dos circuitos, colada por dentro da porta"]);
P.push(["perto", "olho", "Ver de perto", "Leva a câmera para a frente do quadro"]);
if (!O) P.push(["calcular", "calculadora", "Calcular circuitos", "Divide os circuitos e monta o quadro com o disjuntor, o DR e o DPS de cada um"]);
return P;
}
function o(M, N, O) {
var P = 14, Q = 8; function R(T, U) { return Math.round(Math.max(Q, Math.min(U, T))); }
var S = R((M.x0 + M.x1) / 2 - N.w / 2, O.w - N.w - Q);
if (M.y1 + P + N.h <= O.h - Q) return { x: S, y: R(M.y1 + P, O.h - N.h - Q) };
if (M.y0 - P - N.h >= Q) return { x: S, y: Math.round(M.y0 - P - N.h) };
if (M.x1 + P + N.w <= O.w - Q) return { x: Math.round(M.x1 + P), y: R((M.y0 + M.y1) / 2 - N.h / 2, O.h - N.h - Q) };
return { x: S, y: Math.round(Math.max(Q, O.h - N.h - Q)) };
}
function p(M, N, O, P) {
if (!O || M.x + N.w <= O.x0 || M.x >= O.x1 || M.y + N.h <= O.y0 || M.y >= O.y1) return M;
if (O.x1 + 10 + N.w <= P.w - 8) return { x: Math.round(O.x1 + 10), y: M.y };
if (O.x0 - 10 - N.w >= 8) return { x: Math.round(O.x0 - 10 - N.w), y: M.y };
return { x: M.x, y: Math.max(8, Math.round(O.y0 - 10 - N.h)) };
}
function q(M, N) {
var O = (M.angulo || 0) * Math.PI / 180, P = Math.sin(O), Q = Math.cos(O), R = M.eixoDir && Math.abs(M.eixoDir[0]) > 0.5 ? [0, P, -Q] : [-P, 0, -Q], S = +N || 0;
return [R[0] * Math.cos(S) + R[2] * Math.sin(S), R[1], -R[0] * Math.sin(S) + R[2] * Math.cos(S)];
}
function r(M, N, O, P) {
var Q = Math.sqrt(N[0] * N[0] + N[2] * N[2]) || 1, R = [N[2] / Q, 0, -N[0] / Q], S = [N[1] * R[2], N[2] * R[0] - N[0] * R[2], -N[1] * R[0]];
function T(aa) { var ba = Infinity, ca = -Infinity; M.forEach(function (da) { var ea = da[0] * aa[0] + da[1] * aa[1] + da[2] * aa[2]; ba = Math.min(ba, ea); ca = Math.max(ca, ea); }); return [(ba + ca) / 2, ca - ba, ca]; }
var U = T(R), V = T(S), W = T(N), X = Math.tan((O || 50) * Math.PI / 360), Y = Math.max(V[1] / 0.7, U[1] / 0.92 / Math.max(0.4, P || 1.5)), Z = Y / 2 / X, _ = V[0] - Y * 0.11;
function $(aa) { return [0, 1, 2].map(function (ba) { return R[ba] * U[0] + S[ba] * _ + N[ba] * aa; }); }
return { alvo: $(W[0]), pos: $(W[2] + Z) };
}
function s(M, N, O, P) {
var Q = [0, 1, 2].map(function (Y) { return (M.min[Y] + M.max[Y]) / 2; }), R = M.max[0] - M.min[0], S = M.max[1] - M.min[1], T = M.max[2] - M.min[2];
var U = Math.tan((O || 50) * Math.PI / 360), V = Math.sqrt(R * R + T * T), W = Math.max(S, V / Math.max(0.4, P || 1.5)) * 0.5 / U * 1.7 + 0.12, X = (+N || 0) + 0.22;
return { alvo: Q, pos: [Q[0] + Math.sin(X) * W, Q[1] + W * 0.12, Q[2] + Math.cos(X) * W] };
}
function t() { try { var M = a.BimAbrirUI && a.BimAbrirUI.atual(); return M && M.S && M.S.alive !== false ? M.S : null; } catch (N) { return null; } }
function u(M) {
var N = h(M), O, P, Q; if (!N || !a.BIM || !a.BIM.editarEstado) return null;
try { O = a.BIM.editarEstado(); } catch (R) { return null; } P = O && O.estado && O.estado.familias || [];
for (Q = 0; Q < P.length; Q++) if (String(P[Q].id) === N) return P[Q].famId === b || P[Q].famId === c ? P[Q] : null;
return null;
}
function v(M, N) { return M && M._partes ? M._partes.lista().filter(function (O) { return String(O.id) === String(N); }) : []; }
function w(M) { var N = v(t(), M); return N.length ? N.some(function (O) { return O.alvo > 0; }) : null; }
function x(M) { return i(M.inst, w(M.id)); }
function y(M, N, O, P) {
var Q = { op: "instancia", id: M.id, inst: N }, R, S; for (R in O || {}) Q[R] = O[R];
try { S = a.BIM.editarLote({ op: "lote", id: "eqa-" + Date.now().toString(36), origem: "quadro-eletrico", pedido: P, ops: [Q] }); } catch (T) { S = false; }
f(S ? P + " (Ctrl+Z desfaz)." : "Não deu para mudar o quadro: abra o modelo para edição."); return !!S;
}
function z(M, N) {
var O = j(M.inst, N), P = t(), Q;
if (O) return y(M, O, null, N === "dentro" ? "Quadro sem o espelho" : N === "aberto" ? "Tampa do quadro aberta" : "Quadro fechado");
Q = v(P, M.id); if (!Q.length) { f("A porta deste quadro ainda não carregou no 3D. Tente de novo."); return false; }
if (P._explodirUI && P._explodirUI.ligada && P._explodirUI.ligada()) { f("Com a vista explodida aberta as portas ficam fechadas. Toque em Montar e abra o quadro."); return false; }
P._partes.abrir(Q[0], N === "aberto"); f(N === "aberto" ? "Tampa do quadro aberta." : "Tampa do quadro fechada."); return true;
}
function A(M) {
var N = a.EleCircuitos, O = a.EleFamilias, P = null, Q, R = M.inst && M.inst.Projeto_eletrico, S = 0, T, U, V; if (!N || !N.instQuadroEle || !O) return false;
try { P = a.BIM.familiaAvaliar(M.famId, M.tipoId, M.inst); } catch (W) {} Q = P && P.valores || {};
try { S = R ? O.montarQuadro(R, {}).usados : 0; } catch (W) {}
T = N.instQuadroEle({ espacos: Math.round(+Q.Disjuntores) || 12, material: Q.Material_quadro === "aco" ? "aco" : "pvc", instalacao: Q.Instalacao === "sobrepor" ? "sobrepor" : "embutir", corrente: Q.Corrente || "" }, S, function (W, X, Y) { return a.BIM.familiaAvaliar(W, X, Y); });
U = { $tipo: T.$tipo }; for (V in M.inst || {}) if (V !== "$tipo") U[V] = M.inst[V]; if (U.Altura_montagem === undefined && +Q.Altura_montagem > 0) U.Altura_montagem = +Q.Altura_montagem;
return y(M, U, { famId: b, tipoId: T.tipoId }, "Quadro trocado pelo que abre");
}
function B(M) {
var N = t(), O = null, P; try { O = a.BIM.caixaUids(["edit:" + M.id]); } catch (S) {} if (!N || !O || !N._voarCam || !N.camera) return false;
var Q = N.renderer.domElement, R = s(O, M.rotY, N.camera.fov, Q.clientWidth / Math.max(1, Q.clientHeight)); P = N.camera.position.clone();
N._voarCam(P.clone().set(R.pos[0], R.pos[1], R.pos[2]), P.clone().set(R.alvo[0], R.alvo[1], R.alvo[2]), 0.6); return true;
}
function C(M) {
var N = t(), O = null, P; if (x(M) !== "aberto" && !z(M, "aberto")) return false;
try { O = a.BIM.familiaAvaliar(M.famId, M.tipoId, M.inst); } catch (S) {} P = (O && O.partesMoveis || []).filter(function (S) { return /^porta/.test(S.id); })[0]; if (!N || !P || !N._voarCam) return false;
var Q = Date.now(); function R() {
var S = v(N, M.id).filter(function (Y) { return /^porta/.test(Y.parte); }), T = N._tickExtra.indexOf(R), U = [], V;
if ((!S.length || S.some(function (Y) { return Y.t < 1; })) && Date.now() - Q < 2500) return; if (T >= 0) N._tickExtra.splice(T, 1); if (!S.length) return;
S.forEach(function (Y) { Y.folhas.forEach(function (Z) { Z.malhas.forEach(function (_) {
if (!_.geometry.boundingBox) _.geometry.computeBoundingBox(); _.updateMatrixWorld(); var $ = _.geometry.boundingBox, aa, ba;
for (aa = 0; aa < 8; aa++) { ba = $.min.clone().set($[aa & 1 ? "max" : "min"].x, $[aa & 2 ? "max" : "min"].y, $[aa & 4 ? "max" : "min"].z).applyMatrix4(_.matrixWorld); U.push([ba.x, ba.y, ba.z]); }
}); }); });
if (!U.length) return; var W = N.renderer.domElement, X = r(U, q(P, M.rotY), N.camera.fov, W.clientWidth / Math.max(1, W.clientHeight)); V = N.camera.position.clone();
N._voarCam(V.clone().set(X.pos[0], X.pos[1], X.pos[2]), V.clone().set(X.alvo[0], X.alvo[1], X.alvo[2]), 0.6);
}
N._tickExtra.push(R); return true;
}
function D(M, N) {
var O = u("edit:" + M), P = false; if (!O) { G(); return false; }
if (N === "calcular") { if (a.EleCircuitosUI) a.EleCircuitosUI.lancar(); return true; }
if (N === "perto") P = B(O); else if (N === "diagrama") P = C(O); else if (N === "trocar") P = A(O); else P = z(O, N === "abrir" ? "aberto" : N === "dentro" ? "dentro" : "fechado");
if (d && d.id === String(M)) E(); return P;
}
function E() {
var M = d && u("edit:" + d.id); if (!d) return; if (!M) { G(); return; }
var N = l(M.inst && M.inst.Projeto_eletrico), O = a.Icones, P = M.famId === c ? "fechado" : x(M), Q = M.famId === c ? "Este modelo é uma peça fechada, sem a tampa que abre." : N.texto, R = "";
if (M.famId !== c) try { R = m(a.BIM.familiaAvaliar(M.famId, M.tipoId, M.inst).avisos); } catch (S) {}
d.no.innerHTML = '<div class="rvt-ba-tit"><div><b>' + e(M.inst && M.inst.Nome || "Quadro de distribuição") + "</b><span>" + e(Q) + "</span>" + (R ? '<span class="rvt-aviso" data-qa-falta="1">' + e(R) + "</span>" : "") + '</div><button type="button" class="rvt-x" data-qa="sair" title="Fechar (Esc)" aria-label="Fechar a barra">' + (O && O.solo ? O.solo("fechar", 14) : "×") + '</button></div><div class="rvt-ba-lin">' +
n(M.famId, P, N.tem).map(function (S) { return '<button type="button" class="rvt-bt' + (S[4] ? " rvt-bt-forte" : "") + '" data-qa="' + S[0] + '" title="' + e(S[3]) + '">' + (O && O.solo ? O.solo(S[1], 14) : "") + "<span>" + e(S[2]) + "</span></button>"; }).join("") + "</div>";
d.w = d.no.offsetWidth; d.h = d.no.offsetHeight; d.chave = ""; F();
}
function F() {
var M = t(), N = M && M.host, O, P, Q, R, S, T; if (!d) return;
if (!N || !N.contains(d.no)) { G(); return; }
R = M.modelos.filter(function (U) { return U.editor; })[0]; R = R && R.grupo ? R.grupo.uuid + "|" + R.grupo.children.length : ""; if (d.mod !== R) { T = d.mod !== undefined; d.mod = R; if (T) { E(); return; } }
T = M.camera.matrixWorldInverse.elements.join() + M.camera.projectionMatrix.elements[0] + "|" + N.clientWidth + "|" + N.clientHeight; if (T === d.chave) return; d.chave = T;
try { O = a.BIM.caixaUids(["edit:" + d.id]); } catch (U) { O = null; } if (!O) { d.no.style.visibility = "hidden"; return; }
P = N.getBoundingClientRect(); Q = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
for (R = 0; R < 8; R++) { S = M._telaDe(O[R & 1 ? "max" : "min"][0], O[R & 2 ? "max" : "min"][1], O[R & 4 ? "max" : "min"][2]); if (S.atras) { d.no.style.visibility = "hidden"; return; } Q.x0 = Math.min(Q.x0, S.x - P.left); Q.x1 = Math.max(Q.x1, S.x - P.left); Q.y0 = Math.min(Q.y0, S.y - P.top); Q.y1 = Math.max(Q.y1, S.y - P.top); }
if (Q.x1 < 0 || Q.y1 < 0 || Q.x0 > P.width || Q.y0 > P.height) { d.no.style.visibility = "hidden"; return; }
S = o(Q, d, { w: P.width, h: P.height }); T = document.getElementById("bim-girar90"); T = T && T.getClientRects()[0];
if (T) S = p(S, d, { x0: T.left - P.left, x1: T.right - P.left, y0: T.top - P.top, y1: T.bottom - P.top }, { w: P.width, h: P.height });
d.no.style.left = S.x + "px"; d.no.style.top = S.y + "px"; d.no.style.visibility = "";
}
function G() { var M = d; d = null; if (!M) return; if (M.S && M.S._tickExtra) { var N = M.S._tickExtra.indexOf(F); if (N >= 0) M.S._tickExtra.splice(N, 1); } if (M.no.parentNode) M.no.parentNode.removeChild(M.no); }
function H(M) {
var N = t(), O = N && N.host, P; if (d && d.id === String(M.id)) { E(); return true; } G();
if (!O || N._visitante || !O.getClientRects().length) return false;
P = document.createElement("div"); P.className = "rvt-barra"; P.setAttribute("role", "group"); P.setAttribute("aria-label", "Quadro elétrico"); O.appendChild(P);
["pointerdown", "pointerup", "wheel", "dblclick", "contextmenu"].forEach(function (Q) { P.addEventListener(Q, function (R) { R.stopPropagation(); }); });
P.addEventListener("keydown", function (Q) { if (Q.key === "Escape") { Q.stopPropagation(); G(); } });
P.addEventListener("click", function (Q) { var R = Q.target && Q.target.closest ? Q.target.closest("[data-qa]") : null, S = R && R.getAttribute("data-qa"); if (!S) return; if (S === "sair") G(); else if (d) D(d.id, S); });
d = { id: String(M.id), no: P, S: N, chave: "" }; N._tickExtra.push(F); E(); return true;
}
function I(M) { var N = M && M.length === 1 ? u(M[0]) : null; if (N) H(N); else G(); }
function J(M) { var N = u(M); if (!N || N.famId === c) return false; H(N); D(N.id, x(N) === "fechado" ? "abrir" : "fechar"); return true; }
function K(M) {
var N = u(M && M.uid); if (!N) return [];
return n(N.famId, N.famId === c ? "fechado" : x(N), true).map(function (O) { return { id: "quadro-" + O[0], rotulo: O[2], fn: function () { D(N.id, O[0]); } }; });
}
var L = { aoSelecionar: I, duplo: J, itensMenu: K, executar: D, fechar: G, aberta: function () { return d ? d.id : null; },
estadoDe: i, gravarPara: j, resumo: l, falta: m, comandos: n, lugar: o, desviar: p, cameraPerto: s, normalFolha: q, cameraFolha: r };
a.EleQuadroAbre = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
