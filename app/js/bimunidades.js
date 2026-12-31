/*RA:9eb945136ed59ebd35a1610d40ca2288:af022e1b5aa9d587d79a75e04954ddac*/
(function (a) {
"use strict";
var b = "unidades", c = "unidades-projeto";
var d = { comprimento: "m", area: "m²" };
var e = { comprimento: { m: 1, cm: 100, mm: 1000 }, area: { "m²": 1, "cm²": 10000, "mm²": 1000000 } };
var f = { m: 3, cm: 1, mm: 0, "m²": 3, "cm²": 1, "mm²": 0 };
var g = { linear: 1, alinhada: 1, radial: 1, diametro: 1, arco: 1 };
function h(O, P) { var Q = Number(O); return isFinite(Q) ? Q : P; }
function i() { return { comprimento: { un: "m", casas: 2 }, area: { un: "m²", casas: 2 } }; }
function j(O, P) {
var Q = i()[P];
if (!O || !e[P][O.un]) return Q;
var R = Math.round(h(O.casas, Q.casas));
return { un: O.un, casas: Math.max(0, Math.min(f[O.un], R)) };
}
function k(O) { return { comprimento: j(O && O.comprimento, "comprimento"), area: j(O && O.area, "area") }; }
function l(O, P, Q) { var R = k(O); if (e[P][Q]) R[P] = { un: Q, casas: Q === d[P] ? 2 : 0 }; return R; }
var m = i();
function n(O) { m = k(O && O.unidades); return m; }
function o(O) {
var P = O && O.dado; if (P !== "comprimento" && P !== "area") return null;
if (O.un && O.un !== d[P]) return null;
var Q = m[P]; if (Q.un === d[P] && Q.casas === 2) return null;
return P;
}
function p(O, P, Q) {
var R = (Math.round(O * Math.pow(10, P)) / Math.pow(10, P)).toFixed(P), S = R.charAt(0) === "-";
if (S) R = R.slice(1);
var T = R.split("."), U = Q ? T[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") : T[0];
if (S && !/[1-9]/.test(T[0] + (T[1] || ""))) S = false;
return (S ? "-" : "") + U + (T[1] ? "," + T[1] : "");
}
function q(O, P) {
var Q = m[O];
if (Q.un === "m" && Q.casas === 2 && Math.abs(P * 100 - Math.round(P * 100)) > 1e-6) return 3;
return Q.casas;
}
function r(O) { return O !== null && O !== "" && isFinite(Number(O)); }
function s(O, P) {
var Q = o(P); if (!Q || !r(O)) return null;
return p(Number(O) * e[Q][m[Q].un], q(Q, Number(O)), true) + " " + m[Q].un;
}
function t(O, P) {
var Q = o(P); if (!Q || !r(O)) return null;
return p(Number(O) * e[Q][m[Q].un], q(Q, Number(O)), false);
}
function u(O) { var P = o(O); return P ? m[P].un : null; }
function v(O, P) {
var Q = o(P); if (!Q) return null;
var R = String(O == null ? "" : O).trim().replace(/\s+/g, " ");
if (!R) return { ok: false, erro: "Digite um valor." };
var S = /^(-?[\d.,]+)\s*(mm²|cm²|m²|mm2|cm2|m2|mm|cm|m)?$/i.exec(R);
if (!S) return { ok: false, erro: "Número inválido: \"" + R + "\"." };
var T = S[1];
if (T.indexOf(",") >= 0) T = T.replace(/\./g, "").replace(",", ".");
else if ((T.match(/\./g) || []).length > 1) T = T.replace(/\./g, "");
var U = parseFloat(T);
if (!isFinite(U)) return { ok: false, erro: "Número inválido: \"" + R + "\"." };
var V = (S[2] || "").toLowerCase().replace("2", "²") || m[Q].un;
if (!e[Q][V]) return { ok: false, erro: "Unidade \"" + S[2] + "\" não serve aqui (o parâmetro é de " + (Q === "area" ? "área" : "comprimento") + ")." };
return { ok: true, valor: Math.round(U / e[Q][V] * 1e6) / 1e6 };
}
function w(O) {
(O || []).forEach(function (P) {
(P.linhas || []).forEach(function (Q) {
var R = o(Q.def); if (!R) return;
Q.unOrc = Q.un; Q.un = m[R].un;
if (!Q.varios) { var S = s(Q.valor, Q.def); if (S != null) Q.texto = S; }
});
});
return O;
}
function x(O, P) {
if (!O) return O;
if (O.op === "lote") { (O.ops || []).forEach(function (S) { x(S, P); }); return O; }
var Q = (O.op === "anot2d" && O.tipo === "cota" && g[O.cota]) || (O.op === "cota3d" && (O.k === "linear" || O.k === "alinhada"));
if (!Q || O.unidade != null || O.casas != null || O.padrao != null || /-(cm|mm)$/.test(String(O.tipoCota || ""))) return O;
var R = k(P && P.unidades).comprimento;
if (R.un === "m" && R.casas === 2) return O;
O.unidade = R.un; O.casas = R.casas;
return O;
}
function y(O) {
if (!O || O.op !== "unidades") return undefined;
var P = O.valor;
return !!(O.id != null && P && JSON.stringify(k(P)) === JSON.stringify(P));
}
function z(O, P) { if (!O || O.op !== "unidades" || !y(O)) return false; P.ext.unidades = k(O.valor); return true; }
function A(O, P) { if (O.ext && O.ext.unidades) P.unidades = O.ext.unidades; }
function B(O) { if (!O || typeof O.estender !== "function") return false; return O.estender({ nome: "unidades", aplicar: z, valida: y, fim: A }); }
var C = 0;
function D() { try { return a.BIM.editarEstado().estado; } catch (O) { return null; } }
function E() { return k((D() || {}).unidades); }
function F() { return "Unidades do projeto: escolha comprimento, área e casas na barra de opções. Vale nas Propriedades e nas cotas novas; o que é gravado e orçado não muda. Esc fecha."; }
function G(O) {
var P = O === "area" ? [["m²", "m²"], ["cm²", "cm²"], ["mm²", "mm²"]] : [["m", "metro (m)"], ["cm", "centímetro (cm)"], ["mm", "milímetro (mm)"]];
return P.map(function (Q) { return { id: Q[0], rotulo: Q[1] }; });
}
function H(O) { var P = [], Q; for (Q = 0; Q <= f[O]; Q++) P.push({ id: String(Q), rotulo: String(Q) }); return P; }
function I(O, P) {
var Q = E();
return P("ex:comp", "Comprimento", G("comprimento"), Q.comprimento.un, "Unidade de comprimento nas Propriedades e nas cotas novas") +
P("ex:compCasas", "Casas", H(Q.comprimento.un), Q.comprimento.casas, "Casas decimais do comprimento") +
P("ex:area", "Área", G("area"), Q.area.un, "Unidade de área nas Propriedades") +
P("ex:areaCasas", "Casas", H(Q.area.un), Q.area.casas, "Casas decimais da área");
}
function J(O) {
var P = a.BimSubFerr; if (!P) return false;
var Q = "un" + Date.now().toString(36) + (++C);
if (!P.gravar(Q, [{ op: "unidades", id: Q, valor: O }])) return false;
n({ unidades: O });
try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (R) {}
P.status("Unidades do projeto: comprimento em " + O.comprimento.un + " (" + O.comprimento.casas + " casas), área em " + O.area.un + " (" + O.area.casas + " casas). Ctrl+Z desfaz.");
return true;
}
function K(O, P) {
var Q = E(), R;
if (O === "comp") R = l(Q, "comprimento", P);
else if (O === "area") R = l(Q, "area", P);
else if (O === "compCasas") R = k({ comprimento: { un: Q.comprimento.un, casas: P }, area: Q.area });
else if (O === "areaCasas") R = k({ comprimento: Q.comprimento, area: { un: Q.area.un, casas: P } });
else return false;
return JSON.stringify(R) === JSON.stringify(Q) ? false : J(R);
}
function L(O) {
var P = a.BimRibbon, Q = a.BimSubFerr;
if (!P || !O || !Q) return false;
Q.registrar(b, { comando: c, rotulo: "Unidades", dica: F, campos: I, mudar: K });
P.acrescentar("gerenciar", "Gerenciar", "Configurações", [
{ id: "unidades-projeto", rotulo: "Unidades\ndo projeto", icone: "regua", grande: true, tipo: "alterna", dica: "Comprimento em m, cm ou mm e área, com casas decimais. Só muda o que se mostra e se digita." }
]);
if (P._EXCLUSIVOS && P._EXCLUSIVOS.indexOf(c) < 0) P._EXCLUSIVOS.push(c);
O[c] = function () { if (Q.armar(b)) Q.status(F()); return true; };
return true;
}
var M = { padrao: i, normalizar: k, comUnidade: l, usar: n, formatar: s, campo: t, un: u, ler: v, linhas: w,
carimbarCota: x, validaOp: y, registrarOp: B, registrar: L, mudar: K };
a.BimUnidades = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
var N = a.BimEdit || null; if (!N && typeof require === "function") { try { N = require("./bimedit.js"); } catch (O) {} }
if (N) B(N);
})(typeof window !== "undefined" ? window : globalThis);
