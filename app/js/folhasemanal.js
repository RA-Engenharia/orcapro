/*RA:6d05e445da54a74b8a539b8bef3feae4:b8377e3fd9fc1e2be9d154ff6f0270ea*/
(function (a) {
"use strict";
var b = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];
var c = { seg: "Segunda", ter: "Terça", qua: "Quarta", qui: "Quinta", sex: "Sexta", sab: "Sábado", dom: "Domingo" };
var d = { "SEGUNDA": "seg", "TERCA": "ter", "TERÇA": "ter", "QUARTA": "qua", "QUINTA": "qui", "SEXTA": "sex", "SABADO": "sab", "SÁBADO": "sab", "DOMINGO": "dom" };
function e(D) {
if (D == null) return "";
if (typeof D === "object") {
if (D instanceof Date || typeof D.getFullYear === "function") return D;
if (D.richText) return D.richText.map(function (E) { return E.text || ""; }).join("");
if (D.result != null) return e(D.result);
if (D.text != null) return D.text;
if (D.hyperlink) return D.text || "";
if (D.error) return "";
return "";
}
return D;
}
function f(D) { return String(D == null ? "" : D).toUpperCase(); }
function g(D) { return String(D == null ? "" : D).replace(/\s+/g, " ").trim(); }
function h(D) { return /^x+$/i.test(g(D)); }
function i(D) {
if (typeof D === "number") return isFinite(D) ? D : 0;
var E = g(D).replace(/r\$\s*/i, "");
if (!E || h(E) || !/\d/.test(E)) return 0;
E = E.replace(/[^\d.,-]/g, "");
var F = E.lastIndexOf(","), G = E.lastIndexOf(".");
if (F !== -1 && G !== -1) E = (G > F) ? E.replace(/,/g, "") : E.replace(/\./g, "").replace(",", ".");
else if (F !== -1) E = (E.length - F - 1 === 3 && E.indexOf(",") !== F) ? E.replace(/,/g, "") : E.replace(",", ".");
var H = parseFloat(E);
return isFinite(H) ? H : 0;
}
function j(D) {
var E = new Date(D.getFullYear(), D.getMonth(), D.getDate());
var F = (E.getDay() + 6) % 7; E.setDate(E.getDate() - F);
var G = E.getMonth() + 1, H = E.getDate();
return E.getFullYear() + "-" + (G < 10 ? "0" : "") + G + "-" + (H < 10 ? "0" : "") + H;
}
function k(D, E) {
var F = String(D).split("-"), G = new Date(+F[0], +F[1] - 1, +F[2] + (E * 7));
return j(G);
}
function l(D) {
var E = String(D).split("-"), F = new Date(+E[0], +E[1] - 1, +E[2]), G = new Date(+E[0], +E[1] - 1, +E[2] + 6);
function H(I) { return (I.getDate() < 10 ? "0" : "") + I.getDate() + "/" + (I.getMonth() < 9 ? "0" : "") + (I.getMonth() + 1); }
return H(F) + " a " + H(G) + "/" + G.getFullYear();
}
function m(D) {
if (!D) return 0;
if (D.usarValor) return i(D.valor);
var E = 0; b.forEach(function (F) { E += i(D.dias && D.dias[F]); });
return E + i(D.he) + i(D.valor);
}
function n(D) {
if (!D) return { dias: 0, he: 0, fechado: 0, total: 0, planilha: false };
if (D.usarValor) return { dias: 0, he: 0, fechado: i(D.valor), total: i(D.valor), planilha: true };
var E = 0; b.forEach(function (H) { E += i(D.dias && D.dias[H]); });
var F = i(D.he), G = i(D.valor);
return { dias: E, he: F, fechado: G, total: E + F + G, planilha: false };
}
function o(D) {
var E = {}, F = 0;
(D || []).forEach(function (G) {
var H = m(G), I = G.obraId || G.obra || "—";
if (!E[I]) E[I] = { total: 0, linhas: [] };
E[I].total += H; E[I].linhas.push(G); F += H;
});
if (typeof Ordem !== "undefined" && Ordem.pessoas) {
Object.keys(E).forEach(function (G) {
E[G].linhas = Ordem.pessoas(E[G].linhas, { modo: "hierarquia" });
});
}
return { porObra: E, total: F };
}
function p(D) {
var E = {}, F = [];
(D || []).forEach(function (G) {
var H = m(G); if (H <= 0) return;
var I = g(G.favorecido) || g(G.nome) || "—";
var J = f(I) + "|" + g(G.chavePix);
if (!E[J]) { E[J] = { favKey: J, favorecido: I, chavePix: g(G.chavePix), total: 0, itens: [] }; F.push(E[J]); }
E[J].total += H; E[J].itens.push({ nome: G.nome, obraId: G.obraId || G.obra, valor: H });
});
F.sort(function (G, H) { return H.total - G.total; });
return F;
}
function q(D) {
var E = g(D); if (!E || /@/.test(E)) return null;
var F = E.replace(/\D/g, "");
if (F.length === 13 && F.slice(0, 2) === "55") F = F.slice(2);
if (F.length !== 11 || F.charAt(2) !== "9") return null;
if (+F.slice(0, 2) < 11) return null;
return "55" + F;
}
function r(D) {
var E = {}, F = [];
(D || []).forEach(function (G) {
if (G.tipo !== "diaria" || !G.dias) return;
b.forEach(function (H) {
if (!i(G.dias[H])) return;
var I = f(g(G.nome)) + "|" + H;
if (!E[I]) E[I] = [];
E[I].push(G.obraId || G.obra || "—");
});
});
Object.keys(E).forEach(function (G) {
var H = E[G]; if (H.length < 2) return;
var I = G.split("|");
F.push({ nome: I[0], dia: I[1], rotDia: c[I[1]], obras: H });
});
return F;
}
var s = { diaria: "Mão de obra (diárias)", empreita: "Empreita", producao: "Produtividade medida", frete: "Frete", reembolso: "Reembolso", fornecedor: "Material / Fornecedor", outro: "Outros" };
function t(D) {
var E = {};
(D || []).forEach(function (F) { var G = F.tipo || "outro"; E[G] = (E[G] || 0) + B(F); });
return E;
}
function u(D) {
var E = String(D).split("-"), F = +E[0], G = +E[1] - 1;
var H = new Date(F, G, 1), I = [], J = 1;
var K = (H.getDay() + 6) % 7; if (K) H.setDate(H.getDate() + (7 - K));
while (H.getMonth() === G) {
I.push({ chave: j(H), rotulo: "Semana " + (J < 10 ? "0" : "") + J, periodo: l(j(H)) });
J++; H.setDate(H.getDate() + 7);
}
return I;
}
function v(D, E, F) {
var G = {}, H = {}, I = {};
(E || []).forEach(function (L) { I[L] = 1; });
var J = (E && E.length) ? E.slice().sort()[0] : "";
(D || []).forEach(function (L) {
var M = F(L), N = B(L); if (!M || !N) return;
if (I[L.semana]) G[M] = (G[M] || 0) + N;
else if (L.semana < J) H[M] = (H[M] || 0) + N;
});
var K = {};
Object.keys(G).concat(Object.keys(H)).forEach(function (L) {
if (K[L]) return;
var M = H[L] || 0, N = G[L] || 0;
K[L] = { anterior: M, atual: N, acumulado: M + N };
});
return K;
}
function w(D, E) {
var F = {}, G = {}, H = {}, I = 0;
(D || []).forEach(function (J) {
if (!J.semana || J.semana.slice(0, 7) !== E) return;
var K = B(J); if (!K) return;
H[J.semana] = 1; I += K;
var L = J.obraId || J.obra || "—";
F[L] = (F[L] || 0) + K;
var M = g(J.favorecido) || g(J.nome) || "—";
G[M] = (G[M] || 0) + K;
});
return { mes: E, semanas: Object.keys(H).sort(), porObra: F, porPessoa: G, total: I };
}
var x = [["MESTRE DE OBRAS", "Mestre de Obras"], ["PEDREIRO", "Pedreiro"], ["AJUDANTE", "Ajudante"], ["LIMPEZA", "Limpeza"], ["PINTURA", "Pintor"], ["PINTOR", "Pintor"], ["ELETRICISTA", "Eletricista"], ["ELETRICA", "Eletricista"], ["ELÉTRICA", "Eletricista"], ["CARPINTEIRO", "Carpinteiro"], ["FERREIRO", "Ferreiro"], ["SERRALHEIRO", "Serralheiro"], ["ENTULHO", "Entulho"], ["EMPREITA", "Empreiteiro"], ["FRETE", "Frete"], ["FORNECEDOR", "Fornecedor"], ["REEMBOLSO", "Reembolso"]];
function y(D) {
var E = g(D), F = f(E);
var G = F.search(/FAVORECIDO\s*:?/), H = F.search(/(CHAVE\s*PIX|PIX|CPF)\s*:/);
var I = E.slice(0, G !== -1 ? G : (H !== -1 ? H : E.length));
var J = "", K = "";
if (G !== -1) {
var L = E.slice(G).replace(/^[^:]*:\s*/, "");
var M = f(L).search(/(CHAVE\s*PIX|PIX|CPF)\s*:/);
J = g(M !== -1 ? L.slice(0, M) : L).replace(/[.,;]$/, "");
if (M !== -1) K = g(L.slice(M).replace(/^[^:]*:\s*/, ""));
} else if (H !== -1) K = g(E.slice(H).replace(/^[^:]*:\s*/, ""));
K = K.replace(/\((CELULAR|CPF|E-?MAIL)\)\.?$/i, "").replace(/[.,;]\s*$/, "").trim();
var N = "";
for (var O = 0; O < x.length; O++) if (f(I).indexOf(x[O][0]) !== -1) { N = x[O][1]; break; }
var P = g(I.replace(/[\(\)\-–]/g, " ").replace(new RegExp(N ? N.normalize("NFD").replace(/[̀-ͯ]/g, "") : "$nunca$", "i"), " "));
x.forEach(function (Q) { P = P.replace(new RegExp(Q[0].replace(/[ÉÊ]/g, "[EÉÊ]").replace(/Ç/g, "[CÇ]"), "ig"), " "); });
P = g(P).replace(/\s{2,}/g, " ");
return { nome: P || g(I), funcao: N, favorecido: J, chavePix: K };
}
function z(D) {
var E = f(D);
if (E.indexOf("REEMBOLSO") !== -1) return "reembolso";
if (E.indexOf("FRETE") !== -1) return "frete";
if (E.indexOf("FORNECEDOR") !== -1) return "fornecedor";
if (E.indexOf("EMPREITA") !== -1) return "empreita";
return "outro";
}
function A(D, E) {
var F = E || {};
var G = (F.formatoPadrao === "md" || F.formatoPadrao === "dm") ? F.formatoPadrao : "";
var H = "";
var I = [], J = [], K = [], L = [], M = false;
(D || []).forEach(function (O) {
var P = (O.dados || O.matriz || []).map(function (wa) { return (wa || []).map(e); });
var Q = -1, R = null, S = null, T = null;
for (var U = 0; U < P.length; U++) {
var V = P[U] || [], W = g(V[0]), X = f(W);
var Y = V.some(function (wa) { return d[f(g(wa))]; }) && /OPER/i.test(X);
if (Y) {
Q = U; R = { dias: {}, he: -1, total: -1 };
V.forEach(function (wa, xa) {
var ya = f(g(wa));
if (d[ya]) R.dias[xa] = d[ya];
else if (/HORA\s*EXTRA/.test(ya)) R.he = xa;
else if (ya === "TOTAL") R.total = xa;
});
if (R.total === -1) R.total = V.length - 1;
continue;
}
if (!W) continue;
if (/PER[ÍI]ODO/i.test(V.join(" ")) && !R) {
S = g(W.replace(/^OBRA\s+/i, ""));
if (I.indexOf(S) === -1) I.push(S);
var Z = "";
for (var _ = 1; _ < V.length && !Z; _++) {
var $ = g(V[_]).match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
if (!$) continue;
if (+$[1] > 12) Z = "dm";
else if (+$[2] > 12) Z = "md";
}
if (Z) H = Z;
if (!Z && G) Z = G;
var aa = false;
for (var ba = 1; ba < V.length; ba++) {
if (V[ba] && typeof V[ba] === "object" && typeof V[ba].getFullYear === "function") {
var ca = V[ba];
T = j(new Date(ca.getUTCFullYear(), ca.getUTCMonth(), ca.getUTCDate()));
aa = true; break;
}
var da = g(V[ba]);
var ea = (typeof V[ba] === "number") ? V[ba] : (/^\d{4,5}(\.\d+)?$/.test(da) ? +da : NaN);
if (ea > 20000 && ea < 60000) {
var fa = Math.round((ea - 25569) * 86400000);
var ga = new Date(fa);
T = j(new Date(ga.getUTCFullYear(), ga.getUTCMonth(), ga.getUTCDate()));
aa = true; break;
}
var ha = da.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
if (!ha) continue;
var ia = +ha[3] < 100 ? 2000 + (+ha[3]) : +ha[3];
var ja = +ha[1], ka = +ha[2], la, ma;
if (ja > 12) { la = ka; ma = ja; }
else if (ka > 12) { la = ja; ma = ka; }
else if (Z === "dm") { la = ka; ma = ja; }
else if (Z === "md") { la = ja; ma = ka; }
else {
la = ja; ma = ka;
L.push(da);
}
T = j(new Date(ia, la - 1, ma));
aa = true; break;
}
if (!aa) M = true;
Q = -1; R = null; continue;
}
if (/FECHAMENTO/i.test(X)) { R = null; continue; }
if (!R || Q === -1) continue;
var na = y(W), oa = {}, pa = [], qa = false, ra = [];
Object.keys(R.dias).forEach(function (wa) {
var xa = V[wa], ya = R.dias[wa], za = g(xa);
if (h(za)) { pa.push(ya); return; }
if (/^(r\$)?\s*[\d.,]+$/i.test(za)) { var Aa = i(za); if (Aa > 0) { oa[ya] = Aa; qa = true; return; } }
if (za) ra.push(za);
});
var sa = R.he !== -1 ? i(V[R.he]) : 0;
var ta = i(V[R.total]);
var ua = { obra: S || O.nome, semana: T, nome: na.nome, funcao: na.funcao, favorecido: na.favorecido, chavePix: na.chavePix, obs: ra.join(" · ") };
if (qa) { ua.tipo = "diaria"; ua.dias = oa; ua.faltas = pa; ua.he = sa; }
else { ua.tipo = z(W + " " + ra.join(" ")); ua.valor = ta; }
if (ta > 0 || qa) {
var va = m(ua);
if (ta > 0 && Math.abs(va - ta) > 0.01) {
K.push(ua.obra + " · " + ua.nome + ": calculado R$ " + va.toFixed(2) + " ≠ planilha R$ " + ta.toFixed(2) + " (mantive o da planilha)");
if (ua.tipo === "diaria") { ua.tipo = "diaria"; ua.ajuste = ta - (va - i(ua.he)) - i(ua.he); ua.valor = ta; ua.usarValor = true; }
}
J.push(ua);
}
}
});
var N = J.filter(function (O) { return !O.semana; }).length;
if (N) {
K.push(N + " lançamento(s) vieram sem período reconhecível na planilha. "
+ "Escolha a semana na tela antes de importar — lançamento sem semana some da Folha e não volta.");
}
if (L.length) {
K.push("Data do período ambígua (" + L.slice(0, 3).join(", ")
+ "): li como MÊS/DIA. Se a planilha for dia/mês, a folha vai para a competência errada — confira a semana antes de confirmar.");
}
return { obras: I, lancamentos: J, avisos: K,
formatoAmbiguo: L.length > 0, datasAmbiguas: L,
formatoDetectado: H, formatoUsado: G,
semSemana: N, semData: M };
}
function B(D) { return m(D); }
var C = {
DIAS: b, ROT: c,
num: i, ehFalta: h,
chaveSemana: j, periodoDaChave: l, semanaVizinha: k,
foneDaChave: q, conflitos: r, resumoMensal: w,
ROT_TIPO: s, porTipo: t, semanasDoMes: u, medicao: v,
totalLinha: m, totalFinal: B, partesLinha: n,
fechamento: o,
listaPix: p,
parseOperario: y, parsePlanilha: A
};
a.FolhaSemanal = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
